var $c = Object.defineProperty;
var qs = (e) => {
  throw TypeError(e);
};
var Ec = (e, t, n) => t in e ? $c(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var _t = (e, t, n) => Ec(e, typeof t != "symbol" ? t + "" : t, n), Ic = (e, t, n) => t.has(e) || qs("Cannot " + n);
var Dl = (e, t, n) => (Ic(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Ms = (e, t, n) => t.has(e) ? qs("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Bo(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const nt = {}, gl = [], vn = () => {
}, ou = () => !1, ci = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), jo = (e) => e.startsWith("onUpdate:"), It = Object.assign, zo = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Oc = Object.prototype.hasOwnProperty, at = (e, t) => Oc.call(e, t), Me = Array.isArray, yl = (e) => ca(e) === "[object Map]", Tl = (e) => ca(e) === "[object Set]", Ns = (e) => ca(e) === "[object Date]", je = (e) => typeof e == "function", pt = (e) => typeof e == "string", on = (e) => typeof e == "symbol", ut = (e) => e !== null && typeof e == "object", su = (e) => (ut(e) || je(e)) && je(e.then) && je(e.catch), ru = Object.prototype.toString, ca = (e) => ru.call(e), Ac = (e) => ca(e).slice(8, -1), uu = (e) => ca(e) === "[object Object]", Ho = (e) => pt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Kl = /* @__PURE__ */ Bo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), fi = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Pc = /-\w/g, Ft = fi(
  (e) => e.replace(Pc, (t) => t.slice(1).toUpperCase())
), Tc = /\B([A-Z])/g, An = fi(
  (e) => e.replace(Tc, "-$1").toLowerCase()
), vi = fi((e) => e.charAt(0).toUpperCase() + e.slice(1)), Gl = fi(
  (e) => e ? `on${vi(e)}` : ""
), Nt = (e, t) => !Object.is(e, t), Pa = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, du = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, Fa = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Ls;
const mi = () => Ls || (Ls = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function ln(e) {
  if (Me(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], a = pt(l) ? Mc(l) : ln(l);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (pt(e) || ut(e))
    return e;
}
const Vc = /;(?![^(]*\))/g, Rc = /:([^]+)/, qc = /\/\*[^]*?\*\//g;
function Mc(e) {
  const t = {};
  return e.replace(qc, "").split(Vc).forEach((n) => {
    if (n) {
      const l = n.split(Rc);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function rt(e) {
  let t = "";
  if (pt(e))
    t = e;
  else if (Me(e))
    for (let n = 0; n < e.length; n++) {
      const l = rt(e[n]);
      l && (t += l + " ");
    }
  else if (ut(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function fa(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !pt(t) && (e.class = rt(t)), n && (e.style = ln(n)), e;
}
const Nc = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Lc = /* @__PURE__ */ Bo(Nc);
function cu(e) {
  return !!e || e === "";
}
function Dc(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = el(e[l], t[l]);
  return n;
}
function el(e, t) {
  if (e === t) return !0;
  let n = Ns(e), l = Ns(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = on(e), l = on(t), n || l)
    return e === t;
  if (n = Me(e), l = Me(t), n || l)
    return n && l ? Dc(e, t) : !1;
  if (n = ut(e), l = ut(t), n || l) {
    if (!n || !l)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const o in e) {
      const s = e.hasOwnProperty(o), u = t.hasOwnProperty(o);
      if (s && !u || !s && u || !el(e[o], t[o]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Wo(e, t) {
  return e.findIndex((n) => el(n, t));
}
const fu = (e) => !!(e && e.__v_isRef === !0), p = (e) => pt(e) ? e : e == null ? "" : Me(e) || ut(e) && (e.toString === ru || !je(e.toString)) ? fu(e) ? p(e.value) : JSON.stringify(e, vu, 2) : String(e), vu = (e, t) => fu(t) ? vu(e, t.value) : yl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, a], i) => (n[Di(l, i) + " =>"] = a, n),
    {}
  )
} : Tl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Di(n))
} : on(t) ? Di(t) : ut(t) && !Me(t) && !uu(t) ? String(t) : t, Di = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    on(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Pt;
class mu {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Pt, !t && Pt && (this.index = (Pt.scopes || (Pt.scopes = [])).push(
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
      const n = Pt;
      try {
        return Pt = this, t();
      } finally {
        Pt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Pt, Pt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Pt = this.prevScope, this.prevScope = void 0);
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
function pu(e) {
  return new mu(e);
}
function Vl() {
  return Pt;
}
function va(e, t = !1) {
  Pt && Pt.cleanups.push(e);
}
let ft;
const Ui = /* @__PURE__ */ new WeakSet();
class hu {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Pt && Pt.active && Pt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ui.has(this) && (Ui.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || yu(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ds(this), bu(this);
    const t = ft, n = an;
    ft = this, an = !0;
    try {
      return this.fn();
    } finally {
      ku(this), ft = t, an = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Jo(t);
      this.deps = this.depsTail = void 0, Ds(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ui.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    so(this) && this.run();
  }
  get dirty() {
    return so(this);
  }
}
let gu = 0, Jl, _l;
function yu(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = _l, _l = e;
    return;
  }
  e.next = Jl, Jl = e;
}
function Ko() {
  gu++;
}
function Go() {
  if (--gu > 0)
    return;
  if (_l) {
    let t = _l;
    for (_l = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Jl; ) {
    let t = Jl;
    for (Jl = void 0; t; ) {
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
function bu(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ku(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const a = l.prevDep;
    l.version === -1 ? (l === n && (n = a), Jo(l), Uc(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = a;
  }
  e.deps = t, e.depsTail = n;
}
function so(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (wu(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function wu(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === na) || (e.globalVersion = na, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !so(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ft, l = an;
  ft = e, an = !0;
  try {
    bu(e);
    const a = e.fn(e._value);
    (t.version === 0 || Nt(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    ft = n, an = l, ku(e), e.flags &= -3;
  }
}
function Jo(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: a } = e;
  if (l && (l.nextSub = a, e.prevSub = void 0), a && (a.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Jo(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Uc(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let an = !0;
const Cu = [];
function $n() {
  Cu.push(an), an = !1;
}
function En() {
  const e = Cu.pop();
  an = e === void 0 ? !0 : e;
}
function Ds(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ft;
    ft = void 0;
    try {
      t();
    } finally {
      ft = n;
    }
  }
}
let na = 0;
class Fc {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class pi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ft || !an || ft === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ft)
      n = this.activeLink = new Fc(ft, this), ft.deps ? (n.prevDep = ft.depsTail, ft.depsTail.nextDep = n, ft.depsTail = n) : ft.deps = ft.depsTail = n, Su(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = ft.depsTail, n.nextDep = void 0, ft.depsTail.nextDep = n, ft.depsTail = n, ft.deps === n && (ft.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, na++, this.notify(t);
  }
  notify(t) {
    Ko();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Go();
    }
  }
}
function Su(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        Su(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ba = /* @__PURE__ */ new WeakMap(), Xn = Symbol(
  ""
), ro = Symbol(
  ""
), la = Symbol(
  ""
);
function Tt(e, t, n) {
  if (an && ft) {
    let l = Ba.get(e);
    l || Ba.set(e, l = /* @__PURE__ */ new Map());
    let a = l.get(n);
    a || (l.set(n, a = new pi()), a.map = l, a.key = n), a.track();
  }
}
function wn(e, t, n, l, a, i) {
  const o = Ba.get(e);
  if (!o) {
    na++;
    return;
  }
  const s = (u) => {
    u && u.trigger();
  };
  if (Ko(), t === "clear")
    o.forEach(s);
  else {
    const u = Me(e), d = u && Ho(n);
    if (u && n === "length") {
      const r = Number(l);
      o.forEach((c, v) => {
        (v === "length" || v === la || !on(v) && v >= r) && s(c);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), d && s(o.get(la)), t) {
        case "add":
          u ? d && s(o.get("length")) : (s(o.get(Xn)), yl(e) && s(o.get(ro)));
          break;
        case "delete":
          u || (s(o.get(Xn)), yl(e) && s(o.get(ro)));
          break;
        case "set":
          yl(e) && s(o.get(Xn));
          break;
      }
  }
  Go();
}
function Bc(e, t) {
  const n = Ba.get(e);
  return n && n.get(t);
}
function cl(e) {
  const t = Ye(e);
  return t === e ? t : (Tt(t, "iterate", la), Yt(e) ? t : t.map($t));
}
function hi(e) {
  return Tt(e = Ye(e), "iterate", la), e;
}
const jc = {
  __proto__: null,
  [Symbol.iterator]() {
    return Fi(this, Symbol.iterator, $t);
  },
  concat(...e) {
    return cl(this).concat(
      ...e.map((t) => Me(t) ? cl(t) : t)
    );
  },
  entries() {
    return Fi(this, "entries", (e) => (e[1] = $t(e[1]), e));
  },
  every(e, t) {
    return bn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return bn(this, "filter", e, t, (n) => n.map($t), arguments);
  },
  find(e, t) {
    return bn(this, "find", e, t, $t, arguments);
  },
  findIndex(e, t) {
    return bn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return bn(this, "findLast", e, t, $t, arguments);
  },
  findLastIndex(e, t) {
    return bn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return bn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Bi(this, "includes", e);
  },
  indexOf(...e) {
    return Bi(this, "indexOf", e);
  },
  join(e) {
    return cl(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Bi(this, "lastIndexOf", e);
  },
  map(e, t) {
    return bn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ul(this, "pop");
  },
  push(...e) {
    return Ul(this, "push", e);
  },
  reduce(e, ...t) {
    return Us(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Us(this, "reduceRight", e, t);
  },
  shift() {
    return Ul(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return bn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ul(this, "splice", e);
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
    return Ul(this, "unshift", e);
  },
  values() {
    return Fi(this, "values", $t);
  }
};
function Fi(e, t, n) {
  const l = hi(e), a = l[t]();
  return l !== e && !Yt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = n(i.value)), i;
  }), a;
}
const zc = Array.prototype;
function bn(e, t, n, l, a, i) {
  const o = hi(e), s = o !== e && !Yt(e), u = o[t];
  if (u !== zc[t]) {
    const c = u.apply(e, i);
    return s ? $t(c) : c;
  }
  let d = n;
  o !== e && (s ? d = function(c, v) {
    return n.call(this, $t(c), v, e);
  } : n.length > 2 && (d = function(c, v) {
    return n.call(this, c, v, e);
  }));
  const r = u.call(o, d, l);
  return s && a ? a(r) : r;
}
function Us(e, t, n, l) {
  const a = hi(e);
  let i = n;
  return a !== e && (Yt(e) ? n.length > 3 && (i = function(o, s, u) {
    return n.call(this, o, s, u, e);
  }) : i = function(o, s, u) {
    return n.call(this, o, $t(s), u, e);
  }), a[t](i, ...l);
}
function Bi(e, t, n) {
  const l = Ye(e);
  Tt(l, "iterate", la);
  const a = l[t](...n);
  return (a === -1 || a === !1) && _o(n[0]) ? (n[0] = Ye(n[0]), l[t](...n)) : a;
}
function Ul(e, t, n = []) {
  $n(), Ko();
  const l = Ye(e)[t].apply(e, n);
  return Go(), En(), l;
}
const Hc = /* @__PURE__ */ Bo("__proto__,__v_isRef,__isVue"), xu = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(on)
);
function Wc(e) {
  on(e) || (e = String(e));
  const t = Ye(this);
  return Tt(t, "has", e), t.hasOwnProperty(e);
}
class $u {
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
      return l === (a ? i ? Tu : Pu : i ? Au : Ou).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const o = Me(t);
    if (!a) {
      let u;
      if (o && (u = jc[n]))
        return u;
      if (n === "hasOwnProperty")
        return Wc;
    }
    const s = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      bt(t) ? t : l
    );
    if ((on(n) ? xu.has(n) : Hc(n)) || (a || Tt(t, "get", n), i))
      return s;
    if (bt(s)) {
      const u = o && Ho(n) ? s : s.value;
      return a && ut(u) ? co(u) : u;
    }
    return ut(s) ? a ? co(s) : Rl(s) : s;
  }
}
class Eu extends $u {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, a) {
    let i = t[n];
    if (!this._isShallow) {
      const u = Fn(i);
      if (!Yt(l) && !Fn(l) && (i = Ye(i), l = Ye(l)), !Me(t) && bt(i) && !bt(l))
        return u || (i.value = l), !0;
    }
    const o = Me(t) && Ho(n) ? Number(n) < t.length : at(t, n), s = Reflect.set(
      t,
      n,
      l,
      bt(t) ? t : a
    );
    return t === Ye(a) && (o ? Nt(l, i) && wn(t, "set", n, l) : wn(t, "add", n, l)), s;
  }
  deleteProperty(t, n) {
    const l = at(t, n);
    t[n];
    const a = Reflect.deleteProperty(t, n);
    return a && l && wn(t, "delete", n, void 0), a;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!on(n) || !xu.has(n)) && Tt(t, "has", n), l;
  }
  ownKeys(t) {
    return Tt(
      t,
      "iterate",
      Me(t) ? "length" : Xn
    ), Reflect.ownKeys(t);
  }
}
class Iu extends $u {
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
const Kc = /* @__PURE__ */ new Eu(), Gc = /* @__PURE__ */ new Iu(), Jc = /* @__PURE__ */ new Eu(!0), _c = /* @__PURE__ */ new Iu(!0), uo = (e) => e, ka = (e) => Reflect.getPrototypeOf(e);
function Yc(e, t, n) {
  return function(...l) {
    const a = this.__v_raw, i = Ye(a), o = yl(i), s = e === "entries" || e === Symbol.iterator && o, u = e === "keys" && o, d = a[e](...l), r = n ? uo : t ? ja : $t;
    return !t && Tt(
      i,
      "iterate",
      u ? ro : Xn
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
function wa(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Xc(e, t) {
  const n = {
    get(a) {
      const i = this.__v_raw, o = Ye(i), s = Ye(a);
      e || (Nt(a, s) && Tt(o, "get", a), Tt(o, "get", s));
      const { has: u } = ka(o), d = t ? uo : e ? ja : $t;
      if (u.call(o, a))
        return d(i.get(a));
      if (u.call(o, s))
        return d(i.get(s));
      i !== o && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && Tt(Ye(a), "iterate", Xn), a.size;
    },
    has(a) {
      const i = this.__v_raw, o = Ye(i), s = Ye(a);
      return e || (Nt(a, s) && Tt(o, "has", a), Tt(o, "has", s)), a === s ? i.has(a) : i.has(a) || i.has(s);
    },
    forEach(a, i) {
      const o = this, s = o.__v_raw, u = Ye(s), d = t ? uo : e ? ja : $t;
      return !e && Tt(u, "iterate", Xn), s.forEach((r, c) => a.call(i, d(r), d(c), o));
    }
  };
  return It(
    n,
    e ? {
      add: wa("add"),
      set: wa("set"),
      delete: wa("delete"),
      clear: wa("clear")
    } : {
      add(a) {
        !t && !Yt(a) && !Fn(a) && (a = Ye(a));
        const i = Ye(this);
        return ka(i).has.call(i, a) || (i.add(a), wn(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !Yt(i) && !Fn(i) && (i = Ye(i));
        const o = Ye(this), { has: s, get: u } = ka(o);
        let d = s.call(o, a);
        d || (a = Ye(a), d = s.call(o, a));
        const r = u.call(o, a);
        return o.set(a, i), d ? Nt(i, r) && wn(o, "set", a, i) : wn(o, "add", a, i), this;
      },
      delete(a) {
        const i = Ye(this), { has: o, get: s } = ka(i);
        let u = o.call(i, a);
        u || (a = Ye(a), u = o.call(i, a)), s && s.call(i, a);
        const d = i.delete(a);
        return u && wn(i, "delete", a, void 0), d;
      },
      clear() {
        const a = Ye(this), i = a.size !== 0, o = a.clear();
        return i && wn(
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
    n[a] = Yc(a, e, t);
  }), n;
}
function gi(e, t) {
  const n = Xc(e, t);
  return (l, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? l : Reflect.get(
    at(n, a) && a in l ? n : l,
    a,
    i
  );
}
const Zc = {
  get: /* @__PURE__ */ gi(!1, !1)
}, Qc = {
  get: /* @__PURE__ */ gi(!1, !0)
}, ef = {
  get: /* @__PURE__ */ gi(!0, !1)
}, tf = {
  get: /* @__PURE__ */ gi(!0, !0)
}, Ou = /* @__PURE__ */ new WeakMap(), Au = /* @__PURE__ */ new WeakMap(), Pu = /* @__PURE__ */ new WeakMap(), Tu = /* @__PURE__ */ new WeakMap();
function nf(e) {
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
function lf(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : nf(Ac(e));
}
function Rl(e) {
  return Fn(e) ? e : yi(
    e,
    !1,
    Kc,
    Zc,
    Ou
  );
}
function af(e) {
  return yi(
    e,
    !1,
    Jc,
    Qc,
    Au
  );
}
function co(e) {
  return yi(
    e,
    !0,
    Gc,
    ef,
    Pu
  );
}
function fl(e) {
  return yi(
    e,
    !0,
    _c,
    tf,
    Tu
  );
}
function yi(e, t, n, l, a) {
  if (!ut(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = lf(e);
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
function qn(e) {
  return Fn(e) ? qn(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Fn(e) {
  return !!(e && e.__v_isReadonly);
}
function Yt(e) {
  return !!(e && e.__v_isShallow);
}
function _o(e) {
  return e ? !!e.__v_raw : !1;
}
function Ye(e) {
  const t = e && e.__v_raw;
  return t ? Ye(t) : e;
}
function fo(e) {
  return !at(e, "__v_skip") && Object.isExtensible(e) && du(e, "__v_skip", !0), e;
}
const $t = (e) => ut(e) ? Rl(e) : e, ja = (e) => ut(e) ? co(e) : e;
function bt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function T(e) {
  return Vu(e, !1);
}
function Rt(e) {
  return Vu(e, !0);
}
function Vu(e, t) {
  return bt(e) ? e : new of(e, t);
}
class of {
  constructor(t, n) {
    this.dep = new pi(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Ye(t), this._value = n ? t : $t(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || Yt(t) || Fn(t);
    t = l ? t : Ye(t), Nt(t, n) && (this._rawValue = t, this._value = l ? t : $t(t), this.dep.trigger());
  }
}
function sf(e) {
  e.dep && e.dep.trigger();
}
function E(e) {
  return bt(e) ? e.value : e;
}
function yt(e) {
  return je(e) ? e() : E(e);
}
const rf = {
  get: (e, t, n) => t === "__v_raw" ? e : E(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const a = e[t];
    return bt(a) && !bt(n) ? (a.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function Ru(e) {
  return qn(e) ? e : new Proxy(e, rf);
}
class uf {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new pi(), { get: l, set: a } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function qu(e) {
  return new uf(e);
}
function ma(e) {
  const t = Me(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Mu(e, n);
  return t;
}
class df {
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
    return Bc(Ye(this._object), this._key);
  }
}
class cf {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function ff(e, t, n) {
  return bt(e) ? e : je(e) ? new cf(e) : ut(e) && arguments.length > 1 ? Mu(e, t, n) : T(e);
}
function Mu(e, t, n) {
  const l = e[t];
  return bt(l) ? l : new df(e, t, n);
}
class vf {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new pi(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = na - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ft !== this)
      return yu(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return wu(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function mf(e, t, n = !1) {
  let l, a;
  return je(e) ? l = e : (l = e.get, a = e.set), new vf(l, a, n);
}
const Ca = {}, za = /* @__PURE__ */ new WeakMap();
let Jn;
function pf(e, t = !1, n = Jn) {
  if (n) {
    let l = za.get(n);
    l || za.set(n, l = []), l.push(e);
  }
}
function hf(e, t, n = nt) {
  const { immediate: l, deep: a, once: i, scheduler: o, augmentJob: s, call: u } = n, d = (C) => a ? C : Yt(C) || a === !1 || a === 0 ? Cn(C, 1) : Cn(C);
  let r, c, v, m, h = !1, k = !1;
  if (bt(e) ? (c = () => e.value, h = Yt(e)) : qn(e) ? (c = () => d(e), h = !0) : Me(e) ? (k = !0, h = e.some((C) => qn(C) || Yt(C)), c = () => e.map((C) => {
    if (bt(C))
      return C.value;
    if (qn(C))
      return d(C);
    if (je(C))
      return u ? u(C, 2) : C();
  })) : je(e) ? t ? c = u ? () => u(e, 2) : e : c = () => {
    if (v) {
      $n();
      try {
        v();
      } finally {
        En();
      }
    }
    const C = Jn;
    Jn = r;
    try {
      return u ? u(e, 3, [m]) : e(m);
    } finally {
      Jn = C;
    }
  } : c = vn, t && a) {
    const C = c, D = a === !0 ? 1 / 0 : a;
    c = () => Cn(C(), D);
  }
  const b = Vl(), w = () => {
    r.stop(), b && b.active && zo(b.effects, r);
  };
  if (i && t) {
    const C = t;
    t = (...D) => {
      C(...D), w();
    };
  }
  let S = k ? new Array(e.length).fill(Ca) : Ca;
  const x = (C) => {
    if (!(!(r.flags & 1) || !r.dirty && !C))
      if (t) {
        const D = r.run();
        if (a || h || (k ? D.some((R, L) => Nt(R, S[L])) : Nt(D, S))) {
          v && v();
          const R = Jn;
          Jn = r;
          try {
            const L = [
              D,
              // pass undefined as the old value when it's changed for the first time
              S === Ca ? void 0 : k && S[0] === Ca ? [] : S,
              m
            ];
            S = D, u ? u(t, 3, L) : (
              // @ts-expect-error
              t(...L)
            );
          } finally {
            Jn = R;
          }
        }
      } else
        r.run();
  };
  return s && s(x), r = new hu(c), r.scheduler = o ? () => o(x, !1) : x, m = (C) => pf(C, !1, r), v = r.onStop = () => {
    const C = za.get(r);
    if (C) {
      if (u)
        u(C, 4);
      else
        for (const D of C) D();
      za.delete(r);
    }
  }, t ? l ? x(!0) : S = r.run() : o ? o(x.bind(null, !0), !0) : r.run(), w.pause = r.pause.bind(r), w.resume = r.resume.bind(r), w.stop = w, w;
}
function Cn(e, t = 1 / 0, n) {
  if (t <= 0 || !ut(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, bt(e))
    Cn(e.value, t, n);
  else if (Me(e))
    for (let l = 0; l < e.length; l++)
      Cn(e[l], t, n);
  else if (Tl(e) || yl(e))
    e.forEach((l) => {
      Cn(l, t, n);
    });
  else if (uu(e)) {
    for (const l in e)
      Cn(e[l], t, n);
    for (const l of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, l) && Cn(e[l], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function pa(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (a) {
    bi(a, t, n);
  }
}
function pn(e, t, n, l) {
  if (je(e)) {
    const a = pa(e, t, n, l);
    return a && su(a) && a.catch((i) => {
      bi(i, t, n);
    }), a;
  }
  if (Me(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(pn(e[i], t, n, l));
    return a;
  }
}
function bi(e, t, n, l = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: o } = t && t.appContext.config || nt;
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
      $n(), pa(i, null, 10, [
        e,
        u,
        d
      ]), En();
      return;
    }
  }
  gf(e, n, a, l, o);
}
function gf(e, t, n, l = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const Lt = [];
let cn = -1;
const bl = [];
let Tn = null, ml = 0;
const Nu = /* @__PURE__ */ Promise.resolve();
let Ha = null;
function ct(e) {
  const t = Ha || Nu;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function yf(e) {
  let t = cn + 1, n = Lt.length;
  for (; t < n; ) {
    const l = t + n >>> 1, a = Lt[l], i = aa(a);
    i < e || i === e && a.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function Yo(e) {
  if (!(e.flags & 1)) {
    const t = aa(e), n = Lt[Lt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= aa(n) ? Lt.push(e) : Lt.splice(yf(t), 0, e), e.flags |= 1, Lu();
  }
}
function Lu() {
  Ha || (Ha = Nu.then(Uu));
}
function bf(e) {
  Me(e) ? bl.push(...e) : Tn && e.id === -1 ? Tn.splice(ml + 1, 0, e) : e.flags & 1 || (bl.push(e), e.flags |= 1), Lu();
}
function Fs(e, t, n = cn + 1) {
  for (; n < Lt.length; n++) {
    const l = Lt[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      Lt.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function Du(e) {
  if (bl.length) {
    const t = [...new Set(bl)].sort(
      (n, l) => aa(n) - aa(l)
    );
    if (bl.length = 0, Tn) {
      Tn.push(...t);
      return;
    }
    for (Tn = t, ml = 0; ml < Tn.length; ml++) {
      const n = Tn[ml];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Tn = null, ml = 0;
  }
}
const aa = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Uu(e) {
  try {
    for (cn = 0; cn < Lt.length; cn++) {
      const t = Lt[cn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), pa(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; cn < Lt.length; cn++) {
      const t = Lt[cn];
      t && (t.flags &= -2);
    }
    cn = -1, Lt.length = 0, Du(), Ha = null, (Lt.length || bl.length) && Uu();
  }
}
let Et = null, Fu = null;
function Wa(e) {
  const t = Et;
  return Et = e, Fu = e && e.type.__scopeId || null, t;
}
function K(e, t = Et, n) {
  if (!t || e._n)
    return e;
  const l = (...a) => {
    l._d && Ja(-1);
    const i = Wa(t);
    let o;
    try {
      o = e(...a);
    } finally {
      Wa(i), l._d && Ja(1);
    }
    return o;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function Se(e, t) {
  if (Et === null)
    return e;
  const n = Ii(Et), l = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, o, s, u = nt] = t[a];
    i && (je(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Cn(o), l.push({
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
function Wn(e, t, n, l) {
  const a = e.dirs, i = t && t.dirs;
  for (let o = 0; o < a.length; o++) {
    const s = a[o];
    i && (s.oldValue = i[o].value);
    let u = s.dir[l];
    u && ($n(), pn(u, n, 8, [
      e.el,
      s,
      e,
      t
    ]), En());
  }
}
const Bu = Symbol("_vte"), kf = (e) => e.__isTeleport, Yl = (e) => e && (e.disabled || e.disabled === ""), Bs = (e) => e && (e.defer || e.defer === ""), js = (e) => typeof SVGElement < "u" && e instanceof SVGElement, zs = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, vo = (e, t) => {
  const n = e && e.to;
  return pt(n) ? t ? t(n) : null : n;
}, ju = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, a, i, o, s, u, d) {
    const {
      mc: r,
      pc: c,
      pbc: v,
      o: { insert: m, querySelector: h, createText: k, createComment: b }
    } = d, w = Yl(t.props);
    let { shapeFlag: S, children: x, dynamicChildren: C } = t;
    if (e == null) {
      const D = t.el = k(""), R = t.anchor = k("");
      m(D, n, l), m(R, n, l);
      const L = (U, H) => {
        S & 16 && r(
          x,
          U,
          H,
          a,
          i,
          o,
          s,
          u
        );
      }, M = () => {
        const U = t.target = vo(t.props, h), H = zu(U, t, k, m);
        U && (o !== "svg" && js(U) ? o = "svg" : o !== "mathml" && zs(U) && (o = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(U), w || (L(U, H), Ta(t, !1)));
      };
      w && (L(n, R), Ta(t, !0)), Bs(t.props) ? (t.el.__isMounted = !1, Mt(() => {
        M(), delete t.el.__isMounted;
      }, i)) : M();
    } else {
      if (Bs(t.props) && e.el.__isMounted === !1) {
        Mt(() => {
          ju.process(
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
      const D = t.anchor = e.anchor, R = t.target = e.target, L = t.targetAnchor = e.targetAnchor, M = Yl(e.props), U = M ? n : R, H = M ? D : L;
      if (o === "svg" || js(R) ? o = "svg" : (o === "mathml" || zs(R)) && (o = "mathml"), C ? (v(
        e.dynamicChildren,
        C,
        U,
        a,
        i,
        o,
        s
      ), ls(e, t, !0)) : u || c(
        e,
        t,
        U,
        H,
        a,
        i,
        o,
        s,
        !1
      ), w)
        M ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Sa(
          t,
          n,
          D,
          d,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ie = t.target = vo(
          t.props,
          h
        );
        ie && Sa(
          t,
          ie,
          null,
          d,
          0
        );
      } else M && Sa(
        t,
        R,
        L,
        d,
        1
      );
      Ta(t, w);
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
      const m = i || !Yl(v);
      for (let h = 0; h < s.length; h++) {
        const k = s[h];
        l(
          k,
          t,
          n,
          m,
          !!k.dynamicChildren
        );
      }
    }
  },
  move: Sa,
  hydrate: wf
};
function Sa(e, t, n, { o: { insert: l }, m: a }, i = 2) {
  i === 0 && l(e.targetAnchor, t, n);
  const { el: o, anchor: s, shapeFlag: u, children: d, props: r } = e, c = i === 2;
  if (c && l(o, t, n), (!c || Yl(r)) && u & 16)
    for (let v = 0; v < d.length; v++)
      a(
        d[v],
        t,
        n,
        2
      );
  c && l(s, t, n);
}
function wf(e, t, n, l, a, i, {
  o: { nextSibling: o, parentNode: s, querySelector: u, insert: d, createText: r }
}, c) {
  function v(k, b, w, S) {
    b.anchor = c(
      o(k),
      b,
      s(k),
      n,
      l,
      a,
      i
    ), b.targetStart = w, b.targetAnchor = S;
  }
  const m = t.target = vo(
    t.props,
    u
  ), h = Yl(t.props);
  if (m) {
    const k = m._lpa || m.firstChild;
    if (t.shapeFlag & 16)
      if (h)
        v(
          e,
          t,
          k,
          k && o(k)
        );
      else {
        t.anchor = o(e);
        let b = k;
        for (; b; ) {
          if (b && b.nodeType === 8) {
            if (b.data === "teleport start anchor")
              t.targetStart = b;
            else if (b.data === "teleport anchor") {
              t.targetAnchor = b, m._lpa = t.targetAnchor && o(t.targetAnchor);
              break;
            }
          }
          b = o(b);
        }
        t.targetAnchor || zu(m, t, r, d), c(
          k && o(k),
          t,
          m,
          n,
          l,
          a,
          i
        );
      }
    Ta(t, h);
  } else h && t.shapeFlag & 16 && v(e, t, e, o(e));
  return t.anchor && o(t.anchor);
}
const ki = ju;
function Ta(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, a;
    for (t ? (l = e.el, a = e.anchor) : (l = e.targetStart, a = e.targetAnchor); l && l !== a; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function zu(e, t, n, l) {
  const a = t.targetStart = n(""), i = t.targetAnchor = n("");
  return a[Bu] = i, e && (l(a, e), l(i, e)), i;
}
const Cf = Symbol("_leaveCb");
function Xo(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Xo(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Ge(e, t) {
  return je(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    It({ name: e.name }, t, { setup: e })
  ) : e;
}
function ol() {
  const e = xt();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Hu(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Ka = /* @__PURE__ */ new WeakMap();
function Xl(e, t, n, l, a = !1) {
  if (Me(e)) {
    e.forEach(
      (h, k) => Xl(
        h,
        t && (Me(t) ? t[k] : t),
        n,
        l,
        a
      )
    );
    return;
  }
  if (kl(l) && !a) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && Xl(e, t, n, l.component.subTree);
    return;
  }
  const i = l.shapeFlag & 4 ? Ii(l.component) : l.el, o = a ? null : i, { i: s, r: u } = e, d = t && t.r, r = s.refs === nt ? s.refs = {} : s.refs, c = s.setupState, v = Ye(c), m = c === nt ? ou : (h) => at(v, h);
  if (d != null && d !== u) {
    if (Hs(t), pt(d))
      r[d] = null, m(d) && (c[d] = null);
    else if (bt(d)) {
      d.value = null;
      const h = t;
      h.k && (r[h.k] = null);
    }
  }
  if (je(u))
    pa(u, s, 12, [o, r]);
  else {
    const h = pt(u), k = bt(u);
    if (h || k) {
      const b = () => {
        if (e.f) {
          const w = h ? m(u) ? c[u] : r[u] : u.value;
          if (a)
            Me(w) && zo(w, i);
          else if (Me(w))
            w.includes(i) || w.push(i);
          else if (h)
            r[u] = [i], m(u) && (c[u] = r[u]);
          else {
            const S = [i];
            u.value = S, e.k && (r[e.k] = S);
          }
        } else h ? (r[u] = o, m(u) && (c[u] = o)) : k && (u.value = o, e.k && (r[e.k] = o));
      };
      if (o) {
        const w = () => {
          b(), Ka.delete(e);
        };
        w.id = -1, Ka.set(e, w), Mt(w, n);
      } else
        Hs(e), b();
    }
  }
}
function Hs(e) {
  const t = Ka.get(e);
  t && (t.flags |= 8, Ka.delete(e));
}
mi().requestIdleCallback;
mi().cancelIdleCallback;
const kl = (e) => !!e.type.__asyncLoader, Wu = (e) => e.type.__isKeepAlive;
function Zo(e, t) {
  Ku(e, "a", t);
}
function Qo(e, t) {
  Ku(e, "da", t);
}
function Ku(e, t, n = Vt) {
  const l = e.__wdc || (e.__wdc = () => {
    let a = n;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (wi(t, l, n), n) {
    let a = n.parent;
    for (; a && a.parent; )
      Wu(a.parent.vnode) && Sf(l, t, n, a), a = a.parent;
  }
}
function Sf(e, t, n, l) {
  const a = wi(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  Ot(() => {
    zo(l[t], a);
  }, n);
}
function wi(e, t, n = Vt, l = !1) {
  if (n) {
    const a = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      $n();
      const s = ga(n), u = pn(t, n, e, o);
      return s(), En(), u;
    });
    return l ? a.unshift(i) : a.push(i), i;
  }
}
const Pn = (e) => (t, n = Vt) => {
  (!sa || e === "sp") && wi(e, (...l) => t(...l), n);
}, Gu = Pn("bm"), tt = Pn("m"), Ci = Pn(
  "bu"
), tl = Pn("u"), sn = Pn(
  "bum"
), Ot = Pn("um"), xf = Pn(
  "sp"
), $f = Pn("rtg"), Ef = Pn("rtc");
function If(e, t = Vt) {
  wi("ec", e, t);
}
const Ju = "components";
function _u(e, t) {
  return Xu(Ju, e, !0, t) || e;
}
const Yu = Symbol.for("v-ndc");
function Si(e) {
  return pt(e) ? Xu(Ju, e, !1) || e : e || Yu;
}
function Xu(e, t, n = !0, l = !1) {
  const a = Et || Vt;
  if (a) {
    const i = a.type;
    {
      const s = vv(
        i,
        !1
      );
      if (s && (s === t || s === Ft(t) || s === vi(Ft(t))))
        return i;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ws(a[e] || i[e], t) || // global registration
      Ws(a.appContext[e], t)
    );
    return !o && l ? i : o;
  }
}
function Ws(e, t) {
  return e && (e[t] || e[Ft(t)] || e[vi(Ft(t))]);
}
function ve(e, t, n, l) {
  let a;
  const i = n, o = Me(e);
  if (o || pt(e)) {
    const s = o && qn(e);
    let u = !1, d = !1;
    s && (u = !Yt(e), d = Fn(e), e = hi(e)), a = new Array(e.length);
    for (let r = 0, c = e.length; r < c; r++)
      a[r] = t(
        u ? d ? ja($t(e[r])) : $t(e[r]) : e[r],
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
function qe(e, t, n = {}, l, a) {
  if (Et.ce || Et.parent && kl(Et.parent) && Et.parent.ce) {
    const d = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), f(), Q(
      G,
      null,
      [F("slot", n, l && l())],
      d ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), f();
  const o = i && Zu(i(n)), s = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  o && o.key, u = Q(
    G,
    {
      key: (s && !on(s) ? s : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!o && l ? "_fb" : "")
    },
    o || (l ? l() : []),
    o && e._ === 1 ? 64 : -2
  );
  return u.scopeId && (u.slotScopeIds = [u.scopeId + "-s"]), i && i._c && (i._d = !0), u;
}
function Zu(e) {
  return e.some((t) => oa(t) ? !(t.type === hn || t.type === G && !Zu(t.children)) : !0) ? e : null;
}
function Of(e, t) {
  const n = {};
  for (const l in e)
    n[Gl(l)] = e[l];
  return n;
}
const mo = (e) => e ? kd(e) ? Ii(e) : mo(e.parent) : null, Zl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ It(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => mo(e.parent),
    $root: (e) => mo(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => ed(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Yo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = ct.bind(e.proxy)),
    $watch: (e) => Xf.bind(e)
  })
), ji = (e, t) => e !== nt && !e.__isScriptSetup && at(e, t), Af = {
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
        if (ji(l, t))
          return o[t] = 1, l[t];
        if (a !== nt && at(a, t))
          return o[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && at(d, t)
        )
          return o[t] = 3, i[t];
        if (n !== nt && at(n, t))
          return o[t] = 4, n[t];
        po && (o[t] = 0);
      }
    }
    const r = Zl[t];
    let c, v;
    if (r)
      return t === "$attrs" && Tt(e.attrs, "get", ""), r(e);
    if (
      // css module (injected by vue-loader)
      (c = s.__cssModules) && (c = c[t])
    )
      return c;
    if (n !== nt && at(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      v = u.config.globalProperties, at(v, t)
    )
      return v[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: a, ctx: i } = e;
    return ji(a, t) ? (a[t] = n, !0) : l !== nt && at(l, t) ? (l[t] = n, !0) : at(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: a, propsOptions: i, type: o }
  }, s) {
    let u, d;
    return !!(n[s] || e !== nt && s[0] !== "$" && at(e, s) || ji(t, s) || (u = i[0]) && at(u, s) || at(l, s) || at(Zl, s) || at(a.config.globalProperties, s) || (d = o.__cssModules) && d[s]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : at(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function es() {
  return Pf().attrs;
}
function Pf(e) {
  const t = xt();
  return t.setupContext || (t.setupContext = Cd(t));
}
function ia(e) {
  return Me(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Tf(e, t) {
  const n = ia(e);
  for (const l in t) {
    if (l.startsWith("__skip")) continue;
    let a = n[l];
    a ? Me(a) || je(a) ? a = n[l] = { type: a, default: t[l] } : a.default = t[l] : a === null && (a = n[l] = { default: t[l] }), a && t[`__skip_${l}`] && (a.skipFactory = !0);
  }
  return n;
}
function mt(e, t) {
  return !e || !t ? e || t : Me(e) && Me(t) ? e.concat(t) : It({}, ia(e), ia(t));
}
let po = !0;
function Vf(e) {
  const t = ed(e), n = e.proxy, l = e.ctx;
  po = !1, t.beforeCreate && Ks(t.beforeCreate, e, "bc");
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
    updated: h,
    activated: k,
    deactivated: b,
    beforeDestroy: w,
    beforeUnmount: S,
    destroyed: x,
    unmounted: C,
    render: D,
    renderTracked: R,
    renderTriggered: L,
    errorCaptured: M,
    serverPrefetch: U,
    // public API
    expose: H,
    inheritAttrs: ie,
    // assets
    components: ue,
    directives: pe,
    filters: J
  } = t;
  if (d && Rf(d, l, null), o)
    for (const B in o) {
      const A = o[B];
      je(A) && (l[B] = A.bind(n));
    }
  if (a) {
    const B = a.call(n, n);
    ut(B) && (e.data = Rl(B));
  }
  if (po = !0, i)
    for (const B in i) {
      const A = i[B], V = je(A) ? A.bind(n, n) : je(A.get) ? A.get.bind(n, n) : vn, $ = !je(A) && je(A.set) ? A.set.bind(n) : vn, O = z({
        get: V,
        set: $
      });
      Object.defineProperty(l, B, {
        enumerable: !0,
        configurable: !0,
        get: () => O.value,
        set: (Z) => O.value = Z
      });
    }
  if (s)
    for (const B in s)
      Qu(s[B], l, n, B);
  if (u) {
    const B = je(u) ? u.call(n) : u;
    Reflect.ownKeys(B).forEach((A) => {
      xi(A, B[A]);
    });
  }
  r && Ks(r, e, "c");
  function ee(B, A) {
    Me(A) ? A.forEach((V) => B(V.bind(n))) : A && B(A.bind(n));
  }
  if (ee(Gu, c), ee(tt, v), ee(Ci, m), ee(tl, h), ee(Zo, k), ee(Qo, b), ee(If, M), ee(Ef, R), ee($f, L), ee(sn, S), ee(Ot, C), ee(xf, U), Me(H))
    if (H.length) {
      const B = e.exposed || (e.exposed = {});
      H.forEach((A) => {
        Object.defineProperty(B, A, {
          get: () => n[A],
          set: (V) => n[A] = V,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  D && e.render === vn && (e.render = D), ie != null && (e.inheritAttrs = ie), ue && (e.components = ue), pe && (e.directives = pe), U && Hu(e);
}
function Rf(e, t, n = vn) {
  Me(e) && (e = ho(e));
  for (const l in e) {
    const a = e[l];
    let i;
    ut(a) ? "default" in a ? i = Zn(
      a.from || l,
      a.default,
      !0
    ) : i = Zn(a.from || l) : i = Zn(a), bt(i) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[l] = i;
  }
}
function Ks(e, t, n) {
  pn(
    Me(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Qu(e, t, n, l) {
  let a = l.includes(".") ? vd(n, l) : () => n[l];
  if (pt(e)) {
    const i = t[e];
    je(i) && $e(a, i);
  } else if (je(e))
    $e(a, e.bind(n));
  else if (ut(e))
    if (Me(e))
      e.forEach((i) => Qu(i, t, n, l));
    else {
      const i = je(e.handler) ? e.handler.bind(n) : t[e.handler];
      je(i) && $e(a, i, e);
    }
}
function ed(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, s = i.get(t);
  let u;
  return s ? u = s : !a.length && !n && !l ? u = t : (u = {}, a.length && a.forEach(
    (d) => Ga(u, d, o, !0)
  ), Ga(u, t, o)), ut(t) && i.set(t, u), u;
}
function Ga(e, t, n, l = !1) {
  const { mixins: a, extends: i } = t;
  i && Ga(e, i, n, !0), a && a.forEach(
    (o) => Ga(e, o, n, !0)
  );
  for (const o in t)
    if (!(l && o === "expose")) {
      const s = qf[o] || n && n[o];
      e[o] = s ? s(e[o], t[o]) : t[o];
    }
  return e;
}
const qf = {
  data: Gs,
  props: Js,
  emits: Js,
  // objects
  methods: Hl,
  computed: Hl,
  // lifecycle
  beforeCreate: qt,
  created: qt,
  beforeMount: qt,
  mounted: qt,
  beforeUpdate: qt,
  updated: qt,
  beforeDestroy: qt,
  beforeUnmount: qt,
  destroyed: qt,
  unmounted: qt,
  activated: qt,
  deactivated: qt,
  errorCaptured: qt,
  serverPrefetch: qt,
  // assets
  components: Hl,
  directives: Hl,
  // watch
  watch: Nf,
  // provide / inject
  provide: Gs,
  inject: Mf
};
function Gs(e, t) {
  return t ? e ? function() {
    return It(
      je(e) ? e.call(this, this) : e,
      je(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Mf(e, t) {
  return Hl(ho(e), ho(t));
}
function ho(e) {
  if (Me(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function qt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Hl(e, t) {
  return e ? It(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Js(e, t) {
  return e ? Me(e) && Me(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : It(
    /* @__PURE__ */ Object.create(null),
    ia(e),
    ia(t ?? {})
  ) : t;
}
function Nf(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = It(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = qt(e[l], t[l]);
  return n;
}
function td() {
  return {
    app: null,
    config: {
      isNativeTag: ou,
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
let Lf = 0;
function Df(e, t) {
  return function(l, a = null) {
    je(l) || (l = It({}, l)), a != null && !ut(a) && (a = null);
    const i = td(), o = /* @__PURE__ */ new WeakSet(), s = [];
    let u = !1;
    const d = i.app = {
      _uid: Lf++,
      _component: l,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: hv,
      get config() {
        return i.config;
      },
      set config(r) {
      },
      use(r, ...c) {
        return o.has(r) || (r && je(r.install) ? (o.add(r), r.install(d, ...c)) : je(r) && (o.add(r), r(d, ...c))), d;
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
          const m = d._ceVNode || F(l, a);
          return m.appContext = i, v === !0 ? v = "svg" : v === !1 && (v = void 0), e(m, r, v), u = !0, d._container = r, r.__vue_app__ = d, Ii(m.component);
        }
      },
      onUnmount(r) {
        s.push(r);
      },
      unmount() {
        u && (pn(
          s,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(r, c) {
        return i.provides[r] = c, d;
      },
      runWithContext(r) {
        const c = wl;
        wl = d;
        try {
          return r();
        } finally {
          wl = c;
        }
      }
    };
    return d;
  };
}
let wl = null;
function xi(e, t) {
  if (Vt) {
    let n = Vt.provides;
    const l = Vt.parent && Vt.parent.provides;
    l === n && (n = Vt.provides = Object.create(l)), n[e] = t;
  }
}
function Zn(e, t, n = !1) {
  const l = xt();
  if (l || wl) {
    let a = wl ? wl._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return n && je(t) ? t.call(l && l.proxy) : t;
  }
}
const nd = {}, ld = () => Object.create(nd), ad = (e) => Object.getPrototypeOf(e) === nd;
function Uf(e, t, n, l = !1) {
  const a = {}, i = ld();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), id(e, t, a, i);
  for (const o in e.propsOptions[0])
    o in a || (a[o] = void 0);
  n ? e.props = l ? a : af(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function Ff(e, t, n, l) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, s = Ye(a), [u] = e.propsOptions;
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
        if ($i(e.emitsOptions, v))
          continue;
        const m = t[v];
        if (u)
          if (at(i, v))
            m !== i[v] && (i[v] = m, d = !0);
          else {
            const h = Ft(v);
            a[h] = go(
              u,
              s,
              h,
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
    id(e, t, a, i) && (d = !0);
    let r;
    for (const c in s)
      (!t || // for camelCase
      !at(t, c) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((r = An(c)) === c || !at(t, r))) && (u ? n && // for camelCase
      (n[c] !== void 0 || // for kebab-case
      n[r] !== void 0) && (a[c] = go(
        u,
        s,
        c,
        void 0,
        e,
        !0
      )) : delete a[c]);
    if (i !== s)
      for (const c in i)
        (!t || !at(t, c)) && (delete i[c], d = !0);
  }
  d && wn(e.attrs, "set", "");
}
function id(e, t, n, l) {
  const [a, i] = e.propsOptions;
  let o = !1, s;
  if (t)
    for (let u in t) {
      if (Kl(u))
        continue;
      const d = t[u];
      let r;
      a && at(a, r = Ft(u)) ? !i || !i.includes(r) ? n[r] = d : (s || (s = {}))[r] = d : $i(e.emitsOptions, u) || (!(u in l) || d !== l[u]) && (l[u] = d, o = !0);
    }
  if (i) {
    const u = Ye(n), d = s || nt;
    for (let r = 0; r < i.length; r++) {
      const c = i[r];
      n[c] = go(
        a,
        u,
        c,
        d[c],
        e,
        !at(d, c)
      );
    }
  }
  return o;
}
function go(e, t, n, l, a, i) {
  const o = e[n];
  if (o != null) {
    const s = at(o, "default");
    if (s && l === void 0) {
      const u = o.default;
      if (o.type !== Function && !o.skipFactory && je(u)) {
        const { propsDefaults: d } = a;
        if (n in d)
          l = d[n];
        else {
          const r = ga(a);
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
    ] && (l === "" || l === An(n)) && (l = !0));
  }
  return l;
}
const Bf = /* @__PURE__ */ new WeakMap();
function od(e, t, n = !1) {
  const l = n ? Bf : t.propsCache, a = l.get(e);
  if (a)
    return a;
  const i = e.props, o = {}, s = [];
  let u = !1;
  if (!je(e)) {
    const r = (c) => {
      u = !0;
      const [v, m] = od(c, t, !0);
      It(o, v), m && s.push(...m);
    };
    !n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  if (!i && !u)
    return ut(e) && l.set(e, gl), gl;
  if (Me(i))
    for (let r = 0; r < i.length; r++) {
      const c = Ft(i[r]);
      _s(c) && (o[c] = nt);
    }
  else if (i)
    for (const r in i) {
      const c = Ft(r);
      if (_s(c)) {
        const v = i[r], m = o[c] = Me(v) || je(v) ? { type: v } : It({}, v), h = m.type;
        let k = !1, b = !0;
        if (Me(h))
          for (let w = 0; w < h.length; ++w) {
            const S = h[w], x = je(S) && S.name;
            if (x === "Boolean") {
              k = !0;
              break;
            } else x === "String" && (b = !1);
          }
        else
          k = je(h) && h.name === "Boolean";
        m[
          0
          /* shouldCast */
        ] = k, m[
          1
          /* shouldCastTrue */
        ] = b, (k || at(m, "default")) && s.push(c);
      }
    }
  const d = [o, s];
  return ut(e) && l.set(e, d), d;
}
function _s(e) {
  return e[0] !== "$" && !Kl(e);
}
const ts = (e) => e === "_" || e === "_ctx" || e === "$stable", ns = (e) => Me(e) ? e.map(fn) : [fn(e)], jf = (e, t, n) => {
  if (t._n)
    return t;
  const l = K((...a) => ns(t(...a)), n);
  return l._c = !1, l;
}, sd = (e, t, n) => {
  const l = e._ctx;
  for (const a in e) {
    if (ts(a)) continue;
    const i = e[a];
    if (je(i))
      t[a] = jf(a, i, l);
    else if (i != null) {
      const o = ns(i);
      t[a] = () => o;
    }
  }
}, rd = (e, t) => {
  const n = ns(t);
  e.slots.default = () => n;
}, ud = (e, t, n) => {
  for (const l in t)
    (n || !ts(l)) && (e[l] = t[l]);
}, zf = (e, t, n) => {
  const l = e.slots = ld();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (ud(l, t, n), n && du(l, "_", a, !0)) : sd(t, l);
  } else t && rd(e, t);
}, Hf = (e, t, n) => {
  const { vnode: l, slots: a } = e;
  let i = !0, o = nt;
  if (l.shapeFlag & 32) {
    const s = t._;
    s ? n && s === 1 ? i = !1 : ud(a, t, n) : (i = !t.$stable, sd(t, a)), o = t;
  } else t && (rd(e, t), o = { default: 1 });
  if (i)
    for (const s in a)
      !ts(s) && o[s] == null && delete a[s];
}, Mt = av;
function Wf(e) {
  return Kf(e);
}
function Kf(e, t) {
  const n = mi();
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
    setScopeId: m = vn,
    insertStaticContent: h
  } = e, k = (q, j, _, de = null, ae = null, oe = null, ke = void 0, ye = null, ge = !!j.dynamicChildren) => {
    if (q === j)
      return;
    q && !Fl(q, j) && (de = ce(q), Z(q, ae, oe, !0), q = null), j.patchFlag === -2 && (ge = !1, j.dynamicChildren = null);
    const { type: se, ref: Te, shapeFlag: be } = j;
    switch (se) {
      case Ei:
        b(q, j, _, de);
        break;
      case hn:
        w(q, j, _, de);
        break;
      case Va:
        q == null && S(j, _, de, ke);
        break;
      case G:
        ue(
          q,
          j,
          _,
          de,
          ae,
          oe,
          ke,
          ye,
          ge
        );
        break;
      default:
        be & 1 ? D(
          q,
          j,
          _,
          de,
          ae,
          oe,
          ke,
          ye,
          ge
        ) : be & 6 ? pe(
          q,
          j,
          _,
          de,
          ae,
          oe,
          ke,
          ye,
          ge
        ) : (be & 64 || be & 128) && se.process(
          q,
          j,
          _,
          de,
          ae,
          oe,
          ke,
          ye,
          ge,
          le
        );
    }
    Te != null && ae ? Xl(Te, q && q.ref, oe, j || q, !j) : Te == null && q && q.ref != null && Xl(q.ref, null, oe, q, !0);
  }, b = (q, j, _, de) => {
    if (q == null)
      l(
        j.el = s(j.children),
        _,
        de
      );
    else {
      const ae = j.el = q.el;
      j.children !== q.children && d(ae, j.children);
    }
  }, w = (q, j, _, de) => {
    q == null ? l(
      j.el = u(j.children || ""),
      _,
      de
    ) : j.el = q.el;
  }, S = (q, j, _, de) => {
    [q.el, q.anchor] = h(
      q.children,
      j,
      _,
      de,
      q.el,
      q.anchor
    );
  }, x = ({ el: q, anchor: j }, _, de) => {
    let ae;
    for (; q && q !== j; )
      ae = v(q), l(q, _, de), q = ae;
    l(j, _, de);
  }, C = ({ el: q, anchor: j }) => {
    let _;
    for (; q && q !== j; )
      _ = v(q), a(q), q = _;
    a(j);
  }, D = (q, j, _, de, ae, oe, ke, ye, ge) => {
    j.type === "svg" ? ke = "svg" : j.type === "math" && (ke = "mathml"), q == null ? R(
      j,
      _,
      de,
      ae,
      oe,
      ke,
      ye,
      ge
    ) : U(
      q,
      j,
      ae,
      oe,
      ke,
      ye,
      ge
    );
  }, R = (q, j, _, de, ae, oe, ke, ye) => {
    let ge, se;
    const { props: Te, shapeFlag: be, transition: Ve, dirs: Oe } = q;
    if (ge = q.el = o(
      q.type,
      oe,
      Te && Te.is,
      Te
    ), be & 8 ? r(ge, q.children) : be & 16 && M(
      q.children,
      ge,
      null,
      de,
      ae,
      zi(q, oe),
      ke,
      ye
    ), Oe && Wn(q, null, de, "created"), L(ge, q, q.scopeId, ke, de), Te) {
      for (const me in Te)
        me !== "value" && !Kl(me) && i(ge, me, null, Te[me], oe, de);
      "value" in Te && i(ge, "value", null, Te.value, oe), (se = Te.onVnodeBeforeMount) && dn(se, de, q);
    }
    Oe && Wn(q, null, de, "beforeMount");
    const te = Gf(ae, Ve);
    te && Ve.beforeEnter(ge), l(ge, j, _), ((se = Te && Te.onVnodeMounted) || te || Oe) && Mt(() => {
      se && dn(se, de, q), te && Ve.enter(ge), Oe && Wn(q, null, de, "mounted");
    }, ae);
  }, L = (q, j, _, de, ae) => {
    if (_ && m(q, _), de)
      for (let oe = 0; oe < de.length; oe++)
        m(q, de[oe]);
    if (ae) {
      let oe = ae.subTree;
      if (j === oe || hd(oe.type) && (oe.ssContent === j || oe.ssFallback === j)) {
        const ke = ae.vnode;
        L(
          q,
          ke,
          ke.scopeId,
          ke.slotScopeIds,
          ae.parent
        );
      }
    }
  }, M = (q, j, _, de, ae, oe, ke, ye, ge = 0) => {
    for (let se = ge; se < q.length; se++) {
      const Te = q[se] = ye ? Vn(q[se]) : fn(q[se]);
      k(
        null,
        Te,
        j,
        _,
        de,
        ae,
        oe,
        ke,
        ye
      );
    }
  }, U = (q, j, _, de, ae, oe, ke) => {
    const ye = j.el = q.el;
    let { patchFlag: ge, dynamicChildren: se, dirs: Te } = j;
    ge |= q.patchFlag & 16;
    const be = q.props || nt, Ve = j.props || nt;
    let Oe;
    if (_ && Kn(_, !1), (Oe = Ve.onVnodeBeforeUpdate) && dn(Oe, _, j, q), Te && Wn(j, q, _, "beforeUpdate"), _ && Kn(_, !0), (be.innerHTML && Ve.innerHTML == null || be.textContent && Ve.textContent == null) && r(ye, ""), se ? H(
      q.dynamicChildren,
      se,
      ye,
      _,
      de,
      zi(j, ae),
      oe
    ) : ke || A(
      q,
      j,
      ye,
      null,
      _,
      de,
      zi(j, ae),
      oe,
      !1
    ), ge > 0) {
      if (ge & 16)
        ie(ye, be, Ve, _, ae);
      else if (ge & 2 && be.class !== Ve.class && i(ye, "class", null, Ve.class, ae), ge & 4 && i(ye, "style", be.style, Ve.style, ae), ge & 8) {
        const te = j.dynamicProps;
        for (let me = 0; me < te.length; me++) {
          const re = te[me], Ae = be[re], Ie = Ve[re];
          (Ie !== Ae || re === "value") && i(ye, re, Ae, Ie, ae, _);
        }
      }
      ge & 1 && q.children !== j.children && r(ye, j.children);
    } else !ke && se == null && ie(ye, be, Ve, _, ae);
    ((Oe = Ve.onVnodeUpdated) || Te) && Mt(() => {
      Oe && dn(Oe, _, j, q), Te && Wn(j, q, _, "updated");
    }, de);
  }, H = (q, j, _, de, ae, oe, ke) => {
    for (let ye = 0; ye < j.length; ye++) {
      const ge = q[ye], se = j[ye], Te = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ge.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ge.type === G || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Fl(ge, se) || // - In the case of a component, it could contain anything.
        ge.shapeFlag & 198) ? c(ge.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          _
        )
      );
      k(
        ge,
        se,
        Te,
        null,
        de,
        ae,
        oe,
        ke,
        !0
      );
    }
  }, ie = (q, j, _, de, ae) => {
    if (j !== _) {
      if (j !== nt)
        for (const oe in j)
          !Kl(oe) && !(oe in _) && i(
            q,
            oe,
            j[oe],
            null,
            ae,
            de
          );
      for (const oe in _) {
        if (Kl(oe)) continue;
        const ke = _[oe], ye = j[oe];
        ke !== ye && oe !== "value" && i(q, oe, ye, ke, ae, de);
      }
      "value" in _ && i(q, "value", j.value, _.value, ae);
    }
  }, ue = (q, j, _, de, ae, oe, ke, ye, ge) => {
    const se = j.el = q ? q.el : s(""), Te = j.anchor = q ? q.anchor : s("");
    let { patchFlag: be, dynamicChildren: Ve, slotScopeIds: Oe } = j;
    Oe && (ye = ye ? ye.concat(Oe) : Oe), q == null ? (l(se, _, de), l(Te, _, de), M(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      j.children || [],
      _,
      Te,
      ae,
      oe,
      ke,
      ye,
      ge
    )) : be > 0 && be & 64 && Ve && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    q.dynamicChildren ? (H(
      q.dynamicChildren,
      Ve,
      _,
      ae,
      oe,
      ke,
      ye
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (j.key != null || ae && j === ae.subTree) && ls(
      q,
      j,
      !0
      /* shallow */
    )) : A(
      q,
      j,
      _,
      Te,
      ae,
      oe,
      ke,
      ye,
      ge
    );
  }, pe = (q, j, _, de, ae, oe, ke, ye, ge) => {
    j.slotScopeIds = ye, q == null ? j.shapeFlag & 512 ? ae.ctx.activate(
      j,
      _,
      de,
      ke,
      ge
    ) : J(
      j,
      _,
      de,
      ae,
      oe,
      ke,
      ge
    ) : W(q, j, ge);
  }, J = (q, j, _, de, ae, oe, ke) => {
    const ye = q.component = uv(
      q,
      de,
      ae
    );
    if (Wu(q) && (ye.ctx.renderer = le), dv(ye, !1, ke), ye.asyncDep) {
      if (ae && ae.registerDep(ye, ee, ke), !q.el) {
        const ge = ye.subTree = F(hn);
        w(null, ge, j, _), q.placeholder = ge.el;
      }
    } else
      ee(
        ye,
        q,
        j,
        _,
        ae,
        oe,
        ke
      );
  }, W = (q, j, _) => {
    const de = j.component = q.component;
    if (nv(q, j, _))
      if (de.asyncDep && !de.asyncResolved) {
        B(de, j, _);
        return;
      } else
        de.next = j, de.update();
    else
      j.el = q.el, de.vnode = j;
  }, ee = (q, j, _, de, ae, oe, ke) => {
    const ye = () => {
      if (q.isMounted) {
        let { next: be, bu: Ve, u: Oe, parent: te, vnode: me } = q;
        {
          const _e = dd(q);
          if (_e) {
            be && (be.el = me.el, B(q, be, ke)), _e.asyncDep.then(() => {
              q.isUnmounted || ye();
            });
            return;
          }
        }
        let re = be, Ae;
        Kn(q, !1), be ? (be.el = me.el, B(q, be, ke)) : be = me, Ve && Pa(Ve), (Ae = be.props && be.props.onVnodeBeforeUpdate) && dn(Ae, te, be, me), Kn(q, !0);
        const Ie = Xs(q), Be = q.subTree;
        q.subTree = Ie, k(
          Be,
          Ie,
          // parent may have changed if it's in a teleport
          c(Be.el),
          // anchor may have changed if it's in a fragment
          ce(Be),
          q,
          ae,
          oe
        ), be.el = Ie.el, re === null && lv(q, Ie.el), Oe && Mt(Oe, ae), (Ae = be.props && be.props.onVnodeUpdated) && Mt(
          () => dn(Ae, te, be, me),
          ae
        );
      } else {
        let be;
        const { el: Ve, props: Oe } = j, { bm: te, m: me, parent: re, root: Ae, type: Ie } = q, Be = kl(j);
        Kn(q, !1), te && Pa(te), !Be && (be = Oe && Oe.onVnodeBeforeMount) && dn(be, re, j), Kn(q, !0);
        {
          Ae.ce && // @ts-expect-error _def is private
          Ae.ce._def.shadowRoot !== !1 && Ae.ce._injectChildStyle(Ie);
          const _e = q.subTree = Xs(q);
          k(
            null,
            _e,
            _,
            de,
            q,
            ae,
            oe
          ), j.el = _e.el;
        }
        if (me && Mt(me, ae), !Be && (be = Oe && Oe.onVnodeMounted)) {
          const _e = j;
          Mt(
            () => dn(be, re, _e),
            ae
          );
        }
        (j.shapeFlag & 256 || re && kl(re.vnode) && re.vnode.shapeFlag & 256) && q.a && Mt(q.a, ae), q.isMounted = !0, j = _ = de = null;
      }
    };
    q.scope.on();
    const ge = q.effect = new hu(ye);
    q.scope.off();
    const se = q.update = ge.run.bind(ge), Te = q.job = ge.runIfDirty.bind(ge);
    Te.i = q, Te.id = q.uid, ge.scheduler = () => Yo(Te), Kn(q, !0), se();
  }, B = (q, j, _) => {
    j.component = q;
    const de = q.vnode.props;
    q.vnode = j, q.next = null, Ff(q, j.props, de, _), Hf(q, j.children, _), $n(), Fs(q), En();
  }, A = (q, j, _, de, ae, oe, ke, ye, ge = !1) => {
    const se = q && q.children, Te = q ? q.shapeFlag : 0, be = j.children, { patchFlag: Ve, shapeFlag: Oe } = j;
    if (Ve > 0) {
      if (Ve & 128) {
        $(
          se,
          be,
          _,
          de,
          ae,
          oe,
          ke,
          ye,
          ge
        );
        return;
      } else if (Ve & 256) {
        V(
          se,
          be,
          _,
          de,
          ae,
          oe,
          ke,
          ye,
          ge
        );
        return;
      }
    }
    Oe & 8 ? (Te & 16 && ze(se, ae, oe), be !== se && r(_, be)) : Te & 16 ? Oe & 16 ? $(
      se,
      be,
      _,
      de,
      ae,
      oe,
      ke,
      ye,
      ge
    ) : ze(se, ae, oe, !0) : (Te & 8 && r(_, ""), Oe & 16 && M(
      be,
      _,
      de,
      ae,
      oe,
      ke,
      ye,
      ge
    ));
  }, V = (q, j, _, de, ae, oe, ke, ye, ge) => {
    q = q || gl, j = j || gl;
    const se = q.length, Te = j.length, be = Math.min(se, Te);
    let Ve;
    for (Ve = 0; Ve < be; Ve++) {
      const Oe = j[Ve] = ge ? Vn(j[Ve]) : fn(j[Ve]);
      k(
        q[Ve],
        Oe,
        _,
        null,
        ae,
        oe,
        ke,
        ye,
        ge
      );
    }
    se > Te ? ze(
      q,
      ae,
      oe,
      !0,
      !1,
      be
    ) : M(
      j,
      _,
      de,
      ae,
      oe,
      ke,
      ye,
      ge,
      be
    );
  }, $ = (q, j, _, de, ae, oe, ke, ye, ge) => {
    let se = 0;
    const Te = j.length;
    let be = q.length - 1, Ve = Te - 1;
    for (; se <= be && se <= Ve; ) {
      const Oe = q[se], te = j[se] = ge ? Vn(j[se]) : fn(j[se]);
      if (Fl(Oe, te))
        k(
          Oe,
          te,
          _,
          null,
          ae,
          oe,
          ke,
          ye,
          ge
        );
      else
        break;
      se++;
    }
    for (; se <= be && se <= Ve; ) {
      const Oe = q[be], te = j[Ve] = ge ? Vn(j[Ve]) : fn(j[Ve]);
      if (Fl(Oe, te))
        k(
          Oe,
          te,
          _,
          null,
          ae,
          oe,
          ke,
          ye,
          ge
        );
      else
        break;
      be--, Ve--;
    }
    if (se > be) {
      if (se <= Ve) {
        const Oe = Ve + 1, te = Oe < Te ? j[Oe].el : de;
        for (; se <= Ve; )
          k(
            null,
            j[se] = ge ? Vn(j[se]) : fn(j[se]),
            _,
            te,
            ae,
            oe,
            ke,
            ye,
            ge
          ), se++;
      }
    } else if (se > Ve)
      for (; se <= be; )
        Z(q[se], ae, oe, !0), se++;
    else {
      const Oe = se, te = se, me = /* @__PURE__ */ new Map();
      for (se = te; se <= Ve; se++) {
        const Le = j[se] = ge ? Vn(j[se]) : fn(j[se]);
        Le.key != null && me.set(Le.key, se);
      }
      let re, Ae = 0;
      const Ie = Ve - te + 1;
      let Be = !1, _e = 0;
      const st = new Array(Ie);
      for (se = 0; se < Ie; se++) st[se] = 0;
      for (se = Oe; se <= be; se++) {
        const Le = q[se];
        if (Ae >= Ie) {
          Z(Le, ae, oe, !0);
          continue;
        }
        let ne;
        if (Le.key != null)
          ne = me.get(Le.key);
        else
          for (re = te; re <= Ve; re++)
            if (st[re - te] === 0 && Fl(Le, j[re])) {
              ne = re;
              break;
            }
        ne === void 0 ? Z(Le, ae, oe, !0) : (st[ne - te] = se + 1, ne >= _e ? _e = ne : Be = !0, k(
          Le,
          j[ne],
          _,
          null,
          ae,
          oe,
          ke,
          ye,
          ge
        ), Ae++);
      }
      const kt = Be ? Jf(st) : gl;
      for (re = kt.length - 1, se = Ie - 1; se >= 0; se--) {
        const Le = te + se, ne = j[Le], P = j[Le + 1], I = Le + 1 < Te ? (
          // #13559, fallback to el placeholder for unresolved async component
          P.el || P.placeholder
        ) : de;
        st[se] === 0 ? k(
          null,
          ne,
          _,
          I,
          ae,
          oe,
          ke,
          ye,
          ge
        ) : Be && (re < 0 || se !== kt[re] ? O(ne, _, I, 2) : re--);
      }
    }
  }, O = (q, j, _, de, ae = null) => {
    const { el: oe, type: ke, transition: ye, children: ge, shapeFlag: se } = q;
    if (se & 6) {
      O(q.component.subTree, j, _, de);
      return;
    }
    if (se & 128) {
      q.suspense.move(j, _, de);
      return;
    }
    if (se & 64) {
      ke.move(q, j, _, le);
      return;
    }
    if (ke === G) {
      l(oe, j, _);
      for (let be = 0; be < ge.length; be++)
        O(ge[be], j, _, de);
      l(q.anchor, j, _);
      return;
    }
    if (ke === Va) {
      x(q, j, _);
      return;
    }
    if (de !== 2 && se & 1 && ye)
      if (de === 0)
        ye.beforeEnter(oe), l(oe, j, _), Mt(() => ye.enter(oe), ae);
      else {
        const { leave: be, delayLeave: Ve, afterLeave: Oe } = ye, te = () => {
          q.ctx.isUnmounted ? a(oe) : l(oe, j, _);
        }, me = () => {
          oe._isLeaving && oe[Cf](
            !0
            /* cancelled */
          ), be(oe, () => {
            te(), Oe && Oe();
          });
        };
        Ve ? Ve(oe, te, me) : me();
      }
    else
      l(oe, j, _);
  }, Z = (q, j, _, de = !1, ae = !1) => {
    const {
      type: oe,
      props: ke,
      ref: ye,
      children: ge,
      dynamicChildren: se,
      shapeFlag: Te,
      patchFlag: be,
      dirs: Ve,
      cacheIndex: Oe
    } = q;
    if (be === -2 && (ae = !1), ye != null && ($n(), Xl(ye, null, _, q, !0), En()), Oe != null && (j.renderCache[Oe] = void 0), Te & 256) {
      j.ctx.deactivate(q);
      return;
    }
    const te = Te & 1 && Ve, me = !kl(q);
    let re;
    if (me && (re = ke && ke.onVnodeBeforeUnmount) && dn(re, j, q), Te & 6)
      Ce(q.component, _, de);
    else {
      if (Te & 128) {
        q.suspense.unmount(_, de);
        return;
      }
      te && Wn(q, null, j, "beforeUnmount"), Te & 64 ? q.type.remove(
        q,
        j,
        _,
        le,
        de
      ) : se && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !se.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (oe !== G || be > 0 && be & 64) ? ze(
        se,
        j,
        _,
        !1,
        !0
      ) : (oe === G && be & 384 || !ae && Te & 16) && ze(ge, j, _), de && Ne(q);
    }
    (me && (re = ke && ke.onVnodeUnmounted) || te) && Mt(() => {
      re && dn(re, j, q), te && Wn(q, null, j, "unmounted");
    }, _);
  }, Ne = (q) => {
    const { type: j, el: _, anchor: de, transition: ae } = q;
    if (j === G) {
      Re(_, de);
      return;
    }
    if (j === Va) {
      C(q);
      return;
    }
    const oe = () => {
      a(_), ae && !ae.persisted && ae.afterLeave && ae.afterLeave();
    };
    if (q.shapeFlag & 1 && ae && !ae.persisted) {
      const { leave: ke, delayLeave: ye } = ae, ge = () => ke(_, oe);
      ye ? ye(q.el, oe, ge) : ge();
    } else
      oe();
  }, Re = (q, j) => {
    let _;
    for (; q !== j; )
      _ = v(q), a(q), q = _;
    a(j);
  }, Ce = (q, j, _) => {
    const { bum: de, scope: ae, job: oe, subTree: ke, um: ye, m: ge, a: se } = q;
    Ys(ge), Ys(se), de && Pa(de), ae.stop(), oe && (oe.flags |= 8, Z(ke, q, j, _)), ye && Mt(ye, j), Mt(() => {
      q.isUnmounted = !0;
    }, j);
  }, ze = (q, j, _, de = !1, ae = !1, oe = 0) => {
    for (let ke = oe; ke < q.length; ke++)
      Z(q[ke], j, _, de, ae);
  }, ce = (q) => {
    if (q.shapeFlag & 6)
      return ce(q.component.subTree);
    if (q.shapeFlag & 128)
      return q.suspense.next();
    const j = v(q.anchor || q.el), _ = j && j[Bu];
    return _ ? v(_) : j;
  };
  let He = !1;
  const he = (q, j, _) => {
    q == null ? j._vnode && Z(j._vnode, null, null, !0) : k(
      j._vnode || null,
      q,
      j,
      null,
      null,
      null,
      _
    ), j._vnode = q, He || (He = !0, Fs(), Du(), He = !1);
  }, le = {
    p: k,
    um: Z,
    m: O,
    r: Ne,
    mt: J,
    mc: M,
    pc: A,
    pbc: H,
    n: ce,
    o: e
  };
  return {
    render: he,
    hydrate: void 0,
    createApp: Df(he)
  };
}
function zi({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Kn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Gf(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ls(e, t, n = !1) {
  const l = e.children, a = t.children;
  if (Me(l) && Me(a))
    for (let i = 0; i < l.length; i++) {
      const o = l[i];
      let s = a[i];
      s.shapeFlag & 1 && !s.dynamicChildren && ((s.patchFlag <= 0 || s.patchFlag === 32) && (s = a[i] = Vn(a[i]), s.el = o.el), !n && s.patchFlag !== -2 && ls(o, s)), s.type === Ei && // avoid cached text nodes retaining detached dom nodes
      s.patchFlag !== -1 && (s.el = o.el), s.type === hn && !s.el && (s.el = o.el);
    }
}
function Jf(e) {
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
function dd(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : dd(t);
}
function Ys(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const _f = Symbol.for("v-scx"), Yf = () => Zn(_f);
function In(e, t) {
  return ha(e, null, t);
}
function cd(e, t) {
  return ha(
    e,
    null,
    { flush: "post" }
  );
}
function fd(e, t) {
  return ha(
    e,
    null,
    { flush: "sync" }
  );
}
function $e(e, t, n) {
  return ha(e, t, n);
}
function ha(e, t, n = nt) {
  const { immediate: l, deep: a, flush: i, once: o } = n, s = It({}, n), u = t && l || !t && i !== "post";
  let d;
  if (sa) {
    if (i === "sync") {
      const m = Yf();
      d = m.__watcherHandles || (m.__watcherHandles = []);
    } else if (!u) {
      const m = () => {
      };
      return m.stop = vn, m.resume = vn, m.pause = vn, m;
    }
  }
  const r = Vt;
  s.call = (m, h, k) => pn(m, r, h, k);
  let c = !1;
  i === "post" ? s.scheduler = (m) => {
    Mt(m, r && r.suspense);
  } : i !== "sync" && (c = !0, s.scheduler = (m, h) => {
    h ? m() : Yo(m);
  }), s.augmentJob = (m) => {
    t && (m.flags |= 4), c && (m.flags |= 2, r && (m.id = r.uid, m.i = r));
  };
  const v = hf(e, t, s);
  return sa && (d ? d.push(v) : u && v()), v;
}
function Xf(e, t, n) {
  const l = this.proxy, a = pt(e) ? e.includes(".") ? vd(l, e) : () => l[e] : e.bind(l, l);
  let i;
  je(t) ? i = t : (i = t.handler, n = t);
  const o = ga(this), s = ha(a, i.bind(l), n);
  return o(), s;
}
function vd(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let a = 0; a < n.length && l; a++)
      l = l[n[a]];
    return l;
  };
}
function wt(e, t, n = nt) {
  const l = xt(), a = Ft(t), i = An(t), o = md(e, a), s = qu((u, d) => {
    let r, c = nt, v;
    return fd(() => {
      const m = e[a];
      Nt(r, m) && (r = m, d());
    }), {
      get() {
        return u(), n.get ? n.get(r) : r;
      },
      set(m) {
        const h = n.set ? n.set(m) : m;
        if (!Nt(h, r) && !(c !== nt && Nt(m, c)))
          return;
        const k = l.vnode.props;
        k && // check if parent has passed v-model
        (t in k || a in k || i in k) && (`onUpdate:${t}` in k || `onUpdate:${a}` in k || `onUpdate:${i}` in k) || (r = m, d()), l.emit(`update:${t}`, h), Nt(m, h) && Nt(m, c) && !Nt(h, v) && d(), c = m, v = h;
      }
    };
  });
  return s[Symbol.iterator] = () => {
    let u = 0;
    return {
      next() {
        return u < 2 ? { value: u++ ? o || nt : s, done: !1 } : { done: !0 };
      }
    };
  }, s;
}
const md = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ft(t)}Modifiers`] || e[`${An(t)}Modifiers`];
function Zf(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || nt;
  let a = n;
  const i = t.startsWith("update:"), o = i && md(l, t.slice(7));
  o && (o.trim && (a = n.map((r) => pt(r) ? r.trim() : r)), o.number && (a = n.map(Fa)));
  let s, u = l[s = Gl(t)] || // also try camelCase event handler (#2249)
  l[s = Gl(Ft(t))];
  !u && i && (u = l[s = Gl(An(t))]), u && pn(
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
    e.emitted[s] = !0, pn(
      d,
      e,
      6,
      a
    );
  }
}
const Qf = /* @__PURE__ */ new WeakMap();
function pd(e, t, n = !1) {
  const l = n ? Qf : t.emitsCache, a = l.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let o = {}, s = !1;
  if (!je(e)) {
    const u = (d) => {
      const r = pd(d, t, !0);
      r && (s = !0, It(o, r));
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !i && !s ? (ut(e) && l.set(e, null), null) : (Me(i) ? i.forEach((u) => o[u] = null) : It(o, i), ut(e) && l.set(e, o), o);
}
function $i(e, t) {
  return !e || !ci(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), at(e, t[0].toLowerCase() + t.slice(1)) || at(e, An(t)) || at(e, t));
}
function Xs(e) {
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
    ctx: h,
    inheritAttrs: k
  } = e, b = Wa(e);
  let w, S;
  try {
    if (n.shapeFlag & 4) {
      const C = a || l, D = C;
      w = fn(
        d.call(
          D,
          C,
          r,
          c,
          m,
          v,
          h
        )
      ), S = s;
    } else {
      const C = t;
      w = fn(
        C.length > 1 ? C(
          c,
          { attrs: s, slots: o, emit: u }
        ) : C(
          c,
          null
        )
      ), S = t.props ? s : ev(s);
    }
  } catch (C) {
    Ql.length = 0, bi(C, e, 1), w = F(hn);
  }
  let x = w;
  if (S && k !== !1) {
    const C = Object.keys(S), { shapeFlag: D } = x;
    C.length && D & 7 && (i && C.some(jo) && (S = tv(
      S,
      i
    )), x = nl(x, S, !1, !0));
  }
  return n.dirs && (x = nl(x, null, !1, !0), x.dirs = x.dirs ? x.dirs.concat(n.dirs) : n.dirs), n.transition && Xo(x, n.transition), w = x, Wa(b), w;
}
const ev = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ci(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, tv = (e, t) => {
  const n = {};
  for (const l in e)
    (!jo(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function nv(e, t, n) {
  const { props: l, children: a, component: i } = e, { props: o, children: s, patchFlag: u } = t, d = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return l ? Zs(l, o, d) : !!o;
    if (u & 8) {
      const r = t.dynamicProps;
      for (let c = 0; c < r.length; c++) {
        const v = r[c];
        if (o[v] !== l[v] && !$i(d, v))
          return !0;
      }
    }
  } else
    return (a || s) && (!s || !s.$stable) ? !0 : l === o ? !1 : l ? o ? Zs(l, o, d) : !0 : !!o;
  return !1;
}
function Zs(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < l.length; a++) {
    const i = l[a];
    if (t[i] !== e[i] && !$i(n, i))
      return !0;
  }
  return !1;
}
function lv({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const hd = (e) => e.__isSuspense;
function av(e, t) {
  t && t.pendingBranch ? Me(e) ? t.effects.push(...e) : t.effects.push(e) : bf(e);
}
const G = Symbol.for("v-fgt"), Ei = Symbol.for("v-txt"), hn = Symbol.for("v-cmt"), Va = Symbol.for("v-stc"), Ql = [];
let Dt = null;
function f(e = !1) {
  Ql.push(Dt = e ? null : []);
}
function iv() {
  Ql.pop(), Dt = Ql[Ql.length - 1] || null;
}
let xl = 1;
function Ja(e, t = !1) {
  xl += e, e < 0 && Dt && t && (Dt.hasOnce = !0);
}
function gd(e) {
  return e.dynamicChildren = xl > 0 ? Dt || gl : null, iv(), xl > 0 && Dt && Dt.push(e), e;
}
function y(e, t, n, l, a, i) {
  return gd(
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
function Q(e, t, n, l, a) {
  return gd(
    F(
      e,
      t,
      n,
      l,
      a,
      !0
    )
  );
}
function oa(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Fl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const yd = ({ key: e }) => e ?? null, Ra = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? pt(e) || bt(e) || je(e) ? { i: Et, r: e, k: t, f: !!n } : e : null);
function g(e, t = null, n = null, l = 0, a = null, i = e === G ? 0 : 1, o = !1, s = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && yd(t),
    ref: t && Ra(t),
    scopeId: Fu,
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
    ctx: Et
  };
  return s ? (as(u, n), i & 128 && e.normalize(u)) : n && (u.shapeFlag |= pt(n) ? 8 : 16), xl > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Dt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && Dt.push(u), u;
}
const F = ov;
function ov(e, t = null, n = null, l = 0, a = null, i = !1) {
  if ((!e || e === Yu) && (e = hn), oa(e)) {
    const s = nl(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && as(s, n), xl > 0 && !i && Dt && (s.shapeFlag & 6 ? Dt[Dt.indexOf(e)] = s : Dt.push(s)), s.patchFlag = -2, s;
  }
  if (mv(e) && (e = e.__vccOpts), t) {
    t = ql(t);
    let { class: s, style: u } = t;
    s && !pt(s) && (t.class = rt(s)), ut(u) && (_o(u) && !Me(u) && (u = It({}, u)), t.style = ln(u));
  }
  const o = pt(e) ? 1 : hd(e) ? 128 : kf(e) ? 64 : ut(e) ? 4 : je(e) ? 2 : 0;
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
function ql(e) {
  return e ? _o(e) || ad(e) ? It({}, e) : e : null;
}
function nl(e, t, n = !1, l = !1) {
  const { props: a, ref: i, patchFlag: o, children: s, transition: u } = e, d = t ? Qe(a || {}, t) : a, r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && yd(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? Me(i) ? i.concat(Ra(t)) : [i, Ra(t)] : Ra(t)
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
    patchFlag: t && e.type !== G ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && nl(e.ssContent),
    ssFallback: e.ssFallback && nl(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return u && l && Xo(
    r,
    u.clone(r)
  ), r;
}
function Y(e = " ", t = 0) {
  return F(Ei, null, e, t);
}
function bd(e, t) {
  const n = F(Va, null, e);
  return n.staticCount = t, n;
}
function N(e = "", t = !1) {
  return t ? (f(), Q(hn, null, e)) : F(hn, null, e);
}
function fn(e) {
  return e == null || typeof e == "boolean" ? F(hn) : Me(e) ? F(
    G,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : oa(e) ? Vn(e) : F(Ei, null, String(e));
}
function Vn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : nl(e);
}
function as(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (Me(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), as(e, a()), a._c && (a._d = !0));
      return;
    } else {
      n = 32;
      const a = t._;
      !a && !ad(t) ? t._ctx = Et : a === 3 && Et && (Et.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else je(t) ? (t = { default: t, _ctx: Et }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [Y(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Qe(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const a in l)
      if (a === "class")
        t.class !== l.class && (t.class = rt([t.class, l.class]));
      else if (a === "style")
        t.style = ln([t.style, l.style]);
      else if (ci(a)) {
        const i = t[a], o = l[a];
        o && i !== o && !(Me(i) && i.includes(o)) && (t[a] = i ? [].concat(i, o) : o);
      } else a !== "" && (t[a] = l[a]);
  }
  return t;
}
function dn(e, t, n, l = null) {
  pn(e, t, 7, [
    n,
    l
  ]);
}
const sv = td();
let rv = 0;
function uv(e, t, n) {
  const l = e.type, a = (t ? t.appContext : e.appContext) || sv, i = {
    uid: rv++,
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
    scope: new mu(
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
    propsOptions: od(l, a),
    emitsOptions: pd(l, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: nt,
    // inheritAttrs
    inheritAttrs: l.inheritAttrs,
    // state
    ctx: nt,
    data: nt,
    props: nt,
    attrs: nt,
    slots: nt,
    refs: nt,
    setupState: nt,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Zf.bind(null, i), e.ce && e.ce(i), i;
}
let Vt = null;
const xt = () => Vt || Et;
let _a, yo;
{
  const e = mi(), t = (n, l) => {
    let a;
    return (a = e[n]) || (a = e[n] = []), a.push(l), (i) => {
      a.length > 1 ? a.forEach((o) => o(i)) : a[0](i);
    };
  };
  _a = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Vt = n
  ), yo = t(
    "__VUE_SSR_SETTERS__",
    (n) => sa = n
  );
}
const ga = (e) => {
  const t = Vt;
  return _a(e), e.scope.on(), () => {
    e.scope.off(), _a(t);
  };
}, Qs = () => {
  Vt && Vt.scope.off(), _a(null);
};
function kd(e) {
  return e.vnode.shapeFlag & 4;
}
let sa = !1;
function dv(e, t = !1, n = !1) {
  t && yo(t);
  const { props: l, children: a } = e.vnode, i = kd(e);
  Uf(e, l, i, t), zf(e, a, n || t);
  const o = i ? cv(e, t) : void 0;
  return t && yo(!1), o;
}
function cv(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Af);
  const { setup: l } = n;
  if (l) {
    $n();
    const a = e.setupContext = l.length > 1 ? Cd(e) : null, i = ga(e), o = pa(
      l,
      e,
      0,
      [
        e.props,
        a
      ]
    ), s = su(o);
    if (En(), i(), (s || e.sp) && !kl(e) && Hu(e), s) {
      if (o.then(Qs, Qs), t)
        return o.then((u) => {
          er(e, u);
        }).catch((u) => {
          bi(u, e, 0);
        });
      e.asyncDep = o;
    } else
      er(e, o);
  } else
    wd(e);
}
function er(e, t, n) {
  je(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ut(t) && (e.setupState = Ru(t)), wd(e);
}
function wd(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || vn);
  {
    const a = ga(e);
    $n();
    try {
      Vf(e);
    } finally {
      En(), a();
    }
  }
}
const fv = {
  get(e, t) {
    return Tt(e, "get", ""), e[t];
  }
};
function Cd(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, fv),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ii(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Ru(fo(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Zl)
        return Zl[n](e);
    },
    has(t, n) {
      return n in t || n in Zl;
    }
  })) : e.proxy;
}
function vv(e, t = !0) {
  return je(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function mv(e) {
  return je(e) && "__vccOpts" in e;
}
const z = (e, t) => mf(e, t, sa);
function we(e, t, n) {
  try {
    Ja(-1);
    const l = arguments.length;
    return l === 2 ? ut(t) && !Me(t) ? oa(t) ? F(e, null, [t]) : F(e, t) : F(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && oa(n) && (n = [n]), F(e, t, n));
  } finally {
    Ja(1);
  }
}
function is(e, t, n, l) {
  const a = n[l];
  if (a && pv(a, e))
    return a;
  const i = t();
  return i.memo = e.slice(), i.cacheIndex = l, n[l] = i;
}
function pv(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let l = 0; l < n.length; l++)
    if (Nt(n[l], t[l]))
      return !1;
  return xl > 0 && Dt && Dt.push(e), !0;
}
const hv = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let bo;
const tr = typeof window < "u" && window.trustedTypes;
if (tr)
  try {
    bo = /* @__PURE__ */ tr.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Sd = bo ? (e) => bo.createHTML(e) : (e) => e, gv = "http://www.w3.org/2000/svg", yv = "http://www.w3.org/1998/Math/MathML", kn = typeof document < "u" ? document : null, nr = kn && /* @__PURE__ */ kn.createElement("template"), bv = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const a = t === "svg" ? kn.createElementNS(gv, e) : t === "mathml" ? kn.createElementNS(yv, e) : n ? kn.createElement(e, { is: n }) : kn.createElement(e);
    return e === "select" && l && l.multiple != null && a.setAttribute("multiple", l.multiple), a;
  },
  createText: (e) => kn.createTextNode(e),
  createComment: (e) => kn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => kn.querySelector(e),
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
      nr.innerHTML = Sd(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const s = nr.content;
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
}, kv = Symbol("_vtc");
function wv(e, t, n) {
  const l = e[kv];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Ya = Symbol("_vod"), xd = Symbol("_vsh"), xn = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Ya] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Bl(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), Bl(e, !0), l.enter(e)) : l.leave(e, () => {
      Bl(e, !1);
    }) : Bl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Bl(e, t);
  }
};
function Bl(e, t) {
  e.style.display = t ? e[Ya] : "none", e[xd] = !t;
}
const Cv = Symbol(""), Sv = /(?:^|;)\s*display\s*:/;
function xv(e, t, n) {
  const l = e.style, a = pt(n);
  let i = !1;
  if (n && !a) {
    if (t)
      if (pt(t))
        for (const o of t.split(";")) {
          const s = o.slice(0, o.indexOf(":")).trim();
          n[s] == null && qa(l, s, "");
        }
      else
        for (const o in t)
          n[o] == null && qa(l, o, "");
    for (const o in n)
      o === "display" && (i = !0), qa(l, o, n[o]);
  } else if (a) {
    if (t !== n) {
      const o = l[Cv];
      o && (n += ";" + o), l.cssText = n, i = Sv.test(n);
    }
  } else t && e.removeAttribute("style");
  Ya in e && (e[Ya] = i ? l.display : "", e[xd] && (l.display = "none"));
}
const lr = /\s*!important$/;
function qa(e, t, n) {
  if (Me(n))
    n.forEach((l) => qa(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = $v(e, t);
    lr.test(n) ? e.setProperty(
      An(l),
      n.replace(lr, ""),
      "important"
    ) : e[l] = n;
  }
}
const ar = ["Webkit", "Moz", "ms"], Hi = {};
function $v(e, t) {
  const n = Hi[t];
  if (n)
    return n;
  let l = Ft(t);
  if (l !== "filter" && l in e)
    return Hi[t] = l;
  l = vi(l);
  for (let a = 0; a < ar.length; a++) {
    const i = ar[a] + l;
    if (i in e)
      return Hi[t] = i;
  }
  return t;
}
const ir = "http://www.w3.org/1999/xlink";
function or(e, t, n, l, a, i = Lc(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ir, t.slice(6, t.length)) : e.setAttributeNS(ir, t, n) : n == null || i && !cu(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : on(n) ? String(n) : n
  );
}
function sr(e, t, n, l, a) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Sd(n) : n);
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
    s === "boolean" ? n = cu(n) : n == null && s === "string" ? (n = "", o = !0) : s === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(a || t);
}
function Sn(e, t, n, l) {
  e.addEventListener(t, n, l);
}
function Ev(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const rr = Symbol("_vei");
function Iv(e, t, n, l, a = null) {
  const i = e[rr] || (e[rr] = {}), o = i[t];
  if (l && o)
    o.value = l;
  else {
    const [s, u] = Ov(t);
    if (l) {
      const d = i[t] = Tv(
        l,
        a
      );
      Sn(e, s, d, u);
    } else o && (Ev(e, s, o, u), i[t] = void 0);
  }
}
const ur = /(?:Once|Passive|Capture)$/;
function Ov(e) {
  let t;
  if (ur.test(e)) {
    t = {};
    let l;
    for (; l = e.match(ur); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : An(e.slice(2)), t];
}
let Wi = 0;
const Av = /* @__PURE__ */ Promise.resolve(), Pv = () => Wi || (Av.then(() => Wi = 0), Wi = Date.now());
function Tv(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    pn(
      Vv(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = Pv(), n;
}
function Vv(e, t) {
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
const dr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Rv = (e, t, n, l, a, i) => {
  const o = a === "svg";
  t === "class" ? wv(e, l, o) : t === "style" ? xv(e, n, l) : ci(t) ? jo(t) || Iv(e, t, n, l, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : qv(e, t, l, o)) ? (sr(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && or(e, t, l, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !pt(l)) ? sr(e, Ft(t), l, i, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), or(e, t, l, o));
};
function qv(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && dr(t) && je(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return dr(t) && pt(n) ? !1 : t in e;
}
const Bn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Me(t) ? (n) => Pa(t, n) : t;
};
function Mv(e) {
  e.target.composing = !0;
}
function cr(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Xt = Symbol("_assign"), Xe = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, a) {
    e[Xt] = Bn(a);
    const i = l || a.props && a.props.type === "number";
    Sn(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let s = e.value;
      n && (s = s.trim()), i && (s = Fa(s)), e[Xt](s);
    }), n && Sn(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Sn(e, "compositionstart", Mv), Sn(e, "compositionend", cr), Sn(e, "change", cr));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: a, number: i } }, o) {
    if (e[Xt] = Bn(o), e.composing) return;
    const s = (i || e.type === "number") && !/^0\d/.test(e.value) ? Fa(e.value) : e.value, u = t ?? "";
    s !== u && (document.activeElement === e && e.type !== "range" && (l && t === n || a && e.value.trim() === u) || (e.value = u));
  }
}, Xa = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Xt] = Bn(n), Sn(e, "change", () => {
      const l = e._modelValue, a = $l(e), i = e.checked, o = e[Xt];
      if (Me(l)) {
        const s = Wo(l, a), u = s !== -1;
        if (i && !u)
          o(l.concat(a));
        else if (!i && u) {
          const d = [...l];
          d.splice(s, 1), o(d);
        }
      } else if (Tl(l)) {
        const s = new Set(l);
        i ? s.add(a) : s.delete(a), o(s);
      } else
        o(Ed(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: fr,
  beforeUpdate(e, t, n) {
    e[Xt] = Bn(n), fr(e, t, n);
  }
};
function fr(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let a;
  if (Me(t))
    a = Wo(t, l.props.value) > -1;
  else if (Tl(t))
    a = t.has(l.props.value);
  else {
    if (t === n) return;
    a = el(t, Ed(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const $d = {
  created(e, { value: t }, n) {
    e.checked = el(t, n.props.value), e[Xt] = Bn(n), Sn(e, "change", () => {
      e[Xt]($l(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[Xt] = Bn(l), t !== n && (e.checked = el(t, l.props.value));
  }
}, vt = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const a = Tl(t);
    Sn(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (o) => o.selected).map(
        (o) => n ? Fa($l(o)) : $l(o)
      );
      e[Xt](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, ct(() => {
        e._assigning = !1;
      });
    }), e[Xt] = Bn(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    vr(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Xt] = Bn(n);
  },
  updated(e, { value: t }) {
    e._assigning || vr(e, t);
  }
};
function vr(e, t) {
  const n = e.multiple, l = Me(t);
  if (!(n && !l && !Tl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const o = e.options[a], s = $l(o);
      if (n)
        if (l) {
          const u = typeof s;
          u === "string" || u === "number" ? o.selected = t.some((d) => String(d) === String(s)) : o.selected = Wo(t, s) > -1;
        } else
          o.selected = t.has(s);
      else if (el($l(o), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function $l(e) {
  return "_value" in e ? e._value : e.value;
}
function Ed(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const os = {
  created(e, t, n) {
    xa(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    xa(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    xa(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    xa(e, t, n, l, "updated");
  }
};
function Nv(e, t) {
  switch (e) {
    case "SELECT":
      return vt;
    case "TEXTAREA":
      return Xe;
    default:
      switch (t) {
        case "checkbox":
          return Xa;
        case "radio":
          return $d;
        default:
          return Xe;
      }
  }
}
function xa(e, t, n, l, a) {
  const o = Nv(
    e.tagName,
    n.props && n.props.type
  )[a];
  o && o(e, t, n, l);
}
const Lv = ["ctrl", "shift", "alt", "meta"], Dv = {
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
  exact: (e, t) => Lv.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ue = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((a, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const s = Dv[t[o]];
      if (s && s(a, t)) return;
    }
    return e(a, ...i);
  }));
}, Uv = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, St = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), l = t.join(".");
  return n[l] || (n[l] = ((a) => {
    if (!("key" in a))
      return;
    const i = An(a.key);
    if (t.some(
      (o) => o === i || Uv[o] === i
    ))
      return e(a);
  }));
}, Fv = /* @__PURE__ */ It({ patchProp: Rv }, bv);
let mr;
function Bv() {
  return mr || (mr = Wf(Fv));
}
const Qn = ((...e) => {
  const t = Bv().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const a = zv(l);
    if (!a) return;
    const i = t._component;
    !je(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const o = n(a, !1, jv(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), o;
  }, t;
});
function jv(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function zv(e) {
  return pt(e) ? document.querySelector(e) : e;
}
function ko(e) {
  return typeof e == "string" ? `'${e}'` : new Wv().serialize(e);
}
const Hv = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", $a = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[Hv.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Ki(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let l = 0;
  for (let a = 0; a < n; a++) {
    const i = e.charCodeAt(a), o = t.charCodeAt(a);
    if (i === o) continue;
    const s = i < 128 && $a[i] ? $a[i] : i + 128, u = o < 128 && $a[o] ? $a[o] : o + 128;
    if (s !== u) return s < u ? -1 : 1;
    l === 0 && (l = i > o ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : l;
}
const Wv = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Ms(this, t, /* @__PURE__ */ new Map());
    }
    compare(l, a) {
      const i = typeof l, o = typeof a;
      return i === "string" && o === "string" ? Ki(l, a) : i === "number" && o === "number" ? l - a : Ki(this.serialize(l, !0), this.serialize(a, !0));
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
      const s = Object.keys(l).sort(Ki);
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
      let a = Dl(this, t).get(l);
      return a === void 0 && (Dl(this, t).set(l, `#${Dl(this, t).size}`), a = this.serializeObject(l), Dl(this, t).set(l, a)), a;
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
function Mn(e, t) {
  return e === t || ko(e) === ko(t);
}
function Kv(e, t, n) {
  const l = e.findIndex((s) => Mn(s, t)), a = e.findIndex((s) => Mn(s, n));
  if (l === -1 || a === -1) return [];
  const [i, o] = [l, a].sort((s, u) => s - u);
  return e.slice(i, o + 1);
}
const Gv = "2.13.1";
function Jv(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function _v(e, t) {
  return [(a) => {
    const i = Zn(t, a);
    if (i || i === null) return i;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (a) => (xi(t, a), a)];
}
function Yv(e, t, n) {
  const l = Symbol.for(`reka-ui@${e}:${Jv(t, n)}`);
  return _v(t, l);
}
function Kt(e, t) {
  return Yv(Gv, e, t);
}
function ss(e) {
  return typeof e == "string" && !e.includes("-");
}
function Id(e, t, n) {
  return !n && t !== "template" && ss(t) ? e || void 0 : e;
}
const Xv = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function Od(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && ss(e) && e !== "template" && !Xv.includes(e) ? "true" : void 0;
}
function Ct() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function rs(e, t, n) {
  const l = n.originalEvent.target, a = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && l.addEventListener(e, t, { once: !0 }), l.dispatchEvent(a);
}
function ea(e) {
  return e == null;
}
function Rn(e, t) {
  return ea(e) ? !1 : Array.isArray(e) ? e.some((n) => Mn(n, t)) : Mn(e, t);
}
function us(e, t) {
  return Vl() ? (va(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Ma() {
  const e = /* @__PURE__ */ new Set(), t = (i) => {
    e.delete(i);
  };
  return {
    on: (i) => {
      e.add(i);
      const o = () => t(i);
      return us(o), { off: o };
    },
    off: t,
    trigger: (...i) => Promise.all(Array.from(e).map((o) => o(...i))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Zv(e) {
  let t = !1, n;
  const l = pu(!0);
  return ((...a) => (t || (n = l.run(() => e(...a)), t = !0), n));
}
const Wt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Qv = (e) => typeof e < "u", em = Object.prototype.toString, tm = (e) => em.call(e) === "[object Object]", pr = /* @__PURE__ */ nm();
function nm() {
  var e, t, n;
  return Wt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Gi(e) {
  return Array.isArray(e) ? e : [e];
}
function lm(e) {
  return xt();
}
// @__NO_SIDE_EFFECTS__
function am(e) {
  if (!Wt) return e;
  let t = 0, n, l;
  const a = () => {
    t -= 1, l && t <= 0 && (l.stop(), n = void 0, l = void 0);
  };
  return ((...i) => (t += 1, l || (l = pu(!0), n = l.run(() => e(...i))), us(a), n));
}
function Ad(e, t = 1e4) {
  return qu((n, l) => {
    let a = yt(e), i;
    const o = () => setTimeout(() => {
      a = yt(e), l();
    }, yt(t));
    return us(() => {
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
function im(e, t) {
  lm() && sn(e, t);
}
function om(e, t, n) {
  return $e(e, t, {
    ...n,
    immediate: !0
  });
}
const ds = Wt ? window : void 0;
function ya(e) {
  var t;
  const n = yt(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function ra(...e) {
  const t = (l, a, i, o) => (l.addEventListener(a, i, o), () => l.removeEventListener(a, i, o)), n = z(() => {
    const l = Gi(yt(e[0])).filter((a) => a != null);
    return l.every((a) => typeof a != "string") ? l : void 0;
  });
  return om(() => {
    var l, a;
    return [
      (l = (a = n.value) === null || a === void 0 ? void 0 : a.map((i) => ya(i))) !== null && l !== void 0 ? l : [ds].filter((i) => i != null),
      Gi(yt(n.value ? e[1] : e[0])),
      Gi(E(n.value ? e[2] : e[1])),
      yt(n.value ? e[3] : e[2])
    ];
  }, ([l, a, i, o], s, u) => {
    if (!(l != null && l.length) || !(a != null && a.length) || !(i != null && i.length)) return;
    const d = tm(o) ? { ...o } : o, r = l.flatMap((c) => a.flatMap((v) => i.map((m) => t(c, v, m, d))));
    u(() => {
      r.forEach((c) => c());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function sm() {
  const e = Rt(!1), t = xt();
  return t && tt(() => {
    e.value = !0;
  }, t), e;
}
function rm(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function um(...e) {
  let t, n, l = {};
  e.length === 3 ? (t = e[0], n = e[1], l = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], l = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: a = ds, eventName: i = "keydown", passive: o = !1, dedupe: s = !1 } = l, u = rm(t);
  return ra(a, i, (r) => {
    r.repeat && yt(s) || u(r) && n(r);
  }, o);
}
function dm(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function El(e, t, n, l = {}) {
  var a, i;
  const { clone: o = !1, passive: s = !1, eventName: u, deep: d = !1, defaultValue: r, shouldEmit: c } = l, v = xt(), m = n || (v == null ? void 0 : v.emit) || (v == null || (a = v.$emit) === null || a === void 0 ? void 0 : a.bind(v)) || (v == null || (i = v.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(v == null ? void 0 : v.proxy));
  let h = u;
  t || (t = "modelValue"), h = h || `update:${t.toString()}`;
  const k = (S) => o ? typeof o == "function" ? o(S) : dm(S) : S, b = () => Qv(e[t]) ? k(e[t]) : r, w = (S) => {
    c ? c(S) && m(h, S) : m(h, S);
  };
  if (s) {
    const S = T(b());
    let x = !1;
    return $e(() => e[t], (C) => {
      x || (x = !0, S.value = k(C), ct(() => x = !1));
    }), $e(S, (C) => {
      !x && (C !== e[t] || d) && w(C);
    }, { deep: d }), S;
  } else return z({
    get() {
      return b();
    },
    set(S) {
      w(S);
    }
  });
}
function cs(e) {
  return e ? e.flatMap((t) => t.type === G ? cs(t.children) : [t]) : [];
}
const cm = /* @__PURE__ */ Object.freeze({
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
}), fm = /\{(\w+)\}/g;
function vm(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(fm, (l, a) => a in n ? String(n[a]) : l);
}
const mm = (e, ...t) => vm(e, cm[e], t[0]), [Ml, pI] = /* @__PURE__ */ Kt("ConfigProvider"), Za = /* @__PURE__ */ new WeakMap();
function Pd(e, t) {
  let n = Za.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, Za.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function Td(e, t) {
  const n = Za.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (Za.delete(e), e.body.style.pointerEvents = n.original);
}
const hr = Symbol("useBodyScrollLock"), pm = /* @__PURE__ */ am(() => {
  const e = T(/* @__PURE__ */ new Map()), t = T();
  let n, l, a = 0;
  const i = z(() => {
    for (const r of e.value.values()) if (r) return !0;
    return !1;
  }), o = Ml({ scrollBody: T(!0) });
  let s = null;
  const u = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), Td(document, hr), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", l !== void 0) {
      const { style: r } = document.documentElement;
      r.removeProperty("overflow");
      for (const { property: c, value: v, priority: m } of l) r.setProperty(c, v, m);
      l = void 0;
    }
    pr && (s == null || s()), t.value = void 0;
  }, d = (r) => {
    if (document.body.style.overflow = "hidden", r && l === void 0) {
      const { style: c } = document.documentElement;
      l = gm(c), c.overflow = "hidden";
    }
  };
  return $e(i, (r, c) => {
    var k;
    if (!Wt) return;
    if (a++, !r) {
      c && u();
      return;
    }
    const v = a;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const m = window.innerWidth - document.documentElement.clientWidth, h = gr(document.documentElement) || gr(document.body);
    if (m > 0) {
      const { style: b } = document.body;
      n ?? (n = {
        paddingRight: b.paddingRight,
        marginRight: b.marginRight
      });
      const w = (k = o.scrollBody) == null ? void 0 : k.value;
      if (w) {
        const S = typeof w == "object" ? w : {}, { padding: x = S.margin !== !0, margin: C = !1 } = S, D = getComputedStyle(document.body), R = (U, H) => U === !0 ? `${(Number.parseFloat(H) || 0) + m}px` : typeof U == "number" ? `${U}px` : String(U), L = x === !1 ? void 0 : R(x, D.paddingRight), M = C === !1 ? void 0 : R(C, D.marginRight);
        L !== void 0 && (b.paddingRight = L), M !== void 0 && (b.marginRight = M);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${m}px`), d(h);
    }
    if (pr) {
      let b;
      const w = ra(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (x) => {
        const C = x.touches[0];
        b = x.type === "touchstart" && x.touches.length === 1 ? {
          identifier: C.identifier,
          x: C.clientX,
          y: C.clientY
        } : void 0;
      }, { passive: !0 }), S = ra(document, "touchmove", (x) => {
        const C = x.touches[0];
        b && x.touches.length === 1 && C.identifier === b.identifier && Math.hypot(C.clientX - b.x, C.clientY - b.y) <= 0.01 || (b = void 0, bm(x));
      }, { passive: !1 });
      s = () => {
        w(), S();
      };
    }
    ct(() => {
      !i.value || v !== a || (Pd(document, hr), d(h));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function hm(e) {
  const t = Math.random().toString(36).substring(2, 7), n = pm();
  n.value.set(t, e ?? !1);
  const l = z({
    get: () => n.value.get(t) ?? !1,
    set: (a) => n.value.set(t, a)
  });
  return im(() => {
    n.value.delete(t);
  }), l;
}
function gm(e) {
  const t = (l) => ({
    property: l,
    value: e.getPropertyValue(l),
    priority: e.getPropertyPriority(l)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: l }) => l);
  return n.length ? n : [t("overflow")].filter(({ value: l }) => l);
}
const ym = /\bsize\b/;
function gr(e) {
  const { contain: t, containerType: n, contentVisibility: l } = getComputedStyle(e);
  return !!t && t !== "none" || ym.test(n ?? "") || !!l && l !== "visible";
}
function Vd(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : Vd(n);
  }
}
function bm(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && Vd(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const km = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, wm = /android/i;
function Cm() {
  return typeof navigator < "u" && wm.test(navigator.userAgent);
}
function Rd(e) {
  const t = T(!1), n = T(!0), l = T(!1), a = z(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, l.value = !1;
  }
  function o(u) {
    u.data && (km.test(u.data) ? (n.value = !0, l.value = !0) : Cm() && !l.value && (n.value = !1));
  }
  function s(u) {
    ct(() => {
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
function fs(e) {
  const t = Ml({ dir: T("ltr") });
  return z(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function Sm(e) {
  const t = xt(), n = t == null ? void 0 : t.type.emits, l = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((a) => {
    l[Gl(Ft(a))] = (...i) => e(a, ...i);
  }), l;
}
const yr = /^[\x20-\x7E]*$/, wo = new RegExp("\\p{M}", "gu"), xm = /[\p{P}\s]/u, $m = new RegExp("\\p{Decimal_Number}{2}", "u");
function br(e, t) {
  if (t != null && t.ignorePunctuation && xm.test(e) || t != null && t.numeric && $m.test(e)) return !0;
  if (yr.test(e)) return !1;
  const n = e.normalize("NFD").replace(wo, "");
  return n.length !== e.length || !yr.test(n);
}
function Em(e) {
  const t = z(() => E(e)), n = z(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), l = z(() => {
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
    for (let S = c; S <= v; S++) if (u(i.slice(S, S + d), o) === 0) return !0;
    const m = t.value;
    if (!br(i, m) && !br(o, m)) return !1;
    const h = [0];
    for (const S of i) h.push(h.at(-1) + S.length);
    const k = l.value, b = s === "startsWith" ? 1 : h.length - 1, w = s !== "startsWith" && i.search(wo) < 0 && o.search(wo) < 0;
    for (let S = 0; S < b; S++) {
      const x = h[S], C = i.slice(x, h[S + 1]);
      if (w && S + 1 < b && u(C, "") === 0) {
        if (s === "includes" && u(C, o) === 0) return !0;
        continue;
      }
      const D = k(i.slice(x), o);
      if (D === 0) return !0;
      if (s === "endsWith" || S + 2 === h.length) continue;
      const R = k(C, o);
      if (R === 0) return !0;
      if (R > 0 || D < 0) continue;
      let L = S + 2, M = h.length - 2;
      for (; L <= M; ) {
        const U = Math.floor((L + M) / 2), H = k(i.slice(x, h[U]), o);
        if (H === 0) return !0;
        H < 0 ? L = U + 1 : M = U - 1;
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
let Ji = 0;
function Im(e = !0) {
  In((t) => {
    if (!Wt || !yt(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? Qa()), document.body.insertAdjacentElement("beforeend", n[1] ?? Qa()), Ji++, t(() => {
      Ji === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((l) => l.remove()), Ji--;
    });
  });
}
function Qa(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function qd(e) {
  return z(() => {
    var t;
    return yt(e) ? !!((t = ya(e)) != null && t.closest("form")) : !0;
  });
}
function Md(e, t) {
  if (!t.default) return null;
  const n = cs(t.default()), l = n.findIndex((u) => u.type !== hn);
  if (l === -1) return n;
  const a = n[l], i = a.props ? Qe(e, a.props) : e;
  i !== e && delete i.ref;
  const o = nl({
    ...a,
    props: {}
  }, i);
  o.props.disabled === !1 && ss(o.type) && (o.props.disabled = void 0);
  const s = Od(o.type, o.props);
  return s && (o.props["aria-disabled"] = s), n.length === 1 ? o : (n[l] = o, n);
}
const kr = /* @__PURE__ */ Ge({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = xt();
    return () => Md(e, t);
  }
}), Om = [
  "area",
  "img",
  "input"
];
function Co(e) {
  return !!e && typeof e == "object" && (!!e.template || Co(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Co));
}
function Am(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Co(t);
}
const Pm = /^[a-z][\w.-]*$/i, Tm = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, Vm = /[_.]/;
function Rm(e) {
  return !Pm.test(e) || Tm.test(e) ? !1 : e.includes("-") || !Vm.test(e);
}
function qm(e) {
  return typeof e == "string" ? !Rm(e) : Am(e);
}
const ht = /* @__PURE__ */ Ge({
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
    const { attrs: t, slots: n } = xt(), l = Ye(e);
    return () => {
      const a = l.as;
      if (l.asChild || a === "template") return Md(t, n);
      if (typeof a == "string" && Om.includes(a)) return we(a, t);
      const o = qm(a) ? "div" : a, s = Od(o, t);
      return we(o, s ? {
        ...t,
        "aria-disabled": s
      } : t, { default: n.default });
    };
  }
});
function Nd(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const l = e.$el.nextElementSibling;
    return n.anchor && l && l.compareDocumentPosition(n.anchor) & 4 ? l : void 0;
  }
  return ya(e);
}
function jn() {
  const e = T(), t = z(() => Nd(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Bt() {
  const e = xt(), t = T(), n = z(() => o());
  function l() {
    var h;
    i((h = t.value) == null ? void 0 : h.$), n.value !== o() && sf(t);
  }
  tl(l);
  let a;
  function i(h) {
    var k;
    for (; h; h = (k = h.subTree) == null ? void 0 : k.component)
      h.type === ht && !h.props.asChild && h.props.as !== "template" || (a ?? (a = /* @__PURE__ */ new WeakSet()), a.has(h) || (a.add(h), tl(l, h)));
  }
  function o() {
    return Nd(t.value);
  }
  if (!Wt) return {
    forwardRef: (h) => {
      t.value = h;
    },
    currentRef: t,
    currentElement: n
  };
  const s = Object.assign({}, e.exposed), u = {};
  for (const h in e.props) Object.defineProperty(u, h, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[h]
  });
  if (Object.keys(s).length > 0) for (const h in s) Object.defineProperty(u, h, {
    enumerable: !0,
    configurable: !0,
    get: () => s[h]
  });
  Object.defineProperty(u, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const h = t.value;
      return h ? h instanceof Element ? h : h.$el : e.vnode.el;
    }
  }), e.exposed = u;
  let d, r, c = [];
  function v(h) {
    let k = 0;
    for (const b in h) if (c[k++] !== b) return !1;
    return k === c.length;
  }
  function m(h) {
    if (h && h === d && h.$.exposed === r && h.$.vnode.el && v(r)) {
      t.value = h;
      return;
    }
    const k = !h || "$el" in h && !(h.$ ? h.$.vnode.el : h.$el);
    if (t.value = k ? null : h, d = void 0, r = void 0, c = [], k) {
      e.exposed = u, n.value;
      return;
    }
    if (i(h.$), !(h instanceof Element) && !Object.hasOwn(h, "$el")) {
      const b = h.$.exposed;
      let w = u;
      for (const S in b) {
        c.push(S), w === u && (w = Object.defineProperties({}, Object.getOwnPropertyDescriptors(u)));
        const x = Object.getOwnPropertyDescriptor(u, S);
        Object.defineProperty(w, S, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var R, L;
            const C = t.value, D = C instanceof Element || (R = C == null ? void 0 : C.$) == null ? void 0 : R.exposed;
            return D && S in D ? D[S] : (L = x == null ? void 0 : x.get) == null ? void 0 : L.call(x);
          }
        });
      }
      e.exposed = w, d = h, r = b;
    }
  }
  return {
    forwardRef: m,
    currentRef: t,
    currentElement: n
  };
}
function Ld(e) {
  const t = xt(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((o, s) => {
    const u = (t == null ? void 0 : t.type.props[s]).default;
    return u !== void 0 && (o[s] = u), o;
  }, {}), l = [];
  let a;
  if (t) {
    const o = a = Rt(0);
    Ci(() => {
      let s = 0;
      for (const u in t.vnode.props) if (l[s++] !== u) {
        o.value++;
        return;
      }
      s !== l.length && o.value++;
    });
  }
  const i = ff(e);
  return z(() => {
    a == null || a.value;
    const o = {}, s = (t == null ? void 0 : t.vnode.props) ?? {};
    return l.length = 0, Object.keys(s).forEach((u) => {
      l.push(u), o[Ft(u)] = s[u];
    }), Object.keys({
      ...n,
      ...o
    }).reduce((u, d) => (i.value[d] !== void 0 && (u[d] = i.value[d]), u), {});
  });
}
function Mm(e, t) {
  const n = Ld(e), l = t ? Sm(t) : {};
  return z(() => ({
    ...n.value,
    ...l
  }));
}
function Nm() {
  var t, n;
  const e = (n = (t = xt()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const _i = Symbol.for("reka-ui:agent"), Cl = globalThis[_i] || (globalThis[_i] = {});
function Oi(e, t, n, l, a) {
  var i;
  (i = Cl.root) == null || i.call(Cl, e, t, n, l, a);
}
function Dd(e, t, n, l) {
  var a;
  (a = Cl.item) == null || a.call(Cl, e, t, n, l);
}
function sl(e, t = "reka") {
  const n = Ml({ useId: void 0 }), l = n.useId ? n.useId() : ol();
  return t ? `${t}-${l}` : l;
}
function Lm() {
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
const So = /* @__PURE__ */ new WeakMap();
function Dm(e, t, n) {
  let l = So.get(e);
  l || So.set(e, l = {});
  let a = l[t];
  if (a) return a;
  if (a = l[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: Rt()
  }, n) {
    const i = Object.getOwnPropertyDescriptor(e, t);
    let o = i == null ? void 0 : i.value;
    const s = i != null && i.get ? () => i.get.call(e) : () => o, { types: u, id: d } = a;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const r = xt(), c = s();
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
function wr(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function Ud(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function Cr(e) {
  return e.provides;
}
function Um(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const l = Cr(n);
    if (!(n.parent && l === Cr(n.parent)) && Object.getOwnPropertySymbols(l).some((a) => l[a] === t))
      return n;
  }
}
function Wl(e, t) {
  if (e) {
    if (e.component)
      t(e.component), Wl(e.component.subTree, t);
    else if (e.suspense)
      Wl(e.suspense.activeBranch, t), Wl(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) Wl(n, t);
  }
}
function Fm(e, t) {
  var l;
  const n = Um(e, t);
  !n || !n.update || ((l = n.proxy) == null || l.$forceUpdate(), Wl(n.subTree, (a) => {
    var i;
    a !== e && !a.isUnmounted && a.update && ((i = a.proxy) == null || i.$forceUpdate());
  }));
}
function Fd(e) {
  var l, a;
  const t = (l = e.subTree) == null ? void 0 : l.el, n = t == null ? void 0 : t.id;
  return n && n !== ((a = e.subTree.props) == null ? void 0 : a.id) ? n : void 0;
}
function Sr(e, t, n, l, a, i) {
  var c;
  const o = !((c = So.get(t)) != null && c[n]), s = Dm(t, n, l);
  s.types.add(e.type);
  const u = () => {
    const v = a && Fd(e) || Ud(e);
    v ? s.claims.set(e, v) : s.claims.delete(e), wr(s);
  };
  u(), o && l && Fm(e, t);
  let d, r;
  if (a) {
    const v = () => {
      var h;
      u();
      const m = (h = e.subTree) == null ? void 0 : h.el;
      m === r || typeof MutationObserver > "u" || (r = m ?? void 0, d ?? (d = new MutationObserver(u)), d.disconnect(), m instanceof Element && d.observe(m, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    i ? tt(v, e) : v(), tl(v, e);
  } else Ci(u, e);
  sn(() => {
    d == null || d.disconnect(), s.claims.delete(e), wr(s);
  }, e);
}
function Bm(e, t, n = !0) {
  const l = xt();
  if (!l) return;
  const a = !!l.props.asChild;
  Ud(l) ? Sr(l, e, t, n, a, !0) : a && tt(() => {
    Fd(l) && Sr(l, e, t, n, !0, !1);
  });
}
function jm(e) {
  const t = T(), n = z(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), l = z(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let a;
  return tt(() => {
    const i = ya(e);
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
function zm(e, t) {
  const n = T(e);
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
function Hm() {
  var e;
  return ((e = Ml(null)) == null ? void 0 : e.translate) ?? mm;
}
const xr = /* @__PURE__ */ new WeakMap();
function Bd(e) {
  let t = xr.get(e);
  return t || (t = T(0), xr.set(e, t)), t;
}
function Wm(e, t) {
  for (const n of t) {
    const l = T(e[n]);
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
function Km(e, t, n) {
  const l = es();
  let a = l.id;
  typeof a == "string" && a ? e.triggerId = a : e.triggerId, Ci(() => {
    l.id !== a && (a = l.id, typeof a == "string" && a && (e.triggerId = a));
  });
  const i = () => {
    var s;
    const o = (s = t.value) == null ? void 0 : s.id;
    o && o !== e.triggerId && (e.triggerId = o);
  };
  tt(i), tl(i);
}
function Gm(e, t) {
  Km({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), Jm(e, t);
}
function Jm(e, t) {
  $e(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function _m(e, t) {
  const n = Bd(e), l = xt();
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
      var h;
      s() ? !o && t.value.parentNode !== d && r() : (i(!1), o ? u.disconnect() : (h = l.proxy) == null || h.$forceUpdate());
    })), u.disconnect(), o) {
      a && u.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    d = (m = t.value) == null ? void 0 : m.parentNode;
    const v = l.vnode.el;
    for (const h of d ? [d] : [v, v == null ? void 0 : v.parentNode]) h && u.observe(h, { childList: !0 });
  }, c = () => {
    i(s()), r();
  };
  Gu(() => {
    for (let v = l.parent; v && !o; v = v.parent) o = !!v.isDeactivated;
    i(!o);
  }), tt(c), $e(t, c, { flush: "post" }), Zo(() => {
    o = !1, c();
  }), Qo(() => {
    o = !0, c();
  }), sn(() => {
    u == null || u.disconnect(), i(!1);
  });
}
function jd(e, t = e) {
  const n = Bd(t);
  return z(() => n.value > 0 && e.contentId || void 0);
}
function Ym(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function Xm(e) {
  const t = Ad("", 1e3), n = (i, o, s) => (t.value = t.value + i, Qm(o, t.value, s, Ym));
  return {
    search: t,
    handleTypeaheadSearch: (i, o) => {
      const s = n(i, o, o.find((u) => u.ref === Ct()));
      return s && s.ref.focus(), s == null ? void 0 : s.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function Zm(e, t) {
  return e.map((n, l) => e[(t + l) % e.length]);
}
function Qm(e, t, n, l = String) {
  const i = t.length > 1 && Array.from(t).every((r) => r === t[0]) ? t[0] : t, o = n ? e.indexOf(n) : -1;
  let s = Zm(e, Math.max(o, 0));
  i.length === 1 && (s = s.filter((r) => r !== n));
  const d = s.find((r) => l(r).toLowerCase().startsWith(i.toLowerCase()));
  return d !== n ? d : void 0;
}
function ep(e, t) {
  var S;
  const n = T(), l = T("none"), a = T(e), i = e.value ? "mounted" : "unmounted";
  let o;
  const s = ((S = t.value) == null ? void 0 : S.ownerDocument.defaultView) ?? ds, { state: u, dispatch: d } = zm(i, {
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
    var C;
    if (Wt) {
      const D = new CustomEvent(x, {
        bubbles: !1,
        cancelable: !1
      });
      (C = t.value) == null || C.dispatchEvent(D);
    }
  };
  let c = !1;
  const v = () => {
    r("enter"), jl(t.value) === "none" && r("after-enter");
  };
  $e(e, async (x, C) => {
    var R;
    const D = C !== x;
    if (await ct(), D) {
      c = !1;
      const L = l.value, M = jl(t.value);
      x ? (d("MOUNT"), t.value ? v() : c = !0) : M === "none" || M === "undefined" || ((R = n.value) == null ? void 0 : R.display) === "none" ? (d("UNMOUNT"), r("leave"), r("after-leave")) : C && L !== M ? (d("ANIMATION_OUT"), r("leave")) : (d("UNMOUNT"), r("after-leave"));
    }
  }, { immediate: !0 });
  const m = (x) => {
    if (x.target !== t.value) return;
    const C = jl(t.value), D = C.includes(CSS.escape(x.animationName)), R = u.value === "mounted" ? "enter" : "leave";
    if (D && (r(`after-${R}`), d("ANIMATION_END"), !a.value)) {
      const L = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", o = s == null ? void 0 : s.setTimeout(() => {
        var M;
        ((M = t.value) == null ? void 0 : M.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = L);
      });
    }
    C === "none" && d("ANIMATION_END");
  }, h = (x) => {
    x.target === t.value && (l.value = jl(t.value));
  }, k = $e(t, (x, C, D) => {
    x ? (n.value = getComputedStyle(x), x.addEventListener("animationstart", h), x.addEventListener("animationcancel", m), x.addEventListener("animationend", m), D(() => {
      n.value = void 0, o !== void 0 && (s == null || s.clearTimeout(o)), x.removeEventListener("animationstart", h), x.removeEventListener("animationcancel", m), x.removeEventListener("animationend", m);
    }), c && (c = !1, v())) : d("ANIMATION_END");
  }, { immediate: !0 }), b = $e(u, (x) => {
    l.value = x === "mounted" ? jl(t.value) : "none";
  });
  return Ot(() => {
    k(), b(), o !== void 0 && (s == null || s.clearTimeout(o));
  }), { isPresent: z(() => ["mounted", "unmountSuspended"].includes(u.value)) };
}
function jl(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var vs = /* @__PURE__ */ Ge({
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
    const { present: l, forceMount: a } = ma(e), i = T(), { isPresent: o } = ep(l, i);
    n({ present: o });
    let s = t.default({ present: o.value });
    s = cs(s || []);
    const u = xt();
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
    return () => a.value || l.value || o.value ? we(t.default({ present: o.value })[0], { ref: (r) => {
      const c = ya(r);
      return c ? (typeof (c == null ? void 0 : c.hasAttribute) > "u" || (c != null && c.hasAttribute("data-reka-popper-content-wrapper") ? i.value = c.firstElementChild : i.value = c), c) : (i.value = void 0, c);
    } }) : null;
  }
});
function zd(e) {
  const t = Object.keys(e), n = Vl(), l = Rt(0);
  let a = !1;
  function i() {
    if (a = !0, !Wt || n && !n.active) return;
    const o = () => $e(t.map((s) => e[s]), () => {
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
const Yi = "focusScope.autoFocusOnMount", Xi = "focusScope.autoFocusOnUnmount", $r = {
  bubbles: !1,
  cancelable: !0
}, xo = /* @__PURE__ */ new WeakMap();
function Er(e) {
  var a;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = xo.get(e);
  for (let i = n == null ? void 0 : n.parent; i; i = i.parent) if (i.focusLeftAtUnmount !== void 0) return i.focusLeftAtUnmount;
  let l = t.activeElement;
  for (; (a = l == null ? void 0 : l.shadowRoot) != null && a.activeElement; ) l = l.shadowRoot.activeElement;
  if (!l || l === t.body || l === t.documentElement) return !1;
  for (let i = l; i; i = i.parentElement ?? i.getRootNode().host ?? null) {
    if (i === e) return !1;
    for (let o = xo.get(i); o; o = o.parent) if (o === n) return !1;
  }
  return !0;
}
function Zi(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function tp(e, { select: t = !1 } = {}) {
  const n = Ct();
  for (const l of e)
    if (tn(l, { select: t }), Ct() !== n) return !0;
}
function Ir(e, t = $o(e)) {
  const n = Io(t, e), l = Io([...t].reverse(), e);
  return [n, l];
}
function $o(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (l) => {
    if (l.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const a = l.tagName === "INPUT" && l.type === "hidden";
    return np(l) || l.hidden || a ? NodeFilter.FILTER_SKIP : l.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return lp(t, e).sort((l, a) => l.tabIndex === a.tabIndex ? 0 : l.tabIndex === 0 ? 1 : a.tabIndex === 0 ? -1 : l.tabIndex - a.tabIndex);
}
function np(e) {
  return !!e.disabled || e.matches(":disabled");
}
function Il(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Eo(e, t) {
  return Il(e) && Il(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function lp(e, t) {
  const n = e.filter((a) => Il(a) && a.checked && a.name !== "" && !ms(a, { upTo: t }));
  if (!n.length) return e;
  const l = Ct();
  return e.filter((a) => !Il(a) || a === l || n.includes(a) || !n.some((i) => Eo(i, a)));
}
function ap(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((a) => Eo(a, t)));
  const l = Il(t) ? [t] : [];
  return e.filter((a, i) => !Il(a) || a.name === "" ? i > n : ms(a, {}) || !a.checked && l.some((o) => Eo(o, a)) ? !1 : (l.push(a), i > n));
}
function Io(e, t) {
  for (const n of e) if (!ms(n, { upTo: t })) return n;
}
function ms(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function ip(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function tn(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = Ct();
    e.focus({ preventScroll: !0 }), e !== n && ip(e) && t && e.select();
  }
}
const en = /* @__PURE__ */ Rl({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), op = "dismissableLayer.pointerDownOutside", sp = "dismissableLayer.focusOutside";
function rp(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Hd(e, t) {
  if (!rp(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), l = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (l != null && l.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...en.layersRoot].some((o) => o.contains(t) && !o.contains(e)))
    return !1;
  const a = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (l === n || a.indexOf(l) < a.indexOf(n)));
}
function up(e, t, n = !0, l = () => !0) {
  const a = T(!1), i = T(() => {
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
  return In((v) => {
    var S;
    if (!Wt || !yt(n)) return;
    const m = ((S = t == null ? void 0 : t.value) == null ? void 0 : S.ownerDocument) ?? globalThis.document, h = () => r(), k = (x) => {
      s && r(), o.set(x, l());
    }, b = async (x) => {
      const C = x.target;
      if (!(!(t != null && t.value) || !C)) {
        if (!(o.get(x) ?? l())) {
          m.removeEventListener("click", i.value), a.value = !1;
          return;
        }
        if (Hd(t.value, C)) {
          m.removeEventListener("click", i.value), a.value = !1;
          return;
        }
        if (x.target && !a.value) {
          let L = function() {
            rs(op, e, R);
          };
          var D = L;
          const R = { originalEvent: x };
          if (x.pointerType === "touch") {
            m.removeEventListener("click", i.value), i.value = () => {
              L(), r();
            }, m.addEventListener("click", i.value, { once: !0 }), s = !0, d();
            let M;
            const U = () => {
              window.clearTimeout(M), M = window.setTimeout(r);
            };
            m.addEventListener("click", U, !0), d = () => {
              window.clearTimeout(M), m.removeEventListener("click", U, !0), d = () => {
              };
            };
          } else L();
        } else m.removeEventListener("click", i.value);
        a.value = !1;
      }
    }, w = window.setTimeout(() => {
      m.addEventListener("pointerdown", k, !0), m.addEventListener("pointerdown", b), m.addEventListener("pointercancel", h, !0);
    }, 0);
    v(() => {
      window.clearTimeout(w), m.removeEventListener("pointerdown", k, !0), m.removeEventListener("pointerdown", b), m.removeEventListener("pointercancel", h, !0), m.removeEventListener("click", i.value), s = !1, u = [], d();
    });
  }), {
    onPointerDownCapture: () => {
      yt(n) && (a.value = !0);
    },
    runAfterTouchPress: c
  };
}
function dp(e, t, n = !0) {
  const l = T(!1);
  return In((a) => {
    var s;
    if (!Wt || !yt(n)) return;
    const i = ((s = t == null ? void 0 : t.value) == null ? void 0 : s.ownerDocument) ?? globalThis.document, o = async (u) => {
      if (!(t != null && t.value)) return;
      await ct(), await ct();
      const d = u.target;
      !t.value || !d || Hd(t.value, d) || u.target && !l.value && rs(sp, e, { originalEvent: u });
    };
    i.addEventListener("focusin", o), a(() => i.removeEventListener("focusin", o));
  }), {
    onFocusCapture: () => {
      yt(n) && (l.value = !0);
    },
    onBlurCapture: () => {
      yt(n) && (l.value = !1);
    }
  };
}
var cp = /* @__PURE__ */ Ge({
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
    const n = e, l = t, a = z(() => n.present && !n.exiting), { forwardRef: i, currentElement: o } = Bt(), s = z(() => {
      var m;
      return ((m = o.value) == null ? void 0 : m.ownerDocument) ?? globalThis.document;
    }), u = z(() => [...en.layersRoot].filter((m) => m.ownerDocument === s.value)), d = z(() => [...en.layersWithOutsidePointerEventsDisabled].filter((m) => m.ownerDocument === s.value)), r = z(() => {
      let m = -1;
      return u.value.forEach((h, k) => {
        d.value.includes(h) && (m = k);
      }), !!o.value && u.value.indexOf(o.value) >= m;
    }), c = up(async (m) => {
      const h = [...en.branches].some((k) => k == null ? void 0 : k.contains(m.target));
      !a.value || h || (l("pointerDownOutside", m), l("interactOutside", m), await ct(), m.defaultPrevented || l("dismiss"));
    }, o, () => a.value, () => r.value), v = dp((m) => c.runAfterTouchPress(() => {
      const h = [...en.branches].some((k) => k == null ? void 0 : k.contains(m.target));
      !a.value || h || (l("focusOutside", m), l("interactOutside", m), m.defaultPrevented || l("dismiss"));
    }), o);
    return ra(o, "focus", v.onFocusCapture, { capture: !0 }), ra(o, "blur", v.onBlurCapture, { capture: !0 }), um("Escape", (m) => {
      !a.value || !o.value || u.value.at(-1) !== o.value || (l("escapeKeyDown", m), m.defaultPrevented || (m.preventDefault(), l("dismiss")));
    }, { target: () => {
      var m;
      return ((m = s.value) == null ? void 0 : m.defaultView) ?? globalThis.window;
    } }), $e([
      o,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([m, h, k], b, w) => {
      if (!(!m || !k) && h) {
        const S = m.ownerDocument;
        Pd(S, m), en.layersWithOutsidePointerEventsDisabled.add(m), w(() => {
          en.layersWithOutsidePointerEventsDisabled.delete(m), Td(S, m);
        });
      }
    }, { immediate: !0 }), $e([o, a], ([m, h], k, b) => {
      !m || !h || (en.layersRoot.add(m), b(() => {
        en.layersRoot.delete(m);
      }));
    }, { immediate: !0 }), In((m) => {
      m(() => {
        o.value && (en.layersRoot.delete(o.value), en.layersWithOutsidePointerEventsDisabled.delete(o.value));
      });
    }), (m, h) => (f(), Q(E(ht), {
      ref: E(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: ln({ pointerEvents: d.value.length ? r.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: E(c).onPointerDownCapture
    }, {
      default: K(() => [qe(m.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), fp = cp;
const vp = /* @__PURE__ */ Zv(() => T([]));
function mp() {
  const e = vp();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = Or(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = Or(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function Or(e, t) {
  const n = [...e], l = n.indexOf(t);
  return l !== -1 && n.splice(l, 1), n;
}
const Ar = Symbol("FocusScopeNode");
var pp = /* @__PURE__ */ Ge({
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
    const n = e, l = t, { currentRef: a, currentElement: i } = Bt(), o = T(null), s = mp(), u = { parent: Zn(Ar, void 0) };
    xi(Ar, u), $e(i, (h) => {
      h && xo.set(h, u);
    }, { immediate: !0 });
    let d;
    const r = /* @__PURE__ */ Rl({
      paused: !1,
      pause() {
        this.paused = !0, d == null || d();
      },
      resume() {
        this.paused = !1, d == null || d(), c();
      }
    });
    function c() {
      const h = i.value, k = o.value;
      if (!n.trapped || r.paused || !h || k === null) return;
      const b = Ct();
      if (b && Zi(h, b)) {
        o.value = b;
        return;
      }
      h.contains(k) || tn(h);
    }
    In((h) => {
      var ue, pe;
      if (!Wt) return;
      const k = i.value;
      if (!n.trapped) return;
      const b = (k == null ? void 0 : k.ownerDocument) ?? document, w = k ? k.getRootNode() : b;
      let S = [], x;
      function C() {
        S.forEach((J) => J.remove()), S = [];
      }
      function D() {
        const J = Ct();
        r.paused || !k || S.length || (J == null ? void 0 : J.tagName) !== "IFRAME" || !Zi(k, J) || (o.value ?? (o.value = J), S = [Qa("data-reka-focus-scope-guard"), Qa("data-reka-focus-scope-guard")], k.before(S[0]), k.after(S[1]));
      }
      d = () => r.paused ? C() : D();
      function R() {
        clearTimeout(x), x = setTimeout(D, 0);
      }
      function L(J) {
        const W = J.target, ee = S.indexOf(W);
        if (C(), !(r.paused || !k))
          if (ee !== -1 && n.loop) {
            const [B, A] = Ir(k);
            o.value = (ee === 0 ? A : B) ?? o.value, tn(o.value, { select: !0 });
          } else k.contains(W) ? o.value = W : tn(o.value, { select: !0 });
      }
      function M(J) {
        if (r.paused || !k) return;
        const W = J.relatedTarget;
        W !== null && (k.contains(W) || tn(o.value, { select: !0 }));
      }
      function U(J) {
        J.some((W) => W.removedNodes.length > 0) && c();
      }
      function H(J) {
        if (r.paused || !k) return;
        const W = J.composedPath()[0];
        Zi(k, W) || tn(o.value, { select: !0 });
      }
      w.addEventListener("focusin", L), w.addEventListener("focusout", M), w !== b && b.addEventListener("focusin", H), (ue = b.defaultView) == null || ue.addEventListener("blur", R), ((pe = Ct()) == null ? void 0 : pe.tagName) === "IFRAME" && R();
      const ie = new MutationObserver(U);
      k && ie.observe(k, {
        childList: !0,
        subtree: !0
      }), h(() => {
        var J;
        w.removeEventListener("focusin", L), w.removeEventListener("focusout", M), w !== b && b.removeEventListener("focusin", H), (J = b.defaultView) == null || J.removeEventListener("blur", R), clearTimeout(x), d = void 0, C(), ie.disconnect();
      });
    });
    function v(h, k) {
      const b = new CustomEvent(Yi, $r), w = (S) => l("mountAutoFocus", S);
      h.addEventListener(Yi, w), h.dispatchEvent(b), h.removeEventListener(Yi, w), b.defaultPrevented || (tp($o(h), { select: !0 }), Ct() === k && tn(h));
    }
    In(async (h) => {
      const k = i.value;
      let b = !1;
      if (h(() => {
        b = !0;
      }), await ct(), !k || b) return;
      n.present !== !1 && s.add(r);
      const w = Ct();
      !k.contains(w) && n.present !== !1 && v(k, w), h(() => {
        const x = new CustomEvent(Xi, $r), C = (D) => {
          l("unmountAutoFocus", D);
        };
        k.addEventListener(Xi, C), u.focusLeftAtUnmount = Er(k), k.dispatchEvent(x), k.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !x.defaultPrevented && !Er(k) && tn(w ?? document.body, { select: !0 }), k.removeEventListener(Xi, C), s.remove(r), k.removeAttribute("data-focus-scope-unmounting"), u.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), $e(() => n.present, async (h, k) => {
      if (!Wt) return;
      if (h === !1 && k === !0) {
        s.remove(r);
        return;
      }
      if (h !== !0 || k !== !1) return;
      s.add(r), await ct();
      const b = i.value;
      if (!b) return;
      const w = Ct();
      b.contains(w) || v(b, w);
    });
    function m(h) {
      if (!n.loop && !n.trapped || r.paused || h.defaultPrevented) return;
      const k = h.key === "Tab" && !h.altKey && !h.ctrlKey && !h.metaKey, b = Ct();
      if (k && b) {
        const w = h.currentTarget, S = $o(w), [x, C] = Ir(w, S);
        if (!(x && C))
          b === w && h.preventDefault();
        else {
          const R = h.shiftKey ? [...S].reverse() : S;
          Io(ap(R, b), w) || (h.preventDefault(), n.loop && tn(h.shiftKey ? C : x, { select: !0 }));
        }
      }
    }
    return (h, k) => (f(), Q(E(ht), {
      ref_key: "currentRef",
      ref: a,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: m
    }, {
      default: K(() => [qe(h.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), hp = pp, gp = /* @__PURE__ */ Ge({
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
    const t = e, n = Ml({}), l = z(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), a = /* @__PURE__ */ sm();
    return Oi("portal", t, t), (i, o) => E(a) || e.forceMount ? (f(), Q(ki, {
      key: 0,
      to: l.value,
      disabled: e.disabled,
      defer: e.defer
    }, [qe(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : N("v-if", !0);
  }
}), yp = gp;
const Ai = "data-reka-collection-item", Wd = `[${Ai}]`, Oo = "data-disabled";
function bp(e) {
  return e.getAttribute(Oo) !== "";
}
function kp(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Ai) || n.querySelector(Wd))) return !0;
  }
  return !1;
}
function wp(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let Pr, Ea = !1;
function Cp(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== Pr && (Pr = t, Ea = !1, t))
    try {
      const n = e.ownerDocument, l = n.createElement("div"), a = new t(() => {
      });
      a.observe(l, { childList: !0 }), l.appendChild(n.createElement("div"));
      const i = a.takeRecords();
      a.disconnect(), Ea = i.length === 1 && i[0].addedNodes.length === 1;
    } catch {
      Ea = !1;
    }
  return Ea ? t : void 0;
}
function Sp(e, t) {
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
  function c(k) {
    for (let b = 0; b < k.length; b++) {
      const w = k[b];
      if (w.type === "attributes") {
        if (w.attributeName === Oo) {
          a = null;
          continue;
        }
      } else if (!kp(w.addedNodes) && !wp(w.removedNodes)) continue;
      d();
      return;
    }
  }
  function v(k) {
    const b = Ye(e.value), w = k.querySelectorAll(Wd), S = [];
    for (let x = 0; x < w.length; x++) b.has(w[x]) && S.push(w[x]);
    if (i = S.length === b.size, i) l = S;
    else {
      const x = new Set(S);
      l = [];
      for (const C of b.keys()) x.has(C) || l.push(C);
      for (let C = 0; C < S.length; C++) l.push(S[C]);
    }
    n = l.map((x) => /* @__PURE__ */ Rl(b.get(x))), a = null;
  }
  function m() {
    const k = [];
    for (let b = 0; b < l.length; b++) bp(l[b]) && k.push(n[b]);
    return k;
  }
  function h(k = !1) {
    const b = t.value;
    if (!b)
      return u && r(), [];
    const w = e.value.size, S = Cp(b);
    if (!S) {
      u && r(), v(b);
      const x = k ? n : m();
      return d(), x;
    }
    if (u !== b || s !== S)
      r(), s !== S && (o = new S(c), s = S), o.observe(b, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Ai, Oo]
      }), u = b;
    else {
      const x = o.takeRecords();
      x.length && c(x);
    }
    return (!n || n.length !== w) && v(b), k ? n.slice() : i ? (a ?? (a = m())).slice() : m();
  }
  return {
    getItems: h,
    invalidate: d,
    reset: r
  };
}
function Kd() {
  const e = T(/* @__PURE__ */ new Map()), t = T(), n = Sp(e, t), l = (d, r = !1) => {
    if (!t.value) return;
    const c = e.value.get(d);
    return c && (r || c.ref.dataset.disabled !== "") ? c : void 0;
  }, a = /* @__PURE__ */ Ge({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(d, { slots: r, attrs: c }) {
      const { primitiveElement: v, currentElement: m } = jn();
      return $e(m, () => {
        t.value = m.value, n.reset();
      }), sn(() => {
        t.value === m.value && (t.value = void 0, n.reset());
      }), () => we(kr, {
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
      const h = d.value ?? void 0;
      h !== c && (v(), h && (c = fo(h), e.value.set(c, {
        ref: h,
        get value() {
          return r();
        }
      }), n.invalidate()));
    }
    tt(m), tl(m), sn(v);
  }
  const o = /* @__PURE__ */ Ge({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(d, { slots: r, attrs: c }) {
      const { primitiveElement: v, currentElement: m } = jn();
      return In((h) => {
        if (m.value) {
          const k = fo(m.value);
          e.value.set(k, {
            ref: m.value,
            value: d.value
          }), n.invalidate(), h(() => {
            e.value.delete(k), n.invalidate();
          });
        }
      }), () => we(kr, {
        ...c,
        [Ai]: "",
        ref: v
      }, r);
    }
  }), s = z(() => Array.from(e.value.values())), u = z(() => e.value.size);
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
function xp(e) {
  return Zn(`${e}CollectionProvider`) ?? Kd();
}
function ps(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, l = `${t}CollectionProvider`;
  let a;
  if (n) {
    a = Kd(), xi(l, a);
    const { order: c } = a;
    va(c.reset);
  } else a = xp(t);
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
const Tr = /* @__PURE__ */ new Set();
var Gd = class {
  constructor(e, t) {
    _t(this, "strong");
    _t(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    _t(this, "current");
    /** Tracked by readers that hold no cell. */
    _t(this, "currentRef");
    _t(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    _t(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    _t(this, "updating", !1);
    _t(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = Rt(e), this.activeRef = Rt(this.isActive(e));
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
      ref: Rt(this.matches(this.current, e)),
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
      const n = t ?? Tr, l = e ?? Tr;
      for (const a of n) l.has(a) || this.flip(a, !1);
      for (const a of l) n.has(a) || this.flip(a, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function $p(e) {
  return Jd(new Gd(!1), e);
}
function Jd(e, t, n) {
  const l = Vl();
  return e.pending = () => {
    let a = !1;
    const i = () => $e(t, (o) => {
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
var _d = class {
  constructor(e) {
    _t(this, "key");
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
function Ep(e, t) {
  const n = new _d(e);
  return Vl() && va(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var Ip = /* @__PURE__ */ Ge({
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
    return (l, a) => (f(), Q(E(ht), {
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
      default: K(() => [qe(l.$slots, "default")]),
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
}), Op = Ip, Ap = /* @__PURE__ */ Ge({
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
    const t = e, { primitiveElement: n, currentElement: l } = jn(), a = z(() => t.checked ?? t.value);
    return $e(a, (i, o) => {
      if (!l.value) return;
      const s = l.value, u = window.HTMLInputElement.prototype, d = t.checked === void 0 ? "value" : "checked", c = Object.getOwnPropertyDescriptor(u, d).set;
      if (c && i !== o) {
        const v = new Event("input", { bubbles: !0 }), m = new Event("change", { bubbles: !0 });
        c.call(s, i ?? ""), s.dispatchEvent(v), s.dispatchEvent(m);
      }
    }, { flush: "post" }), (i, o) => (f(), Q(Op, Qe({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), Vr = Ap, Pp = /* @__PURE__ */ Ge({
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
    const t = e, n = z(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), l = z(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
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
    return (a, i) => n.value ? (f(), Q(Vr, Qe({ key: e.name }, {
      ...t,
      ...a.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (f(!0), y(G, { key: 1 }, ve(l.value, (o) => (f(), Q(Vr, Qe({ key: o.name }, { ref_for: !0 }, {
      ...t,
      ...a.$attrs
    }, {
      name: o.name,
      value: o.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Yd = Pp;
function Na(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((l) => pl(l, t, n)) : pl(e, t, n);
}
function pl(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : Mn(e, t);
}
const Tp = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function La(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const l = Object.prototype.toString.call(e);
  if (!Tp.has(l) || n && !qn(e)) return !1;
  if (t.add(e), l === "[object Map]") {
    for (const [i, o] of e) if (!La(i, t, n) || !La(o, t, n)) return !1;
    return !0;
  }
  const a = l === "[object Object]" ? Object.values(e) : e;
  for (const i of a) if (!La(i, t, n)) return !1;
  return !0;
}
function Rr(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !qn(e)) return;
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
      return La(e, /* @__PURE__ */ new Set(), n) ? `h:${ko(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var Vp = class {
  constructor(e, t) {
    _t(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    _t(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !Wt) return;
    const n = this.selector = new Gd(!0);
    Jd(n, () => this.modelKeys(), (a) => {
      this.keyed.value = a !== null;
    });
    const l = n.pending;
    n.pending = () => {
      l(), this.keyed = Rt(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const l = Rr(n, this.by, !0);
      if (l === void 0) return null;
      l !== null && t.add(l);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new _d(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return Na(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), Na(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const l = Rr(e, this.by, !1);
    return l === null ? (t == null || t.release(), !1) : l === void 0 ? (t == null || t.release(), Na(this.model(), e, this.by)) : t ? t.read(l) : n.is(l);
  }
};
const Rp = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function qp(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function Mp(e, t, n) {
  const l = qp(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(l)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(l)))
    return Rp[l];
}
const [Pi, Np] = /* @__PURE__ */ Kt("ListboxRoot"), [Lp, Xd] = /* @__PURE__ */ Kt("ListboxHighlightScroll");
var Dp = /* @__PURE__ */ Ge({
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
    const l = e, a = n, { multiple: i, max: o, highlightOnHover: s, loop: u, orientation: d, disabled: r, selectionBehavior: c, dir: v } = ma(l), { getItems: m, getItem: h } = ps({ isProvider: !0 }), { handleTypeaheadSearch: k } = Xm(), { primitiveElement: b, currentElement: w } = jn(), S = Lm(), x = fs(v), C = Lp(null);
    Xd({
      suppressHighlightScroll: T(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const D = qd(w), R = T(), L = T(!1), M = T(!0), U = /* @__PURE__ */ El(l, "modelValue", a, {
      defaultValue: l.defaultValue ?? (i.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), H = new Vp(() => U.value, l.by), ie = zd({ modelValue: () => U.value });
    function ue(te) {
      return !i.value || !o.value || te.length <= o.value ? !1 : (a("invalid", te[o.value]), !0);
    }
    function pe(te) {
      if (l.multiple) {
        const me = Array.isArray(U.value) ? [...U.value] : [], re = me.findIndex((Ae) => pl(Ae, te, l.by));
        if (l.selectionBehavior === "toggle" && re === -1 && ue([...me, te])) return !1;
        L.value = !0, l.selectionBehavior === "toggle" ? (re === -1 ? me.push(te) : me.splice(re, 1), U.value = me) : (U.value = [te], R.value = te);
      } else
        L.value = !0, l.selectionBehavior === "toggle" && pl(U.value, te, l.by) ? U.value = void 0 : U.value = te;
      return setTimeout(() => {
        L.value = !1;
      }, 1), !0;
    }
    const J = T(null), W = $p(() => J.value), ee = T(null), B = T(!1), A = T(!1);
    let V = 0, $;
    const O = /* @__PURE__ */ Ma(), Z = /* @__PURE__ */ Ma(), Ne = /* @__PURE__ */ Ma();
    function Re() {
      return m().map((te) => te.ref);
    }
    function Ce(te, me = !0, re) {
      if (!te) return;
      J.value = te;
      const Ae = (C == null ? void 0 : C.suppressHighlightScroll.value) ?? !1;
      (re ?? M.value) && (Ae ? J.value.focus({ preventScroll: !0 }) : J.value.focus()), Ae ? C == null || C.onHighlightScrollRequest(me ? () => {
        const Be = J.value;
        Be != null && Be.isConnected && Be.scrollIntoView({ block: "nearest" });
      } : void 0) : me && J.value.scrollIntoView({ block: "nearest" });
      const Ie = h(te);
      a("highlight", Ie);
    }
    function ze() {
      V++, $ = void 0;
    }
    function ce(te) {
      var P;
      if (V !== te) return;
      const me = $;
      if (!me || me.token !== te) return;
      $ = void 0;
      const re = w.value, Ae = Ct(), Ie = !Ae || Ae === document.body || Ae === document.documentElement, Be = !!me.activeElement && me.selectedElement.contains(me.activeElement);
      if (B.value || r.value || !M.value || !(re != null && re.isConnected) || !Ie || !Be || me.selectedElement.isConnected || J.value && J.value !== me.selectedElement) return;
      const _e = m(), st = me.candidates.findIndex((I) => I.ref === me.selectedElement);
      if (st === -1) return;
      (ee.value === me.selectedElement || !((P = ee.value) != null && P.isConnected)) && (ee.value = null);
      const kt = (I) => {
        const X = _e.find((Ee) => pl(Ee.value, I.value, l.by));
        return X != null && X.ref.isConnected ? X : void 0;
      }, Le = [...me.candidates.slice(st + 1), ...me.candidates.slice(0, st).reverse()];
      let ne;
      for (const I of Le) {
        const X = kt(I);
        if (X) {
          ne = X;
          break;
        }
      }
      ne && Ce(ne.ref);
    }
    function He(te, me) {
      const re = ++V;
      $ = void 0;
      const Ae = Ct(), Ie = !!Ae && te.contains(Ae), Be = Ie && !B.value && !r.value && M.value && (te != null && te.isConnected) ? m(!0) : [], _e = Ie && Be.some((kt) => kt.ref === te) ? {
        token: re,
        selectedElement: te,
        candidates: Be.map((kt) => ({
          ref: kt.ref,
          value: kt.value
        })),
        activeElement: Ae
      } : void 0;
      if (!me()) {
        V === re && ($ = void 0, Ce(te));
        return;
      }
      if (V !== re) return;
      const st = Ct() !== Ae;
      st || Ce(te), _e && !st && V === re && ($ = _e, ct(() => ce(re)));
    }
    function he(te, me = {}) {
      const re = me.focus === !1 ? !1 : void 0;
      if (B.value) Ne.trigger({
        value: te,
        focus: re
      });
      else {
        const Ae = m().find((Ie) => pl(Ie.value, te, l.by));
        Ae && Ce(Ae.ref, !0, re);
      }
    }
    function le(te) {
      if (J.value && J.value.isConnected) {
        if (te.ctrlKey || te.metaKey || te.altKey) return;
        te.preventDefault(), te.stopPropagation(), A.value || J.value.click();
      }
    }
    function fe(te) {
      if (M.value) {
        if (L.value = !0, B.value) Z.trigger(te);
        else {
          const me = te.altKey || te.ctrlKey || te.metaKey;
          if (me && te.key === "a" && i.value) {
            const re = m(), Ae = re.map((Be) => Be.value);
            te.preventDefault(), ue(Ae) || (U.value = [...Ae]);
            const Ie = re.at(-1);
            Ie && Ce(Ie.ref);
          } else if (!me && te.key.length === 1) {
            const re = k(te.key, m());
            re && Ce(re);
          }
        }
        setTimeout(() => {
          L.value = !1;
        }, 1);
      }
    }
    function q() {
      A.value = !0;
    }
    function j() {
      ct(() => {
        A.value = !1;
      });
    }
    function _() {
      ct(() => {
        const te = new KeyboardEvent("keydown", { key: "PageUp" });
        ye(te);
      });
    }
    function de(te) {
      ze();
      const me = J.value;
      me != null && me.isConnected && (ee.value = me), J.value = null, a("leave", te);
    }
    async function ae(te) {
      const me = te.relatedTarget || te.target;
      await ct();
      const re = w.value;
      J.value && re && !re.contains(me) && !re.contains(Ct()) && de(te);
    }
    function oe(te) {
      var re, Ae;
      ze();
      const me = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((re = te.currentTarget) == null || re.dispatchEvent(me), a("entryFocus", me), !me.defaultPrevented)
        if (ee.value) Ce(ee.value);
        else {
          const Ie = (Ae = Re()) == null ? void 0 : Ae[0];
          Ce(Ie);
        }
    }
    function ke(te) {
      const me = m(!0).map((Be) => Be.ref), re = te === "next" ? me.at(-1) : me[0];
      if (!re) return !1;
      const Ae = Number(re.getAttribute("aria-posinset")), Ie = Number(re.getAttribute("aria-setsize"));
      return te === "next" ? Ae === Ie : Ae === 1;
    }
    function ye(te) {
      const me = Mp(te, d.value, x.value);
      if (!me) return;
      let re = Re();
      if (J.value) {
        if (me === "last") re.reverse();
        else if (me === "prev" || me === "next") {
          me === "prev" && re.reverse();
          const Ae = re.indexOf(J.value), Ie = u.value && Ae === re.length - 1;
          if (Ie && B.value) {
            if (ke(me)) {
              const Be = me === "next" ? S.HOME : S.END;
              return Z.trigger(new KeyboardEvent("keydown", {
                key: Be,
                shiftKey: te.shiftKey
              }));
            }
            re = [];
          } else re = Ie ? re.slice(0, 1) : re.slice(Ae + 1);
        }
        ge(te, re[0]);
      }
      if (re.length) {
        const Ae = !J.value && me === "prev" ? re.length - 1 : 0;
        Ce(re[Ae]);
      }
      if (B.value) return Z.trigger(te);
    }
    function ge(te, me) {
      var Ae, Ie, Be;
      if (!(B.value || l.selectionBehavior !== "replace" || !i.value || !Array.isArray(U.value) || (te.altKey || te.ctrlKey || te.metaKey) && !te.shiftKey) && te.shiftKey) {
        const _e = m().filter((Le) => Le.ref.dataset.disabled !== "");
        let st = (Ae = _e.find((Le) => Le.ref === me)) == null ? void 0 : Ae.value;
        if (te.key === S.END ? st = (Ie = _e.at(-1)) == null ? void 0 : Ie.value : te.key === S.HOME && (st = (Be = _e[0]) == null ? void 0 : Be.value), st === void 0 || R.value === void 0) return;
        const kt = Kv(_e.map((Le) => Le.value), R.value, st);
        ue(kt) || (U.value = kt);
      }
    }
    function se(te, me = !0) {
      return Te(te, me, !1);
    }
    async function Te(te, me, re, Ae) {
      if (Wt && (await ct(), !(Ae != null && Ae())))
        if (B.value) O.trigger({
          event: te,
          scroll: me,
          keepFocus: re,
          isStale: Ae
        });
        else {
          const Ie = Re(), Be = Ie.find((st) => st.dataset.state === "checked"), _e = me ? void 0 : !1;
          Be ? Ce(Be, me, _e) : Ie.length && Ce(Ie[0], me, _e);
        }
    }
    let be = !1, Ve = 0;
    $e(U, () => {
      var te;
      if (!L.value) {
        const me = be;
        be = !0;
        const re = me && !!l.keepFocusOnValueChange && !((te = w.value) != null && te.contains(Ct())), Ae = l.keepFocusOnValueChange ? ++Ve : void 0, Ie = Ae === void 0 ? void 0 : () => Ae !== Ve;
        ct(() => {
          Ie != null && Ie() || Te(void 0, me && !re, re, Ie);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: J,
      highlightItem: he,
      highlightFirstItem: _,
      highlightSelected: se,
      getItems: m
    });
    const Oe = Np({
      modelValue: U,
      onValueChange: pe,
      onSelection: He,
      multiple: i,
      max: o,
      exceedsMax: ue,
      orientation: d,
      dir: x,
      disabled: r,
      highlightOnHover: s,
      loop: u,
      highlightedElement: J,
      highlight: W,
      selection: H,
      isVirtual: B,
      virtualFocusHook: O,
      virtualKeydownHook: Z,
      virtualHighlightHook: Ne,
      by: l.by,
      firstValue: R,
      selectionBehavior: c,
      focusable: M,
      onLeave: de,
      onEnter: oe,
      changeHighlight: Ce,
      onKeydownEnter: le,
      onKeydownNavigation: ye,
      onKeydownTypeAhead: fe,
      onCompositionStart: q,
      onCompositionEnd: j,
      highlightFirstItem: _
    });
    return Oi("listbox", Oe, l, w), (te, me) => (f(), Q(E(ht), {
      ref_key: "primitiveElement",
      ref: b,
      as: e.as,
      "as-child": e.asChild,
      dir: E(x),
      "data-disabled": E(r) ? "" : void 0,
      onPointerleave: de,
      onFocusout: ae
    }, {
      default: K(() => [qe(te.$slots, "default", fa(ql(E(ie)()))), E(D) && e.name ? (f(), Q(E(Yd), {
        key: 0,
        name: e.name,
        value: E(U),
        disabled: E(r),
        required: e.required
      }, null, 8, [
        "name",
        "value",
        "disabled",
        "required"
      ])) : N("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), Up = Dp, Fp = /* @__PURE__ */ Ge({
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
    const { CollectionSlot: t } = ps(), n = Pi(), l = Ad(!1, 10), a = z(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, o) => (f(), Q(E(t), null, {
      default: K(() => [F(E(ht), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: a.value,
        "aria-orientation": E(n).orientation.value,
        "aria-multiselectable": !!E(n).multiple.value,
        "data-orientation": E(n).orientation.value,
        onMousedown: o[0] || (o[0] = Ue((s) => l.value = !0, ["left"])),
        onFocus: o[1] || (o[1] = (s) => {
          E(l) || E(n).onEnter(s);
        }),
        onKeydown: [
          o[2] || (o[2] = St((s) => {
            E(n).orientation.value === "vertical" && (s.key === "ArrowLeft" || s.key === "ArrowRight") || E(n).orientation.value === "horizontal" && (s.key === "ArrowUp" || s.key === "ArrowDown") || (s.preventDefault(), E(n).focusable.value && E(n).onKeydownNavigation(s));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          St(E(n).onKeydownEnter, ["enter"]),
          E(n).onKeydownTypeAhead
        ]
      }, {
        default: K(() => [qe(i.$slots, "default")]),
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
}), Bp = Fp, jp = /* @__PURE__ */ Ge({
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
    const n = e, a = /* @__PURE__ */ El(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), i = Pi(), { primitiveElement: o, currentElement: s } = jn(), u = z(() => n.disabled || i.disabled.value || !1), d = T();
    fd(() => {
      var x;
      return d.value = (x = i.highlightedElement.value) == null ? void 0 : x.id;
    }), tt(() => {
      i.focusable.value = !1, setTimeout(() => {
        var x;
        n.autoFocus && ((x = s.value) == null || x.focus());
      }, 1);
    }), Ot(() => {
      i.focusable.value = !0;
    });
    const { isComposing: r, shouldDeferInput: c, handleCompositionStart: v, handleCompositionUpdate: m, handleCompositionEnd: h } = Rd((x) => {
      a.value = x.target.value, i.onCompositionEnd(), i.highlightFirstItem();
    });
    function k() {
      i.onCompositionStart(), v();
    }
    function b(x) {
      c.value || (a.value = x.target.value, i.highlightFirstItem());
    }
    function w(x) {
      r.value || (x.preventDefault(), i.onKeydownNavigation(x));
    }
    function S(x) {
      r.value || i.onKeydownEnter(x);
    }
    return (x, C) => (f(), Q(E(ht), {
      ref_key: "primitiveElement",
      ref: o,
      as: e.as,
      "as-child": e.asChild,
      value: E(a),
      disabled: u.value ? "" : void 0,
      "data-disabled": u.value ? "" : void 0,
      "aria-disabled": u.value ?? void 0,
      "aria-activedescendant": d.value,
      type: "text",
      onKeydown: [St(w, [
        "down",
        "up",
        "home",
        "end"
      ]), St(S, ["enter"])],
      onInput: b,
      onCompositionstart: k,
      onCompositionupdate: E(m),
      onCompositionend: E(h)
    }, {
      default: K(() => [qe(x.$slots, "default", { modelValue: E(a) })]),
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
}), zp = jp;
const [hI, Hp] = /* @__PURE__ */ Kt("ListboxGroup");
var Wp = /* @__PURE__ */ Ge({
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
    const t = e, n = Hp({ id: sl(void 0, "reka-listbox-group") });
    return (l, a) => (f(), Q(E(ht), Qe({ role: "group" }, t, { "aria-labelledby": E(n).id }), {
      default: K(() => [qe(l.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), Kp = Wp;
const Gp = "listbox.select", [Jp, _p] = /* @__PURE__ */ Kt("ListboxItem");
var Yp = /* @__PURE__ */ Ge({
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
    const n = e, l = t, a = sl(void 0, "reka-listbox-item"), { CollectionItem: i } = ps(), { forwardRef: o, currentElement: s } = Bt(), u = Pi();
    Dd(u, n, s);
    const d = z(u.highlight ? Ep(u.highlight, () => s.value) : () => s.value != null && s.value === u.highlightedElement.value), r = u.selection, c = r == null ? void 0 : r.createHold();
    c && va(() => c.release());
    const v = z(() => r ? r.isSelected(n.value, c) : Na(u.modelValue.value, n.value, u.by)), m = z(() => u.disabled.value || n.disabled);
    sn(() => {
      !u.isVirtual.value && u.highlightedElement.value === s.value && (u.highlightedElement.value = null);
    });
    async function h(b) {
      if (l("select", b), b != null && b.defaultPrevented) return;
      const w = s.value;
      w && !m.value && b && u.onSelection(w, () => u.onValueChange(n.value));
    }
    function k(b) {
      const w = {
        originalEvent: b,
        value: n.value
      };
      rs(Gp, h, w);
    }
    return _p({ isSelected: v }), (b, w) => (f(), Q(E(i), { value: e.value }, {
      default: K(() => [is([
        d.value,
        v.value,
        m.value,
        E(u).focusable.value,
        ...Object.entries(b.$attrs).flat()
      ], () => F(E(ht), Qe({ id: E(a) }, b.$attrs, {
        ref: E(o),
        role: "option",
        tabindex: E(u).focusable.value ? d.value ? "0" : "-1" : -1,
        "aria-selected": v.value,
        "aria-disabled": m.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: m.value ? "" : void 0,
        "data-disabled": m.value ? "" : void 0,
        "data-highlighted": d.value ? "" : void 0,
        "data-state": v.value ? "checked" : "unchecked",
        onClick: k,
        onKeydown: St(Ue(k, ["prevent"]), ["space"]),
        onPointermove: w[0] || (w[0] = () => {
          E(u).highlightedElement.value !== E(s) && E(u).highlightOnHover.value && E(u).changeHighlight(E(s), !1, !1);
        })
      }), {
        default: K(() => [qe(b.$slots, "default", { selected: v.value })]),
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
}), Xp = Yp, Zp = /* @__PURE__ */ Ge({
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
    const { forwardRef: t } = Bt(), n = Jp();
    return (l, a) => (f(), Q(E(vs), { present: e.forceMount || E(n).isSelected.value }, {
      default: K(() => [F(E(ht), {
        ref: E(t),
        "aria-hidden": "true",
        "data-state": E(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: K(() => [qe(l.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Qp = Zp;
const Zd = /* @__PURE__ */ Kt("PopperRoot"), qr = /* @__PURE__ */ new Map();
function Qd(e) {
  let t = qr.get(e);
  return t || (t = /* @__PURE__ */ Kt(`PopperRoot (${e})`), qr.set(e, t)), t;
}
function ec(e) {
  return (e ? Qd(e) : Zd)[0]();
}
function eh(e, t) {
  Zd[1](e), t && Qd(t)[1](e);
}
var th = /* @__PURE__ */ Ge({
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
    const t = e, { forwardRef: n, currentElement: l } = Bt(), a = ec(t.scope);
    return cd(() => {
      a.onAnchorChange(t.reference ?? l.value);
    }), (i, o) => (f(), Q(E(ht), {
      ref: E(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: K(() => [qe(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), nh = th;
const [gI, lh] = /* @__PURE__ */ Kt("PopperContent");
function ah(e) {
  return e !== null;
}
function ih(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var w, S, x;
      const { placement: n, rects: l, middlewareData: a } = t, o = ((w = a.arrow) == null ? void 0 : w.centerOffset) !== 0, s = o ? 0 : e.arrowWidth, u = o ? 0 : e.arrowHeight, [d, r] = Ao(n), c = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[r], v = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[r], m = (((S = a.arrow) == null ? void 0 : S.x) ?? 0) + s / 2, h = (((x = a.arrow) == null ? void 0 : x.y) ?? 0) + u / 2;
      let k = "", b = "";
      return d === "bottom" ? (k = o ? c : `${m}px`, b = `${-u}px`) : d === "top" ? (k = o ? c : `${m}px`, b = `${l.floating.height + u}px`) : d === "right" ? (k = `${-u}px`, b = o ? v : `${h}px`) : d === "left" && (k = `${l.floating.width + u}px`, b = o ? v : `${h}px`), { data: {
        x: k,
        y: b
      } };
    }
  };
}
function Ao(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const oh = ["top", "right", "bottom", "left"], ll = Math.min, Nn = Math.max, ei = Math.round, Ia = Math.floor, Ln = (e) => ({
  x: e,
  y: e
}), sh = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function hs(e, t, n) {
  return Nn(e, ll(t, n));
}
function On(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function al(e) {
  return e.split("-")[0];
}
function Nl(e) {
  return e.split("-")[1];
}
function gs(e) {
  return e === "x" ? "y" : "x";
}
function ti(e) {
  return e === "y" ? "height" : "width";
}
function nn(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function ys(e) {
  return gs(nn(e));
}
function rh(e, t, n) {
  n === void 0 && (n = !1);
  const l = Nl(e), a = ys(e), i = ti(a);
  let o = a === "x" ? l === (n ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (o = ni(o)), [o, ni(o)];
}
function uh(e) {
  const t = ni(e);
  return [Po(e), t, Po(t)];
}
function Po(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function dh(e, t, n) {
  return nn(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function ch(e, t, n, l) {
  const a = Nl(e);
  let i = dh(e, n === "start", l);
  return a && (i = i.map((o) => o + "-" + a), t && (i = i.concat(i.map(Po)))), i;
}
function ni(e) {
  const t = al(e);
  return sh[t] + e.slice(t.length);
}
function fh(e) {
  var t, n, l, a;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (l = e.bottom) != null ? l : 0,
    left: (a = e.left) != null ? a : 0
  };
}
function tc(e) {
  return typeof e != "number" ? fh(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function li(e) {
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
function Mr(e, t, n) {
  let {
    reference: l,
    floating: a
  } = e;
  const i = nn(t), o = ys(t), s = ti(i), u = ti(o), d = al(t), r = Nl(t), c = l[u] / 2 - a[u] / 2;
  return {
    [i]: d === "top" || d === "left" ? l[i] - a[s] : l[i] + l[s],
    [o]: l[o] + l[u] / 2 - a[u] / 2 + (r ? c * (r === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
  };
}
async function vh(e, t) {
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
  } = On(t, e), h = tc(m), b = s[v ? c === "floating" ? "reference" : "floating" : c], w = li(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(b))) == null || n ? b : b.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(s.floating)),
    boundary: d,
    rootBoundary: r,
    strategy: u
  })), S = c === "floating" ? {
    x: l,
    y: a,
    width: o.floating.width,
    height: o.floating.height
  } : o.reference, x = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(s.floating)), C = li(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: s,
    rect: S,
    offsetParent: x,
    strategy: u
  }) : S), D = S.width ? C.width / S.width : 0, R = S.height ? C.height / S.height : 0, L = await (i.isElement == null ? void 0 : i.isElement(x)) && await (i.getScale == null ? void 0 : i.getScale(x)) || {
    x: D || R || 1,
    y: R || D || 1
  };
  return {
    top: (w.top - C.top + h.top) / L.y,
    bottom: (C.bottom - w.bottom + h.bottom) / L.y,
    left: (w.left - C.left + h.left) / L.x,
    right: (C.right - w.right + h.right) / L.x
  };
}
const mh = 50, ph = async (e, t, n) => {
  const {
    placement: l = "bottom",
    strategy: a = "absolute",
    middleware: i = [],
    platform: o
  } = n, s = o.detectOverflow ? o : {
    ...o,
    detectOverflow: vh
  }, u = await (o.isRTL == null ? void 0 : o.isRTL(t));
  let d = await o.getElementRects({
    reference: e,
    floating: t,
    strategy: a
  }), {
    x: r,
    y: c
  } = Mr(d, l, u), v = l, m = 0;
  const h = {};
  for (let k = 0; k < i.length; k++) {
    const b = i[k];
    if (!b)
      continue;
    const {
      name: w,
      fn: S
    } = b, {
      x,
      y: C,
      data: D,
      reset: R
    } = await S({
      x: r,
      y: c,
      initialPlacement: l,
      placement: v,
      strategy: a,
      middlewareData: h,
      rects: d,
      platform: s,
      elements: {
        reference: e,
        floating: t
      }
    });
    r = x ?? r, c = C ?? c, h[w] = {
      ...h[w],
      ...D
    }, R && m < mh && (m++, typeof R == "object" && (R.placement && (v = R.placement), R.rects && (d = R.rects === !0 ? await o.getElementRects({
      reference: e,
      floating: t,
      strategy: a
    }) : R.rects), {
      x: r,
      y: c
    } = Mr(d, v, u)), k = -1);
  }
  return {
    x: r,
    y: c,
    placement: v,
    strategy: a,
    middlewareData: h
  };
}, hh = (e) => ({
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
    } = On(e, t) || {};
    if (s == null)
      return {};
    const d = tc(u), r = ys(n), c = ti(r), v = await a.getDimensions(s), m = r === "y", h = m ? "top" : "left", k = m ? "bottom" : "right", b = m ? "clientHeight" : "clientWidth", w = l.reference[c] + l.reference[r] - t[r] - l.floating[c], S = t[r] - l.reference[r], x = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(s));
    let C = x ? x[b] : 0;
    (!C || !await (a.isElement == null ? void 0 : a.isElement(x))) && (C = i.floating[b] || l.floating[c]);
    const D = w / 2 - S / 2, R = C / 2 - v[c] / 2 - 1, L = ll(d[h], R), M = ll(d[k], R), U = C - v[c] - M, H = C / 2 - v[c] / 2 + D, ie = hs(L, H, U), ue = !o.arrow && Nl(n) != null && H !== ie && l.reference[c] / 2 - (H < L ? L : M) - v[c] / 2 < 0, pe = ue ? H < L ? H - L : H - U : 0;
    return {
      [r]: t[r] + pe,
      data: {
        [r]: ie,
        centerOffset: H - ie - pe,
        ...ue && {
          alignmentOffset: pe
        }
      },
      reset: ue
    };
  }
}), gh = function(e) {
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
        fallbackAxisSideDirection: h = "none",
        flipAlignment: k = !0,
        ...b
      } = On(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const w = al(a), S = nn(s), x = al(s) === s, C = await (u.isRTL == null ? void 0 : u.isRTL(d.floating)), D = v || (x || !k ? [ni(s)] : uh(s)), R = h !== "none";
      !v && R && D.push(...ch(s, k, h, C));
      const L = [s, ...D], M = await u.detectOverflow(t, b), U = [];
      let H = ((l = i.flip) == null ? void 0 : l.overflows) || [];
      if (r && U.push(M[w]), c) {
        const J = rh(a, o, C);
        U.push(M[J[0]], M[J[1]]);
      }
      if (H = [...H, {
        placement: a,
        overflows: U
      }], !U.every((J) => J <= 0)) {
        var ie, ue;
        const J = (((ie = i.flip) == null ? void 0 : ie.index) || 0) + 1, W = L[J];
        if (W && (!(c === "alignment" ? S !== nn(W) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        H.every((A) => nn(A.placement) === S ? A.overflows[0] > 0 : !0)))
          return {
            data: {
              index: J,
              overflows: H
            },
            reset: {
              placement: W
            }
          };
        let ee = (ue = H.filter((B) => B.overflows[0] <= 0).sort((B, A) => B.overflows[1] - A.overflows[1])[0]) == null ? void 0 : ue.placement;
        if (!ee)
          if (m === "bestFit") {
            var pe;
            ee = (pe = H.filter((B) => {
              const A = nn(B.placement);
              return !R || A === S || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              A === "y";
            }).map((B) => [B.placement, B.overflows.reduce((A, V) => A + (V > 0 ? V : 0), 0)]).sort((B, A) => B[1] - A[1])[0]) == null ? void 0 : pe[0];
          } else m === "initialPlacement" && (ee = s);
        if (a !== ee)
          return {
            reset: {
              placement: ee
            }
          };
      }
      return {};
    }
  };
};
function yh(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function bh(e) {
  return oh.some((t) => e[t] >= 0);
}
const kh = function(e) {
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
      } = On(e, t), o = a === "escaped", s = await l.detectOverflow(t, {
        ...i,
        ...o ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), u = yh(s, o ? n.floating : n.reference);
      return {
        data: {
          [a + "Offsets"]: u,
          [a]: bh(u)
        }
      };
    }
  };
}, nc = /* @__PURE__ */ new Set(["left", "top"]);
async function wh(e, t) {
  const {
    placement: n,
    platform: l,
    elements: a
  } = e, i = await (l.isRTL == null ? void 0 : l.isRTL(a.floating)), o = al(n), s = Nl(n), u = nn(n) === "y", d = nc.has(o) ? -1 : 1, r = i && u ? -1 : 1, c = On(t, e);
  let v, m = 0, h;
  return typeof c == "number" ? v = c : (v = c.mainAxis || 0, m = c.crossAxis || 0, h = c.alignmentAxis), s && typeof h == "number" && (m = s === "end" ? h * -1 : h), u ? {
    x: m * r,
    y: v * d
  } : {
    x: v * d,
    y: m * r
  };
}
const Ch = function(e) {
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
      } = t, u = await wh(t, e);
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
}, Sh = function(e) {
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
          fn: (w) => {
            let {
              x: S,
              y: x
            } = w;
            return {
              x: S,
              y: x
            };
          }
        },
        ...d
      } = On(e, t), r = await i.detectOverflow(t, d), c = nn(a), v = gs(c);
      let m = t[v], h = t[c];
      const k = (w, S) => hs(S + r[w === "y" ? "top" : "left"], S, S - r[w === "y" ? "bottom" : "right"]);
      o && (m = k(v, m)), s && (h = k(c, h));
      const b = u.fn({
        ...t,
        [v]: m,
        [c]: h
      });
      return {
        ...b,
        data: {
          x: b.x - n,
          y: b.y - l,
          enabled: {
            [v]: o,
            [c]: s
          }
        }
      };
    }
  };
}, xh = function(e) {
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
      } = On(e, t), u = nn(n), d = gs(u);
      let r = t[d], c = t[u];
      const v = On(i, t), {
        mainAxis: m = 0,
        crossAxis: h = 0
      } = typeof v == "number" ? {
        mainAxis: v
      } : v;
      if (o) {
        const b = d === "y" ? "height" : "width", w = l.reference[d] - l.floating[b] + m, S = l.reference[d] + l.reference[b] - m;
        r < w ? r = w : r > S && (r = S);
      }
      if (s) {
        var k;
        const b = d === "y" ? "width" : "height", w = nc.has(al(n)), S = ((k = a.offset) == null ? void 0 : k[u]) || 0, x = l.reference[u] - l.floating[b] + (w ? S : h), C = l.reference[u] + l.reference[b] + (w ? -h : S);
        c < x ? c = x : c > C && (c = C);
      }
      return {
        [d]: r,
        [u]: c
      };
    }
  };
}, $h = function(e) {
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
      } = On(e, t), u = await a.detectOverflow(t, s), d = al(n), r = Nl(n), c = nn(n) === "y", {
        width: v,
        height: m
      } = l.floating;
      let h, k;
      c ? (h = d, k = r === (await (a.isRTL == null ? void 0 : a.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (k = d, h = r === "end" ? "top" : "bottom");
      const b = m - u.top - u.bottom, w = v - u.left - u.right, S = ll(m - u[h], b), x = ll(v - u[k], w), C = t.middlewareData.shift, D = !C;
      let R = S, L = x;
      C != null && C.enabled.x && (L = w), C != null && C.enabled.y && (R = b), D && !r && (c ? L = v - 2 * Nn(u.left, u.right) : R = m - 2 * Nn(u.top, u.bottom)), await o({
        ...t,
        availableWidth: L,
        availableHeight: R
      });
      const M = await a.getDimensions(i.floating);
      return v !== M.width || m !== M.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ti() {
  return typeof window < "u";
}
function Ll(e) {
  return bs(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Ht(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function yn(e) {
  var t;
  return (t = (bs(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function bs(e) {
  return Ti() ? e instanceof Node || e instanceof Ht(e).Node : !1;
}
function Zt(e) {
  return Ti() ? e instanceof Element || e instanceof Ht(e).Element : !1;
}
function Hn(e) {
  return Ti() ? e instanceof HTMLElement || e instanceof Ht(e).HTMLElement : !1;
}
function Nr(e) {
  return !Ti() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Ht(e).ShadowRoot;
}
function Vi(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: l,
    display: a
  } = rn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + l + n) && a !== "inline" && a !== "contents";
}
function Eh(e) {
  return /^(table|td|th)$/.test(Ll(e));
}
const Qi = [":popover-open", ":modal"];
function Ri(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < Qi.length; )
    try {
      if (e.matches(Qi[t]))
        return !0;
      t++;
    } catch {
      Qi.splice(t, 1);
    }
  return !1;
}
const Ih = /transform|translate|scale|rotate|perspective|filter/, Oh = /paint|layout|strict|content/, Gn = (e) => !!e && e !== "none";
let eo;
function ks(e) {
  const t = Zt(e) ? rn(e) : e;
  return Gn(t.transform) || Gn(t.translate) || Gn(t.scale) || Gn(t.rotate) || Gn(t.perspective) || !ws() && (Gn(t.backdropFilter) || Gn(t.filter)) || Ih.test(t.willChange || "") || Oh.test(t.contain || "");
}
function Ah(e) {
  let t = il(e);
  for (; Hn(t) && !Ol(t); ) {
    if (ks(t))
      return t;
    if (Ri(t))
      return null;
    t = il(t);
  }
  return null;
}
function ws() {
  return eo == null && (eo = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), eo;
}
function Ol(e) {
  return /^(html|body|#document)$/.test(Ll(e));
}
function rn(e) {
  return Ht(e).getComputedStyle(e);
}
function Cs(e) {
  return Zt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function il(e) {
  if (Ll(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Nr(e) && e.host || // Fallback.
    yn(e)
  );
  return Nr(t) ? t.host : t;
}
function lc(e) {
  const t = il(e);
  return Ol(t) ? (e.ownerDocument || e).body || yn(e) : Hn(t) && Vi(t) ? t : lc(t);
}
function Al(e, t, n) {
  var l;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const a = lc(e), i = a === ((l = e.ownerDocument) == null ? void 0 : l.body) || a === yn(e), o = Ht(a);
  if (i) {
    const s = To(o);
    return t.concat(
      o,
      o.visualViewport || [],
      // A template content document has neither a body nor a document element.
      a && Vi(a) ? a : [],
      s && n ? Al(s) : []
    );
  } else
    return t.concat(a, Al(a, [], n));
}
function To(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function ac(e) {
  const t = rn(e);
  let n = parseFloat(t.width) || 0, l = parseFloat(t.height) || 0;
  const a = Hn(e), i = a ? e.offsetWidth : n, o = a ? e.offsetHeight : l, s = ei(n) !== i || ei(l) !== o;
  return s && (n = i, l = o), {
    width: n,
    height: l,
    $: s
  };
}
function Ss(e) {
  return Zt(e) ? e : e.contextElement;
}
function ua(e) {
  const t = Ss(e);
  if (!Hn(t))
    return Ln(1);
  const n = t.getBoundingClientRect(), {
    width: l,
    height: a,
    $: i
  } = ac(t), o = (i ? ei(n.width) : n.width) / l, s = (i ? ei(n.height) : n.height) / a;
  return {
    x: o && Number.isFinite(o) ? o : 1,
    y: s && Number.isFinite(s) ? s : 1
  };
}
const Ph = /* @__PURE__ */ Ln(0);
function ic(e) {
  const t = Ht(e);
  return !ws() || !t.visualViewport ? Ph : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Th(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Ht(e);
}
function da(e, t, n, l) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const a = e.getBoundingClientRect(), i = Ss(e), o = t && (!l || Zt(l)) ? ua(l || e) : Ln(1), s = Th(i, n, l) ? ic(i) : Ln(0);
  let u = (a.left + s.x) / o.x, d = (a.top + s.y) / o.y, r = a.width / o.x, c = a.height / o.y;
  if (i && l) {
    const v = Ht(i), m = Zt(l) ? Ht(l) : l;
    let h = v, k = To(h);
    for (; k && m !== h; ) {
      const b = ua(k), w = k.getBoundingClientRect(), S = rn(k), x = w.left + (k.clientLeft + parseFloat(S.paddingLeft)) * b.x, C = w.top + (k.clientTop + parseFloat(S.paddingTop)) * b.y;
      u *= b.x, d *= b.y, r *= b.x, c *= b.y, u += x, d += C, h = Ht(k), k = To(h);
    }
  }
  return li({
    width: r,
    height: c,
    x: u,
    y: d
  });
}
function ai(e) {
  return e.currentCSSZoom || 1;
}
function qi(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function oc(e, t) {
  const n = e.getBoundingClientRect(), l = n.left + t.scrollLeft - qi(e, n), a = n.top + t.scrollTop;
  return {
    x: l,
    y: a
  };
}
function Vh(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: l,
    strategy: a
  } = e;
  const i = a === "fixed", o = yn(l);
  if (l === o)
    return n;
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Ln(1), d = 0, r = 0;
  const c = Hn(l);
  if ((c || !i) && ((Ll(l) !== "body" || Vi(o)) && (s = Cs(l)), c)) {
    const m = da(l);
    u = ua(l), d = m.x + l.clientLeft * u.x, r = m.y + l.clientTop * u.y;
  }
  const v = !c && !i ? oc(o, s) : Ln(0);
  return !Zt(l) && t && (u = Ln(ai(t.floating))), {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - s.scrollLeft * (c ? u.x : 1) + d + v.x,
    y: n.y * u.y - s.scrollTop * (c ? u.y : 1) + r + v.y
  };
}
function Rh(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function qh(e) {
  const t = Cs(e), n = e.ownerDocument.body || e, l = Nn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), a = Nn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + qi(e);
  const o = -t.scrollTop;
  return rn(n).direction === "rtl" && (i += Nn(e.clientWidth, n.clientWidth) - l), {
    width: l,
    height: a,
    x: i,
    y: o
  };
}
const Mh = 25;
function Nh(e, t, n) {
  n === void 0 && (n = "viewport");
  const l = n === "layoutViewport", a = Ht(e), i = yn(e), o = a.visualViewport;
  let s = i.clientWidth, u = i.clientHeight, d = 0, r = 0;
  if (o) {
    const h = !ws() || t === "fixed";
    l ? h || (d = -o.offsetLeft, r = -o.offsetTop) : (s = o.width, u = o.height, h && (d = o.offsetLeft, r = o.offsetTop));
  }
  const c = i.getBoundingClientRect(), v = qi(i, c), m = a.document.compatMode === "BackCompat" ? s - i.clientWidth : i.clientWidth - i.offsetWidth * ai(i);
  if (v <= 0 && m > 0 && m / ai(i.ownerDocument.body || i) <= Mh) {
    const h = rn(i).scrollbarGutter;
    h && h !== "auto" && (s -= m);
  }
  return {
    width: s,
    height: u,
    x: d,
    y: r
  };
}
function Lh(e, t) {
  const n = da(e, !0, t === "fixed"), l = n.top + e.clientTop, a = n.left + e.clientLeft, i = ua(e), o = e.clientWidth * i.x, s = e.clientHeight * i.y, u = a * i.x, d = l * i.y;
  return {
    width: o,
    height: s,
    x: u,
    y: d
  };
}
function Lr(e, t, n) {
  let l;
  if (t === "viewport" || t === "layoutViewport")
    l = Nh(e, n, t);
  else if (t === "document")
    l = qh(yn(e));
  else if (Zt(t))
    l = Lh(t, n);
  else {
    const a = ic(e);
    l = {
      x: t.x - a.x,
      y: t.y - a.y,
      width: t.width,
      height: t.height
    };
  }
  return li(l);
}
function Dh(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let l = Al(e, [], !1).filter((s) => Zt(s) && !Ol(s)), a = null;
  const i = rn(e).position === "fixed";
  let o = i ? il(e) : e;
  for (; Zt(o) && !Ol(o); ) {
    const s = rn(o), u = ks(o), d = a ? a.position : i ? "fixed" : "";
    if (!u && (d === "fixed" || d === "absolute" && s.position === "static") ? l = l.filter((c) => c !== o) : a = s, Ri(o)) {
      const c = Al(o, [], !1);
      l = l.filter((v) => !c.includes(v));
      break;
    }
    o = il(o);
  }
  return t.set(e, l), l;
}
function Uh(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: l,
    strategy: a
  } = e;
  const o = [...n === "clippingAncestors" ? Ri(t) ? [] : Dh(t, this._c) : [].concat(n), l], s = Lr(t, o[0], a);
  let u = s.top, d = s.right, r = s.bottom, c = s.left;
  for (let v = 1; v < o.length; v++) {
    const m = Lr(t, o[v], a);
    u = Nn(m.top, u), d = ll(m.right, d), r = ll(m.bottom, r), c = Nn(m.left, c);
  }
  return {
    width: d - c,
    height: r - u,
    x: c,
    y: u
  };
}
function Fh(e) {
  const {
    width: t,
    height: n
  } = ac(e);
  return {
    width: t,
    height: n
  };
}
function Bh(e, t, n, l) {
  const a = Hn(t), i = yn(t), o = n === "fixed", s = da(e, !0, o, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  }, d = 0, r = 0;
  if ((a || !o) && ((Ll(t) !== "body" || Vi(i)) && (u = Cs(t)), a)) {
    const m = da(t, !0, o, t);
    d = m.x + t.clientLeft, r = m.y + t.clientTop;
  }
  a || (d = qi(i));
  const c = !a && !o ? oc(i, u) : Ln(0), v = Zt(t) ? 1 : ai(l);
  return {
    x: (s.left + u.scrollLeft - d - c.x) / v,
    y: (s.top + u.scrollTop - r - c.y) / v,
    width: s.width / v,
    height: s.height / v
  };
}
function to(e) {
  return rn(e).position === "static";
}
function Dr(e, t) {
  if (!Hn(e) || rn(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return yn(e) === n && (n = n.ownerDocument.body), n;
}
function sc(e, t) {
  const n = Ht(e);
  if (Ri(e))
    return n;
  if (!Hn(e)) {
    let a = il(e);
    for (; a && !Ol(a); ) {
      if (Zt(a) && !to(a))
        return a;
      a = il(a);
    }
    return n;
  }
  let l = Dr(e, t);
  for (; l && Eh(l) && to(l); )
    l = Dr(l, t);
  return l && Ol(l) && to(l) && !ks(l) ? n : l || Ah(e) || n;
}
const jh = async function(e) {
  const t = this.getOffsetParent || sc, n = this.getDimensions, l = await n(e.floating);
  return {
    reference: Bh(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: l.width,
      height: l.height
    }
  };
};
function zh(e) {
  return rn(e).direction === "rtl";
}
const Hh = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Vh,
  getDocumentElement: yn,
  getClippingRect: Uh,
  getOffsetParent: sc,
  getElementRects: jh,
  getClientRects: Rh,
  getDimensions: Fh,
  getScale: ua,
  isElement: Zt,
  isRTL: zh
};
function rc(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Wh(e, t, n) {
  let l = null, a;
  const i = yn(e);
  function o() {
    var r;
    clearTimeout(a), (r = l) == null || r.disconnect(), l = null;
  }
  function s(r, c) {
    r === void 0 && (r = !1), c === void 0 && (c = 1), o();
    const v = e.getBoundingClientRect(), {
      left: m,
      top: h,
      width: k,
      height: b
    } = v;
    if (r || t(), !k || !b)
      return;
    const w = Ia(h), S = Ia(i.clientWidth - (m + k)), x = Ia(i.clientHeight - (h + b)), C = Ia(m), R = {
      rootMargin: -w + "px " + -S + "px " + -x + "px " + -C + "px",
      threshold: hs(0, c, 1) || 1
    };
    let L = !0;
    function M(U) {
      const H = U[0].intersectionRatio;
      if (!rc(v, e.getBoundingClientRect()))
        return s();
      if (H !== c) {
        if (!L)
          return s();
        H ? s(!1, H) : a = setTimeout(() => {
          s(!1, 1e-7);
        }, 1e3);
      }
      L = !1;
    }
    try {
      l = new IntersectionObserver(M, {
        ...R,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      l = new IntersectionObserver(M, R);
    }
    l.observe(e);
  }
  const u = Ht(e), d = () => s(n);
  return u.addEventListener("resize", d), s(!0), () => {
    u.removeEventListener("resize", d), o();
  };
}
function Kh(e, t, n, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: a = !0,
    ancestorResize: i = !0,
    elementResize: o = typeof ResizeObserver == "function",
    layoutShift: s = typeof IntersectionObserver == "function",
    animationFrame: u = !1
  } = l, d = Ss(e), r = a || i ? [...d ? Al(d) : [], ...t ? Al(t) : []] : [];
  r.forEach((D) => {
    a && D.addEventListener("scroll", n), i && D.addEventListener("resize", n);
  });
  const c = d && s ? Wh(d, n, i) : null;
  let v = -1, m = null, h = -1, k = -1, b = !1;
  o && (m = new ResizeObserver((D) => {
    let R = !1, L = !1;
    D.forEach((M) => {
      let {
        target: U,
        contentRect: H
      } = M;
      if (U !== t) {
        R = !0, L = !0;
        return;
      }
      b && (b = !1, R = !0);
      const {
        width: ie,
        height: ue
      } = H;
      (ie !== h || ue !== k) && (R = !0), h = ie, k = ue;
    }), R && (m && t && (m.unobserve(t), cancelAnimationFrame(v), v = requestAnimationFrame(() => {
      var M;
      (M = m) == null || M.observe(t);
    }), b = L), n());
  }), d && !u && m.observe(d), t && m.observe(t));
  let w, S = null, x = !1;
  u && C();
  function C() {
    const D = da(e);
    S && !rc(S, D) && n(), S = D, x || (w = requestAnimationFrame(C));
  }
  return n(), () => {
    var D;
    r.forEach((R) => {
      a && R.removeEventListener("scroll", n), i && R.removeEventListener("resize", n);
    }), c == null || c(), (D = m) == null || D.disconnect(), m = null, u && (x = !0, cancelAnimationFrame(w));
  };
}
const Gh = Ch, Jh = Sh, Ur = gh, _h = $h, Yh = kh, Xh = hh, Zh = xh, Qh = (e, t, n) => {
  const l = /* @__PURE__ */ new Map(), a = n ?? {}, i = {
    ...Hh,
    ...a.platform,
    _c: l
  };
  return ph(e, t, {
    ...a,
    platform: i
  });
};
function eg(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Vo(e) {
  if (eg(e)) {
    const t = e.$el;
    return bs(t) && Ll(t) === "#comment" ? null : t;
  }
  return e;
}
function tg(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Vo(yt(e.element));
      return n == null ? {} : Xh({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function uc(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Fr(e, t) {
  const n = uc(e);
  return Math.round(t * n) / n;
}
function ng(e, t, n) {
  n === void 0 && (n = {});
  const l = n.whileElementsMounted, a = z(() => {
    var L;
    return (L = yt(n.open)) != null ? L : !0;
  }), i = z(() => yt(n.middleware)), o = z(() => {
    var L;
    return (L = yt(n.placement)) != null ? L : "bottom";
  }), s = z(() => {
    var L;
    return (L = yt(n.strategy)) != null ? L : "absolute";
  }), u = z(() => {
    var L;
    return (L = yt(n.transform)) != null ? L : !0;
  }), d = z(() => Vo(e.value)), r = z(() => Vo(t.value)), c = T(0), v = T(0), m = T(s.value), h = T(o.value), k = Rt({}), b = T(!1), w = z(() => {
    const L = {
      position: m.value,
      left: "0",
      top: "0"
    };
    if (!r.value)
      return L;
    const M = Fr(r.value, c.value), U = Fr(r.value, v.value);
    return u.value ? {
      ...L,
      transform: "translate(" + M + "px, " + U + "px)",
      ...uc(r.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: m.value,
      left: M + "px",
      top: U + "px"
    };
  });
  let S;
  function x() {
    if (d.value == null || r.value == null)
      return;
    const L = a.value;
    Qh(d.value, r.value, {
      middleware: i.value,
      placement: o.value,
      strategy: s.value
    }).then((M) => {
      c.value = M.x, v.value = M.y, m.value = M.strategy, h.value = M.placement, k.value = M.middlewareData, b.value = L !== !1;
    });
  }
  function C() {
    typeof S == "function" && (S(), S = void 0);
  }
  function D() {
    if (C(), l === void 0) {
      x();
      return;
    }
    if (d.value != null && r.value != null) {
      S = l(d.value, r.value, x);
      return;
    }
  }
  function R() {
    a.value || (b.value = !1);
  }
  return $e([i, o, s, a], x, {
    flush: "sync"
  }), $e([d, r], D, {
    flush: "sync"
  }), $e(a, R, {
    flush: "sync"
  }), Vl() && va(C), {
    x: fl(c),
    y: fl(v),
    strategy: fl(m),
    placement: fl(h),
    middlewareData: fl(k),
    isPositioned: fl(b),
    floatingStyles: w,
    update: x
  };
}
const lg = ["dir"], ag = {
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
var ig = /* @__PURE__ */ Ge({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ Tf({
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
    ...ag
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = ec(n.scope), { forwardRef: i, currentElement: o } = Bt(), s = fs(z(() => n.dir)), u = T(), d = T(), { width: r, height: c } = jm(d), v = z(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), m = z(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), h = z(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), k = z(() => ({
      padding: m.value,
      boundary: h.value.filter(ah),
      altBoundary: h.value.length > 0
    })), b = z(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), w = z(() => [
      Gh({
        mainAxis: n.sideOffset + c.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && Ur({
        ...k.value,
        ...b.value
      }),
      n.avoidCollisions && Jh({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? Zh() : void 0,
        ...k.value
      }),
      !n.prioritizePosition && n.avoidCollisions && Ur({
        ...k.value,
        ...b.value
      }),
      _h({
        ...k.value,
        apply: ({ elements: $, rects: O, availableWidth: Z, availableHeight: Ne }) => {
          const { width: Re, height: Ce } = O.reference, ze = $.floating.style;
          ze.setProperty("--reka-popper-available-width", `${Z}px`), ze.setProperty("--reka-popper-available-height", `${Ne}px`), ze.setProperty("--reka-popper-anchor-width", `${Re}px`), ze.setProperty("--reka-popper-anchor-height", `${Ce}px`);
        }
      }),
      d.value && tg({
        element: d.value,
        padding: n.arrowPadding
      }),
      ih({
        arrowWidth: r.value,
        arrowHeight: c.value,
        dir: s.value
      }),
      n.hideWhenDetached && Yh({
        strategy: "referenceHidden",
        ...k.value
      })
    ]), S = T(!1);
    Qo(() => S.value = !0), Zo(() => S.value = !1);
    const x = z(() => n.present && !S.value ? n.reference ?? a.anchor.value : void 0), { floatingStyles: C, placement: D, isPositioned: R, middlewareData: L } = ng(x, u, {
      strategy: n.positionStrategy,
      placement: v,
      whileElementsMounted: (...$) => Kh(...$, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: w
    }), M = z(() => Ao(D.value)[0]), U = z(() => Ao(D.value)[1]);
    cd(() => {
      R.value && l("placed");
    });
    const H = z(() => {
      var O;
      const $ = ((O = L.value.arrow) == null ? void 0 : O.centerOffset) !== 0;
      return n.hideShiftedArrow && $;
    });
    In(() => {
      o.value && u.value && (u.value.style.zIndex = window.getComputedStyle(o.value).zIndex);
    });
    const ie = z(() => C.value.position), ue = z(() => C.value.left), pe = z(() => C.value.top), J = z(() => R.value ? C.value.transform : "translate(0, -200%)"), W = z(() => C.value.willChange), ee = z(() => {
      var $, O;
      return [($ = L.value.transformOrigin) == null ? void 0 : $.x, (O = L.value.transformOrigin) == null ? void 0 : O.y].join(" ");
    }), B = z(() => {
      var $;
      return !!(($ = L.value.hide) != null && $.referenceHidden);
    }), A = z(() => {
      var $;
      return (($ = L.value.arrow) == null ? void 0 : $.x) ?? 0;
    }), V = z(() => {
      var $;
      return (($ = L.value.arrow) == null ? void 0 : $.y) ?? 0;
    });
    return lh({
      placedSide: M,
      onArrowChange: ($) => d.value = $,
      arrowX: A,
      arrowY: V,
      shouldHideArrow: H
    }), ($, O) => (f(), y("div", {
      ref_key: "floatingRef",
      ref: u,
      "data-reka-popper-content-wrapper": "",
      dir: E(s),
      style: ln({
        position: ie.value,
        left: ue.value,
        top: pe.value,
        transform: J.value,
        ...W.value && { willChange: W.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": ee.value,
        ...B.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? is([
      n.asChild,
      n.as,
      M.value,
      U.value,
      E(s),
      E(R),
      ...Object.values($.$attrs),
      ...n.memoDependencies
    ], () => (f(), Q(E(ht), Qe({
      key: 0,
      ref: E(i)
    }, $.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": M.value,
      "data-align": U.value,
      dir: E(s),
      style: { animation: E(R) ? void 0 : "none" }
    }), {
      default: K(() => [qe($.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), O, 0) : (f(), Q(E(ht), Qe({
      key: 1,
      ref: E(i)
    }, $.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": M.value,
      "data-align": U.value,
      dir: E(s),
      style: { animation: E(R) ? void 0 : "none" }
    }), {
      default: K(() => [qe($.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, lg));
  }
}), og = ig, sg = /* @__PURE__ */ Ge({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = T();
    return eh({
      anchor: n,
      onAnchorChange: (l) => n.value = l
    }, t.scope), (l, a) => qe(l.$slots, "default");
  }
}), rg = sg;
function ug(e) {
  const t = T("inline"), n = T(!1), l = T(), a = z(() => t.value === "popper" && !n.value);
  let i;
  Xd({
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
const [rl, dg] = /* @__PURE__ */ Kt("ComboboxRoot");
var cg = /* @__PURE__ */ Ge({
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
    var Re, Ce, ze;
    const l = e, a = n, { primitiveElement: i, currentElement: o } = jn(), { multiple: s, disabled: u, ignoreFilter: d, resetSearchTermOnSelect: r, openOnFocus: c, openOnClick: v, dir: m, resetModelValueOnClear: h, highlightOnHover: k, loop: b, unmountOnHide: w } = ma(l), S = fs(m), x = /* @__PURE__ */ El(l, "modelValue", a, {
      defaultValue: l.defaultValue ?? (s.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), C = /* @__PURE__ */ El(l, "open", a, {
      defaultValue: l.defaultOpen,
      passive: l.open === void 0
    }), D = zd({
      open: () => C.value,
      modelValue: () => x.value
    });
    let R = !1;
    async function L(ce) {
      var He, he;
      R = ce, C.value = ce, V.value = "", ce ? (await ct(), R = !1, (He = i.value) == null || He.highlightSelected(), U.value = !0, ue.value && ((he = ie.value) == null || he.focus())) : (U.value = !1, setTimeout(() => {
        !ce && l.resetSearchTermOnBlur && M.trigger();
      }, 1));
    }
    const M = /* @__PURE__ */ Ma(), U = T(!1), H = T(!1), ie = T(), ue = T(!0), pe = T(), J = z(() => {
      var ce;
      return ((ce = i.value) == null ? void 0 : ce.highlightedElement) ?? void 0;
    }), W = ug(C);
    $e([C, J], ([ce], [He]) => {
      const he = i.value;
      he && (ce ? !He && !R && !J.value && he.getItems().length && he.highlightSelected() : J.value && (he.highlightedElement = null));
    });
    const ee = T(/* @__PURE__ */ new Map()), B = T(/* @__PURE__ */ new Map()), { contains: A } = Em({ sensitivity: "base" }), V = T(""), $ = z((ce) => {
      if (!V.value || l.ignoreFilter || H.value) return {
        count: ee.value.size,
        items: (ce == null ? void 0 : ce.items) ?? /* @__PURE__ */ new Map(),
        groups: (ce == null ? void 0 : ce.groups) ?? new Set(B.value.keys())
      };
      let He = 0;
      const he = /* @__PURE__ */ new Map(), le = /* @__PURE__ */ new Set();
      for (const [fe, q] of ee.value) {
        const j = A(q, V.value);
        he.set(fe, j ? 1 : 0), j && He++;
      }
      for (const [fe, q] of B.value) for (const j of q) if (he.get(j) > 0) {
        le.add(fe);
        break;
      }
      return {
        count: He,
        items: he,
        groups: le
      };
    });
    function O() {
      const ce = l.clearValue ? l.clearValue() : null;
      return s.value ? Array.isArray(ce) ? ce : [] : ce;
    }
    const Z = xt();
    tt(() => {
      var ce, He, he;
      Z != null && Z.exposed && (Z.exposed.highlightItem = (ce = i.value) == null ? void 0 : ce.highlightItem, Z.exposed.highlightFirstItem = (He = i.value) == null ? void 0 : He.highlightFirstItem, Z.exposed.highlightSelected = (he = i.value) == null ? void 0 : he.highlightSelected);
    }), t({
      filtered: $,
      highlightedElement: J,
      highlightItem: (Re = i.value) == null ? void 0 : Re.highlightItem,
      highlightFirstItem: (Ce = i.value) == null ? void 0 : Ce.highlightFirstItem,
      highlightSelected: (ze = i.value) == null ? void 0 : ze.highlightSelected
    });
    const Ne = dg(Wm({
      modelValue: x,
      multiple: s,
      disabled: u,
      open: C,
      onOpenChange: L,
      ...W,
      contentId: "",
      isUserInputted: U,
      isVirtual: H,
      inputElement: ie,
      highlightedElement: J,
      onInputElementChange: (ce) => ie.value = ce,
      focusInputOnOpen: ue,
      triggerElement: pe,
      onTriggerElementChange: (ce) => pe.value = ce,
      parentElement: o,
      resetSearchTermOnSelect: r,
      onResetSearchTerm: M.on,
      allItems: ee,
      allGroups: B,
      filterSearch: V,
      filterState: $,
      ignoreFilter: d,
      openOnFocus: c,
      openOnClick: v,
      resetModelValueOnClear: h,
      getClearValue: O,
      unmountOnHide: w
    }, ["contentId"]));
    return Oi("combobox", Ne, l, o), (ce, He) => (f(), Q(E(rg), { scope: "combobox" }, {
      default: K(() => [F(E(Up), Qe({
        ref_key: "primitiveElement",
        ref: i
      }, ce.$attrs, {
        modelValue: E(x),
        "onUpdate:modelValue": He[0] || (He[0] = (he) => bt(x) ? x.value = he : null),
        style: { pointerEvents: E(C) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: E(S),
        multiple: E(s),
        max: l.max,
        name: e.name,
        required: e.required,
        disabled: E(u),
        "highlight-on-hover": E(k),
        loop: E(b),
        by: l.by,
        onInvalid: He[1] || (He[1] = (he) => a("invalid", he)),
        onHighlight: He[2] || (He[2] = (he) => a("highlight", he))
      }), {
        default: K(() => [qe(ce.$slots, "default", fa(ql(E(D)())))]),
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
}), fg = cg, vg = /* @__PURE__ */ Ge({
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
    const { forwardRef: t } = Bt();
    return (n, l) => (f(), Q(E(nh), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: K(() => [F(E(ht), Qe({
        ref: E(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: K(() => [qe(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), mg = vg;
const [yI, pg] = /* @__PURE__ */ Kt("ComboboxContent");
var hg = /* @__PURE__ */ Ge({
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
    const n = e, l = t, { position: a } = ma(n), i = rl(), o = Symbol("ComboboxContent");
    $e(a, (S) => i.onContentPositionChange(o, S), { immediate: !0 });
    const s = z(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: u, currentElement: d } = Bt();
    Gm(i, d), _m(i, d);
    const r = hm(n.present && n.bodyLock);
    $e([() => n.present, () => n.bodyLock], ([S, x]) => r.value = S && x), Im();
    const c = z(() => {
      if (n.position === "popper") {
        const { present: S, layerPresent: x, ...C } = n;
        return C;
      } else return {};
    }), v = Ld(c), m = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    pg({ position: a });
    const h = T(!1);
    tt(() => {
      var S;
      i.inputElement.value && (h.value = ((S = d.value) == null ? void 0 : S.contains(i.inputElement.value)) ?? !1, n.present && h.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), $e(() => n.present, async (S, x) => {
      var D, R;
      if (S) {
        !x && h.value && (await ct(), n.present && i.focusInputOnOpen.value && ((D = i.inputElement.value) == null || D.focus()));
        return;
      }
      if (!x) return;
      const C = Ct();
      !C || !((R = d.value) != null && R.contains(C)) || (await ct(), tn(i.triggerElement.value));
    }), Ot(() => {
      i.onContentUnmount(o);
      const S = Ct();
      h.value && (!S || S === document.body) && tn(i.triggerElement.value);
    });
    function k(S) {
      var D, R;
      if ((D = i.parentElement.value) != null && D.contains(S)) return !0;
      const x = S instanceof Element ? S.closest("label") : null, C = x == null ? void 0 : x.control;
      return !!C && !!((R = i.parentElement.value) != null && R.contains(C));
    }
    const b = [], w = { placed: () => i.onContentPlaced(o) };
    return (S, x) => (f(), Q(E(Bp), { "as-child": "" }, {
      default: K(() => [F(E(hp), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: x[5] || (x[5] = Ue(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: x[6] || (x[6] = Ue(() => {
        }, ["prevent"]))
      }, {
        default: K(() => [F(E(fp), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: x[0] || (x[0] = (C) => E(i).onOpenChange(!1)),
          onFocusOutside: x[1] || (x[1] = (C) => {
            k(C.target) && C.preventDefault(), l("focusOutside", C);
          }),
          onInteractOutside: x[2] || (x[2] = (C) => l("interactOutside", C)),
          onEscapeKeyDown: x[3] || (x[3] = (C) => l("escapeKeyDown", C)),
          onPointerDownOutside: x[4] || (x[4] = (C) => {
            k(C.target) && C.preventDefault(), l("pointerDownOutside", C);
          })
        }, {
          default: K(() => [(f(), Q(Si(E(a) === "popper" ? E(og) : E(ht)), Qe({
            ...S.$attrs,
            ...E(v)
          }, {
            id: E(i).contentId,
            ref: E(u),
            scope: E(a) === "popper" ? "combobox" : void 0,
            "memo-dependencies": E(a) === "popper" ? b : void 0,
            "data-state": E(i).open.value ? "open" : "closed",
            "data-empty": s.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && s.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...E(a) === "popper" ? m : {}
            }
          }, Of(E(a) === "popper" ? w : {})), {
            default: K(() => [qe(S.$slots, "default")]),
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
}), gg = hg, yg = /* @__PURE__ */ Ge({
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
    const n = e, a = Mm(n, t), { forwardRef: i } = Bt(), o = rl();
    Dd(o, es(), void 0, "content"), o.contentId || (o.contentId = sl(void 0, "reka-combobox-content"));
    const s = z(() => o.open.value || !!n.forceMount);
    return (u, d) => (f(), Q(E(vs), {
      present: e.forceMount || E(o).open.value,
      "force-mount": e.forceMount || !E(o).unmountOnHide.value
    }, {
      default: K(({ present: r }) => [Se(F(gg, Qe({
        ...E(a),
        ...u.$attrs
      }, {
        ref: E(i),
        present: E(o).unmountOnHide.value || r,
        "layer-present": (E(o).unmountOnHide.value || r) && s.value
      }), {
        default: K(() => [qe(u.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[xn, E(o).unmountOnHide.value || r]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), bg = yg;
const [dc, kg] = /* @__PURE__ */ Kt("ComboboxGroup");
var wg = /* @__PURE__ */ Ge({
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
    const t = e, n = sl(void 0, "reka-combobox-group"), l = rl(), a = z(() => l.ignoreFilter.value ? !0 : l.filterSearch.value ? l.filterState.value.groups.has(n) : !0), i = kg({
      id: n,
      labelId: ""
    });
    return tt(() => {
      l.allGroups.value.has(n) || l.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), Ot(() => {
      l.allGroups.value.delete(n);
    }), (o, s) => (f(), Q(E(Kp), Qe({
      id: E(n),
      "aria-labelledby": E(i).labelId
    }, t, { hidden: a.value ? void 0 : !0 }), {
      default: K(() => [qe(o.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), Cg = wg, Sg = /* @__PURE__ */ Ge({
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
    const n = e, l = t, a = rl(), i = jd(a), o = Pi(), { primitiveElement: s, currentElement: u } = jn(), d = /* @__PURE__ */ El(n, "modelValue", l, { passive: n.modelValue === void 0 });
    $e(() => n.focusOnOpen, (U) => a.focusInputOnOpen.value = U, { immediate: !0 }), tt(() => {
      u.value && a.onInputElementChange(u.value);
    });
    let r;
    const { isComposing: c, shouldDeferInput: v, handleCompositionStart: m, handleCompositionUpdate: h, handleCompositionEnd: k } = Rd((U) => {
      const H = U.target;
      H && (U.data !== "" || H.value !== r) && w(H.value);
    });
    function b(U) {
      c.value || (U.preventDefault(), a.open.value || a.onOpenChange(!0));
    }
    function w(U) {
      r = void 0, a.open.value ? a.filterSearch.value = U : (a.onOpenChange(!0), ct(() => {
        U && (a.filterSearch.value = U, o.highlightFirstItem());
      }));
    }
    function S(U) {
      v.value || w(U.target.value);
    }
    function x() {
      a.openOnFocus.value && !a.open.value && a.onOpenChange(!0);
    }
    function C(U) {
      var pe, J;
      if (!a.open.value) return;
      const H = U.relatedTarget;
      if (!H) return;
      const ie = (pe = a.parentElement.value) == null ? void 0 : pe.contains(H), ue = (J = document.getElementById(a.contentId)) == null ? void 0 : J.contains(H);
      !ie && !ue && requestAnimationFrame(() => {
        var B, A;
        if (!a.open.value) return;
        const W = document.activeElement;
        !((B = a.parentElement.value) != null && B.contains(W)) && !((A = document.getElementById(a.contentId)) != null && A.contains(W)) && a.onOpenChange(!1);
      });
    }
    function D() {
      a.openOnClick.value && !a.open.value && a.onOpenChange(!0);
    }
    function R() {
      const U = a.modelValue.value;
      return n.displayValue ? n.displayValue(U) : !a.multiple.value && U != null && typeof U != "object" ? U.toString() : "";
    }
    const L = z(() => {
      if (a.resetSearchTermOnSelect.value && !a.isUserInputted.value) return R();
    });
    function M(U = R()) {
      r = U, d.value = U, ct(() => {
        d.value = d.value;
      });
    }
    return a.onResetSearchTerm(() => {
      M();
    }), $e(a.modelValue, () => {
      !c.value && L.value !== void 0 && M(L.value);
    }, {
      immediate: !0,
      deep: !0
    }), $e([L, c], ([U, H]) => {
      H || U === void 0 || r === void 0 || U !== r && d.value === r && M(U);
    }), $e(a.filterState, (U, H) => {
      !a.isVirtual.value && H.count === 0 && o.highlightFirstItem();
    }), (U, H) => {
      var ie;
      return f(), Q(E(zp), {
        ref_key: "primitiveElement",
        ref: s,
        modelValue: E(d),
        "onUpdate:modelValue": H[0] || (H[0] = (ue) => bt(d) ? d.value = ue : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": E(a).open.value,
        "aria-controls": E(a).open.value ? E(i) : void 0,
        "aria-activedescendant": E(a).open.value ? (ie = E(o).highlightedElement.value) == null ? void 0 : ie.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: D,
        onInput: S,
        onKeydown: St(b, ["down", "up"]),
        onFocus: x,
        onBlur: C,
        onCompositionstart: E(m),
        onCompositionupdate: E(h),
        onCompositionend: E(k)
      }, {
        default: K(() => [qe(U.$slots, "default")]),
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
}), xg = Sg, $g = /* @__PURE__ */ Ge({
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
    const n = e, l = t, a = sl(void 0, "reka-combobox-item"), i = rl(), o = dc(null), { primitiveElement: s, currentElement: u } = jn();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const d = z(() => {
      if (i.isVirtual.value || i.ignoreFilter.value || !i.filterSearch.value) return !0;
      {
        const r = i.filterState.value.items.get(a);
        return r === void 0 ? !0 : r > 0;
      }
    });
    return tt(() => {
      var c, v, m;
      i.allItems.value.set(a, n.textValue || ((c = u.value) == null ? void 0 : c.textContent) || ((v = u.value) == null ? void 0 : v.innerText));
      const r = o == null ? void 0 : o.id;
      r && (i.allGroups.value.has(r) ? (m = i.allGroups.value.get(r)) == null || m.add(a) : i.allGroups.value.set(r, /* @__PURE__ */ new Set([a])));
    }), Ot(() => {
      var r;
      i.allItems.value.delete(a), o != null && o.id && ((r = i.allGroups.value.get(o.id)) == null || r.delete(a));
    }), (r, c) => d.value ? is([
      d.value,
      E(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(r.$attrs)
    ], () => (f(), Q(E(Xp), Qe({ key: 0 }, n, {
      id: E(a),
      ref_key: "primitiveElement",
      ref: s,
      disabled: E(i).disabled.value || e.disabled,
      onSelect: c[0] || (c[0] = (v) => {
        var m;
        l("select", v), !v.defaultPrevented && (!E(i).multiple.value && !e.disabled && !E(i).disabled.value ? (v.preventDefault(), E(i).onOpenChange(!1), E(i).modelValue.value = n.value) : E(i).multiple.value && ((m = E(i).inputElement.value) == null || m.focus()));
      })
    }), {
      default: K((v) => [qe(r.$slots, "default", fa(ql(v)), () => [Y(p(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), c, 1) : N("v-if", !0);
  }
}), Eg = $g, Ig = /* @__PURE__ */ Ge({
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
    return (n, l) => (f(), Q(E(Qp), fa(ql(t)), {
      default: K(() => [qe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Og = Ig, Ag = /* @__PURE__ */ Ge({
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
    Bt();
    const n = dc({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = sl(void 0, "reka-combobox-group-label")), Bm(n, "labelId"), (l, a) => (f(), Q(E(ht), Qe(t, { id: E(n).labelId }), {
      default: K(() => [qe(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Pg = Ag, Tg = /* @__PURE__ */ Ge({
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
    return (n, l) => (f(), Q(E(yp), fa(ql(t)), {
      default: K(() => [qe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Vg = Tg, Rg = /* @__PURE__ */ Ge({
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
    const t = e, n = Hm(), { forwardRef: l, currentElement: a } = Bt(), i = rl(), o = jd(i), s = z(() => t.disabled || i.disabled.value || !1);
    tt(() => {
      a.value && i.onTriggerElementChange(a.value);
    });
    function u(d) {
      !i.open.value || i.focusInputOnOpen.value || !i.inputElement.value || (d.preventDefault(), i.inputElement.value.focus());
    }
    return (d, r) => (f(), Q(E(ht), Qe(t, {
      ref: E(l),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": E(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": E(i).open.value,
      "aria-controls": E(i).open.value ? E(o) : void 0,
      "data-state": E(i).open.value ? "open" : "closed",
      disabled: E(Id)(s.value, t.as, t.asChild),
      "data-disabled": s.value ? "" : void 0,
      "aria-disabled": s.value ?? void 0,
      onClick: r[0] || (r[0] = (c) => E(i).onOpenChange(!E(i).open.value)),
      onKeydown: St(u, ["down", "up"])
    }), {
      default: K(() => [qe(d.$slots, "default")]),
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
}), qg = Rg;
function Mg(e) {
  const t = Ml({ nonce: T() });
  return z(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var Ng = /* @__PURE__ */ Ge({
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
    const t = e, { forwardRef: n } = Bt(), { nonce: l } = ma(t), a = Mg(l), i = rl();
    return (o, s) => (f(), y(G, null, [F(E(ht), Qe({
      ...o.$attrs,
      ...t
    }, {
      ref: E(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: E(i).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: K(() => [qe(o.$slots, "default")]),
      _: 3
    }, 16, ["style"]), F(E(ht), {
      as: "style",
      nonce: E(a)
    }, {
      default: K(() => [...s[0] || (s[0] = [Y(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), Lg = Ng;
const [Dg, bI] = /* @__PURE__ */ Kt("CheckboxGroupRoot"), [Ug, kI] = /* @__PURE__ */ Kt("FieldRoot");
var Fg = /* @__PURE__ */ Ge({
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
    return Bt(), (n, l) => (f(), Q(E(ht), Qe(t, { onMousedown: l[0] || (l[0] = (a) => {
      !a.defaultPrevented && a.detail > 1 && a.preventDefault();
    }) }), {
      default: K(() => [qe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Bg = Fg;
function xs(e) {
  return e === "indeterminate";
}
function cc(e) {
  return xs(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function fc(e, t) {
  let n = 0;
  for (const l of e) Rn(t, l) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function jg(e, t, n, l) {
  const a = e.filter((o) => !n(o)), i = t.filter((o) => !Rn(a, o));
  if (fc(e, t) !== !0) {
    const o = [...t];
    for (const s of a) {
      if (!ea(l) && o.length >= l) break;
      Rn(o, s) || o.push(s);
    }
    if (o.length !== t.length) return o;
  }
  return i;
}
function zg(e, t, n) {
  const l = e.modelValue !== void 0;
  let a = !1;
  const i = /* @__PURE__ */ El(e, "modelValue", t, {
    defaultValue: n,
    passive: !l,
    shouldEmit: () => !a
  });
  return l ? i : ($e(i, (o) => {
    a = !1, e.modelValue !== void 0 && Ye(o) !== Ye(e.modelValue) && (a = !0, i.value = e.modelValue);
  }, { flush: "post" }), z({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (o) => i.value = o
  }));
}
const [Hg, Wg] = /* @__PURE__ */ Kt("CheckboxRoot");
let Kg = 0;
var Gg = /* @__PURE__ */ Ge({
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
    const n = e, l = t, { forwardRef: a, currentElement: i } = Bt(), o = Dg(null), s = z(() => !!(o && n.parent)), u = () => !!(o != null && o.allValues.value && !n.parent), d = Rt(u() ? sl(void 0, "reka-checkbox") : void 0), r = Ug(null), c = zg(n, l, n.defaultValue ?? n.falseValue), v = z(() => {
      const B = o == null ? void 0 : o.max.value;
      if (ea(B) || s.value) return !1;
      const A = o.modelValue.value ?? [];
      return !Rn(A, n.value) && A.length >= B;
    }), m = z(() => !!(o != null && o.disabled.value || n.disabled || r != null && r.disabled.value)), h = z(() => m.value || v.value), k = { value: !!r && !o }, b = z(() => n.id ?? (k.value ? r == null ? void 0 : r.fieldId.value : d.value)), w = z(() => n.name ?? (r == null ? void 0 : r.name.value)), S = z(() => r ? n.required || r.required.value : n.required), x = z(() => Mn(c.value, n.trueValue)), C = z(() => ea(o == null ? void 0 : o.modelValue.value) ? c.value === "indeterminate" ? "indeterminate" : x.value : s.value ? fc(o.allValues.value ?? [], o.modelValue.value) : Rn(o.modelValue.value, n.value));
    function D(B) {
      if (h.value) return;
      const A = typeof B == "boolean" ? B : void 0;
      if (A !== void 0 && C.value === A) return;
      const V = A ?? C.value !== !0;
      if (ea(o == null ? void 0 : o.modelValue.value))
        c.value === "indeterminate" ? c.value = A === !1 ? n.falseValue : n.trueValue : c.value = x.value ? n.falseValue : n.trueValue;
      else {
        let $ = [...o.modelValue.value || []];
        if (s.value) {
          const O = J().filter((Ce) => Ce.disabled()), Z = (Ce) => O.some((ze) => Mn(ze.value(), Ce)), Ne = o.allValues.value ?? [], Re = jg(Ne, $, Z, o.max.value);
          if (A === !0 && Re.length <= $.length) return;
          $ = A === !1 && C.value !== !0 ? $.filter((Ce) => Z(Ce) || !Rn(Ne, Ce)) : Re;
        } else if (Rn($, n.value)) {
          const O = $.findIndex((Z) => Mn(Z, n.value));
          $.splice(O, 1);
        } else $.push(n.value);
        o.modelValue.value = $;
      }
      k.value && (r == null || r.handleControlInput({ value: V }));
    }
    k.value && $e(C, (B) => {
      r == null || r.reportControlState({ filled: B === !0 });
    });
    const R = qd(i), L = Nm(), M = es(), U = z(() => {
      var B;
      if (!M["aria-label"])
        return b.value && i.value ? (B = document.querySelector(`[for="${b.value}"]`)) == null ? void 0 : B.innerText : void 0;
    });
    function H() {
      const B = (A, V) => [A, V].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": B(M["aria-labelledby"], k.value ? r == null ? void 0 : r.labelId.value : void 0),
        "aria-describedby": B(M["aria-describedby"], r == null ? void 0 : r.describedBy.value),
        "aria-invalid": M["aria-invalid"] ?? ((r == null ? void 0 : r.invalid.value) || void 0)
      };
    }
    function ie() {
      r == null || r.handleControlFocus();
    }
    function ue() {
      k.value ? r == null || r.handleControlBlur() : r == null || r.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let pe;
    tt(() => {
      k.value && (pe = r == null ? void 0 : r.registerControl({
        id: () => b.value,
        element: () => i.value,
        getValue: () => C.value,
        required: () => n.required,
        isFilled: (B) => B === !0
      }));
    }), sn(() => pe == null ? void 0 : pe());
    function J() {
      const B = o.allValues.value ?? [];
      return [...o.items].filter((A) => Rn(B, A.value()));
    }
    const W = z(() => s.value && J().map((B) => B.id()).filter(Boolean).join(" ") || void 0);
    if (o) {
      const B = o.items, A = {
        value: () => n.value,
        disabled: () => m.value,
        id: () => b.value
      };
      let V = d.value;
      tt(() => {
        u() && B.add(A);
      }), $e(u, ($) => {
        $ ? (V ?? (V = `reka-checkbox-late-${++Kg}`), d.value = V, B.add(A)) : (d.value = void 0, B.delete(A));
      }), sn(() => B.delete(A));
    }
    const ee = Wg({
      disabled: m,
      state: C
    });
    return Oi("checkbox", ee, n, i, D), (B, A) => {
      var V, $, O;
      return f(), y(G, null, [(f(), Q(Si((V = E(o)) != null && V.rovingFocus.value ? E(o).RovingFocusItem : E(ht)), Qe({
        ...($ = E(r)) == null ? void 0 : $.dataAttributes.value,
        "aria-controls": W.value,
        ...B.$attrs,
        ...E(L),
        ...H()
      }, {
        id: b.value,
        ref: E(a),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": E(xs)(C.value) ? "mixed" : C.value,
        "aria-required": S.value,
        "aria-label": B.$attrs["aria-label"] || U.value,
        "data-state": E(cc)(C.value),
        "aria-disabled": h.value ? "true" : void 0,
        "data-disabled": m.value ? "" : void 0,
        disabled: E(Id)(m.value, n.as, n.asChild),
        focusable: (O = E(o)) != null && O.rovingFocus.value ? !m.value : void 0,
        onKeydown: St(Ue(() => {
        }, ["prevent"]), ["enter"]),
        onClick: D,
        onFocus: ie,
        onBlur: ue
      }), {
        default: K(() => [qe(B.$slots, "default", {
          modelValue: E(c),
          state: C.value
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
      ])), !E(o) && w.value && E(R) ? (f(), Q(E(Yd), Qe({
        key: 0,
        type: "checkbox",
        checked: !!C.value,
        name: w.value,
        value: e.value,
        disabled: m.value,
        required: S.value
      }, E(L)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : N("v-if", !0)], 64);
    };
  }
}), Jg = Gg, _g = /* @__PURE__ */ Ge({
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
    const { forwardRef: t } = Bt(), n = Hg();
    return (l, a) => (f(), Q(E(vs), { present: e.forceMount || E(xs)(E(n).state.value) || E(n).state.value === !0 }, {
      default: K(() => [F(E(ht), Qe({
        ref: E(t),
        "data-state": E(cc)(E(n).state.value),
        "data-disabled": E(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, l.$attrs), {
        default: K(() => [qe(l.$slots, "default")]),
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
}), Yg = _g;
function Jt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Xg = ["for"], Zg = { class: "ck-entry" }, Qg = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], ey = ["disabled"], ty = ["aria-label", "disabled"], ny = ["aria-label", "aria-multiselectable", "aria-busy", "id"], ly = ["role", "aria-label"], ay = { key: 0 }, iy = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], oy = { "aria-hidden": "true" }, sy = {
  key: 0,
  role: "status"
}, ry = {
  key: 0,
  class: "ck-chips"
}, uy = ["disabled", "aria-label", "onClick"], dy = {
  key: 1,
  "aria-live": "polite"
}, mn = {
  __name: "ComboBox",
  props: /* @__PURE__ */ mt({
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
  emits: /* @__PURE__ */ mt(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = wt(e, "modelValue"), a = t, i = ol(), o = T(), s = T(), u = T(!1), d = T(""), r = T(-1), c = z(
      () => n.multiple ? l.value ?? [] : l.value == null ? [] : [l.value]
    ), v = z(
      () => n.options.map(
        (W) => typeof W == "string" ? { value: W, label: W } : W
      )
    ), m = z(
      () => new Map(v.value.map((W) => [W.value, W.label]))
    ), h = z(
      () => v.value.map((W) => {
        const ee = n.grouped ? W.group || "سایر" : "";
        return {
          item: W,
          key: ee,
          term: Jt(W.label + " " + ee + " " + (W.keywords || ""))
        };
      })
    ), k = z(() => {
      const W = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const ee = Jt(d.value);
      for (const { item: A, key: V, term: $ } of h.value)
        $.includes(ee) && (W.has(V) || W.set(V, []), W.get(V).push(A));
      let B = 0;
      return Array.from(W, ([A, V]) => ({
        name: A,
        rows: V.map(($) => ({ ...$, index: B++ }))
      }));
    }), b = z(() => k.value.flatMap((W) => W.rows)), w = (W) => c.value.includes(W.value), S = (W) => W.disabled || !w(W) && n.multiple && n.max != null && c.value.length >= n.max, x = z(() => b.value.filter((W) => !S(W)));
    function C(W) {
      r.value = W, ct(
        () => {
          var ee, B;
          return (B = (ee = o.value) == null ? void 0 : ee.querySelector('[data-active="true"]')) == null ? void 0 : B.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function D() {
      var W;
      C(((W = x.value.find(w) || x.value[0]) == null ? void 0 : W.index) ?? -1);
    }
    $e(x, () => {
      u.value && D();
    }), $e(d, (W) => a("search", W)), $e(
      () => n.disabled,
      (W) => {
        W && H();
      }
    );
    function R() {
      s.value.focus(), u.value ? H() : U();
    }
    const L = T();
    function M() {
      if (!u.value || !L.value) return;
      const W = o.value.getBoundingClientRect(), ee = L.value, B = Math.max(W.width, 184), A = getComputedStyle(o.value).direction === "rtl" ? W.right - B : W.left, V = innerHeight - W.bottom < 190 && W.top > innerHeight - W.bottom;
      Object.assign(ee.style, {
        width: B + "px",
        left: Math.max(8, Math.min(A, innerWidth - B - 8)) + "px",
        top: V ? "auto" : W.bottom + 5 + "px",
        bottom: V ? innerHeight - W.top + 5 + "px" : "auto"
      });
    }
    $e(u, (W, ee, B) => {
      !n.navigation || !W || (M(), window.addEventListener("scroll", M, !0), window.addEventListener("resize", M), B(() => {
        window.removeEventListener("scroll", M, !0), window.removeEventListener("resize", M);
      }));
    }, { flush: "post" });
    function U() {
      n.disabled || u.value || (u.value = !0, D());
    }
    function H() {
      u.value = !1, d.value = "", r.value = -1;
    }
    function ie(W) {
      l.value = c.value.filter((ee) => ee !== W), s.value.focus();
    }
    function ue(W) {
      !W || S(W) || (n.multiple ? (w(W) ? ie(W.value) : l.value = [...c.value, W.value], d.value = "") : (n.navigation ? a("navigate", W.value) : l.value = W.value, H()), s.value.focus());
    }
    function pe(W) {
      if (W.isComposing) return;
      if (W.key === "Backspace" && n.multiple && !d.value && c.value.length) {
        W.preventDefault(), ie(c.value.at(-1));
        return;
      }
      if (W.key === "Escape" && u.value) {
        W.preventDefault(), W.stopPropagation(), H();
        return;
      }
      if (W.key === "Tab") {
        H();
        return;
      }
      if (W.key === "Enter" || !n.searchable && W.key === " ") {
        W.preventDefault(), u.value ? ue(b.value[r.value]) : U();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(W.key) || n.searchable && ["Home", "End"].includes(W.key) && d.value)
        return;
      W.preventDefault();
      const ee = x.value, B = u.value;
      if (U(), !ee.length) return;
      const A = ee.findIndex(($) => $.index === r.value), V = W.key === "Home" ? 0 : W.key === "End" ? ee.length - 1 : B ? (A + (W.key === "ArrowDown" ? 1 : -1) + ee.length) % ee.length : W.key === "ArrowUp" ? ee.length - 1 : Math.max(A, 0);
      C(ee[V].index);
    }
    function J(W) {
      var ee;
      !o.value.contains(W.target) && !((ee = o.value.closest("dialog")) != null && ee.contains(W.target)) && H();
    }
    return tt(() => document.addEventListener("pointerdown", J)), Ot(() => document.removeEventListener("pointerdown", J)), (W, ee) => (f(), y("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: o,
      onFocusout: ee[4] || (ee[4] = (B) => {
        o.value.contains(B.relatedTarget) || H();
      })
    }, [
      g("label", { for: E(i) }, p(e.label), 9, Xg),
      g("div", Zg, [
        g("input", {
          ref_key: "input",
          ref: s,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !c.value.some((B) => B != null && B !== ""),
          id: E(i),
          "aria-expanded": u.value,
          "aria-controls": E(i) + "-list",
          "aria-activedescendant": u.value && r.value >= 0 ? E(i) + "-opt" + r.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: u.value && e.searchable ? d.value : e.multiple ? "" : m.value.get(l.value) ?? l.value ?? "",
          placeholder: u.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: pe,
          onClick: U,
          onInput: ee[0] || (ee[0] = (B) => {
            U(), d.value = B.target.value;
          })
        }, null, 40, Qg),
        e.clearable && c.value.length ? (f(), y("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: ee[1] || (ee[1] = (B) => {
            l.value = e.multiple ? [] : null, H(), s.value.focus();
          })
        }, " × ", 8, ey)) : N("", !0),
        g("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": u.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: ee[2] || (ee[2] = Ue(() => {
          }, ["prevent"])),
          onClick: R
        }, [...ee[5] || (ee[5] = [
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
        ])], 40, ty)
      ]),
      Se(g("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: L,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: E(i) + "-list",
        onMousedown: ee[3] || (ee[3] = Ue(() => {
        }, ["prevent"]))
      }, [
        (f(!0), y(G, null, ve(k.value, (B) => (f(), y("div", {
          key: B.name,
          role: B.name ? "group" : void 0,
          "aria-label": B.name || void 0
        }, [
          B.name ? (f(), y("strong", ay, p(B.name), 1)) : N("", !0),
          (f(!0), y(G, null, ve(B.rows, (A) => (f(), y("div", {
            key: A.value,
            "data-value": A.value,
            role: "option",
            id: E(i) + "-opt" + A.index,
            "aria-selected": w(A),
            "aria-disabled": !!S(A),
            "data-active": r.value === A.index,
            onClick: (V) => ue(A)
          }, [
            Y(p(A.label), 1),
            g("span", oy, p(w(A) ? "✓" : ""), 1)
          ], 8, iy))), 128))
        ], 8, ly))), 128)),
        b.value.length ? N("", !0) : (f(), y("p", sy, p(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, ny), [
        [xn, u.value]
      ]),
      e.multiple && c.value.length ? (f(), y("div", ry, [
        (f(!0), y(G, null, ve(c.value, (B) => (f(), y("span", {
          class: "pill",
          key: B
        }, [
          Y(p(m.value.get(B) ?? B), 1),
          g("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (m.value.get(B) ?? B),
            onClick: (A) => ie(B)
          }, " × ", 8, uy)
        ]))), 128))
      ])) : N("", !0),
      e.multiple && e.max != null ? (f(), y("small", dy, p(c.value.length) + " از " + p(e.max) + " انتخاب شده", 1)) : N("", !0)
    ], 544));
  }
}, ot = {
  __name: "SelectBox",
  setup(e) {
    const t = T(), n = Rt([]), l = T(), a = T(""), i = T(!1), o = T(!1);
    let s = "";
    function u() {
      var h, k, b;
      const r = (h = t.value) == null ? void 0 : h.querySelector("select");
      if (!r) return;
      const c = Array.from(r.options, (w, S) => ({ label: w.label, value: S, disabled: w.disabled })), v = JSON.stringify(c);
      v !== s && (n.value = c, s = v), l.value = r.selectedIndex < 0 ? null : r.selectedIndex, i.value = r.disabled, o.value = r.required && !r.value;
      const m = r.closest("label");
      a.value = r.getAttribute("aria-label") || ((b = (k = m == null ? void 0 : m.firstChild) == null ? void 0 : k.textContent) == null ? void 0 : b.trim()) || r.name || "انتخاب";
    }
    function d(r) {
      const c = t.value.querySelector("select");
      c.selectedIndex = r, c.dispatchEvent(new Event("change", { bubbles: !0 })), ct(u);
    }
    return tt(u), tl(u), (r, c) => (f(), y("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      g("span", {
        hidden: "",
        onChange: u,
        onInvalidCapture: c[0] || (c[0] = Ue((v) => {
          var m;
          return (m = t.value.querySelector("input")) == null ? void 0 : m.focus();
        }, ["prevent"]))
      }, [
        qe(r.$slots, "default")
      ], 32),
      F(mn, {
        label: a.value,
        options: n.value,
        disabled: i.value,
        required: o.value,
        searchable: n.value.length > 6,
        "model-value": l.value,
        "onUpdate:modelValue": d
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, cy = { class: "ck-field" }, fy = ["aria-required", "id", "aria-describedby", "aria-invalid"], vy = ["value"], my = ["aria-required", "id", "aria-describedby", "aria-invalid"], py = ["aria-required", "id", "aria-describedby", "aria-invalid"], hy = ["id"], gy = { key: 1 }, Da = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ mt({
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
    const t = wt(e, "modelValue"), n = ol();
    return (l, a) => (f(), y("div", cy, [
      F(E(Bg), { for: E(n) }, {
        default: K(() => [
          Y(p(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (f(), Q(ot, { key: 0 }, {
        default: K(() => [
          Se(g("select", Qe(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: E(n),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": E(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (f(!0), y(G, null, ve(e.options, (i) => (f(), y("option", {
              key: i,
              value: i
            }, p(i), 9, vy))), 128))
          ], 16, fy), [
            [vt, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Se((f(), y("textarea", Qe({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: E(n),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": E(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, my)), [
        [Xe, t.value]
      ]) : Se((f(), y("input", Qe({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: E(n),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": E(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, py)), [
        [os, t.value]
      ]),
      qe(l.$slots, "action", { id: E(n) }),
      Se(g("small", {
        id: E(n) + "-hint",
        class: rt({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        !e.error && e.help ? qe(l.$slots, "hintIcon", { key: 0 }) : N("", !0),
        Y(p(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (f(), y("span", gy, p(String(t.value ?? "").length) + " از " + p(l.$attrs.maxlength) + " نویسه", 1)) : N("", !0)
      ], 10, hy), [
        [xn, e.error || e.help || e.counter]
      ])
    ]));
  }
}), yy = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], by = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, it = {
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
    return (t, n) => (f(), y("button", {
      type: e.type,
      class: rt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (f(), y("span", by)) : qe(t.$slots, "icon", { key: 1 }),
      qe(t.$slots, "default")
    ], 10, yy));
  }
}, ky = ["width", "height"], wy = ["innerHTML"], Cy = ["href"], De = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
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
      E(t) ? (f(), y("g", {
        key: 0,
        innerHTML: E(t)[e.name]
      }, null, 8, wy)) : (f(), y("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Cy))
    ], 8, ky));
  }
}, Mi = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ mt({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = wt(e, "modelValue"), n = T(!1);
    return $e(t, (l) => {
      l || (n.value = !1);
    }), (l, a) => (f(), Q(Da, Qe({
      modelValue: t.value,
      "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i)
    }, l.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: K(({ id: i }) => [
        F(it, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: a[0] || (a[0] = (o) => n.value = !n.value)
        }, {
          default: K(() => [
            F(De, {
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
}), Sy = {
  key: 0,
  class: "lab-caption"
}, xy = ["disabled", "onClick"], $y = ["disabled"], Ey = { key: 0 }, Iy = { key: 1 }, Oy = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, Br = {
  __name: "ComboBox",
  props: /* @__PURE__ */ mt({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: Boolean,
    multiple: Boolean,
    grouped: Boolean,
    clearable: Boolean,
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: "انتخاب کنید" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ mt(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = T(), a = T(!1), i = T(!1);
    tt(() => {
      var b, w, S, x;
      a.value = !!((w = (b = l.value) == null ? void 0 : b.$el) != null && w.closest(".page-size")), i.value = !!((x = (S = l.value) == null ? void 0 : S.$el) != null && x.closest("dialog"));
    });
    const o = wt(e, "modelValue"), s = t, u = T(""), d = z(
      () => n.options.map(
        (b) => typeof b == "string" ? { label: b, value: b } : b
      )
    ), r = z(
      () => n.multiple ? o.value ?? [] : [o.value]
    ), c = z(() => {
      const b = /* @__PURE__ */ new Map();
      for (const w of d.value) {
        if (!Jt(w.label).includes(Jt(u.value))) continue;
        const S = n.grouped ? w.group || "سایر" : "";
        b.has(S) || b.set(S, []), b.get(S).push(w);
      }
      return Array.from(b);
    });
    function v(b) {
      var w;
      return ((w = d.value.find((S) => S.value === b)) == null ? void 0 : w.label) ?? "";
    }
    function m(b) {
      n.navigation ? s("navigate", b) : o.value = b, u.value = "";
    }
    function h(b) {
      u.value = b, s("search", b);
    }
    function k() {
      n.multiple && !u.value && m(r.value.slice(0, -1));
    }
    return (b, w) => (f(), y(G, null, [
      e.showLabel ? (f(), y("span", Sy, p(e.label), 1)) : N("", !0),
      F(E(fg), {
        class: "lab-combo",
        multiple: e.multiple,
        "model-value": o.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": m,
        "onUpdate:open": w[2] || (w[2] = (S) => !S && h(""))
      }, {
        default: K(() => [
          F(E(mg), {
            ref_key: "anchor",
            ref: l,
            class: "lab-anchor"
          }, {
            default: K(() => [
              e.multiple ? (f(!0), y(G, { key: 0 }, ve(r.value, (S) => (f(), y("button", {
                key: S,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Ue((x) => m(r.value.filter((C) => C !== S)), ["stop"])
              }, p(v(S)) + " × ", 9, xy))), 128)) : N("", !0),
              F(E(xg), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : v,
                placeholder: e.multiple && r.value.length ? "" : e.placeholder,
                onInput: w[0] || (w[0] = (S) => h(S.target.value)),
                onKeydown: St(k, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && r.value.some((S) => S != null) ? (f(), y("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: w[1] || (w[1] = Ue((S) => m(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, $y)) : N("", !0),
              F(E(qg), { "aria-label": "گزینه‌ها" }, {
                default: K(() => [
                  F(De, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          F(E(Vg), { disabled: i.value }, {
            default: K(() => [
              F(E(bg), {
                class: rt(["lab-popup lab-options", { "lab-page-options": a.value }]),
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: K(() => [
                  F(E(Lg), null, {
                    default: K(() => [
                      e.loading ? (f(), y("p", Ey, "در حال بارگذاری…")) : c.value.length ? (f(!0), y(G, { key: 2 }, ve(c.value, ([S, x]) => (f(), Q(E(Cg), { key: S }, {
                        default: K(() => [
                          S ? (f(), Q(E(Pg), { key: 0 }, {
                            default: K(() => [
                              Y(p(S), 1)
                            ]),
                            _: 2
                          }, 1024)) : N("", !0),
                          (f(!0), y(G, null, ve(x, (C) => (f(), Q(E(Eg), {
                            key: C.value,
                            value: C.value,
                            disabled: C.disabled || !!(e.multiple && e.max && r.value.length >= e.max && !r.value.includes(C.value))
                          }, {
                            default: K(() => [
                              e.multiple ? (f(), y("span", Oy, [
                                F(E(Jg), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": r.value.includes(C.value)
                                }, {
                                  default: K(() => [
                                    F(E(Yg), null, {
                                      default: K(() => [
                                        F(De, {
                                          name: "check",
                                          size: 14
                                        })
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["model-value"])
                              ])) : N("", !0),
                              Y(" " + p(C.label), 1),
                              !a.value && !e.multiple ? (f(), Q(E(Og), { key: 1 }, {
                                default: K(() => [
                                  F(De, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : N("", !0)
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))), 128))
                        ]),
                        _: 2
                      }, 1024))), 128)) : (f(), y("p", Iy, "نتیجه‌ای پیدا نشد"))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      }, 8, ["multiple", "model-value", "disabled"])
    ], 64));
  }
}, Ay = { class: "setup-bar" }, Py = { class: "setup-heading" }, Ty = { class: "setup-grid" }, Vy = { class: "lab-caption" }, Ry = { class: "setup-product" }, qy = { class: "setup-grid" }, My = { class: "setup-grid" }, Ny = {
  key: 0,
  role: "alert"
}, Ly = {
  __name: "Setup",
  props: ["busy", "error"],
  emits: ["install"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = T("fa"), i = T("IRT"), o = T(""), s = T(""), u = T(""), d = T(""), r = T(localStorage.getItem("admin-theme") === "dark"), c = (S, x) => a.value === "fa" ? S : x, v = T(!1), m = (S) => new TextEncoder().encode(S).length, h = z(
      () => !o.value.trim() || m(o.value.trim()) > 250
    ), k = z(
      () => d.value.length < 12 || m(d.value) > 256
    );
    In(() => {
      document.documentElement.lang = a.value, document.documentElement.dir = c("rtl", "ltr"), document.body.classList.toggle("dark", r.value), document.title = c("نصب کاروانک", "Install Carvanak");
    });
    function b() {
      r.value = !r.value, localStorage.setItem("admin-theme", r.value ? "dark" : "light");
    }
    function w(S) {
      if (n.busy) return;
      v.value = !0;
      const x = S.currentTarget;
      if (h.value) return x.elements.Name.focus();
      if (k.value) return x.elements.Password.focus();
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
    return (S, x) => (f(), y(G, null, [
      (f(), Q(ki, { to: "body > header" }, [
        g("div", Ay, [
          g("strong", null, p(c("کاروانک", "Carvanak")), 1),
          g("b", null, p(c("نصب فروشگاه", "Store setup")), 1),
          F(it, {
            variant: "outline",
            size: "sm",
            "icon-label": c("تغییر روشنایی", "Toggle theme"),
            "aria-pressed": r.value,
            onClick: b
          }, {
            default: K(() => [
              F(De, {
                name: r.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ]),
            _: 1
          }, 8, ["icon-label", "aria-pressed"])
        ])
      ])),
      g("form", {
        class: "setup-form",
        onSubmit: Ue(w, ["prevent"])
      }, [
        g("div", Py, [
          g("h1", null, p(c("فروشگاه‌تان را بسازید", "Create your store")), 1),
          g("p", null, p(c(
            "برای شروع، مشخصات فروشگاه و مدیر اصلی را وارد کنید.",
            "Enter your store details and the owner’s credentials."
          )), 1)
        ]),
        g("section", null, [
          g("h2", null, [
            F(De, { name: "store" }),
            Y(p(c("مشخصات فروشگاه", "Store details")), 1)
          ]),
          g("div", Ty, [
            F(Da, {
              modelValue: o.value,
              "onUpdate:modelValue": x[0] || (x[0] = (C) => o.value = C),
              name: "Name",
              required: "",
              autocomplete: "organization",
              label: c("نام فروشگاه", "Store name"),
              error: v.value && h.value ? c(
                "نام معتبر و کوتاه‌تری وارد کنید.",
                "Enter a valid, shorter name."
              ) : ""
            }, null, 8, ["modelValue", "label", "error"]),
            g("div", null, [
              F(Br, {
                "show-label": "",
                modelValue: a.value,
                "onUpdate:modelValue": x[1] || (x[1] = (C) => a.value = C),
                label: c("زبان", "Language"),
                options: [
                  { value: "fa", label: "فارسی" },
                  { value: "en", label: "English" }
                ]
              }, null, 8, ["modelValue", "label"])
            ]),
            g("div", null, [
              F(Br, {
                "show-label": "",
                modelValue: i.value,
                "onUpdate:modelValue": x[2] || (x[2] = (C) => i.value = C),
                label: c("واحد نمایش", "Display currency"),
                options: [
                  { value: "IRT", label: c("تومان", "Toman") },
                  { value: "IRR", label: c("ریال", "Rial") }
                ]
              }, null, 8, ["modelValue", "label", "options"])
            ]),
            g("div", null, [
              g("span", Vy, p(c("نوع فروشگاه", "Store type")), 1),
              g("div", Ry, [
                F(De, {
                  name: "package",
                  size: 16
                }),
                Y(p(c("کالای فیزیکی", "Physical goods")), 1)
              ])
            ])
          ])
        ]),
        g("section", null, [
          g("h2", null, [
            F(De, { name: "user-round" }),
            Y(p(c("مدیر فروشگاه", "Store owner")), 1)
          ]),
          g("div", qy, [
            F(Da, {
              modelValue: u.value,
              "onUpdate:modelValue": x[3] || (x[3] = (C) => u.value = C),
              name: "Email",
              dir: "ltr",
              type: "email",
              maxlength: "254",
              required: "",
              autocomplete: "username",
              label: c("ایمیل مدیر", "Admin email")
            }, null, 8, ["modelValue", "label"]),
            F(Mi, {
              modelValue: d.value,
              "onUpdate:modelValue": x[4] || (x[4] = (C) => d.value = C),
              name: "Password",
              "show-label": c("نمایش رمز عبور", "Show password"),
              required: "",
              autocomplete: "new-password",
              label: c("رمز عبور", "Password"),
              help: c("حداقل ۱۲ نویسه", "At least 12 characters"),
              error: v.value && k.value ? c(
                "حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت وارد کنید.",
                "Use 12 characters or more, up to 256 bytes."
              ) : ""
            }, null, 8, ["modelValue", "show-label", "label", "help", "error"])
          ])
        ]),
        g("section", null, [
          g("h2", null, [
            F(De, { name: "shield-check" }),
            Y(p(c("تأیید نصب", "Verify installation")), 1)
          ]),
          g("div", My, [
            F(Da, {
              modelValue: s.value,
              "onUpdate:modelValue": x[5] || (x[5] = (C) => s.value = C),
              name: "Code",
              help: c("کد یک‌بارمصرف را از فایل ⁦setup.key⁩ در پوشهٔ داده‌های سرور بردارید.", "Copy the single-use code from setup.key in the server data directory."),
              required: "",
              dir: "ltr",
              autocomplete: "off",
              type: "password",
              label: c("کد نصب", "Setup code"),
              error: v.value && !s.value.trim() ? c("کد نصب را وارد کنید.", "Enter the setup code.") : ""
            }, {
              hintIcon: K(() => [
                F(De, {
                  name: "info",
                  size: 14
                })
              ]),
              _: 1
            }, 8, ["modelValue", "help", "label", "error"])
          ])
        ]),
        g("footer", null, [
          e.error ? (f(), y("span", Ny, p(e.error), 1)) : N("", !0),
          F(it, {
            type: "submit",
            size: "sm",
            busy: e.busy
          }, {
            default: K(() => [
              Y(p(c("ساخت فروشگاه", "Create store")), 1),
              F(De, {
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
}, Dy = ["aria-labelledby"], Uy = { class: "between" }, Fy = ["id"], un = {
  __name: "Overlay",
  props: /* @__PURE__ */ mt({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = wt(e, "modelValue"), n = T(), l = ol();
    let a;
    return sn(() => {
      var i;
      (i = n.value) != null && i.open && n.value.close();
    }), $e(
      [t, n],
      ([i, o]) => {
        o && (i && !o.open ? (a = document.activeElement, o.showModal()) : !i && o.open && o.close());
      },
      { flush: "post" }
    ), (i, o) => (f(), y("dialog", {
      ref_key: "el",
      ref: n,
      class: rt(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": E(l),
      onClose: o[2] || (o[2] = (s) => {
        var u;
        t.value = !1, (u = E(a)) == null || u.focus();
      }),
      onClick: o[3] || (o[3] = Ue((s) => n.value.close(), ["self"]))
    }, [
      g("div", null, [
        g("div", Uy, [
          g("h2", { id: E(l) }, p(e.title), 9, Fy),
          g("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: o[0] || (o[0] = Ue((s) => n.value.close(), ["stop"])),
            onMousedown: o[1] || (o[1] = Ue(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        qe(i.$slots, "default")
      ])
    ], 42, Dy));
  }
}, By = ["aria-label"], jy = { key: 0 }, zy = {
  key: 0,
  role: "alert"
}, Hy = { key: 1 }, Wy = { key: 2 }, Ky = {
  key: 3,
  class: "notice-list"
}, Gy = ["disabled", "onClick"], Jy = { dir: "auto" }, _y = { key: 0 }, Yy = { dir: "auto" }, Xy = ["href"], Zy = {
  key: 1,
  role: "status"
}, Qy = {
  key: 2,
  role: "alert"
}, eb = ["disabled"], jr = "/admin/api/me/notices", tb = {
  __name: "NoticeMenu",
  props: ["pages", "t", "locale"],
  setup(e) {
    const t = [
      { key: "reviews", title: e.t("دیدگاه", "Review"), path: "/checkout/api/moderation" },
      { key: "ratings", title: e.t("امتیاز", "Rating"), path: "/checkout/api/ratings/pending" }
    ].filter((L) => e.pages.has(L.key)), n = T(), l = T(), a = T(!1), i = T(), o = T(), s = T([]), u = T(/* @__PURE__ */ new Set()), d = T(!1), r = T(!1), c = T(""), v = T(!1), m = z(() => s.value.filter((L) => !u.value.has(L.key)).length), h = (L) => L.toLocaleString(e.locale);
    let k = 0, b = 0;
    async function w(L) {
      const M = await fetch(L, { cache: "no-store" });
      if (!M.ok) throw Error();
      return M.json();
    }
    async function S(L, M = !1) {
      const U = await w(L.path + (M ? "?authors=1&item=" : ""));
      return (U.reviews || U).map((H, ie) => {
        var ue, pe;
        return {
          source: L,
          key: L.key + "/" + H.id,
          id: H.id,
          author: H.author,
          item: H.item || (H.kind === "product" ? H.key : ""),
          name: (pe = (ue = U.items) == null ? void 0 : ue[ie]) == null ? void 0 : pe.name,
          text: L.key === "reviews" ? H.text : H.stars ? h(H.stars) + e.t(" از ۵", " / 5") : ""
        };
      });
    }
    async function x() {
      const L = ++k;
      try {
        const [M, U] = await Promise.all([w(jr), Promise.all(t.map((H) => S(H)))]);
        if (L !== k) return;
        s.value = U.flat(), u.value = /* @__PURE__ */ new Set([...u.value, ...M]), r.value = !0, d.value = !1;
      } catch {
        L === k && (d.value = !0);
      }
    }
    async function C(L) {
      if (!(v.value || u.value.has(L.key))) {
        v.value = !0;
        try {
          if ((await fetch(jr, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: [L.key] }) })).status !== 204) throw Error();
          u.value.add(L.key), i.value === L && (c.value = "");
        } catch {
          i.value === L && (c.value = e.t("خواندن ثبت نشد.", "Read status was not saved."));
        } finally {
          v.value = !1;
        }
      }
    }
    async function D(L) {
      var U, H, ie, ue;
      const M = ++b;
      n.value.open = !1, l.value.focus(), i.value = null, c.value = "", a.value = !0;
      try {
        const pe = (await S(L.source, !0)).find((J) => J.key === L.key);
        if (!(pe != null && pe.text)) throw Error();
        if (M !== b || !a.value) return;
        if (pe.item && !pe.name) {
          const J = await w("/api/v1/catalog/variants?preview=" + encodeURIComponent(pe.item)).catch(() => null);
          pe.name = (H = (U = J == null ? void 0 : J.rows) == null ? void 0 : U.find((W) => W.item.id === pe.item)) == null ? void 0 : H.item.title;
        }
        if (M !== b || !a.value) return;
        i.value = pe, await ct(), await new Promise((J) => requestAnimationFrame(() => requestAnimationFrame(J))), M === b && a.value && ((ie = o.value) != null && ie.getClientRects().length) && ((ue = o.value.closest("dialog")) != null && ue.open) && await C(i.value);
      } catch {
        M === b && (c.value = e.t("این اعلان در دسترس نیست.", "Notification unavailable."));
      }
    }
    function R(L) {
      n.value.contains(L.target) || (n.value.open = !1);
    }
    return tt(() => {
      x(), document.addEventListener("pointerdown", R);
      for (const L of t) window.addEventListener(L.key + "-count", x);
    }), Ot(() => {
      k++, b++, document.removeEventListener("pointerdown", R);
      for (const L of t) window.removeEventListener(L.key + "-count", x);
    }), (L, M) => {
      var U;
      return f(), y(G, null, [
        g("details", {
          ref_key: "menu",
          ref: n,
          class: "head-queue",
          onToggle: M[1] || (M[1] = (H) => n.value.open && x()),
          onKeydown: M[2] || (M[2] = St((H) => {
            n.value.open = !1, l.value.focus();
          }, ["esc"]))
        }, [
          g("summary", {
            ref_key: "bell",
            ref: l,
            class: "head-icon",
            "aria-label": e.t("اعلان‌ها", "Notifications") + (r.value && !d.value ? " · " + h(m.value) + e.t(" جدید", " new") : "")
          }, [
            M[6] || (M[6] = g("svg", { "aria-hidden": "true" }, [
              g("use", { href: "/assets/navigation.svg#bell" })
            ], -1)),
            r.value && !d.value && m.value ? (f(), y("small", jy, p(h(m.value)), 1)) : N("", !0)
          ], 8, By),
          g("div", null, [
            g("strong", null, p(e.t("اعلان‌ها", "Notifications")), 1),
            d.value ? (f(), y("p", zy, [
              Y(p(e.t("دریافت اعلان‌ها ناموفق بود.", "Could not load notifications.")) + " ", 1),
              g("button", { onClick: x }, p(e.t("تلاش دوباره", "Retry")), 1)
            ])) : r.value ? s.value.length ? (f(), y("div", Ky, [
              (f(!0), y(G, null, ve(s.value, (H) => (f(), y("button", {
                key: H.key,
                class: rt(["notice-row", { pending: !u.value.has(H.key) }]),
                disabled: v.value,
                onClick: (ie) => D(H)
              }, [
                g("span", null, p(H.source.title) + " " + p(H.name || H.author || ""), 1),
                g("small", null, p(u.value.has(H.key) ? e.t("خوانده شده", "Read") : e.t("جدید", "New")), 1),
                g("bdi", Jy, p(H.text), 1)
              ], 10, Gy))), 128))
            ])) : (f(), y("p", Wy, p(e.t("اعلانی در انتظار بررسی نیست.", "No pending notifications.")), 1)) : (f(), y("p", Hy, p(e.t("در حال دریافت…", "Loading…")), 1)),
            e.pages.has("messages") ? (f(), y("a", {
              key: 4,
              href: "#messages",
              onClick: M[0] || (M[0] = (H) => n.value.open = !1)
            }, p(e.t("مدیریت اعلان‌ها", "Manage notifications")), 1)) : N("", !0)
          ])
        ], 544),
        (f(), Q(ki, { to: "body" }, [
          F(un, {
            modelValue: a.value,
            "onUpdate:modelValue": M[5] || (M[5] = (H) => a.value = H),
            class: "notice-detail",
            title: ((U = i.value) == null ? void 0 : U.source.title) || e.t("اعلان", "Notification")
          }, {
            default: K(() => [
              i.value ? (f(), y("div", {
                key: 0,
                class: "notice-content",
                ref_key: "content",
                ref: o
              }, [
                i.value.author || i.value.name ? (f(), y("strong", _y, p([i.value.author, i.value.name].filter(Boolean).join(" · ")), 1)) : N("", !0),
                g("p", Yy, p(i.value.text), 1),
                g("a", {
                  href: "#" + i.value.source.key + (i.value.item ? "?item=" + encodeURIComponent(i.value.item) : ""),
                  onClick: M[3] || (M[3] = (H) => a.value = !1)
                }, p(e.t("رفتن به صف بررسی", "Open moderation queue")), 9, Xy)
              ], 512)) : c.value ? N("", !0) : (f(), y("p", Zy, p(e.t("در حال دریافت…", "Loading…")), 1)),
              c.value ? (f(), y("p", Qy, [
                Y(p(c.value) + " ", 1),
                i.value ? (f(), y("button", {
                  key: 0,
                  disabled: v.value,
                  onClick: M[4] || (M[4] = (H) => C(i.value))
                }, p(e.t("ثبت دوباره", "Retry")), 9, eb)) : N("", !0)
              ])) : N("", !0)
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]))
      ], 64);
    };
  }
};
function nb() {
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
      var k;
      if (!o.isConnected) return l();
      e.textContent = s, e.hidden = !1;
      const r = o.getBoundingClientRect(), c = e.offsetWidth, v = e.offsetHeight;
      let m = r.left + (r.width - c) / 2, h = r.top - v - 8;
      if (u) {
        const b = u.getBoundingClientRect();
        m = u.matches(":dir(rtl)") ? b.left - c - 8 : b.right + 8;
        const w = (k = document.querySelector("body > header")) == null ? void 0 : k.getBoundingClientRect();
        h = Math.max(r.top + (r.height - v) / 2, ((w == null ? void 0 : w.bottom) ?? 0) + 4);
      } else o.closest(".workbar") ? (m = r.left > c + 8 ? r.left - c - 8 : r.right + 8, h = r.top + (r.height - v) / 2) : h < 6 && (h = r.bottom + 8);
      e.style.left = Math.max(6, Math.min(m, innerWidth - c - 6)) + "px", e.style.top = Math.max(6, Math.min(h, innerHeight - v - 6)) + "px";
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
const lb = {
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
}, vc = {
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
}, zr = {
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
}, zt = (e, t) => t(lb[e] || vc[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), ab = {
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
function ib(e, t, n, l, a, i) {
  var s, u;
  const o = [];
  for (const [d, r] of Object.entries(e.paths))
    if (!(d === "/admin/api/ticket-assignees" || d.includes("/Me/") || d.startsWith("/my-") || d.includes("WalletTopUps") && t !== "order" || d.includes("/Debug/") || d.includes("/Callback/") || d.startsWith("/callback/")) && !(t === "wishlist" && d !== "/admin/api/popular-wishes") && !(t === "identity" && !d.startsWith("/admin/api/sessions")) && !(t === "catalog" && !d.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && d !== "/checkout/api/moderation" || t === "ratings" && d !== "/checkout/api/ratings/pending") && !(t === "notification" && d !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(d)) && !(t === "integration" && !d.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(d)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(d) || !a && d.startsWith("/signing-keys/"))))
      for (const [c, v] of Object.entries(r)) {
        if (!l && c !== "get") continue;
        const m = d.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((D) => !D.startsWith("{")), h = m[0], k = m.at(-1), b = {
          get: d.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[c], w = n(
          ab[d] || (zr[k] ? (["keys", "Preferences"].includes(k) ? b + " " : "") + zr[k] : m.length > 1 ? b + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[k] || k) : b) + " " + (vc[h] || { api: "فروشگاه", media: "رسانه" }[h] || h),
          c.toUpperCase() + " · " + m.join(" / ")
        ), S = ((s = v.requestBody) == null ? void 0 : s.content) || {};
        let x = Ro(e, ((u = S["application/json"]) == null ? void 0 : u.schema) || {});
        if (d === "/attributions/record" && t === "referral") {
          const { purchaseId: D, code: R } = x.properties;
          x = { type: "object", properties: { purchaseId: D, code: R }, required: ["purchaseId", "code"] };
        }
        const C = (v.parameters || []).filter(
          (D) => ["path", "query"].includes(D.in) && !(d === "/tickets/search" && D.name === "preview")
        );
        o.push({
          title: w,
          method: c,
          path: d,
          resource: h,
          params: C,
          schema: x,
          binary: !!v.requestBody && !S["application/json"],
          key: c + " " + d
        });
      }
  return o;
}
function Ro(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function ii(e) {
  return Array.isArray(e) ? e.map(ii) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, n]) => [t, ii(n)])
  ) : e;
}
async function et(e, t = "get", n) {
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
const ob = ["aria-label", "disabled"], sb = ["src"], rb = { class: "portrait-editor" }, ub = ["src"], db = ["disabled"], cb = ["disabled"], fb = ["value"], vb = ["value"], mb = {
  key: 0,
  role: "alert"
}, pb = ["disabled"], no = "/admin/api/me", hb = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = T(), n = T({}), l = T(!1), a = T(!1), i = T("");
    async function o() {
      i.value = "";
      try {
        t.value = await et(no);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    }
    tt(o);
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
        const h = v.getContext("2d");
        h.fillStyle = "#fff", h.fillRect(0, 0, 256, 256), h.drawImage(c, (c.width - m) / 2, (c.height - m) / 2, m, m, 0, 0, 256, 256), n.value.portrait = v.toDataURL("image/jpeg", 0.88).split(",")[1];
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
          n.value.portrait !== t.value.portrait && (d.portrait = n.value.portrait), await et(no, "put", d), t.value = await et(no), l.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (d, r) => {
      var c, v;
      return f(), y(G, null, [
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
          }, null, 8, sb)) : (f(), Q(De, {
            key: 1,
            class: "staff-placeholder",
            name: "user-round",
            size: 24
          })),
          g("span", null, p(!t.value && i.value ? e.t("تلاش دوباره", "Retry") : e.t("نمایهٔ من", "My profile")), 1)
        ], 8, ob),
        F(un, {
          modelValue: l.value,
          "onUpdate:modelValue": r[5] || (r[5] = (m) => l.value = m),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: K(() => [
            g("form", {
              class: "staff-card-form",
              onSubmit: Ue(u, ["prevent"])
            }, [
              g("div", rb, [
                n.value.portrait ? (f(), y("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + n.value.portrait,
                  alt: ""
                }, null, 8, ub)) : (f(), Q(De, {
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
                }, p(e.t("انتخاب عکس", "Choose photo")), 9, db),
                n.value.portrait ? (f(), y("button", {
                  key: 2,
                  type: "button",
                  disabled: a.value,
                  onClick: r[2] || (r[2] = (m) => n.value.portrait = "")
                }, p(e.t("حذف عکس", "Remove photo")), 9, cb)) : N("", !0)
              ]),
              g("label", null, [
                Y(p(e.t("ایمیل ورود", "Sign-in email")), 1),
                g("input", {
                  type: "email",
                  dir: "ltr",
                  readonly: "",
                  value: n.value.email
                }, null, 8, fb)
              ]),
              g("label", null, [
                Y(p(e.t("نقش", "Role")), 1),
                g("input", {
                  readonly: "",
                  value: e.owner ? e.t("مالک", "Owner") : n.value.role
                }, null, 8, vb)
              ]),
              g("label", null, [
                Y(p(e.t("نام و نام خانوادگی", "Full name")), 1),
                Se(g("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (m) => n.value.name = m),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [Xe, n.value.name]
                ])
              ]),
              g("label", null, [
                Y(p(e.t("شماره تماس", "Phone")), 1),
                Se(g("input", {
                  "onUpdate:modelValue": r[4] || (r[4] = (m) => n.value.phone = m),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [Xe, n.value.phone]
                ])
              ]),
              i.value ? (f(), y("p", mb, p(i.value), 1)) : N("", !0),
              g("button", { disabled: a.value }, p(e.t("ذخیره", "Save")), 9, pb)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function gb(e, t, n) {
  const l = e.closest(".admin-search"), a = document.createElement("div"), i = document.createElement("div"), o = document.createElement("div");
  a.className = "workspace-results", a.hidden = !0, i.id = "workspace-options", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", n("بخش‌های مدیریت", "Workspaces")), o.className = "search-empty", o.setAttribute("role", "status"), a.append(i, o), l.append(a), e.setAttribute("role", "combobox"), e.setAttribute("aria-autocomplete", "list"), e.setAttribute("aria-expanded", "false"), e.setAttribute("aria-controls", i.id);
  const s = t.map((k) => {
    var x, C, D;
    const b = k.textContent.trim(), w = ((D = (C = (x = k.closest("details")) == null ? void 0 : x.querySelector("summary")) == null ? void 0 : C.firstChild) == null ? void 0 : D.textContent) || "", S = k.hash === "#support" ? "تیکت ticket" : k.hash === "#payments" ? "کیف پول wallet" : "";
    return { link: k, title: b, group: w, terms: [b, w, k.hash.slice(1), S].map(Jt) };
  });
  let u = -1, d = [];
  function r() {
    u = -1, a.hidden = !0, e.removeAttribute("aria-activedescendant"), e.setAttribute("aria-expanded", "false");
  }
  function c() {
    e.value = "", r();
  }
  function v(k) {
    var w;
    if (!d.length) return;
    (w = i.children[u]) == null || w.setAttribute("aria-selected", "false"), u = (k + d.length) % d.length;
    const b = i.children[u];
    b.setAttribute("aria-selected", "true"), e.setAttribute("aria-activedescendant", b.id), b.scrollIntoView({ block: "nearest" });
  }
  function m(k) {
    var w;
    const b = (w = d[k]) == null ? void 0 : w.link;
    b && (c(), b.click(), e.blur());
  }
  function h() {
    const k = Jt(e.value);
    if (!k) return r();
    d = s.filter((b) => b.terms.some((w) => w.includes(k))).sort((b, w) => Number(w.terms[0].includes(k)) - Number(b.terms[0].includes(k))), i.replaceChildren(), u = -1, e.removeAttribute("aria-activedescendant"), d.forEach(({ title: b, group: w }, S) => {
      const x = document.createElement("div");
      if (x.id = "workspace-option-" + S, x.setAttribute("role", "option"), x.setAttribute("aria-selected", "false"), x.textContent = b, w) {
        const C = document.createElement("small");
        C.textContent = w, x.append(C);
      }
      x.onclick = () => m(S), i.append(x);
    }), o.hidden = d.length > 0, o.textContent = d.length ? "" : n("بخشی پیدا نشد. نام کوتاه‌تری بنویسید.", "No match. Try a shorter name."), a.hidden = !1, a.scrollTop = 0, e.setAttribute("aria-expanded", "true"), v(0);
  }
  a.onmousedown = (k) => k.preventDefault(), e.addEventListener("input", h), e.addEventListener("focus", h), e.addEventListener("blur", r), e.addEventListener("keydown", (k) => {
    if (!k.isComposing) {
      if (k.key === "Escape") {
        k.preventDefault(), c();
        return;
      }
      a.hidden || (k.key === "Enter" && (k.preventDefault(), m(u)), (k.key === "ArrowDown" || k.key === "ArrowUp") && (k.preventDefault(), v(u + (k.key === "ArrowDown" ? 1 : -1))));
    }
  });
  for (const k of t) k.addEventListener("click", c);
}
const yb = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function bb(e, t, n, l) {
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
  for (const [d, r, c] of [...yb, ["سایر", "Other", ""]]) {
    const v = [...o].filter((S) => !c || c.split(" ").includes(S.hash.slice(1)));
    if (!v.length) continue;
    const m = document.createElement("details"), h = document.createElement("summary");
    m.dataset.group = r, h.textContent = n(d, r);
    const k = document.createElement("small");
    k.className = "nav-count", k.textContent = v.length.toLocaleString(document.documentElement.lang), h.append(k), m.append(h);
    const b = /* @__PURE__ */ new Map(), w = { catalog: n("کاتالوگ", "Catalog"), customer: n("مشتریان", "Customers"), identity: n("هویت", "Identity"), content: n("محتوا", "Content") };
    for (const S of v) {
      const x = S.dataset.module || "";
      if (r === "Locations" || !w[x] || v.filter((C) => C.dataset.module === x).length < 2) {
        m.append(S);
        continue;
      }
      if (!b.has(x)) {
        const C = document.createElement("details"), D = document.createElement("summary");
        C.dataset.group = r + "-" + x;
        const R = document.createElement("span");
        R.textContent = w[x], R.className = "branch-title", D.append(R), C.append(D), m.append(C), b.set(x, C), i.push(C), C.open = s[C.dataset.group] ?? !0, s[C.dataset.group] = C.open, D.addEventListener("click", () => {
          s[C.dataset.group] = !C.open, u();
        });
      }
      b.get(x).append(S);
    }
    for (const S of v) o.delete(S);
    m.open = s[r] ?? i.length === 0, s[r] = m.open, h.addEventListener("click", () => {
      s[r] = !m.open, u();
    }), i.push(m), e.append(m);
  }
  return gb(t, a, n), function(r) {
    var c;
    for (const v of a)
      if (v.hash === r) {
        v.setAttribute("aria-current", "page");
        const m = v.closest("details");
        if (m) {
          m.open = !0;
          const h = (c = m.parentElement) == null ? void 0 : c.closest("details");
          h && (h.open = !0);
        }
        e.clientHeight && (e.scrollTop += v.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else v.removeAttribute("aria-current");
  };
}
const kb = { class: "dt-photo" }, wb = ["src", "alt"], Hr = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = T(!1);
    return $e(
      () => t.src,
      () => n.value = !1
    ), (l, a) => (f(), y("span", kb, [
      e.src && !n.value ? (f(), y("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => n.value = !0)
      }, null, 40, wb)) : (f(), Q(De, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function Cb(e, t, { search: n = "", filters: l = {}, sort: a = [], locale: i = "fa" }) {
  const o = Jt(n), s = t.filter((c) => c.searchable !== !1), u = [];
  for (const { key: c, type: v } of t) {
    const m = l[c];
    if (m != null) {
      if (v === "number" || v === "date") {
        const h = v === "number" ? (k) => Number(
          String(k).replace(/[۰-۹٠-٩]/g, (b) => b.charCodeAt(0) & 15)
        ) : String;
        for (const k of ["min", "max"]) {
          if (m[k] == null || m[k] === "") continue;
          const b = h(m[k]);
          u.push(
            (w) => w[c] != null && w[c] !== "" && (k === "min" ? h(w[c]) >= b : h(w[c]) <= b)
          );
        }
      } else if (Array.isArray(m)) {
        if (m.length) {
          const h = new Set(m);
          u.push((k) => h.has(k[c]));
        }
      } else if (Jt(m)) {
        const h = Jt(m);
        u.push((k) => Jt(k[c]).includes(h));
      }
    }
  }
  const d = o || u.length ? e.filter(
    (c) => u.every((v) => v(c)) && (!o || s.some((v) => Jt(c[v.key]).includes(o)))
  ) : e;
  if (!a.length) return d;
  const r = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return d.slice().sort((c, v) => {
    for (const { key: m, desc: h } of a) {
      const k = c[m], b = v[m];
      if (k == null && b == null) continue;
      if (k == null || b == null) return k == null ? 1 : -1;
      const w = typeof k == "number" && typeof b == "number" ? k - b : r(k, b);
      if (w) return h ? -w : w;
    }
    return 0;
  });
}
function Sb(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function xb(e, t, n) {
  const l = e.find((i) => i.key === t), a = n ? e.slice() : [];
  return l ? l.desc ? a.filter((i) => i.key !== t) : n ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function $b(e, t) {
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
function zl(e, t = {}) {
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
const $s = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: l }) => {
  var a;
  return we("span", { class: "pill", "data-tone": e }, [
    (a = n.default) == null ? void 0 : a.call(n),
    t && we(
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
$s.props = ["tone", "removeLabel"];
$s.emits = ["remove"];
const ul = ({ tone: e = "info", toast: t }, { slots: n, emit: l }) => {
  var a;
  return we(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = n.default) == null ? void 0 : a.call(n),
      t && we(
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
ul.props = { tone: String, toast: Boolean };
ul.emits = ["dismiss"];
const qo = ({ skeleton: e, label: t = "در حال بارگذاری" }) => we("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  we("span", { class: e ? "ck-hidden" : "ck-spin" }),
  we("span", { class: e ? "ck-hidden" : "" }, t)
]);
qo.props = { skeleton: Boolean, label: String };
const Es = ({ title: e }, { slots: t }) => {
  var n, l;
  return we("div", { class: "ck-empty" }, [
    (n = t.icon) == null ? void 0 : n.call(t),
    we("h3", e),
    (l = t.default) == null ? void 0 : l.call(t)
  ]);
};
Es.props = ["title"];
const ba = ({ modelValue: e, total: t, edges: n, label: l = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const o = (u, d) => we(
    "button",
    {
      type: "button",
      "aria-label": d || (a === "fa" ? "صفحهٔ " : "Page ") + u.toLocaleString(a),
      disabled: u < 1 || u > t || n && !!d && u === e,
      "aria-current": !d && e === u ? "page" : void 0,
      onClick: () => i("update:modelValue", u)
    },
    d ? we("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(d) === (a === "fa") ? "rotate(180deg)" : "none" } }, [we("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(d) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : u.toLocaleString(a)
  ), s = Math.max(1, Math.min(e - 1, t - 2));
  return we("nav", { class: "ck-pages", "aria-label": l }, [
    n && o(1, a === "fa" ? "اول" : "First"),
    o(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (u, d) => o(s + d)),
    o(e + 1, a === "fa" ? "بعدی" : "Next"),
    n && o(t, a === "fa" ? "آخر" : "Last")
  ]);
};
ba.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
ba.emits = ["update:modelValue"];
const Eb = ["aria-label", "placeholder", "onKeydown"], Ib = ["aria-label"], Ob = {
  __name: "SearchBox",
  props: /* @__PURE__ */ mt({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = wt(e, "modelValue"), l = T(n.value), a = T();
    let i;
    $e(n, (d) => {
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
      qe(d.$slots, "default"),
      Se(g("input", {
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
          St(Ue(o, ["prevent"]), ["enter"]),
          St(Ue(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Eb), [
        [Xe, l.value]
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
      ])], 8, Ib)) : N("", !0)
    ]));
  }
}, Dn = 864e5, Ab = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), Pb = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), hl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function Ni(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    Ab.formatToParts(e * Dn).map((a) => [a.type, Number(a.value)])
  );
  return { year: l, month: t, date: n };
}
const Mo = (e) => new Date(e * Dn).toISOString().slice(0, 10), Oa = (e) => Date.parse(e + "T00:00:00Z") / Dn;
function lo() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Dn;
}
function Tb(e) {
  const { year: t, month: n, date: l } = Ni(e);
  return hl(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function Li(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / Dn;
  return n - Ni(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Wr = Li(1200), Kr = Li(1600) - 1, ao = (e) => (e % 7 + 12) % 7;
function mc(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Vb(e) {
  const t = mc(e);
  if (!t) return null;
  const [n, l, a] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || a < 1 || a > 31) return null;
  const i = Li(n, l) + a - 1;
  return Ni(i).month === l ? i : null;
}
const Rb = { months: Pb, parts: Ni, start: Li, display: Tb, parse: Vb }, pc = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Dn);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Dn;
  },
  display(e) {
    return hl(Mo(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = mc(e);
    if (!t) return null;
    const [n, l, a] = t;
    if (n < 1e3 || l < 1 || l > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(n, l - 1, a) / Dn;
    return pc.parts(i).month === l ? i : null;
  }
}, qb = { class: "ck-field" }, Mb = ["for"], Nb = { class: "ck-date" }, Lb = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Db = ["aria-label", "disabled"], Ub = ["id"], Fb = ["aria-label"], Bb = { class: "between" }, jb = { class: "ck-month" }, zb = ["disabled"], Hb = ["value"], Wb = ["value", "disabled"], Kb = ["value"], Gb = ["value"], Jb = ["disabled"], _b = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Yb = { class: "ck-actions" }, Xb = ["disabled"], oi = {
  __name: "DatePicker",
  props: /* @__PURE__ */ mt({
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
    const t = e, n = z(
      () => t.calendar === "gregory" ? pc : Rb
    ), l = (A) => n.value.parts(A), a = (A, V) => n.value.start(A, V), i = (A) => n.value.display(A), o = (A) => n.value.parse(A), s = z(() => n.value.months), u = wt(e, "modelValue"), d = ol(), r = T(), c = T(), v = T(""), m = T(""), h = T(lo()), k = T(lo()), b = z(
      () => t.min ? Math.max(Wr, Oa(t.min)) : Wr
    ), w = z(
      () => t.max ? Math.min(Kr, Oa(t.max)) : Kr
    ), S = z(() => u.value ? Oa(u.value) : null), x = z(() => l(h.value)), C = z(() => a(x.value.year, x.value.month)), D = z(
      () => x.value.month === 12 ? a(x.value.year + 1) : a(x.value.year, x.value.month + 1)
    ), R = z(
      () => Array.from(
        { length: Math.max(0, l(w.value).year - l(b.value).year + 1) },
        (A, V) => l(b.value).year + V
      )
    );
    function L(A) {
      return A >= b.value && A <= w.value;
    }
    function M(A = "") {
      var V;
      m.value = A, (V = c.value) == null || V.setCustomValidity(A);
    }
    function U(A) {
      M(
        A == null ? v.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : L(A) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    $e(
      [u, c, n],
      ([A]) => {
        const V = A ? Oa(A) : null;
        v.value = V === null ? "" : Number.isFinite(V) ? i(V) : A, A ? U(V) : M();
      },
      { immediate: !0 }
    ), $e([b, w], () => U(o(v.value)));
    function H() {
      const A = o(v.value);
      U(A), m.value || (u.value = A === null ? "" : Mo(A), A !== null && (v.value = i(A)));
    }
    function ie(A) {
      L(A) && (u.value = Mo(A), v.value = i(A), M(), r.value.close());
    }
    function ue() {
      v.value = "", u.value = "", M(), r.value.close(), c.value.focus();
    }
    function pe(A, V = !0) {
      h.value = Math.max(b.value, Math.min(w.value, A)), V && ct(() => {
        var $;
        return ($ = r.value.querySelector('[tabindex="0"]')) == null ? void 0 : $.focus();
      });
    }
    function J() {
      k.value = lo(), r.value.showModal(), pe(Number.isFinite(S.value) ? S.value : k.value);
    }
    function W(A, V, $ = !1) {
      const O = V === 12 ? a(A + 1) : a(A, V + 1);
      pe(Math.min(a(A, V) + x.value.date - 1, O - 1), $);
    }
    function ee(A, V = !1) {
      const { year: $, month: O } = l(A > 0 ? D.value : C.value - 1);
      W($, O, V);
    }
    function B(A) {
      const V = h.value, $ = getComputedStyle(r.value).direction === "rtl", O = {
        ArrowLeft: $ ? 1 : -1,
        ArrowRight: $ ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -ao(V),
        End: 6 - ao(V)
      }[A.key];
      if (O !== void 0) pe(V + O);
      else if (["PageUp", "PageDown"].includes(A.key)) {
        const Z = A.key === "PageUp" ? -1 : 1;
        A.shiftKey ? W(x.value.year + Z, x.value.month, !0) : ee(Z, !0);
      } else return;
      A.preventDefault();
    }
    return (A, V) => (f(), y("div", qb, [
      g("label", { for: E(d) }, p(e.label), 9, Mb),
      g("div", Nb, [
        Se(g("input", {
          ref_key: "input",
          ref: c,
          id: E(d),
          "onUpdate:modelValue": V[0] || (V[0] = ($) => v.value = $),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!m.value,
          "aria-describedby": E(d) + "hint",
          onInput: V[1] || (V[1] = ($) => M()),
          onInvalid: V[2] || (V[2] = ($) => U(o(v.value))),
          onBlur: H,
          onKeydown: [
            St(Ue(H, ["prevent"]), ["enter"]),
            St(Ue(J, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Lb), [
          [Xe, v.value]
        ]),
        g("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || b.value > w.value,
          onClick: J
        }, [...V[10] || (V[10] = [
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
        ])], 8, Db)
      ]),
      g("small", {
        id: E(d) + "hint",
        "aria-live": "polite",
        class: rt({ "ck-error": m.value })
      }, p(m.value || "سال / ماه / روز"), 11, Ub),
      g("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: r,
        "aria-label": "انتخاب " + e.label,
        onClick: V[9] || (V[9] = Ue(($) => r.value.close(), ["self"]))
      }, [
        g("div", null, [
          g("div", Bb, [
            g("strong", null, p(e.label), 1),
            g("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: V[3] || (V[3] = ($) => r.value.close())
            }, " × ")
          ]),
          g("div", jb, [
            g("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: C.value <= b.value,
              onClick: V[4] || (V[4] = ($) => ee(-1))
            }, " ‹ ", 8, zb),
            F(ot, null, {
              default: K(() => [
                g("select", {
                  "aria-label": "ماه",
                  value: x.value.month,
                  onChange: V[5] || (V[5] = ($) => W(x.value.year, +$.target.value))
                }, [
                  (f(!0), y(G, null, ve(s.value, ($, O) => (f(), y("option", {
                    key: $,
                    value: O + 1,
                    disabled: O + 1 < (x.value.year === l(b.value).year ? l(b.value).month : 1) || O + 1 > (x.value.year === l(w.value).year ? l(w.value).month : 12)
                  }, p($), 9, Wb))), 128))
                ], 40, Hb)
              ]),
              _: 1
            }),
            F(ot, null, {
              default: K(() => [
                g("select", {
                  "aria-label": "سال",
                  value: x.value.year,
                  onChange: V[6] || (V[6] = ($) => W(+$.target.value, x.value.month))
                }, [
                  (f(!0), y(G, null, ve(R.value, ($) => (f(), y("option", {
                    key: $,
                    value: $
                  }, p(E(hl)($)), 9, Gb))), 128))
                ], 40, Kb)
              ]),
              _: 1
            }),
            g("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: D.value > w.value,
              onClick: V[7] || (V[7] = ($) => ee(1))
            }, " › ", 8, Jb)
          ]),
          g("div", {
            class: "ck-grid",
            onKeydown: B
          }, [
            (f(), y(G, null, ve(["ش", "ی", "د", "س", "چ", "پ", "ج"], ($) => g("small", { key: $ }, p($), 1)), 64)),
            (f(!0), y(G, null, ve(E(ao)(C.value), ($) => (f(), y("span", {
              key: "pad" + $
            }))), 128)),
            (f(!0), y(G, null, ve(D.value - C.value, ($) => (f(), y("button", {
              type: "button",
              key: $,
              "aria-label": E(hl)($) + " " + s.value[x.value.month - 1] + " " + E(hl)(x.value.year),
              tabindex: C.value + $ - 1 === h.value ? 0 : -1,
              disabled: !L(C.value + $ - 1),
              "aria-current": C.value + $ - 1 === k.value ? "date" : void 0,
              "aria-pressed": C.value + $ - 1 === S.value,
              onClick: (O) => ie(C.value + $ - 1)
            }, p(E(hl)($)), 9, _b))), 128))
          ], 32),
          g("div", Yb, [
            g("button", {
              type: "button",
              disabled: !L(k.value),
              onClick: V[8] || (V[8] = ($) => ie(k.value))
            }, " امروز", 8, Xb),
            e.required ? N("", !0) : (f(), y("button", {
              key: 0,
              type: "button",
              onClick: ue
            }, " پاک کردن "))
          ])
        ])
      ], 8, Fb)
    ]));
  }
}, Zb = { class: "ck-field" }, Qb = ["for"], e1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], t1 = ["value"], n1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], l1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], a1 = ["id"], i1 = { key: 0 }, dt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ mt({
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
    const t = wt(e, "modelValue"), n = ol();
    return (l, a) => (f(), y("div", Zb, [
      g("label", { for: E(n) }, p(e.label), 9, Qb),
      e.options ? (f(), Q(ot, { key: 0 }, {
        default: K(() => [
          Se(g("select", Qe(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: E(n),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": E(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (f(!0), y(G, null, ve(e.options, (i) => (f(), y("option", {
              key: i,
              value: i
            }, p(i), 9, t1))), 128))
          ], 16, e1), [
            [vt, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Se((f(), y("textarea", Qe({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: E(n),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": E(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, n1)), [
        [Xe, t.value]
      ]) : Se((f(), y("input", Qe({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: E(n),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": E(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, l1)), [
        [os, t.value]
      ]),
      g("small", {
        id: E(n) + "-hint",
        class: rt({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        Y(p(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (f(), y("span", i1, p(String(t.value ?? "").length) + " از " + p(l.$attrs.maxlength) + " نویسه", 1)) : N("", !0)
      ], 10, a1)
    ]));
  }
}), o1 = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, s1 = { key: 1 }, r1 = { class: "row" }, u1 = {
  __name: "TableFilters",
  props: /* @__PURE__ */ mt({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ mt(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = wt(e, "modelValue"), a = t, i = T({});
    $e(l, (s) => {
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
    return (s, u) => l.value ? (f(), y("div", o1, [
      l.value ? (f(), y("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Ue(o, ["prevent"])
      }, [
        (f(!0), y(G, null, ve(e.columns, (d) => (f(), y(G, {
          key: d.key
        }, [
          d.options ? (f(), Q(mn, {
            key: 0,
            modelValue: i.value[d.key],
            "onUpdate:modelValue": (r) => i.value[d.key] = r,
            label: d.label,
            options: d.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : d.type === "date" || d.type === "number" ? (f(), y("fieldset", s1, [
            g("legend", null, p(d.label), 1),
            d.type === "date" ? (f(), y(G, { key: 0 }, [
              F(oi, {
                label: "از تاریخ",
                modelValue: i.value[d.key].min,
                "onUpdate:modelValue": (r) => i.value[d.key].min = r
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              F(oi, {
                label: "تا تاریخ",
                min: i.value[d.key].min,
                modelValue: i.value[d.key].max,
                "onUpdate:modelValue": (r) => i.value[d.key].max = r
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (f(), y(G, { key: 1 }, [
              F(dt, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[d.key].min,
                "onUpdate:modelValue": (r) => i.value[d.key].min = r
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              F(dt, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[d.key].min,
                modelValue: i.value[d.key].max,
                "onUpdate:modelValue": (r) => i.value[d.key].max = r
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (f(), Q(dt, {
            key: 2,
            label: d.label,
            modelValue: i.value[d.key],
            "onUpdate:modelValue": (r) => i.value[d.key] = r
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        g("div", r1, [
          F(it, { type: "submit" }, {
            default: K(() => [...u[1] || (u[1] = [
              Y("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          F(it, {
            variant: "ghost",
            onClick: u[0] || (u[0] = (d) => {
              a("apply", {}), l.value = !1;
            })
          }, {
            default: K(() => [...u[2] || (u[2] = [
              Y("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : N("", !0)
    ])) : N("", !0);
  }
}, d1 = ["data-view", "data-density"], c1 = { class: "dt-head" }, f1 = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, v1 = ["title", "aria-label", "aria-pressed", "onClick"], m1 = {
  key: 0,
  class: "dt-tools dt-primary"
}, p1 = { key: 0 }, h1 = ["aria-expanded"], g1 = {
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, y1 = { class: "dt-form" }, b1 = { key: 0 }, k1 = { key: 1 }, w1 = ["checked", "disabled", "onChange"], C1 = ["aria-pressed", "aria-label", "onClick"], S1 = ["disabled", "aria-label", "onClick"], x1 = ["disabled", "aria-label", "onClick"], $1 = { key: 2 }, E1 = {
  key: 3,
  class: "dt-tools"
}, I1 = ["onClick"], O1 = {
  key: 4,
  class: "dt-tools dt-selection"
}, A1 = {
  key: 5,
  class: "dt-cardtools"
}, P1 = { key: 0 }, T1 = ["disabled", "checked", "indeterminate"], V1 = ["value"], R1 = ["onClick"], q1 = {
  key: 6,
  class: "dt-records"
}, M1 = ["onClick"], N1 = { class: "dt-record-top" }, L1 = ["type", "name", "aria-label", "checked", "onChange"], D1 = { class: "dt-record-title" }, U1 = ["aria-expanded", "onClick"], F1 = {
  key: 1,
  class: "dt-description"
}, B1 = ["aria-label", "aria-busy"], j1 = ["aria-label"], z1 = {
  key: 0,
  style: { width: "48px" }
}, H1 = {
  key: 1,
  style: { width: "48px" }
}, W1 = {
  key: 0,
  scope: "col"
}, K1 = ["disabled", "checked", "indeterminate"], G1 = {
  key: 1,
  class: "ck-hidden"
}, J1 = {
  key: 1,
  scope: "col"
}, _1 = ["aria-sort"], Y1 = ["onClick", "title"], X1 = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], Z1 = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, Q1 = { key: 0 }, e0 = ["onClick"], t0 = { key: 0 }, n0 = ["type", "name", "aria-label", "checked", "onChange"], l0 = { key: 1 }, a0 = ["aria-label", "aria-expanded", "onClick"], i0 = {
  key: 2,
  class: "dt-actions"
}, o0 = { class: "record-actions" }, s0 = { key: 0 }, r0 = ["colspan"], u0 = { class: "dt-message" }, d0 = {
  key: 9,
  class: "dt-message"
}, c0 = {
  key: 10,
  class: "dt-message"
}, f0 = {
  key: 11,
  class: "dt-foot"
}, v0 = {
  key: 0,
  class: "page-size"
}, m0 = ["value"], p0 = { "aria-live": "polite" }, dl = {
  __name: "DataTable",
  props: /* @__PURE__ */ mt({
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
  emits: /* @__PURE__ */ mt(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const n = e, l = t;
    function a(ne, P) {
      var I;
      !ne.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((I = window.getSelection()) != null && I.toString()) && l("open", P);
    }
    const i = wt(e, "selected"), o = z(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...n.features
    })), s = T(!1), u = ol(), d = T(1), r = T(n.sizes[0]), c = T(""), v = T({}), m = T([]), h = T(/* @__PURE__ */ new Set()), k = T(!1), b = T(!1), w = Rt({ rows: [], total: 0 }), S = T(!1), x = T(!1), C = T(0), D = z(() => n.loading || S.value), R = z(
      () => n.error || (x.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), L = (ne) => ne.toLocaleString(n.locale), M = (ne) => ne[n.rowKey], U = z(
      () => n.columns.filter((ne) => ne.filterable !== !1)
    ), H = z((ne) => {
      const P = {
        locale: n.locale,
        search: o.value.search ? c.value : "",
        sort: o.value.sort ? m.value : [],
        filters: o.value.filters ? { ...v.value } : {}
      };
      return ne && ne.search === P.search && ne.locale === P.locale && JSON.stringify(ne.sort) === JSON.stringify(P.sort) && JSON.stringify(ne.filters) === JSON.stringify(P.filters) ? ne : P;
    }), ie = z(() => [...n.sizes].sort((ne, P) => ne - P)), ue = z(() => o.value.pagination ? r.value : 0);
    $e(
      [H, ue],
      () => {
        d.value = 1, h.value.clear();
      },
      { flush: "sync" }
    ), $e(
      () => n.sizes,
      (ne) => {
        ne.includes(r.value) || (r.value = ne[0]);
      }
    ), $e(
      () => o.value.selection,
      () => i.value = []
    ), $e(
      () => o.value.multiSort,
      (ne) => {
        ne || (m.value = m.value.slice(0, 1));
      }
    );
    const pe = z(
      () => n.loadPage ? w.value.rows : Cb(n.rows, n.columns, H.value)
    ), J = z(
      () => n.loadPage ? w.value.total : pe.value.length
    ), W = z(
      () => ue.value ? Math.max(1, Math.ceil(J.value / ue.value)) : 1
    );
    $e([d], () => h.value.clear()), $e(W, (ne) => {
      d.value > ne && (d.value = ne);
    });
    const ee = z(
      () => n.loadPage ? pe.value : Sb(pe.value, d.value, ue.value)
    );
    $e(ee, (ne) => l("visible", ne), { immediate: !0 }), $e(
      [() => n.loadPage, H, d, ue, C],
      async ([ne, P, I, X], Ee, xe) => {
        if (S.value = !1, x.value = !1, !ne) return;
        const Ze = new AbortController();
        xe(() => Ze.abort()), S.value = !0;
        try {
          const lt = await ne(
            {
              ...P,
              sort: JSON.parse(JSON.stringify(P.sort)),
              filters: JSON.parse(JSON.stringify(P.filters)),
              page: I,
              size: X
            },
            Ze.signal
          );
          if (Ze.signal.aborted) return;
          if (!Array.isArray(lt.rows) || !Number.isSafeInteger(lt.total) || lt.total < 0)
            throw Error("Invalid page");
          w.value = lt, l("loaded", lt.total);
        } catch (lt) {
          Ze.signal.aborted || (x.value = !0, l("load-error", lt));
        } finally {
          Ze.signal.aborted || (S.value = !1);
        }
      },
      { immediate: !0 }
    );
    function B() {
      C.value++, l("retry");
    }
    const A = z(() => new Set(i.value)), V = z(
      () => ee.value.filter((ne) => A.value.has(M(ne))).length
    );
    function $(ne) {
      const P = new Set(i.value);
      for (const I of ee.value)
        ne ? P.add(M(I)) : P.delete(M(I));
      i.value = [...P];
    }
    function O(ne, P) {
      const I = M(ne);
      i.value = o.value.selection === "single" ? [I] : P ? [...i.value, I] : i.value.filter((X) => X !== I);
    }
    function Z(ne) {
      h.value.has(ne) ? h.value.delete(ne) : h.value.add(ne);
    }
    const Ne = z(
      () => n.storageKey && o.value.persist ? "ck:table:1:" + n.storageKey : null
    ), Re = T(!0);
    function Ce() {
      try {
        return Ne.value ? JSON.parse(localStorage.getItem(Ne.value)) : null;
      } catch {
        return Re.value = !1, null;
      }
    }
    const ze = Ce();
    n.sizes.includes(ze == null ? void 0 : ze.size) && (r.value = ze.size);
    const ce = T(zl(n.columns, ze));
    $e(Ne, () => {
      Re.value = !0;
      const ne = Ce();
      ce.value = zl(n.columns, ne), r.value = n.sizes.includes(ne == null ? void 0 : ne.size) ? ne.size : n.sizes[0];
    }), $e(
      () => n.columns,
      (ne) => ce.value = zl(ne, ce.value)
    );
    const He = T(!1);
    $e(
      [ce, r, He],
      ([ne, P, I]) => {
        if (Ne.value && !I)
          try {
            localStorage.setItem(Ne.value, JSON.stringify({ ...ne, size: P })), Re.value = !0;
          } catch {
            Re.value = !1;
          }
      },
      { deep: !0 }
    );
    const he = z(
      () => ["density", "hide", "reorder", "pin"].some((ne) => o.value[ne])
    ), le = z(() => new Map(n.columns.map((ne) => [ne.key, ne]))), fe = z(() => o.value.pin ? ce.value.pin : null), q = z(() => (o.value.reorder ? ce.value.order : [...le.value.keys()]).filter((P) => !o.value.hide || !ce.value.hidden.includes(P)).map((P) => le.value.get(P)).sort((P, I) => +(I.key === fe.value) - +(P.key === fe.value))), j = z(
      () => +!!o.value.selection + +!!o.value.details + +!!o.value.actions
    ), _ = z(() => {
      const ne = o.value.reorder ? ce.value.order : [...le.value.keys()];
      return fe.value ? [fe.value, ...ne.filter((P) => P !== fe.value)] : ne;
    });
    function de(ne, P) {
      const I = [..._.value];
      !I[ne + P] || I[ne] === fe.value || I[ne + P] === fe.value || (I.splice(ne + P, 0, ...I.splice(ne, 1)), ce.value.order = I);
    }
    function ae(ne) {
      ne.some((P) => le.value.has(P)) && (ce.value.hidden = ce.value.order.filter((P) => !ne.includes(P)), ce.value.hidden.includes(fe.value) && (ce.value.pin = null));
    }
    function oe() {
      ce.value = zl(n.columns), r.value = n.sizes[0];
    }
    function ke(ne, P) {
      const I = ce.value.order;
      I.splice(ne + P, 0, ...I.splice(ne, 1));
    }
    function ye(ne) {
      return o.value.resize ? ce.value.widths[ne.key] : ne.width || 150;
    }
    function ge(ne, P) {
      ce.value.widths[ne.key] = Math.max(100, Math.min(600, P));
    }
    function se(ne) {
      return getComputedStyle(ne).direction === "rtl";
    }
    function Te(ne, P) {
      const I = ne.currentTarget, X = se(I) ? -1 : 1, Ee = ye(P), xe = ne.clientX;
      I.setPointerCapture(ne.pointerId), He.value = !0, I.onpointermove = (Ze) => ge(P, Ee + X * (Ze.clientX - xe)), I.onlostpointercapture = () => {
        I.onpointermove = null, He.value = !1;
      };
    }
    function be(ne) {
      return H.value.sort.find((P) => P.key === ne.key);
    }
    function Ve() {
      m.value = [];
    }
    function Oe(ne, P) {
      m.value = xb(
        m.value,
        ne.key,
        o.value.multiSort && (P.shiftKey || s.value)
      );
    }
    function te() {
      const ne = $b(
        n.loadPage ? ee.value : pe.value,
        q.value.filter((I) => I.exportable !== !1)
      ), P = document.createElement("a");
      P.href = URL.createObjectURL(
        new Blob([ne], { type: "text/csv;charset=utf-8" })
      ), P.download = n.title + ".csv", P.click(), setTimeout(() => URL.revokeObjectURL(P.href), 1e3);
    }
    const me = T(), re = T(!1), Ae = T(""), Ie = T(!1), Be = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, _e = z(
      () => n.views.includes(Ae.value) ? Ae.value : re.value && n.views.includes("cards") ? "cards" : n.views[0] || "table"
    );
    let st;
    tt(() => {
      n.views.length > 1 && (st = new ResizeObserver(
        ([ne]) => re.value = ne.contentRect.width < 580
      ), st.observe(me.value));
    }), Ot(() => st == null ? void 0 : st.disconnect());
    const kt = z(() => n.imageKey && o.value.images !== !1), Le = T("");
    return (ne, P) => (f(), y("section", {
      ref_key: "host",
      ref: me,
      class: rt(["dt", { "dt-more": Ie.value }]),
      "data-view": _e.value,
      "data-density": o.value.density ? ce.value.density : "normal"
    }, [
      g("div", c1, [
        g("h2", null, [
          Y(p(e.title) + " ", 1),
          g("small", null, p(L(J.value)), 1)
        ]),
        e.views.length > 1 ? (f(), y("div", f1, [
          (f(!0), y(G, null, ve(e.views, (I) => (f(), y("button", {
            type: "button",
            key: I,
            title: Be[I][0],
            "aria-label": Be[I][0],
            "aria-pressed": _e.value === I,
            onClick: (X) => Ae.value = I
          }, [
            F(De, {
              name: Be[I][1],
              size: 17
            }, null, 8, ["name"]),
            g("span", null, p(Be[I][0]), 1)
          ], 8, v1))), 128))
        ])) : N("", !0),
        o.value.sort && o.value.multiSort && _e.value === "table" ? qe(ne.$slots, "sortTools", {
          key: 1,
          clear: Ve,
          orders: H.value.sort
        }) : N("", !0),
        qe(ne.$slots, "toolbar")
      ]),
      o.value.search || o.value.filters || he.value || o.value.csv || o.value.multiSort && o.value.sort ? (f(), y("div", m1, [
        o.value.search ? (f(), Q(Ob, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: c.value,
          "onUpdate:modelValue": P[0] || (P[0] = (I) => c.value = I),
          label: "جست‌وجو در " + e.title
        }, {
          default: K(() => [
            F(De, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : N("", !0),
        o.value.filters ? (f(), Q(it, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": b.value,
          onClick: P[1] || (P[1] = (I) => {
            b.value = !b.value, k.value = !1, Ie.value = !1;
          })
        }, {
          default: K(() => [
            F(De, {
              name: "funnel",
              size: 16
            }),
            P[19] || (P[19] = Y("فیلتر ", -1)),
            Object.keys(v.value).length ? (f(), y("span", p1, p(L(Object.keys(v.value).length)), 1)) : N("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : N("", !0),
        he.value || o.value.csv || o.value.sort && o.value.multiSort ? (f(), y("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Ie.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: P[2] || (P[2] = (I) => {
            Ie.value = !Ie.value, k.value = !1, b.value = !1;
          })
        }, [
          F(De, { name: "ellipsis" })
        ], 8, h1)) : N("", !0),
        o.value.sort && o.value.multiSort && !ne.$slots.sortTools ? Se((f(), Q(it, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: P[3] || (P[3] = (I) => s.value = !s.value)
        }, {
          default: K(() => [
            F(De, {
              name: "list-filter",
              size: 16
            }),
            P[20] || (P[20] = Y("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [xn, Ie.value]
        ]) : N("", !0),
        he.value ? Se((f(), Q(it, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": k.value,
          onClick: P[4] || (P[4] = (I) => {
            k.value = !k.value, b.value = !1;
          })
        }, {
          default: K(() => [
            F(De, {
              name: "sliders-horizontal",
              size: 16
            }),
            P[21] || (P[21] = Y("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [xn, Ie.value]
        ]) : N("", !0),
        o.value.csv ? Se((f(), Q(it, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: D.value || !!R.value || !ee.value.length,
          onClick: te
        }, {
          default: K(() => [
            F(De, {
              name: "download",
              size: 16
            }),
            Y(p(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [xn, Ie.value]
        ]) : N("", !0)
      ])) : N("", !0),
      o.value.filters ? (f(), Q(u1, {
        key: 1,
        modelValue: b.value,
        "onUpdate:modelValue": P[5] || (P[5] = (I) => b.value = I),
        columns: U.value,
        filters: v.value,
        onApply: P[6] || (P[6] = (I) => v.value = I)
      }, null, 8, ["modelValue", "columns", "filters"])) : N("", !0),
      k.value ? qe(ne.$slots, "displaySettings", {
        key: 2,
        pinned: fe.value,
        ordered: _.value,
        shown: q.value.map((I) => I.key),
        choose: ae,
        prefs: ce.value,
        features: o.value,
        move: de,
        reset: oe,
        saved: Re.value,
        close: () => k.value = !1
      }, () => [
        g("div", g1, [
          g("div", y1, [
            o.value.density ? (f(), y("label", b1, [
              P[23] || (P[23] = Y("تراکم ردیف‌ها ", -1)),
              F(ot, null, {
                default: K(() => [
                  Se(g("select", {
                    "onUpdate:modelValue": P[7] || (P[7] = (I) => ce.value.density = I)
                  }, [...P[22] || (P[22] = [
                    g("option", { value: "compact" }, "فشرده", -1),
                    g("option", { value: "normal" }, "معمولی", -1),
                    g("option", { value: "comfortable" }, "باز", -1)
                  ])], 512), [
                    [vt, ce.value.density]
                  ])
                ]),
                _: 1
              })
            ])) : N("", !0),
            o.value.pin ? (f(), y("p", k1, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : N("", !0),
            (f(!0), y(G, null, ve(ce.value.order, (I, X) => {
              var Ee, xe;
              return f(), y("div", {
                class: "dt-config",
                key: I
              }, [
                g("label", null, [
                  o.value.hide ? (f(), y("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !ce.value.hidden.includes(I),
                    disabled: q.value.length === 1 && q.value[0].key === I,
                    onChange: (Ze) => ce.value.hidden = Ze.target.checked ? ce.value.hidden.filter((lt) => lt !== I) : [...ce.value.hidden, I]
                  }, null, 40, w1)) : N("", !0),
                  Y(p((Ee = le.value.get(I)) == null ? void 0 : Ee.label), 1)
                ]),
                o.value.pin ? (f(), y("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": ce.value.pin === I,
                  "aria-label": "ثابت کردن " + ((xe = le.value.get(I)) == null ? void 0 : xe.label),
                  onClick: (Ze) => ce.value.pin = ce.value.pin === I ? null : I
                }, p(ce.value.pin === I ? "آزاد" : "ثابت"), 9, C1)) : N("", !0),
                o.value.reorder ? (f(), y(G, { key: 1 }, [
                  g("button", {
                    type: "button",
                    disabled: X === 0,
                    "aria-label": "بالا " + I,
                    onClick: (Ze) => ke(X, -1)
                  }, " ↑", 8, S1),
                  g("button", {
                    type: "button",
                    disabled: X === ce.value.order.length - 1,
                    "aria-label": "پایین " + I,
                    onClick: (Ze) => ke(X, 1)
                  }, " ↓ ", 8, x1)
                ], 64)) : N("", !0)
              ]);
            }), 128)),
            Re.value ? N("", !0) : (f(), y("p", $1, "ذخیرهٔ محلی در دسترس نیست.")),
            F(it, {
              variant: "outline",
              onClick: P[8] || (P[8] = (I) => {
                ce.value = E(zl)(n.columns), r.value = e.sizes[0];
              })
            }, {
              default: K(() => [...P[24] || (P[24] = [
                Y("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            F(it, {
              onClick: P[9] || (P[9] = (I) => k.value = !1)
            }, {
              default: K(() => [...P[25] || (P[25] = [
                Y("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]) : N("", !0),
      Object.keys(H.value.filters).length ? (f(), y("div", E1, [
        (f(!0), y(G, null, ve(Object.keys(H.value.filters), (I) => {
          var X;
          return f(), y("button", {
            type: "button",
            class: "pill",
            key: I,
            onClick: (Ee) => delete v.value[I]
          }, p((X = le.value.get(I)) == null ? void 0 : X.label) + " × ", 9, I1);
        }), 128))
      ])) : N("", !0),
      i.value.length && o.value.selection ? (f(), y("div", O1, [
        g("strong", null, p(L(i.value.length)) + " انتخاب", 1),
        o.value.bulk && !D.value && !R.value ? qe(ne.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : N("", !0),
        g("button", {
          type: "button",
          onClick: P[10] || (P[10] = (I) => i.value = [])
        }, "لغو انتخاب")
      ])) : N("", !0),
      _e.value !== "table" ? (f(), y("div", A1, [
        o.value.selection === "multiple" ? (f(), y("label", P1, [
          g("input", {
            type: "checkbox",
            disabled: D.value || !!R.value || !ee.value.length,
            checked: !!ee.value.length && V.value === ee.value.length,
            indeterminate: V.value > 0 && V.value < ee.value.length,
            onChange: P[11] || (P[11] = (I) => $(I.target.checked))
          }, null, 40, T1),
          P[26] || (P[26] = Y(" انتخاب صفحه", -1))
        ])) : N("", !0),
        o.value.sort ? (f(), Q(ot, { key: 1 }, {
          default: K(() => [
            Se(g("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": P[12] || (P[12] = (I) => Le.value = I),
              onChange: P[13] || (P[13] = (I) => {
                Le.value ? Oe(le.value.get(Le.value), I) : m.value = [], Le.value = "";
              })
            }, [
              P[27] || (P[27] = g("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (f(!0), y(G, null, ve(q.value.filter((I) => I.sortable !== !1), (I) => (f(), y("option", {
                key: I.key,
                value: I.key
              }, p(I.label) + " " + p(be(I) ? be(I).desc ? "↓" : "↑" : ""), 9, V1))), 128))
            ], 544), [
              [vt, Le.value]
            ])
          ]),
          _: 1
        })) : N("", !0),
        (f(!0), y(G, null, ve(H.value.sort, (I) => (f(), y("button", {
          key: I.key,
          type: "button",
          class: "pill",
          onClick: (X) => Oe(le.value.get(I.key), X)
        }, p(le.value.get(I.key).label) + " " + p(I.desc ? "↓" : "↑"), 9, R1))), 128)),
        H.value.sort.length ? (f(), y("button", {
          key: 2,
          type: "button",
          onClick: P[14] || (P[14] = (I) => m.value = [])
        }, " پاک کردن ترتیب ")) : N("", !0)
      ])) : N("", !0),
      _e.value !== "table" && !D.value && !R.value && ee.value.length ? (f(), y("div", q1, [
        (f(!0), y(G, null, ve(ee.value, (I) => (f(), y("article", {
          onClick: (X) => a(X, I),
          key: M(I),
          class: rt({ "dt-chosen": A.value.has(M(I)) })
        }, [
          g("div", N1, [
            o.value.selection ? (f(), y("input", {
              key: 0,
              type: o.value.selection === "single" ? "radio" : "checkbox",
              name: E(u),
              "aria-label": "انتخاب " + M(I),
              checked: A.value.has(M(I)),
              onChange: (X) => O(I, X.target.checked)
            }, null, 40, L1)) : N("", !0),
            kt.value ? (f(), Q(Hr, {
              key: 1,
              src: I[e.imageKey],
              alt: I[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : N("", !0),
            g("div", D1, [
              qe(ne.$slots, "heading", { row: I }, () => [
                g("bdi", null, p(I[q.value[0].key]), 1)
              ])
            ]),
            o.value.actions ? qe(ne.$slots, "actions", {
              key: 2,
              row: I
            }) : N("", !0)
          ]),
          g("dl", null, [
            (f(!0), y(G, null, ve(q.value.slice(1), (X) => (f(), y("div", {
              key: X.key
            }, [
              g("dt", null, p(X.label), 1),
              g("dd", null, [
                qe(ne.$slots, "cell-" + X.key, {
                  row: I,
                  value: I[X.key]
                }, () => [
                  g("bdi", null, p(X.format ? X.format(I[X.key]) : I[X.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          o.value.details ? (f(), y("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": h.value.has(M(I)),
            onClick: (X) => Z(M(I))
          }, [
            Y(p(h.value.has(M(I)) ? "بستن جزئیات" : "جزئیات"), 1),
            F(De, {
              name: "chevron-down",
              size: 15
            })
          ], 8, U1)) : N("", !0),
          o.value.details && h.value.has(M(I)) ? (f(), y("div", F1, [
            qe(ne.$slots, "details", { row: I })
          ])) : N("", !0)
        ], 10, M1))), 128))
      ])) : N("", !0),
      _e.value === "table" ? (f(), y("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": D.value
      }, [
        g("table", {
          "aria-label": e.title,
          class: rt({ "dt-sticky": o.value.sticky }),
          style: ln({
            width: q.value.reduce((I, X) => I + ye(X), j.value * 48 + (o.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          g("colgroup", null, [
            o.value.selection ? (f(), y("col", z1)) : N("", !0),
            o.value.details ? (f(), y("col", H1)) : N("", !0),
            (f(!0), y(G, null, ve(q.value, (I) => (f(), y("col", {
              key: I.key,
              style: ln({ width: ye(I) + "px" })
            }, null, 4))), 128)),
            o.value.actions ? (f(), y("col", {
              key: 2,
              style: ln({ width: e.actionWidth + "px" })
            }, null, 4)) : N("", !0)
          ]),
          g("thead", null, [
            g("tr", null, [
              o.value.selection ? (f(), y("th", W1, [
                o.value.selection === "multiple" ? (f(), y("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: D.value || !!R.value || !ee.value.length,
                  checked: !!ee.value.length && V.value === ee.value.length,
                  indeterminate: V.value > 0 && V.value < ee.value.length,
                  onChange: P[15] || (P[15] = (I) => $(I.target.checked))
                }, null, 40, K1)) : (f(), y("span", G1, "انتخاب"))
              ])) : N("", !0),
              o.value.details ? (f(), y("th", J1, [...P[28] || (P[28] = [
                g("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : N("", !0),
              (f(!0), y(G, null, ve(q.value, (I) => {
                var X;
                return f(), y("th", {
                  key: I.key,
                  scope: "col",
                  class: rt({ "dt-pin": fe.value === I.key }),
                  "aria-sort": be(I) && ((X = H.value.sort[0]) == null ? void 0 : X.key) === I.key ? be(I).desc ? "descending" : "ascending" : void 0
                }, [
                  o.value.sort && I.sortable !== !1 ? (f(), y("button", {
                    key: 0,
                    type: "button",
                    onClick: (Ee) => Oe(I, Ee),
                    title: o.value.multiSort ? "با Shift چند ستون را مرتب کنید" : I.label
                  }, [
                    qe(ne.$slots, "sortLabel", {
                      column: I,
                      order: be(I),
                      rank: H.value.sort.indexOf(be(I)) + 1,
                      multi: s.value && o.value.multiSort
                    }, () => [
                      Y(p(I.label) + " ", 1),
                      g("span", null, p(be(I) ? be(I).desc ? "↓" : "↑" : "") + p(be(I) && m.value.length > 1 ? L(m.value.indexOf(be(I)) + 1) : ""), 1)
                    ])
                  ], 8, Y1)) : (f(), y(G, { key: 1 }, [
                    Y(p(I.label), 1)
                  ], 64)),
                  o.value.resize && I.resizable !== !1 ? (f(), y("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + I.label,
                    "aria-valuenow": ye(I),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ue((Ee) => Te(Ee, I), ["prevent"]),
                    onKeydown: [
                      St(Ue((Ee) => ge(I, ye(I) + (se(Ee.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      St(Ue((Ee) => ge(I, ye(I) + (se(Ee.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, X1)) : N("", !0)
                ], 10, _1);
              }), 128)),
              o.value.actions ? (f(), y("th", Z1, [...P[29] || (P[29] = [
                g("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : N("", !0)
            ])
          ]),
          !D.value && !R.value ? (f(), y("tbody", Q1, [
            (f(!0), y(G, null, ve(ee.value, (I) => (f(), y(G, {
              key: M(I)
            }, [
              g("tr", {
                onClick: (X) => a(X, I),
                class: rt({ "dt-chosen": A.value.has(M(I)) })
              }, [
                o.value.selection ? (f(), y("td", t0, [
                  g("input", {
                    type: o.value.selection === "single" ? "radio" : "checkbox",
                    name: E(u),
                    "aria-label": "انتخاب " + M(I),
                    checked: A.value.has(M(I)),
                    onChange: (X) => O(I, X.target.checked)
                  }, null, 40, n0)
                ])) : N("", !0),
                o.value.details ? (f(), y("td", l0, [
                  g("button", {
                    type: "button",
                    "aria-label": "جزئیات " + M(I),
                    "aria-expanded": h.value.has(M(I)),
                    onClick: (X) => Z(M(I))
                  }, [
                    F(De, {
                      name: h.value.has(M(I)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, a0)
                ])) : N("", !0),
                (f(!0), y(G, null, ve(q.value, (X) => (f(), y("td", {
                  key: X.key,
                  class: rt({ "dt-pin": fe.value === X.key })
                }, [
                  kt.value && X.key === q.value[0].key ? (f(), Q(Hr, {
                    key: 0,
                    src: I[e.imageKey],
                    alt: I[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : N("", !0),
                  qe(ne.$slots, "cell-" + X.key, {
                    row: I,
                    value: I[X.key]
                  }, () => [
                    g("bdi", null, p(X.format ? X.format(I[X.key]) : I[X.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                o.value.actions ? (f(), y("td", i0, [
                  g("div", o0, [
                    qe(ne.$slots, "actions", { row: I })
                  ])
                ])) : N("", !0)
              ], 10, e0),
              o.value.details && h.value.has(M(I)) ? (f(), y("tr", s0, [
                g("td", {
                  colspan: q.value.length + j.value
                }, [
                  qe(ne.$slots, "details", { row: I })
                ], 8, r0)
              ])) : N("", !0)
            ], 64))), 128))
          ])) : N("", !0),
          D.value ? qe(ne.$slots, "loadingRows", {
            key: 1,
            columns: q.value,
            features: o.value,
            size: r.value
          }) : N("", !0)
        ], 14, j1)
      ], 8, B1)) : N("", !0),
      D.value ? qe(ne.$slots, "loading", {
        key: 8,
        view: _e.value,
        columns: q.value,
        features: o.value,
        photo: kt.value,
        size: r.value
      }, () => [
        g("div", u0, [
          F(E(qo), { skeleton: "" }),
          F(E(qo))
        ])
      ]) : R.value ? (f(), y("div", d0, [
        qe(ne.$slots, "failure", {
          error: R.value,
          retry: B
        }, () => [
          F(E(ul), { tone: "danger" }, {
            default: K(() => [
              Y(p(R.value), 1)
            ]),
            _: 1
          }),
          F(it, {
            size: "sm",
            onClick: B
          }, {
            default: K(() => [...P[30] || (P[30] = [
              Y("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : ee.value.length ? N("", !0) : (f(), y("div", c0, [
        F(E(Es), { title: "نتیجه‌ای پیدا نشد" }, {
          default: K(() => [
            c.value || Object.keys(H.value.filters).length ? (f(), Q(it, {
              key: 0,
              variant: "soft",
              onClick: P[16] || (P[16] = (I) => {
                v.value = {}, c.value = "";
              })
            }, {
              default: K(() => [
                Y(p(c.value && !Object.keys(H.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : N("", !0)
          ]),
          _: 1
        })
      ])),
      o.value.pagination ? (f(), y("div", f0, [
        o.value.size ? (f(), y("label", v0, [
          P[31] || (P[31] = Y("ردیف ", -1)),
          F(ot, null, {
            default: K(() => [
              Se(g("select", {
                "onUpdate:modelValue": P[17] || (P[17] = (I) => r.value = I),
                "aria-label": "تعداد ردیف"
              }, [
                (f(!0), y(G, null, ve(ie.value, (I) => (f(), y("option", {
                  key: I,
                  value: I
                }, p(L(I)), 9, m0))), 128))
              ], 512), [
                [vt, r.value]
              ])
            ]),
            _: 1
          })
        ])) : N("", !0),
        g("span", p0, p(L(J.value ? (d.value - 1) * r.value + 1 : 0)) + " تا " + p(L(Math.min(d.value * r.value, J.value))) + " از " + p(L(J.value)), 1),
        W.value > 1 ? (f(), Q(E(ba), {
          key: 1,
          total: W.value,
          modelValue: d.value,
          "onUpdate:modelValue": P[18] || (P[18] = (I) => d.value = I),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : N("", !0)
      ])) : N("", !0)
    ], 10, d1));
  }
}, h0 = ["id", "data-module-id"], g0 = ["data-module-id", "id"], y0 = ["href"], b0 = { key: 2 }, k0 = ["href"], w0 = {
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
    return (a, i) => (f(), Q(dl, {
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
      heading: K(({ row: o }) => [
        g("strong", {
          id: n ? void 0 : o.id,
          "data-module-id": o.id
        }, p(o.name), 9, h0)
      ]),
      "cell-name": K(({ row: o }) => [
        g("strong", {
          "data-module-id": o.id,
          id: n ? void 0 : o.id
        }, p(o.name), 9, g0)
      ]),
      "cell-pages": K(({ row: o }) => [
        o.controls.length > 1 ? (f(), Q(mn, {
          key: 0,
          class: "module-picker",
          searchable: "",
          navigation: "",
          label: o.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: o.controls.map((s) => ({ value: s.href, label: s.text })),
          onNavigate: t
        }, null, 8, ["label", "placeholder", "options"])) : (f(!0), y(G, { key: 1 }, ve(o.controls, (s) => (f(), y("a", {
          key: s.href,
          href: s.href
        }, p(s.text), 9, y0))), 128)),
        o.controls.length ? N("", !0) : (f(), y("span", b0, "—"))
      ]),
      "cell-docs": K(({ row: o }) => [
        (f(!0), y(G, null, ve(o.references, (s) => (f(), y("a", {
          key: s.href,
          href: s.href
        }, p(s.text), 9, k0))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function si(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (n) {
      const l = (n == null ? void 0 : n.status) ?? n;
      if (t >= 2 || !(n instanceof TypeError) && ![408, 502, 503, 504].includes(l)) throw n;
      await new Promise((a) => setTimeout(a, 500 * 2 ** t));
    }
}
async function zn(e, t) {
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
async function Is(e, t) {
  const n = await fetch("/admin/api/me", { cache: "no-store" }), l = n.headers.get("X-Admin-Scope");
  if (!n.ok || !l) throw Error();
  const a = l + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await zn(a);
  return i && Date.now() - i.at > 864e5 ? (await zn(a, null), { key: a }) : { key: a, pending: i };
}
async function C0(e, t, n) {
  const l = { file: t, params: n, at: Date.now(), id: crypto.randomUUID() };
  return await zn(e, l), l;
}
async function ri(e, t, n, l, a = !1) {
  const { file: i, params: o, id: s } = t, u = (c, v = 0, m) => n("?" + new URLSearchParams({ ...o, upload: s, total: String(i.size), part: c, offset: String(v) }), "POST", m);
  if (a) {
    await u("cancel"), e && await zn(e, null);
    return;
  }
  let { offset: d } = await si(() => u("status"));
  for (l(d); d < i.size; ) {
    const c = i.slice(d, d + 1048576), v = await si(() => u("append", d, c));
    if (v.offset !== d + c.size) throw Error();
    d = v.offset, l(d);
  }
  const r = await u("finish");
  return e && await zn(e, null), r;
}
const Gr = /* @__PURE__ */ new WeakMap();
async function S0(e, t, n) {
  const l = [];
  for (const a of n) {
    const i = Gr.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      l.push(i.key);
      continue;
    }
    const o = new URLSearchParams({ id: t, name: a.name }), u = "media:" + (await si(() => et(e + "/tickets/upload?" + o, "post", a))).id;
    Gr.set(a, { ticket: t, key: u }), l.push(u);
  }
  return l;
}
function hc(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const No = /* @__PURE__ */ new WeakMap(), gc = (e) => (t, n, l) => et(e + "/tickets/upload" + t, n, l ? new File([l], "chunk") : void 0);
async function x0(e) {
  const { key: t, pending: n } = await Is(!1, e);
  if (n) {
    for (const l of n.jobs) No.set(l.file, l);
    return { key: t, ...n };
  }
}
async function Jr(e, t) {
  await zn(t.key, null), await Promise.allSettled(t.jobs.filter((n) => !n.asset).map((n) => ri(null, n, gc(e), () => {
  }, !0)));
}
async function $0(e, t, n, l, a) {
  const { key: i } = await Is(!1, t), o = n.map((r) => {
    const c = No.get(r);
    if ((c == null ? void 0 : c.params.id) === t) return c;
    const v = { file: r, params: { id: t, name: r.name }, id: crypto.randomUUID() };
    return No.set(r, v), v;
  }), s = () => zn(i, { at: Date.now(), jobs: o, text: l });
  await s();
  const u = o.reduce((r, c) => r + c.file.size, 0);
  let d = 0;
  for (const r of o) {
    if (!r.asset) {
      const c = await ri(null, r, gc(e), (v) => a(d + v, u));
      r.asset = "media:" + c.id, await s();
    }
    d += r.file.size;
  }
  return { attachments: o.map((r) => r.asset), clear: () => zn(i, null) };
}
const E0 = { class: "wide wallet-order" }, I0 = { class: "op-fields" }, O0 = { key: 0 }, A0 = {
  key: 1,
  role: "alert"
}, P0 = {
  __name: "WalletOrder",
  props: /* @__PURE__ */ mt(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = wt(e, "modelValue"), n = T(""), l = T(""), a = T("");
    return $e([n, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const o = i.trim().replace(/[۰-۹٠-٩]/g, (s) => s.charCodeAt(0) & 15);
      t.value.phoneNumber !== o && (t.value.phoneNumber = o, t.value.userId = "", l.value = a.value = "");
    }), $e(n, (i, o, s) => {
      const u = t.value.phoneNumber;
      let d = !1;
      const r = setTimeout(async () => {
        if (/^09\d{9}$/.test(u))
          try {
            const c = await et("/v1/api/Customer/ByPhone/" + u);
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
    }), (i, o) => (f(), y("div", E0, [
      g("p", null, p(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      g("div", I0, [
        F(dt, {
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
        F(dt, {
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
      l.value ? (f(), y("strong", O0, p(l.value) + " · " + p(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + p(e.t("ریال", "IRR")), 1)) : N("", !0),
      a.value ? (f(), y("small", A0, p(a.value), 1)) : N("", !0)
    ]));
  }
}, T0 = ["data-relation"], V0 = { key: 1 }, R0 = ["required"], Ua = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ mt(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = wt(e, "modelValue"), l = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), o = T([]), s = T(!1), u = T(!1), d = T(1), r = T(1), c = T("");
    let v, m = 0;
    function h(w) {
      var x, C, D, R, L;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const M = t.kind === "Address" ? [w.title, (x = w.city) == null ? void 0 : x.name, w.address] : t.kind === "Phone" ? [w.title, w.number] : [(C = w.item) == null ? void 0 : C.title, (D = w.item) == null ? void 0 : D.code, (R = w.saleType) == null ? void 0 : R.title, w.fee, (L = w.currency) == null ? void 0 : L.title];
        return { value: w.id, label: M.filter((U) => U != null && U !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const M = new Date(w.date || w.createdAt), U = Number.isNaN(M.valueOf()) ? "" : M.toLocaleDateString(t.t("fa-IR", "en")), H = Number(w.amount ?? w.netPrice ?? w.totalAmount), ie = w.number || w.providerTrackingCode || w.providerPaymentId || String(w.id).slice(-8);
        return { value: w.id, label: [ie, w.provider, U, Number.isFinite(H) ? H.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const S = i ? w.displayName || w.name : l ? [w.firstName, w.lastName, w.companyName].filter(Boolean).join(" ") : w.title || w.name;
      return { value: w.id, label: [S, w.code, l && (w.phoneNumber || w.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: w.barcode || "" };
    }
    function k(w = "", S = 1) {
      c.value = w, w = w.trim().replace(/[۰-۹٠-٩]/g, (D) => D.charCodeAt(0) & 15), clearTimeout(v);
      const x = ++m, C = n.value;
      v = setTimeout(async () => {
        u.value = !0;
        try {
          const D = !w || !l && t.kind !== "Item" ? [""] : l ? /^\d/.test(w) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], R = await Promise.all(D.map((U) => et(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + S + (U ? "&" + U + "=" + encodeURIComponent(w) : "")))), L = new Map(R.flatMap((U) => U.items || []).map((U) => [U.id, h(U)])), M = Math.max(1, ...R.map((U) => Math.ceil(U.totalCount / (U.pageSize || 100)) || 1));
          if (C && !L.has(C)) {
            const U = o.value.find((H) => H.value === C);
            L.set(C, U || (i ? { value: C, label: t.t("انتخاب قبلی", "Previous selection") } : h(await et(a + "/" + encodeURIComponent(C)))));
          }
          x === m && (d.value = S, r.value = M, o.value = [...L.values()], s.value = !1);
        } catch {
          x === m && (s.value = !0);
        } finally {
          x === m && (u.value = !1);
        }
      }, w ? 260 : 0);
    }
    function b(w) {
      (l || t.kind === "Item") && k(w);
    }
    return $e(n, () => {
      (!o.value.length || n.value && !o.value.some((w) => w.value === n.value)) && k();
    }, { immediate: !0 }), Ot(() => {
      clearTimeout(v), m++;
    }), (w, S) => s.value ? (f(), y("label", V0, [
      Y(p(e.label), 1),
      Se(g("input", {
        "onUpdate:modelValue": S[2] || (S[2] = (x) => n.value = x),
        required: e.required,
        dir: "ltr"
      }, null, 8, R0), [
        [Xe, n.value]
      ]),
      g("small", null, p(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (f(), y("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      F(mn, {
        modelValue: n.value,
        "onUpdate:modelValue": S[0] || (S[0] = (x) => n.value = x),
        label: e.label,
        options: o.value,
        loading: u.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: E(l) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: b
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      r.value > 1 ? (f(), Q(E(ba), {
        key: 0,
        "model-value": d.value,
        total: r.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": S[1] || (S[1] = (x) => k(c.value, x))
      }, null, 8, ["model-value", "total", "label", "locale"])) : N("", !0)
    ], 8, T0));
  }
}, q0 = {
  key: 0,
  role: "alert"
}, yc = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ mt(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = wt(e, "modelValue"), l = T([]), a = T(!1), i = T(!1);
    return $e(() => t.customer, async (o, s, u) => {
      let d = !1;
      if (u(() => {
        d = !0;
      }), s && s !== o && (n.value = ""), l.value = [], i.value = a.value = !1, !!o) {
        a.value = !0;
        try {
          const r = await et("/v1/api/Customer/" + encodeURIComponent(o));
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
      F(mn, {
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
      i.value ? (f(), y("small", q0, p(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : N("", !0)
    ]));
  }
}, M0 = { class: "invoice-editor wide" }, N0 = { class: "op-fields" }, L0 = ["min", "required", "name", "onUpdate:modelValue"], D0 = { class: "wide" }, U0 = { class: "op-fields" }, F0 = ["onUpdate:modelValue"], B0 = ["onUpdate:modelValue"], j0 = ["onClick"], z0 = { class: "invoice-totals" }, H0 = {
  key: 0,
  role: "alert"
}, W0 = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ mt(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var u;
    const t = wt(e, "modelValue"), n = () => ({ quantity: 1, fee: 0, discount: 0 });
    (u = t.value.items) != null && u.length || (t.value.items = [n()]);
    const l = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (d) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(d), o = (d) => Number(d.toFixed(6)), s = z(() => t.value.items.some((d) => d.netPrice < 0 || !Number.isSafeInteger(Math.trunc(d.price)) || !Number.isSafeInteger(Math.trunc(d.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return $e(() => t.value.items, (d) => {
      for (const r of d)
        r.price = o((r.quantity || 0) * (r.fee || 0)), r.netPrice = o(r.price - (r.discount || 0) + (r.tax || 0) + (r.duty || 0) + (r.addition || 0));
      for (const r of a) t.value[r] = o(d.reduce((c, v) => c + (v[r] || 0), 0));
    }, { deep: !0, immediate: !0 }), (d, r) => (f(), y("div", M0, [
      g("div", N0, [
        (f(), y(G, null, ve([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([c, v]) => F(Ua, {
          key: c,
          kind: v,
          field: c,
          t: e.t,
          label: c === "customerId" ? e.t("خریدار", "Buyer") : E(zt)(c, e.t),
          required: "",
          modelValue: t.value[c],
          "onUpdate:modelValue": (m) => t.value[c] = m
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        F(yc, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": r[0] || (r[0] = (c) => t.value.addressId = c),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (f(!0), y(G, null, ve(t.value.items, (c, v) => (f(), y("fieldset", {
        key: v,
        class: "op-fields nested-row"
      }, [
        g("legend", null, p(e.t("قلم", "Line")) + " " + p(i(v + 1)), 1),
        F(Ua, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: c.itemId,
          "onUpdate:modelValue": (m) => c.itemId = m
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (f(), y(G, null, ve(l, (m) => g("label", { key: m }, [
          Y(p(E(zt)(m, e.t)), 1),
          Se(g("input", {
            type: "number",
            step: "0.000001",
            min: m === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(m),
            name: m,
            "onUpdate:modelValue": (h) => c[m] = h
          }, null, 8, L0), [
            [
              Xe,
              c[m],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        g("details", D0, [
          g("summary", null, p(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          g("div", U0, [
            F(Ua, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: c.stockId,
              "onUpdate:modelValue": (m) => c.stockId = m
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            g("label", null, [
              Y(p(E(zt)("tracingId", e.t)), 1),
              Se(g("input", {
                "onUpdate:modelValue": (m) => c.tracingId = m
              }, null, 8, F0), [
                [Xe, c.tracingId]
              ])
            ]),
            g("label", null, [
              Y(p(E(zt)("secondaryQuantity", e.t)), 1),
              Se(g("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (m) => c.secondaryQuantity = m
              }, null, 8, B0), [
                [
                  Xe,
                  c.secondaryQuantity,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ])
        ]),
        g("output", null, p(e.t("خالص", "Net")) + " · " + p(i(c.netPrice)), 1),
        t.value.items.length > 1 ? (f(), y("button", {
          key: 0,
          type: "button",
          class: "link",
          onClick: (m) => t.value.items.splice(v, 1)
        }, p(e.t("حذف ردیف", "Remove line")), 9, j0)) : N("", !0)
      ]))), 128)),
      g("button", {
        type: "button",
        class: "link",
        onClick: r[1] || (r[1] = (c) => t.value.items.push(n()))
      }, p(e.t("افزودن ردیف", "Add line")), 1),
      g("div", z0, [
        (f(), y(G, null, ve(a, (c) => g("span", { key: c }, p(E(zt)(c, e.t)) + " · " + p(i(t.value[c])), 1)), 64))
      ]),
      s.value ? (f(), y("p", H0, p(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : N("", !0)
    ]));
  }
}, K0 = { class: "commerce-doc" }, G0 = { class: "paper-title" }, J0 = { key: 0 }, _0 = ["disabled"], Y0 = {
  key: 0,
  role: "alert"
}, X0 = { class: "paper-meta" }, Z0 = { key: 0 }, Q0 = { key: 0 }, ek = { scope: "row" }, tk = { key: 0 }, nk = { key: 1 }, lk = ["data-label"], ak = { key: 0 }, ik = { class: "paper-foot" }, ok = { class: "paper-note" }, sk = { key: 0 }, rk = { key: 1 }, uk = { class: "paper-sign" }, dk = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, n = t.t("fa-IR", "en"), l = new Intl.NumberFormat(n, { maximumFractionDigits: 12 }), a = (R) => R == null ? "—" : l.format(R), i = (R) => R && !isNaN(Date.parse(R)) ? new Date(R).toLocaleDateString(n) : "—", o = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), s = T(), u = T(), d = T(!1), r = T({}), c = z(() => t.module === "payment"), v = z(() => t.module === "invoice"), m = z(() => c.value ? t.t("گزارش پرداخت", "Payment report") : v.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), h = z(() => {
      var R, L;
      return (L = (R = s.value) == null ? void 0 : R.addresses) == null ? void 0 : L.find((M) => M.id === t.record.addressId);
    }), k = z(() => {
      var R, L, M;
      return [(R = s.value) == null ? void 0 : R.companyName, (L = s.value) == null ? void 0 : L.firstName, (M = s.value) == null ? void 0 : M.lastName].filter(Boolean).join(" ");
    }), b = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], w = z(() => b.filter(([R]) => {
      var L;
      return !["tax", "addition", "duty", "discount"].includes(R) || ((L = t.record.items) == null ? void 0 : L.some((M) => Number(M[R])));
    })), S = z(() => b.slice(2).filter(([R]) => t.record[R] != null && (R === "price" || R === "netPrice" || Number(t.record[R])))), x = z(() => c.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : v.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    $e(() => t.record, async (R, L, M) => {
      let U = !1;
      M(() => U = !0), d.value = !0, s.value = u.value = null, r.value = {};
      const H = (J, W, ee) => ee && o.has(J) ? et("/v1/api/" + W + "/" + encodeURIComponent(ee)).catch(() => null) : null, [ie, ue] = await Promise.all([H("customers", "Customer", R.customerId), H("inventory", "Currency", R.currencyId)]);
      if (U) return;
      s.value = ie, u.value = ue;
      const pe = [...new Set((R.items || []).filter((J) => !J.itemTitle && J.itemId).map((J) => J.itemId))];
      for (; pe.length && !U; )
        await Promise.all(pe.splice(0, 4).map(async (J) => {
          const W = await H("inventory", "Item", J);
          U || (r.value[J] = W);
        }));
      U || (d.value = !1);
    }, { immediate: !0 });
    function C(R) {
      var M;
      const L = R.productCode || ((M = r.value[R.itemId]) == null ? void 0 : M.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(L) ? "" : L;
    }
    function D() {
      window.print();
    }
    return (R, L) => {
      var M, U, H, ie, ue;
      return f(), y("div", K0, [
        g("div", G0, [
          g("strong", null, [
            Y(p(m.value) + " ", 1),
            e.record.number != null ? (f(), y("bdi", J0, "#" + p(a(e.record.number)), 1)) : N("", !0)
          ]),
          g("span", null, p(i(e.record.date || e.record.createdAt)), 1),
          g("b", null, p(x.value), 1),
          g("button", {
            type: "button",
            disabled: d.value,
            onClick: D
          }, p(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, _0)
        ]),
        c.value ? (f(), y(G, { key: 0 }, [
          g("p", null, p(e.t("درگاه", "Provider")) + " · " + p(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          g("p", null, [
            Y(p(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            g("bdi", null, p(e.record.providerTrackingCode || "—"), 1)
          ]),
          g("strong", null, p(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + p(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (f(), y("p", Y0, p(e.record.lastOrchestrationError), 1)) : N("", !0)
        ], 64)) : (f(), y(G, { key: 1 }, [
          g("div", X0, [
            g("p", null, [
              Y(p(e.t("خریدار", "Buyer")) + " · " + p(k.value || "—") + " ", 1),
              g("bdi", null, p((M = s.value) == null ? void 0 : M.phone), 1)
            ]),
            h.value ? (f(), y("p", Z0, [
              Y(p((U = h.value.city) == null ? void 0 : U.name) + " " + p(h.value.address) + " ", 1),
              g("bdi", null, p(h.value.postalCode), 1)
            ])) : N("", !0),
            g("p", null, [
              Y(p(e.t("واحد پول", "Currency")) + " · " + p(((H = u.value) == null ? void 0 : H.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (f(), y("span", Q0, " · " + p(e.t("نرخ", "Rate")) + " " + p(a(e.record.rate)), 1)) : N("", !0)
            ])
          ]),
          g("table", null, [
            g("thead", null, [
              g("tr", null, [
                g("th", null, p(e.t("شرح کالا", "Item")), 1),
                (f(!0), y(G, null, ve(w.value, ([pe, J, W]) => (f(), y("th", { key: pe }, p(e.t(J, W)), 1))), 128))
              ])
            ]),
            g("tbody", null, [
              (f(!0), y(G, null, ve(e.record.items, (pe, J) => {
                var W;
                return f(), y("tr", { key: J }, [
                  g("th", ek, [
                    Y(p(a(J + 1)) + " · " + p(pe.itemTitle || ((W = r.value[pe.itemId]) == null ? void 0 : W.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    C(pe) ? (f(), y("small", tk, p(C(pe)), 1)) : N("", !0),
                    pe.secondaryQuantity != null ? (f(), y("small", nk, p(e.t("تعداد دوم", "Secondary quantity")) + " " + p(a(pe.secondaryQuantity)), 1)) : N("", !0)
                  ]),
                  (f(!0), y(G, null, ve(w.value, ([ee, B, A]) => (f(), y("td", {
                    key: ee,
                    "data-label": e.t(B, A)
                  }, p(a(pe[ee])), 9, lk))), 128))
                ]);
              }), 128))
            ])
          ]),
          (ie = e.record.items) != null && ie.length ? N("", !0) : (f(), y("p", ak, p(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          g("div", ik, [
            g("div", ok, [
              g("strong", null, p(e.t("تعداد اقلام", "Lines")) + " · " + p(a(((ue = e.record.items) == null ? void 0 : ue.length) || 0)), 1),
              e.record.description ? (f(), y("p", sk, p(e.record.description), 1)) : N("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (f(), y("p", rk, p(e.record.notes), 1)) : N("", !0)
            ]),
            g("dl", null, [
              (f(!0), y(G, null, ve(S.value, ([pe, J, W]) => (f(), y("div", { key: pe }, [
                g("dt", null, p(e.t(J, W)), 1),
                g("dd", null, p(a(e.record[pe])), 1)
              ]))), 128))
            ])
          ]),
          g("div", uk, [
            Y(p(e.t("امضای فروشنده", "Seller signature")) + " ", 1),
            g("span", null, p(e.t("امضای خریدار", "Buyer signature")), 1)
          ])
        ], 64))
      ]);
    };
  }
}, ck = { key: 0 }, fk = { key: 1 }, vk = {
  key: 0,
  class: "record-group"
}, mk = { key: 2 }, pk = { key: 3 }, Lo = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, n) => {
      const l = _u("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (f(), y("span", ck, p("—"))) : Array.isArray(e.value) ? (f(), y("ol", fk, [
        (f(!0), y(G, null, ve(e.value, (a, i) => (f(), y("li", { key: i }, [
          a && typeof a == "object" ? (f(), y("details", vk, [
            g("summary", null, p(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            F(l, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (f(), Q(l, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (f(), y("dl", mk, [
        (f(!0), y(G, null, ve(e.value, (a, i) => (f(), y(G, { key: i }, [
          g("dt", null, p(E(zt)(i, e.t)), 1),
          g("dd", null, [
            F(l, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (f(), y("bdi", pk, p(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, hk = { class: "record-details" }, gk = ["open"], yk = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, n = z(() => {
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
    return (l, a) => (f(), y("div", hk, [
      (f(!0), y(G, null, ve(n.value, (i) => (f(), y("details", {
        class: "record-group",
        key: i.name,
        open: i === n.value[0]
      }, [
        g("summary", null, p(i.name), 1),
        F(Lo, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, gk))), 128))
    ]));
  }
};
function gn(e, t = !0) {
  const n = document.documentElement.lang === "fa", l = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let o = !1;
    function s(r) {
      o || (o = !0, window.removeEventListener("hashchange", u), d.unmount(), a.remove(), l instanceof HTMLElement && l.focus(), i(r));
    }
    const u = () => s(!1), d = Qn({ render: () => we(un, {
      title: t ? n ? "تأیید حذف" : "Confirm deletion" : n ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": u,
      class: "confirm-action"
    }, () => [we("p", { dir: "auto" }, e), we("div", { class: "confirm-buttons" }, [
      we(it, { variant: "outline", onClick: u }, () => n ? "انصراف" : "Cancel"),
      we(it, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => s(!0) }, () => n ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", u), d.mount(a);
  });
}
const bk = {
  key: 0,
  role: "alert"
}, kk = {
  key: 1,
  class: "queued-files"
}, wk = ["disabled", "aria-label", "onClick"], Ck = { class: "write-bar" }, Sk = ["disabled", "aria-label"], xk = ["disabled", "aria-label", "placeholder"], $k = ["disabled"], Ek = ["disabled", "aria-label"], Ik = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ mt(["busy", "t"], {
    modelValue: {},
    modelModifiers: {},
    files: {},
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ mt(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const n = e, l = wt(e, "modelValue"), a = wt(e, "files"), i = t, o = T(), s = T("");
    function u() {
      const d = [...a.value || [], ...o.value.files];
      if (o.value.value = "", s.value = "", d.length > 5 || d.some((r) => !r.size || r.size > 8388608)) {
        s.value = n.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      a.value = d;
    }
    return (d, r) => {
      var c;
      return f(), y("form", {
        class: "composer",
        onSubmit: r[3] || (r[3] = Ue((v) => i("send"), ["prevent"]))
      }, [
        s.value ? (f(), y("p", bk, p(s.value), 1)) : N("", !0),
        (c = a.value) != null && c.length ? (f(), y("div", kk, [
          (f(!0), y(G, null, ve(a.value, (v, m) => (f(), y("button", {
            type: "button",
            disabled: e.busy,
            key: m,
            "aria-label": e.t("حذف ", "Remove ") + v.name,
            onClick: (h) => {
              a.value = a.value.filter((k, b) => m !== b), s.value = "";
            }
          }, [
            g("bdi", null, p(v.name), 1),
            F(De, {
              name: "x",
              size: 15
            })
          ], 8, wk))), 128))
        ])) : N("", !0),
        g("div", Ck, [
          g("button", {
            class: "send-message",
            disabled: e.busy || !l.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            F(De, { name: "send" })
          ], 8, Sk),
          Se(g("textarea", {
            "onUpdate:modelValue": r[0] || (r[0] = (v) => l.value = v),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: r[1] || (r[1] = St(Ue((v) => !e.busy && l.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, xk), [
            [Xe, l.value]
          ]),
          g("input", {
            hidden: "",
            ref_key: "input",
            ref: o,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: u
          }, null, 40, $k),
          g("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: r[2] || (r[2] = (v) => o.value.click())
          }, [
            F(De, { name: "paperclip" })
          ], 8, Ek)
        ])
      ], 32);
    };
  }
}, Ok = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, a] of t)
    n[l] = a;
  return n;
}, Ak = {
  key: 0,
  role: "alert"
}, Pk = ["disabled", "onClick", "aria-pressed"], Tk = { class: "avatar" }, Vk = ["title"], Rk = ["disabled"], qk = { key: 0 }, Mk = { key: 0 }, Nk = { class: "chat-head" }, Lk = ["aria-label", "disabled"], Dk = { class: "avatar" }, Uk = ["disabled", "aria-expanded"], Fk = ["disabled"], Bk = {
  key: 2,
  class: "ticket-routing"
}, jk = {
  key: 0,
  class: "delegate"
}, zk = { value: "" }, Hk = ["value"], Wk = ["disabled"], Kk = ["disabled"], Gk = ["disabled"], Jk = ["value"], _k = ["value"], Yk = ["disabled"], Xk = { dir: "auto" }, Zk = ["href"], Qk = ["datetime"], ew = { key: 0 }, tw = ["value", "max", "aria-label"], nw = {
  key: 1,
  class: "resume-media"
}, lw = ["disabled"], aw = ["disabled"], iw = { key: 1 }, ow = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, n = T([]), l = T(), a = T(""), i = T(), o = T(""), s = T(!1), u = T(!1), d = T(!1), r = T(), c = T();
    let v;
    const m = T(), h = T();
    function k() {
      v = m.value, a.value = m.value.text, i.value = m.value.jobs.map((V) => V.file), m.value = void 0;
    }
    async function b() {
      s.value = !0;
      try {
        await Jr(t.base, m.value), m.value = void 0;
      } catch (V) {
        D(V);
      } finally {
        s.value = !1;
      }
    }
    const w = document.documentElement.lang === "fa", S = (V) => w && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[V] || V, x = (V) => new Date(V).toLocaleString(w ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), C = (V, $) => t.base + "/tickets/" + V + ($ ? "?id=" + encodeURIComponent($) : ""), D = (V) => o.value = V.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let R = 1, L, M = 0, U;
    $e(() => t.initial, (V) => {
      n.value = [...(V == null ? void 0 : V.items) || []], R = 1, d.value = n.value.length < ((V == null ? void 0 : V.totalCount) || 0);
    }, { immediate: !0 });
    async function H() {
      if (!(!d.value || u.value)) {
        u.value = !0;
        try {
          const V = await et(C("search") + "?preview=1&pageNumber=" + (R + 1) + "&pageSize=20"), $ = new Set(n.value.map((O) => O.id));
          n.value.push(...V.items.filter((O) => !$.has(O.id))), d.value = ++R * 20 < V.totalCount;
        } catch (V) {
          D(V);
        } finally {
          u.value = !1;
        }
      }
    }
    async function ie(V, $ = !1) {
      var Z, Ne, Re, Ce, ze, ce, He, he;
      if (!$ && ((Z = l.value) == null ? void 0 : Z.ticket.id) === V.id || !$ && (a.value || (Ne = i.value) != null && Ne.length) && !await gn(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const O = ++M;
      try {
        const le = await et(C("find", V.id) + "&view=chat");
        if (O !== M) return;
        const fe = !$ || ((Ce = (Re = l.value) == null ? void 0 : Re.messages) == null ? void 0 : Ce.length) !== ((ze = le.messages) == null ? void 0 : ze.length);
        if (l.value = le, Object.assign(V, le.ticket, { lastText: (He = (ce = le.messages) == null ? void 0 : ce.at(-1)) == null ? void 0 : He.text }), V.unread = 0, !$ && (ue.value = null, a.value = "", i.value = null, o.value = "", m.value = void 0, t.write)) {
          const q = await x0(V.id).catch(() => null);
          if (O !== M) return;
          q && !a.value && !((he = i.value) != null && he.length) && (m.value = q);
        }
        await ct(), fe && c.value && (c.value.scrollTop = c.value.scrollHeight);
      } catch (le) {
        O === M && D(le);
      }
    }
    const ue = T(null), pe = T([]), J = T("");
    async function W() {
      var $;
      if (ue.value) {
        ue.value = null;
        return;
      }
      const V = l.value.ticket;
      ue.value = { category: V.category, priority: V.priority }, pe.value = [], J.value = "";
      try {
        const O = await et("/admin/api/ticket-assignees");
        ue.value && (($ = l.value) == null ? void 0 : $.ticket.id) === V.id && (pe.value = O.filter((Z) => Z.id !== V.assigneeId));
      } catch (O) {
        ue.value && D(O);
      }
    }
    const ee = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, B = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function A(V, $ = "") {
      var Z, Ne, Re;
      if (s.value) return;
      const O = l.value.ticket.id;
      if (!(V !== "reply" && !await gn($ ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((Z = pe.value.find((Ce) => Ce.id === $)) == null ? void 0 : Z.label) + "؟" : t.t(...B[V])))) {
        s.value = !0, o.value = "";
        try {
          const Ce = V === "triage" ? { id: O, ...ue.value } : { id: O };
          $ && (Ce.assigneeId = $);
          let ze;
          V === "reply" && (Ce.text = a.value.trim(), (Ne = i.value) != null && Ne.length && (ze = await $0(t.base, O, i.value, Ce.text, (ce, He) => h.value = { n: ce, total: He }), Ce.attachments = ze.attachments)), await et(C(V), "post", Ce), ue.value = null, V === "reply" && (a.value = "", i.value = null, ze ? await ze.clear().catch(() => {
          }) : ((Re = v == null ? void 0 : v.jobs[0]) == null ? void 0 : Re.params.id) === O && await Jr(t.base, v).catch(() => {
          }), v = void 0), await ie(n.value.find((ce) => ce.id === O), !0);
        } catch (Ce) {
          D(Ce);
        } finally {
          s.value = !1, h.value = void 0;
        }
      }
    }
    return tt(() => {
      L = new IntersectionObserver((V) => {
        V[0].isIntersecting && H();
      }), L.observe(r.value), U = setInterval(() => {
        var $;
        const V = n.value.find((O) => {
          var Z;
          return O.id === ((Z = l.value) == null ? void 0 : Z.ticket.id);
        });
        ($ = c.value) != null && $.getClientRects().length && V && !s.value && !document.hidden && ie(V, !0);
      }, 3e4);
    }), Ot(() => {
      M++, L.disconnect(), clearInterval(U);
    }), (V, $) => (f(), y(G, null, [
      o.value ? (f(), y("p", Ak, p(o.value), 1)) : N("", !0),
      g("div", {
        class: rt(["inbox", { reading: l.value }])
      }, [
        g("aside", null, [
          (f(!0), y(G, null, ve(n.value, (O) => {
            var Z;
            return f(), y("button", {
              type: "button",
              key: O.id,
              disabled: s.value,
              onClick: (Ne) => ie(O),
              "aria-pressed": ((Z = l.value) == null ? void 0 : Z.ticket.id) === O.id
            }, [
              g("span", Tk, p((O.ownerName || "؟").slice(0, 1)), 1),
              g("span", null, [
                g("b", null, p(O.ownerName || O.subject), 1),
                g("small", null, p(O.lastText || O.subject), 1)
              ]),
              g("span", {
                class: rt(["priority", O.priority])
              }, [
                Y(p(S(O.priority)), 1),
                O.unread ? (f(), y("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + p(O.unread.toLocaleString(e.t("fa", "en"))), 9, Vk)) : N("", !0)
              ], 2)
            ], 8, Pk);
          }), 128)),
          g("div", {
            ref_key: "sentinel",
            ref: r
          }, [
            d.value ? (f(), y("button", {
              key: 0,
              disabled: u.value,
              onClick: H
            }, p(e.t("بیشتر", "More")), 9, Rk)) : N("", !0)
          ], 512),
          n.value.length ? N("", !0) : (f(), y("p", qk, p(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        l.value ? (f(), y("section", Mk, [
          g("div", Nk, [
            g("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: s.value,
              onClick: $[0] || ($[0] = (O) => {
                l.value = null, bt(M) ? M.value++ : M++;
              })
            }, [
              F(De, { name: "chevron-left" })
            ], 8, Lk),
            g("span", Dk, p((l.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            g("strong", null, [
              Y(p(l.value.ticket.ownerName), 1),
              g("small", null, p(l.value.ticket.subject), 1)
            ]),
            g("span", {
              class: rt(["priority", l.value.ticket.priority])
            }, p(S(l.value.ticket.priority)), 3),
            e.write && l.value.ticket.status !== "Closed" ? (f(), y("button", {
              key: 0,
              disabled: s.value,
              "data-routing": "",
              "aria-expanded": !!ue.value,
              onClick: W
            }, p(l.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, Uk)) : N("", !0),
            e.write ? (f(), y("button", {
              key: 1,
              disabled: s.value,
              onClick: $[1] || ($[1] = (O) => A(["Closed", "Resolved"].includes(l.value.ticket.status) ? "reopen" : "close"))
            }, p(["Closed", "Resolved"].includes(l.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, Fk)) : N("", !0),
            ue.value && e.write ? (f(), y("div", Bk, [
              pe.value.length ? (f(), y("div", jk, [
                g("label", null, [
                  Y(p(e.t("مسئول جدید", "New assignee")), 1),
                  F(ot, null, {
                    default: K(() => [
                      Se(g("select", {
                        "onUpdate:modelValue": $[2] || ($[2] = (O) => J.value = O),
                        name: "assigneeId"
                      }, [
                        g("option", zk, p(e.t("انتخاب همکار", "Select staff")), 1),
                        (f(!0), y(G, null, ve(pe.value, (O) => (f(), y("option", {
                          key: O.id,
                          value: O.id
                        }, p(O.label), 9, Hk))), 128))
                      ], 512), [
                        [vt, J.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                g("button", {
                  "data-delegate": "",
                  disabled: s.value || !J.value || J.value === l.value.ticket.assigneeId,
                  onClick: $[3] || ($[3] = (O) => A("assign", J.value))
                }, p(e.t("واگذاری", "Assign")), 9, Wk)
              ])) : N("", !0),
              l.value.ticket.status !== "Resolved" ? (f(), y("button", {
                key: 1,
                disabled: s.value,
                "data-resolve": "",
                onClick: $[4] || ($[4] = (O) => A("resolve"))
              }, p(e.t("حل شد", "Resolve")), 9, Kk)) : N("", !0),
              g("button", {
                disabled: s.value,
                "data-assign": "",
                onClick: $[5] || ($[5] = (O) => A(l.value.ticket.assigneeId ? "release" : "assign"))
              }, p(l.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, Gk),
              g("label", null, [
                Y(p(e.t("دسته", "Category")), 1),
                F(ot, null, {
                  default: K(() => [
                    Se(g("select", {
                      name: "category",
                      "onUpdate:modelValue": $[6] || ($[6] = (O) => ue.value.category = O)
                    }, [
                      (f(), y(G, null, ve(ee, (O, Z) => g("option", { value: Z }, p(e.t(O, Z)), 9, Jk)), 64))
                    ], 512), [
                      [vt, ue.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              g("label", null, [
                Y(p(e.t("اولویت", "Priority")), 1),
                F(ot, null, {
                  default: K(() => [
                    Se(g("select", {
                      name: "priority",
                      "onUpdate:modelValue": $[7] || ($[7] = (O) => ue.value.priority = O)
                    }, [
                      (f(), y(G, null, ve(["Low", "Normal", "High", "Urgent"], (O) => g("option", { value: O }, p(S(O)), 9, _k)), 64))
                    ], 512), [
                      [vt, ue.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              g("button", {
                disabled: s.value,
                "data-triage": "",
                onClick: $[8] || ($[8] = (O) => A("triage"))
              }, p(e.t("ذخیره", "Save")), 9, Yk)
            ])) : N("", !0)
          ]),
          g("div", {
            ref_key: "history",
            ref: c,
            class: "history",
            role: "log"
          }, [
            (f(!0), y(G, null, ve(l.value.messages, (O) => (f(), y("article", {
              key: O.id,
              class: rt({ out: O.author === "Support", note: O.isInternal })
            }, [
              g("b", null, p(O.authorName) + " " + p(O.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              g("p", Xk, p(O.text), 1),
              (f(!0), y(G, null, ve(E(hc)(O), (Z, Ne) => (f(), y("a", {
                key: Z,
                href: C("download", l.value.ticket.id) + "&file=" + encodeURIComponent(Z.slice(6)),
                download: ""
              }, p(e.t("دریافت پیوست", "Download")) + " " + p((Ne + 1).toLocaleString(e.t("fa", "en"))), 9, Zk))), 128)),
              g("time", {
                datetime: O.postedAtUtc
              }, [
                Y(p(x(O.postedAtUtc)), 1),
                O.author === "Support" && !O.isInternal ? (f(), y("span", ew, " · " + p(O.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : N("", !0)
              ], 8, Qk)
            ], 2))), 128))
          ], 512),
          h.value ? (f(), y("progress", {
            key: 0,
            value: h.value.n,
            max: h.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, tw)) : N("", !0),
          m.value ? (f(), y("div", nw, [
            g("span", null, p(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + p(m.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + p(e.t("پیوست", "files")), 1),
            g("button", {
              disabled: s.value,
              onClick: k
            }, p(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, lw),
            g("button", {
              disabled: s.value,
              onClick: b
            }, p(e.t("حذف پیش‌نویس", "Discard draft")), 9, aw)
          ])) : e.write && l.value.ticket.status !== "Closed" ? (f(), Q(Ik, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": $[9] || ($[9] = (O) => a.value = O),
            files: i.value,
            "onUpdate:files": $[10] || ($[10] = (O) => i.value = O),
            busy: s.value,
            t: e.t,
            onSend: $[11] || ($[11] = (O) => A("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : N("", !0)
        ])) : (f(), y("p", iw, p(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, sw = /* @__PURE__ */ Ok(ow, [["__scopeId", "data-v-4c279c77"]]), rw = ["title", "aria-label"], Ut = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, n) => (f(), y("button", {
      type: "button",
      class: rt(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      F(De, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, rw));
  }
}, uw = { class: "ck-choice" }, dw = ["value"], cw = ["aria-checked", "indeterminate", "role"], Un = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ mt({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = wt(e, "modelValue");
    return (n, l) => (f(), y("label", uw, [
      e.kind === "radio" ? Se((f(), y("input", Qe({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": l[0] || (l[0] = (a) => t.value = a),
        value: e.option
      }, n.$attrs), null, 16, dw)), [
        [$d, t.value]
      ]) : Se((f(), y("input", Qe({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": l[1] || (l[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, n.$attrs), null, 16, cw)), [
        [Xa, t.value]
      ]),
      qe(n.$slots, "default")
    ]));
  }
}), Pl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = T(!1), i = T(!1);
    let o;
    function s() {
      clearTimeout(o), a.value = i.value = !1, l("dismiss");
    }
    return $e(() => [n.message, n.duration, n.tone, a.value, i.value], () => {
      clearTimeout(o), n.message && n.duration > 0 && !a.value && !i.value && (o = setTimeout(s, n.duration));
    }, { immediate: !0 }), sn(() => clearTimeout(o)), (u, d) => e.message ? (f(), Q(E(ul), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: s,
      onMouseenter: d[0] || (d[0] = (r) => a.value = !0),
      onMouseleave: d[1] || (d[1] = (r) => a.value = !1),
      onFocusin: d[2] || (d[2] = (r) => i.value = !0),
      onFocusout: d[3] || (d[3] = (r) => i.value = !1),
      onKeydown: St(s, ["esc"])
    }, {
      default: K(() => [
        Y(p(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : N("", !0);
  }
};
async function Do(e, t) {
  const n = [];
  for (let l = 1; ; l++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + l, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (n.push(...i.items), n.length >= i.totalCount || !i.items.length) return n;
  }
}
function _r(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const fw = { class: "contacts" }, vw = { class: "op-actions" }, mw = { class: "place-actions" }, pw = { class: "op-fields" }, hw = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const n = t, l = T(""), a = T(null), i = T([]), o = T(!1), s = T(""), u = T(""), d = z(() => l.value === "Phone"), r = z(() => d.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), c = z(() => d.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), v = z(() => c.value.map((b) => ({ key: b, label: zt(b, e.t), width: b === "address" ? 280 : 155, format: (w) => typeof w == "boolean" ? w ? e.t("بله", "Yes") : e.t("خیر", "No") : w })));
    function m(b) {
      l.value = b, a.value = null, s.value = u.value = "";
    }
    async function h(b = {}) {
      var w, S;
      if (s.value = u.value = "", a.value = { ...b, cityId: (w = b.city) == null ? void 0 : w.id }, !d.value) {
        o.value = !0;
        try {
          i.value = (await Do("City")).map((x) => {
            var C, D, R;
            return { value: x.id, label: [x.name, (C = x.province) == null ? void 0 : C.name, (R = (D = x.province) == null ? void 0 : D.country) == null ? void 0 : R.name].filter(Boolean).join(" · ") };
          }), (S = b.city) != null && S.id && !i.value.some((x) => x.value === b.city.id) && i.value.push({ value: b.city.id, label: b.city.name });
        } catch {
          s.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          o.value = !1;
        }
      }
    }
    async function k(b, w = !1) {
      if (!e.write || o.value || !b || w && !await gn(e.t("حذف شود؟ ", "Delete? ") + (b.number || b.title || b.address))) return;
      const S = { customerId: e.customer.id };
      for (const x of c.value) S[x] = b[x];
      d.value || (S.cityId = b.cityId), o.value = !0;
      try {
        await et("/v1/api/" + l.value + (b.id ? "/" + b.id : ""), w ? "delete" : b.id ? "put" : "post", w ? void 0 : ii(S)), a.value = null, s.value = "", u.value = e.t("تغییر ثبت شد.", "Saved."), n("reload");
      } catch (x) {
        s.value = x.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        o.value = !1;
      }
    }
    return (b, w) => (f(), y("div", fw, [
      g("div", vw, [
        F(it, {
          disabled: o.value,
          variant: "outline",
          onClick: w[0] || (w[0] = (S) => m("Phone"))
        }, {
          default: K(() => {
            var S;
            return [
              Y(p(e.t("تلفن‌ها", "Phones")) + " (" + p(((S = e.customer.phones) == null ? void 0 : S.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        F(it, {
          disabled: o.value,
          variant: "outline",
          onClick: w[1] || (w[1] = (S) => m("Address"))
        }, {
          default: K(() => {
            var S;
            return [
              Y(p(e.t("نشانی‌ها", "Addresses")) + " (" + p(((S = e.customer.addresses) == null ? void 0 : S.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? N("", !0) : (f(), Q(Pl, {
        key: 0,
        message: s.value,
        tone: "danger",
        onDismiss: w[2] || (w[2] = (S) => s.value = "")
      }, null, 8, ["message"])),
      F(Pl, {
        message: u.value,
        tone: "success",
        duration: 5e3,
        onDismiss: w[3] || (w[3] = (S) => u.value = "")
      }, null, 8, ["message"]),
      l.value && (!a.value || d.value) ? (f(), Q(dl, {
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
        toolbar: K(() => [
          e.write ? (f(), Q(it, {
            key: 0,
            class: "add-action",
            disabled: o.value,
            onClick: w[4] || (w[4] = (S) => h())
          }, {
            default: K(() => [
              Y(p(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : N("", !0)
        ]),
        actions: K(({ row: S }) => [
          g("div", mw, [
            F(Ut, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: o.value,
              onClick: (x) => h(S)
            }, null, 8, ["label", "disabled", "onClick"]),
            F(Ut, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: o.value,
              onClick: (x) => k(S, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : N("", !0),
      a.value ? (f(), Q(Si(d.value ? un : "div"), Qe({ key: 2 }, d.value ? { modelValue: !0, title: r.value } : {}, {
        "onUpdate:modelValue": w[18] || (w[18] = (S) => {
          a.value = null, s.value = "";
        })
      }), {
        default: K(() => [
          g("form", {
            onSubmit: w[17] || (w[17] = Ue((S) => k(a.value), ["prevent"]))
          }, [
            s.value ? (f(), Q(E(ul), {
              key: 0,
              tone: "danger"
            }, {
              default: K(() => [
                Y(p(s.value), 1)
              ]),
              _: 1
            })) : N("", !0),
            g("div", pw, [
              d.value ? (f(), y(G, { key: 0 }, [
                F(dt, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": w[5] || (w[5] = (S) => a.value.number = S),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                F(dt, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": w[6] || (w[6] = (S) => a.value.type = S),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                F(Un, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": w[7] || (w[7] = (S) => a.value.isPrimary = S)
                }, {
                  default: K(() => [
                    Y(p(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (f(), y(G, { key: 1 }, [
                F(dt, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": w[8] || (w[8] = (S) => a.value.title = S),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                F(mn, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": w[9] || (w[9] = (S) => a.value.cityId = S),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: o.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                F(dt, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": w[10] || (w[10] = (S) => a.value.address = S),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                F(dt, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": w[11] || (w[11] = (S) => a.value.postalCode = S),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                F(dt, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": w[12] || (w[12] = (S) => a.value.latitude = S),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                F(dt, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": w[13] || (w[13] = (S) => a.value.longitude = S),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                F(Un, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": w[14] || (w[14] = (S) => a.value.isMain = S)
                }, {
                  default: K(() => [
                    Y(p(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              F(dt, {
                modelValue: a.value.description,
                "onUpdate:modelValue": w[15] || (w[15] = (S) => a.value.description = S),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            F(it, {
              type: "submit",
              busy: o.value
            }, {
              default: K(() => [
                Y(p(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            F(it, {
              variant: "outline",
              disabled: o.value,
              onClick: w[16] || (w[16] = (S) => {
                a.value = null, s.value = "";
              })
            }, {
              default: K(() => [
                Y(p(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : N("", !0)
    ]));
  }
}, gw = ["multiple", "accept", "disabled"], yw = ["disabled"], bw = {
  key: 0,
  class: "queued-files"
}, kw = ["disabled", "onClick", "aria-label"], ww = ["aria-label", "disabled"], Cw = {
  key: 2,
  role: "alert"
}, Os = {
  __name: "DropFile",
  props: /* @__PURE__ */ mt({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = wt(e, "modelValue"), l = T(), a = T(!1), i = T(""), o = document.documentElement.lang === "fa";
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
        class: rt(["drop-file", { over: a.value }]),
        onDragover: d[3] || (d[3] = Ue((c) => a.value = !e.disabled, ["prevent"])),
        onDragleave: d[4] || (d[4] = (c) => a.value = !1),
        onDrop: d[5] || (d[5] = Ue((c) => {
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
        }, null, 40, gw),
        g("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: d[1] || (d[1] = (c) => l.value.click())
        }, [
          d[6] || (d[6] = bd('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          g("span", null, [
            g("strong", null, p(e.max === 1 && n.value ? n.value.name : e.label), 1),
            g("small", null, p(e.max === 1 && n.value ? Math.ceil(n.value.size / 1024).toLocaleString(o ? "fa" : "en") + " KiB" : o ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, yw),
        e.max > 1 && ((r = n.value) != null && r.length) ? (f(), y("div", bw, [
          (f(!0), y(G, null, ve(n.value, (c, v) => (f(), y("button", {
            key: v,
            type: "button",
            disabled: e.disabled,
            onClick: (m) => n.value = n.value.filter((h, k) => k !== v),
            "aria-label": (o ? "حذف " : "Remove ") + c.name
          }, [
            g("bdi", null, p(c.name), 1),
            F(De, { name: "trash" })
          ], 8, kw))), 128))
        ])) : N("", !0),
        e.max === 1 && n.value ? (f(), y("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": o ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: d[2] || (d[2] = (c) => n.value = null)
        }, [
          F(De, { name: "trash" })
        ], 8, ww)) : N("", !0),
        i.value ? (f(), y("small", Cw, p(i.value), 1)) : N("", !0)
      ], 34);
    };
  }
}, Sw = { class: "operation-date" }, xw = ["aria-label", "value", "disabled", "required"], $w = ["name", "value"], Ew = {
  __name: "OperationDate",
  props: /* @__PURE__ */ mt([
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
    const t = e, n = wt(e, "modelValue"), l = T(""), a = T("");
    $e(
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
    return (o, s) => (f(), y("div", Sw, [
      F(oi, {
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
      }, null, 40, xw)) : N("", !0),
      g("input", {
        type: "hidden",
        name: e.field,
        value: n.value
      }, null, 8, $w)
    ]));
  }
}, Iw = ["data-array"], Ow = ["checked", "onChange"], Aw = ["disabled", "onClick"], Pw = ["disabled"], Tw = {
  key: 1,
  class: "wide"
}, Vw = {
  key: 1,
  class: "op-fields"
}, Rw = { key: 6 }, qw = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, Mw = ["name", "required"], Nw = ["value"], Lw = ["name", "required"], Dw = { value: !0 }, Uw = { value: !1 }, Fw = ["name", "minlength", "maxlength", "required"], Bw = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "dir"], Aa = {
  __name: "OpField",
  props: /* @__PURE__ */ mt(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var d, r;
    const t = e, n = new Set((r = (d = document.querySelector("#app")) == null ? void 0 : d.dataset.pages) == null ? void 0 : r.split(/\s+/)), l = z(() => {
      var k;
      if (i.value.type !== "string") return;
      const c = (k = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : k[1], v = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), m = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : v && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : v && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? c : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], h = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[m] || "inventory";
      return n.has(h) ? m : void 0;
    }), a = wt(e, "modelValue"), i = z(() => Ro(t.doc, t.schema) || {}), o = z(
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
        ((c = Ro(t.doc, i.value.items)) == null ? void 0 : c.type) === "object" ? {} : ""
      ];
    }
    return (c, v) => {
      var h, k;
      const m = _u("OpField", !0);
      return i.value.type === "array" ? (f(), y("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        g("legend", null, p(E(zt)(e.field, e.t)), 1),
        (h = i.value.items) != null && h.enum ? (f(!0), y(G, { key: 0 }, ve(i.value.items.enum, (b) => {
          var w;
          return f(), y("label", {
            key: b,
            class: "check"
          }, [
            g("input", {
              type: "checkbox",
              checked: (w = a.value) == null ? void 0 : w.includes(b),
              onChange: (S) => a.value = S.target.checked ? [...a.value || [], b] : a.value.filter((x) => x !== b)
            }, null, 40, Ow),
            Y(p(b), 1)
          ]);
        }), 128)) : (f(), y(G, { key: 1 }, [
          (f(!0), y(G, null, ve(a.value, (b, w) => (f(), y("fieldset", {
            class: "nested-row",
            key: w
          }, [
            g("legend", null, p(e.t("ردیف", "Row")) + " " + p((w + 1).toLocaleString(e.t("fa", "en"))), 1),
            F(m, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[w],
              "onUpdate:modelValue": (S) => a.value[w] = S,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            g("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: (S) => a.value.splice(w, 1)
            }, p(e.t("حذف ردیف", "Remove row")), 9, Aw)
          ]))), 128)),
          g("button", {
            type: "button",
            class: "link",
            disabled: ((k = a.value) == null ? void 0 : k.length) >= i.value.maxItems,
            onClick: u
          }, p(e.t("افزودن ردیف", "Add row")), 9, Pw)
        ], 64))
      ], 8, Iw)) : i.value.properties ? (f(), y("fieldset", Tw, [
        g("legend", null, p(E(zt)(e.field, e.t)), 1),
        a.value ? (f(), y("div", Vw, [
          (f(!0), y(G, null, ve(i.value.properties, (b, w) => {
            var S;
            return f(), Q(m, {
              key: w,
              field: w,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: b,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (S = i.value.required) == null ? void 0 : S.includes(w),
              modelValue: a.value[w],
              "onUpdate:modelValue": (x) => a.value[w] = x
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (f(), y("button", {
          key: 0,
          type: "button",
          onClick: v[0] || (v[0] = (b) => a.value = {})
        }, p(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && E(n).has("customers") && e.customer !== void 0 ? (f(), Q(yc, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": v[1] || (v[1] = (b) => a.value = b),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : l.value ? (f(), Q(Ua, {
        field: e.field,
        key: l.value,
        kind: l.value,
        label: E(zt)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": v[2] || (v[2] = (b) => a.value = b)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !o.value ? (f(), Q(Ew, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": v[3] || (v[3] = (b) => a.value = b),
        field: e.field,
        label: E(zt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : i.value.format === "password" && !o.value ? (f(), Q(Mi, {
        key: 5,
        modelValue: a.value,
        "onUpdate:modelValue": v[4] || (v[4] = (b) => a.value = b),
        name: e.field,
        label: E(zt)(e.field, e.t) + (e.required ? " *" : ""),
        "show-label": e.t("نمایش رمز عبور", "Show password"),
        autocomplete: "new-password",
        required: e.required,
        maxlength: i.value.maxLength,
        minlength: i.value.minLength
      }, null, 8, ["modelValue", "name", "label", "show-label", "required", "maxlength", "minlength"])) : (f(), y("label", Rw, [
        g("span", null, [
          Y(p(E(zt)(e.field, e.t)), 1),
          e.required ? (f(), y("b", qw, " *")) : N("", !0)
        ]),
        o.value ? (f(), Q(ot, { key: 0 }, {
          default: K(() => [
            Se(g("select", {
              name: e.field,
              "onUpdate:modelValue": v[5] || (v[5] = (b) => a.value = b),
              required: e.required
            }, [
              v[9] || (v[9] = g("option", { value: "" }, "—", -1)),
              (f(!0), y(G, null, ve(o.value, (b) => (f(), y("option", { value: b }, p(e.t(s[b] || b, b)), 9, Nw))), 256))
            ], 8, Mw), [
              [vt, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (f(), Q(ot, { key: 1 }, {
          default: K(() => [
            Se(g("select", {
              name: e.field,
              "onUpdate:modelValue": v[6] || (v[6] = (b) => a.value = b),
              required: e.required
            }, [
              v[10] || (v[10] = g("option", { value: "" }, "—", -1)),
              g("option", Dw, p(e.t("بله", "Yes")), 1),
              g("option", Uw, p(e.t("خیر", "No")), 1)
            ], 8, Lw), [
              [vt, a.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? Se((f(), y("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": v[7] || (v[7] = (b) => a.value = b),
          required: e.required
        }, null, 8, Fw)), [
          [Xe, a.value]
        ]) : Se((f(), y("input", {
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
          "onUpdate:modelValue": v[8] || (v[8] = (b) => a.value = b)
        }, null, 8, Bw)), [
          [os, a.value]
        ])
      ]));
    };
  }
}, jw = {
  key: 0,
  role: "alert"
}, zw = {
  key: 1,
  class: "team"
}, Hw = { class: "op-actions" }, Ww = ["disabled"], Kw = { class: "op-fields" }, Gw = ["disabled"], Jw = ["value"], _w = ["disabled"], Yw = { key: 2 }, Xw = { key: 3 }, Zw = ["onClick"], Qw = ["disabled", "onClick"], eC = { key: 4 }, tC = { class: "op-actions" }, nC = ["onClick"], lC = { key: 5 }, aC = { class: "op-actions" }, Yr = "/admin/api/team", iC = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = T(), n = T(), l = T(), a = T(""), i = T(""), o = T(!1);
    async function s(c) {
      if (!o.value) {
        o.value = !0, i.value = "";
        try {
          c && await et(Yr, "post", c), n.value = l.value = null, a.value = "", t.value = await et(Yr);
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
      await gn(e.t("این نقش حذف شود؟", "Delete role?")) && s({ role: c, remove: !0 });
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
    return tt(() => s()), (c, v) => {
      var m;
      return f(), y(G, null, [
        i.value ? (f(), y("p", jw, p(i.value), 1)) : N("", !0),
        t.value ? (f(), y("div", zw, [
          g("p", null, p(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          g("div", Hw, [
            g("button", {
              onClick: v[0] || (v[0] = (h) => {
                n.value = { name: "", scopes: [] }, l.value = null, a.value = "";
              })
            }, [
              F(De, {
                name: "plus",
                size: 16
              }),
              Y(p(e.t("نقش جدید", "New role")), 1)
            ]),
            g("button", {
              disabled: !t.value.roles.length,
              onClick: v[1] || (v[1] = (h) => u({ email: "", roleId: "", active: !0 }))
            }, [
              F(De, {
                name: "plus",
                size: 16
              }),
              Y(p(e.t("همکار جدید", "Add staff")), 1)
            ], 8, Ww)
          ]),
          n.value ? (f(), y("form", {
            key: 0,
            onSubmit: v[5] || (v[5] = Ue((h) => s({ role: n.value }), ["prevent"]))
          }, [
            g("label", null, [
              Y(p(e.t("نام نقش", "Role name")), 1),
              Se(g("input", {
                required: "",
                "onUpdate:modelValue": v[2] || (v[2] = (h) => n.value.name = h),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  Xe,
                  n.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            g("div", Kw, [
              (f(!0), y(G, null, ve(t.value.available, (h) => (f(), Q(Un, {
                class: "check",
                key: h,
                modelValue: n.value.scopes,
                "onUpdate:modelValue": v[3] || (v[3] = (k) => n.value.scopes = k),
                value: h
              }, {
                default: K(() => [
                  Y(p(e.t(
                    (h.endsWith(".read") ? "خواندن " : "نوشتن ") + (r[h.split(".")[0]] || h),
                    h
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (f(!0), y(G, null, ve(n.value.scopes.filter((h) => !t.value.available.includes(h)), (h) => (f(), y("small", null, p(h) + " · " + p(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            g("button", {
              disabled: o.value || !n.value.scopes.length
            }, [
              F(De, {
                name: "badge-check",
                size: 16
              }),
              Y(p(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, Gw),
            g("button", {
              type: "button",
              class: "link",
              onClick: v[4] || (v[4] = (h) => n.value = null)
            }, p(e.t("لغو", "Cancel")), 1)
          ], 32)) : N("", !0),
          l.value ? (f(), y("form", {
            key: 1,
            onSubmit: v[11] || (v[11] = Ue((h) => s({ member: l.value, password: a.value }), ["prevent"]))
          }, [
            g("label", null, [
              Y(p(e.t("ایمیل همکار", "Staff email")), 1),
              Se(g("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": v[6] || (v[6] = (h) => l.value.email = h)
              }, null, 512), [
                [
                  Xe,
                  l.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            F(Mi, {
              label: e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)"),
              "show-label": e.t("نمایش رمز عبور", "Show password"),
              name: "staffPassword",
              minlength: "12",
              maxlength: "256",
              autocomplete: "new-password",
              required: !l.value.id,
              modelValue: a.value,
              "onUpdate:modelValue": v[7] || (v[7] = (h) => a.value = h)
            }, null, 8, ["label", "show-label", "required", "modelValue"]),
            g("label", null, [
              Y(p(e.t("نقش", "Role")), 1),
              F(ot, null, {
                default: K(() => [
                  Se(g("select", {
                    name: "roleId",
                    "onUpdate:modelValue": v[8] || (v[8] = (h) => l.value.roleId = h),
                    required: ""
                  }, [
                    v[12] || (v[12] = g("option", { value: "" }, "—", -1)),
                    (f(!0), y(G, null, ve(t.value.roles, (h) => (f(), y("option", {
                      value: h.id
                    }, p(h.name), 9, Jw))), 256))
                  ], 512), [
                    [vt, l.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            F(Un, {
              kind: "switch",
              modelValue: l.value.active,
              "onUpdate:modelValue": v[9] || (v[9] = (h) => l.value.active = h)
            }, {
              default: K(() => [
                Y(p(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            g("button", { disabled: o.value }, [
              F(De, {
                name: "badge-check",
                size: 16
              }),
              Y(p(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, _w),
            g("button", {
              type: "button",
              class: "link",
              onClick: v[10] || (v[10] = (h) => {
                l.value = null, a.value = "";
              })
            }, p(e.t("لغو", "Cancel")), 1)
          ], 32)) : N("", !0),
          !t.value.roles.length && !n.value ? (f(), y("p", Yw, p(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : N("", !0),
          t.value.roles.length ? (f(), y("h3", Xw, p(e.t("نقش‌ها", "Roles")), 1)) : N("", !0),
          (f(!0), y(G, null, ve(t.value.roles, (h) => (f(), y("div", {
            key: h.id,
            class: "op-actions"
          }, [
            g("strong", null, p(h.name), 1),
            g("button", {
              class: "link",
              onClick: (k) => {
                n.value = { ...h, scopes: [...h.scopes] }, l.value = null, a.value = "";
              }
            }, [
              F(De, {
                name: "pencil",
                size: 16
              }),
              Y(p(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, Zw),
            g("button", {
              class: "link",
              disabled: o.value || t.value.members.some((k) => k.roleId === h.id),
              onClick: (k) => d(h)
            }, [
              F(De, {
                name: "trash",
                size: 16
              }),
              Y(p(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Qw)
          ]))), 128)),
          t.value.members.length ? (f(), y("h3", eC, p(e.t("همکاران", "Staff")), 1)) : N("", !0),
          (f(!0), y(G, null, ve(t.value.members, (h) => {
            var k;
            return f(), y("div", tC, [
              g("bdi", null, p(h.email), 1),
              Y(p((k = t.value.roles.find((b) => b.id === h.roleId)) == null ? void 0 : k.name) + " · " + p(h.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              g("button", {
                class: "link",
                onClick: (b) => u(h)
              }, [
                F(De, {
                  name: "pencil",
                  size: 16
                }),
                Y(p(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, nC)
            ]);
          }), 256)),
          (m = t.value.events) != null && m.length ? (f(), y("details", lC, [
            g("summary", null, p(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (f(!0), y(G, null, ve(t.value.events, (h) => {
              var k;
              return f(), y("div", aC, [
                g("time", null, p(new Date(h.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                g("bdi", null, p(h.actor === "owner" ? e.t("مالک", "Owner") : ((k = t.value.members.find((b) => b.id === h.actor)) == null ? void 0 : k.email) || h.actor), 1),
                g("bdi", null, p(h.operation), 1),
                g("strong", null, p(h.status), 1)
              ]);
            }), 256))
          ])) : N("", !0)
        ])) : N("", !0)
      ], 64);
    };
  }
}, oC = ["id"], sC = { key: 0 }, rC = {
  key: 1,
  class: "session-bar"
}, uC = { class: "list-tools" }, dC = {
  key: 0,
  class: "resource-bar"
}, cC = ["disabled", "aria-label"], fC = { value: "" }, vC = { value: "wallet" }, mC = { value: "checkout" }, pC = {
  key: 1,
  class: "resource-bar"
}, hC = ["value", "disabled", "aria-label"], gC = ["value"], yC = { class: "op-actions" }, bC = ["aria-expanded"], kC = ["disabled"], wC = { class: "op-actions" }, CC = ["data-method"], SC = { class: "action-heading" }, xC = { key: 0 }, $C = ["value", "disabled"], EC = ["value"], IC = ["disabled"], OC = {
  key: 0,
  class: "wide"
}, AC = {
  key: 1,
  class: "wide",
  role: "status"
}, PC = { key: 0 }, TC = { key: 0 }, VC = { key: 0 }, RC = {
  key: 4,
  class: "dt server-footer"
}, qC = { class: "dt-foot" }, MC = {
  key: 0,
  class: "page-size"
}, NC = ["disabled"], LC = ["value"], DC = { "aria-live": "polite" }, UC = {
  key: 3,
  class: "op-actions"
}, FC = ["onClick"], BC = {
  key: 4,
  role: "status"
}, jC = ["href"], zC = {
  key: 10,
  role: "note"
}, HC = {
  key: 11,
  class: "op-actions"
}, WC = ["data-action", "disabled", "onClick"], io = "/v1/api/Receipt/BasedOnInvoice", KC = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var ne;
    const t = e, n = t.t, l = Rt(), a = Rt([]), i = T(""), o = T({}), s = T({}), u = Rt(), d = Rt(), r = T(!1), c = T(""), v = T(""), m = T(!1), h = T(), k = T(), b = T(), w = document.querySelector("#app").dataset.grants.split(" "), S = w.includes("owner"), x = S || w.includes(t.module + ".write"), C = z(() => a.value.find((P) => P.key === i.value)), D = new Set((ne = document.querySelector("#app").dataset.pages) == null ? void 0 : ne.split(/\s+/)), R = z(() => {
      var P;
      return ((P = C.value) == null ? void 0 : P.path) === "/v1/api/Order/WalletTopUps";
    }), L = z(() => {
      var P;
      return ((P = C.value) == null ? void 0 : P.key) === "post /v1/api/Invoice" && D.has("customers") && D.has("inventory");
    }), M = T(!1), U = T(!1), H = z(() => a.value.find((P) => P.path === t.home && P.method === "get") || a.value.find((P) => P.method === "get")), ie = z(() => a.value.filter((P) => P.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(P.path))), ue = z(() => a.value.filter((P) => P.method === "get" && (t.module === "referral" ? P.path.endsWith("/search") : P.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(P.resource)))), pe = z(() => ue.value.includes(C.value)), J = T(), W = z(() => {
      var P;
      return ((P = C.value) == null ? void 0 : P.path) === "/v1/api/Receipt" && C.value.method === "post";
    }), ee = z(() => {
      var P, I;
      return ((P = C.value) == null ? void 0 : P.path) === io && ((I = J.value) == null ? void 0 : I.id);
    }), B = z(() => {
      var P, I;
      return Number(((P = s.value) == null ? void 0 : P.discount) || 0) + (((I = s.value) == null ? void 0 : I.drafts) || []).reduce((X, Ee) => X + Number(Ee.amount || 0), 0);
    }), A = z(() => {
      var P;
      return (ee.value || W.value) && (!((P = s.value.drafts) != null && P.length) || s.value.drafts.some((I) => {
        var X, Ee;
        return !((X = I.number) != null && X.trim()) || !((Ee = I.bankAccountId) != null && Ee.trim()) || !I.date || !(I.amount > 0);
      }) || !s.value.date || ee.value && B.value !== Number(J.value.netPrice) || W.value && !s.value.customerId && !s.value.phoneNumber);
    }), V = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function $(P) {
      var Ee, xe;
      const I = (Ee = C.value) == null ? void 0 : Ee.path;
      if (!I || C.value.method !== "get") return;
      const X = ((xe = V[I]) == null ? void 0 : xe[P]) || (pe.value && I.endsWith("/Paged") ? I.replace("/Paged", P === "put" ? "/{id}" : "") : null);
      return a.value.find((Ze) => Ze.method === P && Ze.path === X);
    }
    const O = z(() => $("put")), Z = z(() => $("post"));
    function Ne(P) {
      const I = ue.value.find((X) => X.key === P);
      !I || r.value || (M.value = !1, Ce.value = void 0, re(I), Be());
    }
    function Re(P, I) {
      ze();
      const X = Object.values(P.schema.properties || {});
      U.value = P.method !== "get" && !P.binary && P.schema.type !== "array" && X.length + P.params.length <= 5 && !X.some((Ee) => Ee.$ref || ["object", "array"].includes(Ee.type)), re(P, I);
    }
    const Ce = T();
    function ze() {
      var P;
      _.value && ((P = C.value) == null ? void 0 : P.method) === "get" && (Ce.value = { key: i.value, params: { ...o.value } });
    }
    async function ce() {
      const P = Le.value;
      try {
        const I = await et("/v1/api/Customer/" + encodeURIComponent(P.id));
        if (Le.value !== P) return;
        d.value ? d.value = I : u.value = I;
      } catch {
        c.value = n("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function He() {
      if (r.value) return;
      U.value = M.value = !1;
      const P = Ce.value;
      Ce.value = void 0, P ? (re(a.value.find((I) => I.key === P.key)), o.value = P.params, Be()) : H.value && (re(H.value), Be());
    }
    const he = z(() => {
      var xe, Ze;
      const P = Le.value;
      if (!P) return [];
      const I = P.orderId || (t.module === "order" ? P.id : null), X = P.invoiceId || (t.module === "invoice" ? P.id : null), Ee = P.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          I,
          n("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          Ee,
          n("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          X,
          n("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          I,
          n("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((Ze = (xe = C.value) == null ? void 0 : xe.resource) != null && Ze.endsWith("Customer")) ? P.id : null,
          n("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([lt, , , Je]) => Je && lt !== t.anchor && document.getElementById(lt));
    });
    let le;
    function fe([P, I, X, Ee]) {
      const xe = document.getElementById(P);
      xe && (location.hash && (location.hash = P), xe.dispatchEvent(
        new CustomEvent("record", { detail: { path: I, key: X, value: Ee } })
      ), xe.scrollIntoView({ block: "start" }));
    }
    function q() {
      if (!le || r.value) return;
      const { path: P, key: I, value: X } = le;
      le = null;
      const Ee = a.value.find((xe) => xe.method === "get" && xe.path === P);
      Ee && (re(Ee), o.value[I] = X, Be());
    }
    function j(P) {
      r.value || (le = P.detail, b.value.open ? q() : b.value.open = !0);
    }
    tt(() => b.value.addEventListener("record", j)), Ot(() => {
      le = null;
    });
    const _ = z(() => {
      const P = u.value;
      return Array.isArray(P) ? P : Array.isArray(P == null ? void 0 : P.items) && !P.id && !P.ticket ? P.items : Array.isArray(P == null ? void 0 : P.keys) ? P.keys : null;
    }), de = T({}), ae = z(
      () => {
        var P;
        return ((P = _.value) == null ? void 0 : P.map((I, X) => ({
          ...I,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((Ee) => {
            var xe, Ze;
            return ((xe = I[Ee]) == null ? void 0 : xe.title) || ((Ze = I[Ee]) == null ? void 0 : Ze.name);
          }).map((Ee) => [Ee, I[Ee].title || I[Ee].name])),
          ...t.module === "referral" && I.typeId ? { referralType: de.value[I.typeId] || "—" } : {},
          _idx: X
        }))) || [];
      }
    ), oe = z(() => {
      const P = Array.from(new Set(ae.value.flatMap((X) => Object.keys(X)))).filter(
        (X) => X !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(X) || X === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(X)) && ae.value.some((Ee) => Ee[X] != null && typeof Ee[X] != "object")
      ), I = [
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
      return [...new Set(I.concat(P))].filter((X) => P.includes(X)).map((X) => {
        var Ee;
        return {
          key: X,
          label: zt(X, n),
          width: 150,
          type: typeof ((Ee = ae.value.find((xe) => xe[X] != null)) == null ? void 0 : Ee[X]) == "number" ? "number" : "text",
          format: (xe) => xe == null || xe === "" ? "—" : t.module === "licensing" && X === "status" ? n({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[xe] || xe, xe) : t.module === "payment" && X === "provider" ? { 1: n("سپ", "SEP"), 2: n("ایران تراکنش", "Iran Tarakonesh") }[xe] || xe : t.module === "payment" && X === "status" ? [null, n("ایجادشده", "Created"), n("در انتظار", "Pending"), n("موفق", "Succeeded"), n("ناموفق", "Failed"), n("لغوشده", "Cancelled"), n("منقضی", "Expired")][xe] || xe : X === "customerType" && [1, 2].includes(Number(xe)) ? Number(xe) === 1 ? n("حقیقی", "Individual") : n("حقوقی", "Company") : typeof xe == "boolean" ? xe ? n("بله", "Yes") : n("خیر", "No") : /At(Utc)?$/.test(X) && typeof xe == "string" && Number.isFinite(Date.parse(xe)) ? new Date(xe).toLocaleString(n("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && X === "status" && ["settled", "accrued", "cancelled"].includes(xe) ? n({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[xe], xe) : t.module === "referral" && X === "status" && [1, 2].includes(xe) ? xe === 1 ? n("فعال", "Active") : n("معلق", "Suspended") : xe
        };
      });
    }), ke = z(() => {
      var P, I, X;
      return ((X = (I = (P = l.value) == null ? void 0 : P.servers) == null ? void 0 : I[0]) == null ? void 0 : X.url) || "";
    }), ye = z(
      () => a.value.filter(
        (P) => {
          var I, X, Ee, xe, Ze, lt, Je, Ke, gt, Qt;
          return P.path === io && ((I = C.value) == null ? void 0 : I.resource) === "Invoice" && C.value.method === "get" && ((X = Le.value) == null ? void 0 : X.id) && !Le.value.isPaid && Le.value.netPrice > 0 || P.resource === ((Ee = C.value) == null ? void 0 : Ee.resource) && P !== C.value && (P.path.includes("{") || P.params.some((Pe) => Pe.name === "id") || ((xe = P.schema.properties) == null ? void 0 : xe.id) || ((Ze = P.schema.properties) == null ? void 0 : Ze.paymentId)) && !(t.module === "order" && P.path.endsWith((lt = Le.value) != null && lt.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Je = Le.value) == null ? void 0 : Je.status) === "Revoked" && P.method !== "get") && !(t.module === "licensing" && (P.path.endsWith("/resume") && ((Ke = Le.value) == null ? void 0 : Ke.status) !== "Suspended" || P.path.endsWith("/suspend") && ((gt = Le.value) == null ? void 0 : gt.status) !== "Active")) && !(P.path.startsWith("/attributions/") && ((Qt = Le.value) == null ? void 0 : Qt.status) !== "accrued") && !P.path.endsWith("/upload") && !P.path.endsWith("/download");
        }
      )
    ), ge = T(!1), se = T({}), Te = z(() => {
      var P;
      return ((P = C.value) == null ? void 0 : P.method) === "get" ? C.value.params.filter((I) => I.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(I.name)) : [];
    }), be = z(() => Te.value.filter((P) => o.value[P.name] != null && o.value[P.name] !== ""));
    function Ve(P = !1) {
      const I = { ...o.value };
      for (const { name: X } of Te.value) I[X] = P ? void 0 : se.value[X];
      te.value && (I.pageNumber = 1), o.value = I, ge.value = !1, Be();
    }
    const Oe = z(() => Number(o.value.pageNumber) || 1), te = z(
      () => {
        var P;
        return (P = C.value) == null ? void 0 : P.params.some((I) => I.name === "pageNumber");
      }
    ), me = z(
      () => {
        var P, I, X;
        return ((P = u.value) == null ? void 0 : P.hasNext) ?? (((I = u.value) == null ? void 0 : I.totalCount) != null ? Oe.value * (u.value.pageSize || o.value.pageSize || 20) < u.value.totalCount : ((X = _.value) == null ? void 0 : X.length) >= (o.value.pageSize || 20));
      }
    );
    function re(P, I) {
      var X, Ee, xe, Ze, lt;
      if (P) {
        J.value = I, i.value = P.key, o.value = t.module === "payment" && P === H.value ? { purpose: "" } : {}, s.value = P.schema.type === "array" ? [] : {}, u.value = d.value = k.value = h.value = void 0, c.value = v.value = "";
        for (const Je of P.params) {
          const Ke = (I == null ? void 0 : I[Je.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Je.name];
          Ke != null && (o.value[Je.name] = Ke);
        }
        if (W.value) {
          const Je = /* @__PURE__ */ new Date(), Ke = new Date(Je.getTime() - Je.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          s.value = { date: Ke, idempotencyKey: crypto.randomUUID(), drafts: [{ date: Ke }] };
        }
        if ((X = P.schema.properties) != null && X.tenantId && (s.value.tenantId = "local"), I) {
          if (P.method === "put" && !P.path.endsWith("/Status") || P.path === "/licenses/amend")
            for (const Je in P.schema.properties)
              I[Je] != null && (s.value[Je] = JSON.parse(JSON.stringify(I[Je])));
          if (P.method === "put") for (const Je of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (Ee = P.schema.properties) != null && Ee[Je + "Id"] && ((xe = I[Je]) != null && xe.id) && (s.value[Je + "Id"] = I[Je].id);
          if ((Ze = P.schema.properties) != null && Ze.id && (s.value.id = I.id), P.path === io) {
            const Je = /* @__PURE__ */ new Date(), Ke = new Date(Je.getTime() - Je.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            s.value = { invoiceId: I.id, date: Ke, discount: 0, drafts: [{ date: Ke, amount: I.netPrice }] };
          }
          (lt = P.schema.properties) != null && lt.paymentId && (s.value.paymentId = I.id), P.path === "/tickets/reply" && (k.value = I.id), P.method === "get" && P.params.every((Je) => !Je.required || o.value[Je.name]) && Be(), b.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function Ae(P) {
      if (m.value = P.target.open, !m.value) {
        Ce.value = void 0, U.value = M.value = !1, d.value = u.value = void 0, h.value = null, o.value = {}, s.value = {};
        return;
      }
      if (r.value) return;
      if (!l.value)
        try {
          l.value = await et("/admin/docs/" + t.module + "/openapi.json"), a.value = ib(l.value, t.module, n, x, S, t.anchor);
        } catch {
          c.value = n(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (le) {
        q();
        return;
      }
      const I = a.value.find((X) => X.path === t.home && X.method === "get") || a.value.find((X) => X.method === "get");
      re(I), I && await Be();
    }
    function Ie(P) {
      let I = P.path;
      const X = new URLSearchParams();
      for (const Ee of P.params) {
        const xe = o.value[Ee.name];
        if (Ee.in === "path") {
          if (!xe || [".", ".."].includes(xe) || /[/?#\\]/.test(xe))
            throw Error(n("شناسه را بررسی کنید.", "Check the identifier."));
          I = I.replace("{" + Ee.name + "}", encodeURIComponent(xe));
        } else xe != null && xe !== "" && X.set(Ee.name, xe);
      }
      return P.path === "/tickets/search" && X.set("preview", "1"), ke.value + I + (X.size ? "?" + X : "");
    }
    async function Be() {
      var I, X, Ee, xe, Ze;
      if (r.value) return;
      const P = C.value;
      if (!A.value) {
        if (P.binary && !h.value) {
          c.value = n("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(P.method !== "get" && !await gn(
          [
            P.title,
            R.value ? s.value.phoneNumber : ((I = J.value) == null ? void 0 : I.serialNumber) || ((X = J.value) == null ? void 0 : X.number) || ((Ee = J.value) == null ? void 0 : Ee.code) || o.value.id || s.value.id || s.value.paymentId || s.value.code,
            P.path === "/licenses/renew" && !s.value.expiresAtUtc ? n("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            P.path.startsWith("/attributions/") && J.value ? n("کمیسیون", "Commission") + " " + Number(J.value.commission).toLocaleString(n("fa", "en")) + " " + (s.value.settlementRef || "") : "",
            W.value ? B.value.toLocaleString(n("fa", "en")) : "",
            ee.value ? n("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            s.value.broadcast ? n("ارسال به همه", "Broadcast to everyone") : "",
            n("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          P.method === "delete"
        ))) {
          r.value = !0, c.value = v.value = "", u.value = d.value = void 0;
          try {
            let lt = ii(s.value);
            P.binary && (lt = h.value), P.path === "/tickets/reply" && ((xe = h.value) != null && xe.length) && (lt.attachments = await S0(ke.value, lt.id, h.value));
            const Je = await et(
              Ie(P),
              P.method,
              P.method === "get" ? void 0 : lt
            );
            if (!m.value) return;
            if (u.value = Je, t.module === "referral" && P.path === "/referrers/search" && et(ke.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((Ke) => {
              de.value = Object.fromEntries(((Ke == null ? void 0 : Ke.items) || []).map((gt) => [gt.id, gt.name]));
            }).catch(() => {
            }), P.method !== "get")
              if (U.value = !1, v.value = n("عملیات انجام شد.", "Saved."), Ce.value && a.value.some((Ke) => Ke.key === Ce.value.key && (ue.value.includes(Ke) || V[Ke.path]) && Ke.resource === P.resource) && ["put", "post"].includes(P.method)) {
                const Ke = Ce.value;
                Ce.value = void 0, M.value = !1, re(a.value.find((gt) => gt.key === Ke.key)), o.value = Ke.params, u.value = await et(Ie(C.value)), v.value = n("تغییر ثبت شد.", "Saved.");
              } else if (W.value) {
                re(H.value);
                try {
                  u.value = await et(Ie(H.value)), v.value = n("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  c.value = n("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (ee.value) {
                const Ke = J.value.id, gt = a.value.find((Qt) => Qt.method === "get" && Qt.path === "/v1/api/Invoice/{id}");
                if (gt) {
                  re(gt), o.value.id = Ke;
                  try {
                    u.value = await et(Ie(gt)), v.value = n("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    c.value = n("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((Ze = J.value) != null && Ze.id && (t.module === "order" && P.path.startsWith("/v1/api/Order/{id}") && P.method !== "delete" || t.module === "licensing" && P.path.startsWith("/licenses/"))) {
                const Ke = J.value.id, gt = a.value.find((Qt) => Qt.method === "get" && Qt.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (gt) {
                  re(gt), o.value.id = Ke;
                  try {
                    u.value = await et(Ie(gt)), v.value = n("تغییر ثبت شد.", "Saved.");
                  } catch {
                    c.value = n("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(P.path) || R.value) && (Je != null && Je.id)) {
                const Ke = a.value.find((gt) => gt.method === "get" && gt.path === (R.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (Ke) {
                  re(Ke), o.value.id = Je.id;
                  try {
                    u.value = await et(Ie(Ke));
                  } catch {
                    c.value = n("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else P.path === "/tickets/reply" ? (re(a.value.find((Ke) => Ke.path === "/tickets/find")), o.value.id = lt.id, u.value = await et(Ie(C.value))) : Je || (re(
                a.value.find((Ke) => Ke.path === t.home && Ke.method === "get") || a.value.find((Ke) => Ke.method === "get")
              ), u.value = await et(Ie(C.value)), v.value = n("تغییر ثبت شد.", "Saved."));
          } catch (lt) {
            c.value = {
              401: n("دوباره وارد شوید.", "Please sign in again."),
              403: n("اجازه این عملیات را ندارید.", "Access denied."),
              404: n("موردی پیدا نشد.", "Not found."),
              409: n("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[lt.status] || lt.message || n("درخواست انجام نشد.", "Request failed.");
          } finally {
            r.value = !1;
          }
        }
      }
    }
    function _e(P) {
      o.value.pageNumber = Oe.value + P, Be();
    }
    function st(P) {
      ze(), d.value = _.value[P._idx];
      const I = ye.value.find(
        (X) => X.method === "get" && (X.path.endsWith("/{id}") || X.path.endsWith("/find"))
      );
      I && d.value.id && re(I, d.value);
    }
    const kt = z(() => C.value && (C.value !== H.value && !pe.value || !!d.value)), Le = z(
      () => {
        var P, I, X;
        return d.value || ((P = u.value) == null ? void 0 : P.ticket) || ((I = u.value) != null && I.id || (X = u.value) != null && X.code ? u.value : null);
      }
    );
    return (P, I) => {
      var X, Ee, xe, Ze, lt, Je, Ke, gt, Qt;
      return f(), y("details", {
        ref_key: "root",
        ref: b,
        class: "op",
        id: e.anchor,
        onToggle: Ue(Ae, ["self"])
      }, [
        g("summary", null, [
          Y(p(e.title) + " ", 1),
          E(x) ? N("", !0) : (f(), y("small", sC, p(E(n)("فقط خواندن", "Read only")), 1)),
          kt.value ? (f(), Q(it, {
            key: 1,
            class: "return-list",
            "icon-label": E(n)("بازگشت به فهرست", "Back to list"),
            disabled: r.value,
            onClick: Ue(He, ["stop", "prevent"])
          }, {
            default: K(() => [
              F(De, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : N("", !0)
        ]),
        m.value ? (f(), y(G, { key: 0 }, [
          e.module === "identity" ? (f(), Q(iC, {
            key: 0,
            t: E(n)
          }, null, 8, ["t"])) : N("", !0),
          F(Pl, {
            message: c.value,
            tone: "danger",
            onDismiss: I[0] || (I[0] = (Pe) => c.value = "")
          }, null, 8, ["message"]),
          F(Pl, {
            message: v.value,
            tone: "success",
            duration: 5e3,
            onDismiss: I[1] || (I[1] = (Pe) => v.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && C.value === H.value && !M.value ? (f(), y("div", rC, [
            g("span", null, p(E(n)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + p(((X = u.value) == null ? void 0 : X.activeSessions) ?? "–"), 1),
            E(x) && ((Ee = u.value) == null ? void 0 : Ee.activeSessions) > 1 ? (f(), y("button", {
              key: 0,
              onClick: I[2] || (I[2] = (Pe) => Re(a.value.find((We) => We.path === "/admin/api/sessions/others")))
            }, [
              F(De, { name: "log-out" }),
              Y(p(E(n)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : N("", !0)
          ])) : N("", !0),
          C.value ? (f(), y(G, { key: 2 }, [
            g("div", uC, [
              e.module === "payment" && C.value === H.value && !d.value ? (f(), y("div", dC, [
                F(ot, null, {
                  default: K(() => [
                    Se(g("select", {
                      "onUpdate:modelValue": I[3] || (I[3] = (Pe) => o.value.purpose = Pe),
                      disabled: r.value,
                      "aria-label": E(n)("نوع پرداخت", "Payment purpose"),
                      onChange: I[4] || (I[4] = (Pe) => _e(1 - Oe.value))
                    }, [
                      g("option", fC, p(E(n)("همهٔ پرداخت‌ها", "All payments")), 1),
                      g("option", vC, p(E(n)("شارژ کیف پول", "Wallet top-ups")), 1),
                      g("option", mC, p(E(n)("خرید", "Checkout")), 1)
                    ], 40, cC), [
                      [vt, o.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : N("", !0),
              pe.value && !d.value ? (f(), y("div", pC, [
                F(ot, null, {
                  default: K(() => [
                    g("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: r.value,
                      "aria-label": E(n)("نوع فهرست", "List type"),
                      onChange: I[5] || (I[5] = (Pe) => Ne(Pe.target.value))
                    }, [
                      (f(!0), y(G, null, ve(ue.value, (Pe) => (f(), y("option", {
                        key: Pe.key,
                        value: Pe.key
                      }, p(Pe.title), 9, gC))), 128))
                    ], 40, hC)
                  ]),
                  _: 1
                }),
                Z.value && !ie.value.includes(Z.value) ? (f(), Q(it, {
                  key: 0,
                  class: "add-action",
                  disabled: r.value,
                  onClick: I[6] || (I[6] = (Pe) => Re(Z.value))
                }, {
                  default: K(() => [
                    F(De, { name: "plus" }),
                    Y(p(Z.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : N("", !0)
              ])) : N("", !0),
              g("div", yC, [
                kt.value ? N("", !0) : (f(), y(G, { key: 0 }, [
                  (f(!0), y(G, null, ve(pe.value && C.value !== H.value ? ie.value.filter((Pe) => Pe === Z.value) : ie.value, (Pe) => (f(), Q(it, {
                    class: "add-action",
                    key: Pe.key,
                    disabled: r.value,
                    onClick: (We) => Re(Pe)
                  }, {
                    default: K(() => [
                      F(De, {
                        name: "plus",
                        size: 16
                      }),
                      Y(p(Pe.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]))), 128)),
                  g("button", {
                    type: "button",
                    class: "link advanced",
                    "aria-expanded": M.value,
                    onClick: I[7] || (I[7] = (Pe) => M.value = !M.value)
                  }, p(E(n)("عملیات پیشرفته", "Advanced actions")), 9, bC)
                ], 64))
              ]),
              !kt.value && !M.value && Te.value.length ? (f(), y("button", {
                key: 2,
                class: "server-filter",
                disabled: r.value,
                onClick: I[8] || (I[8] = (Pe) => {
                  se.value = { ...o.value }, ge.value = !0;
                })
              }, [
                F(De, { name: "funnel" }),
                Y(p(E(n)("فیلتر", "Filter")) + " " + p(be.value.length || ""), 1)
              ], 8, kC)) : N("", !0)
            ]),
            ge.value ? (f(), Q(un, {
              key: 0,
              modelValue: ge.value,
              "onUpdate:modelValue": I[11] || (I[11] = (Pe) => ge.value = Pe),
              drawer: "",
              title: E(n)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: K(() => [
                g("form", {
                  class: "server-query",
                  onSubmit: I[10] || (I[10] = Ue((Pe) => Ve(), ["prevent"]))
                }, [
                  (f(!0), y(G, null, ve(Te.value, (Pe) => (f(), Q(Aa, {
                    key: Pe.name,
                    schema: Pe.schema,
                    doc: l.value,
                    field: Pe.name,
                    modelValue: se.value[Pe.name],
                    "onUpdate:modelValue": (We) => se.value[Pe.name] = We,
                    path: C.value.path,
                    t: E(n)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  g("div", wC, [
                    F(it, { type: "submit" }, {
                      default: K(() => [
                        Y(p(E(n)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    g("button", {
                      type: "button",
                      class: "link",
                      onClick: I[9] || (I[9] = (Pe) => Ve(!0))
                    }, p(E(n)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : N("", !0),
            (f(), Q(Si(U.value ? un : "div"), Qe(U.value ? { modelValue: !0, title: C.value.title } : {}, {
              "onUpdate:modelValue": I[17] || (I[17] = (Pe) => {
                Pe || He();
              })
            }), {
              default: K(() => {
                var Pe;
                return [
                  U.value && c.value ? (f(), Q(E(ul), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: K(() => [
                      Y(p(c.value), 1)
                    ]),
                    _: 1
                  })) : N("", !0),
                  Se(g("form", {
                    class: "action-form",
                    "data-method": C.value.method,
                    onSubmit: Ue(Be, ["prevent"])
                  }, [
                    g("div", SC, [
                      g("strong", null, [
                        Y(p(C.value.title) + " ", 1),
                        J.value ? (f(), y("bdi", xC, p(J.value.serialNumber || J.value.number || J.value.code || J.value.title || J.value.name), 1)) : N("", !0)
                      ]),
                      g("span", null, p(C.value.method === "get" ? E(n)("مشاهده", "Read") : C.value.method === "delete" ? E(n)("حذف", "Delete") : C.value.method === "post" ? E(n)("ثبت یا اجرا", "Submit") : E(n)("ویرایش", "Edit")), 1)
                    ]),
                    Se(g("label", null, [
                      Y(p(E(n)("عملیات", "Action")), 1),
                      F(ot, null, {
                        default: K(() => [
                          g("select", {
                            value: i.value,
                            disabled: r.value,
                            onChange: I[12] || (I[12] = (We) => re(a.value.find((At) => At.key === We.target.value)))
                          }, [
                            (f(!0), y(G, null, ve(a.value, (We) => (f(), y("option", {
                              key: We.key,
                              value: We.key
                            }, p(We.title), 9, EC))), 128))
                          ], 40, $C)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [xn, M.value || !U.value && !_.value && C.value === H.value]
                    ]),
                    (f(), y("fieldset", {
                      key: i.value,
                      disabled: r.value,
                      class: "op-fields"
                    }, [
                      (f(!0), y(G, null, ve(C.value.params.filter((We) => !(J.value && We.in === "path") && (!te.value || !["pageNumber", "pageSize"].includes(We.name))), (We) => (f(), Q(Aa, {
                        key: We.name,
                        schema: We.schema,
                        doc: l.value,
                        field: We.name,
                        modelValue: o.value[We.name],
                        "onUpdate:modelValue": (At) => o.value[We.name] = At,
                        required: We.required,
                        path: C.value.path,
                        t: E(n)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      W.value ? (f(), y("p", OC, p(E(n)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + p(B.value.toLocaleString(E(n)("fa", "en"))), 1)) : N("", !0),
                      ee.value ? (f(), y("p", AC, [
                        Y(p(E(n)("مبلغ فاکتور", "Invoice total")) + " " + p(Number(J.value.netPrice).toLocaleString(E(n)("fa", "en"))) + " · " + p(E(n)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + p(B.value.toLocaleString(E(n)("fa", "en"))) + " ", 1),
                        A.value ? (f(), y("span", PC, p(E(n)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : N("", !0)
                      ])) : N("", !0),
                      R.value ? (f(), Q(P0, {
                        key: 2,
                        modelValue: s.value,
                        "onUpdate:modelValue": I[13] || (I[13] = (We) => s.value = We),
                        t: E(n)
                      }, null, 8, ["modelValue", "t"])) : N("", !0),
                      L.value ? (f(), Q(W0, {
                        key: 3,
                        modelValue: s.value,
                        "onUpdate:modelValue": I[14] || (I[14] = (We) => s.value = We),
                        t: E(n)
                      }, null, 8, ["modelValue", "t"])) : N("", !0),
                      (f(!0), y(G, null, ve(L.value || R.value ? {} : ee.value ? Object.fromEntries(Object.entries(C.value.schema.properties).filter(([We]) => ["drafts", "date", "description", "discount"].includes(We))) : C.value.schema.properties, (We, At) => {
                        var Rs;
                        return Se((f(), Q(Aa, {
                          key: "b" + At,
                          schema: We,
                          doc: l.value,
                          field: At,
                          customer: C.value.schema.properties.customerId ? s.value.customerId || "" : void 0,
                          modelValue: s.value[At],
                          "onUpdate:modelValue": (xc) => s.value[At] = xc,
                          required: (Rs = C.value.schema.required) == null ? void 0 : Rs.includes(At),
                          path: C.value.path,
                          t: E(n)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [xn, !(W.value && ["idempotencyKey", "invoiceId"].includes(At)) && !(J.value && At === "id" && ["licensing", "referral"].includes(e.module)) && !(Ce.value && C.value.method === "put" && (e.module === "referral" && At === "id" || e.module === "discount" && At === "code")) && (C.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(At))]
                        ]);
                      }), 128)),
                      C.value.schema.type === "array" ? (f(), Q(Aa, {
                        key: 4,
                        schema: C.value.schema,
                        doc: l.value,
                        field: "items",
                        modelValue: s.value,
                        "onUpdate:modelValue": I[15] || (I[15] = (We) => s.value = We),
                        path: C.value.path,
                        t: E(n)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : N("", !0),
                      C.value.binary || C.value.path === "/tickets/reply" ? (f(), Q(Os, {
                        key: 5,
                        modelValue: h.value,
                        "onUpdate:modelValue": I[16] || (I[16] = (We) => h.value = We),
                        max: C.value.path === "/tickets/reply" ? 5 : 1,
                        limit: C.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: E(n)("پیوست خصوصی", "Private attachment"),
                        disabled: r.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : N("", !0)
                    ], 8, IC)),
                    C.value.method !== "get" ? (f(), y("small", TC, p(E(n)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : N("", !0),
                    F(it, {
                      disabled: A.value || (R.value ? !s.value.userId : L.value && (!((Pe = s.value.items) != null && Pe.length) || s.value.items.some((We) => We.netPrice < 0 || !We.itemId) || !Number.isSafeInteger(Math.trunc(s.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: C.value.method === "delete" ? "danger" : "primary",
                      busy: r.value
                    }, {
                      default: K(() => [
                        Y(p(r.value ? E(n)("در حال اجرا…", "Working…") : C.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, CC), [
                    [xn, M.value || e.module !== "identity" && (C.value.method !== "get" || !Le.value) && (C.value !== H.value && !pe.value || !_.value && !r.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && C.value === H.value && _.value && !M.value ? (f(), Q(sw, {
              key: 1,
              initial: u.value,
              base: ke.value,
              t: E(n),
              write: E(x)
            }, null, 8, ["initial", "base", "t", "write"])) : _.value && !d.value ? (f(), y(G, { key: 2 }, [
              te.value && _.value.length ? (f(), y("small", VC, p(E(n)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : N("", !0),
              oe.value.length ? (f(), Q(dl, {
                key: i.value + Oe.value,
                title: e.title,
                columns: oe.value,
                rows: ae.value,
                "row-key": "_idx",
                onOpen: st,
                views: ["table", "cards"],
                features: { actions: !0, filters: !te.value, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !te.value, size: !te.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: E(n)("fa", "en")
              }, {
                actions: K(({ row: Pe }) => [
                  O.value ? (f(), Q(Ut, {
                    key: 0,
                    icon: "pencil",
                    label: E(n)("ویرایش", "Edit"),
                    disabled: r.value,
                    onClick: (We) => Re(O.value, _.value[Pe._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : N("", !0),
                  F(Ut, {
                    icon: "eye",
                    label: E(n)("جزئیات", "Details"),
                    disabled: r.value,
                    onClick: (We) => st(Pe)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : _.value.length ? (f(), Q(Lo, {
                key: 2,
                value: _.value,
                t: E(n)
              }, null, 8, ["value", "t"])) : (f(), Q(E(Es), {
                key: 3,
                title: E(n)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              te.value ? (f(), y("div", RC, [
                g("div", qC, [
                  C.value.params.some((Pe) => Pe.name === "pageSize") ? (f(), y("label", MC, [
                    Y(p(E(n)("ردیف", "Rows")) + " ", 1),
                    F(ot, null, {
                      default: K(() => [
                        Se(g("select", {
                          "onUpdate:modelValue": I[18] || (I[18] = (Pe) => o.value.pageSize = Pe),
                          disabled: r.value,
                          onChange: I[19] || (I[19] = (Pe) => _e(1 - Oe.value))
                        }, [
                          (f(), y(G, null, ve([10, 20, 50, 100], (Pe) => g("option", {
                            key: Pe,
                            value: Pe
                          }, p(Pe.toLocaleString(E(n)("fa", "en"))), 9, LC)), 64))
                        ], 40, NC), [
                          [
                            vt,
                            o.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : N("", !0),
                  g("span", DC, p(E(n)("صفحهٔ ", "Page ")) + p(Oe.value.toLocaleString(E(n)("fa", "en"))), 1),
                  Oe.value > 1 || me.value ? (f(), Q(E(ba), {
                    key: 1,
                    "model-value": Oe.value,
                    locale: E(n)("fa", "en"),
                    total: Math.max(Oe.value + +!!me.value, Math.ceil((((xe = u.value) == null ? void 0 : xe.totalCount) || 0) / (o.value.pageSize || 20))),
                    "onUpdate:modelValue": I[20] || (I[20] = (Pe) => !r.value && _e(Pe - Oe.value))
                  }, null, 8, ["model-value", "locale", "total"])) : N("", !0)
                ])
              ])) : N("", !0)
            ], 64)) : N("", !0),
            he.value.length ? (f(), y("div", UC, [
              (f(!0), y(G, null, ve(he.value, (Pe) => (f(), y("button", {
                class: "link",
                onClick: (We) => fe(Pe)
              }, p(Pe[4]), 9, FC))), 256))
            ])) : N("", !0),
            (Ze = u.value) != null && Ze.token || (lt = u.value) != null && lt.activationKey ? (f(), y("p", BC, p(E(n)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : N("", !0),
            e.module === "customer" && ((Je = Le.value) != null && Je.id) && ((Ke = C.value.resource) != null && Ke.endsWith("Customer")) && C.value.method === "get" ? (f(), Q(hw, {
              key: Le.value.id,
              customer: Le.value,
              write: E(x),
              t: E(n),
              onReload: ce
            }, null, 8, ["customer", "write", "t"])) : N("", !0),
            Le.value && C.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Le.value.items) || e.module === "payment" && Le.value.amount != null) ? (f(), Q(dk, {
              key: 6,
              record: Le.value,
              module: e.module,
              t: E(n)
            }, null, 8, ["record", "module", "t"])) : Le.value && ["customer", "referral", "discount"].includes(e.module) ? (f(), Q(yk, {
              key: 7,
              record: Le.value,
              types: de.value,
              module: e.module,
              t: E(n)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || M.value) && (d.value != null || !_.value && u.value != null) ? (f(), Q(Lo, {
              key: 8,
              value: d.value ?? u.value,
              t: E(n)
            }, null, 8, ["value", "t"])) : N("", !0),
            (gt = u.value) != null && gt.ticket ? (f(!0), y(G, { key: 9 }, ve(u.value.messages, (Pe) => (f(), y(G, null, [
              (f(!0), y(G, null, ve(E(hc)(Pe), (We, At) => (f(), y("a", {
                key: We,
                href: ke.value + "/tickets/download?id=" + encodeURIComponent(u.value.ticket.id) + "&file=" + encodeURIComponent(We.slice(6)),
                download: ""
              }, p(E(n)("دریافت پیوست", "Download attachment")) + " · " + p(Pe.authorName) + " · " + p(At + 1), 9, jC))), 128))
            ], 64))), 256)) : N("", !0),
            e.module === "payment" && ((Qt = Le.value) == null ? void 0 : Qt.status) === 3 && E(x) ? (f(), y("p", zC, p(E(n)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : N("", !0),
            Le.value ? (f(), y("div", HC, [
              (f(!0), y(G, null, ve(ye.value, (Pe) => (f(), y("button", {
                "data-action": Pe.key,
                key: Pe.key,
                disabled: r.value,
                onClick: (We) => Re(Pe, Le.value)
              }, p(Pe.title), 9, WC))), 128))
            ])) : N("", !0)
          ], 64)) : N("", !0)
        ], 64)) : N("", !0)
      ], 40, oC);
    };
  }
};
function jt(e, t, n, l, a) {
  return (i) => () => we(KC, { module: e, anchor: t, title: i(n, l), home: a, t: i });
}
const GC = jt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), JC = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: GC
}, Symbol.toStringTag, { value: "Module" })), _C = ["id"], YC = { class: "place-actions" }, XC = { key: 1 }, ZC = { key: 1 }, As = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], n = T([]), l = T([]), a = T(!1), i = T(""), o = T(""), s = T({}), u = T(!1), d = T(!1), r = z(() => n.value.map(_r)), c = z(() => t[e.depth]), v = z(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...c.value.code ? [{ key: c.value.code, label: c.value.caption, width: 140 }] : []]);
    async function m(S, x = "GET", C) {
      const D = await fetch("/v1/api/" + S, { method: x, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: C && JSON.stringify(C) });
      if (!D.ok) throw Error(D.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return x === "GET" ? D.json() : null;
    }
    let h;
    async function k() {
      h == null || h.abort();
      const S = h = new AbortController(), x = e.depth;
      a.value = !0, i.value = "";
      try {
        const [C, D] = await Promise.all([Do(t[x].api, S.signal), x ? Do(t[x - 1].api, S.signal) : []]);
        if (S.signal.aborted) return;
        l.value = C.map((R) => ({ ...R, parent: _r(R.province || R.country || {}).label })), n.value = D;
      } catch {
        S.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        S === h && (a.value = !1);
      }
    }
    function b(S = {}, x = !1) {
      var C, D;
      i.value = o.value = "", s.value = { ...S, parentId: ((C = S.province) == null ? void 0 : C.id) || ((D = S.country) == null ? void 0 : D.id) }, d.value = x, u.value = !0;
    }
    async function w() {
      var M, U;
      if (a.value) return;
      const { id: S, name: x } = s.value;
      if (!(x != null && x.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: C, code: D } = c.value, R = n.value.find((H) => H.id === s.value.parentId);
      if (e.depth && !R && !d.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const L = { name: x.trim(), countryId: e.depth === 1 ? R == null ? void 0 : R.id : (M = R == null ? void 0 : R.country) == null ? void 0 : M.id, provinceId: e.depth === 2 ? R == null ? void 0 : R.id : void 0 };
      D && (L[D] = ((U = s.value[D]) == null ? void 0 : U.trim()) || null), a.value = !0;
      try {
        await m(C + (S ? "/" + S : ""), d.value ? "DELETE" : S ? "PUT" : "POST", d.value ? void 0 : L), u.value = !1, o.value = d.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (H) {
        i.value = H.message;
        return;
      } finally {
        a.value = !1;
      }
      await k();
    }
    return (S, x) => (f(), y("details", {
      id: e.anchor,
      class: "places",
      onToggle: x[8] || (x[8] = Ue((C) => C.target.open && k(), ["self"]))
    }, [
      g("summary", null, p(c.value.title), 1),
      u.value ? N("", !0) : (f(), Q(Pl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: x[0] || (x[0] = (C) => i.value = "")
      }, null, 8, ["message"])),
      F(Pl, {
        tone: "success",
        message: o.value,
        duration: 5e3,
        onDismiss: x[1] || (x[1] = (C) => o.value = "")
      }, null, 8, ["message"]),
      (f(), Q(dl, {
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
        toolbar: K(() => [
          F(it, {
            class: "add-action",
            disabled: a.value,
            onClick: x[2] || (x[2] = (C) => b())
          }, {
            default: K(() => [
              Y(p(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: K(({ row: C }) => [
          g("div", YC, [
            F(Ut, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (D) => b(C)
            }, null, 8, ["label", "disabled", "onClick"]),
            F(Ut, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (D) => b(C, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      F(un, {
        modelValue: u.value,
        "onUpdate:modelValue": [
          x[6] || (x[6] = (C) => u.value = C),
          x[7] || (x[7] = (C) => i.value = "")
        ],
        title: c.value.title
      }, {
        default: K(() => [
          g("form", {
            onSubmit: Ue(w, ["prevent"])
          }, [
            i.value ? (f(), Q(E(ul), {
              key: 0,
              tone: "danger"
            }, {
              default: K(() => [
                Y(p(i.value), 1)
              ]),
              _: 1
            })) : N("", !0),
            d.value ? (f(), y("p", XC, p(s.value.name) + " · " + p(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (f(), y(G, { key: 2 }, [
              F(dt, {
                modelValue: s.value.name,
                "onUpdate:modelValue": x[3] || (x[3] = (C) => s.value.name = C),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (f(), Q(mn, {
                key: 0,
                modelValue: s.value.parentId,
                "onUpdate:modelValue": x[4] || (x[4] = (C) => s.value.parentId = C),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: r.value,
                disabled: !!s.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : N("", !0),
              e.depth && s.value.id ? (f(), y("small", ZC, p(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : N("", !0),
              c.value.code ? (f(), Q(dt, {
                key: 2,
                modelValue: s.value[c.value.code],
                "onUpdate:modelValue": x[5] || (x[5] = (C) => s.value[c.value.code] = C),
                name: c.value.code,
                label: c.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : N("", !0)
            ], 64)),
            F(it, {
              type: "submit",
              tone: d.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: K(() => [
                Y(p(d.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, _C));
  }
}, QC = (e) => () => we(As, { t: e, depth: 2, anchor: "cities" }), eS = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: QC
}, Symbol.toStringTag, { value: "Module" })), tS = jt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), nS = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: tS
}, Symbol.toStringTag, { value: "Module" })), lS = { class: "library" }, aS = ["data-bytes"], iS = { dir: "ltr" }, oS = ["max", "value", "aria-label"], sS = {
  key: 0,
  class: "resume-media"
}, rS = ["max", "value", "aria-label"], uS = ["disabled"], dS = ["disabled"], cS = ["disabled"], fS = {
  key: 2,
  class: "file-actions"
}, vS = ["disabled"], mS = ["disabled"], pS = ["disabled"], hS = ["disabled", "aria-pressed"], gS = ["disabled"], yS = { key: 0 }, bS = { key: 1 }, kS = { value: "" }, wS = {
  key: 3,
  role: "alert"
}, CS = ["disabled"], SS = ["aria-label"], xS = ["aria-pressed", "disabled", "onClick"], $S = { value: "" }, ES = ["disabled"], IS = {
  key: 4,
  role: "alert"
}, OS = { role: "status" }, AS = { class: "media-cards" }, PS = ["aria-pressed", "onClick"], TS = { key: 0 }, VS = ["src", "alt"], RS = { key: 2 }, qS = { key: 5 }, MS = {
  key: 6,
  class: "pair"
}, NS = ["disabled"], LS = ["disabled"], DS = ["src", "alt"], US = ["href"], FS = {
  key: 1,
  role: "alert"
}, BS = ["disabled"], jS = ["disabled"], bc = /* @__PURE__ */ Ge({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = t, l = T([]), a = T([]), i = T(0), o = T(0), s = T(0), u = T(0), d = T(""), r = T(""), c = T(!1), v = T(!1), m = T(""), h = T(""), k = T(!1), b = T(), w = T(), S = T(""), x = T(!!e.picker), C = (he) => "/media/library/" + he;
    function D(he) {
      return he < 1024 ? he.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        he >= 1073741824 ? he / 1073741824 : he >= 1048576 ? he / 1048576 : he / 1024
      ) + (he >= 1073741824 ? " GiB" : he >= 1048576 ? " MiB" : " KiB");
    }
    async function R(he, le = "GET", fe) {
      const q = await fetch("/api/v1/media" + he, {
        method: le,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": fe instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: fe,
        cache: "no-store"
      });
      if (!q.ok) throw q.status;
      if (q.status !== 204) return q.json();
    }
    async function L(he) {
      if (!v.value) {
        v.value = !0, m.value = "", h.value = "";
        try {
          await he();
        } catch (le) {
          const fe = {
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
          m.value = fe[Number(le)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          v.value = !1;
        }
      }
    }
    const M = T([]), U = T(!1), H = T(""), ie = T(""), ue = T(!1), pe = z(() => Array.from(new Set(a.value.flatMap((he) => he.split("/").map((le, fe, q) => q.slice(0, fe + 1).join("/")))))), J = z(() => pe.value.filter((he) => he.split("/").slice(0, -1).join("/") === r.value)), W = z(() => r.value ? r.value.split("/").map((he, le, fe) => fe.slice(0, le + 1).join("/")) : []);
    function ee(he) {
      r.value = S.value = he, d.value = "", c.value = !1, L(() => $());
    }
    function B(he) {
      if (e.picker) return n("pick", he.id);
      if (!U.value) return ce(he);
      M.value = M.value.includes(he) ? M.value.filter((le) => le !== he) : [...M.value, he];
    }
    function A(he) {
      m.value = "", H.value = he, ie.value = he === "rename" ? r.value : he === "create" && r.value ? r.value + "/" : "", ue.value = !0;
    }
    function V() {
      L(async () => {
        const he = H.value === "move";
        await R("?organize=1", "POST", JSON.stringify({
          action: H.value,
          source: he || H.value === "create" ? "" : r.value,
          destination: ie.value.trim(),
          files: he ? M.value.map(({ id: le, revision: fe }) => ({ id: le, revision: fe })) : []
        })), r.value = S.value = H.value === "remove" ? W.value.at(-2) || "" : ie.value.trim(), ue.value = U.value = !1, d.value = "", c.value = !1, await $(), h.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function $(he = 0) {
      const le = await R(
        "?" + new URLSearchParams({
          q: d.value,
          folder: r.value,
          unused: c.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(he)
        })
      );
      M.value = [], l.value = le.files, a.value = le.folders, i.value = le.used, o.value = le.quota, s.value = le.total, u.value = he;
    }
    const O = T(), Z = T(0);
    let Ne = "";
    function Re() {
      location.hash === "#library" && !e.picker && L(() => $());
    }
    tt(() => window.addEventListener("hashchange", Re)), Ot(() => window.removeEventListener("hashchange", Re)), tt(() => L(async () => {
      await $();
      try {
        const he = await Is(e.picker);
        Ne = he.key, O.value = he.pending;
      } catch {
        Ne = "";
      }
    }));
    function Ce() {
      L(async () => {
        await ri(Ne, O.value, R, () => {
        }, !0), O.value = void 0, w.value = void 0;
      });
    }
    function ze() {
      var le;
      const he = ((le = O.value) == null ? void 0 : le.file) || w.value;
      he && L(async () => {
        var j;
        const fe = ((j = O.value) == null ? void 0 : j.params) || { name: he.name, imageOnly: String(!!e.picker), public: String(x.value), folder: S.value };
        if (!O.value && Ne && he.size > 0 && he.size <= 67108864 && crypto.randomUUID)
          try {
            O.value = await C0(Ne, he, fe);
          } catch {
            Ne = "";
          }
        const q = O.value ? await ri(Ne, O.value, R, (_) => Z.value = _) : await si(() => R("?" + new URLSearchParams(fe), "POST", he));
        O.value = void 0, S.value = fe.folder, d.value = "", r.value = S.value, c.value = !1, w.value = void 0, await $(), h.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + q.name, e.picker && q.thumbnail && n("pick", q.id);
      });
    }
    function ce(he) {
      m.value = "", b.value = { ...he }, k.value = !0;
    }
    async function He(he = !1) {
      const le = b.value;
      he && !await gn(e.t("فایل حذف شود؟ ", "Delete file? ") + le.name) || L(async () => {
        await R(
          "/" + le.id,
          he ? "DELETE" : "PUT",
          JSON.stringify({
            name: le.name,
            folder: le.folder,
            public: le.public,
            alt: le.alt,
            revision: le.revision
          })
        ), k.value = !1, await $(), h.value = e.t("انجام شد.", "Done.");
      });
    }
    return (he, le) => (f(), y("div", lS, [
      g("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        g("strong", null, p(e.t("فضای مصرف‌شده", "Storage used")), 1),
        g("span", null, p((o.value ? i.value / o.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        g("bdi", iS, p(D(i.value)) + " / " + p(D(o.value)), 1),
        g("small", null, p(i.value.toLocaleString(e.t("fa", "en"))) + " " + p(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        g("progress", {
          class: rt({ occupied: i.value > 0 }),
          max: o.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, oS)
      ], 8, aS),
      O.value ? (f(), y("div", sS, [
        g("bdi", null, p(O.value.file.name), 1),
        g("span", null, p(O.value.params.folder || e.t("ریشه", "Root")) + " · " + p(O.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        g("progress", {
          max: O.value.file.size,
          value: Z.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, rS),
        g("button", {
          disabled: v.value,
          onClick: ze
        }, p(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, uS),
        g("button", {
          disabled: v.value,
          onClick: Ce
        }, p(e.t("لغو", "Cancel")), 9, dS)
      ])) : (f(), y("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Ue(ze, ["prevent"])
      }, [
        F(Os, {
          modelValue: w.value,
          "onUpdate:modelValue": le[0] || (le[0] = (fe) => w.value = fe),
          disabled: v.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        F(dt, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: S.value,
          "onUpdate:modelValue": le[1] || (le[1] = (fe) => S.value = fe),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? N("", !0) : (f(), Q(Un, {
          key: 0,
          kind: "switch",
          modelValue: x.value,
          "onUpdate:modelValue": le[2] || (le[2] = (fe) => x.value = fe)
        }, {
          default: K(() => [
            Y(p(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        g("button", {
          class: "add-action",
          disabled: v.value || !w.value
        }, p(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, cS)
      ], 32)),
      g("small", null, p(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? N("", !0) : (f(), y("div", fS, [
        g("button", {
          class: "add-action",
          disabled: v.value,
          onClick: le[3] || (le[3] = (fe) => A("create"))
        }, p(e.t("پوشهٔ جدید", "New folder")), 9, vS),
        r.value ? (f(), y("button", {
          key: 0,
          disabled: v.value,
          onClick: le[4] || (le[4] = (fe) => A("rename"))
        }, p(e.t("تغییر مسیر پوشه", "Rename folder")), 9, mS)) : N("", !0),
        r.value && !J.value.length && !s.value ? (f(), y("button", {
          key: 1,
          disabled: v.value,
          onClick: le[5] || (le[5] = (fe) => A("remove"))
        }, p(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, pS)) : N("", !0),
        g("button", {
          disabled: v.value,
          "aria-pressed": U.value,
          onClick: le[6] || (le[6] = (fe) => {
            U.value = !U.value, M.value = [];
          })
        }, p(U.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, hS),
        M.value.length ? (f(), y("button", {
          key: 2,
          disabled: v.value,
          onClick: le[7] || (le[7] = (fe) => A("move"))
        }, p(e.t("انتقال", "Move")) + " · " + p(M.value.length.toLocaleString(e.t("fa", "en"))), 9, gS)) : N("", !0)
      ])),
      F(un, {
        modelValue: ue.value,
        "onUpdate:modelValue": le[10] || (le[10] = (fe) => ue.value = fe),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: K(() => [
          g("form", {
            class: "staff-card-form",
            onSubmit: Ue(V, ["prevent"])
          }, [
            H.value === "remove" ? (f(), y("p", yS, [
              Y(p(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              g("bdi", null, p(r.value), 1)
            ])) : H.value === "move" ? (f(), y("label", bS, [
              Y(p(e.t("مقصد", "Destination")), 1),
              F(ot, null, {
                default: K(() => [
                  Se(g("select", {
                    "onUpdate:modelValue": le[8] || (le[8] = (fe) => ie.value = fe),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    g("option", kS, p(e.t("ریشه", "Root")), 1),
                    (f(!0), y(G, null, ve(pe.value, (fe) => (f(), y("option", { key: fe }, p(fe), 1))), 128))
                  ], 512), [
                    [vt, ie.value]
                  ])
                ]),
                _: 1
              })
            ])) : (f(), Q(dt, {
              key: 2,
              modelValue: ie.value,
              "onUpdate:modelValue": le[9] || (le[9] = (fe) => ie.value = fe),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            m.value ? (f(), y("p", wS, p(m.value), 1)) : N("", !0),
            g("button", { disabled: v.value }, p(H.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, CS)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (f(), y("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (f(!0), y(G, null, ve(["", ...W.value, ...J.value], (fe) => (f(), y("button", {
          type: "button",
          "aria-pressed": r.value === fe,
          disabled: v.value,
          onClick: (q) => ee(fe)
        }, [
          F(De, {
            name: "folder-open",
            size: 17
          }),
          Y(p(fe.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, xS))), 256))
      ], 8, SS)) : N("", !0),
      g("form", {
        class: "media-tools media-search",
        onSubmit: le[15] || (le[15] = Ue((fe) => L(() => $()), ["prevent"]))
      }, [
        F(dt, {
          modelValue: d.value,
          "onUpdate:modelValue": le[11] || (le[11] = (fe) => d.value = fe),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        g("label", null, [
          Y(p(e.t("پوشه", "Folder")), 1),
          F(ot, null, {
            default: K(() => [
              Se(g("select", {
                "onUpdate:modelValue": le[12] || (le[12] = (fe) => r.value = fe),
                onChange: le[13] || (le[13] = (fe) => ee(r.value))
              }, [
                g("option", $S, p(e.t("همه", "All")), 1),
                (f(!0), y(G, null, ve(pe.value, (fe) => (f(), y("option", { key: fe }, p(fe), 1))), 128))
              ], 544), [
                [vt, r.value]
              ])
            ]),
            _: 1
          })
        ]),
        F(Un, {
          modelValue: c.value,
          "onUpdate:modelValue": le[14] || (le[14] = (fe) => c.value = fe)
        }, {
          default: K(() => [
            Y(p(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        g("button", { disabled: v.value }, p(e.t("جست‌وجو در رسانه", "Find media")), 9, ES)
      ], 32),
      m.value && !k.value && !ue.value ? (f(), y("p", IS, p(m.value), 1)) : N("", !0),
      g("p", OS, p(v.value ? e.t("در حال پردازش…", "Working…") : h.value), 1),
      g("div", AS, [
        (f(!0), y(G, null, ve(l.value, (fe) => (f(), y("button", {
          key: fe.id,
          type: "button",
          class: "asset",
          "aria-pressed": U.value ? M.value.includes(fe) : void 0,
          onClick: (q) => B(fe)
        }, [
          U.value ? (f(), y("span", TS, p(M.value.includes(fe) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : N("", !0),
          fe.thumbnail ? (f(), y("img", {
            key: 1,
            src: C(fe.id) + "?thumb=1",
            alt: fe.alt,
            loading: "lazy"
          }, null, 8, VS)) : (f(), y("bdi", RS, p(fe.mime), 1)),
          le[25] || (le[25] = Y()),
          g("bdi", null, p(fe.name), 1),
          g("small", null, p(fe.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + p(D(fe.size + fe.thumbnail)) + " · " + p(fe.references) + " " + p(e.t("ارجاع", "links")), 1)
        ], 8, PS))), 128))
      ]),
      !s.value && !v.value ? (f(), y("p", qS, p(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : N("", !0),
      s.value > 30 ? (f(), y("div", MS, [
        g("button", {
          type: "button",
          disabled: !u.value,
          onClick: le[16] || (le[16] = (fe) => L(() => $(u.value - 30)))
        }, p(e.t("قبلی", "Previous")), 9, NS),
        g("button", {
          type: "button",
          disabled: u.value + 30 >= s.value,
          onClick: le[17] || (le[17] = (fe) => L(() => $(u.value + 30)))
        }, p(e.t("بعدی", "Next")), 9, LS)
      ])) : N("", !0),
      F(un, {
        modelValue: k.value,
        "onUpdate:modelValue": le[24] || (le[24] = (fe) => k.value = fe),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: K(() => [
          b.value ? (f(), y("form", {
            key: 0,
            onSubmit: le[23] || (le[23] = Ue((fe) => He(), ["prevent"]))
          }, [
            g("bdi", null, p(b.value.id), 1),
            b.value.thumbnail ? (f(), y("img", {
              key: 0,
              src: C(b.value.id) + "?thumb=1",
              alt: b.value.alt
            }, null, 8, DS)) : N("", !0),
            F(dt, {
              required: "",
              modelValue: b.value.name,
              "onUpdate:modelValue": le[18] || (le[18] = (fe) => b.value.name = fe),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            F(dt, {
              modelValue: b.value.folder,
              "onUpdate:modelValue": le[19] || (le[19] = (fe) => b.value.folder = fe),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            F(dt, {
              modelValue: b.value.alt,
              "onUpdate:modelValue": le[20] || (le[20] = (fe) => b.value.alt = fe),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            F(Un, {
              modelValue: b.value.public,
              "onUpdate:modelValue": le[21] || (le[21] = (fe) => b.value.public = fe),
              disabled: !!b.value.references
            }, {
              default: K(() => [
                Y(p(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            g("a", {
              href: C(b.value.id) + "?download=1"
            }, p(e.t("دریافت فایل", "Download")), 9, US),
            m.value ? (f(), y("p", FS, p(m.value), 1)) : N("", !0),
            g("button", { disabled: v.value }, p(e.t("ذخیرهٔ فایل", "Save file")), 9, BS),
            g("button", {
              class: "link",
              type: "button",
              disabled: v.value || !!b.value.references,
              onClick: le[22] || (le[22] = (fe) => He(!0))
            }, p(e.t("حذف فایل", "Delete file")), 9, jS)
          ], 32)) : N("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), ui = /* @__PURE__ */ Ge({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = T(!1), l = t, a = document.body.dataset.media !== "false";
    return (i, o) => a ? (f(), y(G, { key: 0 }, [
      g("button", {
        type: "button",
        class: "link",
        onClick: o[0] || (o[0] = (s) => n.value = !0)
      }, p(e.label), 1),
      (f(), Q(ki, { to: "body" }, [
        F(un, {
          modelValue: n.value,
          "onUpdate:modelValue": o[2] || (o[2] = (s) => n.value = s),
          title: e.label
        }, {
          default: K(() => [
            n.value ? (f(), Q(bc, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: o[1] || (o[1] = (s) => {
                l("pick", s), n.value = !1;
              })
            }, null, 8, ["t"])) : N("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : N("", !0);
  }
}), zS = ["id"], HS = ["aria-pressed", "onClick"], WS = { class: "pub-grid" }, KS = ["placeholder", "aria-label"], GS = { class: "pub-line" }, JS = { key: 0 }, _S = ["onClick", "aria-pressed"], YS = ["title"], XS = {
  key: 0,
  "aria-hidden": "true"
}, ZS = ["value"], QS = { key: 0 }, ex = { key: 0 }, tx = { class: "pub-line" }, nx = ["aria-label"], lx = {
  key: 0,
  class: "pub-check"
}, ax = ["onUpdate:modelValue"], ix = ["value"], ox = { class: "pub-line" }, sx = ["src"], rx = ["onClick"], ux = { key: 6 }, dx = { class: "pub-line" }, cx = ["onUpdate:modelValue", "aria-label"], fx = { class: "pub-check" }, vx = ["disabled"], mx = ["href"], px = ["disabled"], hx = {
  role: "status",
  "aria-live": "polite"
}, kc = /* @__PURE__ */ Ge({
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
    }, i = T([]), o = T([]), s = T([]), u = T([]), d = T({}), r = T("page"), c = T("header"), v = T(!1), m = T(""), h = T(""), k = T(""), b = T(""), w = T({}), S = T({}), x = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function C(A) {
      const V = A ? { ...i.value.find(($) => $.id === A.id) || A } : t ? {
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
        ...V
      }, b.value = (V.tags || []).join("، ");
      for (const $ of Object.keys(x)) {
        const O = V[$] ? new Date(V[$]) : null, Z = O ? new Date(O.getTime() - O.getTimezoneOffset() * 6e4).toISOString() : "";
        w.value[$] = Z.slice(0, 10), S.value[$] = Z.slice(11, 16) || "00:00";
      }
    }
    C();
    async function D(A, V = "GET", $) {
      const O = await fetch(A, {
        method: V,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: $ ? JSON.stringify($) : void 0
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
    async function R(A) {
      if (!v.value) {
        v.value = !0, m.value = "";
        try {
          await A();
        } catch (V) {
          m.value = V.message;
        } finally {
          v.value = !1;
        }
      }
    }
    async function L() {
      const [A, V, $] = await Promise.all([
        D(n),
        D("/api/v1/catalog/taxonomy"),
        t ? D("/api/v1/content") : null
      ]);
      i.value = A, s.value = V.terms, o.value = $ || A, await M();
    }
    async function M() {
      const A = await D(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(k.value)
      ), V = u.value.filter(
        ($) => {
          var O;
          return d.value.target === $.id || ((O = d.value.products) == null ? void 0 : O.includes($.id));
        }
      );
      u.value = [
        ...new Map([...V, ...A].map(($) => [$.id, $])).values()
      ];
    }
    function U(A) {
      t ? c.value = A : r.value = A, h.value = "", m.value = "", C();
    }
    const H = z(
      () => i.value.filter(
        (A) => t ? A.location === c.value : A.kind === r.value
      )
    );
    function ie(A, V) {
      const $ = [A.title || A.name];
      let O = A.parent;
      for (; O && $.length < 10; ) {
        const Z = V.find((Ne) => Ne.id === O);
        if (!Z) break;
        $.unshift(Z.title || Z.name), O = Z.parent;
      }
      return $.join(" / ");
    }
    const ue = z(() => {
      const A = t ? H.value : i.value.filter((Re) => Re.kind === "category"), V = /* @__PURE__ */ new Map(), $ = new Set(A.map((Re) => Re.id));
      for (const Re of A) {
        const Ce = $.has(Re.parent) ? Re.parent : "";
        V.has(Ce) || V.set(Ce, []), V.get(Ce).push(Re);
      }
      const O = [], Z = /* @__PURE__ */ new Set();
      function Ne(Re, Ce, ze) {
        for (const ce of (V.get(Re) || []).sort((He, he) => He.position - he.position || He.title.localeCompare(he.title, "fa"))) {
          if (Z.has(ce.id)) continue;
          Z.add(ce.id);
          const He = ze || ce.id === d.value.id;
          O.push({ ...ce, depth: Ce, omit: He, label: ie(ce, A), branch: V.has(ce.id) }), Ne(ce.id, Ce + 1, He);
        }
      }
      return Ne("", 0, !1), O;
    }), pe = z(() => ue.value.filter((A) => !A.omit)), J = z(() => (t || r.value === "category" ? ue.value : H.value.map((V) => ({ ...V, label: ie(V, i.value), depth: 0 }))).filter((V) => Jt(V.label).includes(Jt(h.value))));
    function W(A) {
      const V = A === "product" ? u.value : A === "brand" || A === "category" ? s.value.filter((O) => O.kind === A) : o.value.filter(
        (O) => O.kind === (A === "topic" ? "category" : A)
      ), $ = V.map((O) => ({ value: O.id, label: ie(O, V) }));
      if (A === "product")
        for (const O of t ? [d.value.target] : d.value.products || [])
          O && !$.some((Z) => Z.value === O) && $.push({
            value: O,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + O.slice(0, 8)
          });
      return $;
    }
    async function ee(A = !1) {
      if (!A && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        m.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const V = { ...d.value };
      delete V.label, !(A && !await gn(e.t("این مورد حذف شود؟", "Delete this entry?"))) && R(async () => {
        if (!t) {
          V.tags = b.value.split(/[,،]/).map(($) => $.trim()).filter(Boolean);
          for (const $ of Object.keys(x))
            V[$] = w.value[$] ? (/* @__PURE__ */ new Date(
              w.value[$] + "T" + (S.value[$] || "00:00")
            )).toISOString() : null;
        }
        await D(
          n + (V.id ? "/" + V.id : ""),
          A ? "DELETE" : V.id ? "PUT" : "POST",
          A ? { revision: V.revision } : V
        ), C(), await L(), m.value = A ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function B(A) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[A.kind] + "/" + encodeURIComponent(A.slug);
    }
    return (A, V) => (f(), y("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: V[25] || (V[25] = Ue(($) => $.target.open && R(L), ["self"]))
    }, [
      g("summary", null, p(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      g("nav", null, [
        (f(!0), y(G, null, ve(t ? a : l, ($, O) => (f(), y("button", {
          "aria-pressed": O === (t ? c.value : r.value),
          onClick: (Z) => U(String(O))
        }, p($), 9, HS))), 256))
      ]),
      g("div", WS, [
        g("div", null, [
          Se(g("input", {
            type: "search",
            "onUpdate:modelValue": V[0] || (V[0] = ($) => h.value = $),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, KS), [
            [Xe, h.value]
          ]),
          g("div", GS, [
            g("button", {
              class: "link",
              onClick: V[1] || (V[1] = ($) => C())
            }, p(e.t("＋ مورد جدید", "New entry")), 1),
            g("button", {
              class: "link",
              onClick: V[2] || (V[2] = ($) => R(L))
            }, p(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !J.value.length && !v.value ? (f(), y("p", JS, p(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : N("", !0),
          g("ul", null, [
            (f(!0), y(G, null, ve(J.value, ($) => (f(), y("li", {
              key: $.id,
              class: rt({ child: $.depth }),
              style: ln({ paddingInlineStart: Math.min($.depth, 5) * 14 + "px" })
            }, [
              g("button", {
                type: "button",
                class: "link",
                onClick: (O) => C($),
                "aria-pressed": d.value.id === $.id
              }, [
                g("bdi", {
                  title: $.label
                }, [
                  $.depth ? (f(), y("span", XS, "↳ ")) : N("", !0),
                  Y(p($.depth && !h.value ? $.title : $.label), 1)
                ], 8, YS),
                g("small", null, p($.published ? $.start && Date.parse($.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : $.end && Date.parse($.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, _S)
            ], 6))), 128))
          ])
        ]),
        (f(), y("form", {
          onSubmit: V[24] || (V[24] = Ue(($) => ee(), ["prevent"])),
          key: d.value.id || r.value + c.value
        }, [
          g("label", null, [
            Y(p(e.t("عنوان", "Title")), 1),
            Se(g("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": V[3] || (V[3] = ($) => d.value.title = $),
              dir: "auto"
            }, null, 512), [
              [Xe, d.value.title]
            ])
          ]),
          t ? (f(), y(G, { key: 0 }, [
            g("label", null, [
              Y(p(e.t("نوع مقصد", "Destination type")), 1),
              F(ot, null, {
                default: K(() => [
                  Se(g("select", {
                    name: "destination",
                    "onUpdate:modelValue": V[4] || (V[4] = ($) => d.value.kind = $),
                    onChange: V[5] || (V[5] = ($) => {
                      d.value.target = "", d.value.auto = !1;
                    })
                  }, [
                    (f(), y(G, null, ve(l, ($, O) => g("option", { value: O }, p($), 9, ZS)), 64))
                  ], 544), [
                    [vt, d.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            d.value.kind === "link" ? (f(), y("label", QS, [
              Y(p(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              Se(g("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": V[6] || (V[6] = ($) => d.value.target = $),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Xe, d.value.target]
              ])
            ])) : N("", !0)
          ], 64)) : (f(), y(G, { key: 1 }, [
            g("label", null, [
              Y(p(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              Se(g("input", {
                name: "slug",
                "onUpdate:modelValue": V[7] || (V[7] = ($) => d.value.slug = $),
                dir: "auto"
              }, null, 512), [
                [Xe, d.value.slug]
              ])
            ]),
            r.value === "banner" ? (f(), y("label", ex, [
              Y(p(e.t("پیوند بنر", "Banner URL")), 1),
              Se(g("input", {
                dir: "ltr",
                "onUpdate:modelValue": V[8] || (V[8] = ($) => d.value.link = $)
              }, null, 512), [
                [Xe, d.value.link]
              ])
            ])) : (f(), y(G, { key: 1 }, [
              g("label", null, [
                Y(p(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                Se(g("textarea", {
                  "onUpdate:modelValue": V[9] || (V[9] = ($) => d.value.summary = $),
                  rows: "2"
                }, null, 512), [
                  [Xe, d.value.summary]
                ])
              ]),
              g("label", null, [
                Y(p(e.t("متن", "Body")), 1),
                Se(g("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": V[10] || (V[10] = ($) => d.value.body = $),
                  rows: "6"
                }, null, 512), [
                  [Xe, d.value.body]
                ])
              ])
            ], 64)),
            r.value === "article" ? (f(), y(G, { key: 2 }, [
              g("label", null, [
                Y(p(e.t("نویسنده", "Author")), 1),
                Se(g("input", {
                  "onUpdate:modelValue": V[11] || (V[11] = ($) => d.value.author = $)
                }, null, 512), [
                  [Xe, d.value.author]
                ])
              ]),
              g("label", null, [
                Y(p(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                Se(g("input", {
                  "onUpdate:modelValue": V[12] || (V[12] = ($) => b.value = $)
                }, null, 512), [
                  [Xe, b.value]
                ])
              ])
            ], 64)) : N("", !0)
          ], 64)),
          t || r.value === "category" || r.value === "article" ? (f(), Q(mn, {
            key: 2,
            searchable: "",
            modelValue: d.value.parent,
            "onUpdate:modelValue": V[13] || (V[13] = ($) => d.value.parent = $),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...pe.value.map(($) => ({ label: $.label, value: $.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : N("", !0),
          (t ? d.value.kind === "product" : ["collection", "article", "page"].includes(r.value)) ? (f(), y(G, { key: 3 }, [
            g("div", tx, [
              Se(g("input", {
                "onUpdate:modelValue": V[14] || (V[14] = ($) => k.value = $),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: V[15] || (V[15] = St(Ue(($) => R(M), ["prevent"]), ["enter"]))
              }, null, 40, nx), [
                [Xe, k.value]
              ]),
              g("button", {
                type: "button",
                class: "link",
                onClick: V[16] || (V[16] = ($) => R(M))
              }, p(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? N("", !0) : (f(), Q(mn, {
              key: 0,
              modelValue: d.value.products,
              "onUpdate:modelValue": V[17] || (V[17] = ($) => d.value.products = $),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: W("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : N("", !0),
          t && !["group", "link"].includes(d.value.kind) ? (f(), y(G, { key: 4 }, [
            F(mn, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: d.value.target,
              "onUpdate:modelValue": V[18] || (V[18] = ($) => d.value.target = $),
              options: W(d.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(d.value.kind) ? (f(), y("label", lx, [
              Se(g("input", {
                type: "checkbox",
                "onUpdate:modelValue": V[19] || (V[19] = ($) => d.value.auto = $)
              }, null, 512), [
                [Xa, d.value.auto]
              ]),
              Y(p(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : N("", !0)
          ], 64)) : N("", !0),
          !t && r.value === "collection" ? (f(), y(G, { key: 5 }, [
            (f(), y(G, null, ve(["category", "brand"], ($) => g("label", null, [
              Y(p($ === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              F(ot, null, {
                default: K(() => [
                  Se(g("select", {
                    "onUpdate:modelValue": (O) => d.value[$] = O
                  }, [
                    V[26] || (V[26] = g("option", { value: "" }, "—", -1)),
                    (f(!0), y(G, null, ve(W($), (O) => (f(), y("option", {
                      value: O.value
                    }, p(O.label), 9, ix))), 256))
                  ], 8, ax), [
                    [vt, d.value[$]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            g("label", null, [
              Y(p(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              Se(g("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": V[20] || (V[20] = ($) => d.value.maxPrice = $)
              }, null, 512), [
                [
                  Xe,
                  d.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : N("", !0),
          (f(!0), y(G, null, ve(t ? ["image", "icon"] : r.value === "banner" ? ["image", "mobile"] : ["image"], ($) => (f(), y("div", ox, [
            d.value[$] ? (f(), y("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + d.value[$] + "?thumb=1",
              alt: ""
            }, null, 8, sx)) : N("", !0),
            F(ui, {
              t: e.t,
              label: $ === "icon" ? e.t("انتخاب آیکون", "Pick icon") : $ === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (O) => d.value[$] = O
            }, null, 8, ["t", "label", "onPick"]),
            d.value[$] ? (f(), y("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (O) => d.value[$] = ""
            }, p(e.t("برداشتن", "Remove")), 9, rx)) : N("", !0)
          ]))), 256)),
          g("label", null, [
            Y(p(e.t("ترتیب", "Position")), 1),
            Se(g("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": V[21] || (V[21] = ($) => d.value.position = $),
              required: ""
            }, null, 512), [
              [
                Xe,
                d.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? N("", !0) : (f(), y("details", ux, [
            g("summary", null, p(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (f(), y(G, null, ve(x, ($, O) => g("div", dx, [
              F(oi, {
                modelValue: w.value[O],
                "onUpdate:modelValue": (Z) => w.value[O] = Z,
                label: $,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              Se(g("input", {
                type: "time",
                "onUpdate:modelValue": (Z) => S.value[O] = Z,
                "aria-label": $
              }, null, 8, cx), [
                [Xe, S.value[O]]
              ])
            ])), 64))
          ])),
          g("label", fx, [
            Se(g("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": V[22] || (V[22] = ($) => d.value.published = $)
            }, null, 512), [
              [Xa, d.value.published]
            ]),
            Y(p(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          g("button", { disabled: v.value }, p(e.t("ذخیره تغییرها", "Save entry")), 9, vx),
          !t && d.value.id && d.value.published && r.value !== "banner" ? (f(), y("a", {
            key: 7,
            href: B(d.value),
            target: "_blank",
            rel: "noopener"
          }, p(e.t("مشاهده در فروشگاه", "Open storefront")), 9, mx)) : N("", !0),
          d.value.id ? (f(), y("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: v.value,
            onClick: V[23] || (V[23] = ($) => ee(!0))
          }, p(e.t("حذف مورد", "Delete entry")), 9, px)) : N("", !0),
          g("p", hx, p(v.value ? e.t("در حال دریافت…", "Loading…") : m.value), 1)
        ], 32))
      ])
    ], 40, zS));
  }
}), gx = (e) => () => we(kc, { t: e, module: "content" }), yx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: gx
}, Symbol.toStringTag, { value: "Module" })), bx = jt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), kx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bx
}, Symbol.toStringTag, { value: "Module" })), wx = jt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), Cx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wx
}, Symbol.toStringTag, { value: "Module" })), Sx = jt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), xx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Sx
}, Symbol.toStringTag, { value: "Module" })), $x = jt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), Ex = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $x
}, Symbol.toStringTag, { value: "Module" })), Ix = (e) => {
  const t = T(!1);
  return () => we("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    we("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? we(bc, { t: e }) : null
  ]);
}, Ox = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ix
}, Symbol.toStringTag, { value: "Module" })), Ax = jt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), Px = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ax
}, Symbol.toStringTag, { value: "Module" })), Tx = (e) => () => we(As, { t: e, depth: 0, anchor: "locations" }), Vx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tx
}, Symbol.toStringTag, { value: "Module" })), Rx = jt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), qx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rx
}, Symbol.toStringTag, { value: "Module" })), Mx = (e) => () => we(kc, { t: e, module: "navigation" }), Nx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mx
}, Symbol.toStringTag, { value: "Module" })), Lx = jt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Dx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lx
}, Symbol.toStringTag, { value: "Module" })), Ux = jt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), Fx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ux
}, Symbol.toStringTag, { value: "Module" })), Bx = jt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), jx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Bx
}, Symbol.toStringTag, { value: "Module" })), zx = { class: "place-actions" }, Hx = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var m, h;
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
    ], s = new Set((h = (m = document.querySelector("#app")) == null ? void 0 : m.dataset.pages) == null ? void 0 : h.split(/\s+/)), u = T({}), d = T({});
    s.has("popular") && o.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function r(k, b) {
      location.hash = b + "?item=" + encodeURIComponent(k.id);
    }
    async function c(k) {
      var S, x;
      const b = k.filter((C) => !(C.id in u.value)).map((C) => C.id);
      if (s.has("popular") && b.length) {
        for (const C of b) u.value[C] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(b.map((C) => ["item", C]))).then((C) => C.ok ? C.json() : null).then((C) => {
          if (C != null && C.counts) for (const D of b) u.value[D] = C.counts[D] ?? 0;
        }).catch(() => {
        });
      }
      const w = new URLSearchParams();
      for (const C of k) !C.photo && !(C.id in d.value) && (d.value[C.id] = null, w.append("preview", C.id));
      if (w.size)
        try {
          const C = await fetch("/api/v1/catalog/variants?" + w);
          if (!C.ok) throw Error();
          for (const D of (await C.json()).rows) d.value[D.item.id] = ((x = (S = D.images) == null ? void 0 : S[0]) == null ? void 0 : x.url) || null;
        } catch {
        }
    }
    const v = z(() => t.rows.map((k) => {
      var b, w;
      return {
        likes: u.value[k.item.id] ?? "—",
        id: k.item.id,
        title: k.item.title,
        code: k.item.code,
        price: k.price / (i ? 10 : 1),
        stock: k.item.totalInventory,
        barcode: k.item.barcode,
        photo: ((w = (b = k.images) == null ? void 0 : b[0]) == null ? void 0 : w.url) || d.value[k.item.id],
        state: k.item.isActive ? k.item.isSellable ? k.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: k
      };
    }));
    return (k, b) => (f(), Q(dl, {
      "action-width": 198,
      onVisible: c,
      rows: v.value,
      columns: o,
      locale: E(l),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: K(() => [
        F(it, {
          class: "add-action",
          onClick: b[0] || (b[0] = (w) => n())
        }, {
          default: K(() => [
            Y(p(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": K(({ row: w }) => [
        g("span", {
          class: rt(["state-chip", w.source.item.isActive && w.source.item.isSellable && w.stock > 0 ? "success" : "warning"])
        }, p(w.state), 3)
      ]),
      "cell-price": K(({ value: w }) => [
        Y(p(E(a).format(w)), 1)
      ]),
      "cell-stock": K(({ value: w }) => [
        Y(p(E(a).format(w)), 1)
      ]),
      actions: K(({ row: w }) => [
        g("div", zx, [
          E(s).has("ratings") ? (f(), Q(Ut, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (S) => r(w, "ratings")
          }, null, 8, ["label", "onClick"])) : N("", !0),
          E(s).has("reviews") ? (f(), Q(Ut, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (S) => r(w, "reviews")
          }, null, 8, ["label", "onClick"])) : N("", !0),
          F(Ut, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + w.title,
            onClick: (S) => k.$emit("edit", w.source)
          }, null, 8, ["label", "onClick"]),
          F(Ut, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + w.title,
            onClick: (S) => k.$emit("remove", w.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function Wx(e) {
  const t = T(""), n = T(), l = T([]), a = T([]), i = T(), o = T(""), s = T(!1);
  async function u(m) {
    if (!(s.value || !await gn(e("این قلم حذف شود؟ ", "Delete this item? ") + m.item.title + " · " + m.item.code))) {
      s.value = !0;
      try {
        const h = await fetch("/v1/api/Item/" + encodeURIComponent(m.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!h.ok) {
          o.value = h.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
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
    const h = await m.json();
    l.value = h.rows, a.value = h.units;
  }
  function r() {
    var h;
    const m = location.hash.slice(1);
    if (m === "products" && (i.value = void 0), m.startsWith("products-edit-")) {
      i.value = l.value.find((b) => b.item.id === m.slice(14)), n.value = void 0, t.value = "";
      const k = i.value;
      k && !((h = k.images) != null && h.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(k.item.id)).then((b) => b.json()).then((b) => {
        var w, S, x;
        i.value === k && (t.value = ((x = (S = (w = b.rows[0]) == null ? void 0 : w.images) == null ? void 0 : S[0]) == null ? void 0 : x.url) || "");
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
    const h = i.value;
    if (!h || s.value) return;
    const k = new FormData(m.target), b = (S) => k.get(S) === "" ? null : Number(k.get(S)), w = {
      Media: n.value,
      Revision: h.revision,
      Code: k.get("code"),
      Barcode: k.get("barcode") || null,
      IsActive: k.has("active"),
      IsSellable: k.has("sellable"),
      Price: b("price"),
      Stock: b("stock"),
      TaxRate: b("tax"),
      DutyRate: b("duty"),
      PrimaryUnitId: k.get("primary") || null,
      SecondaryUnitId: k.get("secondary") || null,
      UnitsRatio: b("ratio"),
      ConsumerFee: b("consumerFee"),
      Weight: b("weight"),
      Volume: b("volume")
    };
    s.value = !0;
    try {
      const S = await fetch("/api/v1/catalog/variants/" + h.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(w) });
      if (S.status === 409) {
        o.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!S.ok) throw Error();
      await d(), location.hash = "products", i.value = void 0, o.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      o.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      s.value = !1;
    }
  }
  function v(m) {
    var S, x;
    const h = m.item, k = (C, D, R, L = "number", M = {}) => we("label", [C, we("input", { type: L, name: D, value: R, dir: "ltr", min: 0, step: "any", ...M })]), b = (C, D, R) => we("label", [C, we(ot, {}, () => we("select", { name: D, value: (R == null ? void 0 : R.id) || "" }, [we("option", { value: "" }, "—"), ...a.value.map((L) => we("option", { value: L.id }, L.title))]))]), w = (C, D, R) => we("label", { class: "check" }, [we("input", { type: "checkbox", name: C, checked: R }), D]);
    return we("form", { key: h.id, onSubmit: c }, [
      we("h2", h.title),
      t.value && !((S = n.value) != null && S.length) ? we("img", { src: t.value, alt: h.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : we("div", { class: "gallery" }, (n.value ?? ((x = m.images) == null ? void 0 : x.map((C) => C.url)) ?? []).map((C, D, R) => we("div", { key: C }, [
        we("img", { src: C, alt: h.title, width: 72, height: 72 }),
        we("button", { type: "button", class: "link", disabled: D === 0, onClick: () => n.value = [C, ...R.filter((L) => L !== C)] }, e("تصویر اصلی", "Cover")),
        we("button", { type: "button", class: "link", onClick: () => n.value = R.filter((L) => L !== C) }, e("برداشتن", "Remove"))
      ]))),
      we(ui, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (C) => {
        var R;
        const D = n.value ?? ((R = m.images) == null ? void 0 : R.map((L) => L.url)) ?? [];
        n.value = Array.from(/* @__PURE__ */ new Set([...D, "/media/library/" + C]));
      } }),
      we("div", { class: "pair" }, [k(e("کد کالا", "SKU"), "code", h.code, "text", { required: !0 }), k(e("بارکد", "Barcode"), "barcode", h.barcode, "text")]),
      we("div", { class: "pair" }, [k(e("قیمت به ریال", "Price in IRR"), "price", m.price, "number", { required: !0, min: 1, step: 1 }), k(e("موجودی", "Stock"), "stock", h.totalInventory, "number", { required: !0, step: 1 })]),
      we("div", { class: "pair" }, [b(e("واحد اصلی", "Primary unit"), "primary", h.primaryUnit), b(e("واحد دوم", "Secondary unit"), "secondary", h.secondaryUnit)]),
      we("div", { class: "pair" }, [k(e("وزن", "Weight"), "weight", h.weight), k(e("حجم", "Volume"), "volume", h.volume)]),
      k(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", h.consumerFee),
      k(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", h.unitsRatio),
      we("div", { class: "pair" }, [k(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", h.taxRate), k(e("نرخ عوارض", "Duty rate"), "duty", h.dutyRate)]),
      we("div", { class: "pair" }, [w("active", e("فعال", "Active"), h.isActive), w("sellable", e("قابل فروش", "Sellable"), h.isSellable)]),
      we("button", { disabled: s.value }, e("ذخیره تغییرات", "Save changes")),
      we("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", o.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => we("section", { id: "products" }, [
    o.value ? we("p", { role: "status" }, o.value) : null,
    i.value ? v(i.value) : we(Hx, { rows: l.value, t: e, onRemove: u, onEdit: (m) => {
      o.value = "", location.hash = "products-edit-" + m.item.id;
    } })
  ]);
}
const Kx = "after", Gx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wx,
  placement: Kx
}, Symbol.toStringTag, { value: "Module" })), Jx = (e) => () => we(As, { t: e, depth: 1, anchor: "provinces" }), _x = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Jx
}, Symbol.toStringTag, { value: "Module" })), Yx = ["id"], Xx = {
  key: 0,
  class: "subject-heading"
}, Zx = ["src"], Qx = ["href"], e$ = { href: "#products" }, t$ = {
  key: 1,
  role: "alert"
}, n$ = {
  key: 2,
  role: "status"
}, l$ = { class: "place-actions" }, a$ = { key: 4 }, i$ = {
  key: 0,
  role: "alert"
}, o$ = ["disabled"], wc = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", n = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), l = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = T([]), i = T(!1), o = T(""), s = T(""), u = T(), d = T(""), r = T(!1), c = T(), v = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let m = 0;
    async function h() {
      var C, D;
      const [b, w] = location.hash.slice(1).split("?"), S = ++m;
      if (b !== e.kind) return;
      const x = s.value = new URLSearchParams(w).get("item") || "";
      i.value = !0, o.value = "", a.value = [], u.value = null;
      try {
        const R = await et(n + "?authors=1&item=" + encodeURIComponent(x)), L = t ? R.reviews : R, M = new Set(L.map((ie) => t ? ie.item : ie.kind === "product" ? ie.key : null).filter(Boolean));
        x && M.add(x);
        const U = new URLSearchParams();
        for (const ie of M) U.append("preview", ie);
        const H = /* @__PURE__ */ new Map();
        if (U.size) {
          const ie = await et("/api/v1/catalog/variants?" + U).catch(() => null);
          for (const ue of (ie == null ? void 0 : ie.rows) || []) H.set(ue.item.id, { title: ue.item.title, code: ue.item.code, photo: (D = (C = ue.images) == null ? void 0 : C[0]) == null ? void 0 : D.url });
        }
        if (S !== m) return;
        u.value = H.get(x), a.value = L.map((ie, ue) => {
          var pe, J, W, ee;
          return { ...ie, ...H.get(ie.item || ie.key) || { title: ((J = (pe = R.items) == null ? void 0 : pe[ue]) == null ? void 0 : J.name) || (ie.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((ee = (W = R.items) == null ? void 0 : W[ue]) == null ? void 0 : ee.code) || "–" }, author: ie.author || e.t("مشتری", "Customer"), score: "★".repeat(ie.stars || 0) };
        }), x || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: L.length }));
      } catch {
        S === m && (o.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        S === m && (i.value = !1);
      }
    }
    async function k(b, w) {
      if (!(i.value || w === !1 && !await gn(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, o.value = "";
        try {
          await et(n + "/" + b.id, "put", w === void 0 ? { reply: d.value.trim() } : { approve: w }), r.value = !1, await h();
        } catch {
          o.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return tt(() => {
      window.addEventListener("hashchange", h), h();
    }), Ot(() => {
      m++, window.removeEventListener("hashchange", h);
    }), (b, w) => {
      var S, x, C;
      return f(), y("section", { id: e.kind }, [
        g("h2", null, p(E(l)), 1),
        s.value ? (f(), y("div", Xx, [
          (S = u.value) != null && S.photo ? (f(), y("img", {
            key: 0,
            src: u.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, Zx)) : N("", !0),
          g("strong", null, p((x = u.value) == null ? void 0 : x.title) + " · " + p((C = u.value) == null ? void 0 : C.code), 1),
          g("a", {
            href: "#" + e.kind
          }, p(e.t("همه", "All")), 9, Qx),
          g("a", e$, p(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : N("", !0),
        o.value && !r.value ? (f(), y("p", t$, p(o.value), 1)) : i.value ? (f(), y("p", n$, p(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (f(), Q(dl, {
          key: 3,
          columns: v,
          rows: a.value,
          title: E(l),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: K(({ row: D }) => [
            g("div", l$, [
              t ? (f(), Q(Ut, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (R) => {
                  c.value = D, d.value = D.reply || "", r.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : N("", !0),
              F(Ut, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (R) => k(D, !0)
              }, null, 8, ["label", "onClick"]),
              F(Ut, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (R) => k(D, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (f(), y("p", a$, p(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (f(), Q(un, {
          key: 5,
          modelValue: r.value,
          "onUpdate:modelValue": w[2] || (w[2] = (D) => r.value = D),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: K(() => {
            var D;
            return [
              g("form", {
                class: "reply-editor",
                onSubmit: w[1] || (w[1] = Ue((R) => k(c.value), ["prevent"]))
              }, [
                g("blockquote", null, p((D = c.value) == null ? void 0 : D.text), 1),
                g("label", null, [
                  Y(p(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  Se(g("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": w[0] || (w[0] = (R) => d.value = R)
                  }, null, 512), [
                    [Xe, d.value]
                  ])
                ]),
                o.value ? (f(), y("p", i$, p(o.value), 1)) : N("", !0),
                g("button", {
                  class: "add-action",
                  disabled: i.value || !d.value.trim()
                }, p(e.t("ثبت پاسخ", "Save reply")), 9, o$)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : N("", !0)
      ], 8, Yx);
    };
  }
}, s$ = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, n) => (f(), Q(wc, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, r$ = (e) => () => we(s$, { t: e }), u$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: r$
}, Symbol.toStringTag, { value: "Module" })), d$ = jt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), c$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: d$
}, Symbol.toStringTag, { value: "Module" })), f$ = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, n) => (f(), Q(wc, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, v$ = (e) => () => we(f$, { t: e }), m$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: v$
}, Symbol.toStringTag, { value: "Module" })), p$ = jt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), h$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: p$
}, Symbol.toStringTag, { value: "Module" })), g$ = {
  key: 0,
  class: "resource-bar"
}, y$ = ["value", "disabled", "aria-label"], b$ = ["value"], k$ = ["disabled"], w$ = {
  key: 1,
  class: "term-heading"
}, C$ = ["aria-label"], S$ = {
  key: 2,
  role: "alert"
}, x$ = {
  key: 3,
  role: "status"
}, $$ = ["inert"], E$ = { key: 0 }, I$ = { value: "" }, O$ = ["disabled", "value"], A$ = {
  key: 1,
  class: "pair"
}, P$ = {
  key: 0,
  class: "tax-asset"
}, T$ = {
  key: 1,
  class: "tax-asset"
}, V$ = ["value"], R$ = { key: 0 }, q$ = { class: "term-actions" }, M$ = {
  type: "submit",
  class: "add-action"
}, N$ = ["aria-pressed", "onClick"], L$ = { key: 0 }, D$ = ["value"], U$ = { key: 0 }, F$ = { key: 1 }, B$ = ["value"], j$ = ["onUpdate:modelValue"], z$ = ["value"], H$ = ["onUpdate:modelValue", "inputmode"], W$ = /* @__PURE__ */ Ge({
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
    ], l = T("category"), a = T([]), i = T([]), o = T(), s = T(""), u = T(!1), d = T(""), r = T(""), c = T(!1), v = T([]), m = T(), h = T(), k = T(""), b = T(""), w = z(() => {
      const B = [];
      function A(V, $) {
        for (const O of V) {
          const Z = $ + O.name;
          B.push({ id: O.id, name: Z }), A(O.children || [], Z + " / ");
        }
      }
      return A(i.value, ""), B;
    }), S = z(() => a.value.filter((B) => B.kind === "brand")), x = z(() => a.value.filter((B) => B.kind === "attribute")), C = z(() => {
      const B = new Map(w.value.map((A) => [A.id, A.name]));
      return a.value.filter((A) => A.kind === l.value).map((A) => {
        var V;
        return {
          id: A.id,
          name: A.name,
          slug: A.slug,
          position: A.position,
          parent: B.get(A.parent || "") || e.t("ریشه", "Root"),
          type: ((V = n.find(([$]) => $ === A.type)) == null ? void 0 : V[1]) || "—"
        };
      });
    }), D = z(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...l.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...l.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function R(B) {
      var $;
      const A = new Map(a.value.map((O) => [O.id, O.parent])), V = /* @__PURE__ */ new Set();
      for (; B && !V.has(B); ) {
        if (B === (($ = o.value) == null ? void 0 : $.id)) return !0;
        V.add(B), B = A.get(B) || "";
      }
      return !1;
    }
    async function L(B, A = "GET", V) {
      const $ = await fetch("/api/v1/catalog/" + B, {
        method: A,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(V),
        cache: "no-store"
      });
      if (!$.ok) throw $.status;
      if ($.status !== 204) return $.json();
    }
    async function M(B) {
      if (!u.value) {
        u.value = !0, d.value = "", r.value = "";
        try {
          await B();
        } catch (A) {
          r.value = A === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : A === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : A === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          u.value = !1;
        }
      }
    }
    async function U() {
      const B = await L("taxonomy");
      a.value = B.terms, i.value = B.tree, c.value = !0;
    }
    function H(B = "") {
      var V;
      const A = a.value.find(($) => $.id === B);
      o.value = A ? { ...A, parent: A.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: l.value,
        ...l.value === "attribute" ? { type: "text" } : { parent: "" }
      }, s.value = ((V = A == null ? void 0 : A.options) == null ? void 0 : V.join(`
`)) || "";
    }
    function ie(B) {
      M(async () => {
        l.value = B, o.value = void 0, m.value = void 0, h.value = void 0, await U(), B === "group" && await J("");
      });
    }
    function ue() {
      M(async () => {
        const B = { ...o.value };
        B.kind === "attribute" && (B.options = B.type === "choice" ? s.value.split(/\r?\n/).map((A) => A.trim()).filter(Boolean) : []), await L(B.id ? "terms/" + B.id : "terms", B.id ? "PUT" : "POST", B), o.value = void 0, await U(), d.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function pe(B) {
      const A = a.value.find((V) => V.id === B);
      await gn(e.t("حذف شود؟ ", "Delete? ") + A.name) && M(async () => {
        await L("terms/" + A.id, "DELETE", { revision: A.revision }), o.value = void 0, await U(), d.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function J(B) {
      const A = await L(
        "groups?" + (B ? "after=" + B + "&" : "") + "q=" + encodeURIComponent(k.value)
      );
      v.value = A, b.value = B, m.value = void 0, h.value = void 0;
    }
    function W(B) {
      M(async () => {
        const A = await L("groups/" + B.id);
        m.value = B, h.value = A;
      });
    }
    function ee() {
      M(async () => {
        const B = h.value, A = Object.fromEntries(
          Object.entries(B.values).filter(([, V]) => V == null ? void 0 : V.trim())
        );
        await L("groups/" + m.value.id, "PUT", {
          ...B,
          values: A,
          primary: B.categories.length === 1 ? B.categories[0] : B.categories.length ? B.primary : ""
        }), B.revision++, d.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (B, A) => {
      var V, $;
      return f(), y("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: A[21] || (A[21] = (O) => {
          O.target.open && !c.value && ie("category");
        })
      }, [
        g("summary", null, p(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        o.value ? (f(), y("div", w$, [
          g("strong", null, p(o.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + p((V = t.find((O) => O[0] === l.value)) == null ? void 0 : V[1]), 1),
          g("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: A[2] || (A[2] = (O) => o.value = void 0)
          }, [
            F(De, { name: "chevron-left" })
          ], 8, C$)
        ])) : (f(), y("div", g$, [
          F(ot, null, {
            default: K(() => [
              g("select", {
                class: "resource-list",
                value: l.value,
                disabled: u.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: A[0] || (A[0] = (O) => ie(O.target.value))
              }, [
                (f(), y(G, null, ve(t, ([O, Z]) => g("option", {
                  key: O,
                  value: O
                }, p(Z), 9, b$)), 64))
              ], 40, y$)
            ]),
            _: 1
          }),
          l.value !== "group" ? (f(), y("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: u.value,
            onClick: A[1] || (A[1] = (O) => H())
          }, [
            F(De, { name: "plus" }),
            Y(p(e.t("افزودن", "Add")), 1)
          ], 8, k$)) : N("", !0)
        ])),
        r.value ? (f(), y("p", S$, p(r.value), 1)) : N("", !0),
        d.value ? (f(), y("p", x$, p(d.value), 1)) : N("", !0),
        c.value ? (f(), y("div", {
          key: 4,
          class: "tax-grid",
          inert: u.value
        }, [
          l.value !== "group" ? (f(), y(G, { key: 0 }, [
            o.value ? (f(), y("form", {
              key: o.value.id,
              class: "term-editor",
              onSubmit: Ue(ue, ["prevent"])
            }, [
              F(dt, {
                modelValue: o.value.name,
                "onUpdate:modelValue": A[4] || (A[4] = (O) => o.value.name = O),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              F(dt, {
                modelValue: o.value.slug,
                "onUpdate:modelValue": A[5] || (A[5] = (O) => o.value.slug = O),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              F(dt, {
                modelValue: o.value.position,
                "onUpdate:modelValue": A[6] || (A[6] = (O) => o.value.position = O),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              l.value === "category" ? (f(), y("label", E$, [
                Y(p(e.t("والد", "Parent")), 1),
                F(ot, null, {
                  default: K(() => [
                    Se(g("select", {
                      "onUpdate:modelValue": A[7] || (A[7] = (O) => o.value.parent = O)
                    }, [
                      g("option", I$, p(e.t("ریشه", "Root")), 1),
                      (f(!0), y(G, null, ve(w.value, (O) => (f(), y("option", {
                        key: O.id,
                        disabled: R(O.id),
                        value: O.id
                      }, p(O.name), 9, O$))), 128))
                    ], 512), [
                      [vt, o.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : N("", !0),
              l.value !== "attribute" ? (f(), y("div", A$, [
                F(dt, {
                  modelValue: o.value.image,
                  "onUpdate:modelValue": A[8] || (A[8] = (O) => o.value.image = O),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                F(dt, {
                  modelValue: o.value.icon,
                  "onUpdate:modelValue": A[9] || (A[9] = (O) => o.value.icon = O),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                F(ui, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: A[10] || (A[10] = (O) => {
                    o.value && (o.value.image = O);
                  })
                }, null, 8, ["t", "label"]),
                F(ui, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: A[11] || (A[11] = (O) => {
                    o.value && (o.value.icon = O);
                  })
                }, null, 8, ["t", "label"]),
                o.value.image ? (f(), y("small", P$, "media/taxonomy/" + p(o.value.image) + ".webp", 1)) : N("", !0),
                o.value.icon ? (f(), y("small", T$, "media/icons/" + p(o.value.icon) + ".webp", 1)) : N("", !0)
              ])) : (f(), y(G, { key: 2 }, [
                g("label", null, [
                  Y(p(e.t("نوع مقدار", "Value type")), 1),
                  F(ot, null, {
                    default: K(() => [
                      Se(g("select", {
                        "onUpdate:modelValue": A[12] || (A[12] = (O) => o.value.type = O)
                      }, [
                        (f(), y(G, null, ve(n, ([O, Z]) => g("option", {
                          key: O,
                          value: O
                        }, p(Z), 9, V$)), 64))
                      ], 512), [
                        [vt, o.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                o.value.type === "choice" ? (f(), y("label", R$, [
                  Y(p(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  Se(g("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": A[13] || (A[13] = (O) => s.value = O)
                  }, null, 512), [
                    [Xe, s.value]
                  ])
                ])) : N("", !0)
              ], 64)),
              g("div", q$, [
                g("button", M$, [
                  F(De, { name: "check" }),
                  Y(p(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (f(), Q(dl, {
              key: l.value,
              columns: D.value,
              rows: C.value,
              title: ($ = t.find((O) => O[0] === l.value)) == null ? void 0 : $[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: A[3] || (A[3] = (O) => H(O.id))
            }, {
              actions: K(({ row: O }) => [
                F(Ut, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (Z) => H(O.id)
                }, null, 8, ["label", "onClick"]),
                F(Ut, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (Z) => pe(O.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (f(), y(G, { key: 1 }, [
            g("div", null, [
              g("form", {
                class: "tax-search",
                onSubmit: A[15] || (A[15] = Ue((O) => M(() => J("")), ["prevent"]))
              }, [
                F(dt, {
                  modelValue: k.value,
                  "onUpdate:modelValue": A[14] || (A[14] = (O) => k.value = O),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                g("button", null, p(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              g("ul", null, [
                (f(!0), y(G, null, ve(v.value, (O) => {
                  var Z;
                  return f(), y("li", {
                    key: O.id
                  }, [
                    g("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": O.id === ((Z = m.value) == null ? void 0 : Z.id),
                      onClick: (Ne) => W(O)
                    }, p(O.name) + " · " + p(O.id), 9, N$)
                  ]);
                }), 128))
              ]),
              v.value.length ? N("", !0) : (f(), y("p", L$, p(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              b.value ? (f(), y("button", {
                key: 1,
                class: "link",
                onClick: A[16] || (A[16] = (O) => M(() => J("")))
              }, p(e.t("از ابتدا", "First page")), 1)) : N("", !0),
              v.value.length === 50 ? (f(), y("button", {
                key: 2,
                onClick: A[17] || (A[17] = (O) => M(() => J(v.value.at(-1).id)))
              }, p(e.t("ادامه", "More")), 1)) : N("", !0)
            ]),
            h.value && m.value ? (f(), y("form", {
              key: 0,
              onSubmit: Ue(ee, ["prevent"])
            }, [
              g("h2", null, p(m.value.name), 1),
              g("label", null, [
                Y(p(e.t("برند", "Brand")), 1),
                F(ot, null, {
                  default: K(() => [
                    Se(g("select", {
                      "onUpdate:modelValue": A[18] || (A[18] = (O) => h.value.brand = O)
                    }, [
                      A[22] || (A[22] = g("option", { value: "" }, "—", -1)),
                      (f(!0), y(G, null, ve(S.value, (O) => (f(), y("option", {
                        key: O.id,
                        value: O.id
                      }, p(O.name), 9, D$))), 128))
                    ], 512), [
                      [vt, h.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              w.value.length ? (f(), y("fieldset", U$, [
                g("legend", null, p(e.t("دسته‌ها", "Categories")), 1),
                (f(!0), y(G, null, ve(w.value, (O) => (f(), Q(Un, {
                  key: O.id,
                  value: O.id,
                  modelValue: h.value.categories,
                  "onUpdate:modelValue": A[19] || (A[19] = (Z) => h.value.categories = Z)
                }, {
                  default: K(() => [
                    Y(p(O.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : N("", !0),
              h.value.categories.length > 1 ? (f(), y("label", F$, [
                Y(p(e.t("دستهٔ اصلی", "Primary category")), 1),
                F(ot, null, {
                  default: K(() => [
                    Se(g("select", {
                      required: "",
                      "onUpdate:modelValue": A[20] || (A[20] = (O) => h.value.primary = O)
                    }, [
                      (f(!0), y(G, null, ve(w.value.filter(
                        (O) => h.value.categories.includes(O.id)
                      ), (O) => (f(), y("option", {
                        key: O.id,
                        value: O.id
                      }, p(O.name), 9, B$))), 128))
                    ], 512), [
                      [vt, h.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : N("", !0),
              (f(!0), y(G, null, ve(x.value, (O) => (f(), y("label", {
                key: O.id
              }, [
                Y(p(O.name) + " ", 1),
                O.type === "choice" || O.type === "boolean" ? (f(), Q(ot, { key: 0 }, {
                  default: K(() => [
                    Se(g("select", {
                      "onUpdate:modelValue": (Z) => h.value.values[O.id] = Z
                    }, [
                      A[23] || (A[23] = g("option", { value: "" }, "—", -1)),
                      (f(!0), y(G, null, ve(O.type === "choice" ? O.options : ["true", "false"], (Z) => (f(), y("option", {
                        key: Z,
                        value: Z
                      }, p(O.type === "boolean" ? Z === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : Z), 9, z$))), 128))
                    ], 8, j$), [
                      [vt, h.value.values[O.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : Se((f(), y("input", {
                  key: 1,
                  "onUpdate:modelValue": (Z) => h.value.values[O.id] = Z,
                  inputmode: O.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, H$)), [
                  [Xe, h.value.values[O.id]]
                ])
              ]))), 128)),
              g("button", null, p(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : N("", !0)
          ], 64))
        ], 8, $$)) : N("", !0)
      ], 32);
    };
  }
}), K$ = (e) => () => we(W$, { t: e }), G$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: K$
}, Symbol.toStringTag, { value: "Module" })), J$ = jt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), _$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: J$
}, Symbol.toStringTag, { value: "Module" })), Y$ = { class: "home-editor" }, X$ = ["disabled"], Z$ = ["onUpdate:modelValue"], Q$ = ["onUpdate:modelValue"], eE = { key: 0 }, tE = ["onUpdate:modelValue", "required"], nE = { value: "" }, lE = ["value"], aE = ["value"], iE = ["disabled", "onClick"], oE = ["disabled", "onClick"], sE = ["onClick"], rE = ["disabled", "onClick"], uE = ["onClick"], dE = ["value"], cE = ["disabled"], fE = { role: "status" }, vE = ["disabled"], Xr = "/api/v1/themes/home", mE = /* @__PURE__ */ Ge({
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
    }, n = T(), l = T([]), a = T("banner"), i = T(""), o = T(!1);
    async function s() {
      o.value = !0;
      try {
        const [r, c] = await Promise.all([
          fetch(Xr),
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
        const r = await fetch(Xr, {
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
    return tt(s), (r, c) => (f(), y("details", Y$, [
      g("summary", null, p(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      g("p", null, p(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      n.value ? (f(), y("form", {
        key: 0,
        onSubmit: Ue(u, ["prevent"])
      }, [
        g("fieldset", { disabled: o.value }, [
          (f(!0), y(G, null, ve(n.value.sections, (v, m) => (f(), y("div", {
            key: m,
            class: "section-row"
          }, [
            g("strong", null, p(m + 1) + " · " + p(t[v.kind]), 1),
            g("label", null, [
              Y(p(e.t("عنوان دلخواه", "Heading")), 1),
              Se(g("input", {
                "onUpdate:modelValue": (h) => v.heading = h,
                maxlength: "90"
              }, null, 8, Z$), [
                [Xe, v.heading]
              ])
            ]),
            g("label", null, [
              Y(p(v.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              Se(g("input", {
                type: "number",
                "onUpdate:modelValue": (h) => v.limit = h,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Q$), [
                [
                  Xe,
                  v.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(v.kind) ? (f(), y("label", eE, [
              Y(p(e.t("منبع", "Source")) + " ", 1),
              F(ot, null, {
                default: K(() => [
                  Se(g("select", {
                    "onUpdate:modelValue": (h) => v.target = h,
                    required: v.kind === "showcase"
                  }, [
                    g("option", nE, p(v.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (f(!0), y(G, null, ve(l.value.filter(
                      (h) => h.kind === (v.kind === "showcase" ? "collection" : v.kind)
                    ), (h) => (f(), y("option", {
                      key: h.id,
                      value: h.id
                    }, p(h.title), 9, lE))), 128)),
                    v.target && !l.value.some((h) => h.id === v.target) ? (f(), y("option", {
                      key: 0,
                      value: v.target,
                      disabled: ""
                    }, p(e.t("حذف شده", "Deleted")), 9, aE)) : N("", !0)
                  ], 8, tE), [
                    [vt, v.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : N("", !0),
            g("nav", null, [
              g("button", {
                class: "link",
                type: "button",
                disabled: !m,
                onClick: (h) => d(m, -1)
              }, p(e.t("بالاتر", "Up")), 9, iE),
              g("button", {
                class: "link",
                type: "button",
                disabled: m === n.value.sections.length - 1,
                onClick: (h) => d(m, 1)
              }, p(e.t("پایین‌تر", "Down")), 9, oE),
              v.kind !== "products" ? (f(), y(G, { key: 0 }, [
                g("button", {
                  class: "link",
                  type: "button",
                  onClick: (h) => v.hidden = !v.hidden
                }, p(v.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, sE),
                g("button", {
                  class: "link",
                  type: "button",
                  disabled: n.value.sections.length >= 16,
                  onClick: (h) => n.value.sections.splice(m + 1, 0, { ...v })
                }, p(e.t("تکثیر", "Duplicate")), 9, rE),
                g("button", {
                  class: "link",
                  type: "button",
                  onClick: (h) => n.value.sections.splice(m, 1)
                }, p(e.t("حذف", "Delete")), 9, uE)
              ], 64)) : N("", !0)
            ])
          ]))), 128)),
          g("label", null, [
            Y(p(e.t("بخش جدید", "New section")), 1),
            F(ot, null, {
              default: K(() => [
                Se(g("select", {
                  "onUpdate:modelValue": c[0] || (c[0] = (v) => a.value = v)
                }, [
                  (f(!0), y(G, null, ve(Object.keys(t).filter((v) => v !== "products"), (v) => (f(), y("option", {
                    key: v,
                    value: v
                  }, p(t[v]), 9, dE))), 128))
                ], 512), [
                  [vt, a.value]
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
            }, p(e.t("افزودن بخش", "Add section")), 9, cE),
            g("button", null, p(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, X$)
      ], 32)) : N("", !0),
      g("p", fE, p(i.value), 1),
      g("button", {
        type: "button",
        disabled: o.value,
        class: "link",
        onClick: s
      }, p(e.t("بازخوانی", "Reload")), 9, vE)
    ]));
  }
}), pE = { class: "theme-panel" }, hE = ["disabled"], gE = { role: "status" }, yE = { key: 0 }, bE = ["href"], kE = ["disabled"], wE = ["disabled", "onClick"], Zr = "/api/v1/themes", CE = /* @__PURE__ */ Ge({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T(), n = T(!1), l = T(""), a = T(), i = z(() => {
      var d;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((d = t.value) == null ? void 0 : d.themes) ?? []
      ];
    });
    async function o() {
      const d = await fetch(Zr);
      if (!d.ok) throw Error();
      t.value = await d.json();
    }
    async function s(d, r) {
      var c;
      if (!n.value) {
        n.value = !0, l.value = "";
        try {
          if (d !== void 0) {
            const v = await fetch(Zr + d, {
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
    return tt(() => s()), (d, r) => (f(), y("div", pE, [
      F(mE, { t: e.t }, null, 8, ["t"]),
      g("form", {
        onSubmit: Ue(u, ["prevent"])
      }, [
        F(Os, {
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
        }, p(e.t("نصب قالب", "Install theme")), 9, hE)
      ], 32),
      g("p", gE, p(l.value), 1),
      t.value ? (f(!0), y(G, { key: 0 }, ve(i.value, (c) => (f(), y("div", {
        class: "theme-version",
        key: c.id
      }, [
        g("strong", null, [
          g("bdi", null, p(c.name), 1),
          r[3] || (r[3] = Y()),
          g("bdi", null, p(c.version), 1)
        ]),
        t.value.active === c.id ? (f(), y("small", yE, p(e.t("فعال", "Active")), 1)) : N("", !0),
        g("a", {
          href: "/?theme_preview=" + c.id,
          target: "_blank",
          rel: "noopener"
        }, p(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, bE),
        t.value.previous === c.id ? (f(), y("button", {
          key: 1,
          class: "link",
          disabled: n.value,
          onClick: r[1] || (r[1] = (v) => s("/rollback"))
        }, p(e.t("بازگشت به این نسخه", "Restore this version")), 9, kE)) : t.value.active !== c.id ? (f(), y("button", {
          key: 2,
          disabled: n.value,
          onClick: (v) => s("/" + c.id + "/activate")
        }, p(e.t("فعال‌سازی", "Activate")), 9, wE)) : N("", !0)
      ]))), 128)) : n.value ? N("", !0) : (f(), y("button", {
        key: 1,
        onClick: r[2] || (r[2] = (c) => s())
      }, p(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), SE = (e) => {
  const t = T(!1);
  return () => we("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    we("summary", e("قالب فروشگاه", "Themes")),
    t.value ? we(CE, { t: e }) : null
  ]);
}, xE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: SE
}, Symbol.toStringTag, { value: "Module" })), $E = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": JC, "./pages/cities.ts": eS, "./pages/connections.ts": nS, "./pages/content.ts": yx, "./pages/coupons.ts": kx, "./pages/customers.ts": Cx, "./pages/inventory.ts": xx, "./pages/invoices.ts": Ex, "./pages/library.ts": Ox, "./pages/licenses.ts": Px, "./pages/locations.ts": Vx, "./pages/messages.ts": qx, "./pages/navigation.ts": Nx, "./pages/orders.ts": Dx, "./pages/payments.ts": Fx, "./pages/popular.ts": jx, "./pages/products.ts": Gx, "./pages/provinces.ts": _x, "./pages/ratings.ts": u$, "./pages/referrals.ts": c$, "./pages/reviews.ts": m$, "./pages/support.ts": h$, "./pages/taxonomy.ts": G$, "./pages/team.ts": _$, "./pages/themes.ts": xE });
function EE(e, t) {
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
    const d = $E["./pages/" + u + ".ts"];
    if (!d) continue;
    const r = d.placement === "after" ? i : a, c = l[u];
    c && !n.includes("owner") && !n.includes(c[0] + ".write") ? r.push(jt(c[0], u, c[1], c[2], c[3])(t)) : r.push(d.default(t));
  }
  return { before: a, after: i };
}
const IE = ["role"], OE = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, AE = ["stroke"], PE = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, TE = {
  key: 1,
  d: "m79 56 10 10"
}, oo = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (f(), y("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      qe(t.$slots, "icon", {}, () => [
        (f(), y("svg", OE, [
          n[1] || (n[1] = bd('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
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
            e.error ? (f(), y("path", PE)) : (f(), y("path", TE))
          ], 8, AE)
        ]))
      ]),
      g("strong", null, p(e.title), 1),
      qe(t.$slots, "default")
    ], 8, IE));
  }
}, VE = ["aria-label", "aria-pressed"], RE = {
  __name: "ChartPoint",
  props: { label: String, selected: Boolean, percent: Number, bar: Boolean },
  setup(e) {
    return (t, n) => (f(), y("button", {
      type: "button",
      "aria-label": e.label,
      "aria-pressed": e.selected
    }, [
      g("i", {
        class: rt({ bar: e.bar }),
        style: ln({ "--v": e.percent + "%" }),
        "aria-hidden": "true"
      }, null, 6),
      g("span", null, [
        qe(t.$slots, "default")
      ])
    ], 8, VE));
  }
}, qE = ["data-tone"], ME = { key: 0 }, NE = { key: 1 }, LE = {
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
      class: rt(["metric-card", { stacked: e.stacked }]),
      "data-tone": e.tone
    }, [
      e.icon ? (f(), Q(De, {
        key: 0,
        name: e.icon
      }, null, 8, ["name"])) : N("", !0),
      g("span", null, p(e.title), 1),
      g("strong", null, [
        g("bdi", null, p(e.value), 1),
        e.unit ? (f(), y("small", ME, p(e.unit), 1)) : N("", !0)
      ]),
      e.description ? (f(), y("small", NE, p(e.description), 1)) : N("", !0)
    ], 10, qE));
  }
}, DE = { class: "dash-title" }, UE = { class: "dash-identity" }, FE = {
  key: 0,
  class: "dash-store"
}, BE = {
  key: 0,
  role: "status"
}, jE = {
  key: 0,
  href: "#orders"
}, zE = { class: "metrics" }, HE = { class: "plots" }, WE = { class: "order-amounts" }, KE = { class: "amount-heading" }, GE = { id: "amount-title" }, JE = {
  class: "amount-caption",
  "aria-live": "polite"
}, _E = { class: "amount-plot" }, YE = {
  class: "amount-scale",
  "aria-hidden": "true"
}, XE = { key: 0 }, ZE = { key: 1 }, QE = {
  class: "amount-bars",
  role: "group",
  "aria-labelledby": "amount-title"
}, eI = { class: "ring" }, tI = {
  "aria-hidden": "true",
  viewBox: "0 0 100 100"
}, nI = ["stroke-dasharray"], lI = { class: "order-key" }, aI = { class: "latest" }, iI = ["aria-label"], oI = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, n = T(), l = T(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", o = i ? e.t("تومان", "Toman") : e.t("ریال", "Rial"), s = (R) => a.format(R / (i ? 10 : 1)), u = (R) => s(R) + " " + o, d = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), r = z(() => {
      var R;
      return ((R = n.value) == null ? void 0 : R.items) || [];
    }), c = z(() => r.value.filter((R) => R.closed).length), v = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), m = z(() => n.value.totalCount > r.value.length), h = z(() => [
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
        s(r.value.reduce((R, L) => R + b(L), 0)),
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
    ]), k = T(0), b = (R) => R.netPrice ?? R.price, w = z(() => Math.max(0, ...r.value.map(b)));
    function S(R, L) {
      return [
        R.number || e.t("سفارش", "Order") + " " + a.format(L + 1),
        d.format(new Date(R.date)),
        u(b(R))
      ].join(" · ");
    }
    function x(R, L) {
      const M = { Home: 0, End: r.value.length - 1 }, U = R.currentTarget.matches(":dir(rtl)");
      M.ArrowRight = L + (U ? -1 : 1), M.ArrowLeft = L + (U ? 1 : -1), Object.hasOwn(M, R.key) && (R.preventDefault(), k.value = Math.max(0, Math.min(r.value.length - 1, M[R.key])), R.currentTarget.parentElement.children[k.value].focus());
    }
    function C(R) {
      var L;
      location.hash = "orders", (L = document.getElementById("orders")) == null || L.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: R }
      }));
    }
    async function D() {
      l.value = !1;
      try {
        n.value = await et("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        l.value = !0;
      }
    }
    return tt(() => {
      e.pages.has("orders") && D();
    }), (R, L) => (f(), y(G, null, [
      g("div", DE, [
        g("div", null, [
          g("div", UE, [
            g("h1", null, p(e.t("پیشخوان", "Overview")), 1),
            E(t) ? (f(), y("span", FE, [
              F(De, {
                name: "store",
                size: 16
              }),
              g("bdi", null, p(E(t)), 1)
            ])) : N("", !0)
          ]),
          e.pages.has("orders") && !l.value ? (f(), y("small", BE, [
            n.value ? r.value.length && m.value ? (f(), y(G, { key: 1 }, [
              Y(p(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + p(E(a).format(r.value.length)) + " " + p(e.t("سفارش اخیر از", "latest orders of")) + " " + p(E(a).format(n.value.totalCount)), 1)
            ], 64)) : r.value.length ? (f(), y(G, { key: 2 }, [
              Y(p(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : N("", !0) : (f(), y(G, { key: 0 }, [
              Y(p(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : N("", !0)
        ]),
        e.pages.has("orders") ? (f(), y("a", jE, [
          Y(p(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          F(De, {
            name: "chevron-left",
            size: 16
          })
        ])) : N("", !0)
      ]),
      e.pages.has("orders") ? l.value ? (f(), Q(oo, {
        key: 1,
        error: "",
        title: e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")
      }, {
        default: K(() => [
          F(it, {
            class: "dash-retry",
            onClick: D
          }, {
            default: K(() => [
              Y(p(e.t("تلاش دوباره", "Retry")), 1)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["title"])) : n.value ? (f(), y(G, { key: 2 }, [
        g("div", zE, [
          (f(!0), y(G, null, ve(h.value, ([M, U, H, ie, ue]) => (f(), Q(LE, {
            key: M,
            stacked: "",
            icon: M,
            title: H,
            tone: U,
            value: ie,
            unit: ue
          }, null, 8, ["icon", "title", "tone", "value", "unit"]))), 128))
        ]),
        r.value.length ? (f(), y(G, { key: 0 }, [
          g("div", HE, [
            g("article", WE, [
              g("div", KE, [
                g("h2", GE, p(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
                g("strong", null, p(u(b(r.value[k.value]))), 1)
              ]),
              g("div", JE, [
                g("bdi", null, p(r.value[k.value].number || e.t("سفارش", "Order") + " " + E(a).format(k.value + 1)), 1),
                Y(" · " + p(E(d).format(new Date(r.value[k.value].date))) + " · " + p(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              g("div", _E, [
                g("div", YE, [
                  g("span", null, p(E(a).format(w.value / (i ? 10 : 1))), 1),
                  w.value ? (f(), y("span", XE, p(E(a).format(w.value / (i ? 20 : 2))), 1)) : N("", !0),
                  w.value ? (f(), y("span", ZE, p(E(a).format(0)), 1)) : N("", !0)
                ]),
                g("div", QE, [
                  (f(!0), y(G, null, ve(r.value, (M, U) => (f(), Q(RE, {
                    key: M.id,
                    bar: "",
                    label: S(M, U),
                    selected: U === k.value,
                    percent: w.value ? b(M) * 100 / w.value : 0,
                    tabindex: U === k.value ? 0 : -1,
                    onClick: (H) => k.value = U,
                    onKeydown: (H) => x(H, U)
                  }, {
                    default: K(() => [
                      Y(p(E(a).format(U + 1)), 1)
                    ]),
                    _: 2
                  }, 1032, ["label", "selected", "percent", "tabindex", "onClick", "onKeydown"]))), 128))
                ])
              ])
            ]),
            g("article", null, [
              g("h2", null, p(e.t("وضعیت سفارش‌ها", "Order breakdown")), 1),
              g("div", eI, [
                (f(), y("svg", tI, [
                  L[0] || (L[0] = g("circle", {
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
                  }, null, 8, nI)
                ])),
                g("b", null, [
                  Y(p(E(a).format(r.value.length)) + " ", 1),
                  g("small", null, p(e.t("سفارش", "orders")), 1)
                ])
              ]),
              g("dl", lI, [
                (f(!0), y(G, null, ve([r.value.length - c.value, c.value], (M, U) => (f(), y("div", { key: U }, [
                  g("dt", null, p(U ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  g("dd", null, [
                    Y(p(E(a).format(M)) + " ", 1),
                    g("bdi", null, "(" + p(E(v).format(M / r.value.length)) + ")", 1)
                  ])
                ]))), 128))
              ])
            ])
          ]),
          g("article", aI, [
            g("h2", null, p(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            g("table", {
              "aria-label": e.t("آخرین سفارش‌ها", "Recent orders")
            }, [
              g("thead", null, [
                g("tr", null, [
                  (f(!0), y(G, null, ve([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (M) => (f(), y("th", { key: M }, p(M), 1))), 128))
                ])
              ]),
              g("tbody", null, [
                (f(!0), y(G, null, ve(r.value.slice(0, 6), (M, U) => (f(), y("tr", {
                  key: M.id
                }, [
                  g("td", null, [
                    F(it, {
                      variant: "ghost",
                      class: "order-link",
                      onClick: (H) => C(M.id),
                      "aria-label": S(M, U)
                    }, {
                      default: K(() => [
                        g("bdi", null, p(M.number || e.t("سفارش", "Order") + " " + E(a).format(U + 1)), 1),
                        F(De, {
                          name: "chevron-left",
                          size: 14
                        })
                      ]),
                      _: 2
                    }, 1032, ["onClick", "aria-label"])
                  ]),
                  g("td", null, p(E(d).format(new Date(M.date))), 1),
                  g("td", null, p(u(M.netPrice ?? M.price)), 1),
                  g("td", null, [
                    F(E($s), {
                      tone: M.closed ? "success" : "warning"
                    }, {
                      default: K(() => [
                        Y(p(M.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1)
                      ]),
                      _: 2
                    }, 1032, ["tone"])
                  ])
                ]))), 128))
              ])
            ], 8, iI)
          ])
        ], 64)) : (f(), Q(oo, {
          key: 1,
          title: e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")
        }, null, 8, ["title"]))
      ], 64)) : N("", !0) : (f(), Q(oo, {
        key: 0,
        class: "dashboard-empty",
        title: e.t("هنوز گزارشی برای نمایش وجود ندارد.", "No reports to display yet.")
      }, {
        icon: K(() => [
          F(De, {
            name: "layout-dashboard",
            size: 42
          })
        ]),
        default: K(() => [
          g("p", null, p(e.t("گزارش‌های بخش‌های فعال و در دسترس شما اینجا نمایش داده می‌شوند.", "Reports from available modules will appear here.")), 1)
        ]),
        _: 1
      }, 8, ["title"]))
    ], 64));
  }
}, { mode: Ps, unit: sI, name: rI } = document.body.dataset, uI = Ps === "setup", Gt = Ps === "admin", Ts = T(document.documentElement.lang), Fe = (e, t) => Ts.value === "fa" ? e : t, Sl = T(""), ta = T(!1), Vs = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), _n = T([Vs()]), Cc = T(sI || "IRT");
function vl(e, t, n = "text", l = {}) {
  return we("label", [e, we("input", { name: t, type: n, required: !0, ...l })]);
}
async function Uo(e, t) {
  var n;
  ta.value = !0, Sl.value = "";
  try {
    const l = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (l.ok) {
      e.includes("products") ? (_n.value = [Vs()], (n = document.querySelector(".create-product")) == null || n.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign("/admin");
      return;
    }
    if (Gt && l.status === 401) {
      location.reload();
      return;
    }
    Sl.value = l.status === 429 ? Fe("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : Gt ? Fe("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : Fe("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Sl.value = Fe("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    ta.value = !1;
  }
}
function dI(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Gt) {
    const n = _n.value.map((l, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (Cc.value === "IRT" ? 10 : 1) }));
    return Uo("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  Uo("/login", Object.fromEntries(t));
}
const cI = () => Cc.value === "IRT" ? Fe("تومان", "Toman") : Fe("ریال", "Rial"), fI = document.querySelector("#workspace-search");
var Qr, eu;
const Yn = new Set((eu = (Qr = document.getElementById("app")) == null ? void 0 : Qr.dataset.pages) == null ? void 0 : eu.trim().split(/\s+/));
var tu, nu;
const di = ((nu = (tu = document.getElementById("app")) == null ? void 0 : tu.dataset.grants) == null ? void 0 : nu.split(" ")) || [], vI = di.includes("owner") || di.includes("catalog.write");
function Sc(e, t = e) {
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
  }), i = Qn(w0, { rows: a, t: Fe });
  i.config.idPrefix = "registry", i.mount(e);
}
Ps === "guides" ? Sc(document.querySelector(".module-index")) : uI ? (document.getElementById("app").id = "setup-root", document.body.classList.add("ds-v1"), document.querySelector("body > header").replaceChildren(), Qn({ render: () => we(Ly, { busy: ta.value, error: Sl.value, onInstall: (e) => {
  Ts.value = e.Lang, Uo("/setup", e);
} }) }).mount("#setup-root")) : Qn({ setup() {
  const e = EE(Yn, Fe);
  return () => [...e.before.map((t) => t()), Gt && (!Yn.has("products") || !vI) ? null : we("form", { id: Gt ? "products-new" : void 0, class: Gt ? "create-product" : "access-form", onSubmit: dI }, [
    we("small", rI),
    we("h1", Gt ? Fe("افزودن کالا", "New product") : Fe("ورود مدیر", "Admin sign in")),
    ...Gt ? [
      we("a", { href: "#products" }, Fe("بازگشت به کالاها", "Back to products")),
      vl(Fe("نام کالا", "Product name"), "Name"),
      ..._n.value.map((t, n) => we("fieldset", { key: n }, [
        we("legend", Fe("قلم ", "Item ") + (n + 1)),
        we("div", { class: "pair" }, [vl(Fe("رنگ", "Color"), "color" + n, "text", { required: !1 }), vl(Fe("سایز", "Size"), "size" + n, "text", { required: !1 })]),
        we("div", { class: "pair" }, [vl(Fe("قیمت", "Price") + " (" + cI() + ")", "price" + n, "number", { min: 1 }), vl(Fe("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      we("button", { type: "button", class: "link", disabled: _n.value.length >= 100, onClick: () => _n.value.push(Vs()) }, Fe("+ افزودن تنوع", "+ Add variant")),
      _n.value.length > 1 ? we("button", { type: "button", class: "link", onClick: () => _n.value.pop() }, Fe("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [vl(Fe("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), we(Mi, { name: "Password", label: Fe("رمز عبور", "Password"), showLabel: Fe("نمایش رمز عبور", "Show password"), required: !0, minlength: 12, autocomplete: "current-password" })],
    Sl.value ? we("span", { role: "alert" }, Sl.value) : null,
    we("button", { disabled: ta.value }, ta.value ? "…" : Gt ? Fe("انتشار کالا", "Publish product") : Fe("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function Fo() {
  const e = location.hash.slice(1);
  if (!Gt || !Yn.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
Gt && (Fo(), window.addEventListener("hashchange", Fo));
var lu, au;
if (Gt) {
  let e = function() {
    document.body.classList.toggle("nav-small", !w.matches && C), b.setAttribute("aria-controls", w.matches ? k.id : o.id), b.setAttribute("aria-expanded", String(w.matches ? k.open : !C)), b.setAttribute("aria-label", w.matches ? Fe("باز کردن منو", "Open menu") : C ? Fe("گسترش منو", "Expand menu") : Fe("جمع کردن منو", "Collapse menu"));
  }, t = function() {
    k.close(), w.matches ? (s.prepend(b), k.append(o), m.prepend(S)) : (S.remove(), x.after(o), m.prepend(b)), e();
  }, n = function($, O, Z) {
    $.title = Z, $.setAttribute("aria-label", Z), $.classList.add("head-icon"), $.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + O + '"/></svg>';
  }, l = function($) {
    document.body.classList.toggle("dark", $), ie.setAttribute("aria-pressed", String($)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((O) => {
      const Z = new URL(O.src);
      Z.searchParams.set("mode", $ ? "dark" : "light"), O.src = Z.href;
    }), ie.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + ($ ? "sun" : "moon") + '"/></svg>';
  }, a = function($, O) {
    const Z = document.createElement("a");
    Z.href = O, Z.textContent = $, B.append(Z);
  }, i = function() {
    const $ = location.hash.slice(1), O = A && /^reference-[a-z]+$/.test($) ? $.slice(10) : "", Z = O ? "reference" : ["ratings", "reviews"].includes($.split("?")[0]) ? $.split("?")[0] : $.startsWith("products-edit-") ? "products" : $, Ne = [...J.children].find((ce) => ce.id === Z && Z);
    for (const ce of J.children) ce.classList.toggle("current-page", ce === Ne);
    document.body.classList.toggle("focused", !!Ne), document.body.classList.toggle("ds-v1", !Ne), B.replaceChildren(), ee.replaceChildren();
    const Re = Z === "products-new" ? "products" : Z, Ce = [...o.querySelectorAll("a")].find((ce) => ce.hash === "#" + Re), ze = Ce == null ? void 0 : Ce.dataset.module;
    if (Ne && (a(Fe("پیشخوان", "Overview"), "#overview"), Ce && a(Ce.textContent || "", Ce.hash), A && ze && (a("Scalar", "#reference-" + ze), a("OpenAPI", "/admin/docs/" + ze + "/openapi.json")), Z === "registry" && V(), O)) {
      a(Fe("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + O + "/openapi.json");
      const ce = document.createElement("iframe");
      ce.title = "Scalar · " + O, ce.src = "/admin/docs/" + O + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), ee.append(ce);
    }
    window.scrollTo(0, 0), v(Ne ? "#" + Re : "#overview");
  };
  const o = document.querySelector(".workbar"), s = document.querySelector("body>header"), u = document.createElement("a");
  u.href = "#overview", u.textContent = Fe("پیشخوان", "Overview"), o.prepend(u);
  const d = s.querySelector('a[href="#registry"]'), r = s.querySelector('a[href="#reference-integration"]');
  d && o.append(d), r && o.append(r), (lu = s.querySelector(".brand svg")) == null || lu.remove();
  const c = o.querySelector('a[href="#popular"]');
  c && Yn.has("products") && c.remove(), nb();
  const v = bb(o, fI, Fe, "carvanak.nav.v1"), m = document.createElement("div");
  m.className = "staff-card menu-brand", o.prepend(m);
  const h = document.createElement("div");
  h.className = "staff-card account-nav", Qn(hb, { t: Fe, owner: di.includes("owner") }).mount(h);
  const k = document.createElement("dialog");
  k.className = "nav-drawer", k.id = "management-drawer", o.id || (o.id = "management-links"), k.setAttribute("aria-label", Fe("منوی مدیریت", "Management menu"));
  const b = document.createElement("button");
  b.type = "button", b.className = "nav-toggle", b.setAttribute("aria-label", Fe("منوی مدیریت", "Management menu")), b.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const w = matchMedia("(max-width:1050px)"), S = document.createElement("button");
  S.type = "button", S.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>', S.setAttribute("aria-label", Fe("بستن منو", "Close menu")), S.onclick = () => k.close(), k.append(S);
  const x = document.createComment("workspace");
  o.before(x), document.body.append(k), s.querySelector(".brand").replaceWith(b);
  let C = !1;
  t(), w.addEventListener("change", t), b.onclick = () => {
    w.matches ? (k.showModal(), S.focus()) : C = !C, e();
  }, k.onclose = () => {
    e(), w.matches && !k.open && b.focus({ preventScroll: !0 });
  }, k.onclick = ($) => {
    $.target === k && k.close();
  };
  for (const $ of o.querySelectorAll("a"))
    $.setAttribute("aria-label", ((au = $.textContent) == null ? void 0 : au.trim()) || ""), $.addEventListener("click", () => {
      k.close(), location.hash === $.hash && Fo();
    });
  const D = document.createElement("button");
  D.className = "sign-out", D.textContent = Fe("خروج", "Sign out");
  const R = document.createElement("span");
  R.className = "logout-error", R.setAttribute("role", "alert"), R.hidden = !0, D.onclick = async () => {
    D.disabled = !0, R.hidden = !0;
    try {
      if ((await fetch("/logout", { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: "{}" })).status === 204) {
        location.replace("/admin");
        return;
      }
    } catch {
    }
    D.disabled = !1, R.textContent = Fe("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again."), R.hidden = !1;
  }, n(D, "log-out", D.textContent);
  const L = s.querySelector('a[href="/"]:not(.brand)');
  if (L && n(L, "globe", L.textContent), ["messages", "reviews", "ratings"].some(($) => Yn.has($))) {
    const $ = document.createElement("div");
    $.className = "notice-host", s.append($), Qn(tb, { pages: Yn, t: Fe, locale: Ts.value }).mount($);
  }
  D.append(document.createTextNode(Fe("خروج", "Sign out"))), o.append(h, D, R);
  const M = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const $ of o.querySelectorAll("a")) {
    const O = $.hash.slice(1);
    $.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (M[O] || "layers") + '"/></svg>');
  }
  const U = document.querySelector(".admin-search");
  U.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), w.matches ? b.after(U) : s.prepend(U);
  const H = document.createElement("strong");
  H.className = "admin-wordmark", H.textContent = Fe("کاروانک", "Carvanak"), m.append(H);
  const ie = document.createElement("button");
  ie.type = "button", ie.setAttribute("aria-label", Fe("تغییر روشنایی", "Toggle theme")), ie.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(ie), Qn(oI, { pages: Yn, t: Fe }).mount("#overview");
  const ue = document.createElement("span");
  ue.className = "copy-status", ue.setAttribute("role", "status"), document.body.append(ue);
  const pe = /* @__PURE__ */ new WeakMap();
  document.addEventListener("click", async ($) => {
    const O = $.target.closest('a[href$="/openapi.json"]');
    if (!(!O || !O.href.startsWith(location.origin + "/admin/docs/")) && ($.preventDefault(), !O.dataset.copying)) {
      O.dataset.copying = "true", clearTimeout(pe.get(O)), delete O.dataset.copied, ue.textContent = "";
      try {
        await navigator.clipboard.writeText(O.href);
        const Z = Fe("نشانی کپی شد", "Address copied");
        ue.textContent = Z, O.dataset.copied = Z, pe.set(O, window.setTimeout(() => delete O.dataset.copied, 2200));
      } catch {
        const Z = document.createElement("dialog");
        Z.className = "copy-fallback";
        const Ne = document.createElement("label");
        Ne.textContent = Fe("کپی خودکار ممکن نشد. نشانی را دستی کپی کنید.", "Automatic copy unavailable. Copy the address manually."), Z.setAttribute("aria-label", Fe("کپی نشانی OpenAPI", "Copy OpenAPI address"));
        const Re = document.createElement("input");
        Re.readOnly = !0, Re.dir = "ltr", Re.value = O.href, Re.onclick = () => Re.select(), Ne.append(Re);
        const Ce = document.createElement("button");
        Ce.textContent = Fe("بستن", "Close"), Ce.onclick = () => Z.close(), Z.onclose = () => {
          Z.remove(), O.focus();
        }, Z.append(Ne, Ce), document.body.append(Z), Z.showModal(), Re.select();
      } finally {
        delete O.dataset.copying;
      }
    }
  });
  const J = document.getElementById("app"), W = document.createElement("section");
  W.className = "module-index", W.id = "registry";
  const ee = document.createElement("section");
  ee.id = "reference";
  const B = document.createElement("nav");
  B.className = "page-tools";
  const A = di.includes("owner");
  A && J.append(W, ee), J.before(B), W.addEventListener("click", ($) => {
    const O = $.target.closest("a");
    O && /^[/]admin[/]docs[/][a-z]+$/.test(O.pathname) && !$.ctrlKey && !$.metaKey && ($.preventDefault(), location.hash = "reference-" + O.pathname.split("/").pop());
  });
  async function V() {
    if (!W.hasChildNodes()) {
      W.textContent = Fe("در حال دریافت…", "Loading…");
      try {
        const $ = await fetch("/admin/modules");
        if (!$.ok) throw Error();
        const O = new DOMParser().parseFromString(await $.text(), "text/html").querySelector(".module-index");
        if (!O) throw Error();
        Sc(W, O);
      } catch {
        W.textContent = Fe("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  i(), window.addEventListener("hashchange", i);
}
var iu;
Gt && ((iu = document.getElementById("app")) == null || iu.addEventListener("toggle", (e) => {
  var n, l, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((n = t.parentElement) == null ? void 0 : n.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (l = document.querySelector(".workbar [aria-current]")) == null || l.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
