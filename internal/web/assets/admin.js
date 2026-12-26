/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function ys(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Q = {}, Et = [], Je = () => {
}, El = () => !1, In = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), xs = (e) => e.startsWith("onUpdate:"), me = Object.assign, Ss = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Wi = Object.prototype.hasOwnProperty, ne = (e, t) => Wi.call(e, t), H = Array.isArray, Pt = (e) => on(e) === "[object Map]", Ut = (e) => on(e) === "[object Set]", zs = (e) => on(e) === "[object Date]", z = (e) => typeof e == "function", he = (e) => typeof e == "string", je = (e) => typeof e == "symbol", oe = (e) => e !== null && typeof e == "object", Pl = (e) => (oe(e) || z(e)) && z(e.then) && z(e.catch), Vl = Object.prototype.toString, on = (e) => Vl.call(e), qi = (e) => on(e).slice(8, -1), Ml = (e) => on(e) === "[object Object]", ws = (e) => he(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Wt = /* @__PURE__ */ ys(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Fn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Gi = /-\w/g, st = Fn(
  (e) => e.replace(Gi, (t) => t.slice(1).toUpperCase())
), zi = /\B([A-Z])/g, ht = Fn(
  (e) => e.replace(zi, "-$1").toLowerCase()
), Ol = Fn((e) => e.charAt(0).toUpperCase() + e.slice(1)), Gn = Fn(
  (e) => e ? `on${Ol(e)}` : ""
), Pe = (e, t) => !Object.is(e, t), mn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Rl = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, _n = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Js;
const Un = () => Js || (Js = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function _s(e) {
  if (H(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], l = he(s) ? Zi(s) : _s(s);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if (he(e) || oe(e))
    return e;
}
const Ji = /;(?![^(]*\))/g, Yi = /:([^]+)/, Xi = /\/\*[^]*?\*\//g;
function Zi(e) {
  const t = {};
  return e.replace(Xi, "").split(Ji).forEach((n) => {
    if (n) {
      const s = n.split(Yi);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Dn(e) {
  let t = "";
  if (he(e))
    t = e;
  else if (H(e))
    for (let n = 0; n < e.length; n++) {
      const s = Dn(e[n]);
      s && (t += s + " ");
    }
  else if (oe(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Qi = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", er = /* @__PURE__ */ ys(Qi);
function $l(e) {
  return !!e || e === "";
}
function tr(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let s = 0; n && s < e.length; s++)
    n = _t(e[s], t[s]);
  return n;
}
function _t(e, t) {
  if (e === t) return !0;
  let n = zs(e), s = zs(t);
  if (n || s)
    return n && s ? e.getTime() === t.getTime() : !1;
  if (n = je(e), s = je(t), n || s)
    return e === t;
  if (n = H(e), s = H(t), n || s)
    return n && s ? tr(e, t) : !1;
  if (n = oe(e), s = oe(t), n || s) {
    if (!n || !s)
      return !1;
    const l = Object.keys(e).length, i = Object.keys(t).length;
    if (l !== i)
      return !1;
    for (const r in e) {
      const o = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
      if (o && !a || !o && a || !_t(e[r], t[r]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Cs(e, t) {
  return e.findIndex((n) => _t(n, t));
}
const Il = (e) => !!(e && e.__v_isRef === !0), P = (e) => he(e) ? e : e == null ? "" : H(e) || oe(e) && (e.toString === Vl || !z(e.toString)) ? Il(e) ? P(e.value) : JSON.stringify(e, Fl, 2) : String(e), Fl = (e, t) => Il(t) ? Fl(e, t.value) : Pt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, l], i) => (n[zn(s, i) + " =>"] = l, n),
    {}
  )
} : Ut(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => zn(n))
} : je(t) ? zn(t) : oe(t) && !H(t) && !Ml(t) ? String(t) : t, zn = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    je(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ee;
class nr {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Ee, !t && Ee && (this.index = (Ee.scopes || (Ee.scopes = [])).push(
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
      const n = Ee;
      try {
        return Ee = this, t();
      } finally {
        Ee = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ee, Ee = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Ee = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, s = this.scopes.length; n < s; n++)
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
function sr() {
  return Ee;
}
let ce;
const Jn = /* @__PURE__ */ new WeakSet();
class Ul {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ee && Ee.active && Ee.effects.push(this);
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
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Nl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ys(this), jl(this);
    const t = ce, n = Ne;
    ce = this, Ne = !0;
    try {
      return this.fn();
    } finally {
      Ll(this), ce = t, Ne = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        As(t);
      this.deps = this.depsTail = void 0, Ys(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Jn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    ls(this) && this.run();
  }
  get dirty() {
    return ls(this);
  }
}
let Dl = 0, qt, Gt;
function Nl(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Gt, Gt = e;
    return;
  }
  e.next = qt, qt = e;
}
function Ts() {
  Dl++;
}
function ks() {
  if (--Dl > 0)
    return;
  if (Gt) {
    let t = Gt;
    for (Gt = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; qt; ) {
    let t = qt;
    for (qt = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function jl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ll(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const l = s.prevDep;
    s.version === -1 ? (s === n && (n = l), As(s), lr(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = l;
  }
  e.deps = t, e.depsTail = n;
}
function ls(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Hl(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Hl(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Qt) || (e.globalVersion = Qt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ls(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ce, s = Ne;
  ce = e, Ne = !0;
  try {
    jl(e);
    const l = e.fn(e._value);
    (t.version === 0 || Pe(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    ce = n, Ne = s, Ll(e), e.flags &= -3;
  }
}
function As(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: l } = e;
  if (s && (s.nextSub = l, e.prevSub = void 0), l && (l.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      As(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function lr(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ne = !0;
const Bl = [];
function lt() {
  Bl.push(Ne), Ne = !1;
}
function it() {
  const e = Bl.pop();
  Ne = e === void 0 ? !0 : e;
}
function Ys(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ce;
    ce = void 0;
    try {
      t();
    } finally {
      ce = n;
    }
  }
}
let Qt = 0;
class ir {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Nn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ce || !Ne || ce === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ce)
      n = this.activeLink = new ir(ce, this), ce.deps ? (n.prevDep = ce.depsTail, ce.depsTail.nextDep = n, ce.depsTail = n) : ce.deps = ce.depsTail = n, Kl(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = ce.depsTail, n.nextDep = void 0, ce.depsTail.nextDep = n, ce.depsTail = n, ce.deps === n && (ce.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, Qt++, this.notify(t);
  }
  notify(t) {
    Ts();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ks();
    }
  }
}
function Kl(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Kl(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const is = /* @__PURE__ */ new WeakMap(), St = Symbol(
  ""
), rs = Symbol(
  ""
), en = Symbol(
  ""
);
function ve(e, t, n) {
  if (Ne && ce) {
    let s = is.get(e);
    s || is.set(e, s = /* @__PURE__ */ new Map());
    let l = s.get(n);
    l || (s.set(n, l = new Nn()), l.map = s, l.key = n), l.track();
  }
}
function et(e, t, n, s, l, i) {
  const r = is.get(e);
  if (!r) {
    Qt++;
    return;
  }
  const o = (a) => {
    a && a.trigger();
  };
  if (Ts(), t === "clear")
    r.forEach(o);
  else {
    const a = H(e), d = a && ws(n);
    if (a && n === "length") {
      const f = Number(s);
      r.forEach((h, p) => {
        (p === "length" || p === en || !je(p) && p >= f) && o(h);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && o(r.get(n)), d && o(r.get(en)), t) {
        case "add":
          a ? d && o(r.get("length")) : (o(r.get(St)), Pt(e) && o(r.get(rs)));
          break;
        case "delete":
          a || (o(r.get(St)), Pt(e) && o(r.get(rs)));
          break;
        case "set":
          Pt(e) && o(r.get(St));
          break;
      }
  }
  ks();
}
function Tt(e) {
  const t = te(e);
  return t === e ? t : (ve(t, "iterate", en), Ie(e) ? t : t.map(ge));
}
function jn(e) {
  return ve(e = te(e), "iterate", en), e;
}
const rr = {
  __proto__: null,
  [Symbol.iterator]() {
    return Yn(this, Symbol.iterator, ge);
  },
  concat(...e) {
    return Tt(this).concat(
      ...e.map((t) => H(t) ? Tt(t) : t)
    );
  },
  entries() {
    return Yn(this, "entries", (e) => (e[1] = ge(e[1]), e));
  },
  every(e, t) {
    return Xe(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Xe(this, "filter", e, t, (n) => n.map(ge), arguments);
  },
  find(e, t) {
    return Xe(this, "find", e, t, ge, arguments);
  },
  findIndex(e, t) {
    return Xe(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Xe(this, "findLast", e, t, ge, arguments);
  },
  findLastIndex(e, t) {
    return Xe(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Xe(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Xn(this, "includes", e);
  },
  indexOf(...e) {
    return Xn(this, "indexOf", e);
  },
  join(e) {
    return Tt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Xn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Xe(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Lt(this, "pop");
  },
  push(...e) {
    return Lt(this, "push", e);
  },
  reduce(e, ...t) {
    return Xs(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Xs(this, "reduceRight", e, t);
  },
  shift() {
    return Lt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Xe(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Lt(this, "splice", e);
  },
  toReversed() {
    return Tt(this).toReversed();
  },
  toSorted(e) {
    return Tt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Tt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Lt(this, "unshift", e);
  },
  values() {
    return Yn(this, "values", ge);
  }
};
function Yn(e, t, n) {
  const s = jn(e), l = s[t]();
  return s !== e && !Ie(e) && (l._next = l.next, l.next = () => {
    const i = l._next();
    return i.done || (i.value = n(i.value)), i;
  }), l;
}
const or = Array.prototype;
function Xe(e, t, n, s, l, i) {
  const r = jn(e), o = r !== e && !Ie(e), a = r[t];
  if (a !== or[t]) {
    const h = a.apply(e, i);
    return o ? ge(h) : h;
  }
  let d = n;
  r !== e && (o ? d = function(h, p) {
    return n.call(this, ge(h), p, e);
  } : n.length > 2 && (d = function(h, p) {
    return n.call(this, h, p, e);
  }));
  const f = a.call(r, d, s);
  return o && l ? l(f) : f;
}
function Xs(e, t, n, s) {
  const l = jn(e);
  let i = n;
  return l !== e && (Ie(e) ? n.length > 3 && (i = function(r, o, a) {
    return n.call(this, r, o, a, e);
  }) : i = function(r, o, a) {
    return n.call(this, r, ge(o), a, e);
  }), l[t](i, ...s);
}
function Xn(e, t, n) {
  const s = te(e);
  ve(s, "iterate", en);
  const l = s[t](...n);
  return (l === -1 || l === !1) && Ms(n[0]) ? (n[0] = te(n[0]), s[t](...n)) : l;
}
function Lt(e, t, n = []) {
  lt(), Ts();
  const s = te(e)[t].apply(e, n);
  return ks(), it(), s;
}
const ar = /* @__PURE__ */ ys("__proto__,__v_isRef,__isVue"), Wl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(je)
);
function ur(e) {
  je(e) || (e = String(e));
  const t = te(this);
  return ve(t, "has", e), t.hasOwnProperty(e);
}
class ql {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const l = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !l;
    if (n === "__v_isReadonly")
      return l;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return s === (l ? i ? yr : Yl : i ? Jl : zl).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const r = H(t);
    if (!l) {
      let a;
      if (r && (a = rr[n]))
        return a;
      if (n === "hasOwnProperty")
        return ur;
    }
    const o = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      ye(t) ? t : s
    );
    if ((je(n) ? Wl.has(n) : ar(n)) || (l || ve(t, "get", n), i))
      return o;
    if (ye(o)) {
      const a = r && ws(n) ? o : o.value;
      return l && oe(a) ? as(a) : a;
    }
    return oe(o) ? l ? as(o) : Ps(o) : o;
  }
}
class Gl extends ql {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, l) {
    let i = t[n];
    if (!this._isShallow) {
      const a = ft(i);
      if (!Ie(s) && !ft(s) && (i = te(i), s = te(s)), !H(t) && ye(i) && !ye(s))
        return a || (i.value = s), !0;
    }
    const r = H(t) && ws(n) ? Number(n) < t.length : ne(t, n), o = Reflect.set(
      t,
      n,
      s,
      ye(t) ? t : l
    );
    return t === te(l) && (r ? Pe(s, i) && et(t, "set", n, s) : et(t, "add", n, s)), o;
  }
  deleteProperty(t, n) {
    const s = ne(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && s && et(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!je(n) || !Wl.has(n)) && ve(t, "has", n), s;
  }
  ownKeys(t) {
    return ve(
      t,
      "iterate",
      H(t) ? "length" : St
    ), Reflect.ownKeys(t);
  }
}
class cr extends ql {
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
const fr = /* @__PURE__ */ new Gl(), dr = /* @__PURE__ */ new cr(), hr = /* @__PURE__ */ new Gl(!0);
const os = (e) => e, fn = (e) => Reflect.getPrototypeOf(e);
function pr(e, t, n) {
  return function(...s) {
    const l = this.__v_raw, i = te(l), r = Pt(i), o = e === "entries" || e === Symbol.iterator && r, a = e === "keys" && r, d = l[e](...s), f = n ? os : t ? Cn : ge;
    return !t && ve(
      i,
      "iterate",
      a ? rs : St
    ), {
      // iterator protocol
      next() {
        const { value: h, done: p } = d.next();
        return p ? { value: h, done: p } : {
          value: o ? [f(h[0]), f(h[1])] : f(h),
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
function dn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function gr(e, t) {
  const n = {
    get(l) {
      const i = this.__v_raw, r = te(i), o = te(l);
      e || (Pe(l, o) && ve(r, "get", l), ve(r, "get", o));
      const { has: a } = fn(r), d = t ? os : e ? Cn : ge;
      if (a.call(r, l))
        return d(i.get(l));
      if (a.call(r, o))
        return d(i.get(o));
      i !== r && i.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && ve(te(l), "iterate", St), l.size;
    },
    has(l) {
      const i = this.__v_raw, r = te(i), o = te(l);
      return e || (Pe(l, o) && ve(r, "has", l), ve(r, "has", o)), l === o ? i.has(l) : i.has(l) || i.has(o);
    },
    forEach(l, i) {
      const r = this, o = r.__v_raw, a = te(o), d = t ? os : e ? Cn : ge;
      return !e && ve(a, "iterate", St), o.forEach((f, h) => l.call(i, d(f), d(h), r));
    }
  };
  return me(
    n,
    e ? {
      add: dn("add"),
      set: dn("set"),
      delete: dn("delete"),
      clear: dn("clear")
    } : {
      add(l) {
        !t && !Ie(l) && !ft(l) && (l = te(l));
        const i = te(this);
        return fn(i).has.call(i, l) || (i.add(l), et(i, "add", l, l)), this;
      },
      set(l, i) {
        !t && !Ie(i) && !ft(i) && (i = te(i));
        const r = te(this), { has: o, get: a } = fn(r);
        let d = o.call(r, l);
        d || (l = te(l), d = o.call(r, l));
        const f = a.call(r, l);
        return r.set(l, i), d ? Pe(i, f) && et(r, "set", l, i) : et(r, "add", l, i), this;
      },
      delete(l) {
        const i = te(this), { has: r, get: o } = fn(i);
        let a = r.call(i, l);
        a || (l = te(l), a = r.call(i, l)), o && o.call(i, l);
        const d = i.delete(l);
        return a && et(i, "delete", l, void 0), d;
      },
      clear() {
        const l = te(this), i = l.size !== 0, r = l.clear();
        return i && et(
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
    n[l] = pr(l, e, t);
  }), n;
}
function Es(e, t) {
  const n = gr(e, t);
  return (s, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_raw" ? s : Reflect.get(
    ne(n, l) && l in s ? n : s,
    l,
    i
  );
}
const mr = {
  get: /* @__PURE__ */ Es(!1, !1)
}, vr = {
  get: /* @__PURE__ */ Es(!1, !0)
}, br = {
  get: /* @__PURE__ */ Es(!0, !1)
};
const zl = /* @__PURE__ */ new WeakMap(), Jl = /* @__PURE__ */ new WeakMap(), Yl = /* @__PURE__ */ new WeakMap(), yr = /* @__PURE__ */ new WeakMap();
function xr(e) {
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
function Sr(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : xr(qi(e));
}
function Ps(e) {
  return ft(e) ? e : Vs(
    e,
    !1,
    fr,
    mr,
    zl
  );
}
function wr(e) {
  return Vs(
    e,
    !1,
    hr,
    vr,
    Jl
  );
}
function as(e) {
  return Vs(
    e,
    !0,
    dr,
    br,
    Yl
  );
}
function Vs(e, t, n, s, l) {
  if (!oe(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Sr(e);
  if (i === 0)
    return e;
  const r = l.get(e);
  if (r)
    return r;
  const o = new Proxy(
    e,
    i === 2 ? s : n
  );
  return l.set(e, o), o;
}
function Vt(e) {
  return ft(e) ? Vt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function ft(e) {
  return !!(e && e.__v_isReadonly);
}
function Ie(e) {
  return !!(e && e.__v_isShallow);
}
function Ms(e) {
  return e ? !!e.__v_raw : !1;
}
function te(e) {
  const t = e && e.__v_raw;
  return t ? te(t) : e;
}
function _r(e) {
  return !ne(e, "__v_skip") && Object.isExtensible(e) && Rl(e, "__v_skip", !0), e;
}
const ge = (e) => oe(e) ? Ps(e) : e, Cn = (e) => oe(e) ? as(e) : e;
function ye(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function W(e) {
  return Cr(e, !1);
}
function Cr(e, t) {
  return ye(e) ? e : new Tr(e, t);
}
class Tr {
  constructor(t, n) {
    this.dep = new Nn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : te(t), this._value = n ? t : ge(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Ie(t) || ft(t);
    t = s ? t : te(t), Pe(t, n) && (this._rawValue = t, this._value = s ? t : ge(t), this.dep.trigger());
  }
}
function Ue(e) {
  return ye(e) ? e.value : e;
}
const kr = {
  get: (e, t, n) => t === "__v_raw" ? e : Ue(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const l = e[t];
    return ye(l) && !ye(n) ? (l.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Xl(e) {
  return Vt(e) ? e : new Proxy(e, kr);
}
class Ar {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Nn(), { get: s, set: l } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = s, this._set = l;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Er(e) {
  return new Ar(e);
}
class Pr {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Nn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Qt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ce !== this)
      return Nl(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Hl(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Vr(e, t, n = !1) {
  let s, l;
  return z(e) ? s = e : (s = e.get, l = e.set), new Pr(s, l, n);
}
const hn = {}, Tn = /* @__PURE__ */ new WeakMap();
let bt;
function Mr(e, t = !1, n = bt) {
  if (n) {
    let s = Tn.get(n);
    s || Tn.set(n, s = []), s.push(e);
  }
}
function Or(e, t, n = Q) {
  const { immediate: s, deep: l, once: i, scheduler: r, augmentJob: o, call: a } = n, d = (M) => l ? M : Ie(M) || l === !1 || l === 0 ? tt(M, 1) : tt(M);
  let f, h, p, v, w = !1, k = !1;
  if (ye(e) ? (h = () => e.value, w = Ie(e)) : Vt(e) ? (h = () => d(e), w = !0) : H(e) ? (k = !0, w = e.some((M) => Vt(M) || Ie(M)), h = () => e.map((M) => {
    if (ye(M))
      return M.value;
    if (Vt(M))
      return d(M);
    if (z(M))
      return a ? a(M, 2) : M();
  })) : z(e) ? t ? h = a ? () => a(e, 2) : e : h = () => {
    if (p) {
      lt();
      try {
        p();
      } finally {
        it();
      }
    }
    const M = bt;
    bt = f;
    try {
      return a ? a(e, 3, [v]) : e(v);
    } finally {
      bt = M;
    }
  } : h = Je, t && l) {
    const M = h, J = l === !0 ? 1 / 0 : l;
    h = () => tt(M(), J);
  }
  const $ = sr(), R = () => {
    f.stop(), $ && $.active && Ss($.effects, f);
  };
  if (i && t) {
    const M = t;
    t = (...J) => {
      M(...J), R();
    };
  }
  let K = k ? new Array(e.length).fill(hn) : hn;
  const q = (M) => {
    if (!(!(f.flags & 1) || !f.dirty && !M))
      if (t) {
        const J = f.run();
        if (l || w || (k ? J.some((se, re) => Pe(se, K[re])) : Pe(J, K))) {
          p && p();
          const se = bt;
          bt = f;
          try {
            const re = [
              J,
              // pass undefined as the old value when it's changed for the first time
              K === hn ? void 0 : k && K[0] === hn ? [] : K,
              v
            ];
            K = J, a ? a(t, 3, re) : (
              // @ts-expect-error
              t(...re)
            );
          } finally {
            bt = se;
          }
        }
      } else
        f.run();
  };
  return o && o(q), f = new Ul(h), f.scheduler = r ? () => r(q, !1) : q, v = (M) => Mr(M, !1, f), p = f.onStop = () => {
    const M = Tn.get(f);
    if (M) {
      if (a)
        a(M, 4);
      else
        for (const J of M) J();
      Tn.delete(f);
    }
  }, t ? s ? q(!0) : K = f.run() : r ? r(q.bind(null, !0), !0) : f.run(), R.pause = f.pause.bind(f), R.resume = f.resume.bind(f), R.stop = R, R;
}
function tt(e, t = 1 / 0, n) {
  if (t <= 0 || !oe(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, ye(e))
    tt(e.value, t, n);
  else if (H(e))
    for (let s = 0; s < e.length; s++)
      tt(e[s], t, n);
  else if (Ut(e) || Pt(e))
    e.forEach((s) => {
      tt(s, t, n);
    });
  else if (Ml(e)) {
    for (const s in e)
      tt(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && tt(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function an(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (l) {
    Ln(l, t, n);
  }
}
function Ye(e, t, n, s) {
  if (z(e)) {
    const l = an(e, t, n, s);
    return l && Pl(l) && l.catch((i) => {
      Ln(i, t, n);
    }), l;
  }
  if (H(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(Ye(e[i], t, n, s));
    return l;
  }
}
function Ln(e, t, n, s = !0) {
  const l = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: r } = t && t.appContext.config || Q;
  if (t) {
    let o = t.parent;
    const a = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const f = o.ec;
      if (f) {
        for (let h = 0; h < f.length; h++)
          if (f[h](e, a, d) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      lt(), an(i, null, 10, [
        e,
        a,
        d
      ]), it();
      return;
    }
  }
  Rr(e, n, l, s, r);
}
function Rr(e, t, n, s = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const _e = [];
let qe = -1;
const Mt = [];
let at = null, kt = 0;
const Zl = /* @__PURE__ */ Promise.resolve();
let kn = null;
function Ql(e) {
  const t = kn || Zl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function $r(e) {
  let t = qe + 1, n = _e.length;
  for (; t < n; ) {
    const s = t + n >>> 1, l = _e[s], i = tn(l);
    i < e || i === e && l.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Os(e) {
  if (!(e.flags & 1)) {
    const t = tn(e), n = _e[_e.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= tn(n) ? _e.push(e) : _e.splice($r(t), 0, e), e.flags |= 1, ei();
  }
}
function ei() {
  kn || (kn = Zl.then(ni));
}
function Ir(e) {
  H(e) ? Mt.push(...e) : at && e.id === -1 ? at.splice(kt + 1, 0, e) : e.flags & 1 || (Mt.push(e), e.flags |= 1), ei();
}
function Zs(e, t, n = qe + 1) {
  for (; n < _e.length; n++) {
    const s = _e[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      _e.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function ti(e) {
  if (Mt.length) {
    const t = [...new Set(Mt)].sort(
      (n, s) => tn(n) - tn(s)
    );
    if (Mt.length = 0, at) {
      at.push(...t);
      return;
    }
    for (at = t, kt = 0; kt < at.length; kt++) {
      const n = at[kt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    at = null, kt = 0;
  }
}
const tn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ni(e) {
  try {
    for (qe = 0; qe < _e.length; qe++) {
      const t = _e[qe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), an(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; qe < _e.length; qe++) {
      const t = _e[qe];
      t && (t.flags &= -2);
    }
    qe = -1, _e.length = 0, ti(), kn = null, (_e.length || Mt.length) && ni();
  }
}
let be = null, si = null;
function An(e) {
  const t = be;
  return be = e, si = e && e.type.__scopeId || null, t;
}
function xt(e, t = be, n) {
  if (!t || e._n)
    return e;
  const s = (...l) => {
    s._d && Mn(-1);
    const i = An(t);
    let r;
    try {
      r = e(...l);
    } finally {
      An(i), s._d && Mn(1);
    }
    return r;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Re(e, t) {
  if (be === null)
    return e;
  const n = Wn(be), s = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    let [i, r, o, a = Q] = t[l];
    i && (z(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && tt(r), s.push({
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
function mt(e, t, n, s) {
  const l = e.dirs, i = t && t.dirs;
  for (let r = 0; r < l.length; r++) {
    const o = l[r];
    i && (o.oldValue = i[r].value);
    let a = o.dir[s];
    a && (lt(), Ye(a, n, 8, [
      e.el,
      o,
      e,
      t
    ]), it());
  }
}
const li = Symbol("_vte"), Fr = (e) => e.__isTeleport, zt = (e) => e && (e.disabled || e.disabled === ""), Qs = (e) => e && (e.defer || e.defer === ""), el = (e) => typeof SVGElement < "u" && e instanceof SVGElement, tl = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, us = (e, t) => {
  const n = e && e.to;
  return he(n) ? t ? t(n) : null : n;
}, ii = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, s, l, i, r, o, a, d) {
    const {
      mc: f,
      pc: h,
      pbc: p,
      o: { insert: v, querySelector: w, createText: k, createComment: $ }
    } = d, R = zt(t.props);
    let { shapeFlag: K, children: q, dynamicChildren: M } = t;
    if (e == null) {
      const J = t.el = k(""), se = t.anchor = k("");
      v(J, n, s), v(se, n, s);
      const re = (de, pe) => {
        K & 16 && f(
          q,
          de,
          pe,
          l,
          i,
          r,
          o,
          a
        );
      }, ae = () => {
        const de = t.target = us(t.props, w), pe = ri(de, t, k, v);
        de && (r !== "svg" && el(de) ? r = "svg" : r !== "mathml" && tl(de) && (r = "mathml"), l && l.isCE && (l.ce._teleportTargets || (l.ce._teleportTargets = /* @__PURE__ */ new Set())).add(de), R || (re(de, pe), vn(t, !1)));
      };
      R && (re(n, se), vn(t, !0)), Qs(t.props) ? (t.el.__isMounted = !1, Se(() => {
        ae(), delete t.el.__isMounted;
      }, i)) : ae();
    } else {
      if (Qs(t.props) && e.el.__isMounted === !1) {
        Se(() => {
          ii.process(
            e,
            t,
            n,
            s,
            l,
            i,
            r,
            o,
            a,
            d
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const J = t.anchor = e.anchor, se = t.target = e.target, re = t.targetAnchor = e.targetAnchor, ae = zt(e.props), de = ae ? n : se, pe = ae ? J : re;
      if (r === "svg" || el(se) ? r = "svg" : (r === "mathml" || tl(se)) && (r = "mathml"), M ? (p(
        e.dynamicChildren,
        M,
        de,
        l,
        i,
        r,
        o
      ), Ds(e, t, !0)) : a || h(
        e,
        t,
        de,
        pe,
        l,
        i,
        r,
        o,
        !1
      ), R)
        ae ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : pn(
          t,
          n,
          J,
          d,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const Ve = t.target = us(
          t.props,
          w
        );
        Ve && pn(
          t,
          Ve,
          null,
          d,
          0
        );
      } else ae && pn(
        t,
        se,
        re,
        d,
        1
      );
      vn(t, R);
    }
  },
  remove(e, t, n, { um: s, o: { remove: l } }, i) {
    const {
      shapeFlag: r,
      children: o,
      anchor: a,
      targetStart: d,
      targetAnchor: f,
      target: h,
      props: p
    } = e;
    if (h && (l(d), l(f)), i && l(a), r & 16) {
      const v = i || !zt(p);
      for (let w = 0; w < o.length; w++) {
        const k = o[w];
        s(
          k,
          t,
          n,
          v,
          !!k.dynamicChildren
        );
      }
    }
  },
  move: pn,
  hydrate: Ur
};
function pn(e, t, n, { o: { insert: s }, m: l }, i = 2) {
  i === 0 && s(e.targetAnchor, t, n);
  const { el: r, anchor: o, shapeFlag: a, children: d, props: f } = e, h = i === 2;
  if (h && s(r, t, n), (!h || zt(f)) && a & 16)
    for (let p = 0; p < d.length; p++)
      l(
        d[p],
        t,
        n,
        2
      );
  h && s(o, t, n);
}
function Ur(e, t, n, s, l, i, {
  o: { nextSibling: r, parentNode: o, querySelector: a, insert: d, createText: f }
}, h) {
  function p(k, $, R, K) {
    $.anchor = h(
      r(k),
      $,
      o(k),
      n,
      s,
      l,
      i
    ), $.targetStart = R, $.targetAnchor = K;
  }
  const v = t.target = us(
    t.props,
    a
  ), w = zt(t.props);
  if (v) {
    const k = v._lpa || v.firstChild;
    if (t.shapeFlag & 16)
      if (w)
        p(
          e,
          t,
          k,
          k && r(k)
        );
      else {
        t.anchor = r(e);
        let $ = k;
        for (; $; ) {
          if ($ && $.nodeType === 8) {
            if ($.data === "teleport start anchor")
              t.targetStart = $;
            else if ($.data === "teleport anchor") {
              t.targetAnchor = $, v._lpa = t.targetAnchor && r(t.targetAnchor);
              break;
            }
          }
          $ = r($);
        }
        t.targetAnchor || ri(v, t, f, d), h(
          k && r(k),
          t,
          v,
          n,
          s,
          l,
          i
        );
      }
    vn(t, w);
  } else w && t.shapeFlag & 16 && p(e, t, e, r(e));
  return t.anchor && r(t.anchor);
}
const Dr = ii;
function vn(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let s, l;
    for (t ? (s = e.el, l = e.anchor) : (s = e.targetStart, l = e.targetAnchor); s && s !== l; )
      s.nodeType === 1 && s.setAttribute("data-v-owner", n.uid), s = s.nextSibling;
    n.ut();
  }
}
function ri(e, t, n, s) {
  const l = t.targetStart = n(""), i = t.targetAnchor = n("");
  return l[li] = i, e && (s(l, e), s(i, e)), i;
}
const Nr = Symbol("_leaveCb");
function Rs(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Rs(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function $s(e, t) {
  return z(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    me({ name: e.name }, t, { setup: e })
  ) : e;
}
function oi() {
  const e = Hs();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ai(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const En = /* @__PURE__ */ new WeakMap();
function Jt(e, t, n, s, l = !1) {
  if (H(e)) {
    e.forEach(
      (w, k) => Jt(
        w,
        t && (H(t) ? t[k] : t),
        n,
        s,
        l
      )
    );
    return;
  }
  if (Ot(s) && !l) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Jt(e, t, n, s.component.subTree);
    return;
  }
  const i = s.shapeFlag & 4 ? Wn(s.component) : s.el, r = l ? null : i, { i: o, r: a } = e, d = t && t.r, f = o.refs === Q ? o.refs = {} : o.refs, h = o.setupState, p = te(h), v = h === Q ? El : (w) => ne(p, w);
  if (d != null && d !== a) {
    if (nl(t), he(d))
      f[d] = null, v(d) && (h[d] = null);
    else if (ye(d)) {
      d.value = null;
      const w = t;
      w.k && (f[w.k] = null);
    }
  }
  if (z(a))
    an(a, o, 12, [r, f]);
  else {
    const w = he(a), k = ye(a);
    if (w || k) {
      const $ = () => {
        if (e.f) {
          const R = w ? v(a) ? h[a] : f[a] : a.value;
          if (l)
            H(R) && Ss(R, i);
          else if (H(R))
            R.includes(i) || R.push(i);
          else if (w)
            f[a] = [i], v(a) && (h[a] = f[a]);
          else {
            const K = [i];
            a.value = K, e.k && (f[e.k] = K);
          }
        } else w ? (f[a] = r, v(a) && (h[a] = r)) : k && (a.value = r, e.k && (f[e.k] = r));
      };
      if (r) {
        const R = () => {
          $(), En.delete(e);
        };
        R.id = -1, En.set(e, R), Se(R, n);
      } else
        nl(e), $();
    }
  }
}
function nl(e) {
  const t = En.get(e);
  t && (t.flags |= 8, En.delete(e));
}
Un().requestIdleCallback;
Un().cancelIdleCallback;
const Ot = (e) => !!e.type.__asyncLoader, ui = (e) => e.type.__isKeepAlive;
function jr(e, t) {
  ci(e, "a", t);
}
function Lr(e, t) {
  ci(e, "da", t);
}
function ci(e, t, n = Ce) {
  const s = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if (Hn(t, s, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      ui(l.parent.vnode) && Hr(s, t, n, l), l = l.parent;
  }
}
function Hr(e, t, n, s) {
  const l = Hn(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  di(() => {
    Ss(s[t], l);
  }, n);
}
function Hn(e, t, n = Ce, s = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...r) => {
      lt();
      const o = un(n), a = Ye(t, n, e, r);
      return o(), it(), a;
    });
    return s ? l.unshift(i) : l.push(i), i;
  }
}
const ot = (e) => (t, n = Ce) => {
  (!ln || e === "sp") && Hn(e, (...s) => t(...s), n);
}, Br = ot("bm"), fi = ot("m"), Kr = ot(
  "bu"
), Wr = ot("u"), qr = ot(
  "bum"
), di = ot("um"), Gr = ot(
  "sp"
), zr = ot("rtg"), Jr = ot("rtc");
function Yr(e, t = Ce) {
  Hn("ec", e, t);
}
const Xr = Symbol.for("v-ndc");
function Oe(e, t, n, s) {
  let l;
  const i = n, r = H(e);
  if (r || he(e)) {
    const o = r && Vt(e);
    let a = !1, d = !1;
    o && (a = !Ie(e), d = ft(e), e = jn(e)), l = new Array(e.length);
    for (let f = 0, h = e.length; f < h; f++)
      l[f] = t(
        a ? d ? Cn(ge(e[f])) : ge(e[f]) : e[f],
        f,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    l = new Array(e);
    for (let o = 0; o < e; o++)
      l[o] = t(o + 1, o, void 0, i);
  } else if (oe(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (o, a) => t(o, a, void 0, i)
      );
    else {
      const o = Object.keys(e);
      l = new Array(o.length);
      for (let a = 0, d = o.length; a < d; a++) {
        const f = o[a];
        l[a] = t(e[f], f, a, i);
      }
    }
  else
    l = [];
  return l;
}
function hi(e, t, n = {}, s, l) {
  if (be.ce || be.parent && Ot(be.parent) && be.parent.ce) {
    const d = Object.keys(n).length > 0;
    return E(), Ct(
      ie,
      null,
      [ee("slot", n, s)],
      d ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), E();
  const r = i && pi(i(n)), o = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  r && r.key, a = Ct(
    ie,
    {
      key: (o && !je(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!r && s ? "_fb" : "")
    },
    r || [],
    r && e._ === 1 ? 64 : -2
  );
  return a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), i && i._c && (i._d = !0), a;
}
function pi(e) {
  return e.some((t) => sn(t) ? !(t.type === rt || t.type === ie && !pi(t.children)) : !0) ? e : null;
}
const cs = (e) => e ? Ri(e) ? Wn(e) : cs(e.parent) : null, Yt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ me(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => cs(e.parent),
    $root: (e) => cs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => mi(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Os(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ql.bind(e.proxy)),
    $watch: (e) => So.bind(e)
  })
), Zn = (e, t) => e !== Q && !e.__isScriptSetup && ne(e, t), Zr = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: l, props: i, accessCache: r, type: o, appContext: a } = e;
    let d;
    if (t[0] !== "$") {
      const v = r[t];
      if (v !== void 0)
        switch (v) {
          case 1:
            return s[t];
          case 2:
            return l[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (Zn(s, t))
          return r[t] = 1, s[t];
        if (l !== Q && ne(l, t))
          return r[t] = 2, l[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && ne(d, t)
        )
          return r[t] = 3, i[t];
        if (n !== Q && ne(n, t))
          return r[t] = 4, n[t];
        fs && (r[t] = 0);
      }
    }
    const f = Yt[t];
    let h, p;
    if (f)
      return t === "$attrs" && ve(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (n !== Q && ne(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      p = a.config.globalProperties, ne(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: l, ctx: i } = e;
    return Zn(l, t) ? (l[t] = n, !0) : s !== Q && ne(s, t) ? (s[t] = n, !0) : ne(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: l, propsOptions: i, type: r }
  }, o) {
    let a, d;
    return !!(n[o] || e !== Q && o[0] !== "$" && ne(e, o) || Zn(t, o) || (a = i[0]) && ne(a, o) || ne(s, o) || ne(Yt, o) || ne(l.config.globalProperties, o) || (d = r.__cssModules) && d[o]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ne(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Pn(e) {
  return H(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Is(e, t) {
  return !e || !t ? e || t : H(e) && H(t) ? e.concat(t) : me({}, Pn(e), Pn(t));
}
let fs = !0;
function Qr(e) {
  const t = mi(e), n = e.proxy, s = e.ctx;
  fs = !1, t.beforeCreate && sl(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: i,
    methods: r,
    watch: o,
    provide: a,
    inject: d,
    // lifecycle
    created: f,
    beforeMount: h,
    mounted: p,
    beforeUpdate: v,
    updated: w,
    activated: k,
    deactivated: $,
    beforeDestroy: R,
    beforeUnmount: K,
    destroyed: q,
    unmounted: M,
    render: J,
    renderTracked: se,
    renderTriggered: re,
    errorCaptured: ae,
    serverPrefetch: de,
    // public API
    expose: pe,
    inheritAttrs: Ve,
    // assets
    components: Y,
    directives: I,
    filters: j
  } = t;
  if (d && eo(d, s, null), r)
    for (const m in r) {
      const D = r[m];
      z(D) && (s[m] = D.bind(n));
    }
  if (l) {
    const m = l.call(n, n);
    oe(m) && (e.data = Ps(m));
  }
  if (fs = !0, i)
    for (const m in i) {
      const D = i[m], Te = z(D) ? D.bind(n, n) : z(D.get) ? D.get.bind(n, n) : Je, pt = !z(D) && z(D.set) ? D.set.bind(n) : Je, gt = Kt({
        get: Te,
        set: pt
      });
      Object.defineProperty(s, m, {
        enumerable: !0,
        configurable: !0,
        get: () => gt.value,
        set: (Le) => gt.value = Le
      });
    }
  if (o)
    for (const m in o)
      gi(o[m], s, n, m);
  if (a) {
    const m = z(a) ? a.call(n) : a;
    Reflect.ownKeys(m).forEach((D) => {
      ro(D, m[D]);
    });
  }
  f && sl(f, e, "c");
  function _(m, D) {
    H(D) ? D.forEach((Te) => m(Te.bind(n))) : D && m(D.bind(n));
  }
  if (_(Br, h), _(fi, p), _(Kr, v), _(Wr, w), _(jr, k), _(Lr, $), _(Yr, ae), _(Jr, se), _(zr, re), _(qr, K), _(di, M), _(Gr, de), H(pe))
    if (pe.length) {
      const m = e.exposed || (e.exposed = {});
      pe.forEach((D) => {
        Object.defineProperty(m, D, {
          get: () => n[D],
          set: (Te) => n[D] = Te,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  J && e.render === Je && (e.render = J), Ve != null && (e.inheritAttrs = Ve), Y && (e.components = Y), I && (e.directives = I), de && ai(e);
}
function eo(e, t, n = Je) {
  H(e) && (e = ds(e));
  for (const s in e) {
    const l = e[s];
    let i;
    oe(l) ? "default" in l ? i = bn(
      l.from || s,
      l.default,
      !0
    ) : i = bn(l.from || s) : i = bn(l), ye(i) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (r) => i.value = r
    }) : t[s] = i;
  }
}
function sl(e, t, n) {
  Ye(
    H(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function gi(e, t, n, s) {
  let l = s.includes(".") ? Ai(n, s) : () => n[s];
  if (he(e)) {
    const i = t[e];
    z(i) && yn(l, i);
  } else if (z(e))
    yn(l, e.bind(n));
  else if (oe(e))
    if (H(e))
      e.forEach((i) => gi(i, t, n, s));
    else {
      const i = z(e.handler) ? e.handler.bind(n) : t[e.handler];
      z(i) && yn(l, i, e);
    }
}
function mi(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: r }
  } = e.appContext, o = i.get(t);
  let a;
  return o ? a = o : !l.length && !n && !s ? a = t : (a = {}, l.length && l.forEach(
    (d) => Vn(a, d, r, !0)
  ), Vn(a, t, r)), oe(t) && i.set(t, a), a;
}
function Vn(e, t, n, s = !1) {
  const { mixins: l, extends: i } = t;
  i && Vn(e, i, n, !0), l && l.forEach(
    (r) => Vn(e, r, n, !0)
  );
  for (const r in t)
    if (!(s && r === "expose")) {
      const o = to[r] || n && n[r];
      e[r] = o ? o(e[r], t[r]) : t[r];
    }
  return e;
}
const to = {
  data: ll,
  props: il,
  emits: il,
  // objects
  methods: Bt,
  computed: Bt,
  // lifecycle
  beforeCreate: xe,
  created: xe,
  beforeMount: xe,
  mounted: xe,
  beforeUpdate: xe,
  updated: xe,
  beforeDestroy: xe,
  beforeUnmount: xe,
  destroyed: xe,
  unmounted: xe,
  activated: xe,
  deactivated: xe,
  errorCaptured: xe,
  serverPrefetch: xe,
  // assets
  components: Bt,
  directives: Bt,
  // watch
  watch: so,
  // provide / inject
  provide: ll,
  inject: no
};
function ll(e, t) {
  return t ? e ? function() {
    return me(
      z(e) ? e.call(this, this) : e,
      z(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function no(e, t) {
  return Bt(ds(e), ds(t));
}
function ds(e) {
  if (H(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function xe(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Bt(e, t) {
  return e ? me(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function il(e, t) {
  return e ? H(e) && H(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : me(
    /* @__PURE__ */ Object.create(null),
    Pn(e),
    Pn(t ?? {})
  ) : t;
}
function so(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = me(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = xe(e[s], t[s]);
  return n;
}
function vi() {
  return {
    app: null,
    config: {
      isNativeTag: El,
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
let lo = 0;
function io(e, t) {
  return function(s, l = null) {
    z(s) || (s = me({}, s)), l != null && !oe(l) && (l = null);
    const i = vi(), r = /* @__PURE__ */ new WeakSet(), o = [];
    let a = !1;
    const d = i.app = {
      _uid: lo++,
      _component: s,
      _props: l,
      _container: null,
      _context: i,
      _instance: null,
      version: jo,
      get config() {
        return i.config;
      },
      set config(f) {
      },
      use(f, ...h) {
        return r.has(f) || (f && z(f.install) ? (r.add(f), f.install(d, ...h)) : z(f) && (r.add(f), f(d, ...h))), d;
      },
      mixin(f) {
        return i.mixins.includes(f) || i.mixins.push(f), d;
      },
      component(f, h) {
        return h ? (i.components[f] = h, d) : i.components[f];
      },
      directive(f, h) {
        return h ? (i.directives[f] = h, d) : i.directives[f];
      },
      mount(f, h, p) {
        if (!a) {
          const v = d._ceVNode || ee(s, l);
          return v.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(v, f, p), a = !0, d._container = f, f.__vue_app__ = d, Wn(v.component);
        }
      },
      onUnmount(f) {
        o.push(f);
      },
      unmount() {
        a && (Ye(
          o,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(f, h) {
        return i.provides[f] = h, d;
      },
      runWithContext(f) {
        const h = Rt;
        Rt = d;
        try {
          return f();
        } finally {
          Rt = h;
        }
      }
    };
    return d;
  };
}
let Rt = null;
function ro(e, t) {
  if (Ce) {
    let n = Ce.provides;
    const s = Ce.parent && Ce.parent.provides;
    s === n && (n = Ce.provides = Object.create(s)), n[e] = t;
  }
}
function bn(e, t, n = !1) {
  const s = Hs();
  if (s || Rt) {
    let l = Rt ? Rt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && z(t) ? t.call(s && s.proxy) : t;
  }
}
const bi = {}, yi = () => Object.create(bi), xi = (e) => Object.getPrototypeOf(e) === bi;
function oo(e, t, n, s = !1) {
  const l = {}, i = yi();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Si(e, t, l, i);
  for (const r in e.propsOptions[0])
    r in l || (l[r] = void 0);
  n ? e.props = s ? l : wr(l) : e.type.props ? e.props = l : e.props = i, e.attrs = i;
}
function ao(e, t, n, s) {
  const {
    props: l,
    attrs: i,
    vnode: { patchFlag: r }
  } = e, o = te(l), [a] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const f = e.vnode.dynamicProps;
      for (let h = 0; h < f.length; h++) {
        let p = f[h];
        if (Bn(e.emitsOptions, p))
          continue;
        const v = t[p];
        if (a)
          if (ne(i, p))
            v !== i[p] && (i[p] = v, d = !0);
          else {
            const w = st(p);
            l[w] = hs(
              a,
              o,
              w,
              v,
              e,
              !1
            );
          }
        else
          v !== i[p] && (i[p] = v, d = !0);
      }
    }
  } else {
    Si(e, t, l, i) && (d = !0);
    let f;
    for (const h in o)
      (!t || // for camelCase
      !ne(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = ht(h)) === h || !ne(t, f))) && (a ? n && // for camelCase
      (n[h] !== void 0 || // for kebab-case
      n[f] !== void 0) && (l[h] = hs(
        a,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete l[h]);
    if (i !== o)
      for (const h in i)
        (!t || !ne(t, h)) && (delete i[h], d = !0);
  }
  d && et(e.attrs, "set", "");
}
function Si(e, t, n, s) {
  const [l, i] = e.propsOptions;
  let r = !1, o;
  if (t)
    for (let a in t) {
      if (Wt(a))
        continue;
      const d = t[a];
      let f;
      l && ne(l, f = st(a)) ? !i || !i.includes(f) ? n[f] = d : (o || (o = {}))[f] = d : Bn(e.emitsOptions, a) || (!(a in s) || d !== s[a]) && (s[a] = d, r = !0);
    }
  if (i) {
    const a = te(n), d = o || Q;
    for (let f = 0; f < i.length; f++) {
      const h = i[f];
      n[h] = hs(
        l,
        a,
        h,
        d[h],
        e,
        !ne(d, h)
      );
    }
  }
  return r;
}
function hs(e, t, n, s, l, i) {
  const r = e[n];
  if (r != null) {
    const o = ne(r, "default");
    if (o && s === void 0) {
      const a = r.default;
      if (r.type !== Function && !r.skipFactory && z(a)) {
        const { propsDefaults: d } = l;
        if (n in d)
          s = d[n];
        else {
          const f = un(l);
          s = d[n] = a.call(
            null,
            t
          ), f();
        }
      } else
        s = a;
      l.ce && l.ce._setProp(n, s);
    }
    r[
      0
      /* shouldCast */
    ] && (i && !o ? s = !1 : r[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === ht(n)) && (s = !0));
  }
  return s;
}
const uo = /* @__PURE__ */ new WeakMap();
function wi(e, t, n = !1) {
  const s = n ? uo : t.propsCache, l = s.get(e);
  if (l)
    return l;
  const i = e.props, r = {}, o = [];
  let a = !1;
  if (!z(e)) {
    const f = (h) => {
      a = !0;
      const [p, v] = wi(h, t, !0);
      me(r, p), v && o.push(...v);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!i && !a)
    return oe(e) && s.set(e, Et), Et;
  if (H(i))
    for (let f = 0; f < i.length; f++) {
      const h = st(i[f]);
      rl(h) && (r[h] = Q);
    }
  else if (i)
    for (const f in i) {
      const h = st(f);
      if (rl(h)) {
        const p = i[f], v = r[h] = H(p) || z(p) ? { type: p } : me({}, p), w = v.type;
        let k = !1, $ = !0;
        if (H(w))
          for (let R = 0; R < w.length; ++R) {
            const K = w[R], q = z(K) && K.name;
            if (q === "Boolean") {
              k = !0;
              break;
            } else q === "String" && ($ = !1);
          }
        else
          k = z(w) && w.name === "Boolean";
        v[
          0
          /* shouldCast */
        ] = k, v[
          1
          /* shouldCastTrue */
        ] = $, (k || ne(v, "default")) && o.push(h);
      }
    }
  const d = [r, o];
  return oe(e) && s.set(e, d), d;
}
function rl(e) {
  return e[0] !== "$" && !Wt(e);
}
const Fs = (e) => e === "_" || e === "_ctx" || e === "$stable", Us = (e) => H(e) ? e.map(ze) : [ze(e)], co = (e, t, n) => {
  if (t._n)
    return t;
  const s = xt((...l) => Us(t(...l)), n);
  return s._c = !1, s;
}, _i = (e, t, n) => {
  const s = e._ctx;
  for (const l in e) {
    if (Fs(l)) continue;
    const i = e[l];
    if (z(i))
      t[l] = co(l, i, s);
    else if (i != null) {
      const r = Us(i);
      t[l] = () => r;
    }
  }
}, Ci = (e, t) => {
  const n = Us(t);
  e.slots.default = () => n;
}, Ti = (e, t, n) => {
  for (const s in t)
    (n || !Fs(s)) && (e[s] = t[s]);
}, fo = (e, t, n) => {
  const s = e.slots = yi();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (Ti(s, t, n), n && Rl(s, "_", l, !0)) : _i(t, s);
  } else t && Ci(e, t);
}, ho = (e, t, n) => {
  const { vnode: s, slots: l } = e;
  let i = !0, r = Q;
  if (s.shapeFlag & 32) {
    const o = t._;
    o ? n && o === 1 ? i = !1 : Ti(l, t, n) : (i = !t.$stable, _i(t, l)), r = t;
  } else t && (Ci(e, t), r = { default: 1 });
  if (i)
    for (const o in l)
      !Fs(o) && r[o] == null && delete l[o];
}, Se = Eo;
function po(e) {
  return go(e);
}
function go(e, t) {
  const n = Un();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: l,
    patchProp: i,
    createElement: r,
    createText: o,
    createComment: a,
    setText: d,
    setElementText: f,
    parentNode: h,
    nextSibling: p,
    setScopeId: v = Je,
    insertStaticContent: w
  } = e, k = (u, c, g, x = null, b = null, y = null, A = void 0, T = null, C = !!c.dynamicChildren) => {
    if (u === c)
      return;
    u && !Ht(u, c) && (x = cn(u), Le(u, b, y, !0), u = null), c.patchFlag === -2 && (C = !1, c.dynamicChildren = null);
    const { type: S, ref: B, shapeFlag: V } = c;
    switch (S) {
      case Kn:
        $(u, c, g, x);
        break;
      case rt:
        R(u, c, g, x);
        break;
      case es:
        u == null && K(c, g, x, A);
        break;
      case ie:
        Y(
          u,
          c,
          g,
          x,
          b,
          y,
          A,
          T,
          C
        );
        break;
      default:
        V & 1 ? J(
          u,
          c,
          g,
          x,
          b,
          y,
          A,
          T,
          C
        ) : V & 6 ? I(
          u,
          c,
          g,
          x,
          b,
          y,
          A,
          T,
          C
        ) : (V & 64 || V & 128) && S.process(
          u,
          c,
          g,
          x,
          b,
          y,
          A,
          T,
          C,
          Nt
        );
    }
    B != null && b ? Jt(B, u && u.ref, y, c || u, !c) : B == null && u && u.ref != null && Jt(u.ref, null, y, u, !0);
  }, $ = (u, c, g, x) => {
    if (u == null)
      s(
        c.el = o(c.children),
        g,
        x
      );
    else {
      const b = c.el = u.el;
      c.children !== u.children && d(b, c.children);
    }
  }, R = (u, c, g, x) => {
    u == null ? s(
      c.el = a(c.children || ""),
      g,
      x
    ) : c.el = u.el;
  }, K = (u, c, g, x) => {
    [u.el, u.anchor] = w(
      u.children,
      c,
      g,
      x,
      u.el,
      u.anchor
    );
  }, q = ({ el: u, anchor: c }, g, x) => {
    let b;
    for (; u && u !== c; )
      b = p(u), s(u, g, x), u = b;
    s(c, g, x);
  }, M = ({ el: u, anchor: c }) => {
    let g;
    for (; u && u !== c; )
      g = p(u), l(u), u = g;
    l(c);
  }, J = (u, c, g, x, b, y, A, T, C) => {
    c.type === "svg" ? A = "svg" : c.type === "math" && (A = "mathml"), u == null ? se(
      c,
      g,
      x,
      b,
      y,
      A,
      T,
      C
    ) : de(
      u,
      c,
      b,
      y,
      A,
      T,
      C
    );
  }, se = (u, c, g, x, b, y, A, T) => {
    let C, S;
    const { props: B, shapeFlag: V, transition: L, dirs: G } = u;
    if (C = u.el = r(
      u.type,
      y,
      B && B.is,
      B
    ), V & 8 ? f(C, u.children) : V & 16 && ae(
      u.children,
      C,
      null,
      x,
      b,
      Qn(u, y),
      A,
      T
    ), G && mt(u, null, x, "created"), re(C, u, u.scopeId, A, x), B) {
      for (const ue in B)
        ue !== "value" && !Wt(ue) && i(C, ue, null, B[ue], y, x);
      "value" in B && i(C, "value", null, B.value, y), (S = B.onVnodeBeforeMount) && We(S, x, u);
    }
    G && mt(u, null, x, "beforeMount");
    const Z = mo(b, L);
    Z && L.beforeEnter(C), s(C, c, g), ((S = B && B.onVnodeMounted) || Z || G) && Se(() => {
      S && We(S, x, u), Z && L.enter(C), G && mt(u, null, x, "mounted");
    }, b);
  }, re = (u, c, g, x, b) => {
    if (g && v(u, g), x)
      for (let y = 0; y < x.length; y++)
        v(u, x[y]);
    if (b) {
      let y = b.subTree;
      if (c === y || Vi(y.type) && (y.ssContent === c || y.ssFallback === c)) {
        const A = b.vnode;
        re(
          u,
          A,
          A.scopeId,
          A.slotScopeIds,
          b.parent
        );
      }
    }
  }, ae = (u, c, g, x, b, y, A, T, C = 0) => {
    for (let S = C; S < u.length; S++) {
      const B = u[S] = T ? ut(u[S]) : ze(u[S]);
      k(
        null,
        B,
        c,
        g,
        x,
        b,
        y,
        A,
        T
      );
    }
  }, de = (u, c, g, x, b, y, A) => {
    const T = c.el = u.el;
    let { patchFlag: C, dynamicChildren: S, dirs: B } = c;
    C |= u.patchFlag & 16;
    const V = u.props || Q, L = c.props || Q;
    let G;
    if (g && vt(g, !1), (G = L.onVnodeBeforeUpdate) && We(G, g, c, u), B && mt(c, u, g, "beforeUpdate"), g && vt(g, !0), (V.innerHTML && L.innerHTML == null || V.textContent && L.textContent == null) && f(T, ""), S ? pe(
      u.dynamicChildren,
      S,
      T,
      g,
      x,
      Qn(c, b),
      y
    ) : A || D(
      u,
      c,
      T,
      null,
      g,
      x,
      Qn(c, b),
      y,
      !1
    ), C > 0) {
      if (C & 16)
        Ve(T, V, L, g, b);
      else if (C & 2 && V.class !== L.class && i(T, "class", null, L.class, b), C & 4 && i(T, "style", V.style, L.style, b), C & 8) {
        const Z = c.dynamicProps;
        for (let ue = 0; ue < Z.length; ue++) {
          const le = Z[ue], ke = V[le], Ae = L[le];
          (Ae !== ke || le === "value") && i(T, le, ke, Ae, b, g);
        }
      }
      C & 1 && u.children !== c.children && f(T, c.children);
    } else !A && S == null && Ve(T, V, L, g, b);
    ((G = L.onVnodeUpdated) || B) && Se(() => {
      G && We(G, g, c, u), B && mt(c, u, g, "updated");
    }, x);
  }, pe = (u, c, g, x, b, y, A) => {
    for (let T = 0; T < c.length; T++) {
      const C = u[T], S = c[T], B = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        C.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (C.type === ie || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ht(C, S) || // - In the case of a component, it could contain anything.
        C.shapeFlag & 198) ? h(C.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          g
        )
      );
      k(
        C,
        S,
        B,
        null,
        x,
        b,
        y,
        A,
        !0
      );
    }
  }, Ve = (u, c, g, x, b) => {
    if (c !== g) {
      if (c !== Q)
        for (const y in c)
          !Wt(y) && !(y in g) && i(
            u,
            y,
            c[y],
            null,
            b,
            x
          );
      for (const y in g) {
        if (Wt(y)) continue;
        const A = g[y], T = c[y];
        A !== T && y !== "value" && i(u, y, T, A, b, x);
      }
      "value" in g && i(u, "value", c.value, g.value, b);
    }
  }, Y = (u, c, g, x, b, y, A, T, C) => {
    const S = c.el = u ? u.el : o(""), B = c.anchor = u ? u.anchor : o("");
    let { patchFlag: V, dynamicChildren: L, slotScopeIds: G } = c;
    G && (T = T ? T.concat(G) : G), u == null ? (s(S, g, x), s(B, g, x), ae(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      c.children || [],
      g,
      B,
      b,
      y,
      A,
      T,
      C
    )) : V > 0 && V & 64 && L && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    u.dynamicChildren ? (pe(
      u.dynamicChildren,
      L,
      g,
      b,
      y,
      A,
      T
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (c.key != null || b && c === b.subTree) && Ds(
      u,
      c,
      !0
      /* shallow */
    )) : D(
      u,
      c,
      g,
      B,
      b,
      y,
      A,
      T,
      C
    );
  }, I = (u, c, g, x, b, y, A, T, C) => {
    c.slotScopeIds = T, u == null ? c.shapeFlag & 512 ? b.ctx.activate(
      c,
      g,
      x,
      A,
      C
    ) : j(
      c,
      g,
      x,
      b,
      y,
      A,
      C
    ) : U(u, c, C);
  }, j = (u, c, g, x, b, y, A) => {
    const T = u.component = $o(
      u,
      x,
      b
    );
    if (ui(u) && (T.ctx.renderer = Nt), Io(T, !1, A), T.asyncDep) {
      if (b && b.registerDep(T, _, A), !u.el) {
        const C = T.subTree = ee(rt);
        R(null, C, c, g), u.placeholder = C.el;
      }
    } else
      _(
        T,
        u,
        c,
        g,
        b,
        y,
        A
      );
  }, U = (u, c, g) => {
    const x = c.component = u.component;
    if (ko(u, c, g))
      if (x.asyncDep && !x.asyncResolved) {
        m(x, c, g);
        return;
      } else
        x.next = c, x.update();
    else
      c.el = u.el, x.vnode = c;
  }, _ = (u, c, g, x, b, y, A) => {
    const T = () => {
      if (u.isMounted) {
        let { next: V, bu: L, u: G, parent: Z, vnode: ue } = u;
        {
          const Be = ki(u);
          if (Be) {
            V && (V.el = ue.el, m(u, V, A)), Be.asyncDep.then(() => {
              u.isUnmounted || T();
            });
            return;
          }
        }
        let le = V, ke;
        vt(u, !1), V ? (V.el = ue.el, m(u, V, A)) : V = ue, L && mn(L), (ke = V.props && V.props.onVnodeBeforeUpdate) && We(ke, Z, V, ue), vt(u, !0);
        const Ae = al(u), He = u.subTree;
        u.subTree = Ae, k(
          He,
          Ae,
          // parent may have changed if it's in a teleport
          h(He.el),
          // anchor may have changed if it's in a fragment
          cn(He),
          u,
          b,
          y
        ), V.el = Ae.el, le === null && Ao(u, Ae.el), G && Se(G, b), (ke = V.props && V.props.onVnodeUpdated) && Se(
          () => We(ke, Z, V, ue),
          b
        );
      } else {
        let V;
        const { el: L, props: G } = c, { bm: Z, m: ue, parent: le, root: ke, type: Ae } = u, He = Ot(c);
        vt(u, !1), Z && mn(Z), !He && (V = G && G.onVnodeBeforeMount) && We(V, le, c), vt(u, !0);
        {
          ke.ce && // @ts-expect-error _def is private
          ke.ce._def.shadowRoot !== !1 && ke.ce._injectChildStyle(Ae);
          const Be = u.subTree = al(u);
          k(
            null,
            Be,
            g,
            x,
            u,
            b,
            y
          ), c.el = Be.el;
        }
        if (ue && Se(ue, b), !He && (V = G && G.onVnodeMounted)) {
          const Be = c;
          Se(
            () => We(V, le, Be),
            b
          );
        }
        (c.shapeFlag & 256 || le && Ot(le.vnode) && le.vnode.shapeFlag & 256) && u.a && Se(u.a, b), u.isMounted = !0, c = g = x = null;
      }
    };
    u.scope.on();
    const C = u.effect = new Ul(T);
    u.scope.off();
    const S = u.update = C.run.bind(C), B = u.job = C.runIfDirty.bind(C);
    B.i = u, B.id = u.uid, C.scheduler = () => Os(B), vt(u, !0), S();
  }, m = (u, c, g) => {
    c.component = u;
    const x = u.vnode.props;
    u.vnode = c, u.next = null, ao(u, c.props, x, g), ho(u, c.children, g), lt(), Zs(u), it();
  }, D = (u, c, g, x, b, y, A, T, C = !1) => {
    const S = u && u.children, B = u ? u.shapeFlag : 0, V = c.children, { patchFlag: L, shapeFlag: G } = c;
    if (L > 0) {
      if (L & 128) {
        pt(
          S,
          V,
          g,
          x,
          b,
          y,
          A,
          T,
          C
        );
        return;
      } else if (L & 256) {
        Te(
          S,
          V,
          g,
          x,
          b,
          y,
          A,
          T,
          C
        );
        return;
      }
    }
    G & 8 ? (B & 16 && Dt(S, b, y), V !== S && f(g, V)) : B & 16 ? G & 16 ? pt(
      S,
      V,
      g,
      x,
      b,
      y,
      A,
      T,
      C
    ) : Dt(S, b, y, !0) : (B & 8 && f(g, ""), G & 16 && ae(
      V,
      g,
      x,
      b,
      y,
      A,
      T,
      C
    ));
  }, Te = (u, c, g, x, b, y, A, T, C) => {
    u = u || Et, c = c || Et;
    const S = u.length, B = c.length, V = Math.min(S, B);
    let L;
    for (L = 0; L < V; L++) {
      const G = c[L] = C ? ut(c[L]) : ze(c[L]);
      k(
        u[L],
        G,
        g,
        null,
        b,
        y,
        A,
        T,
        C
      );
    }
    S > B ? Dt(
      u,
      b,
      y,
      !0,
      !1,
      V
    ) : ae(
      c,
      g,
      x,
      b,
      y,
      A,
      T,
      C,
      V
    );
  }, pt = (u, c, g, x, b, y, A, T, C) => {
    let S = 0;
    const B = c.length;
    let V = u.length - 1, L = B - 1;
    for (; S <= V && S <= L; ) {
      const G = u[S], Z = c[S] = C ? ut(c[S]) : ze(c[S]);
      if (Ht(G, Z))
        k(
          G,
          Z,
          g,
          null,
          b,
          y,
          A,
          T,
          C
        );
      else
        break;
      S++;
    }
    for (; S <= V && S <= L; ) {
      const G = u[V], Z = c[L] = C ? ut(c[L]) : ze(c[L]);
      if (Ht(G, Z))
        k(
          G,
          Z,
          g,
          null,
          b,
          y,
          A,
          T,
          C
        );
      else
        break;
      V--, L--;
    }
    if (S > V) {
      if (S <= L) {
        const G = L + 1, Z = G < B ? c[G].el : x;
        for (; S <= L; )
          k(
            null,
            c[S] = C ? ut(c[S]) : ze(c[S]),
            g,
            Z,
            b,
            y,
            A,
            T,
            C
          ), S++;
      }
    } else if (S > L)
      for (; S <= V; )
        Le(u[S], b, y, !0), S++;
    else {
      const G = S, Z = S, ue = /* @__PURE__ */ new Map();
      for (S = Z; S <= L; S++) {
        const Me = c[S] = C ? ut(c[S]) : ze(c[S]);
        Me.key != null && ue.set(Me.key, S);
      }
      let le, ke = 0;
      const Ae = L - Z + 1;
      let He = !1, Be = 0;
      const jt = new Array(Ae);
      for (S = 0; S < Ae; S++) jt[S] = 0;
      for (S = G; S <= V; S++) {
        const Me = u[S];
        if (ke >= Ae) {
          Le(Me, b, y, !0);
          continue;
        }
        let Ke;
        if (Me.key != null)
          Ke = ue.get(Me.key);
        else
          for (le = Z; le <= L; le++)
            if (jt[le - Z] === 0 && Ht(Me, c[le])) {
              Ke = le;
              break;
            }
        Ke === void 0 ? Le(Me, b, y, !0) : (jt[Ke - Z] = S + 1, Ke >= Be ? Be = Ke : He = !0, k(
          Me,
          c[Ke],
          g,
          null,
          b,
          y,
          A,
          T,
          C
        ), ke++);
      }
      const Ws = He ? vo(jt) : Et;
      for (le = Ws.length - 1, S = Ae - 1; S >= 0; S--) {
        const Me = Z + S, Ke = c[Me], qs = c[Me + 1], Gs = Me + 1 < B ? (
          // #13559, fallback to el placeholder for unresolved async component
          qs.el || qs.placeholder
        ) : x;
        jt[S] === 0 ? k(
          null,
          Ke,
          g,
          Gs,
          b,
          y,
          A,
          T,
          C
        ) : He && (le < 0 || S !== Ws[le] ? gt(Ke, g, Gs, 2) : le--);
      }
    }
  }, gt = (u, c, g, x, b = null) => {
    const { el: y, type: A, transition: T, children: C, shapeFlag: S } = u;
    if (S & 6) {
      gt(u.component.subTree, c, g, x);
      return;
    }
    if (S & 128) {
      u.suspense.move(c, g, x);
      return;
    }
    if (S & 64) {
      A.move(u, c, g, Nt);
      return;
    }
    if (A === ie) {
      s(y, c, g);
      for (let V = 0; V < C.length; V++)
        gt(C[V], c, g, x);
      s(u.anchor, c, g);
      return;
    }
    if (A === es) {
      q(u, c, g);
      return;
    }
    if (x !== 2 && S & 1 && T)
      if (x === 0)
        T.beforeEnter(y), s(y, c, g), Se(() => T.enter(y), b);
      else {
        const { leave: V, delayLeave: L, afterLeave: G } = T, Z = () => {
          u.ctx.isUnmounted ? l(y) : s(y, c, g);
        }, ue = () => {
          y._isLeaving && y[Nr](
            !0
            /* cancelled */
          ), V(y, () => {
            Z(), G && G();
          });
        };
        L ? L(y, Z, ue) : ue();
      }
    else
      s(y, c, g);
  }, Le = (u, c, g, x = !1, b = !1) => {
    const {
      type: y,
      props: A,
      ref: T,
      children: C,
      dynamicChildren: S,
      shapeFlag: B,
      patchFlag: V,
      dirs: L,
      cacheIndex: G
    } = u;
    if (V === -2 && (b = !1), T != null && (lt(), Jt(T, null, g, u, !0), it()), G != null && (c.renderCache[G] = void 0), B & 256) {
      c.ctx.deactivate(u);
      return;
    }
    const Z = B & 1 && L, ue = !Ot(u);
    let le;
    if (ue && (le = A && A.onVnodeBeforeUnmount) && We(le, c, u), B & 6)
      Ki(u.component, g, x);
    else {
      if (B & 128) {
        u.suspense.unmount(g, x);
        return;
      }
      Z && mt(u, null, c, "beforeUnmount"), B & 64 ? u.type.remove(
        u,
        c,
        g,
        Nt,
        x
      ) : S && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !S.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (y !== ie || V > 0 && V & 64) ? Dt(
        S,
        c,
        g,
        !1,
        !0
      ) : (y === ie && V & 384 || !b && B & 16) && Dt(C, c, g), x && Bs(u);
    }
    (ue && (le = A && A.onVnodeUnmounted) || Z) && Se(() => {
      le && We(le, c, u), Z && mt(u, null, c, "unmounted");
    }, g);
  }, Bs = (u) => {
    const { type: c, el: g, anchor: x, transition: b } = u;
    if (c === ie) {
      Bi(g, x);
      return;
    }
    if (c === es) {
      M(u);
      return;
    }
    const y = () => {
      l(g), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (u.shapeFlag & 1 && b && !b.persisted) {
      const { leave: A, delayLeave: T } = b, C = () => A(g, y);
      T ? T(u.el, y, C) : C();
    } else
      y();
  }, Bi = (u, c) => {
    let g;
    for (; u !== c; )
      g = p(u), l(u), u = g;
    l(c);
  }, Ki = (u, c, g) => {
    const { bum: x, scope: b, job: y, subTree: A, um: T, m: C, a: S } = u;
    ol(C), ol(S), x && mn(x), b.stop(), y && (y.flags |= 8, Le(A, u, c, g)), T && Se(T, c), Se(() => {
      u.isUnmounted = !0;
    }, c);
  }, Dt = (u, c, g, x = !1, b = !1, y = 0) => {
    for (let A = y; A < u.length; A++)
      Le(u[A], c, g, x, b);
  }, cn = (u) => {
    if (u.shapeFlag & 6)
      return cn(u.component.subTree);
    if (u.shapeFlag & 128)
      return u.suspense.next();
    const c = p(u.anchor || u.el), g = c && c[li];
    return g ? p(g) : c;
  };
  let qn = !1;
  const Ks = (u, c, g) => {
    u == null ? c._vnode && Le(c._vnode, null, null, !0) : k(
      c._vnode || null,
      u,
      c,
      null,
      null,
      null,
      g
    ), c._vnode = u, qn || (qn = !0, Zs(), ti(), qn = !1);
  }, Nt = {
    p: k,
    um: Le,
    m: gt,
    r: Bs,
    mt: j,
    mc: ae,
    pc: D,
    pbc: pe,
    n: cn,
    o: e
  };
  return {
    render: Ks,
    hydrate: void 0,
    createApp: io(Ks)
  };
}
function Qn({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function vt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function mo(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ds(e, t, n = !1) {
  const s = e.children, l = t.children;
  if (H(s) && H(l))
    for (let i = 0; i < s.length; i++) {
      const r = s[i];
      let o = l[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = l[i] = ut(l[i]), o.el = r.el), !n && o.patchFlag !== -2 && Ds(r, o)), o.type === Kn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = r.el), o.type === rt && !o.el && (o.el = r.el);
    }
}
function vo(e) {
  const t = e.slice(), n = [0];
  let s, l, i, r, o;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const d = e[s];
    if (d !== 0) {
      if (l = n[n.length - 1], e[l] < d) {
        t[s] = l, n.push(s);
        continue;
      }
      for (i = 0, r = n.length - 1; i < r; )
        o = i + r >> 1, e[n[o]] < d ? i = o + 1 : r = o;
      d < e[n[i]] && (i > 0 && (t[s] = n[i - 1]), n[i] = s);
    }
  }
  for (i = n.length, r = n[i - 1]; i-- > 0; )
    n[i] = r, r = t[r];
  return n;
}
function ki(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : ki(t);
}
function ol(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const bo = Symbol.for("v-scx"), yo = () => bn(bo);
function xo(e, t) {
  return Ns(
    e,
    null,
    { flush: "sync" }
  );
}
function yn(e, t, n) {
  return Ns(e, t, n);
}
function Ns(e, t, n = Q) {
  const { immediate: s, deep: l, flush: i, once: r } = n, o = me({}, n), a = t && s || !t && i !== "post";
  let d;
  if (ln) {
    if (i === "sync") {
      const v = yo();
      d = v.__watcherHandles || (v.__watcherHandles = []);
    } else if (!a) {
      const v = () => {
      };
      return v.stop = Je, v.resume = Je, v.pause = Je, v;
    }
  }
  const f = Ce;
  o.call = (v, w, k) => Ye(v, f, w, k);
  let h = !1;
  i === "post" ? o.scheduler = (v) => {
    Se(v, f && f.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (v, w) => {
    w ? v() : Os(v);
  }), o.augmentJob = (v) => {
    t && (v.flags |= 4), h && (v.flags |= 2, f && (v.id = f.uid, v.i = f));
  };
  const p = Or(e, t, o);
  return ln && (d ? d.push(p) : a && p()), p;
}
function So(e, t, n) {
  const s = this.proxy, l = he(e) ? e.includes(".") ? Ai(s, e) : () => s[e] : e.bind(s, s);
  let i;
  z(t) ? i = t : (i = t.handler, n = t);
  const r = un(this), o = Ns(l, i.bind(s), n);
  return r(), o;
}
function Ai(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let l = 0; l < n.length && s; l++)
      s = s[n[l]];
    return s;
  };
}
function js(e, t, n = Q) {
  const s = Hs(), l = st(t), i = ht(t), r = Ei(e, l), o = Er((a, d) => {
    let f, h = Q, p;
    return xo(() => {
      const v = e[l];
      Pe(f, v) && (f = v, d());
    }), {
      get() {
        return a(), n.get ? n.get(f) : f;
      },
      set(v) {
        const w = n.set ? n.set(v) : v;
        if (!Pe(w, f) && !(h !== Q && Pe(v, h)))
          return;
        const k = s.vnode.props;
        k && // check if parent has passed v-model
        (t in k || l in k || i in k) && (`onUpdate:${t}` in k || `onUpdate:${l}` in k || `onUpdate:${i}` in k) || (f = v, d()), s.emit(`update:${t}`, w), Pe(v, w) && Pe(v, h) && !Pe(w, p) && d(), h = v, p = w;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? r || Q : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Ei = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${st(t)}Modifiers`] || e[`${ht(t)}Modifiers`];
function wo(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || Q;
  let l = n;
  const i = t.startsWith("update:"), r = i && Ei(s, t.slice(7));
  r && (r.trim && (l = n.map((f) => he(f) ? f.trim() : f)), r.number && (l = n.map(_n)));
  let o, a = s[o = Gn(t)] || // also try camelCase event handler (#2249)
  s[o = Gn(st(t))];
  !a && i && (a = s[o = Gn(ht(t))]), a && Ye(
    a,
    e,
    6,
    l
  );
  const d = s[o + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, Ye(
      d,
      e,
      6,
      l
    );
  }
}
const _o = /* @__PURE__ */ new WeakMap();
function Pi(e, t, n = !1) {
  const s = n ? _o : t.emitsCache, l = s.get(e);
  if (l !== void 0)
    return l;
  const i = e.emits;
  let r = {}, o = !1;
  if (!z(e)) {
    const a = (d) => {
      const f = Pi(d, t, !0);
      f && (o = !0, me(r, f));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !i && !o ? (oe(e) && s.set(e, null), null) : (H(i) ? i.forEach((a) => r[a] = null) : me(r, i), oe(e) && s.set(e, r), r);
}
function Bn(e, t) {
  return !e || !In(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ne(e, t[0].toLowerCase() + t.slice(1)) || ne(e, ht(t)) || ne(e, t));
}
function al(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: l,
    propsOptions: [i],
    slots: r,
    attrs: o,
    emit: a,
    render: d,
    renderCache: f,
    props: h,
    data: p,
    setupState: v,
    ctx: w,
    inheritAttrs: k
  } = e, $ = An(e);
  let R, K;
  try {
    if (n.shapeFlag & 4) {
      const M = l || s, J = M;
      R = ze(
        d.call(
          J,
          M,
          f,
          h,
          v,
          p,
          w
        )
      ), K = o;
    } else {
      const M = t;
      R = ze(
        M.length > 1 ? M(
          h,
          { attrs: o, slots: r, emit: a }
        ) : M(
          h,
          null
        )
      ), K = t.props ? o : Co(o);
    }
  } catch (M) {
    Xt.length = 0, Ln(M, e, 1), R = ee(rt);
  }
  let q = R;
  if (K && k !== !1) {
    const M = Object.keys(K), { shapeFlag: J } = q;
    M.length && J & 7 && (i && M.some(xs) && (K = To(
      K,
      i
    )), q = It(q, K, !1, !0));
  }
  return n.dirs && (q = It(q, null, !1, !0), q.dirs = q.dirs ? q.dirs.concat(n.dirs) : n.dirs), n.transition && Rs(q, n.transition), R = q, An($), R;
}
const Co = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || In(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, To = (e, t) => {
  const n = {};
  for (const s in e)
    (!xs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function ko(e, t, n) {
  const { props: s, children: l, component: i } = e, { props: r, children: o, patchFlag: a } = t, d = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? ul(s, r, d) : !!r;
    if (a & 8) {
      const f = t.dynamicProps;
      for (let h = 0; h < f.length; h++) {
        const p = f[h];
        if (r[p] !== s[p] && !Bn(d, p))
          return !0;
      }
    }
  } else
    return (l || o) && (!o || !o.$stable) ? !0 : s === r ? !1 : s ? r ? ul(s, r, d) : !0 : !!r;
  return !1;
}
function ul(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < s.length; l++) {
    const i = s[l];
    if (t[i] !== e[i] && !Bn(n, i))
      return !0;
  }
  return !1;
}
function Ao({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Vi = (e) => e.__isSuspense;
function Eo(e, t) {
  t && t.pendingBranch ? H(e) ? t.effects.push(...e) : t.effects.push(e) : Ir(e);
}
const ie = Symbol.for("v-fgt"), Kn = Symbol.for("v-txt"), rt = Symbol.for("v-cmt"), es = Symbol.for("v-stc"), Xt = [];
let $e = null;
function E(e = !1) {
  Xt.push($e = e ? null : []);
}
function Po() {
  Xt.pop(), $e = Xt[Xt.length - 1] || null;
}
let nn = 1;
function Mn(e, t = !1) {
  nn += e, e < 0 && $e && t && ($e.hasOnce = !0);
}
function Mi(e) {
  return e.dynamicChildren = nn > 0 ? $e || Et : null, Po(), nn > 0 && $e && $e.push(e), e;
}
function O(e, t, n, s, l, i) {
  return Mi(
    F(
      e,
      t,
      n,
      s,
      l,
      i,
      !0
    )
  );
}
function Ct(e, t, n, s, l) {
  return Mi(
    ee(
      e,
      t,
      n,
      s,
      l,
      !0
    )
  );
}
function sn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Ht(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Oi = ({ key: e }) => e ?? null, xn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? he(e) || ye(e) || z(e) ? { i: be, r: e, k: t, f: !!n } : e : null);
function F(e, t = null, n = null, s = 0, l = null, i = e === ie ? 0 : 1, r = !1, o = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Oi(t),
    ref: t && xn(t),
    scopeId: si,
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
    patchFlag: s,
    dynamicProps: l,
    dynamicChildren: null,
    appContext: null,
    ctx: be
  };
  return o ? (Ls(a, n), i & 128 && e.normalize(a)) : n && (a.shapeFlag |= he(n) ? 8 : 16), nn > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  $e && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && $e.push(a), a;
}
const ee = Vo;
function Vo(e, t = null, n = null, s = 0, l = null, i = !1) {
  if ((!e || e === Xr) && (e = rt), sn(e)) {
    const o = It(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Ls(o, n), nn > 0 && !i && $e && (o.shapeFlag & 6 ? $e[$e.indexOf(e)] = o : $e.push(o)), o.patchFlag = -2, o;
  }
  if (No(e) && (e = e.__vccOpts), t) {
    t = Mo(t);
    let { class: o, style: a } = t;
    o && !he(o) && (t.class = Dn(o)), oe(a) && (Ms(a) && !H(a) && (a = me({}, a)), t.style = _s(a));
  }
  const r = he(e) ? 1 : Vi(e) ? 128 : Fr(e) ? 64 : oe(e) ? 4 : z(e) ? 2 : 0;
  return F(
    e,
    t,
    n,
    s,
    l,
    r,
    i,
    !0
  );
}
function Mo(e) {
  return e ? Ms(e) || xi(e) ? me({}, e) : e : null;
}
function It(e, t, n = !1, s = !1) {
  const { props: l, ref: i, patchFlag: r, children: o, transition: a } = e, d = t ? $t(l || {}, t) : l, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Oi(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? H(i) ? i.concat(xn(t)) : [i, xn(t)] : xn(t)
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
    patchFlag: t && e.type !== ie ? r === -1 ? 16 : r | 16 : r,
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
    ssContent: e.ssContent && It(e.ssContent),
    ssFallback: e.ssFallback && It(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && s && Rs(
    f,
    a.clone(f)
  ), f;
}
function we(e = " ", t = 0) {
  return ee(Kn, null, e, t);
}
function fe(e = "", t = !1) {
  return t ? (E(), Ct(rt, null, e)) : ee(rt, null, e);
}
function ze(e) {
  return e == null || typeof e == "boolean" ? ee(rt) : H(e) ? ee(
    ie,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : sn(e) ? ut(e) : ee(Kn, null, String(e));
}
function ut(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : It(e);
}
function Ls(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (H(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), Ls(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !xi(t) ? t._ctx = be : l === 3 && be && (be.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else z(t) ? (t = { default: t, _ctx: be }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [we(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function $t(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const l in s)
      if (l === "class")
        t.class !== s.class && (t.class = Dn([t.class, s.class]));
      else if (l === "style")
        t.style = _s([t.style, s.style]);
      else if (In(l)) {
        const i = t[l], r = s[l];
        r && i !== r && !(H(i) && i.includes(r)) && (t[l] = i ? [].concat(i, r) : r);
      } else l !== "" && (t[l] = s[l]);
  }
  return t;
}
function We(e, t, n, s = null) {
  Ye(e, t, 7, [
    n,
    s
  ]);
}
const Oo = vi();
let Ro = 0;
function $o(e, t, n) {
  const s = e.type, l = (t ? t.appContext : e.appContext) || Oo, i = {
    uid: Ro++,
    vnode: e,
    type: s,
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
    scope: new nr(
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
    propsOptions: wi(s, l),
    emitsOptions: Pi(s, l),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Q,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: Q,
    data: Q,
    props: Q,
    attrs: Q,
    slots: Q,
    refs: Q,
    setupState: Q,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = wo.bind(null, i), e.ce && e.ce(i), i;
}
let Ce = null;
const Hs = () => Ce || be;
let On, ps;
{
  const e = Un(), t = (n, s) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(s), (i) => {
      l.length > 1 ? l.forEach((r) => r(i)) : l[0](i);
    };
  };
  On = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ce = n
  ), ps = t(
    "__VUE_SSR_SETTERS__",
    (n) => ln = n
  );
}
const un = (e) => {
  const t = Ce;
  return On(e), e.scope.on(), () => {
    e.scope.off(), On(t);
  };
}, cl = () => {
  Ce && Ce.scope.off(), On(null);
};
function Ri(e) {
  return e.vnode.shapeFlag & 4;
}
let ln = !1;
function Io(e, t = !1, n = !1) {
  t && ps(t);
  const { props: s, children: l } = e.vnode, i = Ri(e);
  oo(e, s, i, t), fo(e, l, n || t);
  const r = i ? Fo(e, t) : void 0;
  return t && ps(!1), r;
}
function Fo(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Zr);
  const { setup: s } = n;
  if (s) {
    lt();
    const l = e.setupContext = s.length > 1 ? Do(e) : null, i = un(e), r = an(
      s,
      e,
      0,
      [
        e.props,
        l
      ]
    ), o = Pl(r);
    if (it(), i(), (o || e.sp) && !Ot(e) && ai(e), o) {
      if (r.then(cl, cl), t)
        return r.then((a) => {
          fl(e, a);
        }).catch((a) => {
          Ln(a, e, 0);
        });
      e.asyncDep = r;
    } else
      fl(e, r);
  } else
    $i(e);
}
function fl(e, t, n) {
  z(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : oe(t) && (e.setupState = Xl(t)), $i(e);
}
function $i(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Je);
  {
    const l = un(e);
    lt();
    try {
      Qr(e);
    } finally {
      it(), l();
    }
  }
}
const Uo = {
  get(e, t) {
    return ve(e, "get", ""), e[t];
  }
};
function Do(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Uo),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Wn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Xl(_r(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Yt)
        return Yt[n](e);
    },
    has(t, n) {
      return n in t || n in Yt;
    }
  })) : e.proxy;
}
function No(e) {
  return z(e) && "__vccOpts" in e;
}
const Kt = (e, t) => Vr(e, t, ln);
function N(e, t, n) {
  try {
    Mn(-1);
    const s = arguments.length;
    return s === 2 ? oe(t) && !H(t) ? sn(t) ? ee(e, null, [t]) : ee(e, t) : ee(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && sn(n) && (n = [n]), ee(e, t, n));
  } finally {
    Mn(1);
  }
}
const jo = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let gs;
const dl = typeof window < "u" && window.trustedTypes;
if (dl)
  try {
    gs = /* @__PURE__ */ dl.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ii = gs ? (e) => gs.createHTML(e) : (e) => e, Lo = "http://www.w3.org/2000/svg", Ho = "http://www.w3.org/1998/Math/MathML", Qe = typeof document < "u" ? document : null, hl = Qe && /* @__PURE__ */ Qe.createElement("template"), Bo = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const l = t === "svg" ? Qe.createElementNS(Lo, e) : t === "mathml" ? Qe.createElementNS(Ho, e) : n ? Qe.createElement(e, { is: n }) : Qe.createElement(e);
    return e === "select" && s && s.multiple != null && l.setAttribute("multiple", s.multiple), l;
  },
  createText: (e) => Qe.createTextNode(e),
  createComment: (e) => Qe.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Qe.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, l, i) {
    const r = n ? n.previousSibling : t.lastChild;
    if (l && (l === i || l.nextSibling))
      for (; t.insertBefore(l.cloneNode(!0), n), !(l === i || !(l = l.nextSibling)); )
        ;
    else {
      hl.innerHTML = Ii(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const o = hl.content;
      if (s === "svg" || s === "mathml") {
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
}, Ko = Symbol("_vtc");
function Wo(e, t, n) {
  const s = e[Ko];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const pl = Symbol("_vod"), qo = Symbol("_vsh"), Go = Symbol(""), zo = /(?:^|;)\s*display\s*:/;
function Jo(e, t, n) {
  const s = e.style, l = he(n);
  let i = !1;
  if (n && !l) {
    if (t)
      if (he(t))
        for (const r of t.split(";")) {
          const o = r.slice(0, r.indexOf(":")).trim();
          n[o] == null && Sn(s, o, "");
        }
      else
        for (const r in t)
          n[r] == null && Sn(s, r, "");
    for (const r in n)
      r === "display" && (i = !0), Sn(s, r, n[r]);
  } else if (l) {
    if (t !== n) {
      const r = s[Go];
      r && (n += ";" + r), s.cssText = n, i = zo.test(n);
    }
  } else t && e.removeAttribute("style");
  pl in e && (e[pl] = i ? s.display : "", e[qo] && (s.display = "none"));
}
const gl = /\s*!important$/;
function Sn(e, t, n) {
  if (H(n))
    n.forEach((s) => Sn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = Yo(e, t);
    gl.test(n) ? e.setProperty(
      ht(s),
      n.replace(gl, ""),
      "important"
    ) : e[s] = n;
  }
}
const ml = ["Webkit", "Moz", "ms"], ts = {};
function Yo(e, t) {
  const n = ts[t];
  if (n)
    return n;
  let s = st(t);
  if (s !== "filter" && s in e)
    return ts[t] = s;
  s = Ol(s);
  for (let l = 0; l < ml.length; l++) {
    const i = ml[l] + s;
    if (i in e)
      return ts[t] = i;
  }
  return t;
}
const vl = "http://www.w3.org/1999/xlink";
function bl(e, t, n, s, l, i = er(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(vl, t.slice(6, t.length)) : e.setAttributeNS(vl, t, n) : n == null || i && !$l(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : je(n) ? String(n) : n
  );
}
function yl(e, t, n, s, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Ii(n) : n);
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
    o === "boolean" ? n = $l(n) : n == null && o === "string" ? (n = "", r = !0) : o === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(l || t);
}
function nt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Xo(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const xl = Symbol("_vei");
function Zo(e, t, n, s, l = null) {
  const i = e[xl] || (e[xl] = {}), r = i[t];
  if (s && r)
    r.value = s;
  else {
    const [o, a] = Qo(t);
    if (s) {
      const d = i[t] = na(
        s,
        l
      );
      nt(e, o, d, a);
    } else r && (Xo(e, o, r, a), i[t] = void 0);
  }
}
const Sl = /(?:Once|Passive|Capture)$/;
function Qo(e) {
  let t;
  if (Sl.test(e)) {
    t = {};
    let s;
    for (; s = e.match(Sl); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : ht(e.slice(2)), t];
}
let ns = 0;
const ea = /* @__PURE__ */ Promise.resolve(), ta = () => ns || (ea.then(() => ns = 0), ns = Date.now());
function na(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    Ye(
      sa(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = ta(), n;
}
function sa(e, t) {
  if (H(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (l) => !l._stopped && s && s(l)
    );
  } else
    return t;
}
const wl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, la = (e, t, n, s, l, i) => {
  const r = l === "svg";
  t === "class" ? Wo(e, s, r) : t === "style" ? Jo(e, n, s) : In(t) ? xs(t) || Zo(e, t, n, s, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : ia(e, t, s, r)) ? (yl(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && bl(e, t, s, r, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !he(s)) ? yl(e, st(t), s, i, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), bl(e, t, s, r));
};
function ia(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && wl(t) && z(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return wl(t) && he(n) ? !1 : t in e;
}
const dt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return H(t) ? (n) => mn(t, n) : t;
};
function ra(e) {
  e.target.composing = !0;
}
function _l(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Fe = Symbol("_assign"), rn = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, l) {
    e[Fe] = dt(l);
    const i = s || l.props && l.props.type === "number";
    nt(e, t ? "change" : "input", (r) => {
      if (r.target.composing) return;
      let o = e.value;
      n && (o = o.trim()), i && (o = _n(o)), e[Fe](o);
    }), n && nt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (nt(e, "compositionstart", ra), nt(e, "compositionend", _l), nt(e, "change", _l));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: l, number: i } }, r) {
    if (e[Fe] = dt(r), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? _n(e.value) : e.value, a = t ?? "";
    o !== a && (document.activeElement === e && e.type !== "range" && (s && t === n || l && e.value.trim() === a) || (e.value = a));
  }
}, Fi = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Fe] = dt(n), nt(e, "change", () => {
      const s = e._modelValue, l = Ft(e), i = e.checked, r = e[Fe];
      if (H(s)) {
        const o = Cs(s, l), a = o !== -1;
        if (i && !a)
          r(s.concat(l));
        else if (!i && a) {
          const d = [...s];
          d.splice(o, 1), r(d);
        }
      } else if (Ut(s)) {
        const o = new Set(s);
        i ? o.add(l) : o.delete(l), r(o);
      } else
        r(Di(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Cl,
  beforeUpdate(e, t, n) {
    e[Fe] = dt(n), Cl(e, t, n);
  }
};
function Cl(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let l;
  if (H(t))
    l = Cs(t, s.props.value) > -1;
  else if (Ut(t))
    l = t.has(s.props.value);
  else {
    if (t === n) return;
    l = _t(t, Di(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const Ui = {
  created(e, { value: t }, n) {
    e.checked = _t(t, n.props.value), e[Fe] = dt(n), nt(e, "change", () => {
      e[Fe](Ft(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, s) {
    e[Fe] = dt(s), t !== n && (e.checked = _t(t, s.props.value));
  }
}, ct = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, s) {
    const l = Ut(t);
    nt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (r) => r.selected).map(
        (r) => n ? _n(Ft(r)) : Ft(r)
      );
      e[Fe](
        e.multiple ? l ? new Set(i) : i : i[0]
      ), e._assigning = !0, Ql(() => {
        e._assigning = !1;
      });
    }), e[Fe] = dt(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Tl(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Fe] = dt(n);
  },
  updated(e, { value: t }) {
    e._assigning || Tl(e, t);
  }
};
function Tl(e, t) {
  const n = e.multiple, s = H(t);
  if (!(n && !s && !Ut(t))) {
    for (let l = 0, i = e.options.length; l < i; l++) {
      const r = e.options[l], o = Ft(r);
      if (n)
        if (s) {
          const a = typeof o;
          a === "string" || a === "number" ? r.selected = t.some((d) => String(d) === String(o)) : r.selected = Cs(t, o) > -1;
        } else
          r.selected = t.has(o);
      else if (_t(Ft(r), t)) {
        e.selectedIndex !== l && (e.selectedIndex = l);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Ft(e) {
  return "_value" in e ? e._value : e.value;
}
function Di(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const oa = {
  created(e, t, n) {
    gn(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    gn(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, s) {
    gn(e, t, n, s, "beforeUpdate");
  },
  updated(e, t, n, s) {
    gn(e, t, n, s, "updated");
  }
};
function aa(e, t) {
  switch (e) {
    case "SELECT":
      return ct;
    case "TEXTAREA":
      return rn;
    default:
      switch (t) {
        case "checkbox":
          return Fi;
        case "radio":
          return Ui;
        default:
          return rn;
      }
  }
}
function gn(e, t, n, s, l) {
  const r = aa(
    e.tagName,
    n.props && n.props.type
  )[l];
  r && r(e, t, n, s);
}
const ua = ["ctrl", "shift", "alt", "meta"], ca = {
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
  exact: (e, t) => ua.some((n) => e[`${n}Key`] && !t.includes(n))
}, wt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((l, ...i) => {
    for (let r = 0; r < t.length; r++) {
      const o = ca[t[r]];
      if (o && o(l, t)) return;
    }
    return e(l, ...i);
  }));
}, fa = /* @__PURE__ */ me({ patchProp: la }, Bo);
let kl;
function da() {
  return kl || (kl = po(fa));
}
const ha = ((...e) => {
  const t = da().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const l = ga(s);
    if (!l) return;
    const i = t._component;
    !z(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const r = n(l, !1, pa(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), r;
  }, t;
});
function pa(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ga(e) {
  return he(e) ? document.querySelector(e) : e;
}
const ma = { class: "ck-field" }, va = ["for"], ba = ["id", "aria-describedby", "aria-invalid"], ya = ["value"], xa = ["id", "aria-describedby", "aria-invalid"], Sa = ["id", "aria-describedby", "aria-invalid"], wa = ["id"], _a = { key: 0 }, De = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ Is({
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
    const t = js(e, "modelValue"), n = oi();
    return (s, l) => (E(), O("div", ma, [
      F("label", { for: Ue(n) }, P(e.label), 9, va),
      e.options ? Re((E(), O("select", $t({ key: 0 }, s.$attrs, {
        id: Ue(n),
        "onUpdate:modelValue": l[0] || (l[0] = (i) => t.value = i),
        "aria-describedby": Ue(n) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (E(!0), O(ie, null, Oe(e.options, (i) => (E(), O("option", {
          key: i,
          value: i
        }, P(i), 9, ya))), 128))
      ], 16, ba)), [
        [ct, t.value]
      ]) : e.multiline ? Re((E(), O("textarea", $t({ key: 1 }, s.$attrs, {
        id: Ue(n),
        "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i),
        "aria-describedby": Ue(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, xa)), [
        [rn, t.value]
      ]) : Re((E(), O("input", $t({ key: 2 }, s.$attrs, {
        id: Ue(n),
        "onUpdate:modelValue": l[2] || (l[2] = (i) => t.value = i),
        "aria-describedby": Ue(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Sa)), [
        [oa, t.value]
      ]),
      F("small", {
        id: Ue(n) + "-hint",
        "aria-live": "polite"
      }, [
        we(P(e.error || e.help), 1),
        e.counter && !e.error && s.$attrs.maxlength ? (E(), O("span", _a, P(String(t.value ?? "").length) + " از " + P(s.$attrs.maxlength) + " نویسه", 1)) : fe("", !0)
      ], 8, wa)
    ]));
  }
}), Ca = { class: "ck-choice" }, Ta = ["value"], ka = ["indeterminate", "role"], wn = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ Is({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = js(e, "modelValue");
    return (n, s) => (E(), O("label", Ca, [
      e.kind === "radio" ? Re((E(), O("input", $t({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": s[0] || (s[0] = (l) => t.value = l),
        value: e.option
      }, n.$attrs), null, 16, Ta)), [
        [Ui, t.value]
      ]) : Re((E(), O("input", $t({
        key: 1,
        type: "checkbox",
        indeterminate: e.mixed,
        "onUpdate:modelValue": s[1] || (s[1] = (l) => t.value = l),
        role: e.kind === "switch" ? "switch" : void 0
      }, n.$attrs), null, 16, ka)), [
        [Fi, t.value]
      ]),
      hi(n.$slots, "default")
    ]));
  }
}), Aa = ["aria-labelledby"], Ea = { class: "between" }, Pa = ["id"], Ni = {
  __name: "Overlay",
  props: /* @__PURE__ */ Is({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = js(e, "modelValue"), n = W(), s = oi();
    return yn(
      [t, n],
      ([l, i]) => {
        i && (l ? i.showModal() : i.close());
      },
      { flush: "post" }
    ), (l, i) => (E(), O("dialog", {
      ref_key: "el",
      ref: n,
      class: Dn(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": Ue(s),
      onClose: i[1] || (i[1] = (r) => t.value = !1),
      onClick: i[2] || (i[2] = wt((r) => n.value.close(), ["self"]))
    }, [
      F("div", null, [
        F("div", Ea, [
          F("h2", { id: Ue(s) }, P(e.title), 9, Pa),
          F("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: i[0] || (i[0] = (r) => n.value.close())
          }, " × ")
        ]),
        hi(l.$slots, "default")
      ])
    ], 42, Aa));
  }
}, Va = { class: "library" }, Ma = { class: "media-space" }, Oa = ["max", "value", "aria-label"], Ra = ["accept"], $a = ["disabled"], Ia = { value: "" }, Fa = ["disabled"], Ua = {
  key: 0,
  role: "alert"
}, Da = { role: "status" }, Na = { class: "media-cards" }, ja = ["onClick"], La = ["src", "alt"], Ha = { key: 1 }, Ba = { key: 1 }, Ka = {
  key: 2,
  class: "pair"
}, Wa = ["disabled"], qa = ["disabled"], Ga = ["src", "alt"], za = ["href"], Ja = {
  key: 1,
  role: "alert"
}, Ya = ["disabled"], Xa = ["disabled"], ji = /* @__PURE__ */ $s({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = t, s = W([]), l = W([]), i = W(0), r = W(0), o = W(0), a = W(0), d = W(""), f = W(""), h = W(!1), p = W(!1), v = W(""), w = W(""), k = W(!1), $ = W(), R = W(), K = W(""), q = W(!!e.picker), M = (Y) => "/media/library/" + Y;
    function J(Y) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        Y >= 1073741824 ? Y / 1073741824 : Y >= 1048576 ? Y / 1048576 : Y / 1024
      ) + (Y >= 1073741824 ? " GiB" : Y >= 1048576 ? " MiB" : " KiB");
    }
    async function se(Y, I = "GET", j) {
      const U = await fetch("/api/v1/media" + Y, {
        method: I,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": j instanceof File ? "application/octet-stream" : "application/json"
        },
        body: j,
        cache: "no-store"
      });
      if (!U.ok) throw U.status;
      if (U.status !== 204) return U.json();
    }
    async function re(Y) {
      if (!p.value) {
        p.value = !0, v.value = "", w.value = "";
        try {
          await Y();
        } catch (I) {
          const j = {
            409: e.t(
              "فایل در حال استفاده، تکراری با دسترسی متفاوت یا نسخه قدیمی است.",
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
          v.value = j[Number(I)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    async function ae(Y = 0) {
      const I = await se(
        "?" + new URLSearchParams({
          q: d.value,
          folder: f.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(Y)
        })
      );
      s.value = I.files, l.value = I.folders, i.value = I.used, r.value = I.quota, o.value = I.total, a.value = Y;
    }
    fi(() => re(() => ae()));
    function de() {
      var I, j;
      const Y = (j = (I = R.value) == null ? void 0 : I.files) == null ? void 0 : j[0];
      Y && re(async () => {
        const U = await se(
          "?" + new URLSearchParams({
            name: Y.name,
            imageOnly: String(!!e.picker),
            public: String(q.value),
            folder: K.value
          }),
          "POST",
          Y
        );
        d.value = "", f.value = "", h.value = !1, R.value.value = "", await ae(), w.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + U.name, e.picker && U.thumbnail && n("pick", U.id);
      });
    }
    function pe(Y) {
      v.value = "", $.value = { ...Y }, k.value = !0;
    }
    function Ve(Y = !1) {
      const I = $.value;
      Y && !confirm(e.t("فایل حذف شود؟ ", "Delete file? ") + I.name) || re(async () => {
        await se(
          "/" + I.id,
          Y ? "DELETE" : "PUT",
          JSON.stringify({
            name: I.name,
            folder: I.folder,
            public: I.public,
            alt: I.alt,
            revision: I.revision
          })
        ), k.value = !1, await ae(), w.value = e.t("انجام شد.", "Done.");
      });
    }
    return (Y, I) => (E(), O("div", Va, [
      F("div", Ma, [
        F("strong", null, P(e.t("فضای مصرف‌شده", "Storage used")), 1),
        F("bdi", null, P(J(i.value)) + " / " + P(J(r.value)), 1),
        F("progress", {
          max: r.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, Oa)
      ]),
      F("form", {
        class: "media-tools",
        onSubmit: wt(de, ["prevent"])
      }, [
        F("label", null, [
          we(P(e.t("فایل", "File")), 1),
          F("input", {
            ref_key: "input",
            ref: R,
            type: "file",
            required: "",
            accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0
          }, null, 8, Ra)
        ]),
        ee(De, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: K.value,
          "onUpdate:modelValue": I[0] || (I[0] = (j) => K.value = j),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? fe("", !0) : (E(), Ct(wn, {
          key: 0,
          kind: "switch",
          modelValue: q.value,
          "onUpdate:modelValue": I[1] || (I[1] = (j) => q.value = j)
        }, {
          default: xt(() => [
            we(P(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        F("button", { disabled: p.value }, P(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, $a)
      ], 32),
      F("small", null, P(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      F("form", {
        class: "media-tools",
        onSubmit: I[5] || (I[5] = wt((j) => re(() => ae()), ["prevent"]))
      }, [
        ee(De, {
          modelValue: d.value,
          "onUpdate:modelValue": I[2] || (I[2] = (j) => d.value = j),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        F("label", null, [
          we(P(e.t("پوشه", "Folder")), 1),
          Re(F("select", {
            "onUpdate:modelValue": I[3] || (I[3] = (j) => f.value = j)
          }, [
            F("option", Ia, P(e.t("همه", "All")), 1),
            (E(!0), O(ie, null, Oe(l.value, (j) => (E(), O("option", { key: j }, P(j), 1))), 128))
          ], 512), [
            [ct, f.value]
          ])
        ]),
        ee(wn, {
          modelValue: h.value,
          "onUpdate:modelValue": I[4] || (I[4] = (j) => h.value = j)
        }, {
          default: xt(() => [
            we(P(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        F("button", { disabled: p.value }, P(e.t("جست‌وجو در رسانه", "Find media")), 9, Fa)
      ], 32),
      v.value && !k.value ? (E(), O("p", Ua, P(v.value), 1)) : fe("", !0),
      F("p", Da, P(p.value ? e.t("در حال پردازش…", "Working…") : w.value), 1),
      F("div", Na, [
        (E(!0), O(ie, null, Oe(s.value, (j) => (E(), O("button", {
          key: j.id,
          type: "button",
          class: "asset",
          onClick: (U) => e.picker ? n("pick", j.id) : pe(j)
        }, [
          j.thumbnail ? (E(), O("img", {
            key: 0,
            src: M(j.id) + "?thumb=1",
            alt: j.alt,
            loading: "lazy"
          }, null, 8, La)) : (E(), O("bdi", Ha, P(j.mime), 1)),
          I[15] || (I[15] = we()),
          F("bdi", null, P(j.name), 1),
          F("small", null, P(j.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + P(J(j.size + j.thumbnail)) + " · " + P(j.references) + " " + P(e.t("ارجاع", "links")), 1)
        ], 8, ja))), 128))
      ]),
      !o.value && !p.value ? (E(), O("p", Ba, P(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : fe("", !0),
      o.value > 30 ? (E(), O("div", Ka, [
        F("button", {
          type: "button",
          disabled: !a.value,
          onClick: I[6] || (I[6] = (j) => re(() => ae(a.value - 30)))
        }, P(e.t("قبلی", "Previous")), 9, Wa),
        F("button", {
          type: "button",
          disabled: a.value + 30 >= o.value,
          onClick: I[7] || (I[7] = (j) => re(() => ae(a.value + 30)))
        }, P(e.t("بعدی", "Next")), 9, qa)
      ])) : fe("", !0),
      ee(Ni, {
        modelValue: k.value,
        "onUpdate:modelValue": I[14] || (I[14] = (j) => k.value = j),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: xt(() => [
          $.value ? (E(), O("form", {
            key: 0,
            onSubmit: I[13] || (I[13] = wt((j) => Ve(), ["prevent"]))
          }, [
            F("bdi", null, P($.value.id), 1),
            $.value.thumbnail ? (E(), O("img", {
              key: 0,
              src: M($.value.id) + "?thumb=1",
              alt: $.value.alt
            }, null, 8, Ga)) : fe("", !0),
            ee(De, {
              required: "",
              modelValue: $.value.name,
              "onUpdate:modelValue": I[8] || (I[8] = (j) => $.value.name = j),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            ee(De, {
              modelValue: $.value.folder,
              "onUpdate:modelValue": I[9] || (I[9] = (j) => $.value.folder = j),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            ee(De, {
              modelValue: $.value.alt,
              "onUpdate:modelValue": I[10] || (I[10] = (j) => $.value.alt = j),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            ee(wn, {
              modelValue: $.value.public,
              "onUpdate:modelValue": I[11] || (I[11] = (j) => $.value.public = j),
              disabled: !!$.value.references
            }, {
              default: xt(() => [
                we(P(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            F("a", {
              href: M($.value.id) + "?download=1"
            }, P(e.t("دریافت فایل", "Download")), 9, za),
            v.value ? (E(), O("p", Ja, P(v.value), 1)) : fe("", !0),
            F("button", { disabled: p.value }, P(e.t("ذخیرهٔ فایل", "Save file")), 9, Ya),
            F("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!$.value.references,
              onClick: I[12] || (I[12] = (j) => Ve(!0))
            }, P(e.t("حذف فایل", "Delete file")), 9, Xa)
          ], 32)) : fe("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), ms = /* @__PURE__ */ $s({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = W(!1), s = t;
    return (l, i) => (E(), O(ie, null, [
      F("button", {
        type: "button",
        class: "link",
        onClick: i[0] || (i[0] = (r) => n.value = !0)
      }, P(e.label), 1),
      (E(), Ct(Dr, { to: "body" }, [
        ee(Ni, {
          modelValue: n.value,
          "onUpdate:modelValue": i[2] || (i[2] = (r) => n.value = r),
          title: e.label
        }, {
          default: xt(() => [
            n.value ? (E(), Ct(ji, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: i[1] || (i[1] = (r) => {
                s("pick", r), n.value = !1;
              })
            }, null, 8, ["t"])) : fe("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64));
  }
}), Za = ["disabled", "aria-pressed", "onClick"], Qa = {
  key: 0,
  role: "alert"
}, eu = {
  key: 1,
  role: "status"
}, tu = ["inert"], nu = ["aria-pressed", "onClick"], su = { key: 0 }, lu = { value: 0 }, iu = ["disabled", "value"], ru = {
  key: 1,
  class: "pair"
}, ou = {
  key: 0,
  class: "tax-asset"
}, au = {
  key: 1,
  class: "tax-asset"
}, uu = ["value"], cu = { key: 0 }, fu = { key: 1 }, du = ["aria-pressed", "onClick"], hu = { key: 0 }, pu = ["value"], gu = { key: 0 }, mu = { key: 1 }, vu = ["value"], bu = ["onUpdate:modelValue"], yu = ["value"], xu = ["onUpdate:modelValue", "inputmode"], Su = /* @__PURE__ */ $s({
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
    ], s = W("category"), l = W([]), i = W([]), r = W(), o = W(""), a = W(!1), d = W(""), f = W(""), h = W(!1), p = W([]), v = W(), w = W(), k = W(""), $ = W(0), R = Kt(() => {
      const U = [];
      function _(m, D) {
        for (const Te of m) {
          const pt = D + Te.name;
          U.push({ id: Te.id, name: pt }), _(Te.children || [], pt + " / ");
        }
      }
      return _(i.value, ""), U;
    }), K = Kt(() => l.value.filter((U) => U.kind === "brand")), q = Kt(() => l.value.filter((U) => U.kind === "attribute")), M = Kt(
      () => s.value === "category" ? R.value : s.value === "brand" ? K.value : q.value
    );
    async function J(U, _ = "GET", m) {
      const D = await fetch("/api/v1/catalog/" + U, {
        method: _,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(m),
        cache: "no-store"
      });
      if (!D.ok) throw D.status;
      if (D.status !== 204) return D.json();
    }
    async function se(U) {
      if (!a.value) {
        a.value = !0, d.value = "", f.value = "";
        try {
          await U();
        } catch (_) {
          f.value = _ === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : _ === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : _ === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          a.value = !1;
        }
      }
    }
    async function re() {
      const U = await J("taxonomy");
      l.value = U.terms, i.value = U.tree, h.value = !0;
    }
    function ae(U = 0) {
      var m;
      const _ = l.value.find((D) => D.id === U);
      r.value = _ ? { ..._, parent: _.parent || 0 } : {
        id: 0,
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: s.value,
        ...s.value === "attribute" ? { type: "text" } : { parent: 0 }
      }, o.value = ((m = _ == null ? void 0 : _.options) == null ? void 0 : m.join(`
`)) || "";
    }
    function de(U) {
      se(async () => {
        s.value = U, r.value = void 0, v.value = void 0, w.value = void 0, await re(), U === "group" && await Y(0);
      });
    }
    function pe() {
      se(async () => {
        const U = { ...r.value };
        U.kind === "attribute" && (U.options = U.type === "choice" ? o.value.split(/\r?\n/).map((_) => _.trim()).filter(Boolean) : []), await J(U.id ? "terms/" + U.id : "terms", U.id ? "PUT" : "POST", U), r.value = void 0, await re(), d.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    function Ve() {
      const U = r.value;
      confirm(e.t("حذف شود؟ ", "Delete? ") + U.name) && se(async () => {
        await J("terms/" + U.id, "DELETE", { revision: U.revision }), r.value = void 0, await re(), d.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function Y(U) {
      const _ = await J(
        "groups?after=" + U + "&q=" + encodeURIComponent(k.value)
      );
      p.value = _, $.value = U, v.value = void 0, w.value = void 0;
    }
    function I(U) {
      se(async () => {
        const _ = await J("groups/" + U.id);
        v.value = U, w.value = _;
      });
    }
    function j() {
      se(async () => {
        const U = w.value, _ = Object.fromEntries(
          Object.entries(U.values).filter(([, m]) => m == null ? void 0 : m.trim())
        );
        await J("groups/" + v.value.id, "PUT", {
          ...U,
          values: _,
          primary: U.categories.length === 1 ? U.categories[0] : U.categories.length ? U.primary : 0
        }), U.revision++, d.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (U, _) => (E(), O("details", {
      class: "tax",
      onToggle: _[18] || (_[18] = (m) => {
        m.target.open && !h.value && de("category");
      })
    }, [
      F("summary", null, P(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      F("nav", null, [
        (E(), O(ie, null, Oe(t, ([m, D]) => F("button", {
          key: m,
          type: "button",
          disabled: a.value,
          "aria-pressed": s.value === m,
          onClick: (Te) => de(m)
        }, P(D), 9, Za)), 64))
      ]),
      f.value ? (E(), O("p", Qa, P(f.value), 1)) : fe("", !0),
      d.value ? (E(), O("p", eu, P(d.value), 1)) : fe("", !0),
      h.value ? (E(), O("div", {
        key: 2,
        class: "tax-grid",
        inert: a.value
      }, [
        s.value !== "group" ? (E(), O(ie, { key: 0 }, [
          F("div", null, [
            F("button", {
              type: "button",
              onClick: _[0] || (_[0] = (m) => ae())
            }, P(e.t("افزودن", "Add")), 1),
            F("ul", null, [
              (E(!0), O(ie, null, Oe(M.value, (m) => {
                var D;
                return E(), O("li", {
                  key: m.id
                }, [
                  F("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": m.id === ((D = r.value) == null ? void 0 : D.id),
                    onClick: (Te) => ae(m.id)
                  }, P(m.name), 9, nu)
                ]);
              }), 128))
            ])
          ]),
          r.value ? (E(), O("form", {
            key: r.value.id,
            onSubmit: wt(pe, ["prevent"])
          }, [
            ee(De, {
              modelValue: r.value.name,
              "onUpdate:modelValue": _[1] || (_[1] = (m) => r.value.name = m),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            ee(De, {
              modelValue: r.value.slug,
              "onUpdate:modelValue": _[2] || (_[2] = (m) => r.value.slug = m),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            ee(De, {
              modelValue: r.value.position,
              "onUpdate:modelValue": _[3] || (_[3] = (m) => r.value.position = m),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            s.value === "category" ? (E(), O("label", su, [
              we(P(e.t("والد", "Parent")), 1),
              Re(F("select", {
                "onUpdate:modelValue": _[4] || (_[4] = (m) => r.value.parent = m)
              }, [
                F("option", lu, P(e.t("ریشه", "Root")), 1),
                (E(!0), O(ie, null, Oe(R.value, (m) => (E(), O("option", {
                  key: m.id,
                  disabled: m.id === r.value.id,
                  value: m.id
                }, P(m.name), 9, iu))), 128))
              ], 512), [
                [ct, r.value.parent]
              ])
            ])) : fe("", !0),
            s.value !== "attribute" ? (E(), O("div", ru, [
              ee(De, {
                modelValue: r.value.image,
                "onUpdate:modelValue": _[5] || (_[5] = (m) => r.value.image = m),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              ee(De, {
                modelValue: r.value.icon,
                "onUpdate:modelValue": _[6] || (_[6] = (m) => r.value.icon = m),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              ee(ms, {
                t: e.t,
                label: e.t("انتخاب تصویر", "Pick image"),
                onPick: _[7] || (_[7] = (m) => {
                  r.value && (r.value.image = m);
                })
              }, null, 8, ["t", "label"]),
              ee(ms, {
                t: e.t,
                label: e.t("انتخاب آیکون", "Pick icon"),
                onPick: _[8] || (_[8] = (m) => {
                  r.value && (r.value.icon = m);
                })
              }, null, 8, ["t", "label"]),
              r.value.image ? (E(), O("small", ou, "media/taxonomy/" + P(r.value.image) + ".webp", 1)) : fe("", !0),
              r.value.icon ? (E(), O("small", au, "media/icons/" + P(r.value.icon) + ".webp", 1)) : fe("", !0)
            ])) : (E(), O(ie, { key: 2 }, [
              F("label", null, [
                we(P(e.t("نوع مقدار", "Value type")), 1),
                Re(F("select", {
                  "onUpdate:modelValue": _[9] || (_[9] = (m) => r.value.type = m)
                }, [
                  (E(), O(ie, null, Oe(n, ([m, D]) => F("option", {
                    key: m,
                    value: m
                  }, P(D), 9, uu)), 64))
                ], 512), [
                  [ct, r.value.type]
                ])
              ]),
              r.value.type === "choice" ? (E(), O("label", cu, [
                we(P(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                Re(F("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": _[10] || (_[10] = (m) => o.value = m)
                }, null, 512), [
                  [rn, o.value]
                ])
              ])) : fe("", !0)
            ], 64)),
            F("button", null, P(e.t("ذخیره", "Save")), 1),
            r.value.id ? (E(), O("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: Ve
            }, P(e.t("حذف", "Delete")), 1)) : fe("", !0)
          ], 32)) : (E(), O("p", fu, P(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (E(), O(ie, { key: 1 }, [
          F("div", null, [
            F("form", {
              class: "tax-search",
              onSubmit: _[12] || (_[12] = wt((m) => se(() => Y(0)), ["prevent"]))
            }, [
              ee(De, {
                modelValue: k.value,
                "onUpdate:modelValue": _[11] || (_[11] = (m) => k.value = m),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              F("button", null, P(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            F("ul", null, [
              (E(!0), O(ie, null, Oe(p.value, (m) => {
                var D;
                return E(), O("li", {
                  key: m.id
                }, [
                  F("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": m.id === ((D = v.value) == null ? void 0 : D.id),
                    onClick: (Te) => I(m)
                  }, P(m.name) + " · " + P(m.id), 9, du)
                ]);
              }), 128))
            ]),
            p.value.length ? fe("", !0) : (E(), O("p", hu, P(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            $.value ? (E(), O("button", {
              key: 1,
              class: "link",
              onClick: _[13] || (_[13] = (m) => se(() => Y(0)))
            }, P(e.t("از ابتدا", "First page")), 1)) : fe("", !0),
            p.value.length === 50 ? (E(), O("button", {
              key: 2,
              onClick: _[14] || (_[14] = (m) => se(() => Y(p.value.at(-1).id)))
            }, P(e.t("ادامه", "More")), 1)) : fe("", !0)
          ]),
          w.value && v.value ? (E(), O("form", {
            key: 0,
            onSubmit: wt(j, ["prevent"])
          }, [
            F("h2", null, P(v.value.name), 1),
            F("label", null, [
              we(P(e.t("برند", "Brand")), 1),
              Re(F("select", {
                "onUpdate:modelValue": _[15] || (_[15] = (m) => w.value.brand = m)
              }, [
                _[19] || (_[19] = F("option", { value: 0 }, "—", -1)),
                (E(!0), O(ie, null, Oe(K.value, (m) => (E(), O("option", {
                  key: m.id,
                  value: m.id
                }, P(m.name), 9, pu))), 128))
              ], 512), [
                [ct, w.value.brand]
              ])
            ]),
            R.value.length ? (E(), O("fieldset", gu, [
              F("legend", null, P(e.t("دسته‌ها", "Categories")), 1),
              (E(!0), O(ie, null, Oe(R.value, (m) => (E(), Ct(wn, {
                key: m.id,
                value: m.id,
                modelValue: w.value.categories,
                "onUpdate:modelValue": _[16] || (_[16] = (D) => w.value.categories = D)
              }, {
                default: xt(() => [
                  we(P(m.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : fe("", !0),
            w.value.categories.length > 1 ? (E(), O("label", mu, [
              we(P(e.t("دستهٔ اصلی", "Primary category")), 1),
              Re(F("select", {
                required: "",
                "onUpdate:modelValue": _[17] || (_[17] = (m) => w.value.primary = m)
              }, [
                (E(!0), O(ie, null, Oe(R.value.filter(
                  (m) => w.value.categories.includes(m.id)
                ), (m) => (E(), O("option", {
                  key: m.id,
                  value: m.id
                }, P(m.name), 9, vu))), 128))
              ], 512), [
                [ct, w.value.primary]
              ])
            ])) : fe("", !0),
            (E(!0), O(ie, null, Oe(q.value, (m) => (E(), O("label", {
              key: m.id
            }, [
              we(P(m.name) + " ", 1),
              m.type === "choice" || m.type === "boolean" ? Re((E(), O("select", {
                key: 0,
                "onUpdate:modelValue": (D) => w.value.values[m.id] = D
              }, [
                _[20] || (_[20] = F("option", { value: "" }, "—", -1)),
                (E(!0), O(ie, null, Oe(m.type === "choice" ? m.options : ["true", "false"], (D) => (E(), O("option", {
                  key: D,
                  value: D
                }, P(m.type === "boolean" ? D === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : D), 9, yu))), 128))
              ], 8, bu)), [
                [ct, w.value.values[m.id]]
              ]) : Re((E(), O("input", {
                key: 1,
                "onUpdate:modelValue": (D) => w.value.values[m.id] = D,
                inputmode: m.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, xu)), [
                [rn, w.value.values[m.id]]
              ])
            ]))), 128)),
            F("button", null, P(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : fe("", !0)
        ], 64))
      ], 8, tu)) : fe("", !0)
    ], 32));
  }
});
function wu(e) {
  const t = W(), n = W([]), s = W([]), l = W(""), i = W(), r = W(""), o = W(!1);
  async function a() {
    const h = await fetch("/api/v1/catalog/variants");
    if (!h.ok) throw Error();
    const p = await h.json();
    n.value = p.rows, s.value = p.units;
  }
  a().catch(() => r.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function d(h) {
    h.preventDefault();
    const p = i.value;
    if (!p || o.value) return;
    const v = new FormData(h.target), w = ($) => v.get($) === "" ? null : Number(v.get($)), k = {
      Media: t.value,
      Revision: p.revision,
      Code: v.get("code"),
      Barcode: v.get("barcode") || null,
      IsActive: v.has("active"),
      IsSellable: v.has("sellable"),
      Price: w("price"),
      Stock: w("stock"),
      TaxRate: w("tax"),
      DutyRate: w("duty"),
      PrimaryUnitId: v.get("primary") || null,
      SecondaryUnitId: v.get("secondary") || null,
      UnitsRatio: w("ratio"),
      ConsumerFee: p.item.consumerFee,
      Weight: p.item.weight,
      Volume: p.item.volume
    };
    o.value = !0;
    try {
      const $ = await fetch("/api/v1/catalog/variants/" + p.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(k) });
      if ($.status === 409) {
        r.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!$.ok) throw Error();
      await a(), i.value = void 0, r.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      r.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function f(h) {
    var $;
    const p = h.item, v = (R, K, q, M = "number", J = {}) => N("label", [R, N("input", { type: M, name: K, value: q, dir: "ltr", min: 0, step: "any", ...J })]), w = (R, K, q) => N("label", [R, N("select", { name: K, value: (q == null ? void 0 : q.id) || "" }, [N("option", { value: "" }, "—"), ...s.value.map((M) => N("option", { value: M.id }, M.title))])]), k = (R, K, q) => N("label", { class: "check" }, [N("input", { type: "checkbox", name: R, checked: q }), K]);
    return N("form", { key: p.id, onSubmit: d }, [
      N("h2", p.title),
      N("div", { class: "gallery" }, (t.value ?? (($ = h.images) == null ? void 0 : $.map((R) => R.url)) ?? []).map((R, K, q) => N("div", { key: R }, [
        N("img", { src: R, alt: p.title, width: 72, height: 72 }),
        N("button", { type: "button", class: "link", disabled: K === 0, onClick: () => t.value = [R, ...q.filter((M) => M !== R)] }, e("تصویر اصلی", "Cover")),
        N("button", { type: "button", class: "link", onClick: () => t.value = q.filter((M) => M !== R) }, e("برداشتن", "Remove"))
      ]))),
      N(ms, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (R) => {
        var q;
        const K = t.value ?? ((q = h.images) == null ? void 0 : q.map((M) => M.url)) ?? [];
        t.value = Array.from(/* @__PURE__ */ new Set([...K, "/media/library/" + R]));
      } }),
      N("div", { class: "pair" }, [v(e("کد کالا", "SKU"), "code", p.code, "text", { required: !0 }), v(e("بارکد", "Barcode"), "barcode", p.barcode, "text")]),
      N("div", { class: "pair" }, [v(e("قیمت به ریال", "Price in IRR"), "price", h.price, "number", { required: !0, min: 1, step: 1 }), v(e("موجودی", "Stock"), "stock", p.totalInventory, "number", { required: !0, step: 1 })]),
      N("div", { class: "pair" }, [w(e("واحد اصلی", "Primary unit"), "primary", p.primaryUnit), w(e("واحد دوم", "Secondary unit"), "secondary", p.secondaryUnit)]),
      v(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", p.unitsRatio),
      N("div", { class: "pair" }, [v(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", p.taxRate), v(e("نرخ عوارض", "Duty rate"), "duty", p.dutyRate)]),
      N("div", { class: "pair" }, [k("active", e("فعال", "Active"), p.isActive), k("sellable", e("قابل فروش", "Sellable"), p.isSellable)]),
      N("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      N("button", { type: "button", class: "link", onClick: () => {
        i.value = void 0, r.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => {
    const h = n.value.filter((p) => (p.item.title + " " + p.item.code).toLowerCase().includes(l.value.toLowerCase()));
    return N("aside", [
      N("h2", e("مدیریت کالاها", "Manage products")),
      r.value ? N("p", { role: "status" }, r.value) : null,
      i.value ? f(i.value) : N("div", [
        N("input", { type: "search", placeholder: e("جست‌وجو در نام و کد", "Search by title or SKU"), value: l.value, onInput: (p) => l.value = p.target.value }),
        N("p", e("تعداد اقلام", "Items") + " · " + h.length),
        ...h.slice(0, 100).map((p) => N("button", { key: p.item.id, class: "variant", onClick: () => {
          t.value = void 0, i.value = p, r.value = "";
        } }, [
          N("strong", p.item.title),
          N("bdi", p.item.code),
          N("span", p.item.isActive && p.item.isSellable ? e("موجودی ", "Stock ") + p.item.totalInventory : e("غیرفعال", "Inactive"))
        ])),
        h.length > 100 ? N("p", e("۱۰۰ نتیجه اول نمایش داده شده. جست‌وجو را دقیق‌تر کنید.", "Showing the first 100 matches. Refine your search.")) : null
      ])
    ]);
  };
}
const { mode: Li, unit: _u, name: Cu } = document.body.dataset, Al = W(!1), yt = Li === "setup", Ge = Li === "admin", vs = W(document.documentElement.lang), X = (e, t) => vs.value === "fa" ? e : t, Zt = W(""), Rn = W(!1), Hi = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), At = W([Hi()]), $n = W(_u || "IRT");
function Ze(e, t, n = "text", s = {}) {
  return N("label", [e, N("input", { name: t, type: n, required: !0, ...s })]);
}
async function bs(e, t) {
  Rn.value = !0, Zt.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      location.assign(e.includes("products") || e === "/logout" ? "/" : "/admin");
      return;
    }
    if (Ge && n.status === 401) {
      location.reload();
      return;
    }
    Zt.value = n.status === 429 ? X("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : Ge ? X("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : X("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Zt.value = X("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Rn.value = !1;
  }
}
function Tu(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Ge) {
    const n = At.value.map((s, l) => ({ Color: t.get("color" + l), Size: t.get("size" + l), Stock: Number(t.get("stock" + l)), Price: Number(t.get("price" + l)) * ($n.value === "IRT" ? 10 : 1) }));
    return bs("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  bs(yt ? "/setup" : "/login", Object.fromEntries(t));
}
function ss(e, t, n, s, l) {
  return N("label", [e, N("select", { name: t, value: s, onChange: (i) => l(i.target.value) }, n.map(([i, r]) => N("option", { value: i }, r)))]);
}
const ku = () => $n.value === "IRT" ? X("تومان", "Toman") : X("ریال", "Rial");
ha({ setup() {
  const e = Ge ? wu(X) : null;
  return () => [Ge ? N(Su, { t: X }) : null, Ge ? N("details", { class: "tax library-shell", onToggle: (t) => Al.value = t.target.open }, [N("summary", X("کتابخانهٔ رسانه", "Media library")), Al.value ? N(ji, { t: X }) : null]) : null, N("form", { onSubmit: Tu }, [
    N("small", yt ? "CARVANAK   /   01" : Cu),
    N("h1", Ge ? X("افزودن کالا", "New product") : yt ? X("فروشگاه‌تان را بسازید", "Create your store") : X("ورود مدیر", "Admin sign in")),
    ...yt ? [
      ss(X("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], vs.value, (t) => {
        vs.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Ze(X("نام فروشگاه", "Store name"), "Name"),
      N("div", { class: "pair" }, [ss(X("نوع فروشگاه", "Store type"), "Kind", [["physical", X("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), ss(X("واحد نمایش", "Display currency"), "Unit", [["IRT", X("تومان", "Toman")], ["IRR", X("ریال", "Rial")]], $n.value, (t) => $n.value = t)]),
      Ze(X("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...Ge ? [
      Ze(X("نام کالا", "Product name"), "Name"),
      ...At.value.map((t, n) => N("fieldset", { key: n }, [
        N("legend", X("قلم ", "Item ") + (n + 1)),
        N("div", { class: "pair" }, [Ze(X("رنگ", "Color"), "color" + n, "text", { required: !1 }), Ze(X("سایز", "Size"), "size" + n, "text", { required: !1 })]),
        N("div", { class: "pair" }, [Ze(X("قیمت", "Price") + " (" + ku() + ")", "price" + n, "number", { min: 1 }), Ze(X("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      N("button", { type: "button", class: "link", disabled: At.value.length >= 100, onClick: () => At.value.push(Hi()) }, X("+ افزودن تنوع", "+ Add variant")),
      At.value.length > 1 ? N("button", { type: "button", class: "link", onClick: () => At.value.pop() }, X("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Ze(X("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Ze(yt ? X("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : X("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: yt ? "new-password" : "current-password" })],
    Zt.value ? N("span", { role: "alert" }, Zt.value) : null,
    N("button", { disabled: Rn.value }, Rn.value ? "…" : Ge ? X("انتشار کالا", "Publish product") : yt ? X("ساخت فروشگاه", "Create store") : X("ورود", "Sign in")),
    Ge ? N("button", { class: "link", type: "button", onClick: () => bs("/logout", {}) }, X("خروج", "Sign out")) : null
  ]), e == null ? void 0 : e()];
} }).mount("#app");
