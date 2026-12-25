/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function fs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const q = {}, Ct = [], Ne = () => {
}, hi = () => !1, Pn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ds = (e) => e.startsWith("onUpdate:"), ue = Object.assign, hs = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Er = Object.prototype.hasOwnProperty, J = (e, t) => Er.call(e, t), M = Array.isArray, Tt = (e) => nn(e) === "[object Map]", Vt = (e) => nn(e) === "[object Set]", Ds = (e) => nn(e) === "[object Date]", j = (e) => typeof e == "function", re = (e) => typeof e == "string", Ie = (e) => typeof e == "symbol", X = (e) => e !== null && typeof e == "object", pi = (e) => (X(e) || j(e)) && j(e.then) && j(e.catch), gi = Object.prototype.toString, nn = (e) => gi.call(e), Ar = (e) => nn(e).slice(8, -1), mi = (e) => nn(e) === "[object Object]", ps = (e) => re(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Lt = /* @__PURE__ */ fs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Rn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Pr = /-\w/g, Ze = Rn(
  (e) => e.replace(Pr, (t) => t.slice(1).toUpperCase())
), Rr = /\B([A-Z])/g, ot = Rn(
  (e) => e.replace(Rr, "-$1").toLowerCase()
), vi = Rn((e) => e.charAt(0).toUpperCase() + e.slice(1)), Nn = Rn(
  (e) => e ? `on${vi(e)}` : ""
), xe = (e, t) => !Object.is(e, t), fn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, bi = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, gn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Us;
const On = () => Us || (Us = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function gs(e) {
  if (M(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = re(s) ? Vr(s) : gs(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (re(e) || X(e))
    return e;
}
const Or = /;(?![^(]*\))/g, Ir = /:([^]+)/, Mr = /\/\*[^]*?\*\//g;
function Vr(e) {
  const t = {};
  return e.replace(Mr, "").split(Or).forEach((n) => {
    if (n) {
      const s = n.split(Ir);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function ms(e) {
  let t = "";
  if (re(e))
    t = e;
  else if (M(e))
    for (let n = 0; n < e.length; n++) {
      const s = ms(e[n]);
      s && (t += s + " ");
    }
  else if (X(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const kr = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Fr = /* @__PURE__ */ fs(kr);
function yi(e) {
  return !!e || e === "";
}
function $r(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let s = 0; n && s < e.length; s++)
    n = bt(e[s], t[s]);
  return n;
}
function bt(e, t) {
  if (e === t) return !0;
  let n = Ds(e), s = Ds(t);
  if (n || s)
    return n && s ? e.getTime() === t.getTime() : !1;
  if (n = Ie(e), s = Ie(t), n || s)
    return e === t;
  if (n = M(e), s = M(t), n || s)
    return n && s ? $r(e, t) : !1;
  if (n = X(e), s = X(t), n || s) {
    if (!n || !s)
      return !1;
    const i = Object.keys(e).length, r = Object.keys(t).length;
    if (i !== r)
      return !1;
    for (const l in e) {
      const o = e.hasOwnProperty(l), u = t.hasOwnProperty(l);
      if (o && !u || !o && u || !bt(e[l], t[l]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function vs(e, t) {
  return e.findIndex((n) => bt(n, t));
}
const _i = (e) => !!(e && e.__v_isRef === !0), H = (e) => re(e) ? e : e == null ? "" : M(e) || X(e) && (e.toString === gi || !j(e.toString)) ? _i(e) ? H(e.value) : JSON.stringify(e, xi, 2) : String(e), xi = (e, t) => _i(t) ? xi(e, t.value) : Tt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[jn(s, r) + " =>"] = i, n),
    {}
  )
} : Vt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => jn(n))
} : Ie(t) ? jn(t) : X(t) && !M(t) && !mi(t) ? String(t) : t, jn = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Ie(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let _e;
class Dr {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = _e, !t && _e && (this.index = (_e.scopes || (_e.scopes = [])).push(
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
      const n = _e;
      try {
        return _e = this, t();
      } finally {
        _e = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = _e, _e = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (_e = this.prevScope, this.prevScope = void 0);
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
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Ur() {
  return _e;
}
let ee;
const Hn = /* @__PURE__ */ new WeakSet();
class Si {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, _e && _e.active && _e.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Hn.has(this) && (Hn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ci(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ns(this), Ti(this);
    const t = ee, n = Oe;
    ee = this, Oe = !0;
    try {
      return this.fn();
    } finally {
      Ei(this), ee = t, Oe = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        _s(t);
      this.deps = this.depsTail = void 0, Ns(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Hn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Zn(this) && this.run();
  }
  get dirty() {
    return Zn(this);
  }
}
let wi = 0, Kt, Bt;
function Ci(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Bt, Bt = e;
    return;
  }
  e.next = Kt, Kt = e;
}
function bs() {
  wi++;
}
function ys() {
  if (--wi > 0)
    return;
  if (Bt) {
    let t = Bt;
    for (Bt = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Kt; ) {
    let t = Kt;
    for (Kt = void 0; t; ) {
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
function Ti(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ei(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), _s(s), Nr(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function Zn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ai(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ai(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Gt) || (e.globalVersion = Gt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Zn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ee, s = Oe;
  ee = e, Oe = !0;
  try {
    Ti(e);
    const i = e.fn(e._value);
    (t.version === 0 || xe(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    ee = n, Oe = s, Ei(e), e.flags &= -3;
  }
}
function _s(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      _s(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Nr(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Oe = !0;
const Pi = [];
function Qe() {
  Pi.push(Oe), Oe = !1;
}
function et() {
  const e = Pi.pop();
  Oe = e === void 0 ? !0 : e;
}
function Ns(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ee;
    ee = void 0;
    try {
      t();
    } finally {
      ee = n;
    }
  }
}
let Gt = 0;
class jr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class In {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ee || !Oe || ee === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ee)
      n = this.activeLink = new jr(ee, this), ee.deps ? (n.prevDep = ee.depsTail, ee.depsTail.nextDep = n, ee.depsTail = n) : ee.deps = ee.depsTail = n, Ri(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = ee.depsTail, n.nextDep = void 0, ee.depsTail.nextDep = n, ee.depsTail = n, ee.deps === n && (ee.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, Gt++, this.notify(t);
  }
  notify(t) {
    bs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ys();
    }
  }
}
function Ri(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Ri(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Qn = /* @__PURE__ */ new WeakMap(), vt = Symbol(
  ""
), es = Symbol(
  ""
), Yt = Symbol(
  ""
);
function ce(e, t, n) {
  if (Oe && ee) {
    let s = Qn.get(e);
    s || Qn.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new In()), i.map = s, i.key = n), i.track();
  }
}
function Ge(e, t, n, s, i, r) {
  const l = Qn.get(e);
  if (!l) {
    Gt++;
    return;
  }
  const o = (u) => {
    u && u.trigger();
  };
  if (bs(), t === "clear")
    l.forEach(o);
  else {
    const u = M(e), h = u && ps(n);
    if (u && n === "length") {
      const f = Number(s);
      l.forEach((d, _) => {
        (_ === "length" || _ === Yt || !Ie(_) && _ >= f) && o(d);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && o(l.get(n)), h && o(l.get(Yt)), t) {
        case "add":
          u ? h && o(l.get("length")) : (o(l.get(vt)), Tt(e) && o(l.get(es)));
          break;
        case "delete":
          u || (o(l.get(vt)), Tt(e) && o(l.get(es)));
          break;
        case "set":
          Tt(e) && o(l.get(vt));
          break;
      }
  }
  ys();
}
function _t(e) {
  const t = z(e);
  return t === e ? t : (ce(t, "iterate", Yt), Ee(e) ? t : t.map(oe));
}
function Mn(e) {
  return ce(e = z(e), "iterate", Yt), e;
}
const Hr = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ln(this, Symbol.iterator, oe);
  },
  concat(...e) {
    return _t(this).concat(
      ...e.map((t) => M(t) ? _t(t) : t)
    );
  },
  entries() {
    return Ln(this, "entries", (e) => (e[1] = oe(e[1]), e));
  },
  every(e, t) {
    return Ke(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Ke(this, "filter", e, t, (n) => n.map(oe), arguments);
  },
  find(e, t) {
    return Ke(this, "find", e, t, oe, arguments);
  },
  findIndex(e, t) {
    return Ke(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Ke(this, "findLast", e, t, oe, arguments);
  },
  findLastIndex(e, t) {
    return Ke(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Ke(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Kn(this, "includes", e);
  },
  indexOf(...e) {
    return Kn(this, "indexOf", e);
  },
  join(e) {
    return _t(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Kn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Ke(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ut(this, "pop");
  },
  push(...e) {
    return Ut(this, "push", e);
  },
  reduce(e, ...t) {
    return js(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return js(this, "reduceRight", e, t);
  },
  shift() {
    return Ut(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Ke(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ut(this, "splice", e);
  },
  toReversed() {
    return _t(this).toReversed();
  },
  toSorted(e) {
    return _t(this).toSorted(e);
  },
  toSpliced(...e) {
    return _t(this).toSpliced(...e);
  },
  unshift(...e) {
    return Ut(this, "unshift", e);
  },
  values() {
    return Ln(this, "values", oe);
  }
};
function Ln(e, t, n) {
  const s = Mn(e), i = s[t]();
  return s !== e && !Ee(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.done || (r.value = n(r.value)), r;
  }), i;
}
const Lr = Array.prototype;
function Ke(e, t, n, s, i, r) {
  const l = Mn(e), o = l !== e && !Ee(e), u = l[t];
  if (u !== Lr[t]) {
    const d = u.apply(e, r);
    return o ? oe(d) : d;
  }
  let h = n;
  l !== e && (o ? h = function(d, _) {
    return n.call(this, oe(d), _, e);
  } : n.length > 2 && (h = function(d, _) {
    return n.call(this, d, _, e);
  }));
  const f = u.call(l, h, s);
  return o && i ? i(f) : f;
}
function js(e, t, n, s) {
  const i = Mn(e);
  let r = n;
  return i !== e && (Ee(e) ? n.length > 3 && (r = function(l, o, u) {
    return n.call(this, l, o, u, e);
  }) : r = function(l, o, u) {
    return n.call(this, l, oe(o), u, e);
  }), i[t](r, ...s);
}
function Kn(e, t, n) {
  const s = z(e);
  ce(s, "iterate", Yt);
  const i = s[t](...n);
  return (i === -1 || i === !1) && Cs(n[0]) ? (n[0] = z(n[0]), s[t](...n)) : i;
}
function Ut(e, t, n = []) {
  Qe(), bs();
  const s = z(e)[t].apply(e, n);
  return ys(), et(), s;
}
const Kr = /* @__PURE__ */ fs("__proto__,__v_isRef,__isVue"), Oi = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ie)
);
function Br(e) {
  Ie(e) || (e = String(e));
  const t = z(this);
  return ce(t, "has", e), t.hasOwnProperty(e);
}
class Ii {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return s === (i ? r ? el : Fi : r ? ki : Vi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const l = M(t);
    if (!i) {
      let u;
      if (l && (u = Hr[n]))
        return u;
      if (n === "hasOwnProperty")
        return Br;
    }
    const o = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      fe(t) ? t : s
    );
    if ((Ie(n) ? Oi.has(n) : Kr(n)) || (i || ce(t, "get", n), r))
      return o;
    if (fe(o)) {
      const u = l && ps(n) ? o : o.value;
      return i && X(u) ? ns(u) : u;
    }
    return X(o) ? i ? ns(o) : Ss(o) : o;
  }
}
class Mi extends Ii {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    if (!this._isShallow) {
      const u = rt(r);
      if (!Ee(s) && !rt(s) && (r = z(r), s = z(s)), !M(t) && fe(r) && !fe(s))
        return u || (r.value = s), !0;
    }
    const l = M(t) && ps(n) ? Number(n) < t.length : J(t, n), o = Reflect.set(
      t,
      n,
      s,
      fe(t) ? t : i
    );
    return t === z(i) && (l ? xe(s, r) && Ge(t, "set", n, s) : Ge(t, "add", n, s)), o;
  }
  deleteProperty(t, n) {
    const s = J(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && Ge(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Ie(n) || !Oi.has(n)) && ce(t, "has", n), s;
  }
  ownKeys(t) {
    return ce(
      t,
      "iterate",
      M(t) ? "length" : vt
    ), Reflect.ownKeys(t);
  }
}
class Wr extends Ii {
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
const qr = /* @__PURE__ */ new Mi(), zr = /* @__PURE__ */ new Wr(), Jr = /* @__PURE__ */ new Mi(!0);
const ts = (e) => e, on = (e) => Reflect.getPrototypeOf(e);
function Gr(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = z(i), l = Tt(r), o = e === "entries" || e === Symbol.iterator && l, u = e === "keys" && l, h = i[e](...s), f = n ? ts : t ? mn : oe;
    return !t && ce(
      r,
      "iterate",
      u ? es : vt
    ), {
      // iterator protocol
      next() {
        const { value: d, done: _ } = h.next();
        return _ ? { value: d, done: _ } : {
          value: o ? [f(d[0]), f(d[1])] : f(d),
          done: _
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function un(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Yr(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, l = z(r), o = z(i);
      e || (xe(i, o) && ce(l, "get", i), ce(l, "get", o));
      const { has: u } = on(l), h = t ? ts : e ? mn : oe;
      if (u.call(l, i))
        return h(r.get(i));
      if (u.call(l, o))
        return h(r.get(o));
      r !== l && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && ce(z(i), "iterate", vt), i.size;
    },
    has(i) {
      const r = this.__v_raw, l = z(r), o = z(i);
      return e || (xe(i, o) && ce(l, "has", i), ce(l, "has", o)), i === o ? r.has(i) : r.has(i) || r.has(o);
    },
    forEach(i, r) {
      const l = this, o = l.__v_raw, u = z(o), h = t ? ts : e ? mn : oe;
      return !e && ce(u, "iterate", vt), o.forEach((f, d) => i.call(r, h(f), h(d), l));
    }
  };
  return ue(
    n,
    e ? {
      add: un("add"),
      set: un("set"),
      delete: un("delete"),
      clear: un("clear")
    } : {
      add(i) {
        !t && !Ee(i) && !rt(i) && (i = z(i));
        const r = z(this);
        return on(r).has.call(r, i) || (r.add(i), Ge(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !Ee(r) && !rt(r) && (r = z(r));
        const l = z(this), { has: o, get: u } = on(l);
        let h = o.call(l, i);
        h || (i = z(i), h = o.call(l, i));
        const f = u.call(l, i);
        return l.set(i, r), h ? xe(r, f) && Ge(l, "set", i, r) : Ge(l, "add", i, r), this;
      },
      delete(i) {
        const r = z(this), { has: l, get: o } = on(r);
        let u = l.call(r, i);
        u || (i = z(i), u = l.call(r, i)), o && o.call(r, i);
        const h = r.delete(i);
        return u && Ge(r, "delete", i, void 0), h;
      },
      clear() {
        const i = z(this), r = i.size !== 0, l = i.clear();
        return r && Ge(
          i,
          "clear",
          void 0,
          void 0
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    n[i] = Gr(i, e, t);
  }), n;
}
function xs(e, t) {
  const n = Yr(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    J(n, i) && i in s ? n : s,
    i,
    r
  );
}
const Xr = {
  get: /* @__PURE__ */ xs(!1, !1)
}, Zr = {
  get: /* @__PURE__ */ xs(!1, !0)
}, Qr = {
  get: /* @__PURE__ */ xs(!0, !1)
};
const Vi = /* @__PURE__ */ new WeakMap(), ki = /* @__PURE__ */ new WeakMap(), Fi = /* @__PURE__ */ new WeakMap(), el = /* @__PURE__ */ new WeakMap();
function tl(e) {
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
function nl(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : tl(Ar(e));
}
function Ss(e) {
  return rt(e) ? e : ws(
    e,
    !1,
    qr,
    Xr,
    Vi
  );
}
function sl(e) {
  return ws(
    e,
    !1,
    Jr,
    Zr,
    ki
  );
}
function ns(e) {
  return ws(
    e,
    !0,
    zr,
    Qr,
    Fi
  );
}
function ws(e, t, n, s, i) {
  if (!X(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = nl(e);
  if (r === 0)
    return e;
  const l = i.get(e);
  if (l)
    return l;
  const o = new Proxy(
    e,
    r === 2 ? s : n
  );
  return i.set(e, o), o;
}
function Et(e) {
  return rt(e) ? Et(e.__v_raw) : !!(e && e.__v_isReactive);
}
function rt(e) {
  return !!(e && e.__v_isReadonly);
}
function Ee(e) {
  return !!(e && e.__v_isShallow);
}
function Cs(e) {
  return e ? !!e.__v_raw : !1;
}
function z(e) {
  const t = e && e.__v_raw;
  return t ? z(t) : e;
}
function il(e) {
  return !J(e, "__v_skip") && Object.isExtensible(e) && bi(e, "__v_skip", !0), e;
}
const oe = (e) => X(e) ? Ss(e) : e, mn = (e) => X(e) ? ns(e) : e;
function fe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function ne(e) {
  return rl(e, !1);
}
function rl(e, t) {
  return fe(e) ? e : new ll(e, t);
}
class ll {
  constructor(t, n) {
    this.dep = new In(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : z(t), this._value = n ? t : oe(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Ee(t) || rt(t);
    t = s ? t : z(t), xe(t, n) && (this._rawValue = t, this._value = s ? t : oe(t), this.dep.trigger());
  }
}
function We(e) {
  return fe(e) ? e.value : e;
}
const ol = {
  get: (e, t, n) => t === "__v_raw" ? e : We(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return fe(i) && !fe(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function $i(e) {
  return Et(e) ? e : new Proxy(e, ol);
}
class ul {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new In(), { get: s, set: i } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = s, this._set = i;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function cl(e) {
  return new ul(e);
}
class al {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new In(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Gt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ee !== this)
      return Ci(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ai(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function fl(e, t, n = !1) {
  let s, i;
  return j(e) ? s = e : (s = e.get, i = e.set), new al(s, i, n);
}
const cn = {}, vn = /* @__PURE__ */ new WeakMap();
let pt;
function dl(e, t = !1, n = pt) {
  if (n) {
    let s = vn.get(n);
    s || vn.set(n, s = []), s.push(e);
  }
}
function hl(e, t, n = q) {
  const { immediate: s, deep: i, once: r, scheduler: l, augmentJob: o, call: u } = n, h = ($) => i ? $ : Ee($) || i === !1 || i === 0 ? Ye($, 1) : Ye($);
  let f, d, _, x, A = !1, P = !1;
  if (fe(e) ? (d = () => e.value, A = Ee(e)) : Et(e) ? (d = () => h(e), A = !0) : M(e) ? (P = !0, A = e.some(($) => Et($) || Ee($)), d = () => e.map(($) => {
    if (fe($))
      return $.value;
    if (Et($))
      return h($);
    if (j($))
      return u ? u($, 2) : $();
  })) : j(e) ? t ? d = u ? () => u(e, 2) : e : d = () => {
    if (_) {
      Qe();
      try {
        _();
      } finally {
        et();
      }
    }
    const $ = pt;
    pt = f;
    try {
      return u ? u(e, 3, [x]) : e(x);
    } finally {
      pt = $;
    }
  } : d = Ne, t && i) {
    const $ = d, Z = i === !0 ? 1 / 0 : i;
    d = () => Ye($(), Z);
  }
  const se = Ur(), U = () => {
    f.stop(), se && se.active && hs(se.effects, f);
  };
  if (r && t) {
    const $ = t;
    t = (...Z) => {
      $(...Z), U();
    };
  }
  let B = P ? new Array(e.length).fill(cn) : cn;
  const Y = ($) => {
    if (!(!(f.flags & 1) || !f.dirty && !$))
      if (t) {
        const Z = f.run();
        if (i || A || (P ? Z.some((le, me) => xe(le, B[me])) : xe(Z, B))) {
          _ && _();
          const le = pt;
          pt = f;
          try {
            const me = [
              Z,
              // pass undefined as the old value when it's changed for the first time
              B === cn ? void 0 : P && B[0] === cn ? [] : B,
              x
            ];
            B = Z, u ? u(t, 3, me) : (
              // @ts-expect-error
              t(...me)
            );
          } finally {
            pt = le;
          }
        }
      } else
        f.run();
  };
  return o && o(Y), f = new Si(d), f.scheduler = l ? () => l(Y, !1) : Y, x = ($) => dl($, !1, f), _ = f.onStop = () => {
    const $ = vn.get(f);
    if ($) {
      if (u)
        u($, 4);
      else
        for (const Z of $) Z();
      vn.delete(f);
    }
  }, t ? s ? Y(!0) : B = f.run() : l ? l(Y.bind(null, !0), !0) : f.run(), U.pause = f.pause.bind(f), U.resume = f.resume.bind(f), U.stop = U, U;
}
function Ye(e, t = 1 / 0, n) {
  if (t <= 0 || !X(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, fe(e))
    Ye(e.value, t, n);
  else if (M(e))
    for (let s = 0; s < e.length; s++)
      Ye(e[s], t, n);
  else if (Vt(e) || Tt(e))
    e.forEach((s) => {
      Ye(s, t, n);
    });
  else if (mi(e)) {
    for (const s in e)
      Ye(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && Ye(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function sn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    Vn(i, t, n);
  }
}
function je(e, t, n, s) {
  if (j(e)) {
    const i = sn(e, t, n, s);
    return i && pi(i) && i.catch((r) => {
      Vn(r, t, n);
    }), i;
  }
  if (M(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(je(e[r], t, n, s));
    return i;
  }
}
function Vn(e, t, n, s = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || q;
  if (t) {
    let o = t.parent;
    const u = t.proxy, h = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const f = o.ec;
      if (f) {
        for (let d = 0; d < f.length; d++)
          if (f[d](e, u, h) === !1)
            return;
      }
      o = o.parent;
    }
    if (r) {
      Qe(), sn(r, null, 10, [
        e,
        u,
        h
      ]), et();
      return;
    }
  }
  pl(e, n, i, s, l);
}
function pl(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const pe = [];
let De = -1;
const At = [];
let st = null, St = 0;
const Di = /* @__PURE__ */ Promise.resolve();
let bn = null;
function Ui(e) {
  const t = bn || Di;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function gl(e) {
  let t = De + 1, n = pe.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = pe[s], r = Xt(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Ts(e) {
  if (!(e.flags & 1)) {
    const t = Xt(e), n = pe[pe.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Xt(n) ? pe.push(e) : pe.splice(gl(t), 0, e), e.flags |= 1, Ni();
  }
}
function Ni() {
  bn || (bn = Di.then(Hi));
}
function ml(e) {
  M(e) ? At.push(...e) : st && e.id === -1 ? st.splice(St + 1, 0, e) : e.flags & 1 || (At.push(e), e.flags |= 1), Ni();
}
function Hs(e, t, n = De + 1) {
  for (; n < pe.length; n++) {
    const s = pe[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      pe.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function ji(e) {
  if (At.length) {
    const t = [...new Set(At)].sort(
      (n, s) => Xt(n) - Xt(s)
    );
    if (At.length = 0, st) {
      st.push(...t);
      return;
    }
    for (st = t, St = 0; St < st.length; St++) {
      const n = st[St];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    st = null, St = 0;
  }
}
const Xt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Hi(e) {
  try {
    for (De = 0; De < pe.length; De++) {
      const t = pe[De];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), sn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; De < pe.length; De++) {
      const t = pe[De];
      t && (t.flags &= -2);
    }
    De = -1, pe.length = 0, ji(), bn = null, (pe.length || At.length) && Hi();
  }
}
let ae = null, Li = null;
function yn(e) {
  const t = ae;
  return ae = e, Li = e && e.type.__scopeId || null, t;
}
function Ki(e, t = ae, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && wn(-1);
    const r = yn(t);
    let l;
    try {
      l = e(...i);
    } finally {
      yn(r), s._d && wn(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Te(e, t) {
  if (ae === null)
    return e;
  const n = Dn(ae), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, l, o, u = q] = t[i];
    r && (j(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && Ye(l), s.push({
      dir: r,
      instance: n,
      value: l,
      oldValue: void 0,
      arg: o,
      modifiers: u
    }));
  }
  return e;
}
function dt(e, t, n, s) {
  const i = e.dirs, r = t && t.dirs;
  for (let l = 0; l < i.length; l++) {
    const o = i[l];
    r && (o.oldValue = r[l].value);
    let u = o.dir[s];
    u && (Qe(), je(u, n, 8, [
      e.el,
      o,
      e,
      t
    ]), et());
  }
}
const vl = Symbol("_vte"), bl = (e) => e.__isTeleport, yl = Symbol("_leaveCb");
function Es(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Es(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function _l(e, t) {
  return j(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ue({ name: e.name }, t, { setup: e })
  ) : e;
}
function xl() {
  const e = Is();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Bi(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const _n = /* @__PURE__ */ new WeakMap();
function Wt(e, t, n, s, i = !1) {
  if (M(e)) {
    e.forEach(
      (A, P) => Wt(
        A,
        t && (M(t) ? t[P] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (Pt(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Wt(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? Dn(s.component) : s.el, l = i ? null : r, { i: o, r: u } = e, h = t && t.r, f = o.refs === q ? o.refs = {} : o.refs, d = o.setupState, _ = z(d), x = d === q ? hi : (A) => J(_, A);
  if (h != null && h !== u) {
    if (Ls(t), re(h))
      f[h] = null, x(h) && (d[h] = null);
    else if (fe(h)) {
      h.value = null;
      const A = t;
      A.k && (f[A.k] = null);
    }
  }
  if (j(u))
    sn(u, o, 12, [l, f]);
  else {
    const A = re(u), P = fe(u);
    if (A || P) {
      const se = () => {
        if (e.f) {
          const U = A ? x(u) ? d[u] : f[u] : u.value;
          if (i)
            M(U) && hs(U, r);
          else if (M(U))
            U.includes(r) || U.push(r);
          else if (A)
            f[u] = [r], x(u) && (d[u] = f[u]);
          else {
            const B = [r];
            u.value = B, e.k && (f[e.k] = B);
          }
        } else A ? (f[u] = l, x(u) && (d[u] = l)) : P && (u.value = l, e.k && (f[e.k] = l));
      };
      if (l) {
        const U = () => {
          se(), _n.delete(e);
        };
        U.id = -1, _n.set(e, U), we(U, n);
      } else
        Ls(e), se();
    }
  }
}
function Ls(e) {
  const t = _n.get(e);
  t && (t.flags |= 8, _n.delete(e));
}
On().requestIdleCallback;
On().cancelIdleCallback;
const Pt = (e) => !!e.type.__asyncLoader, Wi = (e) => e.type.__isKeepAlive;
function Sl(e, t) {
  qi(e, "a", t);
}
function wl(e, t) {
  qi(e, "da", t);
}
function qi(e, t, n = ge) {
  const s = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (kn(t, s, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      Wi(i.parent.vnode) && Cl(s, t, n, i), i = i.parent;
  }
}
function Cl(e, t, n, s) {
  const i = kn(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  zi(() => {
    hs(s[t], i);
  }, n);
}
function kn(e, t, n = ge, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...l) => {
      Qe();
      const o = rn(n), u = je(t, n, e, l);
      return o(), et(), u;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const nt = (e) => (t, n = ge) => {
  (!en || e === "sp") && kn(e, (...s) => t(...s), n);
}, Tl = nt("bm"), El = nt("m"), Al = nt(
  "bu"
), Pl = nt("u"), Rl = nt(
  "bum"
), zi = nt("um"), Ol = nt(
  "sp"
), Il = nt("rtg"), Ml = nt("rtc");
function Vl(e, t = ge) {
  kn("ec", e, t);
}
const kl = Symbol.for("v-ndc");
function Re(e, t, n, s) {
  let i;
  const r = n, l = M(e);
  if (l || re(e)) {
    const o = l && Et(e);
    let u = !1, h = !1;
    o && (u = !Ee(e), h = rt(e), e = Mn(e)), i = new Array(e.length);
    for (let f = 0, d = e.length; f < d; f++)
      i[f] = t(
        u ? h ? mn(oe(e[f])) : oe(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let o = 0; o < e; o++)
      i[o] = t(o + 1, o, void 0, r);
  } else if (X(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (o, u) => t(o, u, void 0, r)
      );
    else {
      const o = Object.keys(e);
      i = new Array(o.length);
      for (let u = 0, h = o.length; u < h; u++) {
        const f = o[u];
        i[u] = t(e[f], f, u, r);
      }
    }
  else
    i = [];
  return i;
}
function Fl(e, t, n = {}, s, i) {
  if (ae.ce || ae.parent && Pt(ae.parent) && ae.parent.ce) {
    const h = Object.keys(n).length > 0;
    return O(), Cn(
      te,
      null,
      [ie("slot", n, s)],
      h ? -2 : 64
    );
  }
  let r = e[t];
  r && r._c && (r._d = !1), O();
  const l = r && Ji(r(n)), o = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  l && l.key, u = Cn(
    te,
    {
      key: (o && !Ie(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!l && s ? "_fb" : "")
    },
    l || [],
    l && e._ === 1 ? 64 : -2
  );
  return u.scopeId && (u.slotScopeIds = [u.scopeId + "-s"]), r && r._c && (r._d = !0), u;
}
function Ji(e) {
  return e.some((t) => Qt(t) ? !(t.type === tt || t.type === te && !Ji(t.children)) : !0) ? e : null;
}
const ss = (e) => e ? mr(e) ? Dn(e) : ss(e.parent) : null, qt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ue(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ss(e.parent),
    $root: (e) => ss(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Xi(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Ts(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ui.bind(e.proxy)),
    $watch: (e) => io.bind(e)
  })
), Bn = (e, t) => e !== q && !e.__isScriptSetup && J(e, t), $l = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: r, accessCache: l, type: o, appContext: u } = e;
    let h;
    if (t[0] !== "$") {
      const x = l[t];
      if (x !== void 0)
        switch (x) {
          case 1:
            return s[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (Bn(s, t))
          return l[t] = 1, s[t];
        if (i !== q && J(i, t))
          return l[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (h = e.propsOptions[0]) && J(h, t)
        )
          return l[t] = 3, r[t];
        if (n !== q && J(n, t))
          return l[t] = 4, n[t];
        is && (l[t] = 0);
      }
    }
    const f = qt[t];
    let d, _;
    if (f)
      return t === "$attrs" && ce(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (d = o.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== q && J(n, t))
      return l[t] = 4, n[t];
    if (
      // global properties
      _ = u.config.globalProperties, J(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return Bn(i, t) ? (i[t] = n, !0) : s !== q && J(s, t) ? (s[t] = n, !0) : J(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, propsOptions: r, type: l }
  }, o) {
    let u, h;
    return !!(n[o] || e !== q && o[0] !== "$" && J(e, o) || Bn(t, o) || (u = r[0]) && J(u, o) || J(s, o) || J(qt, o) || J(i.config.globalProperties, o) || (h = l.__cssModules) && h[o]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : J(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function xn(e) {
  return M(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Gi(e, t) {
  return !e || !t ? e || t : M(e) && M(t) ? e.concat(t) : ue({}, xn(e), xn(t));
}
let is = !0;
function Dl(e) {
  const t = Xi(e), n = e.proxy, s = e.ctx;
  is = !1, t.beforeCreate && Ks(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: r,
    methods: l,
    watch: o,
    provide: u,
    inject: h,
    // lifecycle
    created: f,
    beforeMount: d,
    mounted: _,
    beforeUpdate: x,
    updated: A,
    activated: P,
    deactivated: se,
    beforeDestroy: U,
    beforeUnmount: B,
    destroyed: Y,
    unmounted: $,
    render: Z,
    renderTracked: le,
    renderTriggered: me,
    errorCaptured: Pe,
    serverPrefetch: ut,
    // public API
    expose: He,
    inheritAttrs: ct,
    // assets
    components: Le,
    directives: yt,
    filters: kt
  } = t;
  if (h && Ul(h, s, null), l)
    for (const g in l) {
      const R = l[g];
      j(R) && (s[g] = R.bind(n));
    }
  if (i) {
    const g = i.call(n, n);
    X(g) && (e.data = Ss(g));
  }
  if (is = !0, r)
    for (const g in r) {
      const R = r[g], ve = j(R) ? R.bind(n, n) : j(R.get) ? R.get.bind(n, n) : Ne, at = !j(R) && j(R.set) ? R.set.bind(n) : Ne, ft = Ht({
        get: ve,
        set: at
      });
      Object.defineProperty(s, g, {
        enumerable: !0,
        configurable: !0,
        get: () => ft.value,
        set: (Me) => ft.value = Me
      });
    }
  if (o)
    for (const g in o)
      Yi(o[g], s, n, g);
  if (u) {
    const g = j(u) ? u.call(n) : u;
    Reflect.ownKeys(g).forEach((R) => {
      Bl(R, g[R]);
    });
  }
  f && Ks(f, e, "c");
  function w(g, R) {
    M(R) ? R.forEach((ve) => g(ve.bind(n))) : R && g(R.bind(n));
  }
  if (w(Tl, d), w(El, _), w(Al, x), w(Pl, A), w(Sl, P), w(wl, se), w(Vl, Pe), w(Ml, le), w(Il, me), w(Rl, B), w(zi, $), w(Ol, ut), M(He))
    if (He.length) {
      const g = e.exposed || (e.exposed = {});
      He.forEach((R) => {
        Object.defineProperty(g, R, {
          get: () => n[R],
          set: (ve) => n[R] = ve,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  Z && e.render === Ne && (e.render = Z), ct != null && (e.inheritAttrs = ct), Le && (e.components = Le), yt && (e.directives = yt), ut && Bi(e);
}
function Ul(e, t, n = Ne) {
  M(e) && (e = rs(e));
  for (const s in e) {
    const i = e[s];
    let r;
    X(i) ? "default" in i ? r = dn(
      i.from || s,
      i.default,
      !0
    ) : r = dn(i.from || s) : r = dn(i), fe(r) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (l) => r.value = l
    }) : t[s] = r;
  }
}
function Ks(e, t, n) {
  je(
    M(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Yi(e, t, n, s) {
  let i = s.includes(".") ? cr(n, s) : () => n[s];
  if (re(e)) {
    const r = t[e];
    j(r) && qn(i, r);
  } else if (j(e))
    qn(i, e.bind(n));
  else if (X(e))
    if (M(e))
      e.forEach((r) => Yi(r, t, n, s));
    else {
      const r = j(e.handler) ? e.handler.bind(n) : t[e.handler];
      j(r) && qn(i, r, e);
    }
}
function Xi(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: l }
  } = e.appContext, o = r.get(t);
  let u;
  return o ? u = o : !i.length && !n && !s ? u = t : (u = {}, i.length && i.forEach(
    (h) => Sn(u, h, l, !0)
  ), Sn(u, t, l)), X(t) && r.set(t, u), u;
}
function Sn(e, t, n, s = !1) {
  const { mixins: i, extends: r } = t;
  r && Sn(e, r, n, !0), i && i.forEach(
    (l) => Sn(e, l, n, !0)
  );
  for (const l in t)
    if (!(s && l === "expose")) {
      const o = Nl[l] || n && n[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const Nl = {
  data: Bs,
  props: Ws,
  emits: Ws,
  // objects
  methods: jt,
  computed: jt,
  // lifecycle
  beforeCreate: de,
  created: de,
  beforeMount: de,
  mounted: de,
  beforeUpdate: de,
  updated: de,
  beforeDestroy: de,
  beforeUnmount: de,
  destroyed: de,
  unmounted: de,
  activated: de,
  deactivated: de,
  errorCaptured: de,
  serverPrefetch: de,
  // assets
  components: jt,
  directives: jt,
  // watch
  watch: Hl,
  // provide / inject
  provide: Bs,
  inject: jl
};
function Bs(e, t) {
  return t ? e ? function() {
    return ue(
      j(e) ? e.call(this, this) : e,
      j(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function jl(e, t) {
  return jt(rs(e), rs(t));
}
function rs(e) {
  if (M(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function de(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function jt(e, t) {
  return e ? ue(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ws(e, t) {
  return e ? M(e) && M(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ue(
    /* @__PURE__ */ Object.create(null),
    xn(e),
    xn(t ?? {})
  ) : t;
}
function Hl(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = ue(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = de(e[s], t[s]);
  return n;
}
function Zi() {
  return {
    app: null,
    config: {
      isNativeTag: hi,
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
let Ll = 0;
function Kl(e, t) {
  return function(s, i = null) {
    j(s) || (s = ue({}, s)), i != null && !X(i) && (i = null);
    const r = Zi(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let u = !1;
    const h = r.app = {
      _uid: Ll++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: Co,
      get config() {
        return r.config;
      },
      set config(f) {
      },
      use(f, ...d) {
        return l.has(f) || (f && j(f.install) ? (l.add(f), f.install(h, ...d)) : j(f) && (l.add(f), f(h, ...d))), h;
      },
      mixin(f) {
        return r.mixins.includes(f) || r.mixins.push(f), h;
      },
      component(f, d) {
        return d ? (r.components[f] = d, h) : r.components[f];
      },
      directive(f, d) {
        return d ? (r.directives[f] = d, h) : r.directives[f];
      },
      mount(f, d, _) {
        if (!u) {
          const x = h._ceVNode || ie(s, i);
          return x.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(x, f, _), u = !0, h._container = f, f.__vue_app__ = h, Dn(x.component);
        }
      },
      onUnmount(f) {
        o.push(f);
      },
      unmount() {
        u && (je(
          o,
          h._instance,
          16
        ), e(null, h._container), delete h._container.__vue_app__);
      },
      provide(f, d) {
        return r.provides[f] = d, h;
      },
      runWithContext(f) {
        const d = Rt;
        Rt = h;
        try {
          return f();
        } finally {
          Rt = d;
        }
      }
    };
    return h;
  };
}
let Rt = null;
function Bl(e, t) {
  if (ge) {
    let n = ge.provides;
    const s = ge.parent && ge.parent.provides;
    s === n && (n = ge.provides = Object.create(s)), n[e] = t;
  }
}
function dn(e, t, n = !1) {
  const s = Is();
  if (s || Rt) {
    let i = Rt ? Rt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && j(t) ? t.call(s && s.proxy) : t;
  }
}
const Qi = {}, er = () => Object.create(Qi), tr = (e) => Object.getPrototypeOf(e) === Qi;
function Wl(e, t, n, s = !1) {
  const i = {}, r = er();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), nr(e, t, i, r);
  for (const l in e.propsOptions[0])
    l in i || (i[l] = void 0);
  n ? e.props = s ? i : sl(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function ql(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, o = z(i), [u] = e.propsOptions;
  let h = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const f = e.vnode.dynamicProps;
      for (let d = 0; d < f.length; d++) {
        let _ = f[d];
        if (Fn(e.emitsOptions, _))
          continue;
        const x = t[_];
        if (u)
          if (J(r, _))
            x !== r[_] && (r[_] = x, h = !0);
          else {
            const A = Ze(_);
            i[A] = ls(
              u,
              o,
              A,
              x,
              e,
              !1
            );
          }
        else
          x !== r[_] && (r[_] = x, h = !0);
      }
    }
  } else {
    nr(e, t, i, r) && (h = !0);
    let f;
    for (const d in o)
      (!t || // for camelCase
      !J(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = ot(d)) === d || !J(t, f))) && (u ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[f] !== void 0) && (i[d] = ls(
        u,
        o,
        d,
        void 0,
        e,
        !0
      )) : delete i[d]);
    if (r !== o)
      for (const d in r)
        (!t || !J(t, d)) && (delete r[d], h = !0);
  }
  h && Ge(e.attrs, "set", "");
}
function nr(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let u in t) {
      if (Lt(u))
        continue;
      const h = t[u];
      let f;
      i && J(i, f = Ze(u)) ? !r || !r.includes(f) ? n[f] = h : (o || (o = {}))[f] = h : Fn(e.emitsOptions, u) || (!(u in s) || h !== s[u]) && (s[u] = h, l = !0);
    }
  if (r) {
    const u = z(n), h = o || q;
    for (let f = 0; f < r.length; f++) {
      const d = r[f];
      n[d] = ls(
        i,
        u,
        d,
        h[d],
        e,
        !J(h, d)
      );
    }
  }
  return l;
}
function ls(e, t, n, s, i, r) {
  const l = e[n];
  if (l != null) {
    const o = J(l, "default");
    if (o && s === void 0) {
      const u = l.default;
      if (l.type !== Function && !l.skipFactory && j(u)) {
        const { propsDefaults: h } = i;
        if (n in h)
          s = h[n];
        else {
          const f = rn(i);
          s = h[n] = u.call(
            null,
            t
          ), f();
        }
      } else
        s = u;
      i.ce && i.ce._setProp(n, s);
    }
    l[
      0
      /* shouldCast */
    ] && (r && !o ? s = !1 : l[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === ot(n)) && (s = !0));
  }
  return s;
}
const zl = /* @__PURE__ */ new WeakMap();
function sr(e, t, n = !1) {
  const s = n ? zl : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, l = {}, o = [];
  let u = !1;
  if (!j(e)) {
    const f = (d) => {
      u = !0;
      const [_, x] = sr(d, t, !0);
      ue(l, _), x && o.push(...x);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!r && !u)
    return X(e) && s.set(e, Ct), Ct;
  if (M(r))
    for (let f = 0; f < r.length; f++) {
      const d = Ze(r[f]);
      qs(d) && (l[d] = q);
    }
  else if (r)
    for (const f in r) {
      const d = Ze(f);
      if (qs(d)) {
        const _ = r[f], x = l[d] = M(_) || j(_) ? { type: _ } : ue({}, _), A = x.type;
        let P = !1, se = !0;
        if (M(A))
          for (let U = 0; U < A.length; ++U) {
            const B = A[U], Y = j(B) && B.name;
            if (Y === "Boolean") {
              P = !0;
              break;
            } else Y === "String" && (se = !1);
          }
        else
          P = j(A) && A.name === "Boolean";
        x[
          0
          /* shouldCast */
        ] = P, x[
          1
          /* shouldCastTrue */
        ] = se, (P || J(x, "default")) && o.push(d);
      }
    }
  const h = [l, o];
  return X(e) && s.set(e, h), h;
}
function qs(e) {
  return e[0] !== "$" && !Lt(e);
}
const As = (e) => e === "_" || e === "_ctx" || e === "$stable", Ps = (e) => M(e) ? e.map(Ue) : [Ue(e)], Jl = (e, t, n) => {
  if (t._n)
    return t;
  const s = Ki((...i) => Ps(t(...i)), n);
  return s._c = !1, s;
}, ir = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (As(i)) continue;
    const r = e[i];
    if (j(r))
      t[i] = Jl(i, r, s);
    else if (r != null) {
      const l = Ps(r);
      t[i] = () => l;
    }
  }
}, rr = (e, t) => {
  const n = Ps(t);
  e.slots.default = () => n;
}, lr = (e, t, n) => {
  for (const s in t)
    (n || !As(s)) && (e[s] = t[s]);
}, Gl = (e, t, n) => {
  const s = e.slots = er();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (lr(s, t, n), n && bi(s, "_", i, !0)) : ir(t, s);
  } else t && rr(e, t);
}, Yl = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, l = q;
  if (s.shapeFlag & 32) {
    const o = t._;
    o ? n && o === 1 ? r = !1 : lr(i, t, n) : (r = !t.$stable, ir(t, i)), l = t;
  } else t && (rr(e, t), l = { default: 1 });
  if (r)
    for (const o in i)
      !As(o) && l[o] == null && delete i[o];
}, we = fo;
function Xl(e) {
  return Zl(e);
}
function Zl(e, t) {
  const n = On();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: r,
    createElement: l,
    createText: o,
    createComment: u,
    setText: h,
    setElementText: f,
    parentNode: d,
    nextSibling: _,
    setScopeId: x = Ne,
    insertStaticContent: A
  } = e, P = (c, a, p, b = null, m = null, v = null, T = void 0, C = null, S = !!a.dynamicChildren) => {
    if (c === a)
      return;
    c && !Nt(c, a) && (b = ln(c), Me(c, m, v, !0), c = null), a.patchFlag === -2 && (S = !1, a.dynamicChildren = null);
    const { type: y, ref: V, shapeFlag: E } = a;
    switch (y) {
      case $n:
        se(c, a, p, b);
        break;
      case tt:
        U(c, a, p, b);
        break;
      case zn:
        c == null && B(a, p, b, T);
        break;
      case te:
        Le(
          c,
          a,
          p,
          b,
          m,
          v,
          T,
          C,
          S
        );
        break;
      default:
        E & 1 ? Z(
          c,
          a,
          p,
          b,
          m,
          v,
          T,
          C,
          S
        ) : E & 6 ? yt(
          c,
          a,
          p,
          b,
          m,
          v,
          T,
          C,
          S
        ) : (E & 64 || E & 128) && y.process(
          c,
          a,
          p,
          b,
          m,
          v,
          T,
          C,
          S,
          $t
        );
    }
    V != null && m ? Wt(V, c && c.ref, v, a || c, !a) : V == null && c && c.ref != null && Wt(c.ref, null, v, c, !0);
  }, se = (c, a, p, b) => {
    if (c == null)
      s(
        a.el = o(a.children),
        p,
        b
      );
    else {
      const m = a.el = c.el;
      a.children !== c.children && h(m, a.children);
    }
  }, U = (c, a, p, b) => {
    c == null ? s(
      a.el = u(a.children || ""),
      p,
      b
    ) : a.el = c.el;
  }, B = (c, a, p, b) => {
    [c.el, c.anchor] = A(
      c.children,
      a,
      p,
      b,
      c.el,
      c.anchor
    );
  }, Y = ({ el: c, anchor: a }, p, b) => {
    let m;
    for (; c && c !== a; )
      m = _(c), s(c, p, b), c = m;
    s(a, p, b);
  }, $ = ({ el: c, anchor: a }) => {
    let p;
    for (; c && c !== a; )
      p = _(c), i(c), c = p;
    i(a);
  }, Z = (c, a, p, b, m, v, T, C, S) => {
    a.type === "svg" ? T = "svg" : a.type === "math" && (T = "mathml"), c == null ? le(
      a,
      p,
      b,
      m,
      v,
      T,
      C,
      S
    ) : ut(
      c,
      a,
      m,
      v,
      T,
      C,
      S
    );
  }, le = (c, a, p, b, m, v, T, C) => {
    let S, y;
    const { props: V, shapeFlag: E, transition: I, dirs: N } = c;
    if (S = c.el = l(
      c.type,
      v,
      V && V.is,
      V
    ), E & 8 ? f(S, c.children) : E & 16 && Pe(
      c.children,
      S,
      null,
      b,
      m,
      Wn(c, v),
      T,
      C
    ), N && dt(c, null, b, "created"), me(S, c, c.scopeId, T, b), V) {
      for (const Q in V)
        Q !== "value" && !Lt(Q) && r(S, Q, null, V[Q], v, b);
      "value" in V && r(S, "value", null, V.value, v), (y = V.onVnodeBeforeMount) && $e(y, b, c);
    }
    N && dt(c, null, b, "beforeMount");
    const L = Ql(m, I);
    L && I.beforeEnter(S), s(S, a, p), ((y = V && V.onVnodeMounted) || L || N) && we(() => {
      y && $e(y, b, c), L && I.enter(S), N && dt(c, null, b, "mounted");
    }, m);
  }, me = (c, a, p, b, m) => {
    if (p && x(c, p), b)
      for (let v = 0; v < b.length; v++)
        x(c, b[v]);
    if (m) {
      let v = m.subTree;
      if (a === v || hr(v.type) && (v.ssContent === a || v.ssFallback === a)) {
        const T = m.vnode;
        me(
          c,
          T,
          T.scopeId,
          T.slotScopeIds,
          m.parent
        );
      }
    }
  }, Pe = (c, a, p, b, m, v, T, C, S = 0) => {
    for (let y = S; y < c.length; y++) {
      const V = c[y] = C ? it(c[y]) : Ue(c[y]);
      P(
        null,
        V,
        a,
        p,
        b,
        m,
        v,
        T,
        C
      );
    }
  }, ut = (c, a, p, b, m, v, T) => {
    const C = a.el = c.el;
    let { patchFlag: S, dynamicChildren: y, dirs: V } = a;
    S |= c.patchFlag & 16;
    const E = c.props || q, I = a.props || q;
    let N;
    if (p && ht(p, !1), (N = I.onVnodeBeforeUpdate) && $e(N, p, a, c), V && dt(a, c, p, "beforeUpdate"), p && ht(p, !0), (E.innerHTML && I.innerHTML == null || E.textContent && I.textContent == null) && f(C, ""), y ? He(
      c.dynamicChildren,
      y,
      C,
      p,
      b,
      Wn(a, m),
      v
    ) : T || R(
      c,
      a,
      C,
      null,
      p,
      b,
      Wn(a, m),
      v,
      !1
    ), S > 0) {
      if (S & 16)
        ct(C, E, I, p, m);
      else if (S & 2 && E.class !== I.class && r(C, "class", null, I.class, m), S & 4 && r(C, "style", E.style, I.style, m), S & 8) {
        const L = a.dynamicProps;
        for (let Q = 0; Q < L.length; Q++) {
          const G = L[Q], be = E[G], ye = I[G];
          (ye !== be || G === "value") && r(C, G, be, ye, m, p);
        }
      }
      S & 1 && c.children !== a.children && f(C, a.children);
    } else !T && y == null && ct(C, E, I, p, m);
    ((N = I.onVnodeUpdated) || V) && we(() => {
      N && $e(N, p, a, c), V && dt(a, c, p, "updated");
    }, b);
  }, He = (c, a, p, b, m, v, T) => {
    for (let C = 0; C < a.length; C++) {
      const S = c[C], y = a[C], V = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        S.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (S.type === te || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Nt(S, y) || // - In the case of a component, it could contain anything.
        S.shapeFlag & 198) ? d(S.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          p
        )
      );
      P(
        S,
        y,
        V,
        null,
        b,
        m,
        v,
        T,
        !0
      );
    }
  }, ct = (c, a, p, b, m) => {
    if (a !== p) {
      if (a !== q)
        for (const v in a)
          !Lt(v) && !(v in p) && r(
            c,
            v,
            a[v],
            null,
            m,
            b
          );
      for (const v in p) {
        if (Lt(v)) continue;
        const T = p[v], C = a[v];
        T !== C && v !== "value" && r(c, v, C, T, m, b);
      }
      "value" in p && r(c, "value", a.value, p.value, m);
    }
  }, Le = (c, a, p, b, m, v, T, C, S) => {
    const y = a.el = c ? c.el : o(""), V = a.anchor = c ? c.anchor : o("");
    let { patchFlag: E, dynamicChildren: I, slotScopeIds: N } = a;
    N && (C = C ? C.concat(N) : N), c == null ? (s(y, p, b), s(V, p, b), Pe(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      a.children || [],
      p,
      V,
      m,
      v,
      T,
      C,
      S
    )) : E > 0 && E & 64 && I && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (He(
      c.dynamicChildren,
      I,
      p,
      m,
      v,
      T,
      C
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (a.key != null || m && a === m.subTree) && or(
      c,
      a,
      !0
      /* shallow */
    )) : R(
      c,
      a,
      p,
      V,
      m,
      v,
      T,
      C,
      S
    );
  }, yt = (c, a, p, b, m, v, T, C, S) => {
    a.slotScopeIds = C, c == null ? a.shapeFlag & 512 ? m.ctx.activate(
      a,
      p,
      b,
      T,
      S
    ) : kt(
      a,
      p,
      b,
      m,
      v,
      T,
      S
    ) : F(c, a, S);
  }, kt = (c, a, p, b, m, v, T) => {
    const C = c.component = bo(
      c,
      b,
      m
    );
    if (Wi(c) && (C.ctx.renderer = $t), yo(C, !1, T), C.asyncDep) {
      if (m && m.registerDep(C, w, T), !c.el) {
        const S = C.subTree = ie(tt);
        U(null, S, a, p), c.placeholder = S.el;
      }
    } else
      w(
        C,
        c,
        a,
        p,
        m,
        v,
        T
      );
  }, F = (c, a, p) => {
    const b = a.component = c.component;
    if (co(c, a, p))
      if (b.asyncDep && !b.asyncResolved) {
        g(b, a, p);
        return;
      } else
        b.next = a, b.update();
    else
      a.el = c.el, b.vnode = a;
  }, w = (c, a, p, b, m, v, T) => {
    const C = () => {
      if (c.isMounted) {
        let { next: E, bu: I, u: N, parent: L, vnode: Q } = c;
        {
          const ke = ur(c);
          if (ke) {
            E && (E.el = Q.el, g(c, E, T)), ke.asyncDep.then(() => {
              c.isUnmounted || C();
            });
            return;
          }
        }
        let G = E, be;
        ht(c, !1), E ? (E.el = Q.el, g(c, E, T)) : E = Q, I && fn(I), (be = E.props && E.props.onVnodeBeforeUpdate) && $e(be, L, E, Q), ht(c, !0);
        const ye = Js(c), Ve = c.subTree;
        c.subTree = ye, P(
          Ve,
          ye,
          // parent may have changed if it's in a teleport
          d(Ve.el),
          // anchor may have changed if it's in a fragment
          ln(Ve),
          c,
          m,
          v
        ), E.el = ye.el, G === null && ao(c, ye.el), N && we(N, m), (be = E.props && E.props.onVnodeUpdated) && we(
          () => $e(be, L, E, Q),
          m
        );
      } else {
        let E;
        const { el: I, props: N } = a, { bm: L, m: Q, parent: G, root: be, type: ye } = c, Ve = Pt(a);
        ht(c, !1), L && fn(L), !Ve && (E = N && N.onVnodeBeforeMount) && $e(E, G, a), ht(c, !0);
        {
          be.ce && // @ts-expect-error _def is private
          be.ce._def.shadowRoot !== !1 && be.ce._injectChildStyle(ye);
          const ke = c.subTree = Js(c);
          P(
            null,
            ke,
            p,
            b,
            c,
            m,
            v
          ), a.el = ke.el;
        }
        if (Q && we(Q, m), !Ve && (E = N && N.onVnodeMounted)) {
          const ke = a;
          we(
            () => $e(E, G, ke),
            m
          );
        }
        (a.shapeFlag & 256 || G && Pt(G.vnode) && G.vnode.shapeFlag & 256) && c.a && we(c.a, m), c.isMounted = !0, a = p = b = null;
      }
    };
    c.scope.on();
    const S = c.effect = new Si(C);
    c.scope.off();
    const y = c.update = S.run.bind(S), V = c.job = S.runIfDirty.bind(S);
    V.i = c, V.id = c.uid, S.scheduler = () => Ts(V), ht(c, !0), y();
  }, g = (c, a, p) => {
    a.component = c;
    const b = c.vnode.props;
    c.vnode = a, c.next = null, ql(c, a.props, b, p), Yl(c, a.children, p), Qe(), Hs(c), et();
  }, R = (c, a, p, b, m, v, T, C, S = !1) => {
    const y = c && c.children, V = c ? c.shapeFlag : 0, E = a.children, { patchFlag: I, shapeFlag: N } = a;
    if (I > 0) {
      if (I & 128) {
        at(
          y,
          E,
          p,
          b,
          m,
          v,
          T,
          C,
          S
        );
        return;
      } else if (I & 256) {
        ve(
          y,
          E,
          p,
          b,
          m,
          v,
          T,
          C,
          S
        );
        return;
      }
    }
    N & 8 ? (V & 16 && Ft(y, m, v), E !== y && f(p, E)) : V & 16 ? N & 16 ? at(
      y,
      E,
      p,
      b,
      m,
      v,
      T,
      C,
      S
    ) : Ft(y, m, v, !0) : (V & 8 && f(p, ""), N & 16 && Pe(
      E,
      p,
      b,
      m,
      v,
      T,
      C,
      S
    ));
  }, ve = (c, a, p, b, m, v, T, C, S) => {
    c = c || Ct, a = a || Ct;
    const y = c.length, V = a.length, E = Math.min(y, V);
    let I;
    for (I = 0; I < E; I++) {
      const N = a[I] = S ? it(a[I]) : Ue(a[I]);
      P(
        c[I],
        N,
        p,
        null,
        m,
        v,
        T,
        C,
        S
      );
    }
    y > V ? Ft(
      c,
      m,
      v,
      !0,
      !1,
      E
    ) : Pe(
      a,
      p,
      b,
      m,
      v,
      T,
      C,
      S,
      E
    );
  }, at = (c, a, p, b, m, v, T, C, S) => {
    let y = 0;
    const V = a.length;
    let E = c.length - 1, I = V - 1;
    for (; y <= E && y <= I; ) {
      const N = c[y], L = a[y] = S ? it(a[y]) : Ue(a[y]);
      if (Nt(N, L))
        P(
          N,
          L,
          p,
          null,
          m,
          v,
          T,
          C,
          S
        );
      else
        break;
      y++;
    }
    for (; y <= E && y <= I; ) {
      const N = c[E], L = a[I] = S ? it(a[I]) : Ue(a[I]);
      if (Nt(N, L))
        P(
          N,
          L,
          p,
          null,
          m,
          v,
          T,
          C,
          S
        );
      else
        break;
      E--, I--;
    }
    if (y > E) {
      if (y <= I) {
        const N = I + 1, L = N < V ? a[N].el : b;
        for (; y <= I; )
          P(
            null,
            a[y] = S ? it(a[y]) : Ue(a[y]),
            p,
            L,
            m,
            v,
            T,
            C,
            S
          ), y++;
      }
    } else if (y > I)
      for (; y <= E; )
        Me(c[y], m, v, !0), y++;
    else {
      const N = y, L = y, Q = /* @__PURE__ */ new Map();
      for (y = L; y <= I; y++) {
        const Se = a[y] = S ? it(a[y]) : Ue(a[y]);
        Se.key != null && Q.set(Se.key, y);
      }
      let G, be = 0;
      const ye = I - L + 1;
      let Ve = !1, ke = 0;
      const Dt = new Array(ye);
      for (y = 0; y < ye; y++) Dt[y] = 0;
      for (y = N; y <= E; y++) {
        const Se = c[y];
        if (be >= ye) {
          Me(Se, m, v, !0);
          continue;
        }
        let Fe;
        if (Se.key != null)
          Fe = Q.get(Se.key);
        else
          for (G = L; G <= I; G++)
            if (Dt[G - L] === 0 && Nt(Se, a[G])) {
              Fe = G;
              break;
            }
        Fe === void 0 ? Me(Se, m, v, !0) : (Dt[Fe - L] = y + 1, Fe >= ke ? ke = Fe : Ve = !0, P(
          Se,
          a[Fe],
          p,
          null,
          m,
          v,
          T,
          C,
          S
        ), be++);
      }
      const ks = Ve ? eo(Dt) : Ct;
      for (G = ks.length - 1, y = ye - 1; y >= 0; y--) {
        const Se = L + y, Fe = a[Se], Fs = a[Se + 1], $s = Se + 1 < V ? (
          // #13559, fallback to el placeholder for unresolved async component
          Fs.el || Fs.placeholder
        ) : b;
        Dt[y] === 0 ? P(
          null,
          Fe,
          p,
          $s,
          m,
          v,
          T,
          C,
          S
        ) : Ve && (G < 0 || y !== ks[G] ? ft(Fe, p, $s, 2) : G--);
      }
    }
  }, ft = (c, a, p, b, m = null) => {
    const { el: v, type: T, transition: C, children: S, shapeFlag: y } = c;
    if (y & 6) {
      ft(c.component.subTree, a, p, b);
      return;
    }
    if (y & 128) {
      c.suspense.move(a, p, b);
      return;
    }
    if (y & 64) {
      T.move(c, a, p, $t);
      return;
    }
    if (T === te) {
      s(v, a, p);
      for (let E = 0; E < S.length; E++)
        ft(S[E], a, p, b);
      s(c.anchor, a, p);
      return;
    }
    if (T === zn) {
      Y(c, a, p);
      return;
    }
    if (b !== 2 && y & 1 && C)
      if (b === 0)
        C.beforeEnter(v), s(v, a, p), we(() => C.enter(v), m);
      else {
        const { leave: E, delayLeave: I, afterLeave: N } = C, L = () => {
          c.ctx.isUnmounted ? i(v) : s(v, a, p);
        }, Q = () => {
          v._isLeaving && v[yl](
            !0
            /* cancelled */
          ), E(v, () => {
            L(), N && N();
          });
        };
        I ? I(v, L, Q) : Q();
      }
    else
      s(v, a, p);
  }, Me = (c, a, p, b = !1, m = !1) => {
    const {
      type: v,
      props: T,
      ref: C,
      children: S,
      dynamicChildren: y,
      shapeFlag: V,
      patchFlag: E,
      dirs: I,
      cacheIndex: N
    } = c;
    if (E === -2 && (m = !1), C != null && (Qe(), Wt(C, null, p, c, !0), et()), N != null && (a.renderCache[N] = void 0), V & 256) {
      a.ctx.deactivate(c);
      return;
    }
    const L = V & 1 && I, Q = !Pt(c);
    let G;
    if (Q && (G = T && T.onVnodeBeforeUnmount) && $e(G, a, c), V & 6)
      Tr(c.component, p, b);
    else {
      if (V & 128) {
        c.suspense.unmount(p, b);
        return;
      }
      L && dt(c, null, a, "beforeUnmount"), V & 64 ? c.type.remove(
        c,
        a,
        p,
        $t,
        b
      ) : y && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !y.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (v !== te || E > 0 && E & 64) ? Ft(
        y,
        a,
        p,
        !1,
        !0
      ) : (v === te && E & 384 || !m && V & 16) && Ft(S, a, p), b && Ms(c);
    }
    (Q && (G = T && T.onVnodeUnmounted) || L) && we(() => {
      G && $e(G, a, c), L && dt(c, null, a, "unmounted");
    }, p);
  }, Ms = (c) => {
    const { type: a, el: p, anchor: b, transition: m } = c;
    if (a === te) {
      Cr(p, b);
      return;
    }
    if (a === zn) {
      $(c);
      return;
    }
    const v = () => {
      i(p), m && !m.persisted && m.afterLeave && m.afterLeave();
    };
    if (c.shapeFlag & 1 && m && !m.persisted) {
      const { leave: T, delayLeave: C } = m, S = () => T(p, v);
      C ? C(c.el, v, S) : S();
    } else
      v();
  }, Cr = (c, a) => {
    let p;
    for (; c !== a; )
      p = _(c), i(c), c = p;
    i(a);
  }, Tr = (c, a, p) => {
    const { bum: b, scope: m, job: v, subTree: T, um: C, m: S, a: y } = c;
    zs(S), zs(y), b && fn(b), m.stop(), v && (v.flags |= 8, Me(T, c, a, p)), C && we(C, a), we(() => {
      c.isUnmounted = !0;
    }, a);
  }, Ft = (c, a, p, b = !1, m = !1, v = 0) => {
    for (let T = v; T < c.length; T++)
      Me(c[T], a, p, b, m);
  }, ln = (c) => {
    if (c.shapeFlag & 6)
      return ln(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const a = _(c.anchor || c.el), p = a && a[vl];
    return p ? _(p) : a;
  };
  let Un = !1;
  const Vs = (c, a, p) => {
    c == null ? a._vnode && Me(a._vnode, null, null, !0) : P(
      a._vnode || null,
      c,
      a,
      null,
      null,
      null,
      p
    ), a._vnode = c, Un || (Un = !0, Hs(), ji(), Un = !1);
  }, $t = {
    p: P,
    um: Me,
    m: ft,
    r: Ms,
    mt: kt,
    mc: Pe,
    pc: R,
    pbc: He,
    n: ln,
    o: e
  };
  return {
    render: Vs,
    hydrate: void 0,
    createApp: Kl(Vs)
  };
}
function Wn({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ht({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ql(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function or(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (M(s) && M(i))
    for (let r = 0; r < s.length; r++) {
      const l = s[r];
      let o = i[r];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = i[r] = it(i[r]), o.el = l.el), !n && o.patchFlag !== -2 && or(l, o)), o.type === $n && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = l.el), o.type === tt && !o.el && (o.el = l.el);
    }
}
function eo(e) {
  const t = e.slice(), n = [0];
  let s, i, r, l, o;
  const u = e.length;
  for (s = 0; s < u; s++) {
    const h = e[s];
    if (h !== 0) {
      if (i = n[n.length - 1], e[i] < h) {
        t[s] = i, n.push(s);
        continue;
      }
      for (r = 0, l = n.length - 1; r < l; )
        o = r + l >> 1, e[n[o]] < h ? r = o + 1 : l = o;
      h < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, l = n[r - 1]; r-- > 0; )
    n[r] = l, l = t[l];
  return n;
}
function ur(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : ur(t);
}
function zs(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const to = Symbol.for("v-scx"), no = () => dn(to);
function so(e, t) {
  return Rs(
    e,
    null,
    { flush: "sync" }
  );
}
function qn(e, t, n) {
  return Rs(e, t, n);
}
function Rs(e, t, n = q) {
  const { immediate: s, deep: i, flush: r, once: l } = n, o = ue({}, n), u = t && s || !t && r !== "post";
  let h;
  if (en) {
    if (r === "sync") {
      const x = no();
      h = x.__watcherHandles || (x.__watcherHandles = []);
    } else if (!u) {
      const x = () => {
      };
      return x.stop = Ne, x.resume = Ne, x.pause = Ne, x;
    }
  }
  const f = ge;
  o.call = (x, A, P) => je(x, f, A, P);
  let d = !1;
  r === "post" ? o.scheduler = (x) => {
    we(x, f && f.suspense);
  } : r !== "sync" && (d = !0, o.scheduler = (x, A) => {
    A ? x() : Ts(x);
  }), o.augmentJob = (x) => {
    t && (x.flags |= 4), d && (x.flags |= 2, f && (x.id = f.uid, x.i = f));
  };
  const _ = hl(e, t, o);
  return en && (h ? h.push(_) : u && _()), _;
}
function io(e, t, n) {
  const s = this.proxy, i = re(e) ? e.includes(".") ? cr(s, e) : () => s[e] : e.bind(s, s);
  let r;
  j(t) ? r = t : (r = t.handler, n = t);
  const l = rn(this), o = Rs(i, r.bind(s), n);
  return l(), o;
}
function cr(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
function ar(e, t, n = q) {
  const s = Is(), i = Ze(t), r = ot(t), l = fr(e, i), o = cl((u, h) => {
    let f, d = q, _;
    return so(() => {
      const x = e[i];
      xe(f, x) && (f = x, h());
    }), {
      get() {
        return u(), n.get ? n.get(f) : f;
      },
      set(x) {
        const A = n.set ? n.set(x) : x;
        if (!xe(A, f) && !(d !== q && xe(x, d)))
          return;
        const P = s.vnode.props;
        P && // check if parent has passed v-model
        (t in P || i in P || r in P) && (`onUpdate:${t}` in P || `onUpdate:${i}` in P || `onUpdate:${r}` in P) || (f = x, h()), s.emit(`update:${t}`, A), xe(x, A) && xe(x, d) && !xe(A, _) && h(), d = x, _ = A;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let u = 0;
    return {
      next() {
        return u < 2 ? { value: u++ ? l || q : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const fr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ze(t)}Modifiers`] || e[`${ot(t)}Modifiers`];
function ro(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || q;
  let i = n;
  const r = t.startsWith("update:"), l = r && fr(s, t.slice(7));
  l && (l.trim && (i = n.map((f) => re(f) ? f.trim() : f)), l.number && (i = n.map(gn)));
  let o, u = s[o = Nn(t)] || // also try camelCase event handler (#2249)
  s[o = Nn(Ze(t))];
  !u && r && (u = s[o = Nn(ot(t))]), u && je(
    u,
    e,
    6,
    i
  );
  const h = s[o + "Once"];
  if (h) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, je(
      h,
      e,
      6,
      i
    );
  }
}
const lo = /* @__PURE__ */ new WeakMap();
function dr(e, t, n = !1) {
  const s = n ? lo : t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let l = {}, o = !1;
  if (!j(e)) {
    const u = (h) => {
      const f = dr(h, t, !0);
      f && (o = !0, ue(l, f));
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !r && !o ? (X(e) && s.set(e, null), null) : (M(r) ? r.forEach((u) => l[u] = null) : ue(l, r), X(e) && s.set(e, l), l);
}
function Fn(e, t) {
  return !e || !Pn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), J(e, t[0].toLowerCase() + t.slice(1)) || J(e, ot(t)) || J(e, t));
}
function Js(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [r],
    slots: l,
    attrs: o,
    emit: u,
    render: h,
    renderCache: f,
    props: d,
    data: _,
    setupState: x,
    ctx: A,
    inheritAttrs: P
  } = e, se = yn(e);
  let U, B;
  try {
    if (n.shapeFlag & 4) {
      const $ = i || s, Z = $;
      U = Ue(
        h.call(
          Z,
          $,
          f,
          d,
          x,
          _,
          A
        )
      ), B = o;
    } else {
      const $ = t;
      U = Ue(
        $.length > 1 ? $(
          d,
          { attrs: o, slots: l, emit: u }
        ) : $(
          d,
          null
        )
      ), B = t.props ? o : oo(o);
    }
  } catch ($) {
    zt.length = 0, Vn($, e, 1), U = ie(tt);
  }
  let Y = U;
  if (B && P !== !1) {
    const $ = Object.keys(B), { shapeFlag: Z } = Y;
    $.length && Z & 7 && (r && $.some(ds) && (B = uo(
      B,
      r
    )), Y = It(Y, B, !1, !0));
  }
  return n.dirs && (Y = It(Y, null, !1, !0), Y.dirs = Y.dirs ? Y.dirs.concat(n.dirs) : n.dirs), n.transition && Es(Y, n.transition), U = Y, yn(se), U;
}
const oo = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Pn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, uo = (e, t) => {
  const n = {};
  for (const s in e)
    (!ds(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function co(e, t, n) {
  const { props: s, children: i, component: r } = e, { props: l, children: o, patchFlag: u } = t, h = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return s ? Gs(s, l, h) : !!l;
    if (u & 8) {
      const f = t.dynamicProps;
      for (let d = 0; d < f.length; d++) {
        const _ = f[d];
        if (l[_] !== s[_] && !Fn(h, _))
          return !0;
      }
    }
  } else
    return (i || o) && (!o || !o.$stable) ? !0 : s === l ? !1 : s ? l ? Gs(s, l, h) : !0 : !!l;
  return !1;
}
function Gs(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const r = s[i];
    if (t[r] !== e[r] && !Fn(n, r))
      return !0;
  }
  return !1;
}
function ao({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const hr = (e) => e.__isSuspense;
function fo(e, t) {
  t && t.pendingBranch ? M(e) ? t.effects.push(...e) : t.effects.push(e) : ml(e);
}
const te = Symbol.for("v-fgt"), $n = Symbol.for("v-txt"), tt = Symbol.for("v-cmt"), zn = Symbol.for("v-stc"), zt = [];
let Ce = null;
function O(e = !1) {
  zt.push(Ce = e ? null : []);
}
function ho() {
  zt.pop(), Ce = zt[zt.length - 1] || null;
}
let Zt = 1;
function wn(e, t = !1) {
  Zt += e, e < 0 && Ce && t && (Ce.hasOnce = !0);
}
function pr(e) {
  return e.dynamicChildren = Zt > 0 ? Ce || Ct : null, ho(), Zt > 0 && Ce && Ce.push(e), e;
}
function k(e, t, n, s, i, r) {
  return pr(
    W(
      e,
      t,
      n,
      s,
      i,
      r,
      !0
    )
  );
}
function Cn(e, t, n, s, i) {
  return pr(
    ie(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function Qt(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Nt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const gr = ({ key: e }) => e ?? null, hn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? re(e) || fe(e) || j(e) ? { i: ae, r: e, k: t, f: !!n } : e : null);
function W(e, t = null, n = null, s = 0, i = null, r = e === te ? 0 : 1, l = !1, o = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && gr(t),
    ref: t && hn(t),
    scopeId: Li,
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
    shapeFlag: r,
    patchFlag: s,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: ae
  };
  return o ? (Os(u, n), r & 128 && e.normalize(u)) : n && (u.shapeFlag |= re(n) ? 8 : 16), Zt > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  Ce && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && Ce.push(u), u;
}
const ie = po;
function po(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === kl) && (e = tt), Qt(e)) {
    const o = It(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Os(o, n), Zt > 0 && !r && Ce && (o.shapeFlag & 6 ? Ce[Ce.indexOf(e)] = o : Ce.push(o)), o.patchFlag = -2, o;
  }
  if (wo(e) && (e = e.__vccOpts), t) {
    t = go(t);
    let { class: o, style: u } = t;
    o && !re(o) && (t.class = ms(o)), X(u) && (Cs(u) && !M(u) && (u = ue({}, u)), t.style = gs(u));
  }
  const l = re(e) ? 1 : hr(e) ? 128 : bl(e) ? 64 : X(e) ? 4 : j(e) ? 2 : 0;
  return W(
    e,
    t,
    n,
    s,
    i,
    l,
    r,
    !0
  );
}
function go(e) {
  return e ? Cs(e) || tr(e) ? ue({}, e) : e : null;
}
function It(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: l, children: o, transition: u } = e, h = t ? Ot(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: h,
    key: h && gr(h),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? M(r) ? r.concat(hn(t)) : [r, hn(t)] : hn(t)
    ) : r,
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
    patchFlag: t && e.type !== te ? l === -1 ? 16 : l | 16 : l,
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
    ssContent: e.ssContent && It(e.ssContent),
    ssFallback: e.ssFallback && It(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return u && s && Es(
    f,
    u.clone(f)
  ), f;
}
function qe(e = " ", t = 0) {
  return ie($n, null, e, t);
}
function he(e = "", t = !1) {
  return t ? (O(), Cn(tt, null, e)) : ie(tt, null, e);
}
function Ue(e) {
  return e == null || typeof e == "boolean" ? ie(tt) : M(e) ? ie(
    te,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Qt(e) ? it(e) : ie($n, null, String(e));
}
function it(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : It(e);
}
function Os(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (M(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Os(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !tr(t) ? t._ctx = ae : i === 3 && ae && (ae.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else j(t) ? (t = { default: t, _ctx: ae }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [qe(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Ot(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = ms([t.class, s.class]));
      else if (i === "style")
        t.style = gs([t.style, s.style]);
      else if (Pn(i)) {
        const r = t[i], l = s[i];
        l && r !== l && !(M(r) && r.includes(l)) && (t[i] = r ? [].concat(r, l) : l);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function $e(e, t, n, s = null) {
  je(e, t, 7, [
    n,
    s
  ]);
}
const mo = Zi();
let vo = 0;
function bo(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || mo, r = {
    uid: vo++,
    vnode: e,
    type: s,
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
    scope: new Dr(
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
    propsOptions: sr(s, i),
    emitsOptions: dr(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: q,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: q,
    data: q,
    props: q,
    attrs: q,
    slots: q,
    refs: q,
    setupState: q,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = ro.bind(null, r), e.ce && e.ce(r), r;
}
let ge = null;
const Is = () => ge || ae;
let Tn, os;
{
  const e = On(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((l) => l(r)) : i[0](r);
    };
  };
  Tn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => ge = n
  ), os = t(
    "__VUE_SSR_SETTERS__",
    (n) => en = n
  );
}
const rn = (e) => {
  const t = ge;
  return Tn(e), e.scope.on(), () => {
    e.scope.off(), Tn(t);
  };
}, Ys = () => {
  ge && ge.scope.off(), Tn(null);
};
function mr(e) {
  return e.vnode.shapeFlag & 4;
}
let en = !1;
function yo(e, t = !1, n = !1) {
  t && os(t);
  const { props: s, children: i } = e.vnode, r = mr(e);
  Wl(e, s, r, t), Gl(e, i, n || t);
  const l = r ? _o(e, t) : void 0;
  return t && os(!1), l;
}
function _o(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, $l);
  const { setup: s } = n;
  if (s) {
    Qe();
    const i = e.setupContext = s.length > 1 ? So(e) : null, r = rn(e), l = sn(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), o = pi(l);
    if (et(), r(), (o || e.sp) && !Pt(e) && Bi(e), o) {
      if (l.then(Ys, Ys), t)
        return l.then((u) => {
          Xs(e, u);
        }).catch((u) => {
          Vn(u, e, 0);
        });
      e.asyncDep = l;
    } else
      Xs(e, l);
  } else
    vr(e);
}
function Xs(e, t, n) {
  j(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : X(t) && (e.setupState = $i(t)), vr(e);
}
function vr(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ne);
  {
    const i = rn(e);
    Qe();
    try {
      Dl(e);
    } finally {
      et(), i();
    }
  }
}
const xo = {
  get(e, t) {
    return ce(e, "get", ""), e[t];
  }
};
function So(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, xo),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Dn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy($i(il(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in qt)
        return qt[n](e);
    },
    has(t, n) {
      return n in t || n in qt;
    }
  })) : e.proxy;
}
function wo(e) {
  return j(e) && "__vccOpts" in e;
}
const Ht = (e, t) => fl(e, t, en);
function D(e, t, n) {
  try {
    wn(-1);
    const s = arguments.length;
    return s === 2 ? X(t) && !M(t) ? Qt(t) ? ie(e, null, [t]) : ie(e, t) : ie(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && Qt(n) && (n = [n]), ie(e, t, n));
  } finally {
    wn(1);
  }
}
const Co = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let us;
const Zs = typeof window < "u" && window.trustedTypes;
if (Zs)
  try {
    us = /* @__PURE__ */ Zs.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const br = us ? (e) => us.createHTML(e) : (e) => e, To = "http://www.w3.org/2000/svg", Eo = "http://www.w3.org/1998/Math/MathML", ze = typeof document < "u" ? document : null, Qs = ze && /* @__PURE__ */ ze.createElement("template"), Ao = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? ze.createElementNS(To, e) : t === "mathml" ? ze.createElementNS(Eo, e) : n ? ze.createElement(e, { is: n }) : ze.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => ze.createTextNode(e),
  createComment: (e) => ze.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => ze.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, i, r) {
    const l = n ? n.previousSibling : t.lastChild;
    if (i && (i === r || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === r || !(i = i.nextSibling)); )
        ;
    else {
      Qs.innerHTML = br(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Qs.content;
      if (s === "svg" || s === "mathml") {
        const u = o.firstChild;
        for (; u.firstChild; )
          o.appendChild(u.firstChild);
        o.removeChild(u);
      }
      t.insertBefore(o, n);
    }
    return [
      // first
      l ? l.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Po = Symbol("_vtc");
function Ro(e, t, n) {
  const s = e[Po];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ei = Symbol("_vod"), Oo = Symbol("_vsh"), Io = Symbol(""), Mo = /(?:^|;)\s*display\s*:/;
function Vo(e, t, n) {
  const s = e.style, i = re(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (re(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          n[o] == null && pn(s, o, "");
        }
      else
        for (const l in t)
          n[l] == null && pn(s, l, "");
    for (const l in n)
      l === "display" && (r = !0), pn(s, l, n[l]);
  } else if (i) {
    if (t !== n) {
      const l = s[Io];
      l && (n += ";" + l), s.cssText = n, r = Mo.test(n);
    }
  } else t && e.removeAttribute("style");
  ei in e && (e[ei] = r ? s.display : "", e[Oo] && (s.display = "none"));
}
const ti = /\s*!important$/;
function pn(e, t, n) {
  if (M(n))
    n.forEach((s) => pn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = ko(e, t);
    ti.test(n) ? e.setProperty(
      ot(s),
      n.replace(ti, ""),
      "important"
    ) : e[s] = n;
  }
}
const ni = ["Webkit", "Moz", "ms"], Jn = {};
function ko(e, t) {
  const n = Jn[t];
  if (n)
    return n;
  let s = Ze(t);
  if (s !== "filter" && s in e)
    return Jn[t] = s;
  s = vi(s);
  for (let i = 0; i < ni.length; i++) {
    const r = ni[i] + s;
    if (r in e)
      return Jn[t] = r;
  }
  return t;
}
const si = "http://www.w3.org/1999/xlink";
function ii(e, t, n, s, i, r = Fr(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(si, t.slice(6, t.length)) : e.setAttributeNS(si, t, n) : n == null || r && !yi(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Ie(n) ? String(n) : n
  );
}
function ri(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? br(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const o = r === "OPTION" ? e.getAttribute("value") || "" : e.value, u = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (o !== u || !("_value" in e)) && (e.value = u), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let l = !1;
  if (n === "" || n == null) {
    const o = typeof e[t];
    o === "boolean" ? n = yi(n) : n == null && o === "string" ? (n = "", l = !0) : o === "number" && (n = 0, l = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  l && e.removeAttribute(i || t);
}
function Xe(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Fo(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const li = Symbol("_vei");
function $o(e, t, n, s, i = null) {
  const r = e[li] || (e[li] = {}), l = r[t];
  if (s && l)
    l.value = s;
  else {
    const [o, u] = Do(t);
    if (s) {
      const h = r[t] = jo(
        s,
        i
      );
      Xe(e, o, h, u);
    } else l && (Fo(e, o, l, u), r[t] = void 0);
  }
}
const oi = /(?:Once|Passive|Capture)$/;
function Do(e) {
  let t;
  if (oi.test(e)) {
    t = {};
    let s;
    for (; s = e.match(oi); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : ot(e.slice(2)), t];
}
let Gn = 0;
const Uo = /* @__PURE__ */ Promise.resolve(), No = () => Gn || (Uo.then(() => Gn = 0), Gn = Date.now());
function jo(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    je(
      Ho(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = No(), n;
}
function Ho(e, t) {
  if (M(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (i) => !i._stopped && s && s(i)
    );
  } else
    return t;
}
const ui = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Lo = (e, t, n, s, i, r) => {
  const l = i === "svg";
  t === "class" ? Ro(e, s, l) : t === "style" ? Vo(e, n, s) : Pn(t) ? ds(t) || $o(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ko(e, t, s, l)) ? (ri(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ii(e, t, s, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !re(s)) ? ri(e, Ze(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), ii(e, t, s, l));
};
function Ko(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ui(t) && j(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return ui(t) && re(n) ? !1 : t in e;
}
const lt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return M(t) ? (n) => fn(t, n) : t;
};
function Bo(e) {
  e.target.composing = !0;
}
function ci(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ae = Symbol("_assign"), tn = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e[Ae] = lt(i);
    const r = s || i.props && i.props.type === "number";
    Xe(e, t ? "change" : "input", (l) => {
      if (l.target.composing) return;
      let o = e.value;
      n && (o = o.trim()), r && (o = gn(o)), e[Ae](o);
    }), n && Xe(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Xe(e, "compositionstart", Bo), Xe(e, "compositionend", ci), Xe(e, "change", ci));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: r } }, l) {
    if (e[Ae] = lt(l), e.composing) return;
    const o = (r || e.type === "number") && !/^0\d/.test(e.value) ? gn(e.value) : e.value, u = t ?? "";
    o !== u && (document.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === u) || (e.value = u));
  }
}, yr = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Ae] = lt(n), Xe(e, "change", () => {
      const s = e._modelValue, i = Mt(e), r = e.checked, l = e[Ae];
      if (M(s)) {
        const o = vs(s, i), u = o !== -1;
        if (r && !u)
          l(s.concat(i));
        else if (!r && u) {
          const h = [...s];
          h.splice(o, 1), l(h);
        }
      } else if (Vt(s)) {
        const o = new Set(s);
        r ? o.add(i) : o.delete(i), l(o);
      } else
        l(xr(e, r));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ai,
  beforeUpdate(e, t, n) {
    e[Ae] = lt(n), ai(e, t, n);
  }
};
function ai(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let i;
  if (M(t))
    i = vs(t, s.props.value) > -1;
  else if (Vt(t))
    i = t.has(s.props.value);
  else {
    if (t === n) return;
    i = bt(t, xr(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const _r = {
  created(e, { value: t }, n) {
    e.checked = bt(t, n.props.value), e[Ae] = lt(n), Xe(e, "change", () => {
      e[Ae](Mt(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, s) {
    e[Ae] = lt(s), t !== n && (e.checked = bt(t, s.props.value));
  }
}, mt = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, s) {
    const i = Vt(t);
    Xe(e, "change", () => {
      const r = Array.prototype.filter.call(e.options, (l) => l.selected).map(
        (l) => n ? gn(Mt(l)) : Mt(l)
      );
      e[Ae](
        e.multiple ? i ? new Set(r) : r : r[0]
      ), e._assigning = !0, Ui(() => {
        e._assigning = !1;
      });
    }), e[Ae] = lt(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    fi(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Ae] = lt(n);
  },
  updated(e, { value: t }) {
    e._assigning || fi(e, t);
  }
};
function fi(e, t) {
  const n = e.multiple, s = M(t);
  if (!(n && !s && !Vt(t))) {
    for (let i = 0, r = e.options.length; i < r; i++) {
      const l = e.options[i], o = Mt(l);
      if (n)
        if (s) {
          const u = typeof o;
          u === "string" || u === "number" ? l.selected = t.some((h) => String(h) === String(o)) : l.selected = vs(t, o) > -1;
        } else
          l.selected = t.has(o);
      else if (bt(Mt(l), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Mt(e) {
  return "_value" in e ? e._value : e.value;
}
function xr(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Wo = {
  created(e, t, n) {
    an(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    an(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, s) {
    an(e, t, n, s, "beforeUpdate");
  },
  updated(e, t, n, s) {
    an(e, t, n, s, "updated");
  }
};
function qo(e, t) {
  switch (e) {
    case "SELECT":
      return mt;
    case "TEXTAREA":
      return tn;
    default:
      switch (t) {
        case "checkbox":
          return yr;
        case "radio":
          return _r;
        default:
          return tn;
      }
  }
}
function an(e, t, n, s, i) {
  const l = qo(
    e.tagName,
    n.props && n.props.type
  )[i];
  l && l(e, t, n, s);
}
const zo = ["ctrl", "shift", "alt", "meta"], Jo = {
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
  exact: (e, t) => zo.some((n) => e[`${n}Key`] && !t.includes(n))
}, Yn = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((i, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const o = Jo[t[l]];
      if (o && o(i, t)) return;
    }
    return e(i, ...r);
  }));
}, Go = /* @__PURE__ */ ue({ patchProp: Lo }, Ao);
let di;
function Yo() {
  return di || (di = Xl(Go));
}
const Xo = ((...e) => {
  const t = Yo().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = Qo(s);
    if (!i) return;
    const r = t._component;
    !j(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const l = n(i, !1, Zo(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), l;
  }, t;
});
function Zo(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Qo(e) {
  return re(e) ? document.querySelector(e) : e;
}
const eu = { class: "ck-field" }, tu = ["for"], nu = ["id", "aria-describedby", "aria-invalid"], su = ["value"], iu = ["id", "aria-describedby", "aria-invalid"], ru = ["id", "aria-describedby", "aria-invalid"], lu = ["id"], ou = { key: 0 }, xt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ Gi({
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
    const t = ar(e, "modelValue"), n = xl();
    return (s, i) => (O(), k("div", eu, [
      W("label", { for: We(n) }, H(e.label), 9, tu),
      e.options ? Te((O(), k("select", Ot({ key: 0 }, s.$attrs, {
        id: We(n),
        "onUpdate:modelValue": i[0] || (i[0] = (r) => t.value = r),
        "aria-describedby": We(n) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (O(!0), k(te, null, Re(e.options, (r) => (O(), k("option", {
          key: r,
          value: r
        }, H(r), 9, su))), 128))
      ], 16, nu)), [
        [mt, t.value]
      ]) : e.multiline ? Te((O(), k("textarea", Ot({ key: 1 }, s.$attrs, {
        id: We(n),
        "onUpdate:modelValue": i[1] || (i[1] = (r) => t.value = r),
        "aria-describedby": We(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, iu)), [
        [tn, t.value]
      ]) : Te((O(), k("input", Ot({ key: 2 }, s.$attrs, {
        id: We(n),
        "onUpdate:modelValue": i[2] || (i[2] = (r) => t.value = r),
        "aria-describedby": We(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, ru)), [
        [Wo, t.value]
      ]),
      W("small", {
        id: We(n) + "-hint",
        "aria-live": "polite"
      }, [
        qe(H(e.error || e.help), 1),
        e.counter && !e.error && s.$attrs.maxlength ? (O(), k("span", ou, H(String(t.value ?? "").length) + " از " + H(s.$attrs.maxlength) + " نویسه", 1)) : he("", !0)
      ], 8, lu)
    ]));
  }
}), uu = { class: "ck-choice" }, cu = ["value"], au = ["indeterminate", "role"], fu = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ Gi({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ar(e, "modelValue");
    return (n, s) => (O(), k("label", uu, [
      e.kind === "radio" ? Te((O(), k("input", Ot({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": s[0] || (s[0] = (i) => t.value = i),
        value: e.option
      }, n.$attrs), null, 16, cu)), [
        [_r, t.value]
      ]) : Te((O(), k("input", Ot({
        key: 1,
        type: "checkbox",
        indeterminate: e.mixed,
        "onUpdate:modelValue": s[1] || (s[1] = (i) => t.value = i),
        role: e.kind === "switch" ? "switch" : void 0
      }, n.$attrs), null, 16, au)), [
        [yr, t.value]
      ]),
      Fl(n.$slots, "default")
    ]));
  }
}), du = ["disabled", "aria-pressed", "onClick"], hu = {
  key: 0,
  role: "alert"
}, pu = {
  key: 1,
  role: "status"
}, gu = ["inert"], mu = ["aria-pressed", "onClick"], vu = { key: 0 }, bu = { value: 0 }, yu = ["disabled", "value"], _u = {
  key: 1,
  class: "pair"
}, xu = {
  key: 0,
  class: "tax-asset"
}, Su = {
  key: 1,
  class: "tax-asset"
}, wu = ["value"], Cu = { key: 0 }, Tu = { key: 1 }, Eu = ["aria-pressed", "onClick"], Au = { key: 0 }, Pu = ["value"], Ru = { key: 0 }, Ou = { key: 1 }, Iu = ["value"], Mu = ["onUpdate:modelValue"], Vu = ["value"], ku = ["onUpdate:modelValue", "inputmode"], Fu = /* @__PURE__ */ _l({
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
    ], s = ne("category"), i = ne([]), r = ne([]), l = ne(), o = ne(""), u = ne(!1), h = ne(""), f = ne(""), d = ne(!1), _ = ne([]), x = ne(), A = ne(), P = ne(""), se = ne(0), U = Ht(() => {
      const F = [];
      function w(g, R) {
        for (const ve of g) {
          const at = R + ve.name;
          F.push({ id: ve.id, name: at }), w(ve.children || [], at + " / ");
        }
      }
      return w(r.value, ""), F;
    }), B = Ht(() => i.value.filter((F) => F.kind === "brand")), Y = Ht(() => i.value.filter((F) => F.kind === "attribute")), $ = Ht(
      () => s.value === "category" ? U.value : s.value === "brand" ? B.value : Y.value
    );
    async function Z(F, w = "GET", g) {
      const R = await fetch("/api/v1/catalog/" + F, {
        method: w,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(g),
        cache: "no-store"
      });
      if (!R.ok) throw R.status;
      if (R.status !== 204) return R.json();
    }
    async function le(F) {
      if (!u.value) {
        u.value = !0, h.value = "", f.value = "";
        try {
          await F();
        } catch (w) {
          f.value = w === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : w === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : w === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          u.value = !1;
        }
      }
    }
    async function me() {
      const F = await Z("taxonomy");
      i.value = F.terms, r.value = F.tree, d.value = !0;
    }
    function Pe(F = 0) {
      var g;
      const w = i.value.find((R) => R.id === F);
      l.value = w ? { ...w, parent: w.parent || 0 } : {
        id: 0,
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: s.value,
        ...s.value === "attribute" ? { type: "text" } : { parent: 0 }
      }, o.value = ((g = w == null ? void 0 : w.options) == null ? void 0 : g.join(`
`)) || "";
    }
    function ut(F) {
      le(async () => {
        s.value = F, l.value = void 0, x.value = void 0, A.value = void 0, await me(), F === "group" && await Le(0);
      });
    }
    function He() {
      le(async () => {
        const F = { ...l.value };
        F.kind === "attribute" && (F.options = F.type === "choice" ? o.value.split(/\r?\n/).map((w) => w.trim()).filter(Boolean) : []), await Z(F.id ? "terms/" + F.id : "terms", F.id ? "PUT" : "POST", F), l.value = void 0, await me(), h.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    function ct() {
      const F = l.value;
      confirm(e.t("حذف شود؟ ", "Delete? ") + F.name) && le(async () => {
        await Z("terms/" + F.id, "DELETE", { revision: F.revision }), l.value = void 0, await me(), h.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function Le(F) {
      const w = await Z(
        "groups?after=" + F + "&q=" + encodeURIComponent(P.value)
      );
      _.value = w, se.value = F, x.value = void 0, A.value = void 0;
    }
    function yt(F) {
      le(async () => {
        const w = await Z("groups/" + F.id);
        x.value = F, A.value = w;
      });
    }
    function kt() {
      le(async () => {
        const F = A.value, w = Object.fromEntries(
          Object.entries(F.values).filter(([, g]) => g == null ? void 0 : g.trim())
        );
        await Z("groups/" + x.value.id, "PUT", {
          ...F,
          values: w,
          primary: F.categories.length === 1 ? F.categories[0] : F.categories.length ? F.primary : 0
        }), F.revision++, h.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (F, w) => (O(), k("details", {
      class: "tax",
      onToggle: w[16] || (w[16] = (g) => {
        g.target.open && !d.value && ut("category");
      })
    }, [
      W("summary", null, H(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      W("nav", null, [
        (O(), k(te, null, Re(t, ([g, R]) => W("button", {
          key: g,
          type: "button",
          disabled: u.value,
          "aria-pressed": s.value === g,
          onClick: (ve) => ut(g)
        }, H(R), 9, du)), 64))
      ]),
      f.value ? (O(), k("p", hu, H(f.value), 1)) : he("", !0),
      h.value ? (O(), k("p", pu, H(h.value), 1)) : he("", !0),
      d.value ? (O(), k("div", {
        key: 2,
        class: "tax-grid",
        inert: u.value
      }, [
        s.value !== "group" ? (O(), k(te, { key: 0 }, [
          W("div", null, [
            W("button", {
              type: "button",
              onClick: w[0] || (w[0] = (g) => Pe())
            }, H(e.t("افزودن", "Add")), 1),
            W("ul", null, [
              (O(!0), k(te, null, Re($.value, (g) => {
                var R;
                return O(), k("li", {
                  key: g.id
                }, [
                  W("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": g.id === ((R = l.value) == null ? void 0 : R.id),
                    onClick: (ve) => Pe(g.id)
                  }, H(g.name), 9, mu)
                ]);
              }), 128))
            ])
          ]),
          l.value ? (O(), k("form", {
            key: l.value.id,
            onSubmit: Yn(He, ["prevent"])
          }, [
            ie(xt, {
              modelValue: l.value.name,
              "onUpdate:modelValue": w[1] || (w[1] = (g) => l.value.name = g),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            ie(xt, {
              modelValue: l.value.slug,
              "onUpdate:modelValue": w[2] || (w[2] = (g) => l.value.slug = g),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            ie(xt, {
              modelValue: l.value.position,
              "onUpdate:modelValue": w[3] || (w[3] = (g) => l.value.position = g),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            s.value === "category" ? (O(), k("label", vu, [
              qe(H(e.t("والد", "Parent")), 1),
              Te(W("select", {
                "onUpdate:modelValue": w[4] || (w[4] = (g) => l.value.parent = g)
              }, [
                W("option", bu, H(e.t("ریشه", "Root")), 1),
                (O(!0), k(te, null, Re(U.value, (g) => (O(), k("option", {
                  key: g.id,
                  disabled: g.id === l.value.id,
                  value: g.id
                }, H(g.name), 9, yu))), 128))
              ], 512), [
                [mt, l.value.parent]
              ])
            ])) : he("", !0),
            s.value !== "attribute" ? (O(), k("div", _u, [
              ie(xt, {
                modelValue: l.value.image,
                "onUpdate:modelValue": w[5] || (w[5] = (g) => l.value.image = g),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              ie(xt, {
                modelValue: l.value.icon,
                "onUpdate:modelValue": w[6] || (w[6] = (g) => l.value.icon = g),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              l.value.image ? (O(), k("small", xu, "media/taxonomy/" + H(l.value.image) + ".webp", 1)) : he("", !0),
              l.value.icon ? (O(), k("small", Su, "media/icons/" + H(l.value.icon) + ".webp", 1)) : he("", !0)
            ])) : (O(), k(te, { key: 2 }, [
              W("label", null, [
                qe(H(e.t("نوع مقدار", "Value type")), 1),
                Te(W("select", {
                  "onUpdate:modelValue": w[7] || (w[7] = (g) => l.value.type = g)
                }, [
                  (O(), k(te, null, Re(n, ([g, R]) => W("option", {
                    key: g,
                    value: g
                  }, H(R), 9, wu)), 64))
                ], 512), [
                  [mt, l.value.type]
                ])
              ]),
              l.value.type === "choice" ? (O(), k("label", Cu, [
                qe(H(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                Te(W("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": w[8] || (w[8] = (g) => o.value = g)
                }, null, 512), [
                  [tn, o.value]
                ])
              ])) : he("", !0)
            ], 64)),
            W("button", null, H(e.t("ذخیره", "Save")), 1),
            l.value.id ? (O(), k("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: ct
            }, H(e.t("حذف", "Delete")), 1)) : he("", !0)
          ], 32)) : (O(), k("p", Tu, H(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (O(), k(te, { key: 1 }, [
          W("div", null, [
            W("form", {
              class: "tax-search",
              onSubmit: w[10] || (w[10] = Yn((g) => le(() => Le(0)), ["prevent"]))
            }, [
              ie(xt, {
                modelValue: P.value,
                "onUpdate:modelValue": w[9] || (w[9] = (g) => P.value = g),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              W("button", null, H(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            W("ul", null, [
              (O(!0), k(te, null, Re(_.value, (g) => {
                var R;
                return O(), k("li", {
                  key: g.id
                }, [
                  W("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": g.id === ((R = x.value) == null ? void 0 : R.id),
                    onClick: (ve) => yt(g)
                  }, H(g.name) + " · " + H(g.id), 9, Eu)
                ]);
              }), 128))
            ]),
            _.value.length ? he("", !0) : (O(), k("p", Au, H(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            se.value ? (O(), k("button", {
              key: 1,
              class: "link",
              onClick: w[11] || (w[11] = (g) => le(() => Le(0)))
            }, H(e.t("از ابتدا", "First page")), 1)) : he("", !0),
            _.value.length === 50 ? (O(), k("button", {
              key: 2,
              onClick: w[12] || (w[12] = (g) => le(() => Le(_.value.at(-1).id)))
            }, H(e.t("ادامه", "More")), 1)) : he("", !0)
          ]),
          A.value && x.value ? (O(), k("form", {
            key: 0,
            onSubmit: Yn(kt, ["prevent"])
          }, [
            W("h2", null, H(x.value.name), 1),
            W("label", null, [
              qe(H(e.t("برند", "Brand")), 1),
              Te(W("select", {
                "onUpdate:modelValue": w[13] || (w[13] = (g) => A.value.brand = g)
              }, [
                w[17] || (w[17] = W("option", { value: 0 }, "—", -1)),
                (O(!0), k(te, null, Re(B.value, (g) => (O(), k("option", {
                  key: g.id,
                  value: g.id
                }, H(g.name), 9, Pu))), 128))
              ], 512), [
                [mt, A.value.brand]
              ])
            ]),
            U.value.length ? (O(), k("fieldset", Ru, [
              W("legend", null, H(e.t("دسته‌ها", "Categories")), 1),
              (O(!0), k(te, null, Re(U.value, (g) => (O(), Cn(fu, {
                key: g.id,
                value: g.id,
                modelValue: A.value.categories,
                "onUpdate:modelValue": w[14] || (w[14] = (R) => A.value.categories = R)
              }, {
                default: Ki(() => [
                  qe(H(g.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : he("", !0),
            A.value.categories.length > 1 ? (O(), k("label", Ou, [
              qe(H(e.t("دستهٔ اصلی", "Primary category")), 1),
              Te(W("select", {
                required: "",
                "onUpdate:modelValue": w[15] || (w[15] = (g) => A.value.primary = g)
              }, [
                (O(!0), k(te, null, Re(U.value.filter(
                  (g) => A.value.categories.includes(g.id)
                ), (g) => (O(), k("option", {
                  key: g.id,
                  value: g.id
                }, H(g.name), 9, Iu))), 128))
              ], 512), [
                [mt, A.value.primary]
              ])
            ])) : he("", !0),
            (O(!0), k(te, null, Re(Y.value, (g) => (O(), k("label", {
              key: g.id
            }, [
              qe(H(g.name) + " ", 1),
              g.type === "choice" || g.type === "boolean" ? Te((O(), k("select", {
                key: 0,
                "onUpdate:modelValue": (R) => A.value.values[g.id] = R
              }, [
                w[18] || (w[18] = W("option", { value: "" }, "—", -1)),
                (O(!0), k(te, null, Re(g.type === "choice" ? g.options : ["true", "false"], (R) => (O(), k("option", {
                  key: R,
                  value: R
                }, H(g.type === "boolean" ? R === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : R), 9, Vu))), 128))
              ], 8, Mu)), [
                [mt, A.value.values[g.id]]
              ]) : Te((O(), k("input", {
                key: 1,
                "onUpdate:modelValue": (R) => A.value.values[g.id] = R,
                inputmode: g.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, ku)), [
                [tn, A.value.values[g.id]]
              ])
            ]))), 128)),
            W("button", null, H(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : he("", !0)
        ], 64))
      ], 8, gu)) : he("", !0)
    ], 32));
  }
});
function $u(e) {
  const t = ne([]), n = ne([]), s = ne(""), i = ne(), r = ne(""), l = ne(!1);
  async function o() {
    const f = await fetch("/api/v1/catalog/variants");
    if (!f.ok) throw Error();
    const d = await f.json();
    t.value = d.rows, n.value = d.units;
  }
  o().catch(() => r.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function u(f) {
    f.preventDefault();
    const d = i.value;
    if (!d || l.value) return;
    const _ = new FormData(f.target), x = (P) => _.get(P) === "" ? null : Number(_.get(P)), A = {
      Revision: d.revision,
      Code: _.get("code"),
      Barcode: _.get("barcode") || null,
      IsActive: _.has("active"),
      IsSellable: _.has("sellable"),
      Price: x("price"),
      Stock: x("stock"),
      TaxRate: x("tax"),
      DutyRate: x("duty"),
      PrimaryUnitId: _.get("primary") || null,
      SecondaryUnitId: _.get("secondary") || null,
      UnitsRatio: x("ratio"),
      ConsumerFee: d.item.consumerFee,
      Weight: d.item.weight,
      Volume: d.item.volume
    };
    l.value = !0;
    try {
      const P = await fetch("/api/v1/catalog/variants/" + d.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(A) });
      if (P.status === 409) {
        r.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!P.ok) throw Error();
      await o(), i.value = void 0, r.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      r.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      l.value = !1;
    }
  }
  function h(f) {
    const d = f.item, _ = (P, se, U, B = "number", Y = {}) => D("label", [P, D("input", { type: B, name: se, value: U, dir: "ltr", min: 0, step: "any", ...Y })]), x = (P, se, U) => D("label", [P, D("select", { name: se, value: (U == null ? void 0 : U.id) || "" }, [D("option", { value: "" }, "—"), ...n.value.map((B) => D("option", { value: B.id }, B.title))])]), A = (P, se, U) => D("label", { class: "check" }, [D("input", { type: "checkbox", name: P, checked: U }), se]);
    return D("form", { key: d.id, onSubmit: u }, [
      D("h2", d.title),
      D("div", { class: "pair" }, [_(e("کد کالا", "SKU"), "code", d.code, "text", { required: !0 }), _(e("بارکد", "Barcode"), "barcode", d.barcode, "text")]),
      D("div", { class: "pair" }, [_(e("قیمت به ریال", "Price in IRR"), "price", f.price, "number", { required: !0, min: 1, step: 1 }), _(e("موجودی", "Stock"), "stock", d.totalInventory, "number", { required: !0, step: 1 })]),
      D("div", { class: "pair" }, [x(e("واحد اصلی", "Primary unit"), "primary", d.primaryUnit), x(e("واحد دوم", "Secondary unit"), "secondary", d.secondaryUnit)]),
      _(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", d.unitsRatio),
      D("div", { class: "pair" }, [_(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", d.taxRate), _(e("نرخ عوارض", "Duty rate"), "duty", d.dutyRate)]),
      D("div", { class: "pair" }, [A("active", e("فعال", "Active"), d.isActive), A("sellable", e("قابل فروش", "Sellable"), d.isSellable)]),
      D("button", { disabled: l.value }, e("ذخیره تغییرات", "Save changes")),
      D("button", { type: "button", class: "link", onClick: () => {
        i.value = void 0, r.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => {
    const f = t.value.filter((d) => (d.item.title + " " + d.item.code).toLowerCase().includes(s.value.toLowerCase()));
    return D("aside", [
      D("h2", e("مدیریت کالاها", "Manage products")),
      r.value ? D("p", { role: "status" }, r.value) : null,
      i.value ? h(i.value) : D("div", [
        D("input", { type: "search", placeholder: e("جست‌وجو در نام و کد", "Search by title or SKU"), value: s.value, onInput: (d) => s.value = d.target.value }),
        D("p", e("تعداد اقلام", "Items") + " · " + f.length),
        ...f.slice(0, 100).map((d) => D("button", { key: d.item.id, class: "variant", onClick: () => {
          i.value = d, r.value = "";
        } }, [
          D("strong", d.item.title),
          D("bdi", d.item.code),
          D("span", d.item.isActive && d.item.isSellable ? e("موجودی ", "Stock ") + d.item.totalInventory : e("غیرفعال", "Inactive"))
        ])),
        f.length > 100 ? D("p", e("۱۰۰ نتیجه اول نمایش داده شده. جست‌وجو را دقیق‌تر کنید.", "Showing the first 100 matches. Refine your search.")) : null
      ])
    ]);
  };
}
const { mode: Sr, unit: Du, name: Uu } = document.body.dataset, gt = Sr === "setup", Je = Sr === "admin", cs = ne(document.documentElement.lang), K = (e, t) => cs.value === "fa" ? e : t, Jt = ne(""), En = ne(!1), wr = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), wt = ne([wr()]), An = ne(Du || "IRT");
function Be(e, t, n = "text", s = {}) {
  return D("label", [e, D("input", { name: t, type: n, required: !0, ...s })]);
}
async function as(e, t) {
  En.value = !0, Jt.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      location.assign(e.includes("products") || e === "/logout" ? "/" : "/admin");
      return;
    }
    if (Je && n.status === 401) {
      location.reload();
      return;
    }
    Jt.value = n.status === 429 ? K("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : Je ? K("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : K("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Jt.value = K("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    En.value = !1;
  }
}
function Nu(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Je) {
    const n = wt.value.map((s, i) => ({ Color: t.get("color" + i), Size: t.get("size" + i), Stock: Number(t.get("stock" + i)), Price: Number(t.get("price" + i)) * (An.value === "IRT" ? 10 : 1) }));
    return as("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  as(gt ? "/setup" : "/login", Object.fromEntries(t));
}
function Xn(e, t, n, s, i) {
  return D("label", [e, D("select", { name: t, value: s, onChange: (r) => i(r.target.value) }, n.map(([r, l]) => D("option", { value: r }, l)))]);
}
const ju = () => An.value === "IRT" ? K("تومان", "Toman") : K("ریال", "Rial");
Xo({ setup() {
  const e = Je ? $u(K) : null;
  return () => [Je ? D(Fu, { t: K }) : null, D("form", { onSubmit: Nu }, [
    D("small", gt ? "CARVANAK   /   01" : Uu),
    D("h1", Je ? K("افزودن کالا", "New product") : gt ? K("فروشگاه‌تان را بسازید", "Create your store") : K("ورود مدیر", "Admin sign in")),
    ...gt ? [
      Xn(K("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], cs.value, (t) => {
        cs.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Be(K("نام فروشگاه", "Store name"), "Name"),
      D("div", { class: "pair" }, [Xn(K("نوع فروشگاه", "Store type"), "Kind", [["physical", K("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), Xn(K("واحد نمایش", "Display currency"), "Unit", [["IRT", K("تومان", "Toman")], ["IRR", K("ریال", "Rial")]], An.value, (t) => An.value = t)]),
      Be(K("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...Je ? [
      Be(K("نام کالا", "Product name"), "Name"),
      ...wt.value.map((t, n) => D("fieldset", { key: n }, [
        D("legend", K("قلم ", "Item ") + (n + 1)),
        D("div", { class: "pair" }, [Be(K("رنگ", "Color"), "color" + n, "text", { required: !1 }), Be(K("سایز", "Size"), "size" + n, "text", { required: !1 })]),
        D("div", { class: "pair" }, [Be(K("قیمت", "Price") + " (" + ju() + ")", "price" + n, "number", { min: 1 }), Be(K("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      D("button", { type: "button", class: "link", disabled: wt.value.length >= 100, onClick: () => wt.value.push(wr()) }, K("+ افزودن تنوع", "+ Add variant")),
      wt.value.length > 1 ? D("button", { type: "button", class: "link", onClick: () => wt.value.pop() }, K("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Be(K("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Be(gt ? K("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : K("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: gt ? "new-password" : "current-password" })],
    Jt.value ? D("span", { role: "alert" }, Jt.value) : null,
    D("button", { disabled: En.value }, En.value ? "…" : Je ? K("انتشار کالا", "Publish product") : gt ? K("ساخت فروشگاه", "Create store") : K("ورود", "Sign in")),
    Je ? D("button", { class: "link", type: "button", onClick: () => as("/logout", {}) }, K("خروج", "Sign out")) : null
  ]), e == null ? void 0 : e()];
} }).mount("#app");
