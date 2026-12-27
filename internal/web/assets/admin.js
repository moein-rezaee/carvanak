/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function xa(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Pe = {}, gl = [], It = () => {
}, Ki = () => !1, Un = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Va = (e) => e.startsWith("onUpdate:"), et = Object.assign, Ia = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, mo = Object.prototype.hasOwnProperty, Oe = (e, t) => mo.call(e, t), Ce = Array.isArray, yl = (e) => Gl(e) === "[object Map]", Vl = (e) => Gl(e) === "[object Set]", Qa = (e) => Gl(e) === "[object Date]", Se = (e) => typeof e == "function", Ke = (e) => typeof e == "string", $t = (e) => typeof e == "symbol", Ne = (e) => e !== null && typeof e == "object", Wi = (e) => (Ne(e) || Se(e)) && Se(e.then) && Se(e.catch), Ji = Object.prototype.toString, Gl = (e) => Ji.call(e), ho = (e) => Gl(e).slice(8, -1), Gi = (e) => Gl(e) === "[object Object]", Ta = (e) => Ke(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Ul = /* @__PURE__ */ xa(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), An = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, po = /-\w/g, pt = An(
  (e) => e.replace(po, (t) => t.slice(1).toUpperCase())
), go = /\B([A-Z])/g, zt = An(
  (e) => e.replace(go, "-$1").toLowerCase()
), Mn = An((e) => e.charAt(0).toUpperCase() + e.slice(1)), Wn = An(
  (e) => e ? `on${Mn(e)}` : ""
), dt = (e, t) => !Object.is(e, t), un = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, Xi = (e, t, l, n = !1) => {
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
function Gt(e) {
  if (Ce(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = Ke(n) ? wo(n) : Gt(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (Ke(e) || Ne(e))
    return e;
}
const yo = /;(?![^(]*\))/g, bo = /:([^]+)/, ko = /\/\*[^]*?\*\//g;
function wo(e) {
  const t = {};
  return e.replace(ko, "").split(yo).forEach((l) => {
    if (l) {
      const n = l.split(bo);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function He(e) {
  let t = "";
  if (Ke(e))
    t = e;
  else if (Ce(e))
    for (let l = 0; l < e.length; l++) {
      const n = He(e[l]);
      n && (t += n + " ");
    }
  else if (Ne(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const Co = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", $o = /* @__PURE__ */ xa(Co);
function Yi(e) {
  return !!e || e === "";
}
function So(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = dl(e[n], t[n]);
  return l;
}
function dl(e, t) {
  if (e === t) return !0;
  let l = Qa(e), n = Qa(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = $t(e), n = $t(t), l || n)
    return e === t;
  if (l = Ce(e), n = Ce(t), l || n)
    return l && n ? So(e, t) : !1;
  if (l = Ne(e), n = Ne(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), r = t.hasOwnProperty(s);
      if (o && !r || !o && r || !dl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Pa(e, t) {
  return e.findIndex((l) => dl(l, t));
}
const Zi = (e) => !!(e && e.__v_isRef === !0), m = (e) => Ke(e) ? e : e == null ? "" : Ce(e) || Ne(e) && (e.toString === Ji || !Se(e.toString)) ? Zi(e) ? m(e.value) : JSON.stringify(e, Qi, 2) : String(e), Qi = (e, t) => Zi(t) ? Qi(e, t.value) : yl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[Jn(n, i) + " =>"] = a, l),
    {}
  )
} : Vl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => Jn(l))
} : $t(t) ? Jn(t) : Ne(t) && !Ce(t) && !Gi(t) ? String(t) : t, Jn = (e, t = "") => {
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
let rt;
class xo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = rt, !t && rt && (this.index = (rt.scopes || (rt.scopes = [])).push(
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
      const l = rt;
      try {
        return rt = this, t();
      } finally {
        rt = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = rt, rt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (rt = this.prevScope, this.prevScope = void 0);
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
function Vo() {
  return rt;
}
let qe;
const Gn = /* @__PURE__ */ new WeakSet();
class _i {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, rt && rt.active && rt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Gn.has(this) && (Gn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ts(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ei(this), ls(this);
    const t = qe, l = Ct;
    qe = this, Ct = !0;
    try {
      return this.fn();
    } finally {
      ns(this), qe = t, Ct = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ua(t);
      this.deps = this.depsTail = void 0, ei(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Gn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    sa(this) && this.run();
  }
  get dirty() {
    return sa(this);
  }
}
let es = 0, Al, Ml;
function ts(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ml, Ml = e;
    return;
  }
  e.next = Al, Al = e;
}
function Ea() {
  es++;
}
function Oa() {
  if (--es > 0)
    return;
  if (Ml) {
    let t = Ml;
    for (Ml = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; Al; ) {
    let t = Al;
    for (Al = void 0; t; ) {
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
function ls(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ns(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), Ua(n), Io(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function sa(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (as(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function as(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ll) || (e.globalVersion = Ll, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !sa(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = qe, n = Ct;
  qe = e, Ct = !0;
  try {
    ls(e);
    const a = e.fn(e._value);
    (t.version === 0 || dt(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    qe = l, Ct = n, ns(e), e.flags &= -3;
  }
}
function Ua(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Ua(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function Io(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let Ct = !0;
const is = [];
function qt() {
  is.push(Ct), Ct = !1;
}
function Lt() {
  const e = is.pop();
  Ct = e === void 0 ? !0 : e;
}
function ei(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = qe;
    qe = void 0;
    try {
      t();
    } finally {
      qe = l;
    }
  }
}
let Ll = 0;
class To {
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
    if (!qe || !Ct || qe === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== qe)
      l = this.activeLink = new To(qe, this), qe.deps ? (l.prevDep = qe.depsTail, qe.depsTail.nextDep = l, qe.depsTail = l) : qe.deps = qe.depsTail = l, ss(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = qe.depsTail, l.nextDep = void 0, qe.depsTail.nextDep = l, qe.depsTail = l, qe.deps === l && (qe.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, Ll++, this.notify(t);
  }
  notify(t) {
    Ea();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Oa();
    }
  }
}
function ss(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        ss(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const oa = /* @__PURE__ */ new WeakMap(), ul = Symbol(
  ""
), ua = Symbol(
  ""
), Fl = Symbol(
  ""
);
function tt(e, t, l) {
  if (Ct && qe) {
    let n = oa.get(e);
    n || oa.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new Nn()), a.map = n, a.key = l), a.track();
  }
}
function Mt(e, t, l, n, a, i) {
  const s = oa.get(e);
  if (!s) {
    Ll++;
    return;
  }
  const o = (r) => {
    r && r.trigger();
  };
  if (Ea(), t === "clear")
    s.forEach(o);
  else {
    const r = Ce(e), u = r && Ta(l);
    if (r && l === "length") {
      const c = Number(n);
      s.forEach((p, h) => {
        (h === "length" || h === Fl || !$t(h) && h >= c) && o(p);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), u && o(s.get(Fl)), t) {
        case "add":
          r ? u && o(s.get("length")) : (o(s.get(ul)), yl(e) && o(s.get(ua)));
          break;
        case "delete":
          r || (o(s.get(ul)), yl(e) && o(s.get(ua)));
          break;
        case "set":
          yl(e) && o(s.get(ul));
          break;
      }
  }
  Oa();
}
function fl(e) {
  const t = Ee(e);
  return t === e ? t : (tt(t, "iterate", Fl), yt(e) ? t : t.map(Ze));
}
function jn(e) {
  return tt(e = Ee(e), "iterate", Fl), e;
}
const Po = {
  __proto__: null,
  [Symbol.iterator]() {
    return Xn(this, Symbol.iterator, Ze);
  },
  concat(...e) {
    return fl(this).concat(
      ...e.map((t) => Ce(t) ? fl(t) : t)
    );
  },
  entries() {
    return Xn(this, "entries", (e) => (e[1] = Ze(e[1]), e));
  },
  every(e, t) {
    return Ot(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Ot(this, "filter", e, t, (l) => l.map(Ze), arguments);
  },
  find(e, t) {
    return Ot(this, "find", e, t, Ze, arguments);
  },
  findIndex(e, t) {
    return Ot(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Ot(this, "findLast", e, t, Ze, arguments);
  },
  findLastIndex(e, t) {
    return Ot(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Ot(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Yn(this, "includes", e);
  },
  indexOf(...e) {
    return Yn(this, "indexOf", e);
  },
  join(e) {
    return fl(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Yn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Ot(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Tl(this, "pop");
  },
  push(...e) {
    return Tl(this, "push", e);
  },
  reduce(e, ...t) {
    return ti(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ti(this, "reduceRight", e, t);
  },
  shift() {
    return Tl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Ot(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Tl(this, "splice", e);
  },
  toReversed() {
    return fl(this).toReversed();
  },
  toSorted(e) {
    return fl(this).toSorted(e);
  },
  toSpliced(...e) {
    return fl(this).toSpliced(...e);
  },
  unshift(...e) {
    return Tl(this, "unshift", e);
  },
  values() {
    return Xn(this, "values", Ze);
  }
};
function Xn(e, t, l) {
  const n = jn(e), a = n[t]();
  return n !== e && !yt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const Eo = Array.prototype;
function Ot(e, t, l, n, a, i) {
  const s = jn(e), o = s !== e && !yt(e), r = s[t];
  if (r !== Eo[t]) {
    const p = r.apply(e, i);
    return o ? Ze(p) : p;
  }
  let u = l;
  s !== e && (o ? u = function(p, h) {
    return l.call(this, Ze(p), h, e);
  } : l.length > 2 && (u = function(p, h) {
    return l.call(this, p, h, e);
  }));
  const c = r.call(s, u, n);
  return o && a ? a(c) : c;
}
function ti(e, t, l, n) {
  const a = jn(e);
  let i = l;
  return a !== e && (yt(e) ? l.length > 3 && (i = function(s, o, r) {
    return l.call(this, s, o, r, e);
  }) : i = function(s, o, r) {
    return l.call(this, s, Ze(o), r, e);
  }), a[t](i, ...n);
}
function Yn(e, t, l) {
  const n = Ee(e);
  tt(n, "iterate", Fl);
  const a = n[t](...l);
  return (a === -1 || a === !1) && Na(l[0]) ? (l[0] = Ee(l[0]), n[t](...l)) : a;
}
function Tl(e, t, l = []) {
  qt(), Ea();
  const n = Ee(e)[t].apply(e, l);
  return Oa(), Lt(), n;
}
const Oo = /* @__PURE__ */ xa("__proto__,__v_isRef,__isVue"), os = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter($t)
);
function Uo(e) {
  $t(e) || (e = String(e));
  const t = Ee(this);
  return tt(t, "has", e), t.hasOwnProperty(e);
}
class us {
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
      return n === (a ? i ? Bo : fs : i ? cs : ds).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = Ce(t);
    if (!a) {
      let r;
      if (s && (r = Po[l]))
        return r;
      if (l === "hasOwnProperty")
        return Uo;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      _e(t) ? t : n
    );
    if (($t(l) ? os.has(l) : Oo(l)) || (a || tt(t, "get", l), i))
      return o;
    if (_e(o)) {
      const r = s && Ta(l) ? o : o.value;
      return a && Ne(r) ? da(r) : r;
    }
    return Ne(o) ? a ? da(o) : Ma(o) : o;
  }
}
class rs extends us {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const r = Zt(i);
      if (!yt(n) && !Zt(n) && (i = Ee(i), n = Ee(n)), !Ce(t) && _e(i) && !_e(n))
        return r || (i.value = n), !0;
    }
    const s = Ce(t) && Ta(l) ? Number(l) < t.length : Oe(t, l), o = Reflect.set(
      t,
      l,
      n,
      _e(t) ? t : a
    );
    return t === Ee(a) && (s ? dt(n, i) && Mt(t, "set", l, n) : Mt(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Oe(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && Mt(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!$t(l) || !os.has(l)) && tt(t, "has", l), n;
  }
  ownKeys(t) {
    return tt(
      t,
      "iterate",
      Ce(t) ? "length" : ul
    ), Reflect.ownKeys(t);
  }
}
class Ao extends us {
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
const Mo = /* @__PURE__ */ new rs(), Ro = /* @__PURE__ */ new Ao(), No = /* @__PURE__ */ new rs(!0);
const ra = (e) => e, en = (e) => Reflect.getPrototypeOf(e);
function jo(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Ee(a), s = yl(i), o = e === "entries" || e === Symbol.iterator && s, r = e === "keys" && s, u = a[e](...n), c = l ? ra : t ? hn : Ze;
    return !t && tt(
      i,
      "iterate",
      r ? ua : ul
    ), {
      // iterator protocol
      next() {
        const { value: p, done: h } = u.next();
        return h ? { value: p, done: h } : {
          value: o ? [c(p[0]), c(p[1])] : c(p),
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
function tn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Do(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Ee(i), o = Ee(a);
      e || (dt(a, o) && tt(s, "get", a), tt(s, "get", o));
      const { has: r } = en(s), u = t ? ra : e ? hn : Ze;
      if (r.call(s, a))
        return u(i.get(a));
      if (r.call(s, o))
        return u(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && tt(Ee(a), "iterate", ul), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Ee(i), o = Ee(a);
      return e || (dt(a, o) && tt(s, "has", a), tt(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, r = Ee(o), u = t ? ra : e ? hn : Ze;
      return !e && tt(r, "iterate", ul), o.forEach((c, p) => a.call(i, u(c), u(p), s));
    }
  };
  return et(
    l,
    e ? {
      add: tn("add"),
      set: tn("set"),
      delete: tn("delete"),
      clear: tn("clear")
    } : {
      add(a) {
        !t && !yt(a) && !Zt(a) && (a = Ee(a));
        const i = Ee(this);
        return en(i).has.call(i, a) || (i.add(a), Mt(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !yt(i) && !Zt(i) && (i = Ee(i));
        const s = Ee(this), { has: o, get: r } = en(s);
        let u = o.call(s, a);
        u || (a = Ee(a), u = o.call(s, a));
        const c = r.call(s, a);
        return s.set(a, i), u ? dt(i, c) && Mt(s, "set", a, i) : Mt(s, "add", a, i), this;
      },
      delete(a) {
        const i = Ee(this), { has: s, get: o } = en(i);
        let r = s.call(i, a);
        r || (a = Ee(a), r = s.call(i, a)), o && o.call(i, a);
        const u = i.delete(a);
        return r && Mt(i, "delete", a, void 0), u;
      },
      clear() {
        const a = Ee(this), i = a.size !== 0, s = a.clear();
        return i && Mt(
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
    l[a] = jo(a, e, t);
  }), l;
}
function Aa(e, t) {
  const l = Do(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Oe(l, a) && a in n ? l : n,
    a,
    i
  );
}
const qo = {
  get: /* @__PURE__ */ Aa(!1, !1)
}, Lo = {
  get: /* @__PURE__ */ Aa(!1, !0)
}, Fo = {
  get: /* @__PURE__ */ Aa(!0, !1)
};
const ds = /* @__PURE__ */ new WeakMap(), cs = /* @__PURE__ */ new WeakMap(), fs = /* @__PURE__ */ new WeakMap(), Bo = /* @__PURE__ */ new WeakMap();
function zo(e) {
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
function Ho(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : zo(ho(e));
}
function Ma(e) {
  return Zt(e) ? e : Ra(
    e,
    !1,
    Mo,
    qo,
    ds
  );
}
function Ko(e) {
  return Ra(
    e,
    !1,
    No,
    Lo,
    cs
  );
}
function da(e) {
  return Ra(
    e,
    !0,
    Ro,
    Fo,
    fs
  );
}
function Ra(e, t, l, n, a) {
  if (!Ne(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Ho(e);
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
function bl(e) {
  return Zt(e) ? bl(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Zt(e) {
  return !!(e && e.__v_isReadonly);
}
function yt(e) {
  return !!(e && e.__v_isShallow);
}
function Na(e) {
  return e ? !!e.__v_raw : !1;
}
function Ee(e) {
  const t = e && e.__v_raw;
  return t ? Ee(t) : e;
}
function Wo(e) {
  return !Oe(e, "__v_skip") && Object.isExtensible(e) && Xi(e, "__v_skip", !0), e;
}
const Ze = (e) => Ne(e) ? Ma(e) : e, hn = (e) => Ne(e) ? da(e) : e;
function _e(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function T(e) {
  return vs(e, !1);
}
function hl(e) {
  return vs(e, !0);
}
function vs(e, t) {
  return _e(e) ? e : new Jo(e, t);
}
class Jo {
  constructor(t, l) {
    this.dep = new Nn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Ee(t), this._value = l ? t : Ze(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || yt(t) || Zt(t);
    t = n ? t : Ee(t), dt(t, l) && (this._rawValue = t, this._value = n ? t : Ze(t), this.dep.trigger());
  }
}
function ne(e) {
  return _e(e) ? e.value : e;
}
const Go = {
  get: (e, t, l) => t === "__v_raw" ? e : ne(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return _e(a) && !_e(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function ms(e) {
  return bl(e) ? e : new Proxy(e, Go);
}
class Xo {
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
function Yo(e) {
  return new Xo(e);
}
class Zo {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new Nn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ll - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    qe !== this)
      return ts(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return as(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Qo(e, t, l = !1) {
  let n, a;
  return Se(e) ? n = e : (n = e.get, a = e.set), new Zo(n, a, l);
}
const ln = {}, pn = /* @__PURE__ */ new WeakMap();
let al;
function _o(e, t = !1, l = al) {
  if (l) {
    let n = pn.get(l);
    n || pn.set(l, n = []), n.push(e);
  }
}
function eu(e, t, l = Pe) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: r } = l, u = (x) => a ? x : yt(x) || a === !1 || a === 0 ? Rt(x, 1) : Rt(x);
  let c, p, h, y, g = !1, b = !1;
  if (_e(e) ? (p = () => e.value, g = yt(e)) : bl(e) ? (p = () => u(e), g = !0) : Ce(e) ? (b = !0, g = e.some((x) => bl(x) || yt(x)), p = () => e.map((x) => {
    if (_e(x))
      return x.value;
    if (bl(x))
      return u(x);
    if (Se(x))
      return r ? r(x, 2) : x();
  })) : Se(e) ? t ? p = r ? () => r(e, 2) : e : p = () => {
    if (h) {
      qt();
      try {
        h();
      } finally {
        Lt();
      }
    }
    const x = al;
    al = c;
    try {
      return r ? r(e, 3, [y]) : e(y);
    } finally {
      al = x;
    }
  } : p = It, t && a) {
    const x = p, B = a === !0 ? 1 / 0 : a;
    p = () => Rt(x(), B);
  }
  const k = Vo(), C = () => {
    c.stop(), k && k.active && Ia(k.effects, c);
  };
  if (i && t) {
    const x = t;
    t = (...B) => {
      x(...B), C();
    };
  }
  let E = b ? new Array(e.length).fill(ln) : ln;
  const R = (x) => {
    if (!(!(c.flags & 1) || !c.dirty && !x))
      if (t) {
        const B = c.run();
        if (a || g || (b ? B.some((K, J) => dt(K, E[J])) : dt(B, E))) {
          h && h();
          const K = al;
          al = c;
          try {
            const J = [
              B,
              // pass undefined as the old value when it's changed for the first time
              E === ln ? void 0 : b && E[0] === ln ? [] : E,
              y
            ];
            E = B, r ? r(t, 3, J) : (
              // @ts-expect-error
              t(...J)
            );
          } finally {
            al = K;
          }
        }
      } else
        c.run();
  };
  return o && o(R), c = new _i(p), c.scheduler = s ? () => s(R, !1) : R, y = (x) => _o(x, !1, c), h = c.onStop = () => {
    const x = pn.get(c);
    if (x) {
      if (r)
        r(x, 4);
      else
        for (const B of x) B();
      pn.delete(c);
    }
  }, t ? n ? R(!0) : E = c.run() : s ? s(R.bind(null, !0), !0) : c.run(), C.pause = c.pause.bind(c), C.resume = c.resume.bind(c), C.stop = C, C;
}
function Rt(e, t = 1 / 0, l) {
  if (t <= 0 || !Ne(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, _e(e))
    Rt(e.value, t, l);
  else if (Ce(e))
    for (let n = 0; n < e.length; n++)
      Rt(e[n], t, l);
  else if (Vl(e) || yl(e))
    e.forEach((n) => {
      Rt(n, t, l);
    });
  else if (Gi(e)) {
    for (const n in e)
      Rt(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Rt(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Xl(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    Dn(a, t, l);
  }
}
function Tt(e, t, l, n) {
  if (Se(e)) {
    const a = Xl(e, t, l, n);
    return a && Wi(a) && a.catch((i) => {
      Dn(i, t, l);
    }), a;
  }
  if (Ce(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(Tt(e[i], t, l, n));
    return a;
  }
}
function Dn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Pe;
  if (t) {
    let o = t.parent;
    const r = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let p = 0; p < c.length; p++)
          if (c[p](e, r, u) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      qt(), Xl(i, null, 10, [
        e,
        r,
        u
      ]), Lt();
      return;
    }
  }
  tu(e, l, a, n, s);
}
function tu(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const st = [];
let xt = -1;
const kl = [];
let Kt = null, ml = 0;
const hs = /* @__PURE__ */ Promise.resolve();
let gn = null;
function Il(e) {
  const t = gn || hs;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function lu(e) {
  let t = xt + 1, l = st.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = st[n], i = Bl(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function ja(e) {
  if (!(e.flags & 1)) {
    const t = Bl(e), l = st[st.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Bl(l) ? st.push(e) : st.splice(lu(t), 0, e), e.flags |= 1, ps();
  }
}
function ps() {
  gn || (gn = hs.then(ys));
}
function nu(e) {
  Ce(e) ? kl.push(...e) : Kt && e.id === -1 ? Kt.splice(ml + 1, 0, e) : e.flags & 1 || (kl.push(e), e.flags |= 1), ps();
}
function li(e, t, l = xt + 1) {
  for (; l < st.length; l++) {
    const n = st[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      st.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function gs(e) {
  if (kl.length) {
    const t = [...new Set(kl)].sort(
      (l, n) => Bl(l) - Bl(n)
    );
    if (kl.length = 0, Kt) {
      Kt.push(...t);
      return;
    }
    for (Kt = t, ml = 0; ml < Kt.length; ml++) {
      const l = Kt[ml];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    Kt = null, ml = 0;
  }
}
const Bl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ys(e) {
  try {
    for (xt = 0; xt < st.length; xt++) {
      const t = st[xt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Xl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; xt < st.length; xt++) {
      const t = st[xt];
      t && (t.flags &= -2);
    }
    xt = -1, st.length = 0, gs(), gn = null, (st.length || kl.length) && ys();
  }
}
let Qe = null, bs = null;
function yn(e) {
  const t = Qe;
  return Qe = e, bs = e && e.type.__scopeId || null, t;
}
function re(e, t = Qe, l) {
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
  if (Qe === null)
    return e;
  const l = Bn(Qe), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, r = Pe] = t[a];
    i && (Se(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Rt(s), n.push({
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
function ll(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let r = o.dir[n];
    r && (qt(), Tt(r, l, 8, [
      e.el,
      o,
      e,
      t
    ]), Lt());
  }
}
const ks = Symbol("_vte"), au = (e) => e.__isTeleport, Rl = (e) => e && (e.disabled || e.disabled === ""), ni = (e) => e && (e.defer || e.defer === ""), ai = (e) => typeof SVGElement < "u" && e instanceof SVGElement, ii = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, ca = (e, t) => {
  const l = e && e.to;
  return Ke(l) ? t ? t(l) : null : l;
}, ws = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, r, u) {
    const {
      mc: c,
      pc: p,
      pbc: h,
      o: { insert: y, querySelector: g, createText: b, createComment: k }
    } = u, C = Rl(t.props);
    let { shapeFlag: E, children: R, dynamicChildren: x } = t;
    if (e == null) {
      const B = t.el = b(""), K = t.anchor = b("");
      y(B, l, n), y(K, l, n);
      const J = (_, ue) => {
        E & 16 && c(
          R,
          _,
          ue,
          a,
          i,
          s,
          o,
          r
        );
      }, oe = () => {
        const _ = t.target = ca(t.props, g), ue = Cs(_, t, b, y);
        _ && (s !== "svg" && ai(_) ? s = "svg" : s !== "mathml" && ii(_) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(_), C || (J(_, ue), rn(t, !1)));
      };
      C && (J(l, K), rn(t, !0)), ni(t.props) ? (t.el.__isMounted = !1, at(() => {
        oe(), delete t.el.__isMounted;
      }, i)) : oe();
    } else {
      if (ni(t.props) && e.el.__isMounted === !1) {
        at(() => {
          ws.process(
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
      const B = t.anchor = e.anchor, K = t.target = e.target, J = t.targetAnchor = e.targetAnchor, oe = Rl(e.props), _ = oe ? l : K, ue = oe ? B : J;
      if (s === "svg" || ai(K) ? s = "svg" : (s === "mathml" || ii(K)) && (s = "mathml"), x ? (h(
        e.dynamicChildren,
        x,
        _,
        a,
        i,
        s,
        o
      ), Ba(e, t, !0)) : r || p(
        e,
        t,
        _,
        ue,
        a,
        i,
        s,
        o,
        !1
      ), C)
        oe ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : nn(
          t,
          l,
          B,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ie = t.target = ca(
          t.props,
          g
        );
        ie && nn(
          t,
          ie,
          null,
          u,
          0
        );
      } else oe && nn(
        t,
        K,
        J,
        u,
        1
      );
      rn(t, C);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: r,
      targetStart: u,
      targetAnchor: c,
      target: p,
      props: h
    } = e;
    if (p && (a(u), a(c)), i && a(r), s & 16) {
      const y = i || !Rl(h);
      for (let g = 0; g < o.length; g++) {
        const b = o[g];
        n(
          b,
          t,
          l,
          y,
          !!b.dynamicChildren
        );
      }
    }
  },
  move: nn,
  hydrate: iu
};
function nn(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: r, children: u, props: c } = e, p = i === 2;
  if (p && n(s, t, l), (!p || Rl(c)) && r & 16)
    for (let h = 0; h < u.length; h++)
      a(
        u[h],
        t,
        l,
        2
      );
  p && n(o, t, l);
}
function iu(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: r, insert: u, createText: c }
}, p) {
  function h(b, k, C, E) {
    k.anchor = p(
      s(b),
      k,
      o(b),
      l,
      n,
      a,
      i
    ), k.targetStart = C, k.targetAnchor = E;
  }
  const y = t.target = ca(
    t.props,
    r
  ), g = Rl(t.props);
  if (y) {
    const b = y._lpa || y.firstChild;
    if (t.shapeFlag & 16)
      if (g)
        h(
          e,
          t,
          b,
          b && s(b)
        );
      else {
        t.anchor = s(e);
        let k = b;
        for (; k; ) {
          if (k && k.nodeType === 8) {
            if (k.data === "teleport start anchor")
              t.targetStart = k;
            else if (k.data === "teleport anchor") {
              t.targetAnchor = k, y._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          k = s(k);
        }
        t.targetAnchor || Cs(y, t, c, u), p(
          b && s(b),
          t,
          y,
          l,
          n,
          a,
          i
        );
      }
    rn(t, g);
  } else g && t.shapeFlag & 16 && h(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const su = ws;
function rn(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function Cs(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[ks] = i, e && (n(a, e), n(i, e)), i;
}
const ou = Symbol("_leaveCb");
function Da(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Da(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function tl(e, t) {
  return Se(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    et({ name: e.name }, t, { setup: e })
  ) : e;
}
function Yl() {
  const e = Ka();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function $s(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const bn = /* @__PURE__ */ new WeakMap();
function Nl(e, t, l, n, a = !1) {
  if (Ce(e)) {
    e.forEach(
      (g, b) => Nl(
        g,
        t && (Ce(t) ? t[b] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (wl(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Nl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? Bn(n.component) : n.el, s = a ? null : i, { i: o, r } = e, u = t && t.r, c = o.refs === Pe ? o.refs = {} : o.refs, p = o.setupState, h = Ee(p), y = p === Pe ? Ki : (g) => Oe(h, g);
  if (u != null && u !== r) {
    if (si(t), Ke(u))
      c[u] = null, y(u) && (p[u] = null);
    else if (_e(u)) {
      u.value = null;
      const g = t;
      g.k && (c[g.k] = null);
    }
  }
  if (Se(r))
    Xl(r, o, 12, [s, c]);
  else {
    const g = Ke(r), b = _e(r);
    if (g || b) {
      const k = () => {
        if (e.f) {
          const C = g ? y(r) ? p[r] : c[r] : r.value;
          if (a)
            Ce(C) && Ia(C, i);
          else if (Ce(C))
            C.includes(i) || C.push(i);
          else if (g)
            c[r] = [i], y(r) && (p[r] = c[r]);
          else {
            const E = [i];
            r.value = E, e.k && (c[e.k] = E);
          }
        } else g ? (c[r] = s, y(r) && (p[r] = s)) : b && (r.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const C = () => {
          k(), bn.delete(e);
        };
        C.id = -1, bn.set(e, C), at(C, l);
      } else
        si(e), k();
    }
  }
}
function si(e) {
  const t = bn.get(e);
  t && (t.flags |= 8, bn.delete(e));
}
Rn().requestIdleCallback;
Rn().cancelIdleCallback;
const wl = (e) => !!e.type.__asyncLoader, Ss = (e) => e.type.__isKeepAlive;
function uu(e, t) {
  xs(e, "a", t);
}
function ru(e, t) {
  xs(e, "da", t);
}
function xs(e, t, l = lt) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (qn(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      Ss(a.parent.vnode) && du(n, t, l, a), a = a.parent;
  }
}
function du(e, t, l, n) {
  const a = qn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Pt(() => {
    Ia(n[t], a);
  }, l);
}
function qn(e, t, l = lt, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      qt();
      const o = Zl(l), r = Tt(t, l, e, s);
      return o(), Lt(), r;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const Ht = (e) => (t, l = lt) => {
  (!Kl || e === "sp") && qn(e, (...n) => t(...n), l);
}, cu = Ht("bm"), ft = Ht("m"), fu = Ht(
  "bu"
), Vs = Ht("u"), qa = Ht(
  "bum"
), Pt = Ht("um"), vu = Ht(
  "sp"
), mu = Ht("rtg"), hu = Ht("rtc");
function pu(e, t = lt) {
  qn("ec", e, t);
}
const Is = "components";
function Ts(e, t) {
  return Os(Is, e, !0, t) || e;
}
const Ps = Symbol.for("v-ndc");
function Es(e) {
  return Ke(e) ? Os(Is, e, !1) || e : e || Ps;
}
function Os(e, t, l = !0, n = !1) {
  const a = Qe || lt;
  if (a) {
    const i = a.type;
    {
      const o = ar(
        i,
        !1
      );
      if (o && (o === t || o === pt(t) || o === Mn(pt(t))))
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
  return e && (e[t] || e[pt(t)] || e[Mn(pt(t))]);
}
function de(e, t, l, n) {
  let a;
  const i = l, s = Ce(e);
  if (s || Ke(e)) {
    const o = s && bl(e);
    let r = !1, u = !1;
    o && (r = !yt(e), u = Zt(e), e = jn(e)), a = new Array(e.length);
    for (let c = 0, p = e.length; c < p; c++)
      a[c] = t(
        r ? u ? hn(Ze(e[c])) : Ze(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let o = 0; o < e; o++)
      a[o] = t(o + 1, o, void 0, i);
  } else if (Ne(e))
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
function it(e, t, l = {}, n, a) {
  if (Qe.ce || Qe.parent && wl(Qe.parent) && Qe.parent.ce) {
    const u = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), d(), ge(
      F,
      null,
      [L("slot", l, n && n())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), d();
  const s = i && Us(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, r = ge(
    F,
    {
      key: (o && !$t(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return r.scopeId && (r.slotScopeIds = [r.scopeId + "-s"]), i && i._c && (i._d = !0), r;
}
function Us(e) {
  return e.some((t) => Hl(t) ? !(t.type === Ft || t.type === F && !Us(t.children)) : !0) ? e : null;
}
const fa = (e) => e ? Zs(e) ? Bn(e) : fa(e.parent) : null, jl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ et(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => fa(e.parent),
    $root: (e) => fa(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Ms(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ja(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Il.bind(e.proxy)),
    $watch: (e) => qu.bind(e)
  })
), Zn = (e, t) => e !== Pe && !e.__isScriptSetup && Oe(e, t), gu = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: r } = e;
    let u;
    if (t[0] !== "$") {
      const y = s[t];
      if (y !== void 0)
        switch (y) {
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
        if (Zn(n, t))
          return s[t] = 1, n[t];
        if (a !== Pe && Oe(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && Oe(u, t)
        )
          return s[t] = 3, i[t];
        if (l !== Pe && Oe(l, t))
          return s[t] = 4, l[t];
        va && (s[t] = 0);
      }
    }
    const c = jl[t];
    let p, h;
    if (c)
      return t === "$attrs" && tt(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (p = o.__cssModules) && (p = p[t])
    )
      return p;
    if (l !== Pe && Oe(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      h = r.config.globalProperties, Oe(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return Zn(a, t) ? (a[t] = l, !0) : n !== Pe && Oe(n, t) ? (n[t] = l, !0) : Oe(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let r, u;
    return !!(l[o] || e !== Pe && o[0] !== "$" && Oe(e, o) || Zn(t, o) || (r = i[0]) && Oe(r, o) || Oe(n, o) || Oe(jl, o) || Oe(a.config.globalProperties, o) || (u = s.__cssModules) && u[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Oe(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function kn(e) {
  return Ce(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ot(e, t) {
  return !e || !t ? e || t : Ce(e) && Ce(t) ? e.concat(t) : et({}, kn(e), kn(t));
}
let va = !0;
function yu(e) {
  const t = Ms(e), l = e.proxy, n = e.ctx;
  va = !1, t.beforeCreate && ui(t.beforeCreate, e, "bc");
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
    beforeMount: p,
    mounted: h,
    beforeUpdate: y,
    updated: g,
    activated: b,
    deactivated: k,
    beforeDestroy: C,
    beforeUnmount: E,
    destroyed: R,
    unmounted: x,
    render: B,
    renderTracked: K,
    renderTriggered: J,
    errorCaptured: oe,
    serverPrefetch: _,
    // public API
    expose: ue,
    inheritAttrs: ie,
    // assets
    components: W,
    directives: G,
    filters: Q
  } = t;
  if (u && bu(u, n, null), s)
    for (const pe in s) {
      const w = s[pe];
      Se(w) && (n[pe] = w.bind(l));
    }
  if (a) {
    const pe = a.call(l, l);
    Ne(pe) && (e.data = Ma(pe));
  }
  if (va = !0, i)
    for (const pe in i) {
      const w = i[pe], I = Se(w) ? w.bind(l, l) : Se(w.get) ? w.get.bind(l, l) : It, V = !Se(w) && Se(w.set) ? w.set.bind(l) : It, se = ce({
        get: I,
        set: V
      });
      Object.defineProperty(n, pe, {
        enumerable: !0,
        configurable: !0,
        get: () => se.value,
        set: ($e) => se.value = $e
      });
    }
  if (o)
    for (const pe in o)
      As(o[pe], n, l, pe);
  if (r) {
    const pe = Se(r) ? r.call(l) : r;
    Reflect.ownKeys(pe).forEach((w) => {
      xu(w, pe[w]);
    });
  }
  c && ui(c, e, "c");
  function z(pe, w) {
    Ce(w) ? w.forEach((I) => pe(I.bind(l))) : w && pe(w.bind(l));
  }
  if (z(cu, p), z(ft, h), z(fu, y), z(Vs, g), z(uu, b), z(ru, k), z(pu, oe), z(hu, K), z(mu, J), z(qa, E), z(Pt, x), z(vu, _), Ce(ue))
    if (ue.length) {
      const pe = e.exposed || (e.exposed = {});
      ue.forEach((w) => {
        Object.defineProperty(pe, w, {
          get: () => l[w],
          set: (I) => l[w] = I,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  B && e.render === It && (e.render = B), ie != null && (e.inheritAttrs = ie), W && (e.components = W), G && (e.directives = G), _ && $s(e);
}
function bu(e, t, l = It) {
  Ce(e) && (e = ma(e));
  for (const n in e) {
    const a = e[n];
    let i;
    Ne(a) ? "default" in a ? i = dn(
      a.from || n,
      a.default,
      !0
    ) : i = dn(a.from || n) : i = dn(a), _e(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function ui(e, t, l) {
  Tt(
    Ce(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function As(e, t, l, n) {
  let a = n.includes(".") ? Ks(l, n) : () => l[n];
  if (Ke(e)) {
    const i = t[e];
    Se(i) && Re(a, i);
  } else if (Se(e))
    Re(a, e.bind(l));
  else if (Ne(e))
    if (Ce(e))
      e.forEach((i) => As(i, t, l, n));
    else {
      const i = Se(e.handler) ? e.handler.bind(l) : t[e.handler];
      Se(i) && Re(a, i, e);
    }
}
function Ms(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let r;
  return o ? r = o : !a.length && !l && !n ? r = t : (r = {}, a.length && a.forEach(
    (u) => wn(r, u, s, !0)
  ), wn(r, t, s)), Ne(t) && i.set(t, r), r;
}
function wn(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && wn(e, i, l, !0), a && a.forEach(
    (s) => wn(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = ku[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const ku = {
  data: ri,
  props: di,
  emits: di,
  // objects
  methods: Ol,
  computed: Ol,
  // lifecycle
  beforeCreate: nt,
  created: nt,
  beforeMount: nt,
  mounted: nt,
  beforeUpdate: nt,
  updated: nt,
  beforeDestroy: nt,
  beforeUnmount: nt,
  destroyed: nt,
  unmounted: nt,
  activated: nt,
  deactivated: nt,
  errorCaptured: nt,
  serverPrefetch: nt,
  // assets
  components: Ol,
  directives: Ol,
  // watch
  watch: Cu,
  // provide / inject
  provide: ri,
  inject: wu
};
function ri(e, t) {
  return t ? e ? function() {
    return et(
      Se(e) ? e.call(this, this) : e,
      Se(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function wu(e, t) {
  return Ol(ma(e), ma(t));
}
function ma(e) {
  if (Ce(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function nt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Ol(e, t) {
  return e ? et(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function di(e, t) {
  return e ? Ce(e) && Ce(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : et(
    /* @__PURE__ */ Object.create(null),
    kn(e),
    kn(t ?? {})
  ) : t;
}
function Cu(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = et(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = nt(e[n], t[n]);
  return l;
}
function Rs() {
  return {
    app: null,
    config: {
      isNativeTag: Ki,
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
let $u = 0;
function Su(e, t) {
  return function(n, a = null) {
    Se(n) || (n = et({}, n)), a != null && !Ne(a) && (a = null);
    const i = Rs(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let r = !1;
    const u = i.app = {
      _uid: $u++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: sr,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...p) {
        return s.has(c) || (c && Se(c.install) ? (s.add(c), c.install(u, ...p)) : Se(c) && (s.add(c), c(u, ...p))), u;
      },
      mixin(c) {
        return i.mixins.includes(c) || i.mixins.push(c), u;
      },
      component(c, p) {
        return p ? (i.components[c] = p, u) : i.components[c];
      },
      directive(c, p) {
        return p ? (i.directives[c] = p, u) : i.directives[c];
      },
      mount(c, p, h) {
        if (!r) {
          const y = u._ceVNode || L(n, a);
          return y.appContext = i, h === !0 ? h = "svg" : h === !1 && (h = void 0), e(y, c, h), r = !0, u._container = c, c.__vue_app__ = u, Bn(y.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        r && (Tt(
          o,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, p) {
        return i.provides[c] = p, u;
      },
      runWithContext(c) {
        const p = Cl;
        Cl = u;
        try {
          return c();
        } finally {
          Cl = p;
        }
      }
    };
    return u;
  };
}
let Cl = null;
function xu(e, t) {
  if (lt) {
    let l = lt.provides;
    const n = lt.parent && lt.parent.provides;
    n === l && (l = lt.provides = Object.create(n)), l[e] = t;
  }
}
function dn(e, t, l = !1) {
  const n = Ka();
  if (n || Cl) {
    let a = Cl ? Cl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && Se(t) ? t.call(n && n.proxy) : t;
  }
}
const Ns = {}, js = () => Object.create(Ns), Ds = (e) => Object.getPrototypeOf(e) === Ns;
function Vu(e, t, l, n = !1) {
  const a = {}, i = js();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), qs(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : Ko(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function Iu(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Ee(a), [r] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const c = e.vnode.dynamicProps;
      for (let p = 0; p < c.length; p++) {
        let h = c[p];
        if (Ln(e.emitsOptions, h))
          continue;
        const y = t[h];
        if (r)
          if (Oe(i, h))
            y !== i[h] && (i[h] = y, u = !0);
          else {
            const g = pt(h);
            a[g] = ha(
              r,
              o,
              g,
              y,
              e,
              !1
            );
          }
        else
          y !== i[h] && (i[h] = y, u = !0);
      }
    }
  } else {
    qs(e, t, a, i) && (u = !0);
    let c;
    for (const p in o)
      (!t || // for camelCase
      !Oe(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = zt(p)) === p || !Oe(t, c))) && (r ? l && // for camelCase
      (l[p] !== void 0 || // for kebab-case
      l[c] !== void 0) && (a[p] = ha(
        r,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete a[p]);
    if (i !== o)
      for (const p in i)
        (!t || !Oe(t, p)) && (delete i[p], u = !0);
  }
  u && Mt(e.attrs, "set", "");
}
function qs(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let r in t) {
      if (Ul(r))
        continue;
      const u = t[r];
      let c;
      a && Oe(a, c = pt(r)) ? !i || !i.includes(c) ? l[c] = u : (o || (o = {}))[c] = u : Ln(e.emitsOptions, r) || (!(r in n) || u !== n[r]) && (n[r] = u, s = !0);
    }
  if (i) {
    const r = Ee(l), u = o || Pe;
    for (let c = 0; c < i.length; c++) {
      const p = i[c];
      l[p] = ha(
        a,
        r,
        p,
        u[p],
        e,
        !Oe(u, p)
      );
    }
  }
  return s;
}
function ha(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Oe(s, "default");
    if (o && n === void 0) {
      const r = s.default;
      if (s.type !== Function && !s.skipFactory && Se(r)) {
        const { propsDefaults: u } = a;
        if (l in u)
          n = u[l];
        else {
          const c = Zl(a);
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
const Tu = /* @__PURE__ */ new WeakMap();
function Ls(e, t, l = !1) {
  const n = l ? Tu : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let r = !1;
  if (!Se(e)) {
    const c = (p) => {
      r = !0;
      const [h, y] = Ls(p, t, !0);
      et(s, h), y && o.push(...y);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !r)
    return Ne(e) && n.set(e, gl), gl;
  if (Ce(i))
    for (let c = 0; c < i.length; c++) {
      const p = pt(i[c]);
      ci(p) && (s[p] = Pe);
    }
  else if (i)
    for (const c in i) {
      const p = pt(c);
      if (ci(p)) {
        const h = i[c], y = s[p] = Ce(h) || Se(h) ? { type: h } : et({}, h), g = y.type;
        let b = !1, k = !0;
        if (Ce(g))
          for (let C = 0; C < g.length; ++C) {
            const E = g[C], R = Se(E) && E.name;
            if (R === "Boolean") {
              b = !0;
              break;
            } else R === "String" && (k = !1);
          }
        else
          b = Se(g) && g.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = b, y[
          1
          /* shouldCastTrue */
        ] = k, (b || Oe(y, "default")) && o.push(p);
      }
    }
  const u = [s, o];
  return Ne(e) && n.set(e, u), u;
}
function ci(e) {
  return e[0] !== "$" && !Ul(e);
}
const La = (e) => e === "_" || e === "_ctx" || e === "$stable", Fa = (e) => Ce(e) ? e.map(Vt) : [Vt(e)], Pu = (e, t, l) => {
  if (t._n)
    return t;
  const n = re((...a) => Fa(t(...a)), l);
  return n._c = !1, n;
}, Fs = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (La(a)) continue;
    const i = e[a];
    if (Se(i))
      t[a] = Pu(a, i, n);
    else if (i != null) {
      const s = Fa(i);
      t[a] = () => s;
    }
  }
}, Bs = (e, t) => {
  const l = Fa(t);
  e.slots.default = () => l;
}, zs = (e, t, l) => {
  for (const n in t)
    (l || !La(n)) && (e[n] = t[n]);
}, Eu = (e, t, l) => {
  const n = e.slots = js();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (zs(n, t, l), l && Xi(n, "_", a, !0)) : Fs(t, n);
  } else t && Bs(e, t);
}, Ou = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Pe;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : zs(a, t, l) : (i = !t.$stable, Fs(t, a)), s = t;
  } else t && (Bs(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !La(o) && s[o] == null && delete a[o];
}, at = Wu;
function Uu(e) {
  return Au(e);
}
function Au(e, t) {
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
    parentNode: p,
    nextSibling: h,
    setScopeId: y = It,
    insertStaticContent: g
  } = e, b = ($, P, N, S = null, O = null, A = null, X = void 0, q = null, le = !!P.dynamicChildren) => {
    if ($ === P)
      return;
    $ && !Pl($, P) && (S = Ae($), $e($, O, A, !0), $ = null), P.patchFlag === -2 && (le = !1, P.dynamicChildren = null);
    const { type: Z, ref: ve, shapeFlag: D } = P;
    switch (Z) {
      case Fn:
        k($, P, N, S);
        break;
      case Ft:
        C($, P, N, S);
        break;
      case cn:
        $ == null && E(P, N, S, X);
        break;
      case F:
        W(
          $,
          P,
          N,
          S,
          O,
          A,
          X,
          q,
          le
        );
        break;
      default:
        D & 1 ? B(
          $,
          P,
          N,
          S,
          O,
          A,
          X,
          q,
          le
        ) : D & 6 ? G(
          $,
          P,
          N,
          S,
          O,
          A,
          X,
          q,
          le
        ) : (D & 64 || D & 128) && Z.process(
          $,
          P,
          N,
          S,
          O,
          A,
          X,
          q,
          le,
          ze
        );
    }
    ve != null && O ? Nl(ve, $ && $.ref, A, P || $, !P) : ve == null && $ && $.ref != null && Nl($.ref, null, A, $, !0);
  }, k = ($, P, N, S) => {
    if ($ == null)
      n(
        P.el = o(P.children),
        N,
        S
      );
    else {
      const O = P.el = $.el;
      P.children !== $.children && u(O, P.children);
    }
  }, C = ($, P, N, S) => {
    $ == null ? n(
      P.el = r(P.children || ""),
      N,
      S
    ) : P.el = $.el;
  }, E = ($, P, N, S) => {
    [$.el, $.anchor] = g(
      $.children,
      P,
      N,
      S,
      $.el,
      $.anchor
    );
  }, R = ({ el: $, anchor: P }, N, S) => {
    let O;
    for (; $ && $ !== P; )
      O = h($), n($, N, S), $ = O;
    n(P, N, S);
  }, x = ({ el: $, anchor: P }) => {
    let N;
    for (; $ && $ !== P; )
      N = h($), a($), $ = N;
    a(P);
  }, B = ($, P, N, S, O, A, X, q, le) => {
    P.type === "svg" ? X = "svg" : P.type === "math" && (X = "mathml"), $ == null ? K(
      P,
      N,
      S,
      O,
      A,
      X,
      q,
      le
    ) : _(
      $,
      P,
      O,
      A,
      X,
      q,
      le
    );
  }, K = ($, P, N, S, O, A, X, q) => {
    let le, Z;
    const { props: ve, shapeFlag: D, transition: me, dirs: ke } = $;
    if (le = $.el = s(
      $.type,
      A,
      ve && ve.is,
      ve
    ), D & 8 ? c(le, $.children) : D & 16 && oe(
      $.children,
      le,
      null,
      S,
      O,
      Qn($, A),
      X,
      q
    ), ke && ll($, null, S, "created"), J(le, $, $.scopeId, X, S), ve) {
      for (const Ue in ve)
        Ue !== "value" && !Ul(Ue) && i(le, Ue, null, ve[Ue], A, S);
      "value" in ve && i(le, "value", null, ve.value, A), (Z = ve.onVnodeBeforeMount) && St(Z, S, $);
    }
    ke && ll($, null, S, "beforeMount");
    const xe = Mu(O, me);
    xe && me.beforeEnter(le), n(le, P, N), ((Z = ve && ve.onVnodeMounted) || xe || ke) && at(() => {
      Z && St(Z, S, $), xe && me.enter(le), ke && ll($, null, S, "mounted");
    }, O);
  }, J = ($, P, N, S, O) => {
    if (N && y($, N), S)
      for (let A = 0; A < S.length; A++)
        y($, S[A]);
    if (O) {
      let A = O.subTree;
      if (P === A || Gs(A.type) && (A.ssContent === P || A.ssFallback === P)) {
        const X = O.vnode;
        J(
          $,
          X,
          X.scopeId,
          X.slotScopeIds,
          O.parent
        );
      }
    }
  }, oe = ($, P, N, S, O, A, X, q, le = 0) => {
    for (let Z = le; Z < $.length; Z++) {
      const ve = $[Z] = q ? Wt($[Z]) : Vt($[Z]);
      b(
        null,
        ve,
        P,
        N,
        S,
        O,
        A,
        X,
        q
      );
    }
  }, _ = ($, P, N, S, O, A, X) => {
    const q = P.el = $.el;
    let { patchFlag: le, dynamicChildren: Z, dirs: ve } = P;
    le |= $.patchFlag & 16;
    const D = $.props || Pe, me = P.props || Pe;
    let ke;
    if (N && nl(N, !1), (ke = me.onVnodeBeforeUpdate) && St(ke, N, P, $), ve && ll(P, $, N, "beforeUpdate"), N && nl(N, !0), (D.innerHTML && me.innerHTML == null || D.textContent && me.textContent == null) && c(q, ""), Z ? ue(
      $.dynamicChildren,
      Z,
      q,
      N,
      S,
      Qn(P, O),
      A
    ) : X || w(
      $,
      P,
      q,
      null,
      N,
      S,
      Qn(P, O),
      A,
      !1
    ), le > 0) {
      if (le & 16)
        ie(q, D, me, N, O);
      else if (le & 2 && D.class !== me.class && i(q, "class", null, me.class, O), le & 4 && i(q, "style", D.style, me.style, O), le & 8) {
        const xe = P.dynamicProps;
        for (let Ue = 0; Ue < xe.length; Ue++) {
          const Ie = xe[Ue], te = D[Ie], H = me[Ie];
          (H !== te || Ie === "value") && i(q, Ie, te, H, O, N);
        }
      }
      le & 1 && $.children !== P.children && c(q, P.children);
    } else !X && Z == null && ie(q, D, me, N, O);
    ((ke = me.onVnodeUpdated) || ve) && at(() => {
      ke && St(ke, N, P, $), ve && ll(P, $, N, "updated");
    }, S);
  }, ue = ($, P, N, S, O, A, X) => {
    for (let q = 0; q < P.length; q++) {
      const le = $[q], Z = P[q], ve = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        le.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (le.type === F || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Pl(le, Z) || // - In the case of a component, it could contain anything.
        le.shapeFlag & 198) ? p(le.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          N
        )
      );
      b(
        le,
        Z,
        ve,
        null,
        S,
        O,
        A,
        X,
        !0
      );
    }
  }, ie = ($, P, N, S, O) => {
    if (P !== N) {
      if (P !== Pe)
        for (const A in P)
          !Ul(A) && !(A in N) && i(
            $,
            A,
            P[A],
            null,
            O,
            S
          );
      for (const A in N) {
        if (Ul(A)) continue;
        const X = N[A], q = P[A];
        X !== q && A !== "value" && i($, A, q, X, O, S);
      }
      "value" in N && i($, "value", P.value, N.value, O);
    }
  }, W = ($, P, N, S, O, A, X, q, le) => {
    const Z = P.el = $ ? $.el : o(""), ve = P.anchor = $ ? $.anchor : o("");
    let { patchFlag: D, dynamicChildren: me, slotScopeIds: ke } = P;
    ke && (q = q ? q.concat(ke) : ke), $ == null ? (n(Z, N, S), n(ve, N, S), oe(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      P.children || [],
      N,
      ve,
      O,
      A,
      X,
      q,
      le
    )) : D > 0 && D & 64 && me && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    $.dynamicChildren ? (ue(
      $.dynamicChildren,
      me,
      N,
      O,
      A,
      X,
      q
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (P.key != null || O && P === O.subTree) && Ba(
      $,
      P,
      !0
      /* shallow */
    )) : w(
      $,
      P,
      N,
      ve,
      O,
      A,
      X,
      q,
      le
    );
  }, G = ($, P, N, S, O, A, X, q, le) => {
    P.slotScopeIds = q, $ == null ? P.shapeFlag & 512 ? O.ctx.activate(
      P,
      N,
      S,
      X,
      le
    ) : Q(
      P,
      N,
      S,
      O,
      A,
      X,
      le
    ) : Y($, P, le);
  }, Q = ($, P, N, S, O, A, X) => {
    const q = $.component = _u(
      $,
      S,
      O
    );
    if (Ss($) && (q.ctx.renderer = ze), er(q, !1, X), q.asyncDep) {
      if (O && O.registerDep(q, z, X), !$.el) {
        const le = q.subTree = L(Ft);
        C(null, le, P, N), $.placeholder = le.el;
      }
    } else
      z(
        q,
        $,
        P,
        N,
        O,
        A,
        X
      );
  }, Y = ($, P, N) => {
    const S = P.component = $.component;
    if (Hu($, P, N))
      if (S.asyncDep && !S.asyncResolved) {
        pe(S, P, N);
        return;
      } else
        S.next = P, S.update();
    else
      P.el = $.el, S.vnode = P;
  }, z = ($, P, N, S, O, A, X) => {
    const q = () => {
      if ($.isMounted) {
        let { next: D, bu: me, u: ke, parent: xe, vnode: Ue } = $;
        {
          const be = Hs($);
          if (be) {
            D && (D.el = Ue.el, pe($, D, X)), be.asyncDep.then(() => {
              $.isUnmounted || q();
            });
            return;
          }
        }
        let Ie = D, te;
        nl($, !1), D ? (D.el = Ue.el, pe($, D, X)) : D = Ue, me && un(me), (te = D.props && D.props.onVnodeBeforeUpdate) && St(te, xe, D, Ue), nl($, !0);
        const H = vi($), M = $.subTree;
        $.subTree = H, b(
          M,
          H,
          // parent may have changed if it's in a teleport
          p(M.el),
          // anchor may have changed if it's in a fragment
          Ae(M),
          $,
          O,
          A
        ), D.el = H.el, Ie === null && Ku($, H.el), ke && at(ke, O), (te = D.props && D.props.onVnodeUpdated) && at(
          () => St(te, xe, D, Ue),
          O
        );
      } else {
        let D;
        const { el: me, props: ke } = P, { bm: xe, m: Ue, parent: Ie, root: te, type: H } = $, M = wl(P);
        nl($, !1), xe && un(xe), !M && (D = ke && ke.onVnodeBeforeMount) && St(D, Ie, P), nl($, !0);
        {
          te.ce && // @ts-expect-error _def is private
          te.ce._def.shadowRoot !== !1 && te.ce._injectChildStyle(H);
          const be = $.subTree = vi($);
          b(
            null,
            be,
            N,
            S,
            $,
            O,
            A
          ), P.el = be.el;
        }
        if (Ue && at(Ue, O), !M && (D = ke && ke.onVnodeMounted)) {
          const be = P;
          at(
            () => St(D, Ie, be),
            O
          );
        }
        (P.shapeFlag & 256 || Ie && wl(Ie.vnode) && Ie.vnode.shapeFlag & 256) && $.a && at($.a, O), $.isMounted = !0, P = N = S = null;
      }
    };
    $.scope.on();
    const le = $.effect = new _i(q);
    $.scope.off();
    const Z = $.update = le.run.bind(le), ve = $.job = le.runIfDirty.bind(le);
    ve.i = $, ve.id = $.uid, le.scheduler = () => ja(ve), nl($, !0), Z();
  }, pe = ($, P, N) => {
    P.component = $;
    const S = $.vnode.props;
    $.vnode = P, $.next = null, Iu($, P.props, S, N), Ou($, P.children, N), qt(), li($), Lt();
  }, w = ($, P, N, S, O, A, X, q, le = !1) => {
    const Z = $ && $.children, ve = $ ? $.shapeFlag : 0, D = P.children, { patchFlag: me, shapeFlag: ke } = P;
    if (me > 0) {
      if (me & 128) {
        V(
          Z,
          D,
          N,
          S,
          O,
          A,
          X,
          q,
          le
        );
        return;
      } else if (me & 256) {
        I(
          Z,
          D,
          N,
          S,
          O,
          A,
          X,
          q,
          le
        );
        return;
      }
    }
    ke & 8 ? (ve & 16 && ae(Z, O, A), D !== Z && c(N, D)) : ve & 16 ? ke & 16 ? V(
      Z,
      D,
      N,
      S,
      O,
      A,
      X,
      q,
      le
    ) : ae(Z, O, A, !0) : (ve & 8 && c(N, ""), ke & 16 && oe(
      D,
      N,
      S,
      O,
      A,
      X,
      q,
      le
    ));
  }, I = ($, P, N, S, O, A, X, q, le) => {
    $ = $ || gl, P = P || gl;
    const Z = $.length, ve = P.length, D = Math.min(Z, ve);
    let me;
    for (me = 0; me < D; me++) {
      const ke = P[me] = le ? Wt(P[me]) : Vt(P[me]);
      b(
        $[me],
        ke,
        N,
        null,
        O,
        A,
        X,
        q,
        le
      );
    }
    Z > ve ? ae(
      $,
      O,
      A,
      !0,
      !1,
      D
    ) : oe(
      P,
      N,
      S,
      O,
      A,
      X,
      q,
      le,
      D
    );
  }, V = ($, P, N, S, O, A, X, q, le) => {
    let Z = 0;
    const ve = P.length;
    let D = $.length - 1, me = ve - 1;
    for (; Z <= D && Z <= me; ) {
      const ke = $[Z], xe = P[Z] = le ? Wt(P[Z]) : Vt(P[Z]);
      if (Pl(ke, xe))
        b(
          ke,
          xe,
          N,
          null,
          O,
          A,
          X,
          q,
          le
        );
      else
        break;
      Z++;
    }
    for (; Z <= D && Z <= me; ) {
      const ke = $[D], xe = P[me] = le ? Wt(P[me]) : Vt(P[me]);
      if (Pl(ke, xe))
        b(
          ke,
          xe,
          N,
          null,
          O,
          A,
          X,
          q,
          le
        );
      else
        break;
      D--, me--;
    }
    if (Z > D) {
      if (Z <= me) {
        const ke = me + 1, xe = ke < ve ? P[ke].el : S;
        for (; Z <= me; )
          b(
            null,
            P[Z] = le ? Wt(P[Z]) : Vt(P[Z]),
            N,
            xe,
            O,
            A,
            X,
            q,
            le
          ), Z++;
      }
    } else if (Z > me)
      for (; Z <= D; )
        $e($[Z], O, A, !0), Z++;
    else {
      const ke = Z, xe = Z, Ue = /* @__PURE__ */ new Map();
      for (Z = xe; Z <= me; Z++) {
        const De = P[Z] = le ? Wt(P[Z]) : Vt(P[Z]);
        De.key != null && Ue.set(De.key, Z);
      }
      let Ie, te = 0;
      const H = me - xe + 1;
      let M = !1, be = 0;
      const We = new Array(H);
      for (Z = 0; Z < H; Z++) We[Z] = 0;
      for (Z = ke; Z <= D; Z++) {
        const De = $[Z];
        if (te >= H) {
          $e(De, O, A, !0);
          continue;
        }
        let Je;
        if (De.key != null)
          Je = Ue.get(De.key);
        else
          for (Ie = xe; Ie <= me; Ie++)
            if (We[Ie - xe] === 0 && Pl(De, P[Ie])) {
              Je = Ie;
              break;
            }
        Je === void 0 ? $e(De, O, A, !0) : (We[Je - xe] = Z + 1, Je >= be ? be = Je : M = !0, b(
          De,
          P[Je],
          N,
          null,
          O,
          A,
          X,
          q,
          le
        ), te++);
      }
      const Et = M ? Ru(We) : gl;
      for (Ie = Et.length - 1, Z = H - 1; Z >= 0; Z--) {
        const De = xe + Z, Je = P[De], Ya = P[De + 1], Za = De + 1 < ve ? (
          // #13559, fallback to el placeholder for unresolved async component
          Ya.el || Ya.placeholder
        ) : S;
        We[Z] === 0 ? b(
          null,
          Je,
          N,
          Za,
          O,
          A,
          X,
          q,
          le
        ) : M && (Ie < 0 || Z !== Et[Ie] ? se(Je, N, Za, 2) : Ie--);
      }
    }
  }, se = ($, P, N, S, O = null) => {
    const { el: A, type: X, transition: q, children: le, shapeFlag: Z } = $;
    if (Z & 6) {
      se($.component.subTree, P, N, S);
      return;
    }
    if (Z & 128) {
      $.suspense.move(P, N, S);
      return;
    }
    if (Z & 64) {
      X.move($, P, N, ze);
      return;
    }
    if (X === F) {
      n(A, P, N);
      for (let D = 0; D < le.length; D++)
        se(le[D], P, N, S);
      n($.anchor, P, N);
      return;
    }
    if (X === cn) {
      R($, P, N);
      return;
    }
    if (S !== 2 && Z & 1 && q)
      if (S === 0)
        q.beforeEnter(A), n(A, P, N), at(() => q.enter(A), O);
      else {
        const { leave: D, delayLeave: me, afterLeave: ke } = q, xe = () => {
          $.ctx.isUnmounted ? a(A) : n(A, P, N);
        }, Ue = () => {
          A._isLeaving && A[ou](
            !0
            /* cancelled */
          ), D(A, () => {
            xe(), ke && ke();
          });
        };
        me ? me(A, xe, Ue) : Ue();
      }
    else
      n(A, P, N);
  }, $e = ($, P, N, S = !1, O = !1) => {
    const {
      type: A,
      props: X,
      ref: q,
      children: le,
      dynamicChildren: Z,
      shapeFlag: ve,
      patchFlag: D,
      dirs: me,
      cacheIndex: ke
    } = $;
    if (D === -2 && (O = !1), q != null && (qt(), Nl(q, null, N, $, !0), Lt()), ke != null && (P.renderCache[ke] = void 0), ve & 256) {
      P.ctx.deactivate($);
      return;
    }
    const xe = ve & 1 && me, Ue = !wl($);
    let Ie;
    if (Ue && (Ie = X && X.onVnodeBeforeUnmount) && St(Ie, P, $), ve & 6)
      j($.component, N, S);
    else {
      if (ve & 128) {
        $.suspense.unmount(N, S);
        return;
      }
      xe && ll($, null, P, "beforeUnmount"), ve & 64 ? $.type.remove(
        $,
        P,
        N,
        ze,
        S
      ) : Z && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !Z.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (A !== F || D > 0 && D & 64) ? ae(
        Z,
        P,
        N,
        !1,
        !0
      ) : (A === F && D & 384 || !O && ve & 16) && ae(le, P, N), S && je($);
    }
    (Ue && (Ie = X && X.onVnodeUnmounted) || xe) && at(() => {
      Ie && St(Ie, P, $), xe && ll($, null, P, "unmounted");
    }, N);
  }, je = ($) => {
    const { type: P, el: N, anchor: S, transition: O } = $;
    if (P === F) {
      he(N, S);
      return;
    }
    if (P === cn) {
      x($);
      return;
    }
    const A = () => {
      a(N), O && !O.persisted && O.afterLeave && O.afterLeave();
    };
    if ($.shapeFlag & 1 && O && !O.persisted) {
      const { leave: X, delayLeave: q } = O, le = () => X(N, A);
      q ? q($.el, A, le) : le();
    } else
      A();
  }, he = ($, P) => {
    let N;
    for (; $ !== P; )
      N = h($), a($), $ = N;
    a(P);
  }, j = ($, P, N) => {
    const { bum: S, scope: O, job: A, subTree: X, um: q, m: le, a: Z } = $;
    fi(le), fi(Z), S && un(S), O.stop(), A && (A.flags |= 8, $e(X, $, P, N)), q && at(q, P), at(() => {
      $.isUnmounted = !0;
    }, P);
  }, ae = ($, P, N, S = !1, O = !1, A = 0) => {
    for (let X = A; X < $.length; X++)
      $e($[X], P, N, S, O);
  }, Ae = ($) => {
    if ($.shapeFlag & 6)
      return Ae($.component.subTree);
    if ($.shapeFlag & 128)
      return $.suspense.next();
    const P = h($.anchor || $.el), N = P && P[ks];
    return N ? h(N) : P;
  };
  let Me = !1;
  const gt = ($, P, N) => {
    $ == null ? P._vnode && $e(P._vnode, null, null, !0) : b(
      P._vnode || null,
      $,
      P,
      null,
      null,
      null,
      N
    ), P._vnode = $, Me || (Me = !0, li(), gs(), Me = !1);
  }, ze = {
    p: b,
    um: $e,
    m: se,
    r: je,
    mt: Q,
    mc: oe,
    pc: w,
    pbc: ue,
    n: Ae,
    o: e
  };
  return {
    render: gt,
    hydrate: void 0,
    createApp: Su(gt)
  };
}
function Qn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function nl({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Mu(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ba(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (Ce(n) && Ce(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = Wt(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && Ba(s, o)), o.type === Fn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === Ft && !o.el && (o.el = s.el);
    }
}
function Ru(e) {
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
function Hs(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Hs(t);
}
function fi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Nu = Symbol.for("v-scx"), ju = () => dn(Nu);
function Du(e, t) {
  return za(
    e,
    null,
    { flush: "sync" }
  );
}
function Re(e, t, l) {
  return za(e, t, l);
}
function za(e, t, l = Pe) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = et({}, l), r = t && n || !t && i !== "post";
  let u;
  if (Kl) {
    if (i === "sync") {
      const y = ju();
      u = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!r) {
      const y = () => {
      };
      return y.stop = It, y.resume = It, y.pause = It, y;
    }
  }
  const c = lt;
  o.call = (y, g, b) => Tt(y, c, g, b);
  let p = !1;
  i === "post" ? o.scheduler = (y) => {
    at(y, c && c.suspense);
  } : i !== "sync" && (p = !0, o.scheduler = (y, g) => {
    g ? y() : ja(y);
  }), o.augmentJob = (y) => {
    t && (y.flags |= 4), p && (y.flags |= 2, c && (y.id = c.uid, y.i = c));
  };
  const h = eu(e, t, o);
  return Kl && (u ? u.push(h) : r && h()), h;
}
function qu(e, t, l) {
  const n = this.proxy, a = Ke(e) ? e.includes(".") ? Ks(n, e) : () => n[e] : e.bind(n, n);
  let i;
  Se(t) ? i = t : (i = t.handler, l = t);
  const s = Zl(this), o = za(a, i.bind(n), l);
  return s(), o;
}
function Ks(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function kt(e, t, l = Pe) {
  const n = Ka(), a = pt(t), i = zt(t), s = Ws(e, a), o = Yo((r, u) => {
    let c, p = Pe, h;
    return Du(() => {
      const y = e[a];
      dt(c, y) && (c = y, u());
    }), {
      get() {
        return r(), l.get ? l.get(c) : c;
      },
      set(y) {
        const g = l.set ? l.set(y) : y;
        if (!dt(g, c) && !(p !== Pe && dt(y, p)))
          return;
        const b = n.vnode.props;
        b && // check if parent has passed v-model
        (t in b || a in b || i in b) && (`onUpdate:${t}` in b || `onUpdate:${a}` in b || `onUpdate:${i}` in b) || (c = y, u()), n.emit(`update:${t}`, g), dt(y, g) && dt(y, p) && !dt(g, h) && u(), p = y, h = g;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let r = 0;
    return {
      next() {
        return r < 2 ? { value: r++ ? s || Pe : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Ws = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${pt(t)}Modifiers`] || e[`${zt(t)}Modifiers`];
function Lu(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Pe;
  let a = l;
  const i = t.startsWith("update:"), s = i && Ws(n, t.slice(7));
  s && (s.trim && (a = l.map((c) => Ke(c) ? c.trim() : c)), s.number && (a = l.map(mn)));
  let o, r = n[o = Wn(t)] || // also try camelCase event handler (#2249)
  n[o = Wn(pt(t))];
  !r && i && (r = n[o = Wn(zt(t))]), r && Tt(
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
    e.emitted[o] = !0, Tt(
      u,
      e,
      6,
      a
    );
  }
}
const Fu = /* @__PURE__ */ new WeakMap();
function Js(e, t, l = !1) {
  const n = l ? Fu : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!Se(e)) {
    const r = (u) => {
      const c = Js(u, t, !0);
      c && (o = !0, et(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  return !i && !o ? (Ne(e) && n.set(e, null), null) : (Ce(i) ? i.forEach((r) => s[r] = null) : et(s, i), Ne(e) && n.set(e, s), s);
}
function Ln(e, t) {
  return !e || !Un(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Oe(e, t[0].toLowerCase() + t.slice(1)) || Oe(e, zt(t)) || Oe(e, t));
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
    props: p,
    data: h,
    setupState: y,
    ctx: g,
    inheritAttrs: b
  } = e, k = yn(e);
  let C, E;
  try {
    if (l.shapeFlag & 4) {
      const x = a || n, B = x;
      C = Vt(
        u.call(
          B,
          x,
          c,
          p,
          y,
          h,
          g
        )
      ), E = o;
    } else {
      const x = t;
      C = Vt(
        x.length > 1 ? x(
          p,
          { attrs: o, slots: s, emit: r }
        ) : x(
          p,
          null
        )
      ), E = t.props ? o : Bu(o);
    }
  } catch (x) {
    Dl.length = 0, Dn(x, e, 1), C = L(Ft);
  }
  let R = C;
  if (E && b !== !1) {
    const x = Object.keys(E), { shapeFlag: B } = R;
    x.length && B & 7 && (i && x.some(Va) && (E = zu(
      E,
      i
    )), R = $l(R, E, !1, !0));
  }
  return l.dirs && (R = $l(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(l.dirs) : l.dirs), l.transition && Da(R, l.transition), C = R, yn(k), C;
}
const Bu = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Un(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, zu = (e, t) => {
  const l = {};
  for (const n in e)
    (!Va(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function Hu(e, t, l) {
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
      for (let p = 0; p < c.length; p++) {
        const h = c[p];
        if (s[h] !== n[h] && !Ln(u, h))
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
function Ku({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const Gs = (e) => e.__isSuspense;
function Wu(e, t) {
  t && t.pendingBranch ? Ce(e) ? t.effects.push(...e) : t.effects.push(e) : nu(e);
}
const F = Symbol.for("v-fgt"), Fn = Symbol.for("v-txt"), Ft = Symbol.for("v-cmt"), cn = Symbol.for("v-stc"), Dl = [];
let mt = null;
function d(e = !1) {
  Dl.push(mt = e ? null : []);
}
function Ju() {
  Dl.pop(), mt = Dl[Dl.length - 1] || null;
}
let zl = 1;
function Cn(e, t = !1) {
  zl += e, e < 0 && mt && t && (mt.hasOnce = !0);
}
function Xs(e) {
  return e.dynamicChildren = zl > 0 ? mt || gl : null, Ju(), zl > 0 && mt && mt.push(e), e;
}
function f(e, t, l, n, a, i) {
  return Xs(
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
function ge(e, t, l, n, a) {
  return Xs(
    L(
      e,
      t,
      l,
      n,
      a,
      !0
    )
  );
}
function Hl(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Pl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ys = ({ key: e }) => e ?? null, fn = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? Ke(e) || _e(e) || Se(e) ? { i: Qe, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, n = 0, a = null, i = e === F ? 0 : 1, s = !1, o = !1) {
  const r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ys(t),
    ref: t && fn(t),
    scopeId: bs,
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
    ctx: Qe
  };
  return o ? (Ha(r, l), i & 128 && e.normalize(r)) : l && (r.shapeFlag |= Ke(l) ? 8 : 16), zl > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  mt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (r.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  r.patchFlag !== 32 && mt.push(r), r;
}
const L = Gu;
function Gu(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === Ps) && (e = Ft), Hl(e)) {
    const o = $l(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && Ha(o, l), zl > 0 && !i && mt && (o.shapeFlag & 6 ? mt[mt.indexOf(e)] = o : mt.push(o)), o.patchFlag = -2, o;
  }
  if (ir(e) && (e = e.__vccOpts), t) {
    t = Xu(t);
    let { class: o, style: r } = t;
    o && !Ke(o) && (t.class = He(o)), Ne(r) && (Na(r) && !Ce(r) && (r = et({}, r)), t.style = Gt(r));
  }
  const s = Ke(e) ? 1 : Gs(e) ? 128 : au(e) ? 64 : Ne(e) ? 4 : Se(e) ? 2 : 0;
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
function Xu(e) {
  return e ? Na(e) || Ds(e) ? et({}, e) : e : null;
}
function $l(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: r } = e, u = t ? Xt(a || {}, t) : a, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Ys(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? Ce(i) ? i.concat(fn(t)) : [i, fn(t)] : fn(t)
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
    patchFlag: t && e.type !== F ? s === -1 ? 16 : s | 16 : s,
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
    ssContent: e.ssContent && $l(e.ssContent),
    ssFallback: e.ssFallback && $l(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return r && n && Da(
    c,
    r.clone(c)
  ), c;
}
function ee(e = " ", t = 0) {
  return L(Fn, null, e, t);
}
function Yu(e, t) {
  const l = L(cn, null, e);
  return l.staticCount = t, l;
}
function U(e = "", t = !1) {
  return t ? (d(), ge(Ft, null, e)) : L(Ft, null, e);
}
function Vt(e) {
  return e == null || typeof e == "boolean" ? L(Ft) : Ce(e) ? L(
    F,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Hl(e) ? Wt(e) : L(Fn, null, String(e));
}
function Wt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : $l(e);
}
function Ha(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (Ce(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Ha(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !Ds(t) ? t._ctx = Qe : a === 3 && Qe && (Qe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Se(t) ? (t = { default: t, _ctx: Qe }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [ee(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function Xt(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = He([t.class, n.class]));
      else if (a === "style")
        t.style = Gt([t.style, n.style]);
      else if (Un(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !(Ce(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
      } else a !== "" && (t[a] = n[a]);
  }
  return t;
}
function St(e, t, l, n = null) {
  Tt(e, t, 7, [
    l,
    n
  ]);
}
const Zu = Rs();
let Qu = 0;
function _u(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || Zu, i = {
    uid: Qu++,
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
    scope: new xo(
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
    propsOptions: Ls(n, a),
    emitsOptions: Js(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Pe,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Pe,
    data: Pe,
    props: Pe,
    attrs: Pe,
    slots: Pe,
    refs: Pe,
    setupState: Pe,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Lu.bind(null, i), e.ce && e.ce(i), i;
}
let lt = null;
const Ka = () => lt || Qe;
let $n, pa;
{
  const e = Rn(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  $n = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => lt = l
  ), pa = t(
    "__VUE_SSR_SETTERS__",
    (l) => Kl = l
  );
}
const Zl = (e) => {
  const t = lt;
  return $n(e), e.scope.on(), () => {
    e.scope.off(), $n(t);
  };
}, hi = () => {
  lt && lt.scope.off(), $n(null);
};
function Zs(e) {
  return e.vnode.shapeFlag & 4;
}
let Kl = !1;
function er(e, t = !1, l = !1) {
  t && pa(t);
  const { props: n, children: a } = e.vnode, i = Zs(e);
  Vu(e, n, i, t), Eu(e, a, l || t);
  const s = i ? tr(e, t) : void 0;
  return t && pa(!1), s;
}
function tr(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, gu);
  const { setup: n } = l;
  if (n) {
    qt();
    const a = e.setupContext = n.length > 1 ? nr(e) : null, i = Zl(e), s = Xl(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = Wi(s);
    if (Lt(), i(), (o || e.sp) && !wl(e) && $s(e), o) {
      if (s.then(hi, hi), t)
        return s.then((r) => {
          pi(e, r);
        }).catch((r) => {
          Dn(r, e, 0);
        });
      e.asyncDep = s;
    } else
      pi(e, s);
  } else
    Qs(e);
}
function pi(e, t, l) {
  Se(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ne(t) && (e.setupState = ms(t)), Qs(e);
}
function Qs(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || It);
  {
    const a = Zl(e);
    qt();
    try {
      yu(e);
    } finally {
      Lt(), a();
    }
  }
}
const lr = {
  get(e, t) {
    return tt(e, "get", ""), e[t];
  }
};
function nr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, lr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Bn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ms(Wo(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in jl)
        return jl[l](e);
    },
    has(t, l) {
      return l in t || l in jl;
    }
  })) : e.proxy;
}
function ar(e, t = !0) {
  return Se(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ir(e) {
  return Se(e) && "__vccOpts" in e;
}
const ce = (e, t) => Qo(e, t, Kl);
function fe(e, t, l) {
  try {
    Cn(-1);
    const n = arguments.length;
    return n === 2 ? Ne(t) && !Ce(t) ? Hl(t) ? L(e, null, [t]) : L(e, t) : L(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && Hl(l) && (l = [l]), L(e, t, l));
  } finally {
    Cn(1);
  }
}
const sr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ga;
const gi = typeof window < "u" && window.trustedTypes;
if (gi)
  try {
    ga = /* @__PURE__ */ gi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const _s = ga ? (e) => ga.createHTML(e) : (e) => e, or = "http://www.w3.org/2000/svg", ur = "http://www.w3.org/1998/Math/MathML", At = typeof document < "u" ? document : null, yi = At && /* @__PURE__ */ At.createElement("template"), rr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? At.createElementNS(or, e) : t === "mathml" ? At.createElementNS(ur, e) : l ? At.createElement(e, { is: l }) : At.createElement(e);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => At.createTextNode(e),
  createComment: (e) => At.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => At.querySelector(e),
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
      yi.innerHTML = _s(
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
}, dr = Symbol("_vtc");
function cr(e, t, l) {
  const n = e[dr];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const Sn = Symbol("_vod"), eo = Symbol("_vsh"), rl = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[Sn] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : El(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), El(e, !0), n.enter(e)) : n.leave(e, () => {
      El(e, !1);
    }) : El(e, t));
  },
  beforeUnmount(e, { value: t }) {
    El(e, t);
  }
};
function El(e, t) {
  e.style.display = t ? e[Sn] : "none", e[eo] = !t;
}
const fr = Symbol(""), vr = /(?:^|;)\s*display\s*:/;
function mr(e, t, l) {
  const n = e.style, a = Ke(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (Ke(t))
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
      const s = n[fr];
      s && (l += ";" + s), n.cssText = l, i = vr.test(l);
    }
  } else t && e.removeAttribute("style");
  Sn in e && (e[Sn] = i ? n.display : "", e[eo] && (n.display = "none"));
}
const bi = /\s*!important$/;
function vn(e, t, l) {
  if (Ce(l))
    l.forEach((n) => vn(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = hr(e, t);
    bi.test(l) ? e.setProperty(
      zt(n),
      l.replace(bi, ""),
      "important"
    ) : e[n] = l;
  }
}
const ki = ["Webkit", "Moz", "ms"], _n = {};
function hr(e, t) {
  const l = _n[t];
  if (l)
    return l;
  let n = pt(t);
  if (n !== "filter" && n in e)
    return _n[t] = n;
  n = Mn(n);
  for (let a = 0; a < ki.length; a++) {
    const i = ki[a] + n;
    if (i in e)
      return _n[t] = i;
  }
  return t;
}
const wi = "http://www.w3.org/1999/xlink";
function Ci(e, t, l, n, a, i = $o(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(wi, t.slice(6, t.length)) : e.setAttributeNS(wi, t, l) : l == null || i && !Yi(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : $t(l) ? String(l) : l
  );
}
function $i(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? _s(l) : l);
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
    o === "boolean" ? l = Yi(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(a || t);
}
function Nt(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function pr(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const Si = Symbol("_vei");
function gr(e, t, l, n, a = null) {
  const i = e[Si] || (e[Si] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, r] = yr(t);
    if (n) {
      const u = i[t] = wr(
        n,
        a
      );
      Nt(e, o, u, r);
    } else s && (pr(e, o, s, r), i[t] = void 0);
  }
}
const xi = /(?:Once|Passive|Capture)$/;
function yr(e) {
  let t;
  if (xi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(xi); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : zt(e.slice(2)), t];
}
let ea = 0;
const br = /* @__PURE__ */ Promise.resolve(), kr = () => ea || (br.then(() => ea = 0), ea = Date.now());
function wr(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    Tt(
      Cr(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = kr(), l;
}
function Cr(e, t) {
  if (Ce(t)) {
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
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, $r = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? cr(e, n, s) : t === "style" ? mr(e, l, n) : Un(t) ? Va(t) || gr(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Sr(e, t, n, s)) ? ($i(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ci(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ke(n)) ? $i(e, pt(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Ci(e, t, n, s));
};
function Sr(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Vi(t) && Se(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Vi(t) && Ke(l) ? !1 : t in e;
}
const Qt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ce(t) ? (l) => un(t, l) : t;
};
function xr(e) {
  e.target.composing = !0;
}
function Ii(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const bt = Symbol("_assign"), Te = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[bt] = Qt(a);
    const i = n || a.props && a.props.type === "number";
    Nt(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = mn(o)), e[bt](o);
    }), l && Nt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Nt(e, "compositionstart", xr), Nt(e, "compositionend", Ii), Nt(e, "change", Ii));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[bt] = Qt(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? mn(e.value) : e.value, r = t ?? "";
    o !== r && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === r) || (e.value = r));
  }
}, xn = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[bt] = Qt(l), Nt(e, "change", () => {
      const n = e._modelValue, a = Sl(e), i = e.checked, s = e[bt];
      if (Ce(n)) {
        const o = Pa(n, a), r = o !== -1;
        if (i && !r)
          s(n.concat(a));
        else if (!i && r) {
          const u = [...n];
          u.splice(o, 1), s(u);
        }
      } else if (Vl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(lo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Ti,
  beforeUpdate(e, t, l) {
    e[bt] = Qt(l), Ti(e, t, l);
  }
};
function Ti(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (Ce(t))
    a = Pa(t, n.props.value) > -1;
  else if (Vl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = dl(t, lo(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const to = {
  created(e, { value: t }, l) {
    e.checked = dl(t, l.props.value), e[bt] = Qt(l), Nt(e, "change", () => {
      e[bt](Sl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[bt] = Qt(n), t !== l && (e.checked = dl(t, n.props.value));
  }
}, Ge = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = Vl(t);
    Nt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? mn(Sl(s)) : Sl(s)
      );
      e[bt](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, Il(() => {
        e._assigning = !1;
      });
    }), e[bt] = Qt(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Pi(e, t);
  },
  beforeUpdate(e, t, l) {
    e[bt] = Qt(l);
  },
  updated(e, { value: t }) {
    e._assigning || Pi(e, t);
  }
};
function Pi(e, t) {
  const l = e.multiple, n = Ce(t);
  if (!(l && !n && !Vl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = Sl(s);
      if (l)
        if (n) {
          const r = typeof o;
          r === "string" || r === "number" ? s.selected = t.some((u) => String(u) === String(o)) : s.selected = Pa(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (dl(Sl(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Sl(e) {
  return "_value" in e ? e._value : e.value;
}
function lo(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const no = {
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
function Vr(e, t) {
  switch (e) {
    case "SELECT":
      return Ge;
    case "TEXTAREA":
      return Te;
    default:
      switch (t) {
        case "checkbox":
          return xn;
        case "radio":
          return to;
        default:
          return Te;
      }
  }
}
function an(e, t, l, n, a) {
  const s = Vr(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const Ir = ["ctrl", "shift", "alt", "meta"], Tr = {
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
  exact: (e, t) => Ir.some((l) => e[`${l}Key`] && !t.includes(l))
}, Ve = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = Tr[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, Pr = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, _t = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((a) => {
    if (!("key" in a))
      return;
    const i = zt(a.key);
    if (t.some(
      (s) => s === i || Pr[s] === i
    ))
      return e(a);
  }));
}, Er = /* @__PURE__ */ et({ patchProp: $r }, rr);
let Ei;
function Or() {
  return Ei || (Ei = Uu(Er));
}
const Wl = ((...e) => {
  const t = Or().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = Ar(n);
    if (!a) return;
    const i = t._component;
    !Se(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, Ur(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function Ur(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ar(e) {
  return Ke(e) ? document.querySelector(e) : e;
}
const Mr = ["aria-labelledby"], Rr = { class: "between" }, Nr = ["id"], el = {
  __name: "Overlay",
  props: /* @__PURE__ */ ot({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = kt(e, "modelValue"), l = T(), n = Yl();
    let a;
    return qa(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Re(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (d(), f("dialog", {
      ref_key: "el",
      ref: l,
      class: He(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": ne(n),
      onClose: s[2] || (s[2] = (o) => {
        var r;
        t.value = !1, (r = ne(a)) == null || r.focus();
      }),
      onClick: s[3] || (s[3] = Ve((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", Rr, [
          v("h2", { id: ne(n) }, m(e.title), 9, Nr),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = Ve((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = Ve(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        it(i.$slots, "default")
      ])
    ], 42, Mr));
  }
}, jr = {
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
}, ao = {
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
}, Jt = (e, t) => t(jr[e] || ao[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), Dr = {
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها"
};
function qr(e, t, l, n, a, i) {
  var o, r;
  const s = [];
  for (const [u, c] of Object.entries(e.paths))
    if (!(u.includes("/Me/") || u.startsWith("/my-") || u.includes("WalletTopUps") || u.includes("/Debug/") || u.includes("/Callback/") || u.startsWith("/callback/")) && !(t === "wishlist" && u !== "/admin/api/popular-wishes") && !(t === "identity" && !u.startsWith("/admin/api/sessions")) && !(t === "catalog" && !u.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && u !== "/checkout/api/moderation" || t === "ratings" && u !== "/checkout/api/ratings/pending") && !(t === "notification" && u !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(u)) && !(t === "integration" && !u.startsWith("/integration/")) && !(t === "payment" && u === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(u) || !a && u.startsWith("/signing-keys/"))))
      for (const [p, h] of Object.entries(c)) {
        if (!n && p !== "get") continue;
        const y = u.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((B) => !B.startsWith("{")), g = y[0], b = y.at(-1), k = {
          get: u.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[p], C = l(
          Dr[u] || (Oi[b] ? (["keys", "Preferences"].includes(b) ? k + " " : "") + Oi[b] : y.length > 1 ? k + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[b] || b) : k) + " " + (ao[g] || { api: "فروشگاه", media: "رسانه" }[g] || g),
          p.toUpperCase() + " · " + y.join(" / ")
        ), E = ((o = h.requestBody) == null ? void 0 : o.content) || {}, R = ya(e, ((r = E["application/json"]) == null ? void 0 : r.schema) || {}), x = (h.parameters || []).filter(
          (B) => ["path", "query"].includes(B.in) && !(u === "/tickets/search" && B.name === "preview")
        );
        s.push({
          title: C,
          method: p,
          path: u,
          resource: g,
          params: x,
          schema: R,
          binary: !!h.requestBody && !E["application/json"],
          key: p + " " + u
        });
      }
  return s;
}
function ya(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function Vn(e) {
  return Array.isArray(e) ? e.map(Vn) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, Vn(l)])
  ) : e;
}
async function Xe(e, t = "get", l) {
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
const Lr = ["title", "disabled"], Fr = ["src"], Br = {
  key: 1,
  class: "avatar"
}, zr = { key: 0 }, Hr = { class: "portrait-editor" }, Kr = ["src"], Wr = ["disabled"], Jr = ["disabled"], Gr = {
  key: 0,
  role: "alert"
}, Xr = ["disabled"], ta = "/admin/api/me", Yr = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = T(), l = T({}), n = T(!1), a = T(!1), i = T("");
    ft(async () => {
      try {
        t.value = await Xe(ta);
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
        const p = document.createElement("canvas"), h = Math.min(c.width, c.height);
        p.width = p.height = 256;
        const y = p.getContext("2d");
        y.fillStyle = "#fff", y.fillRect(0, 0, 256, 256), y.drawImage(c, (c.width - h) / 2, (c.height - h) / 2, h, h, 0, 0, 256, 256), l.value.portrait = p.toDataURL("image/jpeg", 0.88).split(",")[1];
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
          l.value.portrait !== t.value.portrait && (r.portrait = l.value.portrait), await Xe(ta, "put", r), t.value = await Xe(ta), n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (r, u) => {
      var c, p, h, y, g;
      return d(), f(F, null, [
        v("button", {
          class: "profile-button",
          title: i.value || e.t("نمایهٔ من", "My profile"),
          disabled: !t.value,
          onClick: u[0] || (u[0] = (b) => {
            l.value = { ...t.value }, i.value = "", n.value = !0;
          })
        }, [
          (c = t.value) != null && c.portrait ? (d(), f("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, Fr)) : (d(), f("span", Br, m(((h = (p = t.value) == null ? void 0 : p.name) == null ? void 0 : h.slice(0, 1)) || (e.owner ? "م" : "ه")), 1)),
          v("span", null, [
            v("b", null, m(((y = t.value) == null ? void 0 : y.name) || (e.owner ? e.t("مدیر فروشگاه", "Owner") : e.t("همکار", "Staff"))), 1),
            (g = t.value) != null && g.phone ? (d(), f("bdi", zr, m(t.value.phone), 1)) : U("", !0)
          ])
        ], 8, Lr),
        L(el, {
          modelValue: n.value,
          "onUpdate:modelValue": u[5] || (u[5] = (b) => n.value = b),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: re(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: Ve(o, ["prevent"])
            }, [
              v("div", Hr, [
                l.value.portrait ? (d(), f("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, Kr)) : U("", !0),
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
                  onClick: u[1] || (u[1] = (b) => r.$refs.photoInput.click())
                }, m(e.t("انتخاب عکس", "Choose photo")), 9, Wr),
                l.value.portrait ? (d(), f("button", {
                  key: 1,
                  type: "button",
                  disabled: a.value,
                  onClick: u[2] || (u[2] = (b) => l.value.portrait = "")
                }, m(e.t("حذف عکس", "Remove photo")), 9, Jr)) : U("", !0)
              ]),
              v("label", null, [
                ee(m(e.t("نام و نام خانوادگی", "Full name")), 1),
                ye(v("input", {
                  "onUpdate:modelValue": u[3] || (u[3] = (b) => l.value.name = b),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [Te, l.value.name]
                ])
              ]),
              v("label", null, [
                ee(m(e.t("شماره تماس", "Phone")), 1),
                ye(v("input", {
                  "onUpdate:modelValue": u[4] || (u[4] = (b) => l.value.phone = b),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [Te, l.value.phone]
                ])
              ]),
              i.value ? (d(), f("p", Gr, m(i.value), 1)) : U("", !0),
              v("button", { disabled: a.value }, m(e.t("ذخیره", "Save")), 9, Xr)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function ct(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Zr = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function Qr(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((h) => h.hash !== "#overview"));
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
    var y, g;
    const h = ct(t.value);
    for (const b of a) b.hidden = !ct(b.textContent + " " + b.hash + (b.hash === "#support" ? " تیکت" : "") + " " + (((g = (y = b.closest("details")) == null ? void 0 : y.querySelector("summary")) == null ? void 0 : g.textContent) || "")).includes(h);
    for (const b of i)
      b.hidden = !b.querySelector("a:not([hidden])"), b.open = h ? !b.hidden : !!o[b.dataset.group] || !!b.querySelector("[aria-current]");
    c.textContent = a.some((b) => !b.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [h, y, g] of [...Zr, ["سایر", "Other", ""]]) {
    const b = [...s].filter((B) => !g || g.split(" ").includes(B.hash.slice(1)));
    if (!b.length) continue;
    const k = document.createElement("details"), C = document.createElement("summary");
    k.dataset.group = y, C.textContent = l(h, y);
    const E = document.createElement("small");
    E.className = "nav-count", E.textContent = b.length.toLocaleString(document.documentElement.lang), C.append(E), k.append(C);
    const R = /* @__PURE__ */ new Map(), x = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const B of b) {
      const K = B.dataset.module || "";
      if (y === "Locations" || !x[K] || b.filter((J) => J.dataset.module === K).length < 2) {
        k.append(B);
        continue;
      }
      if (!R.has(K)) {
        const J = document.createElement("details"), oe = document.createElement("summary");
        J.dataset.group = y + "-" + K, oe.textContent = x[K], J.append(oe), k.append(J), R.set(K, J), i.push(J), J.open = o[J.dataset.group] ?? !0, o[J.dataset.group] = J.open, oe.addEventListener("click", () => {
          t.value || (o[J.dataset.group] = !J.open, r());
        });
      }
      R.get(K).append(B);
    }
    for (const B of b) s.delete(B);
    k.open = o[y] ?? i.length === 0, o[y] = k.open, C.addEventListener("click", () => {
      ct(t.value) || (o[y] = !k.open, r());
    }), i.push(k), e.append(k);
  }
  const c = document.createElement("span");
  c.className = "search-empty", c.setAttribute("role", "status"), e.append(c);
  const p = () => {
    t.value = "", u();
  };
  t.addEventListener("input", u), t.addEventListener("keydown", (h) => {
    var y;
    h.isComposing || (h.key === "Escape" && p(), h.key === "Enter" && ((y = e.querySelector("a:not([hidden])")) == null || y.click()));
  });
  for (const h of a) h.addEventListener("click", p);
  return function(y) {
    var g;
    for (const b of a)
      if (b.hash === y) {
        b.setAttribute("aria-current", "page");
        const k = b.closest("details");
        if (k) {
          k.open = !0;
          const C = (g = k.parentElement) == null ? void 0 : g.closest("details");
          C && (C.open = !0);
        }
        e.clientHeight && (e.scrollTop += b.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else b.removeAttribute("aria-current");
  };
}
const _r = ["for"], ed = { class: "ck-entry" }, td = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], ld = ["disabled"], nd = ["aria-label", "disabled"], ad = ["aria-label", "aria-multiselectable", "aria-busy", "id"], id = ["role", "aria-label"], sd = { key: 0 }, od = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], ud = { "aria-hidden": "true" }, rd = {
  key: 0,
  role: "status"
}, dd = {
  key: 0,
  class: "ck-chips"
}, cd = ["disabled", "aria-label", "onClick"], fd = {
  key: 1,
  "aria-live": "polite"
}, jt = {
  __name: "ComboBox",
  props: /* @__PURE__ */ ot({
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
  emits: /* @__PURE__ */ ot(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = kt(e, "modelValue"), a = t, i = Yl(), s = T(), o = T(), r = T(!1), u = T(""), c = T(-1), p = ce(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), h = ce(
      () => l.options.map(
        (W) => typeof W == "string" ? { value: W, label: W } : W
      )
    ), y = ce(
      () => new Map(h.value.map((W) => [W.value, W.label]))
    ), g = ce(
      () => h.value.map((W) => {
        const G = l.grouped ? W.group || "سایر" : "";
        return {
          item: W,
          key: G,
          term: ct(W.label + " " + G + " " + (W.keywords || ""))
        };
      })
    ), b = ce(() => {
      const W = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const G = ct(u.value);
      for (const { item: Y, key: z, term: pe } of g.value)
        pe.includes(G) && (W.has(z) || W.set(z, []), W.get(z).push(Y));
      let Q = 0;
      return Array.from(W, ([Y, z]) => ({
        name: Y,
        rows: z.map((pe) => ({ ...pe, index: Q++ }))
      }));
    }), k = ce(() => b.value.flatMap((W) => W.rows)), C = (W) => p.value.includes(W.value), E = (W) => W.disabled || !C(W) && l.multiple && l.max != null && p.value.length >= l.max, R = ce(() => k.value.filter((W) => !E(W)));
    function x(W) {
      c.value = W, Il(
        () => {
          var G, Q;
          return (Q = (G = s.value) == null ? void 0 : G.querySelector('[data-active="true"]')) == null ? void 0 : Q.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function B() {
      var W;
      x(((W = R.value.find(C) || R.value[0]) == null ? void 0 : W.index) ?? -1);
    }
    Re(R, () => {
      r.value && B();
    }), Re(u, (W) => a("search", W)), Re(
      () => l.disabled,
      (W) => {
        W && J();
      }
    );
    function K() {
      l.disabled || r.value || (r.value = !0, B());
    }
    function J() {
      r.value = !1, u.value = "", c.value = -1;
    }
    function oe(W) {
      n.value = p.value.filter((G) => G !== W), o.value.focus();
    }
    function _(W) {
      !W || E(W) || (l.multiple ? (C(W) ? oe(W.value) : n.value = [...p.value, W.value], u.value = "") : (n.value = W.value, J()), o.value.focus());
    }
    function ue(W) {
      if (W.isComposing) return;
      if (W.key === "Backspace" && l.multiple && !u.value && p.value.length) {
        W.preventDefault(), oe(p.value.at(-1));
        return;
      }
      if (W.key === "Escape" && r.value) {
        W.preventDefault(), W.stopPropagation(), J();
        return;
      }
      if (W.key === "Tab") {
        J();
        return;
      }
      if (W.key === "Enter" || !l.searchable && W.key === " ") {
        W.preventDefault(), r.value ? _(k.value[c.value]) : K();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(W.key) || l.searchable && ["Home", "End"].includes(W.key) && u.value)
        return;
      W.preventDefault();
      const G = R.value, Q = r.value;
      if (K(), !G.length) return;
      const Y = G.findIndex((pe) => pe.index === c.value), z = W.key === "Home" ? 0 : W.key === "End" ? G.length - 1 : Q ? (Y + (W.key === "ArrowDown" ? 1 : -1) + G.length) % G.length : W.key === "ArrowUp" ? G.length - 1 : Math.max(Y, 0);
      x(G[z].index);
    }
    function ie(W) {
      var G;
      !s.value.contains(W.target) && !((G = s.value.closest("dialog")) != null && G.contains(W.target)) && J();
    }
    return ft(() => document.addEventListener("pointerdown", ie)), Pt(() => document.removeEventListener("pointerdown", ie)), (W, G) => (d(), f("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: G[5] || (G[5] = (Q) => {
        s.value.contains(Q.relatedTarget) || J();
      })
    }, [
      v("label", { for: ne(i) }, m(e.label), 9, _r),
      v("div", ed, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !p.value.some((Q) => Q != null && Q !== ""),
          id: ne(i),
          "aria-expanded": r.value,
          "aria-controls": ne(i) + "-list",
          "aria-activedescendant": r.value && c.value >= 0 ? ne(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: r.value ? u.value : e.multiple ? "" : y.value.get(n.value) ?? n.value ?? "",
          placeholder: r.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ue,
          onClick: K,
          onInput: G[0] || (G[0] = (Q) => {
            K(), u.value = Q.target.value;
          })
        }, null, 40, td),
        e.clearable && p.value.length ? (d(), f("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: G[1] || (G[1] = (Q) => {
            n.value = e.multiple ? [] : null, J(), o.value.focus();
          })
        }, " × ", 8, ld)) : U("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": r.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: G[2] || (G[2] = Ve(() => {
          }, ["prevent"])),
          onClick: G[3] || (G[3] = (Q) => {
            o.value.focus(), r.value ? J() : K();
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
        ])], 40, nd)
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
        (d(!0), f(F, null, de(b.value, (Q) => (d(), f("div", {
          key: Q.name,
          role: Q.name ? "group" : void 0,
          "aria-label": Q.name || void 0
        }, [
          Q.name ? (d(), f("strong", sd, m(Q.name), 1)) : U("", !0),
          (d(!0), f(F, null, de(Q.rows, (Y) => (d(), f("div", {
            key: Y.value,
            role: "option",
            id: ne(i) + "-opt" + Y.index,
            "aria-selected": C(Y),
            "aria-disabled": !!E(Y),
            "data-active": c.value === Y.index,
            onClick: (z) => _(Y)
          }, [
            ee(m(Y.label), 1),
            v("span", ud, m(C(Y) ? "✓" : ""), 1)
          ], 8, od))), 128))
        ], 8, id))), 128)),
        k.value.length ? U("", !0) : (d(), f("p", rd, m(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, ad), [
        [rl, r.value]
      ]),
      e.multiple && p.value.length ? (d(), f("div", dd, [
        (d(!0), f(F, null, de(p.value, (Q) => (d(), f("span", {
          class: "pill",
          key: Q
        }, [
          ee(m(y.value.get(Q) ?? Q), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (y.value.get(Q) ?? Q),
            onClick: (Y) => oe(Q)
          }, " × ", 8, cd)
        ]))), 128))
      ])) : U("", !0),
      e.multiple && e.max != null ? (d(), f("small", fd, m(p.value.length) + " از " + m(e.max) + " انتخاب شده", 1)) : U("", !0)
    ], 544));
  }
}, Be = {
  __name: "SelectBox",
  setup(e) {
    const t = T(), l = hl([]), n = T(), a = T(""), i = T(!1), s = T(!1);
    let o = "";
    function r() {
      var g, b, k;
      const c = (g = t.value) == null ? void 0 : g.querySelector("select");
      if (!c) return;
      const p = Array.from(c.options, (C, E) => ({ label: C.label, value: E, disabled: C.disabled })), h = JSON.stringify(p);
      h !== o && (l.value = p, o = h), n.value = c.selectedIndex < 0 ? null : c.selectedIndex, i.value = c.disabled, s.value = c.required && !c.value;
      const y = c.closest("label");
      a.value = c.getAttribute("aria-label") || ((k = (b = y == null ? void 0 : y.firstChild) == null ? void 0 : b.textContent) == null ? void 0 : k.trim()) || c.name || "انتخاب";
    }
    function u(c) {
      const p = t.value.querySelector("select");
      p.selectedIndex = c, p.dispatchEvent(new Event("change", { bubbles: !0 })), Il(r);
    }
    return ft(r), Vs(r), (c, p) => (d(), f("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      v("span", {
        hidden: "",
        onChange: r,
        onInvalidCapture: p[0] || (p[0] = Ve((h) => {
          var y;
          return (y = t.value.querySelector("input")) == null ? void 0 : y.focus();
        }, ["prevent"]))
      }, [
        it(c.$slots, "default")
      ], 32),
      L(jt, {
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
}, vd = ["width", "height"], md = ["innerHTML"], hd = ["href"], Ye = {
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
      }, null, 8, md)) : (d(), f("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, hd))
    ], 8, vd));
  }
}, pd = { class: "dt-photo" }, gd = ["src", "alt"], Ui = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = T(!1);
    return Re(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (d(), f("span", pd, [
      e.src && !l.value ? (d(), f("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, gd)) : (d(), ge(Ye, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function yd(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = ct(l), o = t.filter((p) => p.searchable !== !1), r = [];
  for (const { key: p, type: h } of t) {
    const y = n[p];
    if (y != null) {
      if (h === "number" || h === "date") {
        const g = h === "number" ? (b) => Number(
          String(b).replace(/[۰-۹٠-٩]/g, (k) => k.charCodeAt(0) & 15)
        ) : String;
        for (const b of ["min", "max"]) {
          if (y[b] == null || y[b] === "") continue;
          const k = g(y[b]);
          r.push(
            (C) => C[p] != null && C[p] !== "" && (b === "min" ? g(C[p]) >= k : g(C[p]) <= k)
          );
        }
      } else if (Array.isArray(y)) {
        if (y.length) {
          const g = new Set(y);
          r.push((b) => g.has(b[p]));
        }
      } else if (ct(y)) {
        const g = ct(y);
        r.push((b) => ct(b[p]).includes(g));
      }
    }
  }
  const u = s || r.length ? e.filter(
    (p) => r.every((h) => h(p)) && (!s || o.some((h) => ct(p[h.key]).includes(s)))
  ) : e;
  if (!a.length) return u;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return u.slice().sort((p, h) => {
    for (const { key: y, desc: g } of a) {
      const b = p[y], k = h[y];
      if (b == null && k == null) continue;
      if (b == null || k == null) return b == null ? 1 : -1;
      const C = typeof b == "number" && typeof k == "number" ? b - k : c(b, k);
      if (C) return g ? -C : C;
    }
    return 0;
  });
}
function bd(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function kd(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function wd(e, t) {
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
const cl = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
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
cl.props = { tone: String, toast: Boolean };
cl.emits = ["dismiss"];
const ba = ({ skeleton: e, label: t = "در حال بارگذاری" }) => fe("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  fe("span", { class: e ? "ck-hidden" : "ck-spin" }),
  fe("span", { class: e ? "ck-hidden" : "" }, t)
]);
ba.props = { skeleton: Boolean, label: String };
const Wa = ({ title: e }, { slots: t }) => {
  var l, n;
  return fe("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    fe("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
Wa.props = ["title"];
const Ql = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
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
Ql.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
Ql.emits = ["update:modelValue"];
const Cd = { class: "ck-search" }, $d = ["aria-label", "placeholder", "onKeydown"], io = {
  __name: "SearchBox",
  props: /* @__PURE__ */ ot({
    label: { default: "جست‌وجو" },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = kt(e, "modelValue"), n = T(l.value);
    let a;
    Re(l, (r) => {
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
    return Pt(() => clearTimeout(a)), (r, u) => (d(), f("label", Cd, [
      it(r.$slots, "default"),
      ye(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (c) => n.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          _t(Ve(i, ["prevent"]), ["enter"]),
          _t(Ve(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, $d), [
        [Te, n.value]
      ])
    ]));
  }
}, Sd = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], xd = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Fe = {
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
      class: He(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (d(), f("span", xd)) : it(t.$slots, "icon", { key: 1 }),
      it(t.$slots, "default")
    ], 10, Sd));
  }
}, Yt = 864e5, Vd = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), Id = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), pl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function zn(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    Vd.formatToParts(e * Yt).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const ka = (e) => new Date(e * Yt).toISOString().slice(0, 10), on = (e) => Date.parse(e + "T00:00:00Z") / Yt;
function la() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Yt;
}
function Td(e) {
  const { year: t, month: l, date: n } = zn(e);
  return pl(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function Hn(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Yt;
  return l - zn(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Ai = Hn(1200), Mi = Hn(1600) - 1, na = (e) => (e % 7 + 12) % 7;
function so(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Pd(e) {
  const t = so(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = Hn(l, n) + a - 1;
  return zn(i).month === n ? i : null;
}
const Ed = { months: Id, parts: zn, start: Hn, display: Td, parse: Pd }, oo = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Yt);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Yt;
  },
  display(e) {
    return pl(ka(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = so(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / Yt;
    return oo.parts(i).month === n ? i : null;
  }
}, Od = { class: "ck-field" }, Ud = ["for"], Ad = { class: "ck-date" }, Md = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Rd = ["aria-label", "disabled"], Nd = ["id"], jd = ["aria-label"], Dd = { class: "between" }, qd = { class: "ck-month" }, Ld = ["disabled"], Fd = ["value"], Bd = ["value", "disabled"], zd = ["value"], Hd = ["value"], Kd = ["disabled"], Wd = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Jd = { class: "ck-actions" }, Gd = ["disabled"], In = {
  __name: "DatePicker",
  props: /* @__PURE__ */ ot({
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
      () => t.calendar === "gregory" ? oo : Ed
    ), n = (w) => l.value.parts(w), a = (w, I) => l.value.start(w, I), i = (w) => l.value.display(w), s = (w) => l.value.parse(w), o = ce(() => l.value.months), r = kt(e, "modelValue"), u = Yl(), c = T(), p = T(), h = T(""), y = T(""), g = T(la()), b = T(la()), k = ce(
      () => t.min ? Math.max(Ai, on(t.min)) : Ai
    ), C = ce(
      () => t.max ? Math.min(Mi, on(t.max)) : Mi
    ), E = ce(() => r.value ? on(r.value) : null), R = ce(() => n(g.value)), x = ce(() => a(R.value.year, R.value.month)), B = ce(
      () => R.value.month === 12 ? a(R.value.year + 1) : a(R.value.year, R.value.month + 1)
    ), K = ce(
      () => Array.from(
        { length: Math.max(0, n(C.value).year - n(k.value).year + 1) },
        (w, I) => n(k.value).year + I
      )
    );
    function J(w) {
      return w >= k.value && w <= C.value;
    }
    function oe(w = "") {
      var I;
      y.value = w, (I = p.value) == null || I.setCustomValidity(w);
    }
    function _(w) {
      oe(
        w == null ? h.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : J(w) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Re(
      [r, p, l],
      ([w]) => {
        const I = w ? on(w) : null;
        h.value = I === null ? "" : Number.isFinite(I) ? i(I) : w, w ? _(I) : oe();
      },
      { immediate: !0 }
    ), Re([k, C], () => _(s(h.value)));
    function ue() {
      const w = s(h.value);
      _(w), y.value || (r.value = w === null ? "" : ka(w), w !== null && (h.value = i(w)));
    }
    function ie(w) {
      J(w) && (r.value = ka(w), h.value = i(w), oe(), c.value.close());
    }
    function W() {
      h.value = "", r.value = "", oe(), c.value.close(), p.value.focus();
    }
    function G(w, I = !0) {
      g.value = Math.max(k.value, Math.min(C.value, w)), I && Il(() => {
        var V;
        return (V = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : V.focus();
      });
    }
    function Q() {
      b.value = la(), c.value.showModal(), G(Number.isFinite(E.value) ? E.value : b.value);
    }
    function Y(w, I, V = !1) {
      const se = I === 12 ? a(w + 1) : a(w, I + 1);
      G(Math.min(a(w, I) + R.value.date - 1, se - 1), V);
    }
    function z(w, I = !1) {
      const { year: V, month: se } = n(w > 0 ? B.value : x.value - 1);
      Y(V, se, I);
    }
    function pe(w) {
      const I = g.value, V = getComputedStyle(c.value).direction === "rtl", se = {
        ArrowLeft: V ? 1 : -1,
        ArrowRight: V ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -na(I),
        End: 6 - na(I)
      }[w.key];
      if (se !== void 0) G(I + se);
      else if (["PageUp", "PageDown"].includes(w.key)) {
        const $e = w.key === "PageUp" ? -1 : 1;
        w.shiftKey ? Y(R.value.year + $e, R.value.month, !0) : z($e, !0);
      } else return;
      w.preventDefault();
    }
    return (w, I) => (d(), f("div", Od, [
      v("label", { for: ne(u) }, m(e.label), 9, Ud),
      v("div", Ad, [
        ye(v("input", {
          ref_key: "input",
          ref: p,
          id: ne(u),
          "onUpdate:modelValue": I[0] || (I[0] = (V) => h.value = V),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!y.value,
          "aria-describedby": ne(u) + "hint",
          onInput: I[1] || (I[1] = (V) => oe()),
          onInvalid: I[2] || (I[2] = (V) => _(s(h.value))),
          onBlur: ue,
          onKeydown: [
            _t(Ve(ue, ["prevent"]), ["enter"]),
            _t(Ve(Q, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Md), [
          [Te, h.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || k.value > C.value,
          onClick: Q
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
        ])], 8, Rd)
      ]),
      v("small", {
        id: ne(u) + "hint",
        "aria-live": "polite",
        class: He({ "ck-error": y.value })
      }, m(y.value || "سال / ماه / روز"), 11, Nd),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: I[9] || (I[9] = Ve((V) => c.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", Dd, [
            v("strong", null, m(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: I[3] || (I[3] = (V) => c.value.close())
            }, " × ")
          ]),
          v("div", qd, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: x.value <= k.value,
              onClick: I[4] || (I[4] = (V) => z(-1))
            }, " ‹ ", 8, Ld),
            L(Be, null, {
              default: re(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: R.value.month,
                  onChange: I[5] || (I[5] = (V) => Y(R.value.year, +V.target.value))
                }, [
                  (d(!0), f(F, null, de(o.value, (V, se) => (d(), f("option", {
                    key: V,
                    value: se + 1,
                    disabled: se + 1 < (R.value.year === n(k.value).year ? n(k.value).month : 1) || se + 1 > (R.value.year === n(C.value).year ? n(C.value).month : 12)
                  }, m(V), 9, Bd))), 128))
                ], 40, Fd)
              ]),
              _: 1
            }),
            L(Be, null, {
              default: re(() => [
                v("select", {
                  "aria-label": "سال",
                  value: R.value.year,
                  onChange: I[6] || (I[6] = (V) => Y(+V.target.value, R.value.month))
                }, [
                  (d(!0), f(F, null, de(K.value, (V) => (d(), f("option", {
                    key: V,
                    value: V
                  }, m(ne(pl)(V)), 9, Hd))), 128))
                ], 40, zd)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: B.value > C.value,
              onClick: I[7] || (I[7] = (V) => z(1))
            }, " › ", 8, Kd)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: pe
          }, [
            (d(), f(F, null, de(["ش", "ی", "د", "س", "چ", "پ", "ج"], (V) => v("small", { key: V }, m(V), 1)), 64)),
            (d(!0), f(F, null, de(ne(na)(x.value), (V) => (d(), f("span", {
              key: "pad" + V
            }))), 128)),
            (d(!0), f(F, null, de(B.value - x.value, (V) => (d(), f("button", {
              type: "button",
              key: V,
              "aria-label": ne(pl)(V) + " " + o.value[R.value.month - 1] + " " + ne(pl)(R.value.year),
              tabindex: x.value + V - 1 === g.value ? 0 : -1,
              disabled: !J(x.value + V - 1),
              "aria-current": x.value + V - 1 === b.value ? "date" : void 0,
              "aria-pressed": x.value + V - 1 === E.value,
              onClick: (se) => ie(x.value + V - 1)
            }, m(ne(pl)(V)), 9, Wd))), 128))
          ], 32),
          v("div", Jd, [
            v("button", {
              type: "button",
              disabled: !J(b.value),
              onClick: I[8] || (I[8] = (V) => ie(b.value))
            }, " امروز", 8, Gd),
            e.required ? U("", !0) : (d(), f("button", {
              key: 0,
              type: "button",
              onClick: W
            }, " پاک کردن "))
          ])
        ])
      ], 8, jd)
    ]));
  }
}, Xd = { class: "ck-field" }, Yd = ["for"], Zd = ["aria-required", "id", "aria-describedby", "aria-invalid"], Qd = ["value"], _d = ["aria-required", "id", "aria-describedby", "aria-invalid"], ec = ["aria-required", "id", "aria-describedby", "aria-invalid"], tc = ["id"], lc = { key: 0 }, Le = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ ot({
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
    const t = kt(e, "modelValue"), l = Yl();
    return (n, a) => (d(), f("div", Xd, [
      v("label", { for: ne(l) }, m(e.label), 9, Yd),
      e.options ? (d(), ge(Be, { key: 0 }, {
        default: re(() => [
          ye(v("select", Xt(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: ne(l),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": ne(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (d(!0), f(F, null, de(e.options, (i) => (d(), f("option", {
              key: i,
              value: i
            }, m(i), 9, Qd))), 128))
          ], 16, Zd), [
            [Ge, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? ye((d(), f("textarea", Xt({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: ne(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": ne(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, _d)), [
        [Te, t.value]
      ]) : ye((d(), f("input", Xt({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: ne(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": ne(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, ec)), [
        [no, t.value]
      ]),
      v("small", {
        id: ne(l) + "-hint",
        class: He({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        ee(m(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (d(), f("span", lc, m(String(t.value ?? "").length) + " از " + m(n.$attrs.maxlength) + " نویسه", 1)) : U("", !0)
      ], 10, tc)
    ]));
  }
}), nc = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, ac = { key: 1 }, ic = { class: "row" }, sc = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ot({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ot(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = kt(e, "modelValue"), a = t, i = T({});
    Re(n, (o) => {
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
    return (o, r) => n.value ? (d(), f("div", nc, [
      n.value ? (d(), f("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Ve(s, ["prevent"])
      }, [
        (d(!0), f(F, null, de(e.columns, (u) => (d(), f(F, {
          key: u.key
        }, [
          u.options ? (d(), ge(jt, {
            key: 0,
            modelValue: i.value[u.key],
            "onUpdate:modelValue": (c) => i.value[u.key] = c,
            label: u.label,
            options: u.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : u.type === "date" || u.type === "number" ? (d(), f("fieldset", ac, [
            v("legend", null, m(u.label), 1),
            u.type === "date" ? (d(), f(F, { key: 0 }, [
              L(In, {
                label: "از تاریخ",
                modelValue: i.value[u.key].min,
                "onUpdate:modelValue": (c) => i.value[u.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              L(In, {
                label: "تا تاریخ",
                min: i.value[u.key].min,
                modelValue: i.value[u.key].max,
                "onUpdate:modelValue": (c) => i.value[u.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (d(), f(F, { key: 1 }, [
              L(Le, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[u.key].min,
                "onUpdate:modelValue": (c) => i.value[u.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              L(Le, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[u.key].min,
                modelValue: i.value[u.key].max,
                "onUpdate:modelValue": (c) => i.value[u.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (d(), ge(Le, {
            key: 2,
            label: u.label,
            modelValue: i.value[u.key],
            "onUpdate:modelValue": (c) => i.value[u.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", ic, [
          L(Fe, { type: "submit" }, {
            default: re(() => [...r[1] || (r[1] = [
              ee("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          L(Fe, {
            variant: "ghost",
            onClick: r[0] || (r[0] = (u) => {
              a("apply", {}), n.value = !1;
            })
          }, {
            default: re(() => [...r[2] || (r[2] = [
              ee("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : U("", !0)
    ])) : U("", !0);
  }
}, oc = ["data-view", "data-density"], uc = { class: "dt-head" }, rc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, dc = ["title", "aria-label", "aria-pressed", "onClick"], cc = {
  key: 0,
  class: "dt-tools dt-primary"
}, fc = { key: 0 }, vc = ["aria-expanded"], mc = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, hc = { class: "dt-form" }, pc = { key: 0 }, gc = { key: 1 }, yc = ["checked", "disabled", "onChange"], bc = ["aria-pressed", "aria-label", "onClick"], kc = ["disabled", "aria-label", "onClick"], wc = ["disabled", "aria-label", "onClick"], Cc = { key: 2 }, $c = {
  key: 3,
  class: "dt-tools"
}, Sc = ["onClick"], xc = {
  key: 4,
  class: "dt-tools dt-selection"
}, Vc = {
  key: 5,
  class: "dt-cardtools"
}, Ic = { key: 0 }, Tc = ["disabled", "checked", "indeterminate"], Pc = ["value"], Ec = ["onClick"], Oc = {
  key: 6,
  class: "dt-records"
}, Uc = { class: "dt-record-top" }, Ac = ["type", "name", "aria-label", "checked", "onChange"], Mc = { class: "dt-record-title" }, Rc = ["aria-expanded", "onClick"], Nc = {
  key: 1,
  class: "dt-description"
}, jc = ["aria-label", "aria-busy"], Dc = ["aria-label"], qc = {
  key: 0,
  style: { width: "48px" }
}, Lc = {
  key: 1,
  style: { width: "48px" }
}, Fc = {
  key: 0,
  scope: "col"
}, Bc = ["disabled", "checked", "indeterminate"], zc = {
  key: 1,
  class: "ck-hidden"
}, Hc = {
  key: 1,
  scope: "col"
}, Kc = ["aria-sort"], Wc = ["onClick", "title"], Jc = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], Gc = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, Xc = { key: 0 }, Yc = { key: 0 }, Zc = ["type", "name", "aria-label", "checked", "onChange"], Qc = { key: 1 }, _c = ["aria-label", "aria-expanded", "onClick"], ef = {
  key: 2,
  class: "dt-actions"
}, tf = { key: 0 }, lf = ["colspan"], nf = {
  key: 8,
  class: "dt-message"
}, af = {
  key: 9,
  class: "dt-message"
}, sf = {
  key: 10,
  class: "dt-message"
}, of = {
  key: 11,
  class: "dt-foot"
}, uf = {
  key: 0,
  class: "page-size"
}, rf = ["value"], df = { "aria-live": "polite" }, _l = {
  __name: "DataTable",
  props: /* @__PURE__ */ ot({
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
  emits: /* @__PURE__ */ ot(["retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t, a = kt(e, "selected"), i = ce(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), s = T(!1), o = Yl(), r = T(1), u = T(l.sizes[0]), c = T(""), p = T({}), h = T([]), y = T(/* @__PURE__ */ new Set()), g = T(!1), b = T(!1), k = hl({ rows: [], total: 0 }), C = T(!1), E = T(!1), R = T(0), x = ce(() => l.loading || C.value), B = ce(
      () => l.error || (E.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), K = (te) => te.toLocaleString(l.locale), J = (te) => te[l.rowKey], oe = ce(
      () => l.columns.filter((te) => te.filterable !== !1)
    ), _ = ce((te) => {
      const H = {
        locale: l.locale,
        search: i.value.search ? c.value : "",
        sort: i.value.sort ? h.value : [],
        filters: i.value.filters ? { ...p.value } : {}
      };
      return te && te.search === H.search && te.locale === H.locale && JSON.stringify(te.sort) === JSON.stringify(H.sort) && JSON.stringify(te.filters) === JSON.stringify(H.filters) ? te : H;
    }), ue = ce(() => i.value.pagination ? u.value : 0);
    Re(
      [_, ue],
      () => {
        r.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), Re(
      () => l.sizes,
      (te) => {
        te.includes(u.value) || (u.value = te[0]);
      }
    ), Re(
      () => i.value.selection,
      () => a.value = []
    ), Re(
      () => i.value.multiSort,
      (te) => {
        te || (h.value = h.value.slice(0, 1));
      }
    );
    const ie = ce(
      () => l.loadPage ? k.value.rows : yd(l.rows, l.columns, _.value)
    ), W = ce(
      () => l.loadPage ? k.value.total : ie.value.length
    ), G = ce(
      () => ue.value ? Math.max(1, Math.ceil(W.value / ue.value)) : 1
    );
    Re([r], () => y.value.clear()), Re(G, (te) => {
      r.value > te && (r.value = te);
    });
    const Q = ce(
      () => l.loadPage ? ie.value : bd(ie.value, r.value, ue.value)
    );
    Re(Q, (te) => n("visible", te), { immediate: !0 }), Re(
      [() => l.loadPage, _, r, ue, R],
      async ([te, H, M, be], We, Et) => {
        if (C.value = !1, E.value = !1, !te) return;
        const De = new AbortController();
        Et(() => De.abort()), C.value = !0;
        try {
          const Je = await te(
            {
              ...H,
              sort: JSON.parse(JSON.stringify(H.sort)),
              filters: JSON.parse(JSON.stringify(H.filters)),
              page: M,
              size: be
            },
            De.signal
          );
          if (De.signal.aborted) return;
          if (!Array.isArray(Je.rows) || !Number.isSafeInteger(Je.total) || Je.total < 0)
            throw Error("Invalid page");
          k.value = Je, n("loaded", Je.total);
        } catch (Je) {
          De.signal.aborted || (E.value = !0, n("load-error", Je));
        } finally {
          De.signal.aborted || (C.value = !1);
        }
      },
      { immediate: !0 }
    );
    function Y() {
      R.value++, n("retry");
    }
    const z = ce(() => new Set(a.value)), pe = ce(
      () => Q.value.filter((te) => z.value.has(J(te))).length
    );
    function w(te) {
      const H = new Set(a.value);
      for (const M of Q.value)
        te ? H.add(J(M)) : H.delete(J(M));
      a.value = [...H];
    }
    function I(te, H) {
      const M = J(te);
      a.value = i.value.selection === "single" ? [M] : H ? [...a.value, M] : a.value.filter((be) => be !== M);
    }
    function V(te) {
      y.value.has(te) ? y.value.delete(te) : y.value.add(te);
    }
    const se = ce(
      () => l.storageKey && i.value.persist ? "ck:table:1:" + l.storageKey : null
    ), $e = T(!0);
    function je() {
      try {
        return se.value ? JSON.parse(localStorage.getItem(se.value)) : null;
      } catch {
        return $e.value = !1, null;
      }
    }
    const he = je();
    l.sizes.includes(he == null ? void 0 : he.size) && (u.value = he.size);
    const j = T(sn(l.columns, he));
    Re(se, () => {
      $e.value = !0;
      const te = je();
      j.value = sn(l.columns, te), u.value = l.sizes.includes(te == null ? void 0 : te.size) ? te.size : l.sizes[0];
    }), Re(
      () => l.columns,
      (te) => j.value = sn(te, j.value)
    );
    const ae = T(!1);
    Re(
      [j, u, ae],
      ([te, H, M]) => {
        if (se.value && !M)
          try {
            localStorage.setItem(se.value, JSON.stringify({ ...te, size: H })), $e.value = !0;
          } catch {
            $e.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ae = ce(
      () => ["density", "hide", "reorder", "pin"].some((te) => i.value[te])
    ), Me = ce(() => new Map(l.columns.map((te) => [te.key, te]))), gt = ce(() => i.value.pin ? j.value.pin : null), ze = ce(() => (i.value.reorder ? j.value.order : [...Me.value.keys()]).filter((H) => !i.value.hide || !j.value.hidden.includes(H)).map((H) => Me.value.get(H)).sort((H, M) => +(M.key === gt.value) - +(H.key === gt.value))), wt = ce(
      () => +!!i.value.selection + +!!i.value.details + +!!i.value.actions
    );
    function $(te, H) {
      const M = j.value.order;
      M.splice(te + H, 0, ...M.splice(te, 1));
    }
    function P(te) {
      return i.value.resize ? j.value.widths[te.key] : te.width || 150;
    }
    function N(te, H) {
      j.value.widths[te.key] = Math.max(100, Math.min(600, H));
    }
    function S(te) {
      return getComputedStyle(te).direction === "rtl";
    }
    function O(te, H) {
      const M = te.currentTarget, be = S(M) ? -1 : 1, We = P(H), Et = te.clientX;
      M.setPointerCapture(te.pointerId), ae.value = !0, M.onpointermove = (De) => N(H, We + be * (De.clientX - Et)), M.onlostpointercapture = () => {
        M.onpointermove = null, ae.value = !1;
      };
    }
    function A(te) {
      return _.value.sort.find((H) => H.key === te.key);
    }
    function X(te, H) {
      h.value = kd(
        h.value,
        te.key,
        i.value.multiSort && (H.shiftKey || s.value)
      );
    }
    function q() {
      const te = wd(
        l.loadPage ? Q.value : ie.value,
        ze.value.filter((M) => M.exportable !== !1)
      ), H = document.createElement("a");
      H.href = URL.createObjectURL(
        new Blob([te], { type: "text/csv;charset=utf-8" })
      ), H.download = l.title + ".csv", H.click(), setTimeout(() => URL.revokeObjectURL(H.href), 1e3);
    }
    const le = T(), Z = T(!1), ve = T(""), D = T(!1), me = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, ke = ce(
      () => l.views.includes(ve.value) ? ve.value : Z.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let xe;
    ft(() => {
      l.views.length > 1 && (xe = new ResizeObserver(
        ([te]) => Z.value = te.contentRect.width < 580
      ), xe.observe(le.value));
    }), Pt(() => xe == null ? void 0 : xe.disconnect());
    const Ue = ce(() => l.imageKey && i.value.images !== !1), Ie = T("");
    return (te, H) => (d(), f("section", {
      ref_key: "host",
      ref: le,
      class: He(["dt", { "dt-more": D.value }]),
      "data-view": ke.value,
      "data-density": i.value.density ? j.value.density : "normal"
    }, [
      v("div", uc, [
        v("h2", null, [
          ee(m(e.title) + " ", 1),
          v("small", null, m(K(W.value)), 1)
        ]),
        e.views.length > 1 ? (d(), f("div", rc, [
          (d(!0), f(F, null, de(e.views, (M) => (d(), f("button", {
            type: "button",
            key: M,
            title: me[M][0],
            "aria-label": me[M][0],
            "aria-pressed": ke.value === M,
            onClick: (be) => ve.value = M
          }, [
            L(Ye, {
              name: me[M][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, m(me[M][0]), 1)
          ], 8, dc))), 128))
        ])) : U("", !0),
        it(te.$slots, "toolbar")
      ]),
      i.value.search || i.value.filters || Ae.value || i.value.csv || i.value.multiSort && i.value.sort ? (d(), f("div", cc, [
        i.value.search ? (d(), ge(io, {
          key: 0,
          delay: e.delay,
          modelValue: c.value,
          "onUpdate:modelValue": H[0] || (H[0] = (M) => c.value = M),
          label: "جست‌وجو در " + e.title
        }, {
          default: re(() => [
            L(Ye, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : U("", !0),
        i.value.filters ? (d(), ge(Fe, {
          key: 1,
          size: "sm",
          variant: "outline",
          "aria-expanded": b.value,
          onClick: H[1] || (H[1] = (M) => {
            b.value = !b.value, g.value = !1, D.value = !1;
          })
        }, {
          default: re(() => [
            L(Ye, {
              name: "funnel",
              size: 16
            }),
            H[19] || (H[19] = ee("فیلتر ", -1)),
            Object.keys(p.value).length ? (d(), f("span", fc, m(K(Object.keys(p.value).length)), 1)) : U("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : U("", !0),
        Ae.value || i.value.csv || i.value.sort && i.value.multiSort ? (d(), f("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": D.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: H[2] || (H[2] = (M) => {
            D.value = !D.value, g.value = !1, b.value = !1;
          })
        }, [
          L(Ye, { name: "ellipsis" })
        ], 8, vc)) : U("", !0),
        i.value.sort && i.value.multiSort ? ye((d(), ge(Fe, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: H[3] || (H[3] = (M) => s.value = !s.value)
        }, {
          default: re(() => [
            L(Ye, {
              name: "list-filter",
              size: 16
            }),
            H[20] || (H[20] = ee("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [rl, D.value]
        ]) : U("", !0),
        Ae.value ? ye((d(), ge(Fe, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": g.value,
          onClick: H[4] || (H[4] = (M) => {
            g.value = !g.value, b.value = !1;
          })
        }, {
          default: re(() => [
            L(Ye, {
              name: "sliders-horizontal",
              size: 16
            }),
            H[21] || (H[21] = ee("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [rl, D.value]
        ]) : U("", !0),
        i.value.csv ? ye((d(), ge(Fe, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: x.value || !!B.value || !Q.value.length,
          onClick: q
        }, {
          default: re(() => [
            L(Ye, {
              name: "download",
              size: 16
            }),
            ee(m(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [rl, D.value]
        ]) : U("", !0)
      ])) : U("", !0),
      i.value.filters ? (d(), ge(sc, {
        key: 1,
        modelValue: b.value,
        "onUpdate:modelValue": H[5] || (H[5] = (M) => b.value = M),
        columns: oe.value,
        filters: p.value,
        onApply: H[6] || (H[6] = (M) => p.value = M)
      }, null, 8, ["modelValue", "columns", "filters"])) : U("", !0),
      g.value ? (d(), f("div", mc, [
        v("div", hc, [
          i.value.density ? (d(), f("label", pc, [
            H[23] || (H[23] = ee("تراکم ردیف‌ها ", -1)),
            L(Be, null, {
              default: re(() => [
                ye(v("select", {
                  "onUpdate:modelValue": H[7] || (H[7] = (M) => j.value.density = M)
                }, [...H[22] || (H[22] = [
                  v("option", { value: "compact" }, "فشرده", -1),
                  v("option", { value: "normal" }, "معمولی", -1),
                  v("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [Ge, j.value.density]
                ])
              ]),
              _: 1
            })
          ])) : U("", !0),
          i.value.pin ? (d(), f("p", gc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : U("", !0),
          (d(!0), f(F, null, de(j.value.order, (M, be) => {
            var We, Et;
            return d(), f("div", {
              class: "dt-config",
              key: M
            }, [
              v("label", null, [
                i.value.hide ? (d(), f("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !j.value.hidden.includes(M),
                  disabled: ze.value.length === 1 && ze.value[0].key === M,
                  onChange: (De) => j.value.hidden = De.target.checked ? j.value.hidden.filter((Je) => Je !== M) : [...j.value.hidden, M]
                }, null, 40, yc)) : U("", !0),
                ee(m((We = Me.value.get(M)) == null ? void 0 : We.label), 1)
              ]),
              i.value.pin ? (d(), f("button", {
                key: 0,
                type: "button",
                "aria-pressed": j.value.pin === M,
                "aria-label": "ثابت کردن " + ((Et = Me.value.get(M)) == null ? void 0 : Et.label),
                onClick: (De) => j.value.pin = j.value.pin === M ? null : M
              }, m(j.value.pin === M ? "آزاد" : "ثابت"), 9, bc)) : U("", !0),
              i.value.reorder ? (d(), f(F, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: be === 0,
                  "aria-label": "بالا " + M,
                  onClick: (De) => $(be, -1)
                }, " ↑", 8, kc),
                v("button", {
                  type: "button",
                  disabled: be === j.value.order.length - 1,
                  "aria-label": "پایین " + M,
                  onClick: (De) => $(be, 1)
                }, " ↓ ", 8, wc)
              ], 64)) : U("", !0)
            ]);
          }), 128)),
          $e.value ? U("", !0) : (d(), f("p", Cc, "ذخیرهٔ محلی در دسترس نیست.")),
          L(Fe, {
            variant: "outline",
            onClick: H[8] || (H[8] = (M) => {
              j.value = ne(sn)(l.columns), u.value = e.sizes[0];
            })
          }, {
            default: re(() => [...H[24] || (H[24] = [
              ee("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          L(Fe, {
            onClick: H[9] || (H[9] = (M) => g.value = !1)
          }, {
            default: re(() => [...H[25] || (H[25] = [
              ee("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : U("", !0),
      Object.keys(_.value.filters).length ? (d(), f("div", $c, [
        (d(!0), f(F, null, de(Object.keys(_.value.filters), (M) => {
          var be;
          return d(), f("button", {
            type: "button",
            class: "pill",
            key: M,
            onClick: (We) => delete p.value[M]
          }, m((be = Me.value.get(M)) == null ? void 0 : be.label) + " × ", 9, Sc);
        }), 128))
      ])) : U("", !0),
      a.value.length && i.value.selection ? (d(), f("div", xc, [
        v("strong", null, m(K(a.value.length)) + " انتخاب", 1),
        i.value.bulk && !x.value && !B.value ? it(te.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : U("", !0),
        v("button", {
          type: "button",
          onClick: H[10] || (H[10] = (M) => a.value = [])
        }, "لغو انتخاب")
      ])) : U("", !0),
      ke.value !== "table" ? (d(), f("div", Vc, [
        i.value.selection === "multiple" ? (d(), f("label", Ic, [
          v("input", {
            type: "checkbox",
            disabled: x.value || !!B.value || !Q.value.length,
            checked: !!Q.value.length && pe.value === Q.value.length,
            indeterminate: pe.value > 0 && pe.value < Q.value.length,
            onChange: H[11] || (H[11] = (M) => w(M.target.checked))
          }, null, 40, Tc),
          H[26] || (H[26] = ee(" انتخاب صفحه", -1))
        ])) : U("", !0),
        i.value.sort ? (d(), ge(Be, { key: 1 }, {
          default: re(() => [
            ye(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": H[12] || (H[12] = (M) => Ie.value = M),
              onChange: H[13] || (H[13] = (M) => {
                Ie.value ? X(Me.value.get(Ie.value), M) : h.value = [], Ie.value = "";
              })
            }, [
              H[27] || (H[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (d(!0), f(F, null, de(ze.value.filter((M) => M.sortable !== !1), (M) => (d(), f("option", {
                key: M.key,
                value: M.key
              }, m(M.label) + " " + m(A(M) ? A(M).desc ? "↓" : "↑" : ""), 9, Pc))), 128))
            ], 544), [
              [Ge, Ie.value]
            ])
          ]),
          _: 1
        })) : U("", !0),
        (d(!0), f(F, null, de(_.value.sort, (M) => (d(), f("button", {
          key: M.key,
          type: "button",
          class: "pill",
          onClick: (be) => X(Me.value.get(M.key), be)
        }, m(Me.value.get(M.key).label) + " " + m(M.desc ? "↓" : "↑"), 9, Ec))), 128)),
        _.value.sort.length ? (d(), f("button", {
          key: 2,
          type: "button",
          onClick: H[14] || (H[14] = (M) => h.value = [])
        }, " پاک کردن ترتیب ")) : U("", !0)
      ])) : U("", !0),
      ke.value !== "table" && !x.value && !B.value && Q.value.length ? (d(), f("div", Oc, [
        (d(!0), f(F, null, de(Q.value, (M) => (d(), f("article", {
          key: J(M),
          class: He({ "dt-chosen": z.value.has(J(M)) })
        }, [
          v("div", Uc, [
            i.value.selection ? (d(), f("input", {
              key: 0,
              type: i.value.selection === "single" ? "radio" : "checkbox",
              name: ne(o),
              "aria-label": "انتخاب " + J(M),
              checked: z.value.has(J(M)),
              onChange: (be) => I(M, be.target.checked)
            }, null, 40, Ac)) : U("", !0),
            Ue.value ? (d(), ge(Ui, {
              key: 1,
              src: M[e.imageKey],
              alt: M[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : U("", !0),
            v("div", Mc, [
              it(te.$slots, "heading", { row: M }, () => [
                v("bdi", null, m(M[ze.value[0].key]), 1)
              ])
            ]),
            i.value.actions ? it(te.$slots, "actions", {
              key: 2,
              row: M
            }) : U("", !0)
          ]),
          v("dl", null, [
            (d(!0), f(F, null, de(ze.value.slice(1), (be) => (d(), f("div", {
              key: be.key
            }, [
              v("dt", null, m(be.label), 1),
              v("dd", null, [
                it(te.$slots, "cell-" + be.key, {
                  row: M,
                  value: M[be.key]
                }, () => [
                  v("bdi", null, m(be.format ? be.format(M[be.key]) : M[be.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          i.value.details ? (d(), f("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(J(M)),
            onClick: (be) => V(J(M))
          }, [
            ee(m(y.value.has(J(M)) ? "بستن جزئیات" : "جزئیات"), 1),
            L(Ye, {
              name: "chevron-down",
              size: 15
            })
          ], 8, Rc)) : U("", !0),
          i.value.details && y.value.has(J(M)) ? (d(), f("div", Nc, [
            it(te.$slots, "details", { row: M })
          ])) : U("", !0)
        ], 2))), 128))
      ])) : U("", !0),
      ke.value === "table" ? (d(), f("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": x.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: He({ "dt-sticky": i.value.sticky }),
          style: Gt({
            width: ze.value.reduce((M, be) => M + P(be), wt.value * 48 + (i.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            i.value.selection ? (d(), f("col", qc)) : U("", !0),
            i.value.details ? (d(), f("col", Lc)) : U("", !0),
            (d(!0), f(F, null, de(ze.value, (M) => (d(), f("col", {
              key: M.key,
              style: Gt({ width: P(M) + "px" })
            }, null, 4))), 128)),
            i.value.actions ? (d(), f("col", {
              key: 2,
              style: Gt({ width: e.actionWidth + "px" })
            }, null, 4)) : U("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              i.value.selection ? (d(), f("th", Fc, [
                i.value.selection === "multiple" ? (d(), f("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: x.value || !!B.value || !Q.value.length,
                  checked: !!Q.value.length && pe.value === Q.value.length,
                  indeterminate: pe.value > 0 && pe.value < Q.value.length,
                  onChange: H[15] || (H[15] = (M) => w(M.target.checked))
                }, null, 40, Bc)) : (d(), f("span", zc, "انتخاب"))
              ])) : U("", !0),
              i.value.details ? (d(), f("th", Hc, [...H[28] || (H[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : U("", !0),
              (d(!0), f(F, null, de(ze.value, (M) => {
                var be;
                return d(), f("th", {
                  key: M.key,
                  scope: "col",
                  class: He({ "dt-pin": gt.value === M.key }),
                  "aria-sort": A(M) && ((be = _.value.sort[0]) == null ? void 0 : be.key) === M.key ? A(M).desc ? "descending" : "ascending" : void 0
                }, [
                  i.value.sort && M.sortable !== !1 ? (d(), f("button", {
                    key: 0,
                    type: "button",
                    onClick: (We) => X(M, We),
                    title: i.value.multiSort ? "با Shift چند ستون را مرتب کنید" : M.label
                  }, [
                    ee(m(M.label) + " ", 1),
                    v("span", null, m(A(M) ? A(M).desc ? "↓" : "↑" : "") + m(A(M) && h.value.length > 1 ? K(h.value.indexOf(A(M)) + 1) : ""), 1)
                  ], 8, Wc)) : (d(), f(F, { key: 1 }, [
                    ee(m(M.label), 1)
                  ], 64)),
                  i.value.resize && M.resizable !== !1 ? (d(), f("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + M.label,
                    "aria-valuenow": P(M),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ve((We) => O(We, M), ["prevent"]),
                    onKeydown: [
                      _t(Ve((We) => N(M, P(M) + (S(We.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      _t(Ve((We) => N(M, P(M) + (S(We.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, Jc)) : U("", !0)
                ], 10, Kc);
              }), 128)),
              i.value.actions ? (d(), f("th", Gc, [...H[29] || (H[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : U("", !0)
            ])
          ]),
          !x.value && !B.value ? (d(), f("tbody", Xc, [
            (d(!0), f(F, null, de(Q.value, (M) => (d(), f(F, {
              key: J(M)
            }, [
              v("tr", {
                class: He({ "dt-chosen": z.value.has(J(M)) })
              }, [
                i.value.selection ? (d(), f("td", Yc, [
                  v("input", {
                    type: i.value.selection === "single" ? "radio" : "checkbox",
                    name: ne(o),
                    "aria-label": "انتخاب " + J(M),
                    checked: z.value.has(J(M)),
                    onChange: (be) => I(M, be.target.checked)
                  }, null, 40, Zc)
                ])) : U("", !0),
                i.value.details ? (d(), f("td", Qc, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + J(M),
                    "aria-expanded": y.value.has(J(M)),
                    onClick: (be) => V(J(M))
                  }, [
                    L(Ye, {
                      name: y.value.has(J(M)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, _c)
                ])) : U("", !0),
                (d(!0), f(F, null, de(ze.value, (be) => (d(), f("td", {
                  key: be.key,
                  class: He({ "dt-pin": gt.value === be.key })
                }, [
                  Ue.value && be.key === ze.value[0].key ? (d(), ge(Ui, {
                    key: 0,
                    src: M[e.imageKey],
                    alt: M[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : U("", !0),
                  it(te.$slots, "cell-" + be.key, {
                    row: M,
                    value: M[be.key]
                  }, () => [
                    v("bdi", null, m(be.format ? be.format(M[be.key]) : M[be.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                i.value.actions ? (d(), f("td", ef, [
                  it(te.$slots, "actions", { row: M })
                ])) : U("", !0)
              ], 2),
              i.value.details && y.value.has(J(M)) ? (d(), f("tr", tf, [
                v("td", {
                  colspan: ze.value.length + wt.value
                }, [
                  it(te.$slots, "details", { row: M })
                ], 8, lf)
              ])) : U("", !0)
            ], 64))), 128))
          ])) : U("", !0)
        ], 14, Dc)
      ], 8, jc)) : U("", !0),
      x.value ? (d(), f("div", nf, [
        L(ne(ba), { skeleton: "" }),
        L(ne(ba))
      ])) : B.value ? (d(), f("div", af, [
        L(ne(cl), { tone: "danger" }, {
          default: re(() => [
            ee(m(B.value), 1)
          ]),
          _: 1
        }),
        L(Fe, {
          size: "sm",
          onClick: Y
        }, {
          default: re(() => [...H[30] || (H[30] = [
            ee("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : Q.value.length ? U("", !0) : (d(), f("div", sf, [
        L(ne(Wa), { title: "نتیجه‌ای پیدا نشد" }, {
          default: re(() => [
            c.value || Object.keys(_.value.filters).length ? (d(), ge(Fe, {
              key: 0,
              variant: "soft",
              onClick: H[16] || (H[16] = (M) => {
                p.value = {}, c.value = "";
              })
            }, {
              default: re(() => [...H[31] || (H[31] = [
                ee("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : U("", !0)
          ]),
          _: 1
        })
      ])),
      i.value.pagination ? (d(), f("div", of, [
        i.value.size ? (d(), f("label", uf, [
          H[32] || (H[32] = ee("ردیف ", -1)),
          L(Be, null, {
            default: re(() => [
              ye(v("select", {
                "onUpdate:modelValue": H[17] || (H[17] = (M) => u.value = M),
                "aria-label": "تعداد ردیف"
              }, [
                (d(!0), f(F, null, de(e.sizes, (M) => (d(), f("option", {
                  key: M,
                  value: M
                }, m(K(M)), 9, rf))), 128))
              ], 512), [
                [Ge, u.value]
              ])
            ]),
            _: 1
          })
        ])) : U("", !0),
        v("span", df, m(K(W.value ? (r.value - 1) * u.value + 1 : 0)) + " تا " + m(K(Math.min(r.value * u.value, W.value))) + " از " + m(K(W.value)), 1),
        G.value > 1 ? (d(), ge(ne(Ql), {
          key: 1,
          total: G.value,
          modelValue: r.value,
          "onUpdate:modelValue": H[18] || (H[18] = (M) => r.value = M),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : U("", !0)
      ])) : U("", !0)
    ], 10, oc));
  }
}, cf = ["id", "data-module-id"], ff = ["data-module-id", "id"], vf = ["href"], mf = { key: 2 }, hf = ["href"], pf = {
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
    return (a, i) => (d(), ge(_l, {
      title: e.t("ماژول‌های فعال", "Active modules"),
      rows: e.rows,
      columns: n,
      "row-key": "id",
      locale: e.t("fa", "en"),
      sizes: [25, 10, 50],
      views: ["table", "cards", "list"],
      features: { filters: !0, hide: !0, reorder: !0, density: !0, persist: !0 },
      "storage-key": "modules"
    }, {
      heading: re(({ row: s }) => [
        v("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, m(s.name), 9, cf)
      ]),
      "cell-name": re(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, m(s.name), 9, ff)
      ]),
      "cell-pages": re(({ row: s }) => [
        s.controls.length > 1 ? (d(), ge(jt, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (d(!0), f(F, { key: 1 }, de(s.controls, (o) => (d(), f("a", {
          key: o.href,
          href: o.href
        }, m(o.text), 9, vf))), 128)),
        s.controls.length ? U("", !0) : (d(), f("span", mf, "—"))
      ]),
      "cell-docs": re(({ row: s }) => [
        (d(!0), f(F, null, de(s.references, (o) => (d(), f("a", {
          key: o.href,
          href: o.href
        }, m(o.text), 9, hf))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function uo(e, t, l) {
  const n = [];
  for (const a of l) {
    const i = new URLSearchParams({ id: t, name: a.name }), s = await Xe(e + "/tickets/upload?" + i, "post", a);
    n.push("media:" + s.id);
  }
  return n;
}
function ro(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const gf = { key: 0 }, yf = { key: 1 }, bf = {
  key: 0,
  class: "record-group"
}, kf = { key: 2 }, wf = { key: 3 }, wa = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = Ts("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (d(), f("span", gf, m("—"))) : Array.isArray(e.value) ? (d(), f("ol", yf, [
        (d(!0), f(F, null, de(e.value, (a, i) => (d(), f("li", { key: i }, [
          a && typeof a == "object" ? (d(), f("details", bf, [
            v("summary", null, m(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            L(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (d(), ge(n, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (d(), f("dl", kf, [
        (d(!0), f(F, null, de(e.value, (a, i) => (d(), f(F, { key: i }, [
          v("dt", null, m(ne(Jt)(i, e.t)), 1),
          v("dd", null, [
            L(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (d(), f("bdi", wf, m(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, Cf = { class: "record-details" }, $f = ["open"], Sf = {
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
    return (n, a) => (d(), f("div", Cf, [
      (d(!0), f(F, null, de(l.value, (i) => (d(), f("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        v("summary", null, m(i.name), 1),
        L(wa, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, $f))), 128))
    ]));
  }
};
function Bt(e, t = !0) {
  const l = document.documentElement.lang === "fa", n = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let s = !1;
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", r), u.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(c));
    }
    const r = () => o(!1), u = Wl({ render: () => fe(el, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": r,
      class: "confirm-action"
    }, () => [fe("p", { dir: "auto" }, e), fe("div", { class: "confirm-buttons" }, [
      fe(Fe, { variant: "outline", onClick: r }, () => l ? "انصراف" : "Cancel"),
      fe(Fe, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", r), u.mount(a);
  });
}
const xf = ["multiple", "accept", "disabled"], Vf = ["disabled"], If = {
  key: 0,
  class: "queued-files"
}, Tf = ["disabled", "onClick", "aria-label"], Pf = ["aria-label", "disabled"], Ef = {
  key: 2,
  role: "alert"
}, Kn = {
  __name: "DropFile",
  props: /* @__PURE__ */ ot({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = kt(e, "modelValue"), n = T(), a = T(!1), i = T(""), s = document.documentElement.lang === "fa";
    function o(r) {
      if (i.value = "", t.max === 1 && (l.value = null), !(r != null && r.length)) return;
      if (t.max > 1) {
        const c = [...l.value || [], ...r];
        c.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : c.some((p) => !p.size || p.size > (t.limit || (p.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = c, n.value.value = "";
        return;
      }
      const u = r[0];
      r.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((c) => c.startsWith(".") ? u.name.toLowerCase().endsWith(c) : c === u.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : u.size > (t.limit || (u.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = u, n.value.value = "";
    }
    return (r, u) => {
      var c;
      return d(), f("div", {
        class: He(["drop-file", { over: a.value }]),
        onDragover: u[3] || (u[3] = Ve((p) => a.value = !e.disabled, ["prevent"])),
        onDragleave: u[4] || (u[4] = (p) => a.value = !1),
        onDrop: u[5] || (u[5] = Ve((p) => {
          a.value = !1, e.disabled || o(p.dataTransfer.files);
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
          onChange: u[0] || (u[0] = (p) => o(p.target.files))
        }, null, 40, xf),
        v("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: u[1] || (u[1] = (p) => n.value.click())
        }, [
          u[6] || (u[6] = Yu('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          v("span", null, [
            v("strong", null, m(e.max === 1 && l.value ? l.value.name : e.label), 1),
            v("small", null, m(e.max === 1 && l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, Vf),
        e.max > 1 && ((c = l.value) != null && c.length) ? (d(), f("div", If, [
          (d(!0), f(F, null, de(l.value, (p, h) => (d(), f("button", {
            key: h,
            type: "button",
            disabled: e.disabled,
            onClick: (y) => l.value = l.value.filter((g, b) => b !== h),
            "aria-label": (s ? "حذف " : "Remove ") + p.name
          }, [
            v("bdi", null, m(p.name), 1),
            L(Ye, { name: "trash" })
          ], 8, Tf))), 128))
        ])) : U("", !0),
        e.max === 1 && l.value ? (d(), f("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: u[2] || (u[2] = (p) => l.value = null)
        }, [
          L(Ye, { name: "trash" })
        ], 8, Pf)) : U("", !0),
        i.value ? (d(), f("small", Ef, m(i.value), 1)) : U("", !0)
      ], 34);
    };
  }
}, Of = { class: "ck-choice" }, Uf = ["value"], Af = ["aria-checked", "indeterminate", "role"], Dt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ ot({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = kt(e, "modelValue");
    return (l, n) => (d(), f("label", Of, [
      e.kind === "radio" ? ye((d(), f("input", Xt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, Uf)), [
        [to, t.value]
      ]) : ye((d(), f("input", Xt({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Af)), [
        [xn, t.value]
      ]),
      it(l.$slots, "default")
    ]));
  }
}), Mf = {
  key: 0,
  role: "alert"
}, Rf = ["disabled", "onClick", "aria-pressed"], Nf = { class: "avatar" }, jf = ["title"], Df = ["disabled"], qf = { key: 0 }, Lf = { key: 0 }, Ff = { class: "chat-head" }, Bf = ["disabled"], zf = ["disabled"], Hf = { dir: "auto" }, Kf = ["href"], Wf = ["datetime"], Jf = { key: 0 }, Gf = ["disabled", "placeholder", "aria-label"], Xf = ["disabled"], Yf = { key: 1 }, Zf = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = T([]), n = T(), a = T(""), i = T(), s = T(!1), o = T(""), r = T(!1), u = T(!1), c = T(!1), p = T(), h = T(), y = document.documentElement.lang === "fa", g = (_) => y && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[_] || _, b = (_) => new Date(_).toLocaleString(y ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), k = (_, ue) => t.base + "/tickets/" + _ + (ue ? "?id=" + encodeURIComponent(ue) : ""), C = (_) => o.value = _.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let E = 1, R, x = 0, B;
    Re(() => t.initial, (_) => {
      l.value = [...(_ == null ? void 0 : _.items) || []], E = 1, c.value = l.value.length < ((_ == null ? void 0 : _.totalCount) || 0);
    }, { immediate: !0 });
    async function K() {
      if (!(!c.value || u.value)) {
        u.value = !0;
        try {
          const _ = await Xe(k("search") + "?preview=1&pageNumber=" + (E + 1) + "&pageSize=20"), ue = new Set(l.value.map((ie) => ie.id));
          l.value.push(..._.items.filter((ie) => !ue.has(ie.id))), c.value = ++E * 20 < _.totalCount;
        } catch (_) {
          C(_);
        } finally {
          u.value = !1;
        }
      }
    }
    async function J(_, ue = !1) {
      var W, G, Q, Y, z, pe, w;
      if (!ue && ((W = n.value) == null ? void 0 : W.ticket.id) === _.id || !ue && (a.value || (G = i.value) != null && G.length) && !await Bt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const ie = ++x;
      try {
        const I = await Xe(k("find", _.id) + "&view=chat");
        if (ie !== x) return;
        const V = !ue || ((Y = (Q = n.value) == null ? void 0 : Q.messages) == null ? void 0 : Y.length) !== ((z = I.messages) == null ? void 0 : z.length);
        n.value = I, Object.assign(_, I.ticket, { lastText: (w = (pe = I.messages) == null ? void 0 : pe.at(-1)) == null ? void 0 : w.text }), _.unread = 0, ue || (a.value = "", i.value = null, s.value = !1, o.value = ""), await Il(), V && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (I) {
        ie === x && C(I);
      }
    }
    async function oe(_) {
      var ie;
      if (r.value) return;
      const ue = n.value.ticket.id;
      if (!(_ !== "reply" && !await Bt(_ === "close" ? t.t("تیکت بسته شود؟", "Close ticket?") : t.t("تیکت باز شود؟", "Reopen ticket?")))) {
        r.value = !0, o.value = "";
        try {
          const W = { id: ue };
          _ === "reply" && (W.text = a.value.trim(), W.isInternal = s.value, (ie = i.value) != null && ie.length && (W.attachments = await uo(t.base, ue, i.value))), await Xe(k(_), "post", W), _ === "reply" && (a.value = "", i.value = null, s.value = !1), await J(l.value.find((G) => G.id === ue), !0);
        } catch (W) {
          C(W);
        } finally {
          r.value = !1;
        }
      }
    }
    return ft(() => {
      R = new IntersectionObserver((_) => {
        _[0].isIntersecting && K();
      }), R.observe(p.value), B = setInterval(() => {
        var ue;
        const _ = l.value.find((ie) => {
          var W;
          return ie.id === ((W = n.value) == null ? void 0 : W.ticket.id);
        });
        (ue = h.value) != null && ue.getClientRects().length && _ && !r.value && !document.hidden && J(_, !0);
      }, 3e4);
    }), Pt(() => {
      x++, R.disconnect(), clearInterval(B);
    }), (_, ue) => (d(), f(F, null, [
      o.value ? (d(), f("p", Mf, m(o.value), 1)) : U("", !0),
      v("div", {
        class: He(["inbox", { reading: n.value }])
      }, [
        v("aside", null, [
          (d(!0), f(F, null, de(l.value, (ie) => {
            var W;
            return d(), f("button", {
              type: "button",
              key: ie.id,
              disabled: r.value,
              onClick: (G) => J(ie),
              "aria-pressed": ((W = n.value) == null ? void 0 : W.ticket.id) === ie.id
            }, [
              v("span", Nf, m((ie.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, m(ie.ownerName || ie.subject), 1),
                v("small", null, m(ie.lastText || ie.subject), 1)
              ]),
              v("span", {
                class: He(["priority", ie.priority])
              }, [
                ee(m(g(ie.priority)), 1),
                ie.unread ? (d(), f("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + m(ie.unread.toLocaleString(e.t("fa", "en"))), 9, jf)) : U("", !0)
              ], 2)
            ], 8, Rf);
          }), 128)),
          v("div", {
            ref_key: "sentinel",
            ref: p
          }, [
            c.value ? (d(), f("button", {
              key: 0,
              disabled: u.value,
              onClick: K
            }, m(e.t("بیشتر", "More")), 9, Df)) : U("", !0)
          ], 512),
          l.value.length ? U("", !0) : (d(), f("p", qf, m(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        n.value ? (d(), f("section", Lf, [
          v("div", Ff, [
            v("button", {
              disabled: r.value,
              onClick: ue[0] || (ue[0] = (ie) => {
                n.value = null, _e(x) ? x.value++ : x++;
              })
            }, m(e.t("فهرست", "List")), 9, Bf),
            v("strong", null, m(n.value.ticket.ownerName) + " · " + m(n.value.ticket.subject), 1),
            v("span", {
              class: He(["priority", n.value.ticket.priority])
            }, m(g(n.value.ticket.priority)), 3),
            e.write ? (d(), f("button", {
              key: 0,
              disabled: r.value,
              onClick: ue[1] || (ue[1] = (ie) => oe(n.value.ticket.status === "Closed" ? "reopen" : "close"))
            }, m(n.value.ticket.status === "Closed" ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, zf)) : U("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (d(!0), f(F, null, de(n.value.messages, (ie) => (d(), f("article", {
              key: ie.id,
              class: He({ out: ie.author === "Support", note: ie.isInternal })
            }, [
              v("b", null, m(ie.authorName) + " " + m(ie.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", Hf, m(ie.text), 1),
              (d(!0), f(F, null, de(ne(ro)(ie), (W, G) => (d(), f("a", {
                key: W,
                href: k("download", n.value.ticket.id) + "&file=" + encodeURIComponent(W.slice(6)),
                download: ""
              }, m(e.t("دریافت پیوست", "Download")) + " " + m((G + 1).toLocaleString(e.t("fa", "en"))), 9, Kf))), 128)),
              v("time", {
                datetime: ie.postedAtUtc
              }, [
                ee(m(b(ie.postedAtUtc)), 1),
                ie.author === "Support" && !ie.isInternal ? (d(), f("span", Jf, " · " + m(ie.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : U("", !0)
              ], 8, Wf)
            ], 2))), 128))
          ], 512),
          e.write && n.value.ticket.status !== "Closed" ? (d(), f("form", {
            key: 0,
            onSubmit: ue[5] || (ue[5] = Ve((ie) => oe("reply"), ["prevent"]))
          }, [
            ye(v("textarea", {
              required: "",
              maxlength: "2000",
              "onUpdate:modelValue": ue[2] || (ue[2] = (ie) => a.value = ie),
              disabled: r.value,
              placeholder: e.t("متن پیام", "Message"),
              "aria-label": e.t("متن پیام", "Message")
            }, null, 8, Gf), [
              [Te, a.value]
            ]),
            L(Kn, {
              modelValue: i.value,
              "onUpdate:modelValue": ue[3] || (ue[3] = (ie) => i.value = ie),
              max: 5,
              limit: 8388608,
              disabled: r.value,
              label: e.t("پیوست تا ۵ فایل", "Up to 5 files")
            }, null, 8, ["modelValue", "disabled", "label"]),
            L(Dt, {
              modelValue: s.value,
              "onUpdate:modelValue": ue[4] || (ue[4] = (ie) => s.value = ie),
              disabled: r.value
            }, {
              default: re(() => [
                ee(m(e.t("یادداشت داخلی", "Internal note")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("button", {
              disabled: r.value || !a.value.trim()
            }, m(s.value ? e.t("ثبت یادداشت", "Save note") : e.t("ارسال", "Send")), 9, Xf)
          ], 32)) : U("", !0)
        ])) : (d(), f("p", Yf, m(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, Qf = ["title", "aria-label"], ht = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (d(), f("button", {
      type: "button",
      class: He(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      L(Ye, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, Qf));
  }
}, xl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = T(!1), i = T(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return Re(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), qa(() => clearTimeout(s)), (r, u) => e.message ? (d(), ge(ne(cl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: u[0] || (u[0] = (c) => a.value = !0),
      onMouseleave: u[1] || (u[1] = (c) => a.value = !1),
      onFocusin: u[2] || (u[2] = (c) => i.value = !0),
      onFocusout: u[3] || (u[3] = (c) => i.value = !1),
      onKeydown: _t(o, ["esc"])
    }, {
      default: re(() => [
        ee(m(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : U("", !0);
  }
};
async function Ca(e, t) {
  const l = [];
  for (let n = 1; ; n++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + n, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function Ri(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const _f = { class: "contacts" }, ev = { class: "op-actions" }, tv = { class: "place-actions" }, lv = { class: "op-fields" }, nv = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = T(""), a = T(null), i = T([]), s = T(!1), o = T(""), r = T(""), u = ce(() => n.value === "Phone"), c = ce(() => u.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), p = ce(() => u.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), h = ce(() => p.value.map((k) => ({ key: k, label: Jt(k, e.t), width: k === "address" ? 280 : 155, format: (C) => typeof C == "boolean" ? C ? e.t("بله", "Yes") : e.t("خیر", "No") : C })));
    function y(k) {
      n.value = k, a.value = null, o.value = r.value = "";
    }
    async function g(k = {}) {
      var C, E;
      if (o.value = r.value = "", a.value = { ...k, cityId: (C = k.city) == null ? void 0 : C.id }, !u.value) {
        s.value = !0;
        try {
          i.value = (await Ca("City")).map((R) => {
            var x, B, K;
            return { value: R.id, label: [R.name, (x = R.province) == null ? void 0 : x.name, (K = (B = R.province) == null ? void 0 : B.country) == null ? void 0 : K.name].filter(Boolean).join(" · ") };
          }), (E = k.city) != null && E.id && !i.value.some((R) => R.value === k.city.id) && i.value.push({ value: k.city.id, label: k.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function b(k, C = !1) {
      if (!e.write || s.value || !k || C && !await Bt(e.t("حذف شود؟ ", "Delete? ") + (k.number || k.title || k.address))) return;
      const E = { customerId: e.customer.id };
      for (const R of p.value) E[R] = k[R];
      u.value || (E.cityId = k.cityId), s.value = !0;
      try {
        await Xe("/v1/api/" + n.value + (k.id ? "/" + k.id : ""), C ? "delete" : k.id ? "put" : "post", C ? void 0 : Vn(E)), a.value = null, o.value = "", r.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (R) {
        o.value = R.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (k, C) => (d(), f("div", _f, [
      v("div", ev, [
        L(Fe, {
          disabled: s.value,
          variant: "outline",
          onClick: C[0] || (C[0] = (E) => y("Phone"))
        }, {
          default: re(() => {
            var E;
            return [
              ee(m(e.t("تلفن‌ها", "Phones")) + " (" + m(((E = e.customer.phones) == null ? void 0 : E.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        L(Fe, {
          disabled: s.value,
          variant: "outline",
          onClick: C[1] || (C[1] = (E) => y("Address"))
        }, {
          default: re(() => {
            var E;
            return [
              ee(m(e.t("نشانی‌ها", "Addresses")) + " (" + m(((E = e.customer.addresses) == null ? void 0 : E.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? U("", !0) : (d(), ge(xl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: C[2] || (C[2] = (E) => o.value = "")
      }, null, 8, ["message"])),
      L(xl, {
        message: r.value,
        tone: "success",
        duration: 5e3,
        onDismiss: C[3] || (C[3] = (E) => r.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || u.value) ? (d(), ge(_l, {
        key: n.value,
        title: c.value,
        columns: h.value,
        rows: (u.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards", "list"],
        locale: e.t("fa", "en")
      }, {
        toolbar: re(() => [
          e.write ? (d(), ge(Fe, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: C[4] || (C[4] = (E) => g())
          }, {
            default: re(() => [
              ee(m(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : U("", !0)
        ]),
        actions: re(({ row: E }) => [
          v("div", tv, [
            L(ht, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (R) => g(E)
            }, null, 8, ["label", "disabled", "onClick"]),
            L(ht, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (R) => b(E, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : U("", !0),
      a.value ? (d(), ge(Es(u.value ? el : "div"), Xt({ key: 2 }, u.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": C[18] || (C[18] = (E) => {
          a.value = null, o.value = "";
        })
      }), {
        default: re(() => [
          v("form", {
            onSubmit: C[17] || (C[17] = Ve((E) => b(a.value), ["prevent"]))
          }, [
            o.value ? (d(), ge(ne(cl), {
              key: 0,
              tone: "danger"
            }, {
              default: re(() => [
                ee(m(o.value), 1)
              ]),
              _: 1
            })) : U("", !0),
            v("div", lv, [
              u.value ? (d(), f(F, { key: 0 }, [
                L(Le, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": C[5] || (C[5] = (E) => a.value.number = E),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                L(Le, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": C[6] || (C[6] = (E) => a.value.type = E),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                L(Dt, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": C[7] || (C[7] = (E) => a.value.isPrimary = E)
                }, {
                  default: re(() => [
                    ee(m(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (d(), f(F, { key: 1 }, [
                L(Le, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": C[8] || (C[8] = (E) => a.value.title = E),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                L(jt, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": C[9] || (C[9] = (E) => a.value.cityId = E),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                L(Le, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": C[10] || (C[10] = (E) => a.value.address = E),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                L(Le, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": C[11] || (C[11] = (E) => a.value.postalCode = E),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                L(Le, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": C[12] || (C[12] = (E) => a.value.latitude = E),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                L(Le, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": C[13] || (C[13] = (E) => a.value.longitude = E),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                L(Dt, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": C[14] || (C[14] = (E) => a.value.isMain = E)
                }, {
                  default: re(() => [
                    ee(m(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              L(Le, {
                modelValue: a.value.description,
                "onUpdate:modelValue": C[15] || (C[15] = (E) => a.value.description = E),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            L(Fe, {
              type: "submit",
              busy: s.value
            }, {
              default: re(() => [
                ee(m(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            L(Fe, {
              variant: "outline",
              disabled: s.value,
              onClick: C[16] || (C[16] = (E) => {
                a.value = null, o.value = "";
              })
            }, {
              default: re(() => [
                ee(m(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : U("", !0)
    ]));
  }
}, av = {
  key: 0,
  class: "relation-picker"
}, iv = { key: 1 }, sv = ["required"], ov = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ ot(["kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = kt(e, "modelValue"), n = t.kind === "Customer", a = "/v1/api/" + t.kind, i = T([]), s = T(!1), o = T(!1), r = T(1), u = T(1), c = T("");
    let p, h = 0;
    function y(k) {
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const E = new Date(k.date || k.createdAt), R = Number.isNaN(E.valueOf()) ? "" : E.toLocaleDateString(t.t("fa-IR", "en")), x = Number(k.amount ?? k.netPrice), B = k.number || k.providerTrackingCode || k.providerPaymentId || String(k.id).slice(-8);
        return { value: k.id, label: [B, k.provider, R, Number.isFinite(x) ? x.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const C = n ? [k.firstName, k.lastName, k.companyName].filter(Boolean).join(" ") : k.title || k.name;
      return { value: k.id, label: [C, k.code, n && k.phone].filter(Boolean).join(" · ") || k.id, keywords: k.barcode || "" };
    }
    function g(k = "", C = 1) {
      c.value = k, k = k.trim().replace(/[۰-۹٠-٩]/g, (x) => x.charCodeAt(0) & 15), clearTimeout(p);
      const E = ++h, R = l.value;
      p = setTimeout(async () => {
        o.value = !0;
        try {
          const x = !k || !n && t.kind !== "Item" ? [""] : n ? /^\d/.test(k) ? ["phone", "code"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], B = await Promise.all(x.map((oe) => Xe(a + "/Paged?pageSize=100&pageNumber=" + C + (oe ? "&" + oe + "=" + encodeURIComponent(k) : "")))), K = new Map(B.flatMap((oe) => oe.items || []).map((oe) => [oe.id, y(oe)])), J = Math.max(1, ...B.map((oe) => Math.ceil(oe.totalCount / (oe.pageSize || 100)) || 1));
          if (R && !K.has(R)) {
            const oe = i.value.find((_) => _.value === R);
            K.set(R, oe || y(await Xe(a + "/" + encodeURIComponent(R))));
          }
          E === h && (r.value = C, u.value = J, i.value = [...K.values()], s.value = !1);
        } catch {
          E === h && (s.value = !0);
        } finally {
          E === h && (o.value = !1);
        }
      }, k ? 260 : 0);
    }
    function b(k) {
      (n || t.kind === "Item") && g(k);
    }
    return Re(l, () => {
      (!i.value.length || l.value && !i.value.some((k) => k.value === l.value)) && g();
    }, { immediate: !0 }), Pt(() => {
      clearTimeout(p), h++;
    }), (k, C) => s.value ? (d(), f("label", iv, [
      ee(m(e.label), 1),
      ye(v("input", {
        "onUpdate:modelValue": C[2] || (C[2] = (E) => l.value = E),
        required: e.required,
        dir: "ltr"
      }, null, 8, sv), [
        [Te, l.value]
      ]),
      v("small", null, m(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (d(), f("div", av, [
      L(jt, {
        modelValue: l.value,
        "onUpdate:modelValue": C[0] || (C[0] = (E) => l.value = E),
        label: e.label,
        options: i.value,
        loading: o.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: n || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: b
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      u.value > 1 ? (d(), ge(ne(Ql), {
        key: 0,
        "model-value": r.value,
        total: u.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": C[1] || (C[1] = (E) => g(c.value, E))
      }, null, 8, ["model-value", "total", "label", "locale"])) : U("", !0)
    ]));
  }
}, uv = { class: "operation-date" }, rv = ["aria-label", "value", "disabled", "required"], dv = ["name", "value"], cv = {
  __name: "OperationDate",
  props: /* @__PURE__ */ ot([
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
    const t = e, l = kt(e, "modelValue"), n = T(""), a = T("");
    Re(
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
    return (s, o) => (d(), f("div", uv, [
      L(In, {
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
      }, null, 40, rv)) : U("", !0),
      v("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, dv)
    ]));
  }
}, fv = {
  key: 0,
  class: "wide"
}, vv = ["checked", "onChange"], mv = ["disabled", "onClick"], hv = ["disabled"], pv = {
  key: 1,
  class: "wide"
}, gv = {
  key: 1,
  class: "op-fields"
}, yv = { key: 4 }, bv = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, kv = ["name", "required"], wv = ["value"], Cv = ["name", "required"], $v = { value: !0 }, Sv = { value: !1 }, xv = ["name", "minlength", "maxlength", "required"], Vv = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], aa = {
  __name: "OpField",
  props: /* @__PURE__ */ ot(["doc", "schema", "field", "t", "required", "path"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var u, c;
    const t = e, l = new Set((c = (u = document.querySelector("#app")) == null ? void 0 : u.dataset.pages) == null ? void 0 : c.split(/\s+/)), n = ce(() => {
      var g;
      if (i.value.type !== "string") return;
      const p = (g = t.path.match(/^\/v1\/api\/(Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : g[1], h = t.field === "id" ? p : { orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], y = { Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[h] || "inventory";
      return l.has(y) ? h : void 0;
    }), a = kt(e, "modelValue"), i = ce(() => ya(t.doc, t.schema) || {}), s = ce(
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
      var p;
      a.value = [
        ...a.value || [],
        ((p = ya(t.doc, i.value.items)) == null ? void 0 : p.type) === "object" ? {} : ""
      ];
    }
    return (p, h) => {
      var g, b;
      const y = Ts("OpField", !0);
      return i.value.type === "array" ? (d(), f("fieldset", fv, [
        v("legend", null, m(ne(Jt)(e.field, e.t)), 1),
        (g = i.value.items) != null && g.enum ? (d(!0), f(F, { key: 0 }, de(i.value.items.enum, (k) => {
          var C;
          return d(), f("label", {
            key: k,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (C = a.value) == null ? void 0 : C.includes(k),
              onChange: (E) => a.value = E.target.checked ? [...a.value || [], k] : a.value.filter((R) => R !== k)
            }, null, 40, vv),
            ee(m(k), 1)
          ]);
        }), 128)) : (d(), f(F, { key: 1 }, [
          (d(!0), f(F, null, de(a.value, (k, C) => (d(), f("fieldset", {
            class: "nested-row",
            key: C
          }, [
            v("legend", null, m(e.t("ردیف", "Row")) + " " + m((C + 1).toLocaleString(e.t("fa", "en"))), 1),
            L(y, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[C],
              "onUpdate:modelValue": (E) => a.value[C] = E,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            v("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: (E) => a.value.splice(C, 1)
            }, m(e.t("حذف ردیف", "Remove row")), 9, mv)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: ((b = a.value) == null ? void 0 : b.length) >= i.value.maxItems,
            onClick: r
          }, m(e.t("افزودن ردیف", "Add row")), 9, hv)
        ], 64))
      ])) : i.value.properties ? (d(), f("fieldset", pv, [
        v("legend", null, m(ne(Jt)(e.field, e.t)), 1),
        a.value ? (d(), f("div", gv, [
          (d(!0), f(F, null, de(i.value.properties, (k, C) => {
            var E;
            return d(), ge(y, {
              key: C,
              field: C,
              schema: k,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (E = i.value.required) == null ? void 0 : E.includes(C),
              modelValue: a.value[C],
              "onUpdate:modelValue": (R) => a.value[C] = R
            }, null, 8, ["field", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (d(), f("button", {
          key: 0,
          type: "button",
          onClick: h[0] || (h[0] = (k) => a.value = {})
        }, m(e.t("افزودن", "Add")), 1))
      ])) : n.value ? (d(), ge(ov, {
        key: n.value,
        kind: n.value,
        label: ne(Jt)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": h[1] || (h[1] = (k) => a.value = k)
      }, null, 8, ["kind", "label", "required", "t", "modelValue"])) : ["date", "date-time"].includes(i.value.format) && !s.value ? (d(), ge(cv, {
        key: 3,
        modelValue: a.value,
        "onUpdate:modelValue": h[2] || (h[2] = (k) => a.value = k),
        field: e.field,
        label: ne(Jt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (d(), f("label", yv, [
        v("span", null, [
          ee(m(ne(Jt)(e.field, e.t)), 1),
          e.required ? (d(), f("b", bv, " *")) : U("", !0)
        ]),
        s.value ? (d(), ge(Be, { key: 0 }, {
          default: re(() => [
            ye(v("select", {
              name: e.field,
              "onUpdate:modelValue": h[3] || (h[3] = (k) => a.value = k),
              required: e.required
            }, [
              h[7] || (h[7] = v("option", { value: "" }, "—", -1)),
              (d(!0), f(F, null, de(s.value, (k) => (d(), f("option", { value: k }, m(e.t(o[k] || k, k)), 9, wv))), 256))
            ], 8, kv), [
              [Ge, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (d(), ge(Be, { key: 1 }, {
          default: re(() => [
            ye(v("select", {
              name: e.field,
              "onUpdate:modelValue": h[4] || (h[4] = (k) => a.value = k),
              required: e.required
            }, [
              h[8] || (h[8] = v("option", { value: "" }, "—", -1)),
              v("option", $v, m(e.t("بله", "Yes")), 1),
              v("option", Sv, m(e.t("خیر", "No")), 1)
            ], 8, Cv), [
              [Ge, a.value]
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
          "onUpdate:modelValue": h[5] || (h[5] = (k) => a.value = k),
          required: e.required
        }, null, 8, xv)), [
          [Te, a.value]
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
          "onUpdate:modelValue": h[6] || (h[6] = (k) => a.value = k)
        }, null, 8, Vv)), [
          [no, a.value]
        ])
      ]));
    };
  }
}, Iv = {
  key: 0,
  role: "alert"
}, Tv = {
  key: 1,
  class: "team"
}, Pv = { class: "op-actions" }, Ev = ["disabled"], Ov = { class: "op-fields" }, Uv = ["disabled"], Av = ["required"], Mv = ["value"], Rv = ["disabled"], Nv = { key: 2 }, jv = ["onClick"], Dv = ["disabled", "onClick"], qv = { key: 3 }, Lv = { class: "op-actions" }, Fv = ["onClick"], Bv = { key: 4 }, zv = { class: "op-actions" }, Ni = "/admin/api/team", Hv = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = T(), l = T(), n = T(), a = T(""), i = T(""), s = T(!1);
    async function o(p) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          p && await Xe(Ni, "post", p), l.value = n.value = null, a.value = "", t.value = await Xe(Ni);
        } catch (h) {
          i.value = h.status === 409 ? e.t(
            "نام یا ایمیل تکراری است یا نقش هنوز عضو دارد.",
            "Duplicate name, email or assigned role."
          ) : e.t("اطلاعات و مجوزها را بررسی کنید.", "Check input and permissions.");
        } finally {
          s.value = !1;
        }
      }
    }
    function r(p) {
      n.value = { ...p }, a.value = "", l.value = null;
    }
    async function u(p) {
      await Bt(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: p, remove: !0 });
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
    return ft(() => o()), (p, h) => {
      var y;
      return d(), f(F, null, [
        i.value ? (d(), f("p", Iv, m(i.value), 1)) : U("", !0),
        t.value ? (d(), f("div", Tv, [
          v("p", null, m(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", Pv, [
            v("button", {
              onClick: h[0] || (h[0] = (g) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, m(e.t("نقش جدید", "New role")), 1),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: h[1] || (h[1] = (g) => r({ email: "", roleId: "", active: !0 }))
            }, m(e.t("همکار جدید", "Add staff")), 9, Ev)
          ]),
          l.value ? (d(), f("form", {
            key: 0,
            onSubmit: h[5] || (h[5] = Ve((g) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              ee(m(e.t("نام نقش", "Role name")), 1),
              ye(v("input", {
                required: "",
                "onUpdate:modelValue": h[2] || (h[2] = (g) => l.value.name = g),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  Te,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", Ov, [
              (d(!0), f(F, null, de(t.value.available, (g) => (d(), ge(Dt, {
                class: "check",
                key: g,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": h[3] || (h[3] = (b) => l.value.scopes = b),
                value: g
              }, {
                default: re(() => [
                  ee(m(e.t(
                    (g.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[g.split(".")[0]] || g),
                    g
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (d(!0), f(F, null, de(l.value.scopes.filter((g) => !t.value.available.includes(g)), (g) => (d(), f("small", null, m(g) + " · " + m(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, m(e.t("ذخیره نقش", "Save role")), 9, Uv),
            v("button", {
              type: "button",
              class: "link",
              onClick: h[4] || (h[4] = (g) => l.value = null)
            }, m(e.t("لغو", "Cancel")), 1)
          ], 32)) : U("", !0),
          n.value ? (d(), f("form", {
            key: 1,
            onSubmit: h[11] || (h[11] = Ve((g) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            v("label", null, [
              ee(m(e.t("ایمیل همکار", "Staff email")), 1),
              ye(v("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": h[6] || (h[6] = (g) => n.value.email = g)
              }, null, 512), [
                [
                  Te,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("label", null, [
              ee(m(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              ye(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": h[7] || (h[7] = (g) => a.value = g)
              }, null, 8, Av), [
                [Te, a.value]
              ])
            ]),
            v("label", null, [
              ee(m(e.t("نقش", "Role")), 1),
              L(Be, null, {
                default: re(() => [
                  ye(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": h[8] || (h[8] = (g) => n.value.roleId = g),
                    required: ""
                  }, [
                    h[12] || (h[12] = v("option", { value: "" }, "—", -1)),
                    (d(!0), f(F, null, de(t.value.roles, (g) => (d(), f("option", {
                      value: g.id
                    }, m(g.name), 9, Mv))), 256))
                  ], 512), [
                    [Ge, n.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            L(Dt, {
              kind: "switch",
              modelValue: n.value.active,
              "onUpdate:modelValue": h[9] || (h[9] = (g) => n.value.active = g)
            }, {
              default: re(() => [
                ee(m(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, m(e.t("ذخیره همکار", "Save staff")), 9, Rv),
            v("button", {
              type: "button",
              class: "link",
              onClick: h[10] || (h[10] = (g) => {
                n.value = null, a.value = "";
              })
            }, m(e.t("لغو", "Cancel")), 1)
          ], 32)) : U("", !0),
          t.value.roles.length ? (d(), f("h3", Nv, m(e.t("نقش‌ها", "Roles")), 1)) : U("", !0),
          (d(!0), f(F, null, de(t.value.roles, (g) => (d(), f("div", {
            key: g.id,
            class: "op-actions"
          }, [
            v("strong", null, m(g.name), 1),
            v("button", {
              class: "link",
              onClick: (b) => {
                l.value = { ...g, scopes: [...g.scopes] }, n.value = null, a.value = "";
              }
            }, m(e.t("ویرایش نقش", "Edit role")), 9, jv),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((b) => b.roleId === g.id),
              onClick: (b) => u(g)
            }, m(e.t("حذف نقش", "Remove role")), 9, Dv)
          ]))), 128)),
          t.value.members.length ? (d(), f("h3", qv, m(e.t("همکاران", "Staff")), 1)) : U("", !0),
          (d(!0), f(F, null, de(t.value.members, (g) => {
            var b;
            return d(), f("div", Lv, [
              v("bdi", null, m(g.email), 1),
              ee(m((b = t.value.roles.find((k) => k.id === g.roleId)) == null ? void 0 : b.name) + " · " + m(g.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (k) => r(g)
              }, m(e.t("ویرایش همکار", "Edit staff")), 9, Fv)
            ]);
          }), 256)),
          (y = t.value.events) != null && y.length ? (d(), f("details", Bv, [
            v("summary", null, m(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (d(!0), f(F, null, de(t.value.events, (g) => {
              var b;
              return d(), f("div", zv, [
                v("time", null, m(new Date(g.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, m(g.actor === "owner" ? e.t("مالک", "Owner") : ((b = t.value.members.find((k) => k.id === g.actor)) == null ? void 0 : b.email) || g.actor), 1),
                v("bdi", null, m(g.operation), 1),
                v("strong", null, m(g.status), 1)
              ]);
            }), 256))
          ])) : U("", !0)
        ])) : U("", !0)
      ], 64);
    };
  }
}, Kv = ["id"], Wv = { key: 0 }, Jv = { class: "op-actions" }, Gv = ["aria-expanded"], Xv = ["data-method"], Yv = { class: "action-heading" }, Zv = ["value", "disabled"], Qv = ["value"], _v = ["disabled"], em = { key: 0 }, tm = { key: 0 }, lm = {
  key: 4,
  class: "dt server-footer"
}, nm = { class: "dt-foot" }, am = {
  key: 0,
  class: "page-size"
}, im = ["disabled"], sm = ["value"], om = { "aria-live": "polite" }, um = {
  key: 2,
  class: "op-actions"
}, rm = ["onClick"], dm = {
  key: 3,
  role: "status"
}, cm = ["href"], fm = {
  key: 8,
  class: "op-actions"
}, vm = ["disabled", "onClick"], mm = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    const t = e, l = t.t, n = hl(), a = hl([]), i = T(""), s = T({}), o = T({}), r = hl(), u = hl(), c = T(!1), p = T(""), h = T(""), y = T(!1), g = T(), b = T(), k = T(), C = document.querySelector("#app").dataset.grants.split(" "), E = C.includes("owner"), R = E || C.includes(t.module + ".write"), x = ce(() => a.value.find((S) => S.key === i.value)), B = T(!1), K = T(!1), J = ce(() => a.value.find((S) => S.path === t.home && S.method === "get") || a.value.find((S) => S.method === "get")), oe = ce(() => a.value.filter((S) => S.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|Invoice|issue|Send)$/.test(S.path)));
    function _(S, O) {
      ie();
      const A = Object.values(S.schema.properties || {});
      K.value = S.method !== "get" && !S.binary && S.schema.type !== "array" && A.length + S.params.length <= 5 && !A.some((X) => X.$ref || ["object", "array"].includes(X.type)), Me(S, O);
    }
    const ue = T();
    function ie() {
      var S;
      I.value && ((S = x.value) == null ? void 0 : S.method) === "get" && (ue.value = { key: i.value, params: { ...s.value } });
    }
    async function W() {
      const S = N.value;
      try {
        const O = await Xe("/v1/api/Customer/" + encodeURIComponent(S.id));
        if (N.value !== S) return;
        u.value ? u.value = O : r.value = O;
      } catch {
        p.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function G() {
      if (c.value) return;
      K.value = B.value = !1;
      const S = ue.value;
      ue.value = void 0, S ? (Me(a.value.find((O) => O.key === S.key)), s.value = S.params, wt()) : J.value && (Me(J.value), wt());
    }
    const Q = ce(() => {
      var q, le;
      const S = N.value;
      if (!S) return [];
      const O = S.orderId || (t.module === "order" ? S.id : null), A = S.invoiceId || (t.module === "invoice" ? S.id : null), X = S.customerId;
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
          X,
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
          t.module === "customer" && ((le = (q = x.value) == null ? void 0 : q.resource) != null && le.endsWith("Customer")) ? S.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([Z, , , ve]) => ve && Z !== t.anchor && document.getElementById(Z));
    });
    let Y;
    function z([S, O, A, X]) {
      const q = document.getElementById(S);
      q && (location.hash && (location.hash = S), q.dispatchEvent(
        new CustomEvent("record", { detail: { path: O, key: A, value: X } })
      ), q.scrollIntoView({ block: "start" }));
    }
    function pe() {
      if (!Y || c.value) return;
      const { path: S, key: O, value: A } = Y;
      Y = null;
      const X = a.value.find((q) => q.method === "get" && q.path === S);
      X && (Me(X), s.value[O] = A, wt());
    }
    function w(S) {
      c.value || (Y = S.detail, k.value.open ? pe() : k.value.open = !0);
    }
    ft(() => k.value.addEventListener("record", w)), Pt(() => {
      Y = null;
    });
    const I = ce(() => {
      const S = r.value;
      return Array.isArray(S) ? S : Array.isArray(S == null ? void 0 : S.items) && !S.id && !S.ticket ? S.items : Array.isArray(S == null ? void 0 : S.keys) ? S.keys : null;
    }), V = T({}), se = ce(
      () => {
        var S;
        return ((S = I.value) == null ? void 0 : S.map((O, A) => ({ ...O, ...t.module === "referral" && O.typeId ? { referralType: V.value[O.typeId] || "—" } : {}, _idx: A }))) || [];
      }
    ), $e = ce(() => {
      const S = Array.from(new Set(se.value.flatMap((A) => Object.keys(A)))).filter(
        (A) => A !== "_idx" && !(["referral", "customer", "discount"].includes(t.module) && (/Id$/.test(A) || A === "id")) && se.value.some((X) => X[A] != null && typeof X[A] != "object")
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
      return [...new Set(O.concat(S))].filter((A) => S.includes(A)).map((A) => {
        var X;
        return {
          key: A,
          label: Jt(A, l),
          width: 150,
          type: typeof ((X = se.value.find((q) => q[A] != null)) == null ? void 0 : X[A]) == "number" ? "number" : "text",
          format: (q) => q == null || q === "" ? "—" : A === "customerType" && [1, 2].includes(Number(q)) ? Number(q) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof q == "boolean" ? q ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(A) && typeof q == "string" && Number.isFinite(Date.parse(q)) ? new Date(q).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && A === "status" && [1, 2].includes(q) ? q === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : q
        };
      });
    }), je = ce(() => {
      var S, O, A;
      return ((A = (O = (S = n.value) == null ? void 0 : S.servers) == null ? void 0 : O[0]) == null ? void 0 : A.url) || "";
    }), he = ce(
      () => a.value.filter(
        (S) => {
          var O, A, X;
          return S.resource === ((O = x.value) == null ? void 0 : O.resource) && S !== x.value && (S.path.includes("{") || S.params.some((q) => q.name === "id") || ((A = S.schema.properties) == null ? void 0 : A.id) || ((X = S.schema.properties) == null ? void 0 : X.paymentId)) && !S.path.endsWith("/upload") && !S.path.endsWith("/download");
        }
      )
    ), j = ce(() => Number(s.value.pageNumber) || 1), ae = ce(
      () => {
        var S;
        return (S = x.value) == null ? void 0 : S.params.some((O) => O.name === "pageNumber");
      }
    ), Ae = ce(
      () => {
        var S, O, A;
        return ((S = r.value) == null ? void 0 : S.hasNext) ?? (((O = r.value) == null ? void 0 : O.totalCount) != null ? j.value * (r.value.pageSize || s.value.pageSize || 20) < r.value.totalCount : ((A = I.value) == null ? void 0 : A.length) >= (s.value.pageSize || 20));
      }
    );
    function Me(S, O) {
      var A, X, q, le, Z;
      if (S) {
        i.value = S.key, s.value = {}, o.value = S.schema.type === "array" ? [] : {}, r.value = u.value = b.value = g.value = void 0, p.value = h.value = "";
        for (const ve of S.params) {
          const D = (O == null ? void 0 : O[ve.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local" }[ve.name];
          D != null && (s.value[ve.name] = D);
        }
        if ((A = S.schema.properties) != null && A.tenantId && (o.value.tenantId = "local"), O) {
          if (S.method === "put" && !S.path.endsWith("/Status"))
            for (const ve in S.schema.properties)
              O[ve] != null && (o.value[ve] = JSON.parse(JSON.stringify(O[ve])));
          if (S.method === "put") for (const ve of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit"])
            (X = S.schema.properties) != null && X[ve + "Id"] && ((q = O[ve]) != null && q.id) && (o.value[ve + "Id"] = O[ve].id);
          (le = S.schema.properties) != null && le.id && (o.value.id = O.id), (Z = S.schema.properties) != null && Z.paymentId && (o.value.paymentId = O.id), S.path === "/tickets/reply" && (b.value = O.id), S.method === "get" && S.params.every((ve) => !ve.required || s.value[ve.name]) && wt(), k.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function gt(S) {
      if (y.value = S.target.open, !y.value) {
        ue.value = void 0, K.value = B.value = !1, u.value = r.value = void 0, g.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!n.value)
        try {
          n.value = await Xe("/admin/docs/" + t.module + "/openapi.json"), a.value = qr(n.value, t.module, l, R, E, t.anchor);
        } catch {
          p.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (Y) {
        pe();
        return;
      }
      const O = a.value.find((A) => A.path === t.home && A.method === "get") || a.value.find((A) => A.method === "get");
      Me(O), O && await wt();
    }
    function ze(S) {
      let O = S.path;
      const A = new URLSearchParams();
      for (const X of S.params) {
        const q = s.value[X.name];
        if (X.in === "path") {
          if (!q || [".", ".."].includes(q) || /[/?#\\]/.test(q))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          O = O.replace("{" + X.name + "}", encodeURIComponent(q));
        } else q != null && q !== "" && A.set(X.name, q);
      }
      return S.path === "/tickets/search" && A.set("preview", "1"), je.value + O + (A.size ? "?" + A : "");
    }
    async function wt() {
      var O;
      if (c.value) return;
      const S = x.value;
      if (S.binary && !g.value) {
        p.value = l("فایل را انتخاب کنید.", "Choose a file.");
        return;
      }
      if (!(S.method !== "get" && !await Bt(
        [
          S.title,
          s.value.id || o.value.id || o.value.paymentId || o.value.code,
          o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
          l("تغییر ثبت شود؟", "Apply this change?")
        ].filter(Boolean).join(" · "),
        S.method === "delete"
      ))) {
        c.value = !0, p.value = h.value = "", r.value = u.value = void 0;
        try {
          let A = Vn(o.value);
          S.binary && (A = g.value), S.path === "/tickets/reply" && ((O = g.value) != null && O.length) && (A.attachments = await uo(je.value, A.id, g.value));
          const X = await Xe(
            ze(S),
            S.method,
            S.method === "get" ? void 0 : A
          );
          if (!y.value) return;
          r.value = X, t.module === "referral" && S.path === "/referrers/search" && Xe(je.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((q) => {
            V.value = Object.fromEntries(((q == null ? void 0 : q.items) || []).map((le) => [le.id, le.name]));
          }).catch(() => {
          }), S.method !== "get" && (K.value = !1, h.value = l("عملیات انجام شد.", "Saved."), S.path === "/tickets/reply" ? (Me(a.value.find((q) => q.path === "/tickets/find")), s.value.id = A.id, r.value = await Xe(ze(x.value))) : X || (Me(
            a.value.find((q) => q.path === t.home && q.method === "get") || a.value.find((q) => q.method === "get")
          ), r.value = await Xe(ze(x.value)), h.value = l("تغییر ثبت شد.", "Saved.")));
        } catch (A) {
          p.value = {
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
    function $(S) {
      s.value.pageNumber = j.value + S, wt();
    }
    function P(S) {
      ie(), u.value = I.value[S._idx];
      const O = he.value.find(
        (A) => A.method === "get" && (A.path.endsWith("/{id}") || A.path.endsWith("/find"))
      );
      O && u.value.id && Me(O, u.value);
    }
    const N = ce(
      () => {
        var S, O, A;
        return u.value || ((S = r.value) == null ? void 0 : S.ticket) || ((O = r.value) != null && O.id || (A = r.value) != null && A.code ? r.value : null);
      }
    );
    return (S, O) => {
      var A, X, q, le, Z, ve;
      return d(), f("details", {
        ref_key: "root",
        ref: k,
        class: "op",
        id: e.anchor,
        onToggle: Ve(gt, ["self"])
      }, [
        v("summary", null, [
          ee(m(e.title) + " ", 1),
          ne(R) ? U("", !0) : (d(), f("small", Wv, m(ne(l)("فقط خواندن", "Read only")), 1))
        ]),
        y.value ? (d(), f(F, { key: 0 }, [
          e.module === "identity" ? (d(), ge(Hv, {
            key: 0,
            t: ne(l)
          }, null, 8, ["t"])) : U("", !0),
          L(xl, {
            message: p.value,
            tone: "danger",
            onDismiss: O[0] || (O[0] = (D) => p.value = "")
          }, null, 8, ["message"]),
          L(xl, {
            message: h.value,
            tone: "success",
            duration: 5e3,
            onDismiss: O[1] || (O[1] = (D) => h.value = "")
          }, null, 8, ["message"]),
          x.value ? (d(), f(F, { key: 1 }, [
            v("div", Jv, [
              x.value !== J.value || u.value ? (d(), ge(Fe, {
                key: 0,
                disabled: c.value,
                variant: "outline",
                onClick: G
              }, {
                default: re(() => [
                  ee(m(ne(l)("بازگشت به فهرست", "Back to list")), 1)
                ]),
                _: 1
              }, 8, ["disabled"])) : (d(), f(F, { key: 1 }, [
                (d(!0), f(F, null, de(oe.value, (D) => (d(), ge(Fe, {
                  class: "add-action",
                  key: D.key,
                  disabled: c.value,
                  onClick: (me) => _(D)
                }, {
                  default: re(() => [
                    ee(m(D.title), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"]))), 128)),
                v("button", {
                  type: "button",
                  class: "link advanced",
                  "aria-expanded": B.value,
                  onClick: O[2] || (O[2] = (D) => B.value = !B.value)
                }, m(ne(l)("فیلترها و عملیات دیگر", "Filters and more actions")), 9, Gv)
              ], 64))
            ]),
            (d(), ge(Es(K.value ? el : "div"), Xt(K.value ? { modelValue: !0, title: x.value.title } : {}, {
              "onUpdate:modelValue": O[6] || (O[6] = (D) => {
                D || G();
              })
            }), {
              default: re(() => [
                K.value && p.value ? (d(), ge(ne(cl), {
                  key: 0,
                  tone: "danger"
                }, {
                  default: re(() => [
                    ee(m(p.value), 1)
                  ]),
                  _: 1
                })) : U("", !0),
                ye(v("form", {
                  class: "action-form",
                  "data-method": x.value.method,
                  onSubmit: Ve(wt, ["prevent"])
                }, [
                  v("div", Yv, [
                    v("strong", null, m(x.value.title), 1),
                    v("span", null, m(x.value.method === "get" ? ne(l)("مشاهده", "Read") : x.value.method === "delete" ? ne(l)("حذف", "Delete") : x.value.method === "post" ? ne(l)("ثبت یا اجرا", "Submit") : ne(l)("ویرایش", "Edit")), 1)
                  ]),
                  ye(v("label", null, [
                    ee(m(ne(l)("عملیات", "Action")), 1),
                    L(Be, null, {
                      default: re(() => [
                        v("select", {
                          value: i.value,
                          disabled: c.value,
                          onChange: O[3] || (O[3] = (D) => Me(a.value.find((me) => me.key === D.target.value)))
                        }, [
                          (d(!0), f(F, null, de(a.value, (D) => (d(), f("option", {
                            key: D.key,
                            value: D.key
                          }, m(D.title), 9, Qv))), 128))
                        ], 40, Zv)
                      ]),
                      _: 1
                    })
                  ], 512), [
                    [rl, B.value || !K.value && !I.value && x.value === J.value]
                  ]),
                  (d(), f("fieldset", {
                    key: i.value,
                    disabled: c.value,
                    class: "op-fields"
                  }, [
                    (d(!0), f(F, null, de(x.value.params.filter((D) => !ae.value || !["pageNumber", "pageSize"].includes(D.name)), (D) => (d(), ge(aa, {
                      key: D.name,
                      schema: D.schema,
                      doc: n.value,
                      field: D.name,
                      modelValue: s.value[D.name],
                      "onUpdate:modelValue": (me) => s.value[D.name] = me,
                      required: D.required,
                      path: x.value.path,
                      t: ne(l)
                    }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                    (d(!0), f(F, null, de(x.value.schema.properties, (D, me) => {
                      var ke;
                      return ye((d(), ge(aa, {
                        key: "b" + me,
                        schema: D,
                        doc: n.value,
                        field: me,
                        modelValue: o.value[me],
                        "onUpdate:modelValue": (xe) => o.value[me] = xe,
                        required: (ke = x.value.schema.required) == null ? void 0 : ke.includes(me),
                        path: x.value.path,
                        t: ne(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                        [rl, x.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(me)]
                      ]);
                    }), 128)),
                    x.value.schema.type === "array" ? (d(), ge(aa, {
                      key: 0,
                      schema: x.value.schema,
                      doc: n.value,
                      field: "items",
                      modelValue: o.value,
                      "onUpdate:modelValue": O[4] || (O[4] = (D) => o.value = D),
                      path: x.value.path,
                      t: ne(l)
                    }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : U("", !0),
                    x.value.binary || x.value.path === "/tickets/reply" ? (d(), ge(Kn, {
                      key: 1,
                      modelValue: g.value,
                      "onUpdate:modelValue": O[5] || (O[5] = (D) => g.value = D),
                      max: x.value.path === "/tickets/reply" ? 5 : 1,
                      limit: x.value.path === "/tickets/reply" ? 8388608 : void 0,
                      label: ne(l)("پیوست خصوصی", "Private attachment"),
                      disabled: c.value
                    }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : U("", !0)
                  ], 8, _v)),
                  x.value.method !== "get" ? (d(), f("small", em, m(ne(l)(
                    "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                    "Amounts in IRR. Review before submitting."
                  )), 1)) : U("", !0),
                  L(Fe, {
                    class: "execute",
                    type: "submit",
                    tone: x.value.method === "delete" ? "danger" : "primary",
                    busy: c.value
                  }, {
                    default: re(() => [
                      ee(m(c.value ? ne(l)("در حال اجرا…", "Working…") : x.value.title), 1)
                    ]),
                    _: 1
                  }, 8, ["tone", "busy"])
                ], 40, Xv), [
                  [rl, B.value || (x.value.method !== "get" || !N.value) && (x.value !== J.value || !I.value && !c.value)]
                ])
              ]),
              _: 1
            }, 16)),
            e.module === "ticketing" && x.value === J.value && I.value && !B.value ? (d(), ge(Zf, {
              key: 0,
              initial: r.value,
              base: je.value,
              t: ne(l),
              write: ne(R)
            }, null, 8, ["initial", "base", "t", "write"])) : I.value && !u.value ? (d(), f(F, { key: 1 }, [
              ae.value && I.value.length ? (d(), f("small", tm, m(ne(l)("جست‌وجو، فیلتر و مرتب‌سازی جدول روی همین صفحه انجام می‌شود.", "Table search, filters and sorting apply to this page.")), 1)) : U("", !0),
              $e.value.length ? (d(), ge(_l, {
                key: i.value + j.value,
                title: e.title,
                columns: $e.value,
                rows: se.value,
                "row-key": "_idx",
                views: ["table", "cards", "list"],
                features: { actions: !0, filters: !0, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !ae.value, size: !ae.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: ne(l)("fa", "en")
              }, {
                actions: re(({ row: D }) => [
                  L(ht, {
                    icon: "eye",
                    label: ne(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (me) => P(D)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : I.value.length ? (d(), ge(wa, {
                key: 2,
                value: I.value,
                t: ne(l)
              }, null, 8, ["value", "t"])) : (d(), ge(ne(Wa), {
                key: 3,
                title: ne(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              ae.value ? (d(), f("div", lm, [
                v("div", nm, [
                  x.value.params.some((D) => D.name === "pageSize") ? (d(), f("label", am, [
                    ee(m(ne(l)("ردیف", "Rows")) + " ", 1),
                    L(Be, null, {
                      default: re(() => [
                        ye(v("select", {
                          "onUpdate:modelValue": O[7] || (O[7] = (D) => s.value.pageSize = D),
                          disabled: c.value,
                          onChange: O[8] || (O[8] = (D) => $(1 - j.value))
                        }, [
                          (d(), f(F, null, de([10, 20, 50, 100], (D) => v("option", {
                            key: D,
                            value: D
                          }, m(D.toLocaleString(ne(l)("fa", "en"))), 9, sm)), 64))
                        ], 40, im), [
                          [
                            Ge,
                            s.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : U("", !0),
                  v("span", om, m(ne(l)("صفحهٔ ", "Page ")) + m(j.value.toLocaleString(ne(l)("fa", "en"))), 1),
                  j.value > 1 || Ae.value ? (d(), ge(ne(Ql), {
                    key: 1,
                    "model-value": j.value,
                    locale: ne(l)("fa", "en"),
                    total: Math.max(j.value + +!!Ae.value, Math.ceil((((A = r.value) == null ? void 0 : A.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": O[9] || (O[9] = (D) => !c.value && $(D - j.value))
                  }, null, 8, ["model-value", "locale", "total"])) : U("", !0)
                ])
              ])) : U("", !0)
            ], 64)) : U("", !0),
            Q.value.length ? (d(), f("div", um, [
              (d(!0), f(F, null, de(Q.value, (D) => (d(), f("button", {
                class: "link",
                onClick: (me) => z(D)
              }, m(D[4]), 9, rm))), 256))
            ])) : U("", !0),
            (X = r.value) != null && X.token || (q = r.value) != null && q.activationKey ? (d(), f("p", dm, m(ne(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : U("", !0),
            e.module === "customer" && ((le = N.value) != null && le.id) && ((Z = x.value.resource) != null && Z.endsWith("Customer")) && x.value.method === "get" ? (d(), ge(nv, {
              key: N.value.id,
              customer: N.value,
              write: ne(R),
              t: ne(l),
              onReload: W
            }, null, 8, ["customer", "write", "t"])) : U("", !0),
            N.value && ["customer", "referral", "discount"].includes(e.module) ? (d(), ge(Sf, {
              key: 5,
              record: N.value,
              types: V.value,
              module: e.module,
              t: ne(l)
            }, null, 8, ["record", "types", "module", "t"])) : u.value != null || !I.value && r.value != null ? (d(), ge(wa, {
              key: 6,
              value: u.value ?? r.value,
              t: ne(l)
            }, null, 8, ["value", "t"])) : U("", !0),
            (ve = r.value) != null && ve.ticket ? (d(!0), f(F, { key: 7 }, de(r.value.messages, (D) => (d(), f(F, null, [
              (d(!0), f(F, null, de(ne(ro)(D), (me, ke) => (d(), f("a", {
                key: me,
                href: je.value + "/tickets/download?id=" + encodeURIComponent(r.value.ticket.id) + "&file=" + encodeURIComponent(me.slice(6)),
                download: ""
              }, m(ne(l)("دریافت پیوست", "Download attachment")) + " · " + m(D.authorName) + " · " + m(ke + 1), 9, cm))), 128))
            ], 64))), 256)) : U("", !0),
            N.value ? (d(), f("div", fm, [
              (d(!0), f(F, null, de(he.value, (D) => (d(), f("button", {
                key: D.key,
                disabled: c.value,
                onClick: (me) => _(D, N.value)
              }, m(D.title), 9, vm))), 128))
            ])) : U("", !0)
          ], 64)) : U("", !0)
        ], 64)) : U("", !0)
      ], 40, Kv);
    };
  }
};
function ut(e, t, l, n, a) {
  return (i) => () => fe(mm, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const hm = ut("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), pm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hm
}, Symbol.toStringTag, { value: "Module" })), gm = ["id"], ym = { class: "place-actions" }, bm = { key: 1 }, km = { key: 1 }, Ja = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = T([]), n = T([]), a = T(!1), i = T(""), s = T(""), o = T({}), r = T(!1), u = T(!1), c = ce(() => l.value.map(Ri)), p = ce(() => t[e.depth]), h = ce(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...p.value.code ? [{ key: p.value.code, label: p.value.caption, width: 140 }] : []]);
    async function y(E, R = "GET", x) {
      const B = await fetch("/v1/api/" + E, { method: R, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: x && JSON.stringify(x) });
      if (!B.ok) throw Error(B.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return R === "GET" ? B.json() : null;
    }
    let g;
    async function b() {
      g == null || g.abort();
      const E = g = new AbortController(), R = e.depth;
      a.value = !0, i.value = "";
      try {
        const [x, B] = await Promise.all([Ca(t[R].api, E.signal), R ? Ca(t[R - 1].api, E.signal) : []]);
        if (E.signal.aborted) return;
        n.value = x.map((K) => ({ ...K, parent: Ri(K.province || K.country || {}).label })), l.value = B;
      } catch {
        E.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        E === g && (a.value = !1);
      }
    }
    function k(E = {}, R = !1) {
      var x, B;
      i.value = s.value = "", o.value = { ...E, parentId: ((x = E.province) == null ? void 0 : x.id) || ((B = E.country) == null ? void 0 : B.id) }, u.value = R, r.value = !0;
    }
    async function C() {
      var oe, _;
      if (a.value) return;
      const { id: E, name: R } = o.value;
      if (!(R != null && R.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: x, code: B } = p.value, K = l.value.find((ue) => ue.id === o.value.parentId);
      if (e.depth && !K && !u.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const J = { name: R.trim(), countryId: e.depth === 1 ? K == null ? void 0 : K.id : (oe = K == null ? void 0 : K.country) == null ? void 0 : oe.id, provinceId: e.depth === 2 ? K == null ? void 0 : K.id : void 0 };
      B && (J[B] = ((_ = o.value[B]) == null ? void 0 : _.trim()) || null), a.value = !0;
      try {
        await y(x + (E ? "/" + E : ""), u.value ? "DELETE" : E ? "PUT" : "POST", u.value ? void 0 : J), r.value = !1, s.value = u.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (ue) {
        i.value = ue.message;
        return;
      } finally {
        a.value = !1;
      }
      await b();
    }
    return (E, R) => (d(), f("details", {
      id: e.anchor,
      class: "places",
      onToggle: R[8] || (R[8] = Ve((x) => x.target.open && b(), ["self"]))
    }, [
      v("summary", null, m(p.value.title), 1),
      r.value ? U("", !0) : (d(), ge(xl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: R[0] || (R[0] = (x) => i.value = "")
      }, null, 8, ["message"])),
      L(xl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: R[1] || (R[1] = (x) => s.value = "")
      }, null, 8, ["message"]),
      (d(), ge(_l, {
        "action-width": 170,
        key: e.depth,
        title: p.value.title,
        rows: n.value,
        columns: h.value,
        "row-key": "id",
        locale: e.t("fa", "en"),
        views: ["table", "cards", "list"],
        features: { actions: !0, filters: !0, density: !0, persist: !0 },
        "storage-key": "places-" + e.depth,
        "aria-busy": a.value
      }, {
        toolbar: re(() => [
          L(Fe, {
            class: "add-action",
            disabled: a.value,
            onClick: R[2] || (R[2] = (x) => k())
          }, {
            default: re(() => [
              ee(m(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: re(({ row: x }) => [
          v("div", ym, [
            L(ht, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (B) => k(x)
            }, null, 8, ["label", "disabled", "onClick"]),
            L(ht, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (B) => k(x, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      L(el, {
        modelValue: r.value,
        "onUpdate:modelValue": [
          R[6] || (R[6] = (x) => r.value = x),
          R[7] || (R[7] = (x) => i.value = "")
        ],
        title: p.value.title
      }, {
        default: re(() => [
          v("form", {
            onSubmit: Ve(C, ["prevent"])
          }, [
            i.value ? (d(), ge(ne(cl), {
              key: 0,
              tone: "danger"
            }, {
              default: re(() => [
                ee(m(i.value), 1)
              ]),
              _: 1
            })) : U("", !0),
            u.value ? (d(), f("p", bm, m(o.value.name) + " · " + m(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (d(), f(F, { key: 2 }, [
              L(Le, {
                modelValue: o.value.name,
                "onUpdate:modelValue": R[3] || (R[3] = (x) => o.value.name = x),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (d(), ge(jt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": R[4] || (R[4] = (x) => o.value.parentId = x),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : U("", !0),
              e.depth && o.value.id ? (d(), f("small", km, m(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : U("", !0),
              p.value.code ? (d(), ge(Le, {
                key: 2,
                modelValue: o.value[p.value.code],
                "onUpdate:modelValue": R[5] || (R[5] = (x) => o.value[p.value.code] = x),
                name: p.value.code,
                label: p.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : U("", !0)
            ], 64)),
            L(Fe, {
              type: "submit",
              tone: u.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: re(() => [
                ee(m(u.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, gm));
  }
}, wm = (e) => () => fe(Ja, { t: e, depth: 2, anchor: "cities" }), Cm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wm
}, Symbol.toStringTag, { value: "Module" })), $m = ut("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Sm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $m
}, Symbol.toStringTag, { value: "Module" })), xm = { class: "library" }, Vm = { class: "media-space" }, Im = ["max", "value", "aria-label"], Tm = ["disabled"], Pm = {
  key: 0,
  class: "file-actions"
}, Em = ["disabled"], Om = ["disabled"], Um = ["disabled"], Am = ["disabled", "aria-pressed"], Mm = ["disabled"], Rm = { key: 0 }, Nm = { key: 1 }, jm = { value: "" }, Dm = {
  key: 3,
  role: "alert"
}, qm = ["disabled"], Lm = ["aria-label"], Fm = ["aria-pressed", "disabled", "onClick"], Bm = { value: "" }, zm = ["disabled"], Hm = {
  key: 2,
  role: "alert"
}, Km = { role: "status" }, Wm = { class: "media-cards" }, Jm = ["aria-pressed", "onClick"], Gm = { key: 0 }, Xm = ["src", "alt"], Ym = { key: 2 }, Zm = { key: 3 }, Qm = {
  key: 4,
  class: "pair"
}, _m = ["disabled"], eh = ["disabled"], th = ["src", "alt"], lh = ["href"], nh = {
  key: 1,
  role: "alert"
}, ah = ["disabled"], ih = ["disabled"], co = /* @__PURE__ */ tl({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = T([]), a = T([]), i = T(0), s = T(0), o = T(0), r = T(0), u = T(""), c = T(""), p = T(!1), h = T(!1), y = T(""), g = T(""), b = T(!1), k = T(), C = T(), E = T(""), R = T(!!e.picker), x = (he) => "/media/library/" + he;
    function B(he) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        he >= 1073741824 ? he / 1073741824 : he >= 1048576 ? he / 1048576 : he / 1024
      ) + (he >= 1073741824 ? " GiB" : he >= 1048576 ? " MiB" : " KiB");
    }
    async function K(he, j = "GET", ae) {
      const Ae = await fetch("/api/v1/media" + he, {
        method: j,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": ae instanceof File ? "application/octet-stream" : "application/json"
        },
        body: ae,
        cache: "no-store"
      });
      if (!Ae.ok) throw Ae.status;
      if (Ae.status !== 204) return Ae.json();
    }
    async function J(he) {
      if (!h.value) {
        h.value = !0, y.value = "", g.value = "";
        try {
          await he();
        } catch (j) {
          const ae = {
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
          y.value = ae[Number(j)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          h.value = !1;
        }
      }
    }
    const oe = T([]), _ = T(!1), ue = T(""), ie = T(""), W = T(!1), G = ce(() => Array.from(new Set(a.value.flatMap((he) => he.split("/").map((j, ae, Ae) => Ae.slice(0, ae + 1).join("/")))))), Q = ce(() => G.value.filter((he) => he.split("/").slice(0, -1).join("/") === c.value)), Y = ce(() => c.value ? c.value.split("/").map((he, j, ae) => ae.slice(0, j + 1).join("/")) : []);
    function z(he) {
      c.value = E.value = he, u.value = "", p.value = !1, J(() => V());
    }
    function pe(he) {
      if (e.picker) return l("pick", he.id);
      if (!_.value) return $e(he);
      oe.value = oe.value.includes(he) ? oe.value.filter((j) => j !== he) : [...oe.value, he];
    }
    function w(he) {
      y.value = "", ue.value = he, ie.value = he === "rename" ? c.value : he === "create" && c.value ? c.value + "/" : "", W.value = !0;
    }
    function I() {
      J(async () => {
        const he = ue.value === "move";
        await K("?organize=1", "POST", JSON.stringify({
          action: ue.value,
          source: he || ue.value === "create" ? "" : c.value,
          destination: ie.value.trim(),
          files: he ? oe.value.map(({ id: j, revision: ae }) => ({ id: j, revision: ae })) : []
        })), c.value = E.value = ue.value === "remove" ? Y.value.at(-2) || "" : ie.value.trim(), W.value = _.value = !1, u.value = "", p.value = !1, await V(), g.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function V(he = 0) {
      const j = await K(
        "?" + new URLSearchParams({
          q: u.value,
          folder: c.value,
          unused: p.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(he)
        })
      );
      oe.value = [], n.value = j.files, a.value = j.folders, i.value = j.used, s.value = j.quota, o.value = j.total, r.value = he;
    }
    ft(() => J(() => V()));
    function se() {
      const he = C.value;
      he && J(async () => {
        const j = await K(
          "?" + new URLSearchParams({
            name: he.name,
            imageOnly: String(!!e.picker),
            public: String(R.value),
            folder: E.value
          }),
          "POST",
          he
        );
        u.value = "", c.value = E.value, p.value = !1, C.value = void 0, await V(), g.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + j.name, e.picker && j.thumbnail && l("pick", j.id);
      });
    }
    function $e(he) {
      y.value = "", k.value = { ...he }, b.value = !0;
    }
    async function je(he = !1) {
      const j = k.value;
      he && !await Bt(e.t("فایل حذف شود؟ ", "Delete file? ") + j.name) || J(async () => {
        await K(
          "/" + j.id,
          he ? "DELETE" : "PUT",
          JSON.stringify({
            name: j.name,
            folder: j.folder,
            public: j.public,
            alt: j.alt,
            revision: j.revision
          })
        ), b.value = !1, await V(), g.value = e.t("انجام شد.", "Done.");
      });
    }
    return (he, j) => (d(), f("div", xm, [
      v("div", Vm, [
        v("strong", null, [
          ee(m(e.t("فضای آزاد", "Available")) + " · ", 1),
          v("bdi", null, m(B(Math.max(0, s.value - i.value))), 1)
        ]),
        v("span", null, m(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("bdi", null, m(B(i.value)) + " / " + m(B(s.value)), 1),
        v("progress", {
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, Im)
      ]),
      v("form", {
        class: "media-tools",
        onSubmit: Ve(se, ["prevent"])
      }, [
        L(Kn, {
          modelValue: C.value,
          "onUpdate:modelValue": j[0] || (j[0] = (ae) => C.value = ae),
          disabled: h.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        L(Le, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: E.value,
          "onUpdate:modelValue": j[1] || (j[1] = (ae) => E.value = ae),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? U("", !0) : (d(), ge(Dt, {
          key: 0,
          kind: "switch",
          modelValue: R.value,
          "onUpdate:modelValue": j[2] || (j[2] = (ae) => R.value = ae)
        }, {
          default: re(() => [
            ee(m(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", {
          class: "add-action",
          disabled: h.value || !C.value
        }, m(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Tm)
      ], 32),
      v("small", null, m(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? U("", !0) : (d(), f("div", Pm, [
        v("button", {
          class: "add-action",
          disabled: h.value,
          onClick: j[3] || (j[3] = (ae) => w("create"))
        }, m(e.t("پوشهٔ جدید", "New folder")), 9, Em),
        c.value ? (d(), f("button", {
          key: 0,
          disabled: h.value,
          onClick: j[4] || (j[4] = (ae) => w("rename"))
        }, m(e.t("تغییر مسیر پوشه", "Rename folder")), 9, Om)) : U("", !0),
        c.value && !Q.value.length && !o.value ? (d(), f("button", {
          key: 1,
          disabled: h.value,
          onClick: j[5] || (j[5] = (ae) => w("remove"))
        }, m(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, Um)) : U("", !0),
        v("button", {
          disabled: h.value,
          "aria-pressed": _.value,
          onClick: j[6] || (j[6] = (ae) => {
            _.value = !_.value, oe.value = [];
          })
        }, m(_.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, Am),
        oe.value.length ? (d(), f("button", {
          key: 2,
          disabled: h.value,
          onClick: j[7] || (j[7] = (ae) => w("move"))
        }, m(e.t("انتقال", "Move")) + " · " + m(oe.value.length.toLocaleString(e.t("fa", "en"))), 9, Mm)) : U("", !0)
      ])),
      L(el, {
        modelValue: W.value,
        "onUpdate:modelValue": j[10] || (j[10] = (ae) => W.value = ae),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: re(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: Ve(I, ["prevent"])
          }, [
            ue.value === "remove" ? (d(), f("p", Rm, [
              ee(m(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, m(c.value), 1)
            ])) : ue.value === "move" ? (d(), f("label", Nm, [
              ee(m(e.t("مقصد", "Destination")), 1),
              L(Be, null, {
                default: re(() => [
                  ye(v("select", {
                    "onUpdate:modelValue": j[8] || (j[8] = (ae) => ie.value = ae)
                  }, [
                    v("option", jm, m(e.t("ریشه", "Root")), 1),
                    (d(!0), f(F, null, de(G.value, (ae) => (d(), f("option", { key: ae }, m(ae), 1))), 128))
                  ], 512), [
                    [Ge, ie.value]
                  ])
                ]),
                _: 1
              })
            ])) : (d(), ge(Le, {
              key: 2,
              modelValue: ie.value,
              "onUpdate:modelValue": j[9] || (j[9] = (ae) => ie.value = ae),
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            y.value ? (d(), f("p", Dm, m(y.value), 1)) : U("", !0),
            v("button", { disabled: h.value }, m(ue.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, qm)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (d(), f("nav", {
        key: 1,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (d(!0), f(F, null, de(["", ...Y.value, ...Q.value], (ae) => (d(), f("button", {
          type: "button",
          "aria-pressed": c.value === ae,
          disabled: h.value,
          onClick: (Ae) => z(ae)
        }, [
          L(Ye, {
            name: "folder-open",
            size: 17
          }),
          ee(m(ae.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, Fm))), 256))
      ], 8, Lm)) : U("", !0),
      v("form", {
        class: "media-tools",
        onSubmit: j[15] || (j[15] = Ve((ae) => J(() => V()), ["prevent"]))
      }, [
        L(Le, {
          modelValue: u.value,
          "onUpdate:modelValue": j[11] || (j[11] = (ae) => u.value = ae),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          ee(m(e.t("پوشه", "Folder")), 1),
          L(Be, null, {
            default: re(() => [
              ye(v("select", {
                "onUpdate:modelValue": j[12] || (j[12] = (ae) => c.value = ae),
                onChange: j[13] || (j[13] = (ae) => z(c.value))
              }, [
                v("option", Bm, m(e.t("همه", "All")), 1),
                (d(!0), f(F, null, de(G.value, (ae) => (d(), f("option", { key: ae }, m(ae), 1))), 128))
              ], 544), [
                [Ge, c.value]
              ])
            ]),
            _: 1
          })
        ]),
        L(Dt, {
          modelValue: p.value,
          "onUpdate:modelValue": j[14] || (j[14] = (ae) => p.value = ae)
        }, {
          default: re(() => [
            ee(m(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: h.value }, m(e.t("جست‌وجو در رسانه", "Find media")), 9, zm)
      ], 32),
      y.value && !b.value && !W.value ? (d(), f("p", Hm, m(y.value), 1)) : U("", !0),
      v("p", Km, m(h.value ? e.t("در حال پردازش…", "Working…") : g.value), 1),
      v("div", Wm, [
        (d(!0), f(F, null, de(n.value, (ae) => (d(), f("button", {
          key: ae.id,
          type: "button",
          class: "asset",
          "aria-pressed": _.value ? oe.value.includes(ae) : void 0,
          onClick: (Ae) => pe(ae)
        }, [
          _.value ? (d(), f("span", Gm, m(oe.value.includes(ae) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : U("", !0),
          ae.thumbnail ? (d(), f("img", {
            key: 1,
            src: x(ae.id) + "?thumb=1",
            alt: ae.alt,
            loading: "lazy"
          }, null, 8, Xm)) : (d(), f("bdi", Ym, m(ae.mime), 1)),
          j[25] || (j[25] = ee()),
          v("bdi", null, m(ae.name), 1),
          v("small", null, m(ae.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + m(B(ae.size + ae.thumbnail)) + " · " + m(ae.references) + " " + m(e.t("ارجاع", "links")), 1)
        ], 8, Jm))), 128))
      ]),
      !o.value && !h.value ? (d(), f("p", Zm, m(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : U("", !0),
      o.value > 30 ? (d(), f("div", Qm, [
        v("button", {
          type: "button",
          disabled: !r.value,
          onClick: j[16] || (j[16] = (ae) => J(() => V(r.value - 30)))
        }, m(e.t("قبلی", "Previous")), 9, _m),
        v("button", {
          type: "button",
          disabled: r.value + 30 >= o.value,
          onClick: j[17] || (j[17] = (ae) => J(() => V(r.value + 30)))
        }, m(e.t("بعدی", "Next")), 9, eh)
      ])) : U("", !0),
      L(el, {
        modelValue: b.value,
        "onUpdate:modelValue": j[24] || (j[24] = (ae) => b.value = ae),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: re(() => [
          k.value ? (d(), f("form", {
            key: 0,
            onSubmit: j[23] || (j[23] = Ve((ae) => je(), ["prevent"]))
          }, [
            v("bdi", null, m(k.value.id), 1),
            k.value.thumbnail ? (d(), f("img", {
              key: 0,
              src: x(k.value.id) + "?thumb=1",
              alt: k.value.alt
            }, null, 8, th)) : U("", !0),
            L(Le, {
              required: "",
              modelValue: k.value.name,
              "onUpdate:modelValue": j[18] || (j[18] = (ae) => k.value.name = ae),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            L(Le, {
              modelValue: k.value.folder,
              "onUpdate:modelValue": j[19] || (j[19] = (ae) => k.value.folder = ae),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            L(Le, {
              modelValue: k.value.alt,
              "onUpdate:modelValue": j[20] || (j[20] = (ae) => k.value.alt = ae),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            L(Dt, {
              modelValue: k.value.public,
              "onUpdate:modelValue": j[21] || (j[21] = (ae) => k.value.public = ae),
              disabled: !!k.value.references
            }, {
              default: re(() => [
                ee(m(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: x(k.value.id) + "?download=1"
            }, m(e.t("دریافت فایل", "Download")), 9, lh),
            y.value ? (d(), f("p", nh, m(y.value), 1)) : U("", !0),
            v("button", { disabled: h.value }, m(e.t("ذخیرهٔ فایل", "Save file")), 9, ah),
            v("button", {
              class: "link",
              type: "button",
              disabled: h.value || !!k.value.references,
              onClick: j[22] || (j[22] = (ae) => je(!0))
            }, m(e.t("حذف فایل", "Delete file")), 9, ih)
          ], 32)) : U("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Tn = /* @__PURE__ */ tl({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = T(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (d(), f(F, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, m(e.label), 1),
      (d(), ge(su, { to: "body" }, [
        L(el, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: re(() => [
            l.value ? (d(), ge(co, {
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
}), sh = ["id"], oh = ["aria-pressed", "onClick"], uh = { class: "pub-grid" }, rh = ["placeholder", "aria-label"], dh = { class: "pub-line" }, ch = { key: 0 }, fh = ["onClick", "aria-pressed"], vh = ["title"], mh = {
  key: 0,
  "aria-hidden": "true"
}, hh = ["value"], ph = { key: 0 }, gh = { key: 0 }, yh = { class: "pub-line" }, bh = ["aria-label"], kh = {
  key: 0,
  class: "pub-check"
}, wh = ["onUpdate:modelValue"], Ch = ["value"], $h = { class: "pub-line" }, Sh = ["src"], xh = ["onClick"], Vh = { key: 6 }, Ih = { class: "pub-line" }, Th = ["onUpdate:modelValue", "aria-label"], Ph = { class: "pub-check" }, Eh = ["disabled"], Oh = ["href"], Uh = ["disabled"], Ah = {
  role: "status",
  "aria-live": "polite"
}, fo = /* @__PURE__ */ tl({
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
    }, i = T([]), s = T([]), o = T([]), r = T([]), u = T({}), c = T("page"), p = T("header"), h = T(!1), y = T(""), g = T(""), b = T(""), k = T(""), C = T({}), E = T({}), R = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function x(w) {
      const I = w ? { ...i.value.find((V) => V.id === w.id) || w } : t ? {
        location: p.value,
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
      }, k.value = (I.tags || []).join("، ");
      for (const V of Object.keys(R)) {
        const se = I[V] ? new Date(I[V]) : null, $e = se ? new Date(se.getTime() - se.getTimezoneOffset() * 6e4).toISOString() : "";
        C.value[V] = $e.slice(0, 10), E.value[V] = $e.slice(11, 16) || "00:00";
      }
    }
    x();
    async function B(w, I = "GET", V) {
      const se = await fetch(w, {
        method: I,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: V ? JSON.stringify(V) : void 0
      });
      if (!se.ok)
        throw new Error(
          se.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : se.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return se.status === 204 ? null : se.json();
    }
    async function K(w) {
      if (!h.value) {
        h.value = !0, y.value = "";
        try {
          await w();
        } catch (I) {
          y.value = I.message;
        } finally {
          h.value = !1;
        }
      }
    }
    async function J() {
      const [w, I, V] = await Promise.all([
        B(l),
        B("/api/v1/catalog/taxonomy"),
        t ? B("/api/v1/content") : null
      ]);
      i.value = w, o.value = I.terms, s.value = V || w, await oe();
    }
    async function oe() {
      const w = await B(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(b.value)
      ), I = r.value.filter(
        (V) => {
          var se;
          return u.value.target === V.id || ((se = u.value.products) == null ? void 0 : se.includes(V.id));
        }
      );
      r.value = [
        ...new Map([...I, ...w].map((V) => [V.id, V])).values()
      ];
    }
    function _(w) {
      t ? p.value = w : c.value = w, g.value = "", y.value = "", x();
    }
    const ue = ce(
      () => i.value.filter(
        (w) => t ? w.location === p.value : w.kind === c.value
      )
    );
    function ie(w, I) {
      const V = [w.title || w.name];
      let se = w.parent;
      for (; se && V.length < 10; ) {
        const $e = I.find((je) => je.id === se);
        if (!$e) break;
        V.unshift($e.title || $e.name), se = $e.parent;
      }
      return V.join(" / ");
    }
    const W = ce(() => {
      const w = t ? ue.value : i.value.filter((he) => he.kind === "category"), I = /* @__PURE__ */ new Map(), V = new Set(w.map((he) => he.id));
      for (const he of w) {
        const j = V.has(he.parent) ? he.parent : "";
        I.has(j) || I.set(j, []), I.get(j).push(he);
      }
      const se = [], $e = /* @__PURE__ */ new Set();
      function je(he, j, ae) {
        for (const Ae of (I.get(he) || []).sort((Me, gt) => Me.position - gt.position || Me.title.localeCompare(gt.title, "fa"))) {
          if ($e.has(Ae.id)) continue;
          $e.add(Ae.id);
          const Me = ae || Ae.id === u.value.id;
          se.push({ ...Ae, depth: j, omit: Me, label: ie(Ae, w), branch: I.has(Ae.id) }), je(Ae.id, j + 1, Me);
        }
      }
      return je("", 0, !1), se;
    }), G = ce(() => W.value.filter((w) => !w.omit)), Q = ce(() => (t || c.value === "category" ? W.value : ue.value.map((I) => ({ ...I, label: ie(I, i.value), depth: 0 }))).filter((I) => ct(I.label).includes(ct(g.value))));
    function Y(w) {
      const I = w === "product" ? r.value : w === "brand" || w === "category" ? o.value.filter((se) => se.kind === w) : s.value.filter(
        (se) => se.kind === (w === "topic" ? "category" : w)
      ), V = I.map((se) => ({ value: se.id, label: ie(se, I) }));
      if (w === "product")
        for (const se of t ? [u.value.target] : u.value.products || [])
          se && !V.some(($e) => $e.value === se) && V.push({
            value: se,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + se.slice(0, 8)
          });
      return V;
    }
    async function z(w = !1) {
      if (!w && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        y.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const I = { ...u.value };
      delete I.label, !(w && !await Bt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && K(async () => {
        if (!t) {
          I.tags = k.value.split(/[,،]/).map((V) => V.trim()).filter(Boolean);
          for (const V of Object.keys(R))
            I[V] = C.value[V] ? (/* @__PURE__ */ new Date(
              C.value[V] + "T" + (E.value[V] || "00:00")
            )).toISOString() : null;
        }
        await B(
          l + (I.id ? "/" + I.id : ""),
          w ? "DELETE" : I.id ? "PUT" : "POST",
          w ? { revision: I.revision } : I
        ), x(), await J(), y.value = w ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function pe(w) {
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
      onToggle: I[25] || (I[25] = Ve((V) => V.target.open && K(J), ["self"]))
    }, [
      v("summary", null, m(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (d(!0), f(F, null, de(t ? a : n, (V, se) => (d(), f("button", {
          "aria-pressed": se === (t ? p.value : c.value),
          onClick: ($e) => _(String(se))
        }, m(V), 9, oh))), 256))
      ]),
      v("div", uh, [
        v("div", null, [
          ye(v("input", {
            type: "search",
            "onUpdate:modelValue": I[0] || (I[0] = (V) => g.value = V),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, rh), [
            [Te, g.value]
          ]),
          v("div", dh, [
            v("button", {
              class: "link",
              onClick: I[1] || (I[1] = (V) => x())
            }, m(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: I[2] || (I[2] = (V) => K(J))
            }, m(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !Q.value.length && !h.value ? (d(), f("p", ch, m(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : U("", !0),
          v("ul", null, [
            (d(!0), f(F, null, de(Q.value, (V) => (d(), f("li", {
              key: V.id,
              class: He({ child: V.depth }),
              style: Gt({ paddingInlineStart: Math.min(V.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (se) => x(V),
                "aria-pressed": u.value.id === V.id
              }, [
                v("bdi", {
                  title: V.label
                }, [
                  V.depth ? (d(), f("span", mh, "↳ ")) : U("", !0),
                  ee(m(V.depth && !g.value ? V.title : V.label), 1)
                ], 8, vh),
                v("small", null, m(V.published ? V.start && Date.parse(V.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : V.end && Date.parse(V.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, fh)
            ], 6))), 128))
          ])
        ]),
        (d(), f("form", {
          onSubmit: I[24] || (I[24] = Ve((V) => z(), ["prevent"])),
          key: u.value.id || c.value + p.value
        }, [
          v("label", null, [
            ee(m(e.t("عنوان", "Title")), 1),
            ye(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": I[3] || (I[3] = (V) => u.value.title = V),
              dir: "auto"
            }, null, 512), [
              [Te, u.value.title]
            ])
          ]),
          t ? (d(), f(F, { key: 0 }, [
            v("label", null, [
              ee(m(e.t("نوع مقصد", "Destination type")), 1),
              L(Be, null, {
                default: re(() => [
                  ye(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": I[4] || (I[4] = (V) => u.value.kind = V),
                    onChange: I[5] || (I[5] = (V) => {
                      u.value.target = "", u.value.auto = !1;
                    })
                  }, [
                    (d(), f(F, null, de(n, (V, se) => v("option", { value: se }, m(V), 9, hh)), 64))
                  ], 544), [
                    [Ge, u.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            u.value.kind === "link" ? (d(), f("label", ph, [
              ee(m(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ye(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": I[6] || (I[6] = (V) => u.value.target = V),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Te, u.value.target]
              ])
            ])) : U("", !0)
          ], 64)) : (d(), f(F, { key: 1 }, [
            v("label", null, [
              ee(m(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ye(v("input", {
                name: "slug",
                "onUpdate:modelValue": I[7] || (I[7] = (V) => u.value.slug = V),
                dir: "auto"
              }, null, 512), [
                [Te, u.value.slug]
              ])
            ]),
            c.value === "banner" ? (d(), f("label", gh, [
              ee(m(e.t("پیوند بنر", "Banner URL")), 1),
              ye(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": I[8] || (I[8] = (V) => u.value.link = V)
              }, null, 512), [
                [Te, u.value.link]
              ])
            ])) : (d(), f(F, { key: 1 }, [
              v("label", null, [
                ee(m(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ye(v("textarea", {
                  "onUpdate:modelValue": I[9] || (I[9] = (V) => u.value.summary = V),
                  rows: "2"
                }, null, 512), [
                  [Te, u.value.summary]
                ])
              ]),
              v("label", null, [
                ee(m(e.t("متن", "Body")), 1),
                ye(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": I[10] || (I[10] = (V) => u.value.body = V),
                  rows: "6"
                }, null, 512), [
                  [Te, u.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (d(), f(F, { key: 2 }, [
              v("label", null, [
                ee(m(e.t("نویسنده", "Author")), 1),
                ye(v("input", {
                  "onUpdate:modelValue": I[11] || (I[11] = (V) => u.value.author = V)
                }, null, 512), [
                  [Te, u.value.author]
                ])
              ]),
              v("label", null, [
                ee(m(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ye(v("input", {
                  "onUpdate:modelValue": I[12] || (I[12] = (V) => k.value = V)
                }, null, 512), [
                  [Te, k.value]
                ])
              ])
            ], 64)) : U("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (d(), ge(jt, {
            key: 2,
            searchable: "",
            modelValue: u.value.parent,
            "onUpdate:modelValue": I[13] || (I[13] = (V) => u.value.parent = V),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...G.value.map((V) => ({ label: V.label, value: V.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : U("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (d(), f(F, { key: 3 }, [
            v("div", yh, [
              ye(v("input", {
                "onUpdate:modelValue": I[14] || (I[14] = (V) => b.value = V),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: I[15] || (I[15] = _t(Ve((V) => K(oe), ["prevent"]), ["enter"]))
              }, null, 40, bh), [
                [Te, b.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: I[16] || (I[16] = (V) => K(oe))
              }, m(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? U("", !0) : (d(), ge(jt, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": I[17] || (I[17] = (V) => u.value.products = V),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: Y("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : U("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (d(), f(F, { key: 4 }, [
            L(jt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: u.value.target,
              "onUpdate:modelValue": I[18] || (I[18] = (V) => u.value.target = V),
              options: Y(u.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(u.value.kind) ? (d(), f("label", kh, [
              ye(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": I[19] || (I[19] = (V) => u.value.auto = V)
              }, null, 512), [
                [xn, u.value.auto]
              ]),
              ee(m(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : U("", !0)
          ], 64)) : U("", !0),
          !t && c.value === "collection" ? (d(), f(F, { key: 5 }, [
            (d(), f(F, null, de(["category", "brand"], (V) => v("label", null, [
              ee(m(V === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              L(Be, null, {
                default: re(() => [
                  ye(v("select", {
                    "onUpdate:modelValue": (se) => u.value[V] = se
                  }, [
                    I[26] || (I[26] = v("option", { value: "" }, "—", -1)),
                    (d(!0), f(F, null, de(Y(V), (se) => (d(), f("option", {
                      value: se.value
                    }, m(se.label), 9, Ch))), 256))
                  ], 8, wh), [
                    [Ge, u.value[V]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            v("label", null, [
              ee(m(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              ye(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": I[20] || (I[20] = (V) => u.value.maxPrice = V)
              }, null, 512), [
                [
                  Te,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : U("", !0),
          (d(!0), f(F, null, de(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (V) => (d(), f("div", $h, [
            u.value[V] ? (d(), f("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[V] + "?thumb=1",
              alt: ""
            }, null, 8, Sh)) : U("", !0),
            L(Tn, {
              t: e.t,
              label: V === "icon" ? e.t("انتخاب آیکون", "Pick icon") : V === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (se) => u.value[V] = se
            }, null, 8, ["t", "label", "onPick"]),
            u.value[V] ? (d(), f("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (se) => u.value[V] = ""
            }, m(e.t("برداشتن", "Remove")), 9, xh)) : U("", !0)
          ]))), 256)),
          v("label", null, [
            ee(m(e.t("ترتیب", "Position")), 1),
            ye(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": I[21] || (I[21] = (V) => u.value.position = V),
              required: ""
            }, null, 512), [
              [
                Te,
                u.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? U("", !0) : (d(), f("details", Vh, [
            v("summary", null, m(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (d(), f(F, null, de(R, (V, se) => v("div", Ih, [
              L(In, {
                modelValue: C.value[se],
                "onUpdate:modelValue": ($e) => C.value[se] = $e,
                label: V,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ye(v("input", {
                type: "time",
                "onUpdate:modelValue": ($e) => E.value[se] = $e,
                "aria-label": V
              }, null, 8, Th), [
                [Te, E.value[se]]
              ])
            ])), 64))
          ])),
          v("label", Ph, [
            ye(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": I[22] || (I[22] = (V) => u.value.published = V)
            }, null, 512), [
              [xn, u.value.published]
            ]),
            ee(m(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: h.value }, m(e.t("ذخیره تغییرها", "Save entry")), 9, Eh),
          !t && u.value.id && u.value.published && c.value !== "banner" ? (d(), f("a", {
            key: 7,
            href: pe(u.value),
            target: "_blank",
            rel: "noopener"
          }, m(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Oh)) : U("", !0),
          u.value.id ? (d(), f("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: h.value,
            onClick: I[23] || (I[23] = (V) => z(!0))
          }, m(e.t("حذف مورد", "Delete entry")), 9, Uh)) : U("", !0),
          v("p", Ah, m(h.value ? e.t("در حال دریافت…", "Loading…") : y.value), 1)
        ], 32))
      ])
    ], 40, sh));
  }
}), Mh = (e) => () => fe(fo, { t: e, module: "content" }), Rh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mh
}, Symbol.toStringTag, { value: "Module" })), Nh = ut("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), jh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Nh
}, Symbol.toStringTag, { value: "Module" })), Dh = ut("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), qh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dh
}, Symbol.toStringTag, { value: "Module" })), Lh = ut("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), Fh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lh
}, Symbol.toStringTag, { value: "Module" })), Bh = ut("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), zh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Bh
}, Symbol.toStringTag, { value: "Module" })), Hh = (e) => {
  const t = T(!1);
  return () => fe("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    fe("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? fe(co, { t: e }) : null
  ]);
}, Kh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hh
}, Symbol.toStringTag, { value: "Module" })), Wh = ut("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), Jh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wh
}, Symbol.toStringTag, { value: "Module" })), Gh = (e) => () => fe(Ja, { t: e, depth: 0, anchor: "locations" }), Xh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gh
}, Symbol.toStringTag, { value: "Module" })), Yh = ut("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), Zh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yh
}, Symbol.toStringTag, { value: "Module" })), Qh = (e) => () => fe(fo, { t: e, module: "navigation" }), _h = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Qh
}, Symbol.toStringTag, { value: "Module" })), ep = ut("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), tp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ep
}, Symbol.toStringTag, { value: "Module" })), lp = ut("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), np = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lp
}, Symbol.toStringTag, { value: "Module" })), ap = ut("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), ip = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ap
}, Symbol.toStringTag, { value: "Module" })), sp = { class: "place-actions" }, op = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var y, g;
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
    ], o = new Set((g = (y = document.querySelector("#app")) == null ? void 0 : y.dataset.pages) == null ? void 0 : g.split(/\s+/)), r = T({}), u = T({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function c(b, k) {
      location.hash = k + "?item=" + encodeURIComponent(b.id);
    }
    async function p(b) {
      var E, R;
      const k = b.filter((x) => !(x.id in r.value)).map((x) => x.id);
      if (o.has("popular") && k.length) {
        for (const x of k) r.value[x] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(k.map((x) => ["item", x]))).then((x) => x.ok ? x.json() : null).then((x) => {
          if (x != null && x.counts) for (const B of k) r.value[B] = x.counts[B] ?? 0;
        }).catch(() => {
        });
      }
      const C = new URLSearchParams();
      for (const x of b) !x.photo && !(x.id in u.value) && (u.value[x.id] = null, C.append("preview", x.id));
      if (C.size)
        try {
          const x = await fetch("/api/v1/catalog/variants?" + C);
          if (!x.ok) throw Error();
          for (const B of (await x.json()).rows) u.value[B.item.id] = ((R = (E = B.images) == null ? void 0 : E[0]) == null ? void 0 : R.url) || null;
        } catch {
        }
    }
    const h = ce(() => t.rows.map((b) => {
      var k, C;
      return {
        likes: r.value[b.item.id] ?? "—",
        id: b.item.id,
        title: b.item.title,
        code: b.item.code,
        price: b.price / (i ? 10 : 1),
        stock: b.item.totalInventory,
        barcode: b.item.barcode,
        photo: ((C = (k = b.images) == null ? void 0 : k[0]) == null ? void 0 : C.url) || u.value[b.item.id],
        state: b.item.isActive ? b.item.isSellable ? b.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: b
      };
    }));
    return (b, k) => (d(), ge(_l, {
      "action-width": 198,
      onVisible: p,
      rows: h.value,
      columns: s,
      locale: ne(n),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards", "list"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: re(() => [
        L(Fe, {
          class: "add-action",
          onClick: k[0] || (k[0] = (C) => l())
        }, {
          default: re(() => [
            ee(m(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": re(({ row: C }) => [
        v("span", {
          class: He(["state-chip", C.source.item.isActive && C.source.item.isSellable && C.stock > 0 ? "success" : "warning"])
        }, m(C.state), 3)
      ]),
      "cell-price": re(({ value: C }) => [
        ee(m(ne(a).format(C)), 1)
      ]),
      "cell-stock": re(({ value: C }) => [
        ee(m(ne(a).format(C)), 1)
      ]),
      actions: re(({ row: C }) => [
        v("div", sp, [
          ne(o).has("ratings") ? (d(), ge(ht, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (E) => c(C, "ratings")
          }, null, 8, ["label", "onClick"])) : U("", !0),
          ne(o).has("reviews") ? (d(), ge(ht, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (E) => c(C, "reviews")
          }, null, 8, ["label", "onClick"])) : U("", !0),
          L(ht, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + C.title,
            onClick: (E) => b.$emit("edit", C.source)
          }, null, 8, ["label", "onClick"]),
          L(ht, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + C.title,
            onClick: (E) => b.$emit("remove", C.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function up(e) {
  const t = T(""), l = T(), n = T([]), a = T([]), i = T(), s = T(""), o = T(!1);
  async function r(y) {
    if (!(o.value || !await Bt(e("این قلم حذف شود؟ ", "Delete this item? ") + y.item.title + " · " + y.item.code))) {
      o.value = !0;
      try {
        const g = await fetch("/v1/api/Item/" + encodeURIComponent(y.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!g.ok) {
          s.value = g.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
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
    const y = await fetch("/api/v1/catalog/variants");
    if (!y.ok) throw Error();
    const g = await y.json();
    n.value = g.rows, a.value = g.units;
  }
  function c() {
    var g;
    const y = location.hash.slice(1);
    if (y === "products" && (i.value = void 0), y.startsWith("products-edit-")) {
      i.value = n.value.find((k) => k.item.id === y.slice(14)), l.value = void 0, t.value = "";
      const b = i.value;
      b && !((g = b.images) != null && g.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(b.item.id)).then((k) => k.json()).then((k) => {
        var C, E, R;
        i.value === b && (t.value = ((R = (E = (C = k.rows[0]) == null ? void 0 : C.images) == null ? void 0 : E[0]) == null ? void 0 : R.url) || "");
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
  async function p(y) {
    y.preventDefault();
    const g = i.value;
    if (!g || o.value) return;
    const b = new FormData(y.target), k = (E) => b.get(E) === "" ? null : Number(b.get(E)), C = {
      Media: l.value,
      Revision: g.revision,
      Code: b.get("code"),
      Barcode: b.get("barcode") || null,
      IsActive: b.has("active"),
      IsSellable: b.has("sellable"),
      Price: k("price"),
      Stock: k("stock"),
      TaxRate: k("tax"),
      DutyRate: k("duty"),
      PrimaryUnitId: b.get("primary") || null,
      SecondaryUnitId: b.get("secondary") || null,
      UnitsRatio: k("ratio"),
      ConsumerFee: k("consumerFee"),
      Weight: k("weight"),
      Volume: k("volume")
    };
    o.value = !0;
    try {
      const E = await fetch("/api/v1/catalog/variants/" + g.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(C) });
      if (E.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!E.ok) throw Error();
      await u(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function h(y) {
    var E, R;
    const g = y.item, b = (x, B, K, J = "number", oe = {}) => fe("label", [x, fe("input", { type: J, name: B, value: K, dir: "ltr", min: 0, step: "any", ...oe })]), k = (x, B, K) => fe("label", [x, fe(Be, {}, () => fe("select", { name: B, value: (K == null ? void 0 : K.id) || "" }, [fe("option", { value: "" }, "—"), ...a.value.map((J) => fe("option", { value: J.id }, J.title))]))]), C = (x, B, K) => fe("label", { class: "check" }, [fe("input", { type: "checkbox", name: x, checked: K }), B]);
    return fe("form", { key: g.id, onSubmit: p }, [
      fe("h2", g.title),
      t.value && !((E = l.value) != null && E.length) ? fe("img", { src: t.value, alt: g.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : fe("div", { class: "gallery" }, (l.value ?? ((R = y.images) == null ? void 0 : R.map((x) => x.url)) ?? []).map((x, B, K) => fe("div", { key: x }, [
        fe("img", { src: x, alt: g.title, width: 72, height: 72 }),
        fe("button", { type: "button", class: "link", disabled: B === 0, onClick: () => l.value = [x, ...K.filter((J) => J !== x)] }, e("تصویر اصلی", "Cover")),
        fe("button", { type: "button", class: "link", onClick: () => l.value = K.filter((J) => J !== x) }, e("برداشتن", "Remove"))
      ]))),
      fe(Tn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (x) => {
        var K;
        const B = l.value ?? ((K = y.images) == null ? void 0 : K.map((J) => J.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...B, "/media/library/" + x]));
      } }),
      fe("div", { class: "pair" }, [b(e("کد کالا", "SKU"), "code", g.code, "text", { required: !0 }), b(e("بارکد", "Barcode"), "barcode", g.barcode, "text")]),
      fe("div", { class: "pair" }, [b(e("قیمت به ریال", "Price in IRR"), "price", y.price, "number", { required: !0, min: 1, step: 1 }), b(e("موجودی", "Stock"), "stock", g.totalInventory, "number", { required: !0, step: 1 })]),
      fe("div", { class: "pair" }, [k(e("واحد اصلی", "Primary unit"), "primary", g.primaryUnit), k(e("واحد دوم", "Secondary unit"), "secondary", g.secondaryUnit)]),
      fe("div", { class: "pair" }, [b(e("وزن", "Weight"), "weight", g.weight), b(e("حجم", "Volume"), "volume", g.volume)]),
      b(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", g.consumerFee),
      b(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", g.unitsRatio),
      fe("div", { class: "pair" }, [b(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", g.taxRate), b(e("نرخ عوارض", "Duty rate"), "duty", g.dutyRate)]),
      fe("div", { class: "pair" }, [C("active", e("فعال", "Active"), g.isActive), C("sellable", e("قابل فروش", "Sellable"), g.isSellable)]),
      fe("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      fe("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => fe("section", { id: "products" }, [
    s.value ? fe("p", { role: "status" }, s.value) : null,
    i.value ? h(i.value) : fe(op, { rows: n.value, t: e, onRemove: r, onEdit: (y) => {
      s.value = "", location.hash = "products-edit-" + y.item.id;
    } })
  ]);
}
const rp = "after", dp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: up,
  placement: rp
}, Symbol.toStringTag, { value: "Module" })), cp = (e) => () => fe(Ja, { t: e, depth: 1, anchor: "provinces" }), fp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: cp
}, Symbol.toStringTag, { value: "Module" })), vp = { id: "ratings" }, mp = ["disabled"], hp = { role: "status" }, pp = {
  key: 0,
  class: "subject-heading"
}, gp = ["src"], yp = { href: "#products" }, bp = { key: 1 }, kp = {
  key: 0,
  class: "moderation"
}, wp = { class: "stars" }, Cp = /* @__PURE__ */ tl({
  __name: "Ratings",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T([]), l = T(!1), n = T(""), a = T(""), i = T({ title: "", image: "" });
    async function s() {
      var p, h, y;
      const [r, u] = location.hash.slice(1).split("?");
      if (r !== "ratings") return;
      const c = new URLSearchParams(u).get("item") || "";
      if (a.value = c, i.value = { title: "", image: "" }, o(), c) try {
        const g = await fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(c));
        if (!g.ok) return;
        const b = (p = (await g.json()).rows) == null ? void 0 : p.find((k) => k.item.id === c);
        b && c === a.value && (i.value = { title: b.item.title, image: (y = (h = b.images) == null ? void 0 : h[0]) == null ? void 0 : y.url });
      } catch {
      }
    }
    ft(() => {
      window.addEventListener("hashchange", s), s();
    }), Pt(() => window.removeEventListener("hashchange", s));
    async function o(r = "", u = !1) {
      if (l.value && r) return;
      const c = a.value;
      l.value = !0, n.value = "";
      try {
        const p = "/checkout/api/ratings/pending";
        if (r && !(await fetch(p + "/" + r, {
          method: "PUT",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: JSON.stringify({ approve: u })
        })).ok)
          throw Error();
        const h = await fetch(p + "?authors=1&item=" + encodeURIComponent(c));
        if (c !== a.value) return;
        if (!h.ok) throw Error();
        const y = await h.json();
        t.value = y, c || window.dispatchEvent(new CustomEvent("ratings-count", { detail: t.value.length })), t.value.length || (n.value = e.t("امتیازی در صف نیست.", "Queue empty."));
      } catch {
        n.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
      } finally {
        l.value = !1;
      }
    }
    return (r, u) => (d(), f("section", vp, [
      v("h2", null, m(e.t("بررسی امتیازها", "Rating moderation")), 1),
      v("button", {
        disabled: l.value,
        onClick: u[0] || (u[0] = (c) => o())
      }, m(e.t("دریافت امتیازها", "Load pending ratings")), 9, mp),
      v("p", hp, m(n.value), 1),
      a.value ? (d(), f("div", pp, [
        i.value.image ? (d(), f("img", {
          key: 0,
          src: i.value.image,
          alt: "",
          width: "58",
          height: "58"
        }, null, 8, gp)) : U("", !0),
        v("strong", null, m(i.value.title), 1),
        v("a", yp, m(e.t("بازگشت به کالاها", "Products")), 1)
      ])) : U("", !0),
      a.value && !l.value && t.value.length && !t.value.some((c) => c.kind === "product" && c.key === a.value) ? (d(), f("p", bp, m(e.t("موردی در صف این کالا نیست.", "No pending entries for this product.")), 1)) : U("", !0),
      (d(!0), f(F, null, de(t.value, (c, p) => (d(), f(F, {
        key: c.id
      }, [
        !a.value || c.kind === "product" && c.key === a.value ? (d(), f("article", kp, [
          v("div", null, [
            v("strong", null, m(i.value.title || (c.kind === "seller" ? e.t("فروشگاه", "Store") : c.key)), 1),
            v("p", wp, m("★".repeat(c.stars)), 1)
          ]),
          L(ht, {
            icon: "badge-check",
            tone: "success",
            label: e.t("انتشار", "Publish"),
            disabled: l.value,
            onClick: (h) => o(c.id, !0)
          }, null, 8, ["label", "disabled", "onClick"]),
          L(ht, {
            icon: "trash",
            tone: "danger",
            label: e.t("رد", "Decline"),
            disabled: l.value,
            onClick: (h) => o(c.id, !1)
          }, null, 8, ["label", "disabled", "onClick"])
        ])) : U("", !0)
      ], 64))), 128))
    ]));
  }
}), $p = (e) => () => fe(Cp, { t: e }), Sp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $p
}, Symbol.toStringTag, { value: "Module" })), xp = ut("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Vp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xp
}, Symbol.toStringTag, { value: "Module" })), Ip = { id: "reviews" }, Tp = ["disabled"], Pp = { role: "status" }, Ep = {
  key: 0,
  class: "subject-heading"
}, Op = ["src"], Up = { href: "#products" }, Ap = { key: 1 }, Mp = {
  key: 0,
  class: "moderation"
}, Rp = { dir: "auto" }, Np = ["onUpdate:modelValue", "aria-label", "placeholder"], jp = /* @__PURE__ */ tl({
  __name: "Reviews",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T({}), l = T([]), n = T([]), a = T(!1), i = T(""), s = T(""), o = T({ title: "", image: "" });
    async function r() {
      var y, g, b;
      const [c, p] = location.hash.slice(1).split("?");
      if (c !== "reviews") return;
      const h = new URLSearchParams(p).get("item") || "";
      if (s.value = h, o.value = { title: "", image: "" }, u(), h) try {
        const k = await fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(h));
        if (!k.ok) return;
        const C = (y = (await k.json()).rows) == null ? void 0 : y.find((E) => E.item.id === h);
        C && h === s.value && (o.value = { title: C.item.title, image: (b = (g = C.images) == null ? void 0 : g[0]) == null ? void 0 : b.url });
      } catch {
      }
    }
    ft(() => {
      window.addEventListener("hashchange", r), r();
    }), Pt(() => window.removeEventListener("hashchange", r));
    async function u(c = "", p = !1) {
      if (a.value && c) return;
      const h = s.value;
      a.value = !0, i.value = "";
      try {
        const y = "/checkout/api/moderation";
        if (c && !(await fetch(y + "/" + c, {
          method: "PUT",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: JSON.stringify({ approve: p, reply: p ? t.value[c] : void 0 })
        })).ok)
          throw Error();
        const g = await fetch(y + "?authors=1&item=" + encodeURIComponent(h));
        if (h !== s.value) return;
        if (!g.ok) throw Error();
        const b = await g.json();
        l.value = b.reviews, n.value = b.items, h || window.dispatchEvent(new CustomEvent("reviews-count", { detail: l.value.length })), l.value.length || (i.value = e.t("صف بررسی خالی است.", "Queue empty."));
      } catch {
        i.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
      } finally {
        a.value = !1;
      }
    }
    return (c, p) => (d(), f("section", Ip, [
      v("h2", null, m(e.t("بررسی دیدگاه‌ها", "Review moderation")), 1),
      v("button", {
        disabled: a.value,
        onClick: p[0] || (p[0] = (h) => u())
      }, m(e.t("دریافت دیدگاه‌ها", "Load pending reviews")), 9, Tp),
      v("p", Pp, m(i.value), 1),
      s.value ? (d(), f("div", Ep, [
        o.value.image ? (d(), f("img", {
          key: 0,
          src: o.value.image,
          alt: "",
          width: "58",
          height: "58"
        }, null, 8, Op)) : U("", !0),
        v("strong", null, m(o.value.title), 1),
        v("a", Up, m(e.t("بازگشت به کالاها", "Products")), 1)
      ])) : U("", !0),
      s.value && !a.value && l.value.length && !l.value.some((h) => h.item === s.value) ? (d(), f("p", Ap, m(e.t("موردی در صف این کالا نیست.", "No pending entries for this product.")), 1)) : U("", !0),
      (d(!0), f(F, null, de(l.value, (h, y) => {
        var g;
        return d(), f(F, {
          key: h.id
        }, [
          !s.value || h.item === s.value ? (d(), f("article", Mp, [
            v("div", null, [
              v("strong", null, m((g = n.value[y]) == null ? void 0 : g.name), 1),
              v("p", null, m(h.author || e.t("مشتری", "Customer")), 1),
              v("blockquote", Rp, m(h.text), 1),
              ye(v("textarea", {
                "onUpdate:modelValue": (b) => t.value[h.id] = b,
                maxlength: "1000",
                "aria-label": e.t("پاسخ فروشگاه", "Store reply"),
                placeholder: e.t("پاسخ اختیاری همراه با انتشار", "Optional reply on approval")
              }, null, 8, Np), [
                [Te, t.value[h.id]]
              ])
            ]),
            L(ht, {
              icon: "badge-check",
              tone: "success",
              label: e.t("انتشار", "Publish"),
              disabled: a.value,
              onClick: (b) => u(h.id, !0)
            }, null, 8, ["label", "disabled", "onClick"]),
            L(ht, {
              icon: "trash",
              tone: "danger",
              label: e.t("رد", "Decline"),
              disabled: a.value,
              onClick: (b) => u(h.id, !1)
            }, null, 8, ["label", "disabled", "onClick"])
          ])) : U("", !0)
        ], 64);
      }), 128))
    ]));
  }
}), Dp = (e) => () => fe(jp, { t: e }), qp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dp
}, Symbol.toStringTag, { value: "Module" })), Lp = ut("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), Fp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lp
}, Symbol.toStringTag, { value: "Module" })), Bp = { class: "term-tree" }, zp = ["aria-expanded", "disabled", "aria-label", "onClick"], Hp = ["aria-pressed", "onClick"], Kp = { key: 0 }, Wp = { key: 0 }, Jp = {
  __name: "TermTree",
  props: ["nodes", "selected", "t"],
  emits: ["pick"],
  setup(e) {
    const t = e, l = T(""), n = T(/* @__PURE__ */ new Set()), a = ce(() => {
      const s = ct(l.value);
      function o(r, u) {
        return r.flatMap((c) => {
          const p = c.children || [], h = !!s || !n.value.has(c.id), y = h ? o(p, u + 1) : [];
          return s && !ct(c.name).includes(s) && !y.length ? [] : [{ ...c, depth: u, open: h, count: p.length }, ...y];
        });
      }
      return o(t.nodes, 0);
    });
    function i(s) {
      n.value.delete(s) || n.value.add(s);
    }
    return (s, o) => (d(), f("div", Bp, [
      L(io, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (r) => l.value = r),
        label: e.t("جست‌وجوی عنوان", "Search by name")
      }, {
        default: re(() => [
          L(Ye, { name: "search" })
        ]),
        _: 1
      }, 8, ["modelValue", "label"]),
      v("ul", null, [
        (d(!0), f(F, null, de(a.value, (r) => (d(), f("li", {
          key: r.id,
          style: Gt({ paddingInlineStart: Math.min(r.depth, 8) * 14 + "px" })
        }, [
          r.count ? (d(), f("button", {
            key: 0,
            type: "button",
            "aria-expanded": r.open,
            disabled: !!l.value,
            "aria-label": e.t("زیرشاخه‌های ", "Children of ") + r.name,
            onClick: (u) => i(r.id)
          }, [
            L(Ye, {
              name: r.open ? "chevron-down" : "chevron-left"
            }, null, 8, ["name"])
          ], 8, zp)) : (d(), ge(Ye, {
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
            ee(m(r.name), 1),
            r.count ? (d(), f("small", Kp, m(r.count.toLocaleString("fa")), 1)) : U("", !0)
          ], 8, Hp)
        ], 4))), 128))
      ]),
      a.value.length ? U("", !0) : (d(), f("p", Wp, m(e.t("موردی پیدا نشد.", "No matches.")), 1))
    ]));
  }
}, Gp = ["disabled", "aria-pressed", "onClick"], Xp = {
  key: 0,
  role: "alert"
}, Yp = {
  key: 1,
  role: "status"
}, Zp = ["inert"], Qp = { key: 0 }, _p = { value: "" }, eg = ["disabled", "value"], tg = {
  key: 1,
  class: "pair"
}, lg = {
  key: 0,
  class: "tax-asset"
}, ng = {
  key: 1,
  class: "tax-asset"
}, ag = ["value"], ig = { key: 0 }, sg = { key: 1 }, og = ["aria-pressed", "onClick"], ug = { key: 0 }, rg = ["value"], dg = { key: 0 }, cg = { key: 1 }, fg = ["value"], vg = ["onUpdate:modelValue"], mg = ["value"], hg = ["onUpdate:modelValue", "inputmode"], pg = /* @__PURE__ */ tl({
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
    ], n = T("category"), a = T([]), i = T([]), s = T(), o = T(""), r = T(!1), u = T(""), c = T(""), p = T(!1), h = T([]), y = T(), g = T(), b = T(""), k = T(""), C = ce(() => {
      const Y = [];
      function z(pe, w) {
        for (const I of pe) {
          const V = w + I.name;
          Y.push({ id: I.id, name: V }), z(I.children || [], V + " / ");
        }
      }
      return z(i.value, ""), Y;
    }), E = ce(() => a.value.filter((Y) => Y.kind === "brand")), R = ce(() => a.value.filter((Y) => Y.kind === "attribute")), x = ce(
      () => n.value === "category" ? C.value : n.value === "brand" ? E.value : R.value
    );
    async function B(Y, z = "GET", pe) {
      const w = await fetch("/api/v1/catalog/" + Y, {
        method: z,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(pe),
        cache: "no-store"
      });
      if (!w.ok) throw w.status;
      if (w.status !== 204) return w.json();
    }
    async function K(Y) {
      if (!r.value) {
        r.value = !0, u.value = "", c.value = "";
        try {
          await Y();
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
    async function J() {
      const Y = await B("taxonomy");
      a.value = Y.terms, i.value = Y.tree, p.value = !0;
    }
    function oe(Y = "") {
      var pe;
      const z = a.value.find((w) => w.id === Y);
      s.value = z ? { ...z, parent: z.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((pe = z == null ? void 0 : z.options) == null ? void 0 : pe.join(`
`)) || "";
    }
    function _(Y) {
      K(async () => {
        n.value = Y, s.value = void 0, y.value = void 0, g.value = void 0, await J(), Y === "group" && await W("");
      });
    }
    function ue() {
      K(async () => {
        const Y = { ...s.value };
        Y.kind === "attribute" && (Y.options = Y.type === "choice" ? o.value.split(/\r?\n/).map((z) => z.trim()).filter(Boolean) : []), await B(Y.id ? "terms/" + Y.id : "terms", Y.id ? "PUT" : "POST", Y), s.value = void 0, await J(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function ie() {
      const Y = s.value;
      await Bt(e.t("حذف شود؟ ", "Delete? ") + Y.name) && K(async () => {
        await B("terms/" + Y.id, "DELETE", { revision: Y.revision }), s.value = void 0, await J(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function W(Y) {
      const z = await B(
        "groups?" + (Y ? "after=" + Y + "&" : "") + "q=" + encodeURIComponent(b.value)
      );
      h.value = z, k.value = Y, y.value = void 0, g.value = void 0;
    }
    function G(Y) {
      K(async () => {
        const z = await B("groups/" + Y.id);
        y.value = Y, g.value = z;
      });
    }
    function Q() {
      K(async () => {
        const Y = g.value, z = Object.fromEntries(
          Object.entries(Y.values).filter(([, pe]) => pe == null ? void 0 : pe.trim())
        );
        await B("groups/" + y.value.id, "PUT", {
          ...Y,
          values: z,
          primary: Y.categories.length === 1 ? Y.categories[0] : Y.categories.length ? Y.primary : ""
        }), Y.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (Y, z) => {
      var pe;
      return d(), f("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: z[18] || (z[18] = (w) => {
          w.target.open && !p.value && _("category");
        })
      }, [
        v("summary", null, m(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        v("nav", null, [
          (d(), f(F, null, de(t, ([w, I]) => v("button", {
            key: w,
            type: "button",
            disabled: r.value,
            "aria-pressed": n.value === w,
            onClick: (V) => _(w)
          }, m(I), 9, Gp)), 64))
        ]),
        c.value ? (d(), f("p", Xp, m(c.value), 1)) : U("", !0),
        u.value ? (d(), f("p", Yp, m(u.value), 1)) : U("", !0),
        p.value ? (d(), f("div", {
          key: 2,
          class: "tax-grid",
          inert: r.value
        }, [
          n.value !== "group" ? (d(), f(F, { key: 0 }, [
            v("div", null, [
              v("button", {
                type: "button",
                class: "add-action",
                onClick: z[0] || (z[0] = (w) => oe())
              }, m(e.t("افزودن", "Add")), 1),
              (d(), ge(Jp, {
                key: n.value,
                nodes: n.value === "category" ? i.value : x.value,
                selected: (pe = s.value) == null ? void 0 : pe.id,
                t: e.t,
                onPick: oe
              }, null, 8, ["nodes", "selected", "t"]))
            ]),
            s.value ? (d(), f("form", {
              key: s.value.id,
              onSubmit: Ve(ue, ["prevent"])
            }, [
              L(Le, {
                modelValue: s.value.name,
                "onUpdate:modelValue": z[1] || (z[1] = (w) => s.value.name = w),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              L(Le, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": z[2] || (z[2] = (w) => s.value.slug = w),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              L(Le, {
                modelValue: s.value.position,
                "onUpdate:modelValue": z[3] || (z[3] = (w) => s.value.position = w),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (d(), f("label", Qp, [
                ee(m(e.t("والد", "Parent")), 1),
                L(Be, null, {
                  default: re(() => [
                    ye(v("select", {
                      "onUpdate:modelValue": z[4] || (z[4] = (w) => s.value.parent = w)
                    }, [
                      v("option", _p, m(e.t("ریشه", "Root")), 1),
                      (d(!0), f(F, null, de(C.value, (w) => (d(), f("option", {
                        key: w.id,
                        disabled: w.id === s.value.id,
                        value: w.id
                      }, m(w.name), 9, eg))), 128))
                    ], 512), [
                      [Ge, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : U("", !0),
              n.value !== "attribute" ? (d(), f("div", tg, [
                L(Le, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": z[5] || (z[5] = (w) => s.value.image = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                L(Le, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": z[6] || (z[6] = (w) => s.value.icon = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                L(Tn, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: z[7] || (z[7] = (w) => {
                    s.value && (s.value.image = w);
                  })
                }, null, 8, ["t", "label"]),
                L(Tn, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: z[8] || (z[8] = (w) => {
                    s.value && (s.value.icon = w);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (d(), f("small", lg, "media/taxonomy/" + m(s.value.image) + ".webp", 1)) : U("", !0),
                s.value.icon ? (d(), f("small", ng, "media/icons/" + m(s.value.icon) + ".webp", 1)) : U("", !0)
              ])) : (d(), f(F, { key: 2 }, [
                v("label", null, [
                  ee(m(e.t("نوع مقدار", "Value type")), 1),
                  L(Be, null, {
                    default: re(() => [
                      ye(v("select", {
                        "onUpdate:modelValue": z[9] || (z[9] = (w) => s.value.type = w)
                      }, [
                        (d(), f(F, null, de(l, ([w, I]) => v("option", {
                          key: w,
                          value: w
                        }, m(I), 9, ag)), 64))
                      ], 512), [
                        [Ge, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (d(), f("label", ig, [
                  ee(m(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  ye(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": z[10] || (z[10] = (w) => o.value = w)
                  }, null, 512), [
                    [Te, o.value]
                  ])
                ])) : U("", !0)
              ], 64)),
              v("button", null, m(e.t("ذخیره", "Save")), 1),
              s.value.id ? (d(), f("button", {
                key: 3,
                type: "button",
                class: "link",
                onClick: ie
              }, m(e.t("حذف", "Delete")), 1)) : U("", !0)
            ], 32)) : (d(), f("p", sg, m(e.t(
              "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
              "Select an entry or create one."
            )), 1))
          ], 64)) : (d(), f(F, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: z[12] || (z[12] = Ve((w) => K(() => W("")), ["prevent"]))
              }, [
                L(Le, {
                  modelValue: b.value,
                  "onUpdate:modelValue": z[11] || (z[11] = (w) => b.value = w),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, m(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (d(!0), f(F, null, de(h.value, (w) => {
                  var I;
                  return d(), f("li", {
                    key: w.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": w.id === ((I = y.value) == null ? void 0 : I.id),
                      onClick: (V) => G(w)
                    }, m(w.name) + " · " + m(w.id), 9, og)
                  ]);
                }), 128))
              ]),
              h.value.length ? U("", !0) : (d(), f("p", ug, m(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              k.value ? (d(), f("button", {
                key: 1,
                class: "link",
                onClick: z[13] || (z[13] = (w) => K(() => W("")))
              }, m(e.t("از ابتدا", "First page")), 1)) : U("", !0),
              h.value.length === 50 ? (d(), f("button", {
                key: 2,
                onClick: z[14] || (z[14] = (w) => K(() => W(h.value.at(-1).id)))
              }, m(e.t("ادامه", "More")), 1)) : U("", !0)
            ]),
            g.value && y.value ? (d(), f("form", {
              key: 0,
              onSubmit: Ve(Q, ["prevent"])
            }, [
              v("h2", null, m(y.value.name), 1),
              v("label", null, [
                ee(m(e.t("برند", "Brand")), 1),
                L(Be, null, {
                  default: re(() => [
                    ye(v("select", {
                      "onUpdate:modelValue": z[15] || (z[15] = (w) => g.value.brand = w)
                    }, [
                      z[19] || (z[19] = v("option", { value: "" }, "—", -1)),
                      (d(!0), f(F, null, de(E.value, (w) => (d(), f("option", {
                        key: w.id,
                        value: w.id
                      }, m(w.name), 9, rg))), 128))
                    ], 512), [
                      [Ge, g.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              C.value.length ? (d(), f("fieldset", dg, [
                v("legend", null, m(e.t("دسته‌ها", "Categories")), 1),
                (d(!0), f(F, null, de(C.value, (w) => (d(), ge(Dt, {
                  key: w.id,
                  value: w.id,
                  modelValue: g.value.categories,
                  "onUpdate:modelValue": z[16] || (z[16] = (I) => g.value.categories = I)
                }, {
                  default: re(() => [
                    ee(m(w.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : U("", !0),
              g.value.categories.length > 1 ? (d(), f("label", cg, [
                ee(m(e.t("دستهٔ اصلی", "Primary category")), 1),
                L(Be, null, {
                  default: re(() => [
                    ye(v("select", {
                      required: "",
                      "onUpdate:modelValue": z[17] || (z[17] = (w) => g.value.primary = w)
                    }, [
                      (d(!0), f(F, null, de(C.value.filter(
                        (w) => g.value.categories.includes(w.id)
                      ), (w) => (d(), f("option", {
                        key: w.id,
                        value: w.id
                      }, m(w.name), 9, fg))), 128))
                    ], 512), [
                      [Ge, g.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : U("", !0),
              (d(!0), f(F, null, de(R.value, (w) => (d(), f("label", {
                key: w.id
              }, [
                ee(m(w.name) + " ", 1),
                w.type === "choice" || w.type === "boolean" ? (d(), ge(Be, { key: 0 }, {
                  default: re(() => [
                    ye(v("select", {
                      "onUpdate:modelValue": (I) => g.value.values[w.id] = I
                    }, [
                      z[20] || (z[20] = v("option", { value: "" }, "—", -1)),
                      (d(!0), f(F, null, de(w.type === "choice" ? w.options : ["true", "false"], (I) => (d(), f("option", {
                        key: I,
                        value: I
                      }, m(w.type === "boolean" ? I === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : I), 9, mg))), 128))
                    ], 8, vg), [
                      [Ge, g.value.values[w.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : ye((d(), f("input", {
                  key: 1,
                  "onUpdate:modelValue": (I) => g.value.values[w.id] = I,
                  inputmode: w.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, hg)), [
                  [Te, g.value.values[w.id]]
                ])
              ]))), 128)),
              v("button", null, m(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : U("", !0)
          ], 64))
        ], 8, Zp)) : U("", !0)
      ], 32);
    };
  }
}), gg = (e) => () => fe(pg, { t: e }), yg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: gg
}, Symbol.toStringTag, { value: "Module" })), bg = ut("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), kg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bg
}, Symbol.toStringTag, { value: "Module" })), wg = { class: "home-editor" }, Cg = ["disabled"], $g = ["onUpdate:modelValue"], Sg = ["onUpdate:modelValue"], xg = { key: 0 }, Vg = ["onUpdate:modelValue", "required"], Ig = { value: "" }, Tg = ["value"], Pg = ["value"], Eg = ["disabled", "onClick"], Og = ["disabled", "onClick"], Ug = ["onClick"], Ag = ["disabled", "onClick"], Mg = ["onClick"], Rg = ["value"], Ng = ["disabled"], jg = { role: "status" }, Dg = ["disabled"], ji = "/api/v1/themes/home", qg = /* @__PURE__ */ tl({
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
        const [c, p] = await Promise.all([
          fetch(ji),
          fetch("/api/v1/content")
        ]);
        if (!c.ok || !p.ok) throw Error();
        l.value = await c.json(), n.value = await p.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function r() {
      s.value = !0;
      try {
        const c = await fetch(ji, {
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
    function u(c, p) {
      const h = l.value.sections;
      h.splice(c + p, 0, h.splice(c, 1)[0]);
    }
    return ft(o), (c, p) => (d(), f("details", wg, [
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
          (d(!0), f(F, null, de(l.value.sections, (h, y) => (d(), f("div", {
            key: y,
            class: "section-row"
          }, [
            v("strong", null, m(y + 1) + " · " + m(t[h.kind]), 1),
            v("label", null, [
              ee(m(e.t("عنوان دلخواه", "Heading")), 1),
              ye(v("input", {
                "onUpdate:modelValue": (g) => h.heading = g,
                maxlength: "90"
              }, null, 8, $g), [
                [Te, h.heading]
              ])
            ]),
            v("label", null, [
              ee(m(h.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ye(v("input", {
                type: "number",
                "onUpdate:modelValue": (g) => h.limit = g,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Sg), [
                [
                  Te,
                  h.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(h.kind) ? (d(), f("label", xg, [
              ee(m(e.t("منبع", "Source")) + " ", 1),
              L(Be, null, {
                default: re(() => [
                  ye(v("select", {
                    "onUpdate:modelValue": (g) => h.target = g,
                    required: h.kind === "showcase"
                  }, [
                    v("option", Ig, m(h.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (d(!0), f(F, null, de(n.value.filter(
                      (g) => g.kind === (h.kind === "showcase" ? "collection" : h.kind)
                    ), (g) => (d(), f("option", {
                      key: g.id,
                      value: g.id
                    }, m(g.title), 9, Tg))), 128)),
                    h.target && !n.value.some((g) => g.id === h.target) ? (d(), f("option", {
                      key: 0,
                      value: h.target,
                      disabled: ""
                    }, m(e.t("حذف شده", "Deleted")), 9, Pg)) : U("", !0)
                  ], 8, Vg), [
                    [Ge, h.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : U("", !0),
            v("nav", null, [
              v("button", {
                class: "link",
                type: "button",
                disabled: !y,
                onClick: (g) => u(y, -1)
              }, m(e.t("بالاتر", "Up")), 9, Eg),
              v("button", {
                class: "link",
                type: "button",
                disabled: y === l.value.sections.length - 1,
                onClick: (g) => u(y, 1)
              }, m(e.t("پایین‌تر", "Down")), 9, Og),
              h.kind !== "products" ? (d(), f(F, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => h.hidden = !h.hidden
                }, m(h.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Ug),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (g) => l.value.sections.splice(y + 1, 0, { ...h })
                }, m(e.t("تکثیر", "Duplicate")), 9, Ag),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => l.value.sections.splice(y, 1)
                }, m(e.t("حذف", "Delete")), 9, Mg)
              ], 64)) : U("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            ee(m(e.t("بخش جدید", "New section")), 1),
            L(Be, null, {
              default: re(() => [
                ye(v("select", {
                  "onUpdate:modelValue": p[0] || (p[0] = (h) => a.value = h)
                }, [
                  (d(!0), f(F, null, de(Object.keys(t).filter((h) => h !== "products"), (h) => (d(), f("option", {
                    key: h,
                    value: h
                  }, m(t[h]), 9, Rg))), 128))
                ], 512), [
                  [Ge, a.value]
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
              onClick: p[1] || (p[1] = (h) => l.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, m(e.t("افزودن بخش", "Add section")), 9, Ng),
            v("button", null, m(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Cg)
      ], 32)) : U("", !0),
      v("p", jg, m(i.value), 1),
      v("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, m(e.t("بازخوانی", "Reload")), 9, Dg)
    ]));
  }
}), Lg = { class: "theme-panel" }, Fg = ["disabled"], Bg = { role: "status" }, zg = { key: 0 }, Hg = ["href"], Kg = ["disabled"], Wg = ["disabled", "onClick"], Di = "/api/v1/themes", Jg = /* @__PURE__ */ tl({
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
      var p;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (u !== void 0) {
            const h = await fetch(Di + u, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": c ? "application/zip" : "application/json"
              },
              body: c ?? JSON.stringify({ revision: (p = t.value) == null ? void 0 : p.revision })
            });
            if (h.status === 409)
              n.value = c ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (h.status === 400 || h.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (h.ok) n.value = c ? e.t(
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
    return ft(() => o()), (u, c) => (d(), f("div", Lg, [
      L(qg, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: Ve(r, ["prevent"])
      }, [
        L(Kn, {
          modelValue: a.value,
          "onUpdate:modelValue": c[0] || (c[0] = (p) => a.value = p),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        v("button", {
          class: "add-action",
          disabled: l.value || !a.value
        }, m(e.t("نصب قالب", "Install theme")), 9, Fg)
      ], 32),
      v("p", Bg, m(n.value), 1),
      t.value ? (d(!0), f(F, { key: 0 }, de(i.value, (p) => (d(), f("div", {
        class: "theme-version",
        key: p.id
      }, [
        v("strong", null, [
          v("bdi", null, m(p.name), 1),
          c[3] || (c[3] = ee()),
          v("bdi", null, m(p.version), 1)
        ]),
        t.value.active === p.id ? (d(), f("small", zg, m(e.t("فعال", "Active")), 1)) : U("", !0),
        v("a", {
          href: "/?theme_preview=" + p.id,
          target: "_blank",
          rel: "noopener"
        }, m(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, Hg),
        t.value.previous === p.id ? (d(), f("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[1] || (c[1] = (h) => o("/rollback"))
        }, m(e.t("بازگشت به این نسخه", "Restore this version")), 9, Kg)) : t.value.active !== p.id ? (d(), f("button", {
          key: 2,
          disabled: l.value,
          onClick: (h) => o("/" + p.id + "/activate")
        }, m(e.t("فعال‌سازی", "Activate")), 9, Wg)) : U("", !0)
      ]))), 128)) : l.value ? U("", !0) : (d(), f("button", {
        key: 1,
        onClick: c[2] || (c[2] = (p) => o())
      }, m(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), Gg = (e) => {
  const t = T(!1);
  return () => fe("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    fe("summary", e("قالب فروشگاه", "Themes")),
    t.value ? fe(Jg, { t: e }) : null
  ]);
}, Xg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gg
}, Symbol.toStringTag, { value: "Module" })), Yg = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": pm, "./pages/cities.ts": Cm, "./pages/connections.ts": Sm, "./pages/content.ts": Rh, "./pages/coupons.ts": jh, "./pages/customers.ts": qh, "./pages/inventory.ts": Fh, "./pages/invoices.ts": zh, "./pages/library.ts": Kh, "./pages/licenses.ts": Jh, "./pages/locations.ts": Xh, "./pages/messages.ts": Zh, "./pages/navigation.ts": _h, "./pages/orders.ts": tp, "./pages/payments.ts": np, "./pages/popular.ts": ip, "./pages/products.ts": dp, "./pages/provinces.ts": fp, "./pages/ratings.ts": Sp, "./pages/referrals.ts": Vp, "./pages/reviews.ts": qp, "./pages/support.ts": Fp, "./pages/taxonomy.ts": yg, "./pages/team.ts": kg, "./pages/themes.ts": Xg });
function Zg(e, t) {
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
    const u = Yg["./pages/" + r + ".ts"];
    if (!u) continue;
    const c = u.placement === "after" ? i : a, p = n[r];
    p && !l.includes("owner") && !l.includes(p[0] + ".write") ? c.push(ut(p[0], r, p[1], p[2], p[3])(t)) : c.push(u.default(t));
  }
  return { before: a, after: i };
}
const Qg = { class: "dash-title" }, _g = {
  key: 0,
  href: "#orders"
}, ey = { key: 0 }, ty = { class: "metrics" }, ly = ["href"], ny = { class: "plots" }, ay = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, iy = ["points"], sy = ["cx", "cy"], oy = { class: "ring" }, uy = { viewBox: "0 0 100 100" }, ry = ["stroke-dasharray"], dy = { class: "key" }, cy = { class: "latest" }, fy = { href: "#orders" }, vy = { key: 1 }, my = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = T(), n = T(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (y) => a.format(y / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), r = ce(() => {
      var y;
      return ((y = l.value) == null ? void 0 : y.items) || [];
    }), u = ce(() => r.value.filter((y) => y.closed).length), c = ce(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        e.t("مبلغ این صفحه", "Page total"),
        s(r.value.reduce((y, g) => y + (g.netPrice ?? g.price), 0))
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
    ]), p = ce(() => {
      const y = r.value.slice().reverse().map((b) => b.netPrice ?? b.price), g = Math.max(1, ...y);
      return y.map((b, k) => [
        y.length === 1 ? 300 : 10 + 580 * k / (y.length - 1),
        140 - 125 * b / g
      ]);
    });
    async function h() {
      n.value = !1;
      try {
        l.value = await Xe("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return ft(() => {
      e.pages.has("orders") && h();
    }), (y, g) => (d(), f(F, null, [
      v("div", Qg, [
        v("div", null, [
          v("h1", null, m(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          v("small", null, m(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + m(ne(t)), 1)
        ]),
        e.pages.has("orders") ? (d(), f("a", _g, m(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : U("", !0)
      ]),
      n.value ? (d(), f("p", ey, [
        ee(m(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        v("button", { onClick: h }, m(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (d(), f(F, { key: 1 }, [
        v("div", ty, [
          (d(!0), f(F, null, de(c.value, ([b, k, C]) => (d(), f("article", { key: b }, [
            (d(), f("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + b
              }, null, 8, ly)
            ])),
            ee(m(k), 1),
            v("strong", null, m(C), 1)
          ]))), 128))
        ]),
        r.value.length ? (d(), f(F, { key: 0 }, [
          v("div", ny, [
            v("article", null, [
              v("h2", null, m(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              v("small", null, m(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (d(), f("svg", ay, [
                g[0] || (g[0] = v("path", {
                  d: "M0 15H600M0 77H600M0 140H600",
                  stroke: "var(--line)",
                  "stroke-dasharray": "4 4"
                }, null, -1)),
                v("polyline", {
                  points: p.value.join(" "),
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "3"
                }, null, 8, iy),
                (d(!0), f(F, null, de(p.value, ([b, k]) => (d(), f("circle", {
                  key: b,
                  cx: b,
                  cy: k,
                  r: "5",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, sy))), 128))
              ]))
            ]),
            v("article", null, [
              v("h2", null, m(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              v("div", oy, [
                (d(), f("svg", uy, [
                  g[1] || (g[1] = v("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--info)"
                  }, null, -1)),
                  v("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": u.value * 100 / r.value.length + " 100",
                    stroke: "var(--success)"
                  }, null, 8, ry)
                ])),
                v("b", null, m(ne(a).format(r.value.length)), 1)
              ]),
              v("div", dy, m(e.t("باز", "Open")) + " " + m(ne(a).format(r.value.length - u.value)) + " · " + m(e.t("بسته", "Closed")) + " " + m(ne(a).format(u.value)), 1)
            ])
          ]),
          v("article", cy, [
            v("h2", null, m(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (d(!0), f(F, null, de([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (b) => (d(), f("th", { key: b }, m(b), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (d(!0), f(F, null, de(r.value.slice(0, 6), (b) => (d(), f("tr", {
                  key: b.id
                }, [
                  v("td", null, [
                    v("a", fy, [
                      v("bdi", null, m(b.number || b.id.slice(0, 8)), 1)
                    ])
                  ]),
                  v("td", null, m(ne(o).format(new Date(b.date))), 1),
                  v("td", null, m(s(b.netPrice ?? b.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: He({ closed: b.closed })
                    }, m(b.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (d(), f("article", vy, m(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : U("", !0)
    ], 64));
  }
}, { mode: Ga, unit: hy, name: py } = document.body.dataset, il = Ga === "setup", vt = Ga === "admin", Jl = T(document.documentElement.lang), we = (e, t) => Jl.value === "fa" ? e : t, ql = T(""), Pn = T(!1), Xa = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), sl = T([Xa()]), En = T(hy || "IRT");
function Ut(e, t, l = "text", n = {}) {
  return fe("label", [e, fe("input", { name: t, type: l, required: !0, ...n })]);
}
async function $a(e, t) {
  var l;
  Pn.value = !0, ql.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (sl.value = [Xa()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (vt && n.status === 401) {
      location.reload();
      return;
    }
    ql.value = n.status === 429 ? we("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : vt ? we("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : we("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    ql.value = we("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Pn.value = !1;
  }
}
function gy(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (vt) {
    const l = sl.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (En.value === "IRT" ? 10 : 1) }));
    return $a("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  $a(il ? "/setup" : "/login", Object.fromEntries(t));
}
function ia(e, t, l, n, a) {
  return fe("label", [e, fe("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => fe("option", { value: i }, s)))]);
}
const yy = () => En.value === "IRT" ? we("تومان", "Toman") : we("ریال", "Rial"), vl = document.querySelector("#workspace-search");
var qi, Li;
const ol = new Set((Li = (qi = document.getElementById("app")) == null ? void 0 : qi.dataset.pages) == null ? void 0 : Li.trim().split(/\s+/));
var Fi, Bi;
const On = ((Bi = (Fi = document.getElementById("app")) == null ? void 0 : Fi.dataset.grants) == null ? void 0 : Bi.split(" ")) || [], by = On.includes("owner") || On.includes("catalog.write");
function vo(e, t = e) {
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
  Wl(pf, { rows: a, t: we }).mount(e);
}
Ga === "guides" ? vo(document.querySelector(".module-index")) : Wl({ setup() {
  const e = Zg(ol, we);
  return () => [...e.before.map((t) => t()), vt && (!ol.has("products") || !by) ? null : fe("form", { id: vt ? "products-new" : void 0, class: vt ? "create-product" : "access-form", onSubmit: gy }, [
    fe("small", il ? "CARVANAK   /   01" : py),
    fe("h1", vt ? we("افزودن کالا", "New product") : il ? we("فروشگاه‌تان را بسازید", "Create your store") : we("ورود مدیر", "Admin sign in")),
    ...il ? [
      ia(we("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Jl.value, (t) => {
        Jl.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Ut(we("نام فروشگاه", "Store name"), "Name"),
      fe("div", { class: "pair" }, [ia(we("نوع فروشگاه", "Store type"), "Kind", [["physical", we("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), ia(we("واحد نمایش", "Display currency"), "Unit", [["IRT", we("تومان", "Toman")], ["IRR", we("ریال", "Rial")]], En.value, (t) => En.value = t)]),
      Ut(we("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...vt ? [
      fe("a", { href: "#products" }, we("بازگشت به کالاها", "Back to products")),
      Ut(we("نام کالا", "Product name"), "Name"),
      ...sl.value.map((t, l) => fe("fieldset", { key: l }, [
        fe("legend", we("قلم ", "Item ") + (l + 1)),
        fe("div", { class: "pair" }, [Ut(we("رنگ", "Color"), "color" + l, "text", { required: !1 }), Ut(we("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        fe("div", { class: "pair" }, [Ut(we("قیمت", "Price") + " (" + yy() + ")", "price" + l, "number", { min: 1 }), Ut(we("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      fe("button", { type: "button", class: "link", disabled: sl.value.length >= 100, onClick: () => sl.value.push(Xa()) }, we("+ افزودن تنوع", "+ Add variant")),
      sl.value.length > 1 ? fe("button", { type: "button", class: "link", onClick: () => sl.value.pop() }, we("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Ut(we("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Ut(il ? we("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : we("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: il ? "new-password" : "current-password" })],
    ql.value ? fe("span", { role: "alert" }, ql.value) : null,
    fe("button", { disabled: Pn.value }, Pn.value ? "…" : vt ? we("انتشار کالا", "Publish product") : il ? we("ساخت فروشگاه", "Create store") : we("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function Sa() {
  const e = location.hash.slice(1);
  if (!vt || !ol.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
vt && (Sa(), window.addEventListener("hashchange", Sa));
var zi;
if (vt) {
  let e = function() {
    y.close(), b.matches ? y.append(i) : C.after(i), g.setAttribute("aria-expanded", String(!b.matches && !document.body.classList.contains("nav-small")));
  }, t = function(G, Q, Y) {
    G.title = Y, G.setAttribute("aria-label", Y), G.classList.add("head-icon"), G.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + Q + '"/></svg>';
  }, l = function(G) {
    document.body.classList.toggle("dark", G), K.setAttribute("aria-pressed", String(G)), K.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (G ? "sun" : "moon") + '"/></svg>';
  }, n = function(G, Q) {
    const Y = document.createElement("a");
    Y.href = Q, Y.textContent = G, ue.append(Y);
  }, a = function() {
    const G = location.hash.slice(1), Q = ie && /^reference-[a-z]+$/.test(G) ? G.slice(10) : "", Y = Q ? "reference" : ["ratings", "reviews"].includes(G.split("?")[0]) ? G.split("?")[0] : G.startsWith("products-edit-") ? "products" : G, z = [...J.children].find((V) => V.id === Y && Y);
    for (const V of J.children) V.classList.toggle("current-page", V === z);
    document.body.classList.toggle("focused", !!z), ue.replaceChildren(), _.replaceChildren();
    const pe = Y === "products-new" ? "products" : Y, w = [...i.querySelectorAll("a")].find((V) => V.hash === "#" + pe), I = w == null ? void 0 : w.dataset.module;
    if (z && (n(we("پیشخوان", "Overview"), "#overview"), w && n(w.textContent || "", w.hash), ie && I && (n("Scalar", "#reference-" + I), n("OpenAPI", "/admin/docs/" + I + "/openapi.json")), Y === "registry" && W(), Q)) {
      n(we("ماژول‌ها", "Modules"), "#registry"), n("OpenAPI", "/admin/docs/" + Q + "/openapi.json");
      const V = document.createElement("iframe");
      V.title = "Scalar · " + Q, V.src = "/admin/docs/" + Q + "?panel=1", _.append(V);
    }
    window.scrollTo(0, 0), p(z ? "#" + pe : "#overview");
  };
  const i = document.querySelector(".workbar"), s = document.querySelector("body>header"), o = document.createElement("a");
  o.href = "#overview", o.textContent = we("پیشخوان", "Overview"), i.prepend(o);
  const r = s.querySelector('a[href="#registry"]'), u = s.querySelector('a[href="#reference-integration"]');
  r && i.append(r), u && i.append(u), (zi = s.querySelector(".brand svg")) == null || zi.remove();
  const c = i.querySelector('a[href="#popular"]');
  c && ol.has("products") && c.remove();
  const p = Qr(i, vl, we, "carvanak.nav.v1"), h = document.createElement("div");
  h.className = "staff-card", i.prepend(h), Wl(Yr, { t: we, owner: On.includes("owner") }).mount(h);
  const y = document.createElement("dialog");
  y.className = "nav-drawer", y.setAttribute("aria-label", we("منوی مدیریت", "Management menu"));
  const g = document.createElement("button");
  g.type = "button", g.className = "nav-toggle", g.setAttribute("aria-label", we("منوی مدیریت", "Management menu")), g.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#chevron-left"/></svg>';
  const b = matchMedia("(max-width:1050px)"), k = document.createElement("button");
  k.textContent = we("بستن منو", "Close menu"), k.onclick = () => y.close(), y.append(k);
  const C = document.createComment("workspace");
  i.before(C), document.body.append(y), s.querySelector(".brand").after(g), e(), b.addEventListener("change", e), g.onclick = () => {
    b.matches ? (y.showModal(), g.setAttribute("aria-expanded", "true")) : g.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, y.onclose = () => {
    b.matches && g.setAttribute("aria-expanded", "false");
  }, y.onclick = (G) => {
    G.target === y && y.close();
  }, vl.addEventListener("input", () => {
    b.matches && vl.value && !y.open && (y.showModal(), g.setAttribute("aria-expanded", "true"), y.prepend(vl.closest(".admin-search")), vl.focus());
  }), y.addEventListener("close", () => {
    y.querySelector(".admin-search") && g.after(vl.closest(".admin-search"));
  });
  for (const G of i.querySelectorAll("a"))
    G.title = G.textContent || "", G.addEventListener("click", () => {
      y.close(), location.hash === G.hash && Sa();
    });
  const E = document.createElement("button");
  E.className = "sign-out", E.textContent = we("خروج", "Sign out"), E.onclick = async () => {
    E.disabled = !0, await $a("/logout", {}), E.disabled = !1;
  }, t(E, "log-out", E.textContent);
  const R = s.querySelector('a[href="/"]:not(.brand)');
  if (R && t(R, "globe", R.textContent), ol.has("messages")) {
    const G = document.createElement("a");
    G.href = "#messages", t(G, "bell", we("اعلان‌ها", "Notifications")), s.append(G);
    const Q = document.createElement("details");
    Q.className = "head-queue";
    const Y = document.createElement("summary");
    t(Y, "bell", we("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const z = document.createElement("div");
    z.append(G), G.textContent = we("مدیریت اعلان‌ها", "Manage notifications"), G.className = "", Q.append(Y, z), s.append(Q);
    const pe = document.createElement("small");
    Y.append(pe);
    const w = /* @__PURE__ */ new Map(), I = (V, se) => {
      w.set(V, se);
      const $e = [...w.values()].reduce((je, he) => je + he, 0);
      pe.hidden = !$e, pe.textContent = $e.toLocaleString(Jl.value), Y.setAttribute("aria-label", we("اعلان‌ها، در انتظار بررسی ", "Notifications, pending ") + pe.textContent);
    };
    pe.hidden = !0;
    for (const [V, se, $e] of [["reviews", "/checkout/api/moderation", we("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", we("امتیازها", "Ratings")]]) {
      if (!ol.has(V)) continue;
      const je = document.createElement("a");
      je.href = "#" + V, je.textContent = $e, z.append(je);
      const he = (j) => {
        I(V, j), je.textContent = $e + " · " + j.toLocaleString(Jl.value);
      };
      fetch(se).then((j) => j.ok ? j.json() : null).then((j) => {
        j && he((j.reviews || j).length);
      }).catch(() => {
      }), window.addEventListener(V + "-count", (j) => he(j.detail));
    }
    z.onclick = () => Q.open = !1, document.addEventListener("pointerdown", (V) => {
      Q.contains(V.target) || (Q.open = !1);
    }), Q.onkeydown = (V) => {
      V.key === "Escape" && (Q.open = !1, Y.focus());
    };
  }
  E.append(document.createTextNode(we("خروج", "Sign out"))), i.append(E);
  const x = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const G of i.querySelectorAll("a")) {
    const Q = G.hash.slice(1);
    G.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (x[Q] || "layers") + '"/></svg>');
  }
  const B = document.querySelector(".admin-search");
  B.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), g.after(B);
  const K = document.createElement("button");
  K.type = "button", K.setAttribute("aria-label", we("تغییر روشنایی", "Toggle theme")), K.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(K), Wl(my, { pages: ol, t: we }).mount("#overview"), document.addEventListener("click", async (G) => {
    const Q = G.target.closest('a[href$="/openapi.json"]');
    if (!(!Q || !Q.href.startsWith(location.origin + "/admin/docs/"))) {
      G.preventDefault();
      try {
        await navigator.clipboard.writeText(Q.href), Q.dataset.copied = "true", setTimeout(() => delete Q.dataset.copied, 2e3);
      } catch {
        window.prompt(we("کپی نشانی", "Copy address"), Q.href);
      }
    }
  });
  const J = document.getElementById("app"), oe = document.createElement("section");
  oe.className = "module-index", oe.id = "registry";
  const _ = document.createElement("section");
  _.id = "reference";
  const ue = document.createElement("nav");
  ue.className = "page-tools";
  const ie = On.includes("owner");
  ie && J.append(oe, _), J.before(ue), oe.addEventListener("click", (G) => {
    const Q = G.target.closest("a");
    Q && /^[/]admin[/]docs[/][a-z]+$/.test(Q.pathname) && !G.ctrlKey && !G.metaKey && (G.preventDefault(), location.hash = "reference-" + Q.pathname.split("/").pop());
  });
  async function W() {
    if (!oe.hasChildNodes()) {
      oe.textContent = we("در حال دریافت…", "Loading…");
      try {
        const G = await fetch("/admin/modules");
        if (!G.ok) throw Error();
        const Q = new DOMParser().parseFromString(await G.text(), "text/html").querySelector(".module-index");
        if (!Q) throw Error();
        vo(oe, Q);
      } catch {
        oe.textContent = we("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  a(), window.addEventListener("hashchange", a);
}
var Hi;
vt && ((Hi = document.getElementById("app")) == null || Hi.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
