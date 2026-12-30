var Ju = Object.defineProperty;
var _s = (e) => {
  throw TypeError(e);
};
var Zu = (e, t, n) => t in e ? Ju(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ht = (e, t, n) => Zu(e, typeof t != "symbol" ? t + "" : t, n), Qu = (e, t, n) => t.has(e) || _s("Cannot " + n);
var tr = (e, t, n) => (Qu(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Cs = (e, t, n) => t.has(e) ? _s("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Li(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Ce = {}, Fn = [], At = () => {
}, $l = () => !1, xo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Bi = (e) => e.startsWith("onUpdate:"), Ye = Object.assign, Vi = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, ec = Object.prototype.hasOwnProperty, Se = (e, t) => ec.call(e, t), oe = Array.isArray, kn = (e) => Pr(e) === "[object Map]", Kn = (e) => Pr(e) === "[object Set]", Ss = (e) => Pr(e) === "[object Date]", ue = (e) => typeof e == "function", $e = (e) => typeof e == "string", xt = (e) => typeof e == "symbol", Oe = (e) => e !== null && typeof e == "object", Dl = (e) => (Oe(e) || ue(e)) && ue(e.then) && ue(e.catch), Ll = Object.prototype.toString, Pr = (e) => Ll.call(e), tc = (e) => Pr(e).slice(8, -1), Bl = (e) => Pr(e) === "[object Object]", Ni = (e) => $e(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, fr = /* @__PURE__ */ Li(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), _o = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, nc = /-\w/g, lt = _o(
  (e) => e.replace(nc, (t) => t.slice(1).toUpperCase())
), rc = /\B([A-Z])/g, zt = _o(
  (e) => e.replace(rc, "-$1").toLowerCase()
), Co = _o((e) => e.charAt(0).toUpperCase() + e.slice(1)), dr = _o(
  (e) => e ? `on${Co(e)}` : ""
), ot = (e, t) => !Object.is(e, t), Ur = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Vl = (e, t, n, r = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, eo = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Es;
const So = () => Es || (Es = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function En(e) {
  if (oe(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n], o = $e(r) ? lc(r) : En(r);
      if (o)
        for (const i in o)
          t[i] = o[i];
    }
    return t;
  } else if ($e(e) || Oe(e))
    return e;
}
const oc = /;(?![^(]*\))/g, ic = /:([^]+)/, sc = /\/\*[^]*?\*\//g;
function lc(e) {
  const t = {};
  return e.replace(sc, "").split(oc).forEach((n) => {
    if (n) {
      const r = n.split(ic);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function jt(e) {
  let t = "";
  if ($e(e))
    t = e;
  else if (oe(e))
    for (let n = 0; n < e.length; n++) {
      const r = jt(e[n]);
      r && (t += r + " ");
    }
  else if (Oe(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function Wn(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !$e(t) && (e.class = jt(t)), n && (e.style = En(n)), e;
}
const ac = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", uc = /* @__PURE__ */ Li(ac);
function Nl(e) {
  return !!e || e === "";
}
function cc(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let r = 0; n && r < e.length; r++)
    n = mn(e[r], t[r]);
  return n;
}
function mn(e, t) {
  if (e === t) return !0;
  let n = Ss(e), r = Ss(t);
  if (n || r)
    return n && r ? e.getTime() === t.getTime() : !1;
  if (n = xt(e), r = xt(t), n || r)
    return e === t;
  if (n = oe(e), r = oe(t), n || r)
    return n && r ? cc(e, t) : !1;
  if (n = Oe(e), r = Oe(t), n || r) {
    if (!n || !r)
      return !1;
    const o = Object.keys(e).length, i = Object.keys(t).length;
    if (o !== i)
      return !1;
    for (const s in e) {
      const l = e.hasOwnProperty(s), a = t.hasOwnProperty(s);
      if (l && !a || !l && a || !mn(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function ji(e, t) {
  return e.findIndex((n) => mn(n, t));
}
const jl = (e) => !!(e && e.__v_isRef === !0), Ie = (e) => $e(e) ? e : e == null ? "" : oe(e) || Oe(e) && (e.toString === Ll || !ue(e.toString)) ? jl(e) ? Ie(e.value) : JSON.stringify(e, Hl, 2) : String(e), Hl = (e, t) => jl(t) ? Hl(e, t.value) : kn(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [r, o], i) => (n[Ho(r, i) + " =>"] = o, n),
    {}
  )
} : Kn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ho(n))
} : xt(t) ? Ho(t) : Oe(t) && !oe(t) && !Bl(t) ? String(t) : t, Ho = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    xt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Je;
class Kl {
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
        const o = this.parent.scopes.pop();
        o && o !== this && (this.parent.scopes[this.index] = o, o.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Wl(e) {
  return new Kl(e);
}
function Un() {
  return Je;
}
function zn(e, t = !1) {
  Je && Je.cleanups.push(e);
}
let Te;
const Ko = /* @__PURE__ */ new WeakSet();
class Ul {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Je && Je.active && Je.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ko.has(this) && (Ko.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Gl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Os(this), Yl(this);
    const t = Te, n = wt;
    Te = this, wt = !0;
    try {
      return this.fn();
    } finally {
      Xl(this), Te = t, wt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Wi(t);
      this.deps = this.depsTail = void 0, Os(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ko.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    fi(this) && this.run();
  }
  get dirty() {
    return fi(this);
  }
}
let zl = 0, pr, hr;
function Gl(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = hr, hr = e;
    return;
  }
  e.next = pr, pr = e;
}
function Hi() {
  zl++;
}
function Ki() {
  if (--zl > 0)
    return;
  if (hr) {
    let t = hr;
    for (hr = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; pr; ) {
    let t = pr;
    for (pr = void 0; t; ) {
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
function Yl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Xl(e) {
  let t, n = e.depsTail, r = n;
  for (; r; ) {
    const o = r.prevDep;
    r.version === -1 ? (r === n && (n = o), Wi(r), fc(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = o;
  }
  e.deps = t, e.depsTail = n;
}
function fi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Jl(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Jl(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === xr) || (e.globalVersion = xr, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !fi(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Te, r = wt;
  Te = e, wt = !0;
  try {
    Yl(e);
    const o = e.fn(e._value);
    (t.version === 0 || ot(o, e._value)) && (e.flags |= 128, e._value = o, t.version++);
  } catch (o) {
    throw t.version++, o;
  } finally {
    Te = n, wt = r, Xl(e), e.flags &= -3;
  }
}
function Wi(e, t = !1) {
  const { dep: n, prevSub: r, nextSub: o } = e;
  if (r && (r.nextSub = o, e.prevSub = void 0), o && (o.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Wi(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function fc(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let wt = !0;
const Zl = [];
function Ht() {
  Zl.push(wt), wt = !1;
}
function Kt() {
  const e = Zl.pop();
  wt = e === void 0 ? !0 : e;
}
function Os(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Te;
    Te = void 0;
    try {
      t();
    } finally {
      Te = n;
    }
  }
}
let xr = 0;
class dc {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Eo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Te || !wt || Te === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Te)
      n = this.activeLink = new dc(Te, this), Te.deps ? (n.prevDep = Te.depsTail, Te.depsTail.nextDep = n, Te.depsTail = n) : Te.deps = Te.depsTail = n, Ql(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = Te.depsTail, n.nextDep = void 0, Te.depsTail.nextDep = n, Te.depsTail = n, Te.deps === n && (Te.deps = r);
    }
    return n;
  }
  trigger(t) {
    this.version++, xr++, this.notify(t);
  }
  notify(t) {
    Hi();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ki();
    }
  }
}
function Ql(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let r = t.deps; r; r = r.nextDep)
        Ql(r);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const to = /* @__PURE__ */ new WeakMap(), vn = Symbol(
  ""
), di = Symbol(
  ""
), _r = Symbol(
  ""
);
function Ze(e, t, n) {
  if (wt && Te) {
    let r = to.get(e);
    r || to.set(e, r = /* @__PURE__ */ new Map());
    let o = r.get(n);
    o || (r.set(n, o = new Eo()), o.map = r, o.key = n), o.track();
  }
}
function Lt(e, t, n, r, o, i) {
  const s = to.get(e);
  if (!s) {
    xr++;
    return;
  }
  const l = (a) => {
    a && a.trigger();
  };
  if (Hi(), t === "clear")
    s.forEach(l);
  else {
    const a = oe(e), c = a && Ni(n);
    if (a && n === "length") {
      const u = Number(r);
      s.forEach((f, h) => {
        (h === "length" || h === _r || !xt(h) && h >= u) && l(f);
      });
    } else
      switch ((n !== void 0 || s.has(void 0)) && l(s.get(n)), c && l(s.get(_r)), t) {
        case "add":
          a ? c && l(s.get("length")) : (l(s.get(vn)), kn(e) && l(s.get(di)));
          break;
        case "delete":
          a || (l(s.get(vn)), kn(e) && l(s.get(di)));
          break;
        case "set":
          kn(e) && l(s.get(vn));
          break;
      }
  }
  Ki();
}
function pc(e, t) {
  const n = to.get(e);
  return n && n.get(t);
}
function Pn(e) {
  const t = be(e);
  return t === e ? t : (Ze(t, "iterate", _r), vt(e) ? t : t.map(ze));
}
function Oo(e) {
  return Ze(e = be(e), "iterate", _r), e;
}
const hc = {
  __proto__: null,
  [Symbol.iterator]() {
    return Wo(this, Symbol.iterator, ze);
  },
  concat(...e) {
    return Pn(this).concat(
      ...e.map((t) => oe(t) ? Pn(t) : t)
    );
  },
  entries() {
    return Wo(this, "entries", (e) => (e[1] = ze(e[1]), e));
  },
  every(e, t) {
    return $t(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return $t(this, "filter", e, t, (n) => n.map(ze), arguments);
  },
  find(e, t) {
    return $t(this, "find", e, t, ze, arguments);
  },
  findIndex(e, t) {
    return $t(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return $t(this, "findLast", e, t, ze, arguments);
  },
  findLastIndex(e, t) {
    return $t(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return $t(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Uo(this, "includes", e);
  },
  indexOf(...e) {
    return Uo(this, "indexOf", e);
  },
  join(e) {
    return Pn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Uo(this, "lastIndexOf", e);
  },
  map(e, t) {
    return $t(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return nr(this, "pop");
  },
  push(...e) {
    return nr(this, "push", e);
  },
  reduce(e, ...t) {
    return As(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return As(this, "reduceRight", e, t);
  },
  shift() {
    return nr(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return $t(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return nr(this, "splice", e);
  },
  toReversed() {
    return Pn(this).toReversed();
  },
  toSorted(e) {
    return Pn(this).toSorted(e);
  },
  toSpliced(...e) {
    return Pn(this).toSpliced(...e);
  },
  unshift(...e) {
    return nr(this, "unshift", e);
  },
  values() {
    return Wo(this, "values", ze);
  }
};
function Wo(e, t, n) {
  const r = Oo(e), o = r[t]();
  return r !== e && !vt(e) && (o._next = o.next, o.next = () => {
    const i = o._next();
    return i.done || (i.value = n(i.value)), i;
  }), o;
}
const vc = Array.prototype;
function $t(e, t, n, r, o, i) {
  const s = Oo(e), l = s !== e && !vt(e), a = s[t];
  if (a !== vc[t]) {
    const f = a.apply(e, i);
    return l ? ze(f) : f;
  }
  let c = n;
  s !== e && (l ? c = function(f, h) {
    return n.call(this, ze(f), h, e);
  } : n.length > 2 && (c = function(f, h) {
    return n.call(this, f, h, e);
  }));
  const u = a.call(s, c, r);
  return l && o ? o(u) : u;
}
function As(e, t, n, r) {
  const o = Oo(e);
  let i = n;
  return o !== e && (vt(e) ? n.length > 3 && (i = function(s, l, a) {
    return n.call(this, s, l, a, e);
  }) : i = function(s, l, a) {
    return n.call(this, s, ze(l), a, e);
  }), o[t](i, ...r);
}
function Uo(e, t, n) {
  const r = be(e);
  Ze(r, "iterate", _r);
  const o = r[t](...n);
  return (o === -1 || o === !1) && Ui(n[0]) ? (n[0] = be(n[0]), r[t](...n)) : o;
}
function nr(e, t, n = []) {
  Ht(), Hi();
  const r = be(e)[t].apply(e, n);
  return Ki(), Kt(), r;
}
const mc = /* @__PURE__ */ Li("__proto__,__v_isRef,__isVue"), ea = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(xt)
);
function gc(e) {
  xt(e) || (e = String(e));
  const t = be(this);
  return Ze(t, "has", e), t.hasOwnProperty(e);
}
class ta {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, r) {
    if (n === "__v_skip") return t.__v_skip;
    const o = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !o;
    if (n === "__v_isReadonly")
      return o;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return r === (o ? i ? la : sa : i ? ia : oa).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
    const s = oe(t);
    if (!o) {
      let a;
      if (s && (a = hc[n]))
        return a;
      if (n === "hasOwnProperty")
        return gc;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      je(t) ? t : r
    );
    if ((xt(n) ? ea.has(n) : mc(n)) || (o || Ze(t, "get", n), i))
      return l;
    if (je(l)) {
      const a = s && Ni(n) ? l : l.value;
      return o && Oe(a) ? hi(a) : a;
    }
    return Oe(l) ? o ? hi(l) : an(l) : l;
  }
}
class na extends ta {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, r, o) {
    let i = t[n];
    if (!this._isShallow) {
      const a = on(i);
      if (!vt(r) && !on(r) && (i = be(i), r = be(r)), !oe(t) && je(i) && !je(r))
        return a || (i.value = r), !0;
    }
    const s = oe(t) && Ni(n) ? Number(n) < t.length : Se(t, n), l = Reflect.set(
      t,
      n,
      r,
      je(t) ? t : o
    );
    return t === be(o) && (s ? ot(r, i) && Lt(t, "set", n, r) : Lt(t, "add", n, r)), l;
  }
  deleteProperty(t, n) {
    const r = Se(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return o && r && Lt(t, "delete", n, void 0), o;
  }
  has(t, n) {
    const r = Reflect.has(t, n);
    return (!xt(n) || !ea.has(n)) && Ze(t, "has", n), r;
  }
  ownKeys(t) {
    return Ze(
      t,
      "iterate",
      oe(t) ? "length" : vn
    ), Reflect.ownKeys(t);
  }
}
class ra extends ta {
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
const yc = /* @__PURE__ */ new na(), bc = /* @__PURE__ */ new ra(), wc = /* @__PURE__ */ new na(!0), xc = /* @__PURE__ */ new ra(!0), pi = (e) => e, $r = (e) => Reflect.getPrototypeOf(e);
function _c(e, t, n) {
  return function(...r) {
    const o = this.__v_raw, i = be(o), s = kn(i), l = e === "entries" || e === Symbol.iterator && s, a = e === "keys" && s, c = o[e](...r), u = n ? pi : t ? no : ze;
    return !t && Ze(
      i,
      "iterate",
      a ? di : vn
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
function Dr(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Cc(e, t) {
  const n = {
    get(o) {
      const i = this.__v_raw, s = be(i), l = be(o);
      e || (ot(o, l) && Ze(s, "get", o), Ze(s, "get", l));
      const { has: a } = $r(s), c = t ? pi : e ? no : ze;
      if (a.call(s, o))
        return c(i.get(o));
      if (a.call(s, l))
        return c(i.get(l));
      i !== s && i.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return !e && Ze(be(o), "iterate", vn), o.size;
    },
    has(o) {
      const i = this.__v_raw, s = be(i), l = be(o);
      return e || (ot(o, l) && Ze(s, "has", o), Ze(s, "has", l)), o === l ? i.has(o) : i.has(o) || i.has(l);
    },
    forEach(o, i) {
      const s = this, l = s.__v_raw, a = be(l), c = t ? pi : e ? no : ze;
      return !e && Ze(a, "iterate", vn), l.forEach((u, f) => o.call(i, c(u), c(f), s));
    }
  };
  return Ye(
    n,
    e ? {
      add: Dr("add"),
      set: Dr("set"),
      delete: Dr("delete"),
      clear: Dr("clear")
    } : {
      add(o) {
        !t && !vt(o) && !on(o) && (o = be(o));
        const i = be(this);
        return $r(i).has.call(i, o) || (i.add(o), Lt(i, "add", o, o)), this;
      },
      set(o, i) {
        !t && !vt(i) && !on(i) && (i = be(i));
        const s = be(this), { has: l, get: a } = $r(s);
        let c = l.call(s, o);
        c || (o = be(o), c = l.call(s, o));
        const u = a.call(s, o);
        return s.set(o, i), c ? ot(i, u) && Lt(s, "set", o, i) : Lt(s, "add", o, i), this;
      },
      delete(o) {
        const i = be(this), { has: s, get: l } = $r(i);
        let a = s.call(i, o);
        a || (o = be(o), a = s.call(i, o)), l && l.call(i, o);
        const c = i.delete(o);
        return a && Lt(i, "delete", o, void 0), c;
      },
      clear() {
        const o = be(this), i = o.size !== 0, s = o.clear();
        return i && Lt(
          o,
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
  ].forEach((o) => {
    n[o] = _c(o, e, t);
  }), n;
}
function Ao(e, t) {
  const n = Cc(e, t);
  return (r, o, i) => o === "__v_isReactive" ? !e : o === "__v_isReadonly" ? e : o === "__v_raw" ? r : Reflect.get(
    Se(n, o) && o in r ? n : r,
    o,
    i
  );
}
const Sc = {
  get: /* @__PURE__ */ Ao(!1, !1)
}, Ec = {
  get: /* @__PURE__ */ Ao(!1, !0)
}, Oc = {
  get: /* @__PURE__ */ Ao(!0, !1)
}, Ac = {
  get: /* @__PURE__ */ Ao(!0, !0)
}, oa = /* @__PURE__ */ new WeakMap(), ia = /* @__PURE__ */ new WeakMap(), sa = /* @__PURE__ */ new WeakMap(), la = /* @__PURE__ */ new WeakMap();
function Tc(e) {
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
function Pc(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Tc(tc(e));
}
function an(e) {
  return on(e) ? e : To(
    e,
    !1,
    yc,
    Sc,
    oa
  );
}
function aa(e) {
  return To(
    e,
    !1,
    wc,
    Ec,
    ia
  );
}
function hi(e) {
  return To(
    e,
    !0,
    bc,
    Oc,
    sa
  );
}
function Xt(e) {
  return To(
    e,
    !0,
    xc,
    Ac,
    la
  );
}
function To(e, t, n, r, o) {
  if (!Oe(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Pc(e);
  if (i === 0)
    return e;
  const s = o.get(e);
  if (s)
    return s;
  const l = new Proxy(
    e,
    i === 2 ? r : n
  );
  return o.set(e, l), l;
}
function en(e) {
  return on(e) ? en(e.__v_raw) : !!(e && e.__v_isReactive);
}
function on(e) {
  return !!(e && e.__v_isReadonly);
}
function vt(e) {
  return !!(e && e.__v_isShallow);
}
function Ui(e) {
  return e ? !!e.__v_raw : !1;
}
function be(e) {
  const t = e && e.__v_raw;
  return t ? be(t) : e;
}
function vi(e) {
  return !Se(e, "__v_skip") && Object.isExtensible(e) && Vl(e, "__v_skip", !0), e;
}
const ze = (e) => Oe(e) ? an(e) : e, no = (e) => Oe(e) ? hi(e) : e;
function je(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function D(e) {
  return ua(e, !1);
}
function et(e) {
  return ua(e, !0);
}
function ua(e, t) {
  return je(e) ? e : new Ic(e, t);
}
class Ic {
  constructor(t, n) {
    this.dep = new Eo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : be(t), this._value = n ? t : ze(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, r = this.__v_isShallow || vt(t) || on(t);
    t = r ? t : be(t), ot(t, n) && (this._rawValue = t, this._value = r ? t : ze(t), this.dep.trigger());
  }
}
function Rc(e) {
  e.dep && e.dep.trigger();
}
function m(e) {
  return je(e) ? e.value : e;
}
function ke(e) {
  return ue(e) ? e() : m(e);
}
const Fc = {
  get: (e, t, n) => t === "__v_raw" ? e : m(Reflect.get(e, t, n)),
  set: (e, t, n, r) => {
    const o = e[t];
    return je(o) && !je(n) ? (o.value = n, !0) : Reflect.set(e, t, n, r);
  }
};
function ca(e) {
  return en(e) ? e : new Proxy(e, Fc);
}
class kc {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Eo(), { get: r, set: o } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = r, this._set = o;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function fa(e) {
  return new kc(e);
}
function On(e) {
  const t = oe(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = pa(e, n);
  return t;
}
class qc {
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
    return pc(be(this._object), this._key);
  }
}
class Mc {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function da(e, t, n) {
  return je(e) ? e : ue(e) ? new Mc(e) : Oe(e) && arguments.length > 1 ? pa(e, t, n) : D(e);
}
function pa(e, t, n) {
  const r = e[t];
  return je(r) ? r : new qc(e, t, n);
}
class $c {
  constructor(t, n, r) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Eo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = xr - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Te !== this)
      return Gl(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Jl(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Dc(e, t, n = !1) {
  let r, o;
  return ue(e) ? r = e : (r = e.get, o = e.set), new $c(r, o, n);
}
const Lr = {}, ro = /* @__PURE__ */ new WeakMap();
let hn;
function Lc(e, t = !1, n = hn) {
  if (n) {
    let r = ro.get(n);
    r || ro.set(n, r = []), r.push(e);
  }
}
function Bc(e, t, n = Ce) {
  const { immediate: r, deep: o, once: i, scheduler: s, augmentJob: l, call: a } = n, c = (v) => o ? v : vt(v) || o === !1 || o === 0 ? Bt(v, 1) : Bt(v);
  let u, f, h, d, p = !1, g = !1;
  if (je(e) ? (f = () => e.value, p = vt(e)) : en(e) ? (f = () => c(e), p = !0) : oe(e) ? (g = !0, p = e.some((v) => en(v) || vt(v)), f = () => e.map((v) => {
    if (je(v))
      return v.value;
    if (en(v))
      return c(v);
    if (ue(v))
      return a ? a(v, 2) : v();
  })) : ue(e) ? t ? f = a ? () => a(e, 2) : e : f = () => {
    if (h) {
      Ht();
      try {
        h();
      } finally {
        Kt();
      }
    }
    const v = hn;
    hn = u;
    try {
      return a ? a(e, 3, [d]) : e(d);
    } finally {
      hn = v;
    }
  } : f = At, t && o) {
    const v = f, E = o === !0 ? 1 / 0 : o;
    f = () => Bt(v(), E);
  }
  const x = Un(), _ = () => {
    u.stop(), x && x.active && Vi(x.effects, u);
  };
  if (i && t) {
    const v = t;
    t = (...E) => {
      v(...E), _();
    };
  }
  let b = g ? new Array(e.length).fill(Lr) : Lr;
  const y = (v) => {
    if (!(!(u.flags & 1) || !u.dirty && !v))
      if (t) {
        const E = u.run();
        if (o || p || (g ? E.some((T, I) => ot(T, b[I])) : ot(E, b))) {
          h && h();
          const T = hn;
          hn = u;
          try {
            const I = [
              E,
              // pass undefined as the old value when it's changed for the first time
              b === Lr ? void 0 : g && b[0] === Lr ? [] : b,
              d
            ];
            b = E, a ? a(t, 3, I) : (
              // @ts-expect-error
              t(...I)
            );
          } finally {
            hn = T;
          }
        }
      } else
        u.run();
  };
  return l && l(y), u = new Ul(f), u.scheduler = s ? () => s(y, !1) : y, d = (v) => Lc(v, !1, u), h = u.onStop = () => {
    const v = ro.get(u);
    if (v) {
      if (a)
        a(v, 4);
      else
        for (const E of v) E();
      ro.delete(u);
    }
  }, t ? r ? y(!0) : b = u.run() : s ? s(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function Bt(e, t = 1 / 0, n) {
  if (t <= 0 || !Oe(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, je(e))
    Bt(e.value, t, n);
  else if (oe(e))
    for (let r = 0; r < e.length; r++)
      Bt(e[r], t, n);
  else if (Kn(e) || kn(e))
    e.forEach((r) => {
      Bt(r, t, n);
    });
  else if (Bl(e)) {
    for (const r in e)
      Bt(e[r], t, n);
    for (const r of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, r) && Bt(e[r], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Ir(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (o) {
    Po(o, t, n);
  }
}
function Pt(e, t, n, r) {
  if (ue(e)) {
    const o = Ir(e, t, n, r);
    return o && Dl(o) && o.catch((i) => {
      Po(i, t, n);
    }), o;
  }
  if (oe(e)) {
    const o = [];
    for (let i = 0; i < e.length; i++)
      o.push(Pt(e[i], t, n, r));
    return o;
  }
}
function Po(e, t, n, r = !0) {
  const o = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ce;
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
    if (i) {
      Ht(), Ir(i, null, 10, [
        e,
        a,
        c
      ]), Kt();
      return;
    }
  }
  Vc(e, n, o, r, s);
}
function Vc(e, t, n, r = !0, o = !1) {
  if (o)
    throw e;
  console.error(e);
}
const it = [];
let Et = -1;
const qn = [];
let Jt = null, In = 0;
const ha = /* @__PURE__ */ Promise.resolve();
let oo = null;
function Me(e) {
  const t = oo || ha;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Nc(e) {
  let t = Et + 1, n = it.length;
  for (; t < n; ) {
    const r = t + n >>> 1, o = it[r], i = Cr(o);
    i < e || i === e && o.flags & 2 ? t = r + 1 : n = r;
  }
  return t;
}
function zi(e) {
  if (!(e.flags & 1)) {
    const t = Cr(e), n = it[it.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Cr(n) ? it.push(e) : it.splice(Nc(t), 0, e), e.flags |= 1, va();
  }
}
function va() {
  oo || (oo = ha.then(ga));
}
function jc(e) {
  oe(e) ? qn.push(...e) : Jt && e.id === -1 ? Jt.splice(In + 1, 0, e) : e.flags & 1 || (qn.push(e), e.flags |= 1), va();
}
function Ts(e, t, n = Et + 1) {
  for (; n < it.length; n++) {
    const r = it[n];
    if (r && r.flags & 2) {
      if (e && r.id !== e.uid)
        continue;
      it.splice(n, 1), n--, r.flags & 4 && (r.flags &= -2), r(), r.flags & 4 || (r.flags &= -2);
    }
  }
}
function ma(e) {
  if (qn.length) {
    const t = [...new Set(qn)].sort(
      (n, r) => Cr(n) - Cr(r)
    );
    if (qn.length = 0, Jt) {
      Jt.push(...t);
      return;
    }
    for (Jt = t, In = 0; In < Jt.length; In++) {
      const n = Jt[In];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Jt = null, In = 0;
  }
}
const Cr = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ga(e) {
  try {
    for (Et = 0; Et < it.length; Et++) {
      const t = it[Et];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Ir(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Et < it.length; Et++) {
      const t = it[Et];
      t && (t.flags &= -2);
    }
    Et = -1, it.length = 0, ma(), oo = null, (it.length || qn.length) && ga();
  }
}
let Ge = null, ya = null;
function io(e) {
  const t = Ge;
  return Ge = e, ya = e && e.type.__scopeId || null, t;
}
function Y(e, t = Ge, n) {
  if (!t || e._n)
    return e;
  const r = (...o) => {
    r._d && uo(-1);
    const i = io(t);
    let s;
    try {
      s = e(...o);
    } finally {
      io(i), r._d && uo(1);
    }
    return s;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function lr(e, t) {
  if (Ge === null)
    return e;
  const n = qo(Ge), r = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [i, s, l, a = Ce] = t[o];
    i && (ue(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Bt(s), r.push({
      dir: i,
      instance: n,
      value: s,
      oldValue: void 0,
      arg: l,
      modifiers: a
    }));
  }
  return e;
}
function fn(e, t, n, r) {
  const o = e.dirs, i = t && t.dirs;
  for (let s = 0; s < o.length; s++) {
    const l = o[s];
    i && (l.oldValue = i[s].value);
    let a = l.dir[r];
    a && (Ht(), Pt(a, n, 8, [
      e.el,
      l,
      e,
      t
    ]), Kt());
  }
}
const ba = Symbol("_vte"), Hc = (e) => e.__isTeleport, vr = (e) => e && (e.disabled || e.disabled === ""), Ps = (e) => e && (e.defer || e.defer === ""), Is = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Rs = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, mi = (e, t) => {
  const n = e && e.to;
  return $e(n) ? t ? t(n) : null : n;
}, wa = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, r, o, i, s, l, a, c) {
    const {
      mc: u,
      pc: f,
      pbc: h,
      o: { insert: d, querySelector: p, createText: g, createComment: x }
    } = c, _ = vr(t.props);
    let { shapeFlag: b, children: y, dynamicChildren: v } = t;
    if (e == null) {
      const E = t.el = g(""), T = t.anchor = g("");
      d(E, n, r), d(T, n, r);
      const I = (S, L) => {
        b & 16 && u(
          y,
          S,
          L,
          o,
          i,
          s,
          l,
          a
        );
      }, M = () => {
        const S = t.target = mi(t.props, p), L = xa(S, t, g, d);
        S && (s !== "svg" && Is(S) ? s = "svg" : s !== "mathml" && Rs(S) && (s = "mathml"), o && o.isCE && (o.ce._teleportTargets || (o.ce._teleportTargets = /* @__PURE__ */ new Set())).add(S), _ || (I(S, L), zr(t, !1)));
      };
      _ && (I(n, T), zr(t, !0)), Ps(t.props) ? (t.el.__isMounted = !1, nt(() => {
        M(), delete t.el.__isMounted;
      }, i)) : M();
    } else {
      if (Ps(t.props) && e.el.__isMounted === !1) {
        nt(() => {
          wa.process(
            e,
            t,
            n,
            r,
            o,
            i,
            s,
            l,
            a,
            c
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const E = t.anchor = e.anchor, T = t.target = e.target, I = t.targetAnchor = e.targetAnchor, M = vr(e.props), S = M ? n : T, L = M ? E : I;
      if (s === "svg" || Is(T) ? s = "svg" : (s === "mathml" || Rs(T)) && (s = "mathml"), v ? (h(
        e.dynamicChildren,
        v,
        S,
        o,
        i,
        s,
        l
      ), ts(e, t, !0)) : a || f(
        e,
        t,
        S,
        L,
        o,
        i,
        s,
        l,
        !1
      ), _)
        M ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Br(
          t,
          n,
          E,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ne = t.target = mi(
          t.props,
          p
        );
        ne && Br(
          t,
          ne,
          null,
          c,
          0
        );
      } else M && Br(
        t,
        T,
        I,
        c,
        1
      );
      zr(t, _);
    }
  },
  remove(e, t, n, { um: r, o: { remove: o } }, i) {
    const {
      shapeFlag: s,
      children: l,
      anchor: a,
      targetStart: c,
      targetAnchor: u,
      target: f,
      props: h
    } = e;
    if (f && (o(c), o(u)), i && o(a), s & 16) {
      const d = i || !vr(h);
      for (let p = 0; p < l.length; p++) {
        const g = l[p];
        r(
          g,
          t,
          n,
          d,
          !!g.dynamicChildren
        );
      }
    }
  },
  move: Br,
  hydrate: Kc
};
function Br(e, t, n, { o: { insert: r }, m: o }, i = 2) {
  i === 0 && r(e.targetAnchor, t, n);
  const { el: s, anchor: l, shapeFlag: a, children: c, props: u } = e, f = i === 2;
  if (f && r(s, t, n), (!f || vr(u)) && a & 16)
    for (let h = 0; h < c.length; h++)
      o(
        c[h],
        t,
        n,
        2
      );
  f && r(l, t, n);
}
function Kc(e, t, n, r, o, i, {
  o: { nextSibling: s, parentNode: l, querySelector: a, insert: c, createText: u }
}, f) {
  function h(g, x, _, b) {
    x.anchor = f(
      s(g),
      x,
      l(g),
      n,
      r,
      o,
      i
    ), x.targetStart = _, x.targetAnchor = b;
  }
  const d = t.target = mi(
    t.props,
    a
  ), p = vr(t.props);
  if (d) {
    const g = d._lpa || d.firstChild;
    if (t.shapeFlag & 16)
      if (p)
        h(
          e,
          t,
          g,
          g && s(g)
        );
      else {
        t.anchor = s(e);
        let x = g;
        for (; x; ) {
          if (x && x.nodeType === 8) {
            if (x.data === "teleport start anchor")
              t.targetStart = x;
            else if (x.data === "teleport anchor") {
              t.targetAnchor = x, d._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          x = s(x);
        }
        t.targetAnchor || xa(d, t, u, c), f(
          g && s(g),
          t,
          d,
          n,
          r,
          o,
          i
        );
      }
    zr(t, p);
  } else p && t.shapeFlag & 16 && h(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Gi = wa;
function zr(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let r, o;
    for (t ? (r = e.el, o = e.anchor) : (r = e.targetStart, o = e.targetAnchor); r && r !== o; )
      r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
    n.ut();
  }
}
function xa(e, t, n, r) {
  const o = t.targetStart = n(""), i = t.targetAnchor = n("");
  return o[ba] = i, e && (r(o, e), r(i, e)), i;
}
const Wc = Symbol("_leaveCb");
function Yi(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Yi(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function fe(e, t) {
  return ue(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ye({ name: e.name }, t, { setup: e })
  ) : e;
}
function _a() {
  const e = Ue();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Ca(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const so = /* @__PURE__ */ new WeakMap();
function mr(e, t, n, r, o = !1) {
  if (oe(e)) {
    e.forEach(
      (p, g) => mr(
        p,
        t && (oe(t) ? t[g] : t),
        n,
        r,
        o
      )
    );
    return;
  }
  if (Mn(r) && !o) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && mr(e, t, n, r.component.subTree);
    return;
  }
  const i = r.shapeFlag & 4 ? qo(r.component) : r.el, s = o ? null : i, { i: l, r: a } = e, c = t && t.r, u = l.refs === Ce ? l.refs = {} : l.refs, f = l.setupState, h = be(f), d = f === Ce ? $l : (p) => Se(h, p);
  if (c != null && c !== a) {
    if (Fs(t), $e(c))
      u[c] = null, d(c) && (f[c] = null);
    else if (je(c)) {
      c.value = null;
      const p = t;
      p.k && (u[p.k] = null);
    }
  }
  if (ue(a))
    Ir(a, l, 12, [s, u]);
  else {
    const p = $e(a), g = je(a);
    if (p || g) {
      const x = () => {
        if (e.f) {
          const _ = p ? d(a) ? f[a] : u[a] : a.value;
          if (o)
            oe(_) && Vi(_, i);
          else if (oe(_))
            _.includes(i) || _.push(i);
          else if (p)
            u[a] = [i], d(a) && (f[a] = u[a]);
          else {
            const b = [i];
            a.value = b, e.k && (u[e.k] = b);
          }
        } else p ? (u[a] = s, d(a) && (f[a] = s)) : g && (a.value = s, e.k && (u[e.k] = s));
      };
      if (s) {
        const _ = () => {
          x(), so.delete(e);
        };
        _.id = -1, so.set(e, _), nt(_, n);
      } else
        Fs(e), x();
    }
  }
}
function Fs(e) {
  const t = so.get(e);
  t && (t.flags |= 8, so.delete(e));
}
So().requestIdleCallback;
So().cancelIdleCallback;
const Mn = (e) => !!e.type.__asyncLoader, Sa = (e) => e.type.__isKeepAlive;
function Xi(e, t) {
  Ea(e, "a", t);
}
function Ji(e, t) {
  Ea(e, "da", t);
}
function Ea(e, t, n = Qe) {
  const r = e.__wdc || (e.__wdc = () => {
    let o = n;
    for (; o; ) {
      if (o.isDeactivated)
        return;
      o = o.parent;
    }
    return e();
  });
  if (Io(t, r, n), n) {
    let o = n.parent;
    for (; o && o.parent; )
      Sa(o.parent.vnode) && Uc(r, t, n, o), o = o.parent;
  }
}
function Uc(e, t, n, r) {
  const o = Io(
    t,
    e,
    r,
    !0
    /* prepend */
  );
  kt(() => {
    Vi(r[t], o);
  }, n);
}
function Io(e, t, n = Qe, r = !1) {
  if (n) {
    const o = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...s) => {
      Ht();
      const l = kr(n), a = Pt(t, n, e, s);
      return l(), Kt(), a;
    });
    return r ? o.unshift(i) : o.push(i), i;
  }
}
const Gt = (e) => (t, n = Qe) => {
  (!Or || e === "sp") && Io(e, (...r) => t(...r), n);
}, Oa = Gt("bm"), De = Gt("m"), Ro = Gt(
  "bu"
), gn = Gt("u"), It = Gt(
  "bum"
), kt = Gt("um"), zc = Gt(
  "sp"
), Gc = Gt("rtg"), Yc = Gt("rtc");
function Xc(e, t = Qe) {
  Io("ec", e, t);
}
const Jc = "components", Aa = Symbol.for("v-ndc");
function Ta(e) {
  return $e(e) ? Zc(Jc, e, !1) || e : e || Aa;
}
function Zc(e, t, n = !0, r = !1) {
  const o = Ge || Qe;
  if (o) {
    const i = o.type;
    {
      const l = Bf(
        i,
        !1
      );
      if (l && (l === t || l === lt(t) || l === Co(lt(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      ks(o[e] || i[e], t) || // global registration
      ks(o.appContext[e], t)
    );
    return !s && r ? i : s;
  }
}
function ks(e, t) {
  return e && (e[t] || e[lt(t)] || e[Co(lt(t))]);
}
function $n(e, t, n, r) {
  let o;
  const i = n, s = oe(e);
  if (s || $e(e)) {
    const l = s && en(e);
    let a = !1, c = !1;
    l && (a = !vt(e), c = on(e), e = Oo(e)), o = new Array(e.length);
    for (let u = 0, f = e.length; u < f; u++)
      o[u] = t(
        a ? c ? no(ze(e[u])) : ze(e[u]) : e[u],
        u,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let l = 0; l < e; l++)
      o[l] = t(l + 1, l, void 0, i);
  } else if (Oe(e))
    if (e[Symbol.iterator])
      o = Array.from(
        e,
        (l, a) => t(l, a, void 0, i)
      );
    else {
      const l = Object.keys(e);
      o = new Array(l.length);
      for (let a = 0, c = l.length; a < c; a++) {
        const u = l[a];
        o[a] = t(e[u], u, a, i);
      }
    }
  else
    o = [];
  return o;
}
function de(e, t, n = {}, r, o) {
  if (Ge.ce || Ge.parent && Mn(Ge.parent) && Ge.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), k(), Z(
      Re,
      null,
      [ee("slot", n, r && r())],
      c ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), k();
  const s = i && Pa(i(n)), l = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, a = Z(
    Re,
    {
      key: (l && !xt(l) ? l : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && r ? "_fb" : "")
    },
    s || (r ? r() : []),
    s && e._ === 1 ? 64 : -2
  );
  return a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), i && i._c && (i._d = !0), a;
}
function Pa(e) {
  return e.some((t) => Er(t) ? !(t.type === Rt || t.type === Re && !Pa(t.children)) : !0) ? e : null;
}
function Qc(e, t) {
  const n = {};
  for (const r in e)
    n[dr(r)] = e[r];
  return n;
}
const gi = (e) => e ? Xa(e) ? qo(e) : gi(e.parent) : null, gr = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ye(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => gi(e.parent),
    $root: (e) => gi(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Ra(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      zi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Me.bind(e.proxy)),
    $watch: (e) => Cf.bind(e)
  })
), zo = (e, t) => e !== Ce && !e.__isScriptSetup && Se(e, t), ef = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: o, props: i, accessCache: s, type: l, appContext: a } = e;
    let c;
    if (t[0] !== "$") {
      const d = s[t];
      if (d !== void 0)
        switch (d) {
          case 1:
            return r[t];
          case 2:
            return o[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (zo(r, t))
          return s[t] = 1, r[t];
        if (o !== Ce && Se(o, t))
          return s[t] = 2, o[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && Se(c, t)
        )
          return s[t] = 3, i[t];
        if (n !== Ce && Se(n, t))
          return s[t] = 4, n[t];
        yi && (s[t] = 0);
      }
    }
    const u = gr[t];
    let f, h;
    if (u)
      return t === "$attrs" && Ze(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (f = l.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== Ce && Se(n, t))
      return s[t] = 4, n[t];
    if (
      // global properties
      h = a.config.globalProperties, Se(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: r, setupState: o, ctx: i } = e;
    return zo(o, t) ? (o[t] = n, !0) : r !== Ce && Se(r, t) ? (r[t] = n, !0) : Se(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: o, propsOptions: i, type: s }
  }, l) {
    let a, c;
    return !!(n[l] || e !== Ce && l[0] !== "$" && Se(e, l) || zo(t, l) || (a = i[0]) && Se(a, l) || Se(r, l) || Se(gr, l) || Se(o.config.globalProperties, l) || (c = s.__cssModules) && c[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Se(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Zi() {
  return tf().attrs;
}
function tf(e) {
  const t = Ue();
  return t.setupContext || (t.setupContext = Za(t));
}
function Sr(e) {
  return oe(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function nf(e, t) {
  const n = Sr(e);
  for (const r in t) {
    if (r.startsWith("__skip")) continue;
    let o = n[r];
    o ? oe(o) || ue(o) ? o = n[r] = { type: o, default: t[r] } : o.default = t[r] : o === null && (o = n[r] = { default: t[r] }), o && t[`__skip_${r}`] && (o.skipFactory = !0);
  }
  return n;
}
function lo(e, t) {
  return !e || !t ? e || t : oe(e) && oe(t) ? e.concat(t) : Ye({}, Sr(e), Sr(t));
}
let yi = !0;
function rf(e) {
  const t = Ra(e), n = e.proxy, r = e.ctx;
  yi = !1, t.beforeCreate && qs(t.beforeCreate, e, "bc");
  const {
    // state
    data: o,
    computed: i,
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
    activated: g,
    deactivated: x,
    beforeDestroy: _,
    beforeUnmount: b,
    destroyed: y,
    unmounted: v,
    render: E,
    renderTracked: T,
    renderTriggered: I,
    errorCaptured: M,
    serverPrefetch: S,
    // public API
    expose: L,
    inheritAttrs: ne,
    // assets
    components: se,
    directives: Q,
    filters: G
  } = t;
  if (c && of(c, r, null), s)
    for (const P in s) {
      const N = s[P];
      ue(N) && (r[P] = N.bind(n));
    }
  if (o) {
    const P = o.call(n, n);
    Oe(P) && (e.data = an(P));
  }
  if (yi = !0, i)
    for (const P in i) {
      const N = i[P], pe = ue(N) ? N.bind(n, n) : ue(N.get) ? N.get.bind(n, n) : At, J = !ue(N) && ue(N.set) ? N.set.bind(n) : At, ge = R({
        get: pe,
        set: J
      });
      Object.defineProperty(r, P, {
        enumerable: !0,
        configurable: !0,
        get: () => ge.value,
        set: (me) => ge.value = me
      });
    }
  if (l)
    for (const P in l)
      Ia(l[P], r, n, P);
  if (a) {
    const P = ue(a) ? a.call(n) : a;
    Reflect.ownKeys(P).forEach((N) => {
      Rr(N, P[N]);
    });
  }
  u && qs(u, e, "c");
  function B(P, N) {
    oe(N) ? N.forEach((pe) => P(pe.bind(n))) : N && P(N.bind(n));
  }
  if (B(Oa, f), B(De, h), B(Ro, d), B(gn, p), B(Xi, g), B(Ji, x), B(Xc, M), B(Yc, T), B(Gc, I), B(It, b), B(kt, v), B(zc, S), oe(L))
    if (L.length) {
      const P = e.exposed || (e.exposed = {});
      L.forEach((N) => {
        Object.defineProperty(P, N, {
          get: () => n[N],
          set: (pe) => n[N] = pe,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  E && e.render === At && (e.render = E), ne != null && (e.inheritAttrs = ne), se && (e.components = se), Q && (e.directives = Q), S && Ca(e);
}
function of(e, t, n = At) {
  oe(e) && (e = bi(e));
  for (const r in e) {
    const o = e[r];
    let i;
    Oe(o) ? "default" in o ? i = Nt(
      o.from || r,
      o.default,
      !0
    ) : i = Nt(o.from || r) : i = Nt(o), je(i) ? Object.defineProperty(t, r, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[r] = i;
  }
}
function qs(e, t, n) {
  Pt(
    oe(e) ? e.map((r) => r.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Ia(e, t, n, r) {
  let o = r.includes(".") ? Ka(n, r) : () => n[r];
  if ($e(e)) {
    const i = t[e];
    ue(i) && ae(o, i);
  } else if (ue(e))
    ae(o, e.bind(n));
  else if (Oe(e))
    if (oe(e))
      e.forEach((i) => Ia(i, t, n, r));
    else {
      const i = ue(e.handler) ? e.handler.bind(n) : t[e.handler];
      ue(i) && ae(o, i, e);
    }
}
function Ra(e) {
  const t = e.type, { mixins: n, extends: r } = t, {
    mixins: o,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, l = i.get(t);
  let a;
  return l ? a = l : !o.length && !n && !r ? a = t : (a = {}, o.length && o.forEach(
    (c) => ao(a, c, s, !0)
  ), ao(a, t, s)), Oe(t) && i.set(t, a), a;
}
function ao(e, t, n, r = !1) {
  const { mixins: o, extends: i } = t;
  i && ao(e, i, n, !0), o && o.forEach(
    (s) => ao(e, s, n, !0)
  );
  for (const s in t)
    if (!(r && s === "expose")) {
      const l = sf[s] || n && n[s];
      e[s] = l ? l(e[s], t[s]) : t[s];
    }
  return e;
}
const sf = {
  data: Ms,
  props: $s,
  emits: $s,
  // objects
  methods: ar,
  computed: ar,
  // lifecycle
  beforeCreate: tt,
  created: tt,
  beforeMount: tt,
  mounted: tt,
  beforeUpdate: tt,
  updated: tt,
  beforeDestroy: tt,
  beforeUnmount: tt,
  destroyed: tt,
  unmounted: tt,
  activated: tt,
  deactivated: tt,
  errorCaptured: tt,
  serverPrefetch: tt,
  // assets
  components: ar,
  directives: ar,
  // watch
  watch: af,
  // provide / inject
  provide: Ms,
  inject: lf
};
function Ms(e, t) {
  return t ? e ? function() {
    return Ye(
      ue(e) ? e.call(this, this) : e,
      ue(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function lf(e, t) {
  return ar(bi(e), bi(t));
}
function bi(e) {
  if (oe(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function tt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function ar(e, t) {
  return e ? Ye(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function $s(e, t) {
  return e ? oe(e) && oe(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ye(
    /* @__PURE__ */ Object.create(null),
    Sr(e),
    Sr(t ?? {})
  ) : t;
}
function af(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ye(/* @__PURE__ */ Object.create(null), e);
  for (const r in t)
    n[r] = tt(e[r], t[r]);
  return n;
}
function Fa() {
  return {
    app: null,
    config: {
      isNativeTag: $l,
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
let uf = 0;
function cf(e, t) {
  return function(r, o = null) {
    ue(r) || (r = Ye({}, r)), o != null && !Oe(o) && (o = null);
    const i = Fa(), s = /* @__PURE__ */ new WeakSet(), l = [];
    let a = !1;
    const c = i.app = {
      _uid: uf++,
      _component: r,
      _props: o,
      _container: null,
      _context: i,
      _instance: null,
      version: jf,
      get config() {
        return i.config;
      },
      set config(u) {
      },
      use(u, ...f) {
        return s.has(u) || (u && ue(u.install) ? (s.add(u), u.install(c, ...f)) : ue(u) && (s.add(u), u(c, ...f))), c;
      },
      mixin(u) {
        return i.mixins.includes(u) || i.mixins.push(u), c;
      },
      component(u, f) {
        return f ? (i.components[u] = f, c) : i.components[u];
      },
      directive(u, f) {
        return f ? (i.directives[u] = f, c) : i.directives[u];
      },
      mount(u, f, h) {
        if (!a) {
          const d = c._ceVNode || ee(r, o);
          return d.appContext = i, h === !0 ? h = "svg" : h === !1 && (h = void 0), e(d, u, h), a = !0, c._container = u, u.__vue_app__ = c, qo(d.component);
        }
      },
      onUnmount(u) {
        l.push(u);
      },
      unmount() {
        a && (Pt(
          l,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, f) {
        return i.provides[u] = f, c;
      },
      runWithContext(u) {
        const f = Dn;
        Dn = c;
        try {
          return u();
        } finally {
          Dn = f;
        }
      }
    };
    return c;
  };
}
let Dn = null;
function Rr(e, t) {
  if (Qe) {
    let n = Qe.provides;
    const r = Qe.parent && Qe.parent.provides;
    r === n && (n = Qe.provides = Object.create(r)), n[e] = t;
  }
}
function Nt(e, t, n = !1) {
  const r = Ue();
  if (r || Dn) {
    let o = Dn ? Dn._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (o && e in o)
      return o[e];
    if (arguments.length > 1)
      return n && ue(t) ? t.call(r && r.proxy) : t;
  }
}
const ka = {}, qa = () => Object.create(ka), Ma = (e) => Object.getPrototypeOf(e) === ka;
function ff(e, t, n, r = !1) {
  const o = {}, i = qa();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), $a(e, t, o, i);
  for (const s in e.propsOptions[0])
    s in o || (o[s] = void 0);
  n ? e.props = r ? o : aa(o) : e.type.props ? e.props = o : e.props = i, e.attrs = i;
}
function df(e, t, n, r) {
  const {
    props: o,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, l = be(o), [a] = e.propsOptions;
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
        if (Fo(e.emitsOptions, h))
          continue;
        const d = t[h];
        if (a)
          if (Se(i, h))
            d !== i[h] && (i[h] = d, c = !0);
          else {
            const p = lt(h);
            o[p] = wi(
              a,
              l,
              p,
              d,
              e,
              !1
            );
          }
        else
          d !== i[h] && (i[h] = d, c = !0);
      }
    }
  } else {
    $a(e, t, o, i) && (c = !0);
    let u;
    for (const f in l)
      (!t || // for camelCase
      !Se(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = zt(f)) === f || !Se(t, u))) && (a ? n && // for camelCase
      (n[f] !== void 0 || // for kebab-case
      n[u] !== void 0) && (o[f] = wi(
        a,
        l,
        f,
        void 0,
        e,
        !0
      )) : delete o[f]);
    if (i !== l)
      for (const f in i)
        (!t || !Se(t, f)) && (delete i[f], c = !0);
  }
  c && Lt(e.attrs, "set", "");
}
function $a(e, t, n, r) {
  const [o, i] = e.propsOptions;
  let s = !1, l;
  if (t)
    for (let a in t) {
      if (fr(a))
        continue;
      const c = t[a];
      let u;
      o && Se(o, u = lt(a)) ? !i || !i.includes(u) ? n[u] = c : (l || (l = {}))[u] = c : Fo(e.emitsOptions, a) || (!(a in r) || c !== r[a]) && (r[a] = c, s = !0);
    }
  if (i) {
    const a = be(n), c = l || Ce;
    for (let u = 0; u < i.length; u++) {
      const f = i[u];
      n[f] = wi(
        o,
        a,
        f,
        c[f],
        e,
        !Se(c, f)
      );
    }
  }
  return s;
}
function wi(e, t, n, r, o, i) {
  const s = e[n];
  if (s != null) {
    const l = Se(s, "default");
    if (l && r === void 0) {
      const a = s.default;
      if (s.type !== Function && !s.skipFactory && ue(a)) {
        const { propsDefaults: c } = o;
        if (n in c)
          r = c[n];
        else {
          const u = kr(o);
          r = c[n] = a.call(
            null,
            t
          ), u();
        }
      } else
        r = a;
      o.ce && o.ce._setProp(n, r);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !l ? r = !1 : s[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === zt(n)) && (r = !0));
  }
  return r;
}
const pf = /* @__PURE__ */ new WeakMap();
function Da(e, t, n = !1) {
  const r = n ? pf : t.propsCache, o = r.get(e);
  if (o)
    return o;
  const i = e.props, s = {}, l = [];
  let a = !1;
  if (!ue(e)) {
    const u = (f) => {
      a = !0;
      const [h, d] = Da(f, t, !0);
      Ye(s, h), d && l.push(...d);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !a)
    return Oe(e) && r.set(e, Fn), Fn;
  if (oe(i))
    for (let u = 0; u < i.length; u++) {
      const f = lt(i[u]);
      Ds(f) && (s[f] = Ce);
    }
  else if (i)
    for (const u in i) {
      const f = lt(u);
      if (Ds(f)) {
        const h = i[u], d = s[f] = oe(h) || ue(h) ? { type: h } : Ye({}, h), p = d.type;
        let g = !1, x = !0;
        if (oe(p))
          for (let _ = 0; _ < p.length; ++_) {
            const b = p[_], y = ue(b) && b.name;
            if (y === "Boolean") {
              g = !0;
              break;
            } else y === "String" && (x = !1);
          }
        else
          g = ue(p) && p.name === "Boolean";
        d[
          0
          /* shouldCast */
        ] = g, d[
          1
          /* shouldCastTrue */
        ] = x, (g || Se(d, "default")) && l.push(f);
      }
    }
  const c = [s, l];
  return Oe(e) && r.set(e, c), c;
}
function Ds(e) {
  return e[0] !== "$" && !fr(e);
}
const Qi = (e) => e === "_" || e === "_ctx" || e === "$stable", es = (e) => oe(e) ? e.map(Ot) : [Ot(e)], hf = (e, t, n) => {
  if (t._n)
    return t;
  const r = Y((...o) => es(t(...o)), n);
  return r._c = !1, r;
}, La = (e, t, n) => {
  const r = e._ctx;
  for (const o in e) {
    if (Qi(o)) continue;
    const i = e[o];
    if (ue(i))
      t[o] = hf(o, i, r);
    else if (i != null) {
      const s = es(i);
      t[o] = () => s;
    }
  }
}, Ba = (e, t) => {
  const n = es(t);
  e.slots.default = () => n;
}, Va = (e, t, n) => {
  for (const r in t)
    (n || !Qi(r)) && (e[r] = t[r]);
}, vf = (e, t, n) => {
  const r = e.slots = qa();
  if (e.vnode.shapeFlag & 32) {
    const o = t._;
    o ? (Va(r, t, n), n && Vl(r, "_", o, !0)) : La(t, r);
  } else t && Ba(e, t);
}, mf = (e, t, n) => {
  const { vnode: r, slots: o } = e;
  let i = !0, s = Ce;
  if (r.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? i = !1 : Va(o, t, n) : (i = !t.$stable, La(t, o)), s = t;
  } else t && (Ba(e, t), s = { default: 1 });
  if (i)
    for (const l in o)
      !Qi(l) && s[l] == null && delete o[l];
}, nt = If;
function gf(e) {
  return yf(e);
}
function yf(e, t) {
  const n = So();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: o,
    patchProp: i,
    createElement: s,
    createText: l,
    createComment: a,
    setText: c,
    setElementText: u,
    parentNode: f,
    nextSibling: h,
    setScopeId: d = At,
    insertStaticContent: p
  } = e, g = (w, C, O, $ = null, F = null, q = null, z = void 0, W = null, K = !!C.dynamicChildren) => {
    if (w === C)
      return;
    w && !rr(w, C) && ($ = ve(w), me(w, F, q, !0), w = null), C.patchFlag === -2 && (K = !1, C.dynamicChildren = null);
    const { type: V, ref: ie, shapeFlag: X } = C;
    switch (V) {
      case ko:
        x(w, C, O, $);
        break;
      case Rt:
        _(w, C, O, $);
        break;
      case Yo:
        w == null && b(C, O, $, z);
        break;
      case Re:
        se(
          w,
          C,
          O,
          $,
          F,
          q,
          z,
          W,
          K
        );
        break;
      default:
        X & 1 ? E(
          w,
          C,
          O,
          $,
          F,
          q,
          z,
          W,
          K
        ) : X & 6 ? Q(
          w,
          C,
          O,
          $,
          F,
          q,
          z,
          W,
          K
        ) : (X & 64 || X & 128) && V.process(
          w,
          C,
          O,
          $,
          F,
          q,
          z,
          W,
          K,
          ct
        );
    }
    ie != null && F ? mr(ie, w && w.ref, q, C || w, !C) : ie == null && w && w.ref != null && mr(w.ref, null, q, w, !0);
  }, x = (w, C, O, $) => {
    if (w == null)
      r(
        C.el = l(C.children),
        O,
        $
      );
    else {
      const F = C.el = w.el;
      C.children !== w.children && c(F, C.children);
    }
  }, _ = (w, C, O, $) => {
    w == null ? r(
      C.el = a(C.children || ""),
      O,
      $
    ) : C.el = w.el;
  }, b = (w, C, O, $) => {
    [w.el, w.anchor] = p(
      w.children,
      C,
      O,
      $,
      w.el,
      w.anchor
    );
  }, y = ({ el: w, anchor: C }, O, $) => {
    let F;
    for (; w && w !== C; )
      F = h(w), r(w, O, $), w = F;
    r(C, O, $);
  }, v = ({ el: w, anchor: C }) => {
    let O;
    for (; w && w !== C; )
      O = h(w), o(w), w = O;
    o(C);
  }, E = (w, C, O, $, F, q, z, W, K) => {
    C.type === "svg" ? z = "svg" : C.type === "math" && (z = "mathml"), w == null ? T(
      C,
      O,
      $,
      F,
      q,
      z,
      W,
      K
    ) : S(
      w,
      C,
      F,
      q,
      z,
      W,
      K
    );
  }, T = (w, C, O, $, F, q, z, W) => {
    let K, V;
    const { props: ie, shapeFlag: X, transition: re, dirs: le } = w;
    if (K = w.el = s(
      w.type,
      q,
      ie && ie.is,
      ie
    ), X & 8 ? u(K, w.children) : X & 16 && M(
      w.children,
      K,
      null,
      $,
      F,
      Go(w, q),
      z,
      W
    ), le && fn(w, null, $, "created"), I(K, w, w.scopeId, z, $), ie) {
      for (const j in ie)
        j !== "value" && !fr(j) && i(K, j, null, ie[j], q, $);
      "value" in ie && i(K, "value", null, ie.value, q), (V = ie.onVnodeBeforeMount) && St(V, $, w);
    }
    le && fn(w, null, $, "beforeMount");
    const A = bf(F, re);
    A && re.beforeEnter(K), r(K, C, O), ((V = ie && ie.onVnodeMounted) || A || le) && nt(() => {
      V && St(V, $, w), A && re.enter(K), le && fn(w, null, $, "mounted");
    }, F);
  }, I = (w, C, O, $, F) => {
    if (O && d(w, O), $)
      for (let q = 0; q < $.length; q++)
        d(w, $[q]);
    if (F) {
      let q = F.subTree;
      if (C === q || za(q.type) && (q.ssContent === C || q.ssFallback === C)) {
        const z = F.vnode;
        I(
          w,
          z,
          z.scopeId,
          z.slotScopeIds,
          F.parent
        );
      }
    }
  }, M = (w, C, O, $, F, q, z, W, K = 0) => {
    for (let V = K; V < w.length; V++) {
      const ie = w[V] = W ? Zt(w[V]) : Ot(w[V]);
      g(
        null,
        ie,
        C,
        O,
        $,
        F,
        q,
        z,
        W
      );
    }
  }, S = (w, C, O, $, F, q, z) => {
    const W = C.el = w.el;
    let { patchFlag: K, dynamicChildren: V, dirs: ie } = C;
    K |= w.patchFlag & 16;
    const X = w.props || Ce, re = C.props || Ce;
    let le;
    if (O && dn(O, !1), (le = re.onVnodeBeforeUpdate) && St(le, O, C, w), ie && fn(C, w, O, "beforeUpdate"), O && dn(O, !0), (X.innerHTML && re.innerHTML == null || X.textContent && re.textContent == null) && u(W, ""), V ? L(
      w.dynamicChildren,
      V,
      W,
      O,
      $,
      Go(C, F),
      q
    ) : z || N(
      w,
      C,
      W,
      null,
      O,
      $,
      Go(C, F),
      q,
      !1
    ), K > 0) {
      if (K & 16)
        ne(W, X, re, O, F);
      else if (K & 2 && X.class !== re.class && i(W, "class", null, re.class, F), K & 4 && i(W, "style", X.style, re.style, F), K & 8) {
        const A = C.dynamicProps;
        for (let j = 0; j < A.length; j++) {
          const H = A[j], te = X[H], ce = re[H];
          (ce !== te || H === "value") && i(W, H, te, ce, F, O);
        }
      }
      K & 1 && w.children !== C.children && u(W, C.children);
    } else !z && V == null && ne(W, X, re, O, F);
    ((le = re.onVnodeUpdated) || ie) && nt(() => {
      le && St(le, O, C, w), ie && fn(C, w, O, "updated");
    }, $);
  }, L = (w, C, O, $, F, q, z) => {
    for (let W = 0; W < C.length; W++) {
      const K = w[W], V = C[W], ie = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        K.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (K.type === Re || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !rr(K, V) || // - In the case of a component, it could contain anything.
        K.shapeFlag & 198) ? f(K.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          O
        )
      );
      g(
        K,
        V,
        ie,
        null,
        $,
        F,
        q,
        z,
        !0
      );
    }
  }, ne = (w, C, O, $, F) => {
    if (C !== O) {
      if (C !== Ce)
        for (const q in C)
          !fr(q) && !(q in O) && i(
            w,
            q,
            C[q],
            null,
            F,
            $
          );
      for (const q in O) {
        if (fr(q)) continue;
        const z = O[q], W = C[q];
        z !== W && q !== "value" && i(w, q, W, z, F, $);
      }
      "value" in O && i(w, "value", C.value, O.value, F);
    }
  }, se = (w, C, O, $, F, q, z, W, K) => {
    const V = C.el = w ? w.el : l(""), ie = C.anchor = w ? w.anchor : l("");
    let { patchFlag: X, dynamicChildren: re, slotScopeIds: le } = C;
    le && (W = W ? W.concat(le) : le), w == null ? (r(V, O, $), r(ie, O, $), M(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      C.children || [],
      O,
      ie,
      F,
      q,
      z,
      W,
      K
    )) : X > 0 && X & 64 && re && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    w.dynamicChildren ? (L(
      w.dynamicChildren,
      re,
      O,
      F,
      q,
      z,
      W
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (C.key != null || F && C === F.subTree) && ts(
      w,
      C,
      !0
      /* shallow */
    )) : N(
      w,
      C,
      O,
      ie,
      F,
      q,
      z,
      W,
      K
    );
  }, Q = (w, C, O, $, F, q, z, W, K) => {
    C.slotScopeIds = W, w == null ? C.shapeFlag & 512 ? F.ctx.activate(
      C,
      O,
      $,
      z,
      K
    ) : G(
      C,
      O,
      $,
      F,
      q,
      z,
      K
    ) : U(w, C, K);
  }, G = (w, C, O, $, F, q, z) => {
    const W = w.component = Mf(
      w,
      $,
      F
    );
    if (Sa(w) && (W.ctx.renderer = ct), $f(W, !1, z), W.asyncDep) {
      if (F && F.registerDep(W, B, z), !w.el) {
        const K = W.subTree = ee(Rt);
        _(null, K, C, O), w.placeholder = K.el;
      }
    } else
      B(
        W,
        w,
        C,
        O,
        F,
        q,
        z
      );
  }, U = (w, C, O) => {
    const $ = C.component = w.component;
    if (Tf(w, C, O))
      if ($.asyncDep && !$.asyncResolved) {
        P($, C, O);
        return;
      } else
        $.next = C, $.update();
    else
      C.el = w.el, $.vnode = C;
  }, B = (w, C, O, $, F, q, z) => {
    const W = () => {
      if (w.isMounted) {
        let { next: X, bu: re, u: le, parent: A, vnode: j } = w;
        {
          const qe = Na(w);
          if (qe) {
            X && (X.el = j.el, P(w, X, z)), qe.asyncDep.then(() => {
              w.isUnmounted || W();
            });
            return;
          }
        }
        let H = X, te;
        dn(w, !1), X ? (X.el = j.el, P(w, X, z)) : X = j, re && Ur(re), (te = X.props && X.props.onVnodeBeforeUpdate) && St(te, A, X, j), dn(w, !0);
        const ce = Bs(w), we = w.subTree;
        w.subTree = ce, g(
          we,
          ce,
          // parent may have changed if it's in a teleport
          f(we.el),
          // anchor may have changed if it's in a fragment
          ve(we),
          w,
          F,
          q
        ), X.el = ce.el, H === null && Pf(w, ce.el), le && nt(le, F), (te = X.props && X.props.onVnodeUpdated) && nt(
          () => St(te, A, X, j),
          F
        );
      } else {
        let X;
        const { el: re, props: le } = C, { bm: A, m: j, parent: H, root: te, type: ce } = w, we = Mn(C);
        dn(w, !1), A && Ur(A), !we && (X = le && le.onVnodeBeforeMount) && St(X, H, C), dn(w, !0);
        {
          te.ce && // @ts-expect-error _def is private
          te.ce._def.shadowRoot !== !1 && te.ce._injectChildStyle(ce);
          const qe = w.subTree = Bs(w);
          g(
            null,
            qe,
            O,
            $,
            w,
            F,
            q
          ), C.el = qe.el;
        }
        if (j && nt(j, F), !we && (X = le && le.onVnodeMounted)) {
          const qe = C;
          nt(
            () => St(X, H, qe),
            F
          );
        }
        (C.shapeFlag & 256 || H && Mn(H.vnode) && H.vnode.shapeFlag & 256) && w.a && nt(w.a, F), w.isMounted = !0, C = O = $ = null;
      }
    };
    w.scope.on();
    const K = w.effect = new Ul(W);
    w.scope.off();
    const V = w.update = K.run.bind(K), ie = w.job = K.runIfDirty.bind(K);
    ie.i = w, ie.id = w.uid, K.scheduler = () => zi(ie), dn(w, !0), V();
  }, P = (w, C, O) => {
    C.component = w;
    const $ = w.vnode.props;
    w.vnode = C, w.next = null, df(w, C.props, $, O), mf(w, C.children, O), Ht(), Ts(w), Kt();
  }, N = (w, C, O, $, F, q, z, W, K = !1) => {
    const V = w && w.children, ie = w ? w.shapeFlag : 0, X = C.children, { patchFlag: re, shapeFlag: le } = C;
    if (re > 0) {
      if (re & 128) {
        J(
          V,
          X,
          O,
          $,
          F,
          q,
          z,
          W,
          K
        );
        return;
      } else if (re & 256) {
        pe(
          V,
          X,
          O,
          $,
          F,
          q,
          z,
          W,
          K
        );
        return;
      }
    }
    le & 8 ? (ie & 16 && Le(V, F, q), X !== V && u(O, X)) : ie & 16 ? le & 16 ? J(
      V,
      X,
      O,
      $,
      F,
      q,
      z,
      W,
      K
    ) : Le(V, F, q, !0) : (ie & 8 && u(O, ""), le & 16 && M(
      X,
      O,
      $,
      F,
      q,
      z,
      W,
      K
    ));
  }, pe = (w, C, O, $, F, q, z, W, K) => {
    w = w || Fn, C = C || Fn;
    const V = w.length, ie = C.length, X = Math.min(V, ie);
    let re;
    for (re = 0; re < X; re++) {
      const le = C[re] = K ? Zt(C[re]) : Ot(C[re]);
      g(
        w[re],
        le,
        O,
        null,
        F,
        q,
        z,
        W,
        K
      );
    }
    V > ie ? Le(
      w,
      F,
      q,
      !0,
      !1,
      X
    ) : M(
      C,
      O,
      $,
      F,
      q,
      z,
      W,
      K,
      X
    );
  }, J = (w, C, O, $, F, q, z, W, K) => {
    let V = 0;
    const ie = C.length;
    let X = w.length - 1, re = ie - 1;
    for (; V <= X && V <= re; ) {
      const le = w[V], A = C[V] = K ? Zt(C[V]) : Ot(C[V]);
      if (rr(le, A))
        g(
          le,
          A,
          O,
          null,
          F,
          q,
          z,
          W,
          K
        );
      else
        break;
      V++;
    }
    for (; V <= X && V <= re; ) {
      const le = w[X], A = C[re] = K ? Zt(C[re]) : Ot(C[re]);
      if (rr(le, A))
        g(
          le,
          A,
          O,
          null,
          F,
          q,
          z,
          W,
          K
        );
      else
        break;
      X--, re--;
    }
    if (V > X) {
      if (V <= re) {
        const le = re + 1, A = le < ie ? C[le].el : $;
        for (; V <= re; )
          g(
            null,
            C[V] = K ? Zt(C[V]) : Ot(C[V]),
            O,
            A,
            F,
            q,
            z,
            W,
            K
          ), V++;
      }
    } else if (V > re)
      for (; V <= X; )
        me(w[V], F, q, !0), V++;
    else {
      const le = V, A = V, j = /* @__PURE__ */ new Map();
      for (V = A; V <= re; V++) {
        const Be = C[V] = K ? Zt(C[V]) : Ot(C[V]);
        Be.key != null && j.set(Be.key, V);
      }
      let H, te = 0;
      const ce = re - A + 1;
      let we = !1, qe = 0;
      const He = new Array(ce);
      for (V = 0; V < ce; V++) He[V] = 0;
      for (V = le; V <= X; V++) {
        const Be = w[V];
        if (te >= ce) {
          me(Be, F, q, !0);
          continue;
        }
        let at;
        if (Be.key != null)
          at = j.get(Be.key);
        else
          for (H = A; H <= re; H++)
            if (He[H - A] === 0 && rr(Be, C[H])) {
              at = H;
              break;
            }
        at === void 0 ? me(Be, F, q, !0) : (He[at - A] = V + 1, at >= qe ? qe = at : we = !0, g(
          Be,
          C[at],
          O,
          null,
          F,
          q,
          z,
          W,
          K
        ), te++);
      }
      const pt = we ? wf(He) : Fn;
      for (H = pt.length - 1, V = ce - 1; V >= 0; V--) {
        const Be = A + V, at = C[Be], er = C[Be + 1], Yt = Be + 1 < ie ? (
          // #13559, fallback to el placeholder for unresolved async component
          er.el || er.placeholder
        ) : $;
        He[V] === 0 ? g(
          null,
          at,
          O,
          Yt,
          F,
          q,
          z,
          W,
          K
        ) : we && (H < 0 || V !== pt[H] ? ge(at, O, Yt, 2) : H--);
      }
    }
  }, ge = (w, C, O, $, F = null) => {
    const { el: q, type: z, transition: W, children: K, shapeFlag: V } = w;
    if (V & 6) {
      ge(w.component.subTree, C, O, $);
      return;
    }
    if (V & 128) {
      w.suspense.move(C, O, $);
      return;
    }
    if (V & 64) {
      z.move(w, C, O, ct);
      return;
    }
    if (z === Re) {
      r(q, C, O);
      for (let X = 0; X < K.length; X++)
        ge(K[X], C, O, $);
      r(w.anchor, C, O);
      return;
    }
    if (z === Yo) {
      y(w, C, O);
      return;
    }
    if ($ !== 2 && V & 1 && W)
      if ($ === 0)
        W.beforeEnter(q), r(q, C, O), nt(() => W.enter(q), F);
      else {
        const { leave: X, delayLeave: re, afterLeave: le } = W, A = () => {
          w.ctx.isUnmounted ? o(q) : r(q, C, O);
        }, j = () => {
          q._isLeaving && q[Wc](
            !0
            /* cancelled */
          ), X(q, () => {
            A(), le && le();
          });
        };
        re ? re(q, A, j) : j();
      }
    else
      r(q, C, O);
  }, me = (w, C, O, $ = !1, F = !1) => {
    const {
      type: q,
      props: z,
      ref: W,
      children: K,
      dynamicChildren: V,
      shapeFlag: ie,
      patchFlag: X,
      dirs: re,
      cacheIndex: le
    } = w;
    if (X === -2 && (F = !1), W != null && (Ht(), mr(W, null, O, w, !0), Kt()), le != null && (C.renderCache[le] = void 0), ie & 256) {
      C.ctx.deactivate(w);
      return;
    }
    const A = ie & 1 && re, j = !Mn(w);
    let H;
    if (j && (H = z && z.onVnodeBeforeUnmount) && St(H, C, w), ie & 6)
      Ee(w.component, O, $);
    else {
      if (ie & 128) {
        w.suspense.unmount(O, $);
        return;
      }
      A && fn(w, null, C, "beforeUnmount"), ie & 64 ? w.type.remove(
        w,
        C,
        O,
        ct,
        $
      ) : V && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !V.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (q !== Re || X > 0 && X & 64) ? Le(
        V,
        C,
        O,
        !1,
        !0
      ) : (q === Re && X & 384 || !F && ie & 16) && Le(K, C, O), $ && Ke(w);
    }
    (j && (H = z && z.onVnodeUnmounted) || A) && nt(() => {
      H && St(H, C, w), A && fn(w, null, C, "unmounted");
    }, O);
  }, Ke = (w) => {
    const { type: C, el: O, anchor: $, transition: F } = w;
    if (C === Re) {
      Ne(O, $);
      return;
    }
    if (C === Yo) {
      v(w);
      return;
    }
    const q = () => {
      o(O), F && !F.persisted && F.afterLeave && F.afterLeave();
    };
    if (w.shapeFlag & 1 && F && !F.persisted) {
      const { leave: z, delayLeave: W } = F, K = () => z(O, q);
      W ? W(w.el, q, K) : K();
    } else
      q();
  }, Ne = (w, C) => {
    let O;
    for (; w !== C; )
      O = h(w), o(w), w = O;
    o(C);
  }, Ee = (w, C, O) => {
    const { bum: $, scope: F, job: q, subTree: z, um: W, m: K, a: V } = w;
    Ls(K), Ls(V), $ && Ur($), F.stop(), q && (q.flags |= 8, me(z, w, C, O)), W && nt(W, C), nt(() => {
      w.isUnmounted = !0;
    }, C);
  }, Le = (w, C, O, $ = !1, F = !1, q = 0) => {
    for (let z = q; z < w.length; z++)
      me(w[z], C, O, $, F);
  }, ve = (w) => {
    if (w.shapeFlag & 6)
      return ve(w.component.subTree);
    if (w.shapeFlag & 128)
      return w.suspense.next();
    const C = h(w.anchor || w.el), O = C && C[ba];
    return O ? h(O) : C;
  };
  let ye = !1;
  const _e = (w, C, O) => {
    w == null ? C._vnode && me(C._vnode, null, null, !0) : g(
      C._vnode || null,
      w,
      C,
      null,
      null,
      null,
      O
    ), C._vnode = w, ye || (ye = !0, Ts(), ma(), ye = !1);
  }, ct = {
    p: g,
    um: me,
    m: ge,
    r: Ke,
    mt: G,
    mc: M,
    pc: N,
    pbc: L,
    n: ve,
    o: e
  };
  return {
    render: _e,
    hydrate: void 0,
    createApp: cf(_e)
  };
}
function Go({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function dn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function bf(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ts(e, t, n = !1) {
  const r = e.children, o = t.children;
  if (oe(r) && oe(o))
    for (let i = 0; i < r.length; i++) {
      const s = r[i];
      let l = o[i];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = o[i] = Zt(o[i]), l.el = s.el), !n && l.patchFlag !== -2 && ts(s, l)), l.type === ko && // avoid cached text nodes retaining detached dom nodes
      l.patchFlag !== -1 && (l.el = s.el), l.type === Rt && !l.el && (l.el = s.el);
    }
}
function wf(e) {
  const t = e.slice(), n = [0];
  let r, o, i, s, l;
  const a = e.length;
  for (r = 0; r < a; r++) {
    const c = e[r];
    if (c !== 0) {
      if (o = n[n.length - 1], e[o] < c) {
        t[r] = o, n.push(r);
        continue;
      }
      for (i = 0, s = n.length - 1; i < s; )
        l = i + s >> 1, e[n[l]] < c ? i = l + 1 : s = l;
      c < e[n[i]] && (i > 0 && (t[r] = n[i - 1]), n[i] = r);
    }
  }
  for (i = n.length, s = n[i - 1]; i-- > 0; )
    n[i] = s, s = t[s];
  return n;
}
function Na(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Na(t);
}
function Ls(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const xf = Symbol.for("v-scx"), _f = () => Nt(xf);
function _t(e, t) {
  return Fr(e, null, t);
}
function ja(e, t) {
  return Fr(
    e,
    null,
    { flush: "post" }
  );
}
function Ha(e, t) {
  return Fr(
    e,
    null,
    { flush: "sync" }
  );
}
function ae(e, t, n) {
  return Fr(e, t, n);
}
function Fr(e, t, n = Ce) {
  const { immediate: r, deep: o, flush: i, once: s } = n, l = Ye({}, n), a = t && r || !t && i !== "post";
  let c;
  if (Or) {
    if (i === "sync") {
      const d = _f();
      c = d.__watcherHandles || (d.__watcherHandles = []);
    } else if (!a) {
      const d = () => {
      };
      return d.stop = At, d.resume = At, d.pause = At, d;
    }
  }
  const u = Qe;
  l.call = (d, p, g) => Pt(d, u, p, g);
  let f = !1;
  i === "post" ? l.scheduler = (d) => {
    nt(d, u && u.suspense);
  } : i !== "sync" && (f = !0, l.scheduler = (d, p) => {
    p ? d() : zi(d);
  }), l.augmentJob = (d) => {
    t && (d.flags |= 4), f && (d.flags |= 2, u && (d.id = u.uid, d.i = u));
  };
  const h = Bc(e, t, l);
  return Or && (c ? c.push(h) : a && h()), h;
}
function Cf(e, t, n) {
  const r = this.proxy, o = $e(e) ? e.includes(".") ? Ka(r, e) : () => r[e] : e.bind(r, r);
  let i;
  ue(t) ? i = t : (i = t.handler, n = t);
  const s = kr(this), l = Fr(o, i.bind(r), n);
  return s(), l;
}
function Ka(e, t) {
  const n = t.split(".");
  return () => {
    let r = e;
    for (let o = 0; o < n.length && r; o++)
      r = r[n[o]];
    return r;
  };
}
function ns(e, t, n = Ce) {
  const r = Ue(), o = lt(t), i = zt(t), s = Wa(e, o), l = fa((a, c) => {
    let u, f = Ce, h;
    return Ha(() => {
      const d = e[o];
      ot(u, d) && (u = d, c());
    }), {
      get() {
        return a(), n.get ? n.get(u) : u;
      },
      set(d) {
        const p = n.set ? n.set(d) : d;
        if (!ot(p, u) && !(f !== Ce && ot(d, f)))
          return;
        const g = r.vnode.props;
        g && // check if parent has passed v-model
        (t in g || o in g || i in g) && (`onUpdate:${t}` in g || `onUpdate:${o}` in g || `onUpdate:${i}` in g) || (u = d, c()), r.emit(`update:${t}`, p), ot(d, p) && ot(d, f) && !ot(p, h) && c(), f = d, h = p;
      }
    };
  });
  return l[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? s || Ce : l, done: !1 } : { done: !0 };
      }
    };
  }, l;
}
const Wa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${lt(t)}Modifiers`] || e[`${zt(t)}Modifiers`];
function Sf(e, t, ...n) {
  if (e.isUnmounted) return;
  const r = e.vnode.props || Ce;
  let o = n;
  const i = t.startsWith("update:"), s = i && Wa(r, t.slice(7));
  s && (s.trim && (o = n.map((u) => $e(u) ? u.trim() : u)), s.number && (o = n.map(eo)));
  let l, a = r[l = dr(t)] || // also try camelCase event handler (#2249)
  r[l = dr(lt(t))];
  !a && i && (a = r[l = dr(zt(t))]), a && Pt(
    a,
    e,
    6,
    o
  );
  const c = r[l + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, Pt(
      c,
      e,
      6,
      o
    );
  }
}
const Ef = /* @__PURE__ */ new WeakMap();
function Ua(e, t, n = !1) {
  const r = n ? Ef : t.emitsCache, o = r.get(e);
  if (o !== void 0)
    return o;
  const i = e.emits;
  let s = {}, l = !1;
  if (!ue(e)) {
    const a = (c) => {
      const u = Ua(c, t, !0);
      u && (l = !0, Ye(s, u));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !i && !l ? (Oe(e) && r.set(e, null), null) : (oe(i) ? i.forEach((a) => s[a] = null) : Ye(s, i), Oe(e) && r.set(e, s), s);
}
function Fo(e, t) {
  return !e || !xo(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Se(e, t[0].toLowerCase() + t.slice(1)) || Se(e, zt(t)) || Se(e, t));
}
function Bs(e) {
  const {
    type: t,
    vnode: n,
    proxy: r,
    withProxy: o,
    propsOptions: [i],
    slots: s,
    attrs: l,
    emit: a,
    render: c,
    renderCache: u,
    props: f,
    data: h,
    setupState: d,
    ctx: p,
    inheritAttrs: g
  } = e, x = io(e);
  let _, b;
  try {
    if (n.shapeFlag & 4) {
      const v = o || r, E = v;
      _ = Ot(
        c.call(
          E,
          v,
          u,
          f,
          d,
          h,
          p
        )
      ), b = l;
    } else {
      const v = t;
      _ = Ot(
        v.length > 1 ? v(
          f,
          { attrs: l, slots: s, emit: a }
        ) : v(
          f,
          null
        )
      ), b = t.props ? l : Of(l);
    }
  } catch (v) {
    yr.length = 0, Po(v, e, 1), _ = ee(Rt);
  }
  let y = _;
  if (b && g !== !1) {
    const v = Object.keys(b), { shapeFlag: E } = y;
    v.length && E & 7 && (i && v.some(Bi) && (b = Af(
      b,
      i
    )), y = yn(y, b, !1, !0));
  }
  return n.dirs && (y = yn(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && Yi(y, n.transition), _ = y, io(x), _;
}
const Of = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || xo(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Af = (e, t) => {
  const n = {};
  for (const r in e)
    (!Bi(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
  return n;
};
function Tf(e, t, n) {
  const { props: r, children: o, component: i } = e, { props: s, children: l, patchFlag: a } = t, c = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return r ? Vs(r, s, c) : !!s;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        const h = u[f];
        if (s[h] !== r[h] && !Fo(c, h))
          return !0;
      }
    }
  } else
    return (o || l) && (!l || !l.$stable) ? !0 : r === s ? !1 : r ? s ? Vs(r, s, c) : !0 : !!s;
  return !1;
}
function Vs(e, t, n) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length)
    return !0;
  for (let o = 0; o < r.length; o++) {
    const i = r[o];
    if (t[i] !== e[i] && !Fo(n, i))
      return !0;
  }
  return !1;
}
function Pf({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const r = t.subTree;
    if (r.suspense && r.suspense.activeBranch === e && (r.el = e.el), r === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const za = (e) => e.__isSuspense;
function If(e, t) {
  t && t.pendingBranch ? oe(e) ? t.effects.push(...e) : t.effects.push(e) : jc(e);
}
const Re = Symbol.for("v-fgt"), ko = Symbol.for("v-txt"), Rt = Symbol.for("v-cmt"), Yo = Symbol.for("v-stc"), yr = [];
let st = null;
function k(e = !1) {
  yr.push(st = e ? null : []);
}
function Rf() {
  yr.pop(), st = yr[yr.length - 1] || null;
}
let Bn = 1;
function uo(e, t = !1) {
  Bn += e, e < 0 && st && t && (st.hasOnce = !0);
}
function Ga(e) {
  return e.dynamicChildren = Bn > 0 ? st || Fn : null, Rf(), Bn > 0 && st && st.push(e), e;
}
function he(e, t, n, r, o, i) {
  return Ga(
    rt(
      e,
      t,
      n,
      r,
      o,
      i,
      !0
    )
  );
}
function Z(e, t, n, r, o) {
  return Ga(
    ee(
      e,
      t,
      n,
      r,
      o,
      !0
    )
  );
}
function Er(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function rr(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ya = ({ key: e }) => e ?? null, Gr = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? $e(e) || je(e) || ue(e) ? { i: Ge, r: e, k: t, f: !!n } : e : null);
function rt(e, t = null, n = null, r = 0, o = null, i = e === Re ? 0 : 1, s = !1, l = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ya(t),
    ref: t && Gr(t),
    scopeId: ya,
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
    patchFlag: r,
    dynamicProps: o,
    dynamicChildren: null,
    appContext: null,
    ctx: Ge
  };
  return l ? (rs(a, n), i & 128 && e.normalize(a)) : n && (a.shapeFlag |= $e(n) ? 8 : 16), Bn > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  st && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && st.push(a), a;
}
const ee = Ff;
function Ff(e, t = null, n = null, r = 0, o = null, i = !1) {
  if ((!e || e === Aa) && (e = Rt), Er(e)) {
    const l = yn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && rs(l, n), Bn > 0 && !i && st && (l.shapeFlag & 6 ? st[st.indexOf(e)] = l : st.push(l)), l.patchFlag = -2, l;
  }
  if (Vf(e) && (e = e.__vccOpts), t) {
    t = Gn(t);
    let { class: l, style: a } = t;
    l && !$e(l) && (t.class = jt(l)), Oe(a) && (Ui(a) && !oe(a) && (a = Ye({}, a)), t.style = En(a));
  }
  const s = $e(e) ? 1 : za(e) ? 128 : Hc(e) ? 64 : Oe(e) ? 4 : ue(e) ? 2 : 0;
  return rt(
    e,
    t,
    n,
    r,
    o,
    s,
    i,
    !0
  );
}
function Gn(e) {
  return e ? Ui(e) || Ma(e) ? Ye({}, e) : e : null;
}
function yn(e, t, n = !1, r = !1) {
  const { props: o, ref: i, patchFlag: s, children: l, transition: a } = e, c = t ? xe(o || {}, t) : o, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Ya(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? oe(i) ? i.concat(Gr(t)) : [i, Gr(t)] : Gr(t)
    ) : i,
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
    patchFlag: t && e.type !== Re ? s === -1 ? 16 : s | 16 : s,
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
    ssContent: e.ssContent && yn(e.ssContent),
    ssFallback: e.ssFallback && yn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && r && Yi(
    u,
    a.clone(u)
  ), u;
}
function dt(e = " ", t = 0) {
  return ee(ko, null, e, t);
}
function Fe(e = "", t = !1) {
  return t ? (k(), Z(Rt, null, e)) : ee(Rt, null, e);
}
function Ot(e) {
  return e == null || typeof e == "boolean" ? ee(Rt) : oe(e) ? ee(
    Re,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Er(e) ? Zt(e) : ee(ko, null, String(e));
}
function Zt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : yn(e);
}
function rs(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (oe(t))
    n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), rs(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !Ma(t) ? t._ctx = Ge : o === 3 && Ge && (Ge.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ue(t) ? (t = { default: t, _ctx: Ge }, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [dt(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function xe(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const o in r)
      if (o === "class")
        t.class !== r.class && (t.class = jt([t.class, r.class]));
      else if (o === "style")
        t.style = En([t.style, r.style]);
      else if (xo(o)) {
        const i = t[o], s = r[o];
        s && i !== s && !(oe(i) && i.includes(s)) && (t[o] = i ? [].concat(i, s) : s);
      } else o !== "" && (t[o] = r[o]);
  }
  return t;
}
function St(e, t, n, r = null) {
  Pt(e, t, 7, [
    n,
    r
  ]);
}
const kf = Fa();
let qf = 0;
function Mf(e, t, n) {
  const r = e.type, o = (t ? t.appContext : e.appContext) || kf, i = {
    uid: qf++,
    vnode: e,
    type: r,
    parent: t,
    appContext: o,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Kl(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(o.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Da(r, o),
    emitsOptions: Ua(r, o),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ce,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: Ce,
    data: Ce,
    props: Ce,
    attrs: Ce,
    slots: Ce,
    refs: Ce,
    setupState: Ce,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Sf.bind(null, i), e.ce && e.ce(i), i;
}
let Qe = null;
const Ue = () => Qe || Ge;
let co, xi;
{
  const e = So(), t = (n, r) => {
    let o;
    return (o = e[n]) || (o = e[n] = []), o.push(r), (i) => {
      o.length > 1 ? o.forEach((s) => s(i)) : o[0](i);
    };
  };
  co = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Qe = n
  ), xi = t(
    "__VUE_SSR_SETTERS__",
    (n) => Or = n
  );
}
const kr = (e) => {
  const t = Qe;
  return co(e), e.scope.on(), () => {
    e.scope.off(), co(t);
  };
}, Ns = () => {
  Qe && Qe.scope.off(), co(null);
};
function Xa(e) {
  return e.vnode.shapeFlag & 4;
}
let Or = !1;
function $f(e, t = !1, n = !1) {
  t && xi(t);
  const { props: r, children: o } = e.vnode, i = Xa(e);
  ff(e, r, i, t), vf(e, o, n || t);
  const s = i ? Df(e, t) : void 0;
  return t && xi(!1), s;
}
function Df(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ef);
  const { setup: r } = n;
  if (r) {
    Ht();
    const o = e.setupContext = r.length > 1 ? Za(e) : null, i = kr(e), s = Ir(
      r,
      e,
      0,
      [
        e.props,
        o
      ]
    ), l = Dl(s);
    if (Kt(), i(), (l || e.sp) && !Mn(e) && Ca(e), l) {
      if (s.then(Ns, Ns), t)
        return s.then((a) => {
          js(e, a);
        }).catch((a) => {
          Po(a, e, 0);
        });
      e.asyncDep = s;
    } else
      js(e, s);
  } else
    Ja(e);
}
function js(e, t, n) {
  ue(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Oe(t) && (e.setupState = ca(t)), Ja(e);
}
function Ja(e, t, n) {
  const r = e.type;
  e.render || (e.render = r.render || At);
  {
    const o = kr(e);
    Ht();
    try {
      rf(e);
    } finally {
      Kt(), o();
    }
  }
}
const Lf = {
  get(e, t) {
    return Ze(e, "get", ""), e[t];
  }
};
function Za(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Lf),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function qo(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ca(vi(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in gr)
        return gr[n](e);
    },
    has(t, n) {
      return n in t || n in gr;
    }
  })) : e.proxy;
}
function Bf(e, t = !0) {
  return ue(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Vf(e) {
  return ue(e) && "__vccOpts" in e;
}
const R = (e, t) => Dc(e, t, Or);
function bn(e, t, n) {
  try {
    uo(-1);
    const r = arguments.length;
    return r === 2 ? Oe(t) && !oe(t) ? Er(t) ? ee(e, null, [t]) : ee(e, t) : ee(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Er(n) && (n = [n]), ee(e, t, n));
  } finally {
    uo(1);
  }
}
function os(e, t, n, r) {
  const o = n[r];
  if (o && Nf(o, e))
    return o;
  const i = t();
  return i.memo = e.slice(), i.cacheIndex = r, n[r] = i;
}
function Nf(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let r = 0; r < n.length; r++)
    if (ot(n[r], t[r]))
      return !1;
  return Bn > 0 && st && st.push(e), !0;
}
const jf = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let _i;
const Hs = typeof window < "u" && window.trustedTypes;
if (Hs)
  try {
    _i = /* @__PURE__ */ Hs.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Qa = _i ? (e) => _i.createHTML(e) : (e) => e, Hf = "http://www.w3.org/2000/svg", Kf = "http://www.w3.org/1998/Math/MathML", Dt = typeof document < "u" ? document : null, Ks = Dt && /* @__PURE__ */ Dt.createElement("template"), Wf = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, r) => {
    const o = t === "svg" ? Dt.createElementNS(Hf, e) : t === "mathml" ? Dt.createElementNS(Kf, e) : n ? Dt.createElement(e, { is: n }) : Dt.createElement(e);
    return e === "select" && r && r.multiple != null && o.setAttribute("multiple", r.multiple), o;
  },
  createText: (e) => Dt.createTextNode(e),
  createComment: (e) => Dt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Dt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, r, o, i) {
    const s = n ? n.previousSibling : t.lastChild;
    if (o && (o === i || o.nextSibling))
      for (; t.insertBefore(o.cloneNode(!0), n), !(o === i || !(o = o.nextSibling)); )
        ;
    else {
      Ks.innerHTML = Qa(
        r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e
      );
      const l = Ks.content;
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
}, Uf = Symbol("_vtc");
function zf(e, t, n) {
  const r = e[Uf];
  r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const fo = Symbol("_vod"), eu = Symbol("_vsh"), tu = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[fo] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : or(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: r }) {
    !t != !n && (r ? t ? (r.beforeEnter(e), or(e, !0), r.enter(e)) : r.leave(e, () => {
      or(e, !1);
    }) : or(e, t));
  },
  beforeUnmount(e, { value: t }) {
    or(e, t);
  }
};
function or(e, t) {
  e.style.display = t ? e[fo] : "none", e[eu] = !t;
}
const Gf = Symbol(""), Yf = /(?:^|;)\s*display\s*:/;
function Xf(e, t, n) {
  const r = e.style, o = $e(n);
  let i = !1;
  if (n && !o) {
    if (t)
      if ($e(t))
        for (const s of t.split(";")) {
          const l = s.slice(0, s.indexOf(":")).trim();
          n[l] == null && Yr(r, l, "");
        }
      else
        for (const s in t)
          n[s] == null && Yr(r, s, "");
    for (const s in n)
      s === "display" && (i = !0), Yr(r, s, n[s]);
  } else if (o) {
    if (t !== n) {
      const s = r[Gf];
      s && (n += ";" + s), r.cssText = n, i = Yf.test(n);
    }
  } else t && e.removeAttribute("style");
  fo in e && (e[fo] = i ? r.display : "", e[eu] && (r.display = "none"));
}
const Ws = /\s*!important$/;
function Yr(e, t, n) {
  if (oe(n))
    n.forEach((r) => Yr(e, t, r));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const r = Jf(e, t);
    Ws.test(n) ? e.setProperty(
      zt(r),
      n.replace(Ws, ""),
      "important"
    ) : e[r] = n;
  }
}
const Us = ["Webkit", "Moz", "ms"], Xo = {};
function Jf(e, t) {
  const n = Xo[t];
  if (n)
    return n;
  let r = lt(t);
  if (r !== "filter" && r in e)
    return Xo[t] = r;
  r = Co(r);
  for (let o = 0; o < Us.length; o++) {
    const i = Us[o] + r;
    if (i in e)
      return Xo[t] = i;
  }
  return t;
}
const zs = "http://www.w3.org/1999/xlink";
function Gs(e, t, n, r, o, i = uc(t)) {
  r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(zs, t.slice(6, t.length)) : e.setAttributeNS(zs, t, n) : n == null || i && !Nl(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : xt(n) ? String(n) : n
  );
}
function Ys(e, t, n, r, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Qa(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const l = i === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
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
    l === "boolean" ? n = Nl(n) : n == null && l === "string" ? (n = "", s = !0) : l === "number" && (n = 0, s = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  s && e.removeAttribute(o || t);
}
function Vt(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function Zf(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
const Xs = Symbol("_vei");
function Qf(e, t, n, r, o = null) {
  const i = e[Xs] || (e[Xs] = {}), s = i[t];
  if (r && s)
    s.value = r;
  else {
    const [l, a] = ed(t);
    if (r) {
      const c = i[t] = rd(
        r,
        o
      );
      Vt(e, l, c, a);
    } else s && (Zf(e, l, s, a), i[t] = void 0);
  }
}
const Js = /(?:Once|Passive|Capture)$/;
function ed(e) {
  let t;
  if (Js.test(e)) {
    t = {};
    let r;
    for (; r = e.match(Js); )
      e = e.slice(0, e.length - r[0].length), t[r[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : zt(e.slice(2)), t];
}
let Jo = 0;
const td = /* @__PURE__ */ Promise.resolve(), nd = () => Jo || (td.then(() => Jo = 0), Jo = Date.now());
function rd(e, t) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    Pt(
      od(r, n.value),
      t,
      5,
      [r]
    );
  };
  return n.value = e, n.attached = nd(), n;
}
function od(e, t) {
  if (oe(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (r) => (o) => !o._stopped && r && r(o)
    );
  } else
    return t;
}
const Zs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, id = (e, t, n, r, o, i) => {
  const s = o === "svg";
  t === "class" ? zf(e, r, s) : t === "style" ? Xf(e, n, r) : xo(t) ? Bi(t) || Qf(e, t, n, r, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : sd(e, t, r, s)) ? (Ys(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Gs(e, t, r, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !$e(r)) ? Ys(e, lt(t), r, i, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Gs(e, t, r, s));
};
function sd(e, t, n, r) {
  if (r)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Zs(t) && ue(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return Zs(t) && $e(n) ? !1 : t in e;
}
const sn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return oe(t) ? (n) => Ur(t, n) : t;
};
function ld(e) {
  e.target.composing = !0;
}
function Qs(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const mt = Symbol("_assign"), Ci = {
  created(e, { modifiers: { lazy: t, trim: n, number: r } }, o) {
    e[mt] = sn(o);
    const i = r || o.props && o.props.type === "number";
    Vt(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let l = e.value;
      n && (l = l.trim()), i && (l = eo(l)), e[mt](l);
    }), n && Vt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Vt(e, "compositionstart", ld), Vt(e, "compositionend", Qs), Vt(e, "change", Qs));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: o, number: i } }, s) {
    if (e[mt] = sn(s), e.composing) return;
    const l = (i || e.type === "number") && !/^0\d/.test(e.value) ? eo(e.value) : e.value, a = t ?? "";
    l !== a && (document.activeElement === e && e.type !== "range" && (r && t === n || o && e.value.trim() === a) || (e.value = a));
  }
}, ad = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[mt] = sn(n), Vt(e, "change", () => {
      const r = e._modelValue, o = Vn(e), i = e.checked, s = e[mt];
      if (oe(r)) {
        const l = ji(r, o), a = l !== -1;
        if (i && !a)
          s(r.concat(o));
        else if (!i && a) {
          const c = [...r];
          c.splice(l, 1), s(c);
        }
      } else if (Kn(r)) {
        const l = new Set(r);
        i ? l.add(o) : l.delete(o), s(l);
      } else
        s(ru(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: el,
  beforeUpdate(e, t, n) {
    e[mt] = sn(n), el(e, t, n);
  }
};
function el(e, { value: t, oldValue: n }, r) {
  e._modelValue = t;
  let o;
  if (oe(t))
    o = ji(t, r.props.value) > -1;
  else if (Kn(t))
    o = t.has(r.props.value);
  else {
    if (t === n) return;
    o = mn(t, ru(e, !0));
  }
  e.checked !== o && (e.checked = o);
}
const ud = {
  created(e, { value: t }, n) {
    e.checked = mn(t, n.props.value), e[mt] = sn(n), Vt(e, "change", () => {
      e[mt](Vn(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, r) {
    e[mt] = sn(r), t !== n && (e.checked = mn(t, r.props.value));
  }
}, nu = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, r) {
    const o = Kn(t);
    Vt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => n ? eo(Vn(s)) : Vn(s)
      );
      e[mt](
        e.multiple ? o ? new Set(i) : i : i[0]
      ), e._assigning = !0, Me(() => {
        e._assigning = !1;
      });
    }), e[mt] = sn(r);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    tl(e, t);
  },
  beforeUpdate(e, t, n) {
    e[mt] = sn(n);
  },
  updated(e, { value: t }) {
    e._assigning || tl(e, t);
  }
};
function tl(e, t) {
  const n = e.multiple, r = oe(t);
  if (!(n && !r && !Kn(t))) {
    for (let o = 0, i = e.options.length; o < i; o++) {
      const s = e.options[o], l = Vn(s);
      if (n)
        if (r) {
          const a = typeof l;
          a === "string" || a === "number" ? s.selected = t.some((c) => String(c) === String(l)) : s.selected = ji(t, l) > -1;
        } else
          s.selected = t.has(l);
      else if (mn(Vn(s), t)) {
        e.selectedIndex !== o && (e.selectedIndex = o);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Vn(e) {
  return "_value" in e ? e._value : e.value;
}
function ru(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const cd = {
  created(e, t, n) {
    Vr(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Vr(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, r) {
    Vr(e, t, n, r, "beforeUpdate");
  },
  updated(e, t, n, r) {
    Vr(e, t, n, r, "updated");
  }
};
function fd(e, t) {
  switch (e) {
    case "SELECT":
      return nu;
    case "TEXTAREA":
      return Ci;
    default:
      switch (t) {
        case "checkbox":
          return ad;
        case "radio":
          return ud;
        default:
          return Ci;
      }
  }
}
function Vr(e, t, n, r, o) {
  const s = fd(
    e.tagName,
    n.props && n.props.type
  )[o];
  s && s(e, t, n, r);
}
const dd = ["ctrl", "shift", "alt", "meta"], pd = {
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
  exact: (e, t) => dd.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ft = (e, t) => {
  const n = e._withMods || (e._withMods = {}), r = t.join(".");
  return n[r] || (n[r] = ((o, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const l = pd[t[s]];
      if (l && l(o, t)) return;
    }
    return e(o, ...i);
  }));
}, hd = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Wt = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), r = t.join(".");
  return n[r] || (n[r] = ((o) => {
    if (!("key" in o))
      return;
    const i = zt(o.key);
    if (t.some(
      (s) => s === i || hd[s] === i
    ))
      return e(o);
  }));
}, vd = /* @__PURE__ */ Ye({ patchProp: id }, Wf);
let nl;
function md() {
  return nl || (nl = gf(vd));
}
const gd = ((...e) => {
  const t = md().createApp(...e), { mount: n } = t;
  return t.mount = (r) => {
    const o = bd(r);
    if (!o) return;
    const i = t._component;
    !ue(i) && !i.render && !i.template && (i.template = o.innerHTML), o.nodeType === 1 && (o.textContent = "");
    const s = n(o, !1, yd(o));
    return o instanceof Element && (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")), s;
  }, t;
});
function yd(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function bd(e) {
  return $e(e) ? document.querySelector(e) : e;
}
function Si(e) {
  return typeof e == "string" ? `'${e}'` : new xd().serialize(e);
}
const wd = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", Nr = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[wd.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Zo(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let r = 0;
  for (let o = 0; o < n; o++) {
    const i = e.charCodeAt(o), s = t.charCodeAt(o);
    if (i === s) continue;
    const l = i < 128 && Nr[i] ? Nr[i] : i + 128, a = s < 128 && Nr[s] ? Nr[s] : s + 128;
    if (l !== a) return l < a ? -1 : 1;
    r === 0 && (r = i > s ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : r;
}
const xd = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Cs(this, t, /* @__PURE__ */ new Map());
    }
    compare(r, o) {
      const i = typeof r, s = typeof o;
      return i === "string" && s === "string" ? Zo(r, o) : i === "number" && s === "number" ? r - o : Zo(this.serialize(r, !0), this.serialize(o, !0));
    }
    serialize(r, o) {
      if (r === null) return "null";
      switch (typeof r) {
        case "string":
          return o ? r : `'${r}'`;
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
      const o = Object.prototype.toString.call(r);
      if (o !== "[object Object]") return this.serializeBuiltInType(o.length < 10 ? `unknown:${o}` : o.slice(8, -1), r);
      const i = r.constructor, s = i === Object || i === void 0 ? "" : i.name;
      if (s !== "" && globalThis[s] === i) return this.serializeBuiltInType(s, r);
      if ("toJSON" in r && typeof r.toJSON == "function") {
        const c = r.toJSON();
        return s + (c !== null && typeof c == "object" ? this.$object(c) : `(${this.serialize(c)})`);
      }
      const l = Object.keys(r).sort(Zo);
      let a = `${s}{`;
      for (let c = 0; c < l.length; c++) {
        const u = l[c];
        a += `${u}:${this.serialize(r[u])}`, c < l.length - 1 && (a += ",");
      }
      return a + "}";
    }
    serializeBuiltInType(r, o) {
      const i = this["$" + r];
      if (i) return i.call(this, o);
      if (typeof o.entries == "function") return this.serializeObjectEntries(r, o.entries());
      throw new Error(`Cannot serialize ${r}`);
    }
    serializeObjectEntries(r, o) {
      const i = Array.from(o).sort((l, a) => this.compare(l[0], a[0]));
      let s = `${r}{`;
      for (let l = 0; l < i.length; l++) {
        const [a, c] = i[l];
        s += `${this.serialize(a, !0)}:${this.serialize(c)}`, l < i.length - 1 && (s += ",");
      }
      return s + "}";
    }
    $object(r) {
      let o = tr(this, t).get(r);
      return o === void 0 && (tr(this, t).set(r, `#${tr(this, t).size}`), o = this.serializeObject(r), tr(this, t).set(r, o)), o;
    }
    $function(r) {
      const o = Function.prototype.toString.call(r);
      return o.slice(-15) === "[native code] }" ? `${r.name || ""}()[native]` : `${r.name}(${r.length})${o.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(r) {
      let o = "[";
      for (let i = 0; i < r.length; i++)
        o += this.serialize(r[i]), i < r.length - 1 && (o += ",");
      return o + "]";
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
      return `Set${this.$Array(Array.from(r).sort((o, i) => this.compare(o, i)))}`;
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
function tn(e, t) {
  return e === t || Si(e) === Si(t);
}
function _d(e, t, n) {
  const r = e.findIndex((l) => tn(l, t)), o = e.findIndex((l) => tn(l, n));
  if (r === -1 || o === -1) return [];
  const [i, s] = [r, o].sort((l, a) => l - a);
  return e.slice(i, s + 1);
}
const Cd = "2.13.1";
function Sd(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function Ed(e, t) {
  return [(o) => {
    const i = Nt(t, o);
    if (i || i === null) return i;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (o) => (Rr(t, o), o)];
}
function Od(e, t, n) {
  const r = Symbol.for(`reka-ui@${e}:${Sd(t, n)}`);
  return Ed(t, r);
}
function Xe(e, t) {
  return Od(Cd, e, t);
}
function is(e) {
  return typeof e == "string" && !e.includes("-");
}
function ou(e, t, n) {
  return !n && t !== "template" && is(t) ? e || void 0 : e;
}
const Ad = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function iu(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && is(e) && e !== "template" && !Ad.includes(e) ? "true" : void 0;
}
function Pe() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function ss(e, t, n) {
  const r = n.originalEvent.target, o = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(o);
}
function Td(e) {
  var n;
  if (typeof window > "u" || typeof e != "object" || e === null) return !1;
  const t = ((n = e.ownerDocument) == null ? void 0 : n.defaultView) ?? window;
  return e instanceof HTMLElement || e instanceof t.HTMLElement;
}
function br(e) {
  return e == null;
}
function Qt(e, t) {
  return br(e) ? !1 : Array.isArray(e) ? e.some((n) => tn(n, t)) : tn(e, t);
}
function Yn(e, t) {
  return Un() ? (zn(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Xr() {
  const e = /* @__PURE__ */ new Set(), t = (i) => {
    e.delete(i);
  };
  return {
    on: (i) => {
      e.add(i);
      const s = () => t(i);
      return Yn(s), { off: s };
    },
    off: t,
    trigger: (...i) => Promise.all(Array.from(e).map((s) => s(...i))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Pd(e) {
  let t = !1, n;
  const r = Wl(!0);
  return ((...o) => (t || (n = r.run(() => e(...o)), t = !0), n));
}
const We = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Id = (e) => typeof e < "u", Rd = Object.prototype.toString, Fd = (e) => Rd.call(e) === "[object Object]", kd = () => {
}, rl = /* @__PURE__ */ qd();
function qd() {
  var e, t, n;
  return We && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Qo(e) {
  return Array.isArray(e) ? e : [e];
}
function Md(e) {
  return Ue();
}
// @__NO_SIDE_EFFECTS__
function $d(e) {
  if (!We) return e;
  let t = 0, n, r;
  const o = () => {
    t -= 1, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
  };
  return ((...i) => (t += 1, r || (r = Wl(!0), n = r.run(() => e(...i))), Yn(o), n));
}
function su(e, t = 1e4) {
  return fa((n, r) => {
    let o = ke(e), i;
    const s = () => setTimeout(() => {
      o = ke(e), r();
    }, ke(t));
    return Yn(() => {
      clearTimeout(i);
    }), {
      get() {
        return n(), o;
      },
      set(l) {
        o = l, r(), clearTimeout(i), i = s();
      }
    };
  });
}
function Dd(e, t) {
  Md() && It(e, t);
}
function Ld(e, t, n = {}) {
  const { immediate: r = !0, immediateCallback: o = !1 } = n, i = et(!1);
  let s;
  function l() {
    s && (clearTimeout(s), s = void 0);
  }
  function a() {
    i.value = !1, l();
  }
  function c(...u) {
    o && e(), l(), i.value = !0, s = setTimeout(() => {
      i.value = !1, s = void 0, e(...u);
    }, ke(t));
  }
  return r && (i.value = !0, We && c()), Yn(a), {
    isPending: Xt(i),
    start: c,
    stop: a
  };
}
function Bd(e = 1e3, t = {}) {
  const { controls: n = !1, callback: r } = t, o = Ld(r ?? kd, e, t), i = R(() => !o.isPending.value);
  return n ? {
    ready: i,
    ...o
  } : i;
}
function Vd(e, t, n) {
  return ae(e, t, {
    ...n,
    immediate: !0
  });
}
const qr = We ? window : void 0;
function Tt(e) {
  var t;
  const n = ke(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function wn(...e) {
  const t = (r, o, i, s) => (r.addEventListener(o, i, s), () => r.removeEventListener(o, i, s)), n = R(() => {
    const r = Qo(ke(e[0])).filter((o) => o != null);
    return r.every((o) => typeof o != "string") ? r : void 0;
  });
  return Vd(() => {
    var r, o;
    return [
      (r = (o = n.value) === null || o === void 0 ? void 0 : o.map((i) => Tt(i))) !== null && r !== void 0 ? r : [qr].filter((i) => i != null),
      Qo(ke(n.value ? e[1] : e[0])),
      Qo(m(n.value ? e[2] : e[1])),
      ke(n.value ? e[3] : e[2])
    ];
  }, ([r, o, i, s], l, a) => {
    if (!(r != null && r.length) || !(o != null && o.length) || !(i != null && i.length)) return;
    const c = Fd(s) ? { ...s } : s, u = r.flatMap((f) => o.flatMap((h) => i.map((d) => t(f, h, d, c))));
    a(() => {
      u.forEach((f) => f());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function lu() {
  const e = et(!1), t = Ue();
  return t && De(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function Nd(e) {
  const t = /* @__PURE__ */ lu();
  return R(() => (t.value, !!e()));
}
function jd(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function au(...e) {
  let t, n, r = {};
  e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: o = qr, eventName: i = "keydown", passive: s = !1, dedupe: l = !1 } = r, a = jd(t);
  return wn(o, i, (u) => {
    u.repeat && ke(l) || a(u) && n(u);
  }, s);
}
function Hd(e, t = {}) {
  const { immediate: n = !0, fpsLimit: r = null, window: o = qr, once: i = !1 } = t, s = et(!1), l = R(() => {
    const d = ke(r);
    return d ? 1e3 / d : null;
  });
  let a = 0, c = null;
  function u(d) {
    if (!s.value || !o) return;
    a || (a = d);
    const p = d - a;
    if (l.value && p < l.value) {
      c = o.requestAnimationFrame(u);
      return;
    }
    if (a = d, e({
      delta: p,
      timestamp: d
    }), i) {
      s.value = !1, c = null;
      return;
    }
    c = o.requestAnimationFrame(u);
  }
  function f() {
    !s.value && o && (s.value = !0, a = 0, c = o.requestAnimationFrame(u));
  }
  function h() {
    s.value = !1, c != null && o && (o.cancelAnimationFrame(c), c = null);
  }
  return n && f(), Yn(h), {
    isActive: Xt(s),
    pause: h,
    resume: f
  };
}
function Kd(e) {
  return JSON.parse(JSON.stringify(e));
}
function Wd(e, t, n = {}) {
  const { window: r = qr, ...o } = n;
  let i;
  const s = /* @__PURE__ */ Nd(() => r && "ResizeObserver" in r), l = () => {
    i && (i.disconnect(), i = void 0);
  }, a = ae(R(() => {
    const u = ke(e);
    return Array.isArray(u) ? u.map((f) => Tt(f)) : [Tt(u)];
  }), (u) => {
    if (l(), s.value && r) {
      i = new ResizeObserver(t);
      for (const f of u) f && i.observe(f, o);
    }
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => {
    l(), a();
  };
  return Yn(c), {
    isSupported: s,
    stop: c
  };
}
// @__NO_SIDE_EFFECTS__
function xn(e, t, n, r = {}) {
  var o, i;
  const { clone: s = !1, passive: l = !1, eventName: a, deep: c = !1, defaultValue: u, shouldEmit: f } = r, h = Ue(), d = n || (h == null ? void 0 : h.emit) || (h == null || (o = h.$emit) === null || o === void 0 ? void 0 : o.bind(h)) || (h == null || (i = h.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(h == null ? void 0 : h.proxy));
  let p = a;
  t || (t = "modelValue"), p = p || `update:${t.toString()}`;
  const g = (b) => s ? typeof s == "function" ? s(b) : Kd(b) : b, x = () => Id(e[t]) ? g(e[t]) : u, _ = (b) => {
    f ? f(b) && d(p, b) : d(p, b);
  };
  if (l) {
    const b = D(x());
    let y = !1;
    return ae(() => e[t], (v) => {
      y || (y = !0, b.value = g(v), Me(() => y = !1));
    }), ae(b, (v) => {
      !y && (v !== e[t] || c) && _(v);
    }, { deep: c }), b;
  } else return R({
    get() {
      return x();
    },
    set(b) {
      _(b);
    }
  });
}
function ls(e) {
  return e ? e.flatMap((t) => t.type === Re ? ls(t.children) : [t]) : [];
}
const Ud = /* @__PURE__ */ Object.freeze({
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
}), zd = /\{(\w+)\}/g;
function Gd(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(zd, (r, o) => o in n ? String(n[o]) : r);
}
const Yd = (e, ...t) => Gd(e, Ud[e], t[0]), [Xn, Gg] = /* @__PURE__ */ Xe("ConfigProvider"), po = /* @__PURE__ */ new WeakMap();
function uu(e, t) {
  let n = po.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, po.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function cu(e, t) {
  const n = po.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (po.delete(e), e.body.style.pointerEvents = n.original);
}
const ol = Symbol("useBodyScrollLock"), Xd = /* @__PURE__ */ $d(() => {
  const e = D(/* @__PURE__ */ new Map()), t = D();
  let n, r, o = 0;
  const i = R(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), s = Xn({ scrollBody: D(!0) });
  let l = null;
  const a = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), cu(document, ol), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", r !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: f, value: h, priority: d } of r) u.setProperty(f, h, d);
      r = void 0;
    }
    rl && (l == null || l()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && r === void 0) {
      const { style: f } = document.documentElement;
      r = Zd(f), f.overflow = "hidden";
    }
  };
  return ae(i, (u, f) => {
    var g;
    if (!We) return;
    if (o++, !u) {
      f && a();
      return;
    }
    const h = o;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const d = window.innerWidth - document.documentElement.clientWidth, p = il(document.documentElement) || il(document.body);
    if (d > 0) {
      const { style: x } = document.body;
      n ?? (n = {
        paddingRight: x.paddingRight,
        marginRight: x.marginRight
      });
      const _ = (g = s.scrollBody) == null ? void 0 : g.value;
      if (_) {
        const b = typeof _ == "object" ? _ : {}, { padding: y = b.margin !== !0, margin: v = !1 } = b, E = getComputedStyle(document.body), T = (S, L) => S === !0 ? `${(Number.parseFloat(L) || 0) + d}px` : typeof S == "number" ? `${S}px` : String(S), I = y === !1 ? void 0 : T(y, E.paddingRight), M = v === !1 ? void 0 : T(v, E.marginRight);
        I !== void 0 && (x.paddingRight = I), M !== void 0 && (x.marginRight = M);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${d}px`), c(p);
    }
    if (rl) {
      let x;
      const _ = wn(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (y) => {
        const v = y.touches[0];
        x = y.type === "touchstart" && y.touches.length === 1 ? {
          identifier: v.identifier,
          x: v.clientX,
          y: v.clientY
        } : void 0;
      }, { passive: !0 }), b = wn(document, "touchmove", (y) => {
        const v = y.touches[0];
        x && y.touches.length === 1 && v.identifier === x.identifier && Math.hypot(v.clientX - x.x, v.clientY - x.y) <= 0.01 || (x = void 0, ep(y));
      }, { passive: !1 });
      l = () => {
        _(), b();
      };
    }
    Me(() => {
      !i.value || h !== o || (uu(document, ol), c(p));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function Jd(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Xd();
  n.value.set(t, e ?? !1);
  const r = R({
    get: () => n.value.get(t) ?? !1,
    set: (o) => n.value.set(t, o)
  });
  return Dd(() => {
    n.value.delete(t);
  }), r;
}
function Zd(e) {
  const t = (r) => ({
    property: r,
    value: e.getPropertyValue(r),
    priority: e.getPropertyPriority(r)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: r }) => r);
  return n.length ? n : [t("overflow")].filter(({ value: r }) => r);
}
const Qd = /\bsize\b/;
function il(e) {
  const { contain: t, containerType: n, contentVisibility: r } = getComputedStyle(e);
  return !!t && t !== "none" || Qd.test(n ?? "") || !!r && r !== "visible";
}
function fu(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : fu(n);
  }
}
function ep(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && fu(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const tp = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, np = /android/i;
function rp() {
  return typeof navigator < "u" && np.test(navigator.userAgent);
}
function du(e) {
  const t = D(!1), n = D(!0), r = D(!1), o = R(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, r.value = !1;
  }
  function s(a) {
    a.data && (tp.test(a.data) ? (n.value = !0, r.value = !0) : rp() && !r.value && (n.value = !1));
  }
  function l(a) {
    Me(() => {
      t.value = !1, e == null || e(a);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: o,
    handleCompositionStart: i,
    handleCompositionUpdate: s,
    handleCompositionEnd: l
  };
}
function as(e) {
  const t = Xn({ dir: D("ltr") });
  return R(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function op(e) {
  const t = Ue(), n = t == null ? void 0 : t.type.emits, r = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((o) => {
    r[dr(lt(o))] = (...i) => e(o, ...i);
  }), r;
}
const sl = /^[\x20-\x7E]*$/, Ei = new RegExp("\\p{M}", "gu"), ip = /[\p{P}\s]/u, sp = new RegExp("\\p{Decimal_Number}{2}", "u");
function ll(e, t) {
  if (t != null && t.ignorePunctuation && ip.test(e) || t != null && t.numeric && sp.test(e)) return !0;
  if (sl.test(e)) return !1;
  const n = e.normalize("NFD").replace(Ei, "");
  return n.length !== e.length || !sl.test(n);
}
function lp(e) {
  const t = R(() => m(e)), n = R(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), r = R(() => {
    var l;
    const i = n.value.compare;
    if (((l = t.value) == null ? void 0 : l.usage) !== "sort") return i;
    const s = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (a, c) => {
      const u = i(a, c);
      return u === 0 ? 0 : s(a, c) || u;
    };
  });
  function o(i, s, l) {
    if (s.length === 0) return !0;
    i = i.normalize("NFC"), s = s.normalize("NFC");
    const a = n.value.compare;
    if (i[l](s)) return !0;
    if (!i.length) return !1;
    const c = Math.min(i.length, s.length), u = i.length - c, f = l === "endsWith" ? u : 0, h = l === "startsWith" ? 0 : u;
    for (let b = f; b <= h; b++) if (a(i.slice(b, b + c), s) === 0) return !0;
    const d = t.value;
    if (!ll(i, d) && !ll(s, d)) return !1;
    const p = [0];
    for (const b of i) p.push(p.at(-1) + b.length);
    const g = r.value, x = l === "startsWith" ? 1 : p.length - 1, _ = l !== "startsWith" && i.search(Ei) < 0 && s.search(Ei) < 0;
    for (let b = 0; b < x; b++) {
      const y = p[b], v = i.slice(y, p[b + 1]);
      if (_ && b + 1 < x && a(v, "") === 0) {
        if (l === "includes" && a(v, s) === 0) return !0;
        continue;
      }
      const E = g(i.slice(y), s);
      if (E === 0) return !0;
      if (l === "endsWith" || b + 2 === p.length) continue;
      const T = g(v, s);
      if (T === 0) return !0;
      if (T > 0 || E < 0) continue;
      let I = b + 2, M = p.length - 2;
      for (; I <= M; ) {
        const S = Math.floor((I + M) / 2), L = g(i.slice(y, p[S]), s);
        if (L === 0) return !0;
        L < 0 ? I = S + 1 : M = S - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (i, s) => o(i, s, "startsWith"),
    endsWith: (i, s) => o(i, s, "endsWith"),
    contains: (i, s) => o(i, s, "includes")
  };
}
let ei = 0;
function ap(e = !0) {
  _t((t) => {
    if (!We || !ke(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? ho()), document.body.insertAdjacentElement("beforeend", n[1] ?? ho()), ei++, t(() => {
      ei === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((r) => r.remove()), ei--;
    });
  });
}
function ho(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function pu(e) {
  return R(() => {
    var t;
    return ke(e) ? !!((t = Tt(e)) != null && t.closest("form")) : !0;
  });
}
function hu(e, t) {
  if (!t.default) return null;
  const n = ls(t.default()), r = n.findIndex((a) => a.type !== Rt);
  if (r === -1) return n;
  const o = n[r], i = o.props ? xe(e, o.props) : e;
  i !== e && delete i.ref;
  const s = yn({
    ...o,
    props: {}
  }, i);
  s.props.disabled === !1 && is(s.type) && (s.props.disabled = void 0);
  const l = iu(s.type, s.props);
  return l && (s.props["aria-disabled"] = l), n.length === 1 ? s : (n[r] = s, n);
}
const al = /* @__PURE__ */ fe({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = Ue();
    return () => hu(e, t);
  }
}), up = [
  "area",
  "img",
  "input"
];
function Oi(e) {
  return !!e && typeof e == "object" && (!!e.template || Oi(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Oi));
}
function cp(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Oi(t);
}
const fp = /^[a-z][\w.-]*$/i, dp = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, pp = /[_.]/;
function hp(e) {
  return !fp.test(e) || dp.test(e) ? !1 : e.includes("-") || !pp.test(e);
}
function vp(e) {
  return typeof e == "string" ? !hp(e) : cp(e);
}
const Ae = /* @__PURE__ */ fe({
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
    const { attrs: t, slots: n } = Ue(), r = be(e);
    return () => {
      const o = r.as;
      if (r.asChild || o === "template") return hu(t, n);
      if (typeof o == "string" && up.includes(o)) return bn(o, t);
      const s = vp(o) ? "div" : o, l = iu(s, t);
      return bn(s, l ? {
        ...t,
        "aria-disabled": l
      } : t, { default: n.default });
    };
  }
});
function us(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const r = e.$el.nextElementSibling;
    return n.anchor && r && r.compareDocumentPosition(n.anchor) & 4 ? r : void 0;
  }
  return Tt(e);
}
function ln() {
  const e = D(), t = R(() => us(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Ve() {
  const e = Ue(), t = D(), n = R(() => s());
  function r() {
    var p;
    i((p = t.value) == null ? void 0 : p.$), n.value !== s() && Rc(t);
  }
  gn(r);
  let o;
  function i(p) {
    var g;
    for (; p; p = (g = p.subTree) == null ? void 0 : g.component)
      p.type === Ae && !p.props.asChild && p.props.as !== "template" || (o ?? (o = /* @__PURE__ */ new WeakSet()), o.has(p) || (o.add(p), gn(r, p)));
  }
  function s() {
    return us(t.value);
  }
  if (!We) return {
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
    let g = 0;
    for (const x in p) if (f[g++] !== x) return !1;
    return g === f.length;
  }
  function d(p) {
    if (p && p === c && p.$.exposed === u && p.$.vnode.el && h(u)) {
      t.value = p;
      return;
    }
    const g = !p || "$el" in p && !(p.$ ? p.$.vnode.el : p.$el);
    if (t.value = g ? null : p, c = void 0, u = void 0, f = [], g) {
      e.exposed = a, n.value;
      return;
    }
    if (i(p.$), !(p instanceof Element) && !Object.hasOwn(p, "$el")) {
      const x = p.$.exposed;
      let _ = a;
      for (const b in x) {
        f.push(b), _ === a && (_ = Object.defineProperties({}, Object.getOwnPropertyDescriptors(a)));
        const y = Object.getOwnPropertyDescriptor(a, b);
        Object.defineProperty(_, b, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var T, I;
            const v = t.value, E = v instanceof Element || (T = v == null ? void 0 : v.$) == null ? void 0 : T.exposed;
            return E && b in E ? E[b] : (I = y == null ? void 0 : y.get) == null ? void 0 : I.call(y);
          }
        });
      }
      e.exposed = _, c = p, u = x;
    }
  }
  return {
    forwardRef: d,
    currentRef: t,
    currentElement: n
  };
}
function vu(e) {
  const t = Ue(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((s, l) => {
    const a = (t == null ? void 0 : t.type.props[l]).default;
    return a !== void 0 && (s[l] = a), s;
  }, {}), r = [];
  let o;
  if (t) {
    const s = o = et(0);
    Ro(() => {
      let l = 0;
      for (const a in t.vnode.props) if (r[l++] !== a) {
        s.value++;
        return;
      }
      l !== r.length && s.value++;
    });
  }
  const i = da(e);
  return R(() => {
    o == null || o.value;
    const s = {}, l = (t == null ? void 0 : t.vnode.props) ?? {};
    return r.length = 0, Object.keys(l).forEach((a) => {
      r.push(a), s[lt(a)] = l[a];
    }), Object.keys({
      ...n,
      ...s
    }).reduce((a, c) => (i.value[c] !== void 0 && (a[c] = i.value[c]), a), {});
  });
}
function mp(e, t) {
  const n = vu(e), r = t ? op(t) : {};
  return R(() => ({
    ...n.value,
    ...r
  }));
}
function gp() {
  var t, n;
  const e = (n = (t = Ue()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const ti = Symbol.for("reka-ui:agent"), Ln = globalThis[ti] || (globalThis[ti] = {});
function Mo(e, t, n, r, o) {
  var i;
  (i = Ln.root) == null || i.call(Ln, e, t, n, r, o);
}
function mu(e, t, n, r) {
  var o;
  (o = Ln.item) == null || o.call(Ln, e, t, n, r);
}
function An(e, t = "reka") {
  const n = Xn({ useId: void 0 }), r = n.useId ? n.useId() : _a();
  return t ? `${t}-${r}` : r;
}
function yp() {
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
const Ai = /* @__PURE__ */ new WeakMap();
function bp(e, t, n) {
  let r = Ai.get(e);
  r || Ai.set(e, r = {});
  let o = r[t];
  if (o) return o;
  if (o = r[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: et()
  }, n) {
    const i = Object.getOwnPropertyDescriptor(e, t);
    let s = i == null ? void 0 : i.value;
    const l = i != null && i.get ? () => i.get.call(e) : () => s, { types: a, id: c } = o;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = Ue(), f = l();
        return u && a.has(u.type) ? f : c.value || f;
      },
      set: i != null && i.set ? (u) => {
        i.set.call(e, u);
      } : (u) => {
        s = u;
      }
    });
  }
  return o;
}
function ul(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function gu(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function cl(e) {
  return e.provides;
}
function wp(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const r = cl(n);
    if (!(n.parent && r === cl(n.parent)) && Object.getOwnPropertySymbols(r).some((o) => r[o] === t))
      return n;
  }
}
function ur(e, t) {
  if (e) {
    if (e.component)
      t(e.component), ur(e.component.subTree, t);
    else if (e.suspense)
      ur(e.suspense.activeBranch, t), ur(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) ur(n, t);
  }
}
function xp(e, t) {
  var r;
  const n = wp(e, t);
  !n || !n.update || ((r = n.proxy) == null || r.$forceUpdate(), ur(n.subTree, (o) => {
    var i;
    o !== e && !o.isUnmounted && o.update && ((i = o.proxy) == null || i.$forceUpdate());
  }));
}
function yu(e) {
  var r, o;
  const t = (r = e.subTree) == null ? void 0 : r.el, n = t == null ? void 0 : t.id;
  return n && n !== ((o = e.subTree.props) == null ? void 0 : o.id) ? n : void 0;
}
function fl(e, t, n, r, o, i) {
  var f;
  const s = !((f = Ai.get(t)) != null && f[n]), l = bp(t, n, r);
  l.types.add(e.type);
  const a = () => {
    const h = o && yu(e) || gu(e);
    h ? l.claims.set(e, h) : l.claims.delete(e), ul(l);
  };
  a(), s && r && xp(e, t);
  let c, u;
  if (o) {
    const h = () => {
      var p;
      a();
      const d = (p = e.subTree) == null ? void 0 : p.el;
      d === u || typeof MutationObserver > "u" || (u = d ?? void 0, c ?? (c = new MutationObserver(a)), c.disconnect(), d instanceof Element && c.observe(d, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    i ? De(h, e) : h(), gn(h, e);
  } else Ro(a, e);
  It(() => {
    c == null || c.disconnect(), l.claims.delete(e), ul(l);
  }, e);
}
function _p(e, t, n = !0) {
  const r = Ue();
  if (!r) return;
  const o = !!r.props.asChild;
  gu(r) ? fl(r, e, t, n, o, !0) : o && De(() => {
    yu(r) && fl(r, e, t, n, !0, !1);
  });
}
function Cp(e) {
  const t = D(), n = R(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), r = R(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let o;
  return De(() => {
    const i = Tt(e);
    i ? (t.value = {
      width: i.offsetWidth,
      height: i.offsetHeight
    }, o = new ResizeObserver((s) => {
      if (!Array.isArray(s) || !s.length) return;
      const l = s[0];
      let a, c;
      if ("borderBoxSize" in l) {
        const u = l.borderBoxSize, f = Array.isArray(u) ? u[0] : u;
        a = f.inlineSize, c = f.blockSize;
      } else
        a = i.offsetWidth, c = i.offsetHeight;
      t.value = {
        width: a,
        height: c
      };
    }), o.observe(i, { box: "border-box" })) : t.value = void 0;
  }), kt(() => {
    o == null || o.disconnect(), o = void 0;
  }), {
    width: n,
    height: r
  };
}
function Sp(e, t) {
  const n = D(e);
  function r(i) {
    return t[n.value][i] ?? n.value;
  }
  return {
    state: n,
    dispatch: (i) => {
      n.value = r(i);
    }
  };
}
function cs() {
  var e;
  return ((e = Xn(null)) == null ? void 0 : e.translate) ?? Yd;
}
const dl = /* @__PURE__ */ new WeakMap();
function bu(e) {
  let t = dl.get(e);
  return t || (t = D(0), dl.set(e, t)), t;
}
function Ep(e, t) {
  for (const n of t) {
    const r = D(e[n]);
    Object.defineProperty(e, n, {
      enumerable: !0,
      get: () => r.value,
      set: (o) => {
        r.value = o;
      }
    });
  }
  return e;
}
function Op(e, t, n) {
  const r = Zi();
  let o = r.id;
  typeof o == "string" && o ? e.triggerId = o : e.triggerId, Ro(() => {
    r.id !== o && (o = r.id, typeof o == "string" && o && (e.triggerId = o));
  });
  const i = () => {
    var l;
    const s = (l = t.value) == null ? void 0 : l.id;
    s && s !== e.triggerId && (e.triggerId = s);
  };
  De(i), gn(i);
}
function Ap(e, t) {
  Op({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), Tp(e, t);
}
function Tp(e, t) {
  ae(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Pp(e, t) {
  const n = bu(e), r = Ue();
  let o = !1;
  const i = (h) => {
    h !== o && (o = h, n.value += h ? 1 : -1);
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
      l() ? !s && t.value.parentNode !== c && u() : (i(!1), s ? a.disconnect() : (p = r.proxy) == null || p.$forceUpdate());
    })), a.disconnect(), s) {
      o && a.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    c = (d = t.value) == null ? void 0 : d.parentNode;
    const h = r.vnode.el;
    for (const p of c ? [c] : [h, h == null ? void 0 : h.parentNode]) p && a.observe(p, { childList: !0 });
  }, f = () => {
    i(l()), u();
  };
  Oa(() => {
    for (let h = r.parent; h && !s; h = h.parent) s = !!h.isDeactivated;
    i(!s);
  }), De(f), ae(t, f, { flush: "post" }), Xi(() => {
    s = !1, f();
  }), Ji(() => {
    s = !0, f();
  }), It(() => {
    a == null || a.disconnect(), i(!1);
  });
}
function wu(e, t = e) {
  const n = bu(t);
  return R(() => n.value > 0 && e.contentId || void 0);
}
function Ip(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function Rp(e) {
  const t = su("", 1e3), n = (i, s, l) => (t.value = t.value + i, kp(s, t.value, l, Ip));
  return {
    search: t,
    handleTypeaheadSearch: (i, s) => {
      const l = n(i, s, s.find((a) => a.ref === Pe()));
      return l && l.ref.focus(), l == null ? void 0 : l.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function Fp(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
function kp(e, t, n, r = String) {
  const i = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, s = n ? e.indexOf(n) : -1;
  let l = Fp(e, Math.max(s, 0));
  i.length === 1 && (l = l.filter((u) => u !== n));
  const c = l.find((u) => r(u).toLowerCase().startsWith(i.toLowerCase()));
  return c !== n ? c : void 0;
}
function qp(e, t) {
  var b;
  const n = D(), r = D("none"), o = D(e), i = e.value ? "mounted" : "unmounted";
  let s;
  const l = ((b = t.value) == null ? void 0 : b.ownerDocument.defaultView) ?? qr, { state: a, dispatch: c } = Sp(i, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), u = (y) => {
    var v;
    if (We) {
      const E = new CustomEvent(y, {
        bubbles: !1,
        cancelable: !1
      });
      (v = t.value) == null || v.dispatchEvent(E);
    }
  };
  let f = !1;
  const h = () => {
    u("enter"), ir(t.value) === "none" && u("after-enter");
  };
  ae(e, async (y, v) => {
    var T;
    const E = v !== y;
    if (await Me(), E) {
      f = !1;
      const I = r.value, M = ir(t.value);
      y ? (c("MOUNT"), t.value ? h() : f = !0) : M === "none" || M === "undefined" || ((T = n.value) == null ? void 0 : T.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : v && I !== M ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const d = (y) => {
    if (y.target !== t.value) return;
    const v = ir(t.value), E = v.includes(CSS.escape(y.animationName)), T = a.value === "mounted" ? "enter" : "leave";
    if (E && (u(`after-${T}`), c("ANIMATION_END"), !o.value)) {
      const I = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", s = l == null ? void 0 : l.setTimeout(() => {
        var M;
        ((M = t.value) == null ? void 0 : M.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = I);
      });
    }
    v === "none" && c("ANIMATION_END");
  }, p = (y) => {
    y.target === t.value && (r.value = ir(t.value));
  }, g = ae(t, (y, v, E) => {
    y ? (n.value = getComputedStyle(y), y.addEventListener("animationstart", p), y.addEventListener("animationcancel", d), y.addEventListener("animationend", d), E(() => {
      n.value = void 0, s !== void 0 && (l == null || l.clearTimeout(s)), y.removeEventListener("animationstart", p), y.removeEventListener("animationcancel", d), y.removeEventListener("animationend", d);
    }), f && (f = !1, h())) : c("ANIMATION_END");
  }, { immediate: !0 }), x = ae(a, (y) => {
    r.value = y === "mounted" ? ir(t.value) : "none";
  });
  return kt(() => {
    g(), x(), s !== void 0 && (l == null || l.clearTimeout(s));
  }), { isPresent: R(() => ["mounted", "unmountSuspended"].includes(a.value)) };
}
function ir(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var $o = /* @__PURE__ */ fe({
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
    const { present: r, forceMount: o } = On(e), i = D(), { isPresent: s } = qp(r, i);
    n({ present: s });
    let l = t.default({ present: s.value });
    l = ls(l || []);
    const a = Ue();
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
    return () => o.value || r.value || s.value ? bn(t.default({ present: s.value })[0], { ref: (u) => {
      const f = Tt(u);
      return f ? (typeof (f == null ? void 0 : f.hasAttribute) > "u" || (f != null && f.hasAttribute("data-reka-popper-content-wrapper") ? i.value = f.firstElementChild : i.value = f), f) : (i.value = void 0, f);
    } }) : null;
  }
});
function xu(e) {
  const t = Object.keys(e), n = Un(), r = et(0);
  let o = !1;
  function i() {
    if (o = !0, !We || n && !n.active) return;
    const s = () => ae(t.map((l) => e[l]), () => {
      r.value++;
    }, {
      flush: "sync",
      once: !0
    });
    n ? n.run(s) : s();
  }
  return () => {
    const s = {};
    if (o) {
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
          return a || (a = !0, c = e[l](), o || i()), c;
        }
      });
    }
    return s;
  };
}
const ni = "focusScope.autoFocusOnMount", ri = "focusScope.autoFocusOnUnmount", pl = {
  bubbles: !1,
  cancelable: !0
}, Ti = /* @__PURE__ */ new WeakMap();
function hl(e) {
  var o;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = Ti.get(e);
  for (let i = n == null ? void 0 : n.parent; i; i = i.parent) if (i.focusLeftAtUnmount !== void 0) return i.focusLeftAtUnmount;
  let r = t.activeElement;
  for (; (o = r == null ? void 0 : r.shadowRoot) != null && o.activeElement; ) r = r.shadowRoot.activeElement;
  if (!r || r === t.body || r === t.documentElement) return !1;
  for (let i = r; i; i = i.parentElement ?? i.getRootNode().host ?? null) {
    if (i === e) return !1;
    for (let s = Ti.get(i); s; s = s.parent) if (s === n) return !1;
  }
  return !0;
}
function oi(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function Jr(e, { select: t = !1 } = {}) {
  const n = Pe();
  for (const r of e)
    if (yt(r, { select: t }), Pe() !== n) return !0;
}
function vl(e, t = vo(e)) {
  const n = Ii(t, e), r = Ii([...t].reverse(), e);
  return [n, r];
}
function vo(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (r) => {
    if (r.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const o = r.tagName === "INPUT" && r.type === "hidden";
    return Mp(r) || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return $p(t, e).sort((r, o) => r.tabIndex === o.tabIndex ? 0 : r.tabIndex === 0 ? 1 : o.tabIndex === 0 ? -1 : r.tabIndex - o.tabIndex);
}
function Mp(e) {
  return !!e.disabled || e.matches(":disabled");
}
function Nn(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Pi(e, t) {
  return Nn(e) && Nn(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function $p(e, t) {
  const n = e.filter((o) => Nn(o) && o.checked && o.name !== "" && !fs(o, { upTo: t }));
  if (!n.length) return e;
  const r = Pe();
  return e.filter((o) => !Nn(o) || o === r || n.includes(o) || !n.some((i) => Pi(i, o)));
}
function _u(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((o) => Pi(o, t)));
  const r = Nn(t) ? [t] : [];
  return e.filter((o, i) => !Nn(o) || o.name === "" ? i > n : fs(o, {}) || !o.checked && r.some((s) => Pi(s, o)) ? !1 : (r.push(o), i > n));
}
function Ii(e, t) {
  for (const n of e) if (!fs(n, { upTo: t })) return n;
}
function fs(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Dp(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function yt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = Pe();
    e.focus({ preventScroll: !0 }), e !== n && Dp(e) && t && e.select();
  }
}
const ft = /* @__PURE__ */ an({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), Lp = "dismissableLayer.pointerDownOutside", Bp = "dismissableLayer.focusOutside";
function Vp(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Cu(e, t) {
  if (!Vp(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (r != null && r.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...ft.layersRoot].some((s) => s.contains(t) && !s.contains(e)))
    return !1;
  const o = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (r === n || o.indexOf(r) < o.indexOf(n)));
}
function Np(e, t, n = !0, r = () => !0) {
  const o = D(!1), i = D(() => {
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
  return _t((h) => {
    var b;
    if (!We || !ke(n)) return;
    const d = ((b = t == null ? void 0 : t.value) == null ? void 0 : b.ownerDocument) ?? globalThis.document, p = () => u(), g = (y) => {
      l && u(), s.set(y, r());
    }, x = async (y) => {
      const v = y.target;
      if (!(!(t != null && t.value) || !v)) {
        if (!(s.get(y) ?? r())) {
          d.removeEventListener("click", i.value), o.value = !1;
          return;
        }
        if (Cu(t.value, v)) {
          d.removeEventListener("click", i.value), o.value = !1;
          return;
        }
        if (y.target && !o.value) {
          let I = function() {
            ss(Lp, e, T);
          };
          var E = I;
          const T = { originalEvent: y };
          if (y.pointerType === "touch") {
            d.removeEventListener("click", i.value), i.value = () => {
              I(), u();
            }, d.addEventListener("click", i.value, { once: !0 }), l = !0, c();
            let M;
            const S = () => {
              window.clearTimeout(M), M = window.setTimeout(u);
            };
            d.addEventListener("click", S, !0), c = () => {
              window.clearTimeout(M), d.removeEventListener("click", S, !0), c = () => {
              };
            };
          } else I();
        } else d.removeEventListener("click", i.value);
        o.value = !1;
      }
    }, _ = window.setTimeout(() => {
      d.addEventListener("pointerdown", g, !0), d.addEventListener("pointerdown", x), d.addEventListener("pointercancel", p, !0);
    }, 0);
    h(() => {
      window.clearTimeout(_), d.removeEventListener("pointerdown", g, !0), d.removeEventListener("pointerdown", x), d.removeEventListener("pointercancel", p, !0), d.removeEventListener("click", i.value), l = !1, a = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      ke(n) && (o.value = !0);
    },
    runAfterTouchPress: f
  };
}
function jp(e, t, n = !0) {
  const r = D(!1);
  return _t((o) => {
    var l;
    if (!We || !ke(n)) return;
    const i = ((l = t == null ? void 0 : t.value) == null ? void 0 : l.ownerDocument) ?? globalThis.document, s = async (a) => {
      if (!(t != null && t.value)) return;
      await Me(), await Me();
      const c = a.target;
      !t.value || !c || Cu(t.value, c) || a.target && !r.value && ss(Bp, e, { originalEvent: a });
    };
    i.addEventListener("focusin", s), o(() => i.removeEventListener("focusin", s));
  }), {
    onFocusCapture: () => {
      ke(n) && (r.value = !0);
    },
    onBlurCapture: () => {
      ke(n) && (r.value = !1);
    }
  };
}
var Hp = /* @__PURE__ */ fe({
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
    const n = e, r = t, o = R(() => n.present && !n.exiting), { forwardRef: i, currentElement: s } = Ve(), l = R(() => {
      var d;
      return ((d = s.value) == null ? void 0 : d.ownerDocument) ?? globalThis.document;
    }), a = R(() => [...ft.layersRoot].filter((d) => d.ownerDocument === l.value)), c = R(() => [...ft.layersWithOutsidePointerEventsDisabled].filter((d) => d.ownerDocument === l.value)), u = R(() => {
      let d = -1;
      return a.value.forEach((p, g) => {
        c.value.includes(p) && (d = g);
      }), !!s.value && a.value.indexOf(s.value) >= d;
    }), f = Np(async (d) => {
      const p = [...ft.branches].some((g) => g == null ? void 0 : g.contains(d.target));
      !o.value || p || (r("pointerDownOutside", d), r("interactOutside", d), await Me(), d.defaultPrevented || r("dismiss"));
    }, s, () => o.value, () => u.value), h = jp((d) => f.runAfterTouchPress(() => {
      const p = [...ft.branches].some((g) => g == null ? void 0 : g.contains(d.target));
      !o.value || p || (r("focusOutside", d), r("interactOutside", d), d.defaultPrevented || r("dismiss"));
    }), s);
    return wn(s, "focus", h.onFocusCapture, { capture: !0 }), wn(s, "blur", h.onBlurCapture, { capture: !0 }), au("Escape", (d) => {
      !o.value || !s.value || a.value.at(-1) !== s.value || (r("escapeKeyDown", d), d.defaultPrevented || (d.preventDefault(), r("dismiss")));
    }, { target: () => {
      var d;
      return ((d = l.value) == null ? void 0 : d.defaultView) ?? globalThis.window;
    } }), ae([
      s,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([d, p, g], x, _) => {
      if (!(!d || !g) && p) {
        const b = d.ownerDocument;
        uu(b, d), ft.layersWithOutsidePointerEventsDisabled.add(d), _(() => {
          ft.layersWithOutsidePointerEventsDisabled.delete(d), cu(b, d);
        });
      }
    }, { immediate: !0 }), ae([s, o], ([d, p], g, x) => {
      !d || !p || (ft.layersRoot.add(d), x(() => {
        ft.layersRoot.delete(d);
      }));
    }, { immediate: !0 }), _t((d) => {
      d(() => {
        s.value && (ft.layersRoot.delete(s.value), ft.layersWithOutsidePointerEventsDisabled.delete(s.value));
      });
    }), (d, p) => (k(), Z(m(Ae), {
      ref: m(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: En({ pointerEvents: c.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: m(f).onPointerDownCapture
    }, {
      default: Y(() => [de(d.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), Kp = Hp, Wp = /* @__PURE__ */ fe({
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
    const t = e, { forwardRef: n, currentElement: r } = Ve();
    let o = null;
    return De(() => {
      o = r.value, o && ft.branches.add(o);
    }), kt(() => {
      o && (ft.branches.delete(o), o = null);
    }), (i, s) => (k(), Z(m(Ae), xe({ ref: m(n) }, t), {
      default: Y(() => [de(i.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Up = Wp;
const zp = /* @__PURE__ */ Pd(() => D([]));
function Gp() {
  const e = zp();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = ml(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = ml(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function ml(e, t) {
  const n = [...e], r = n.indexOf(t);
  return r !== -1 && n.splice(r, 1), n;
}
const gl = Symbol("FocusScopeNode");
var Yp = /* @__PURE__ */ fe({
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
    const n = e, r = t, { currentRef: o, currentElement: i } = Ve(), s = D(null), l = Gp(), a = { parent: Nt(gl, void 0) };
    Rr(gl, a), ae(i, (p) => {
      p && Ti.set(p, a);
    }, { immediate: !0 });
    let c;
    const u = /* @__PURE__ */ an({
      paused: !1,
      pause() {
        this.paused = !0, c == null || c();
      },
      resume() {
        this.paused = !1, c == null || c(), f();
      }
    });
    function f() {
      const p = i.value, g = s.value;
      if (!n.trapped || u.paused || !p || g === null) return;
      const x = Pe();
      if (x && oi(p, x)) {
        s.value = x;
        return;
      }
      p.contains(g) || yt(p);
    }
    _t((p) => {
      var se, Q;
      if (!We) return;
      const g = i.value;
      if (!n.trapped) return;
      const x = (g == null ? void 0 : g.ownerDocument) ?? document, _ = g ? g.getRootNode() : x;
      let b = [], y;
      function v() {
        b.forEach((G) => G.remove()), b = [];
      }
      function E() {
        const G = Pe();
        u.paused || !g || b.length || (G == null ? void 0 : G.tagName) !== "IFRAME" || !oi(g, G) || (s.value ?? (s.value = G), b = [ho("data-reka-focus-scope-guard"), ho("data-reka-focus-scope-guard")], g.before(b[0]), g.after(b[1]));
      }
      c = () => u.paused ? v() : E();
      function T() {
        clearTimeout(y), y = setTimeout(E, 0);
      }
      function I(G) {
        const U = G.target, B = b.indexOf(U);
        if (v(), !(u.paused || !g))
          if (B !== -1 && n.loop) {
            const [P, N] = vl(g);
            s.value = (B === 0 ? N : P) ?? s.value, yt(s.value, { select: !0 });
          } else g.contains(U) ? s.value = U : yt(s.value, { select: !0 });
      }
      function M(G) {
        if (u.paused || !g) return;
        const U = G.relatedTarget;
        U !== null && (g.contains(U) || yt(s.value, { select: !0 }));
      }
      function S(G) {
        G.some((U) => U.removedNodes.length > 0) && f();
      }
      function L(G) {
        if (u.paused || !g) return;
        const U = G.composedPath()[0];
        oi(g, U) || yt(s.value, { select: !0 });
      }
      _.addEventListener("focusin", I), _.addEventListener("focusout", M), _ !== x && x.addEventListener("focusin", L), (se = x.defaultView) == null || se.addEventListener("blur", T), ((Q = Pe()) == null ? void 0 : Q.tagName) === "IFRAME" && T();
      const ne = new MutationObserver(S);
      g && ne.observe(g, {
        childList: !0,
        subtree: !0
      }), p(() => {
        var G;
        _.removeEventListener("focusin", I), _.removeEventListener("focusout", M), _ !== x && x.removeEventListener("focusin", L), (G = x.defaultView) == null || G.removeEventListener("blur", T), clearTimeout(y), c = void 0, v(), ne.disconnect();
      });
    });
    function h(p, g) {
      const x = new CustomEvent(ni, pl), _ = (b) => r("mountAutoFocus", b);
      p.addEventListener(ni, _), p.dispatchEvent(x), p.removeEventListener(ni, _), x.defaultPrevented || (Jr(vo(p), { select: !0 }), Pe() === g && yt(p));
    }
    _t(async (p) => {
      const g = i.value;
      let x = !1;
      if (p(() => {
        x = !0;
      }), await Me(), !g || x) return;
      n.present !== !1 && l.add(u);
      const _ = Pe();
      !g.contains(_) && n.present !== !1 && h(g, _), p(() => {
        const y = new CustomEvent(ri, pl), v = (E) => {
          r("unmountAutoFocus", E);
        };
        g.addEventListener(ri, v), a.focusLeftAtUnmount = hl(g), g.dispatchEvent(y), g.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !y.defaultPrevented && !hl(g) && yt(_ ?? document.body, { select: !0 }), g.removeEventListener(ri, v), l.remove(u), g.removeAttribute("data-focus-scope-unmounting"), a.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), ae(() => n.present, async (p, g) => {
      if (!We) return;
      if (p === !1 && g === !0) {
        l.remove(u);
        return;
      }
      if (p !== !0 || g !== !1) return;
      l.add(u), await Me();
      const x = i.value;
      if (!x) return;
      const _ = Pe();
      x.contains(_) || h(x, _);
    });
    function d(p) {
      if (!n.loop && !n.trapped || u.paused || p.defaultPrevented) return;
      const g = p.key === "Tab" && !p.altKey && !p.ctrlKey && !p.metaKey, x = Pe();
      if (g && x) {
        const _ = p.currentTarget, b = vo(_), [y, v] = vl(_, b);
        if (!(y && v))
          x === _ && p.preventDefault();
        else {
          const T = p.shiftKey ? [...b].reverse() : b;
          Ii(_u(T, x), _) || (p.preventDefault(), n.loop && yt(p.shiftKey ? v : y, { select: !0 }));
        }
      }
    }
    return (p, g) => (k(), Z(m(Ae), {
      ref_key: "currentRef",
      ref: o,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: d
    }, {
      default: Y(() => [de(p.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Xp = Yp, Jp = /* @__PURE__ */ fe({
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
    const t = e, n = Xn({}), r = R(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), o = /* @__PURE__ */ lu();
    return Mo("portal", t, t), (i, s) => m(o) || e.forceMount ? (k(), Z(Gi, {
      key: 0,
      to: r.value,
      disabled: e.disabled,
      defer: e.defer
    }, [de(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : Fe("v-if", !0);
  }
}), Zp = Jp;
const Do = "data-reka-collection-item", Su = `[${Do}]`, Ri = "data-disabled";
function Qp(e) {
  return e.getAttribute(Ri) !== "";
}
function eh(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Do) || n.querySelector(Su))) return !0;
  }
  return !1;
}
function th(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let yl, jr = !1;
function nh(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== yl && (yl = t, jr = !1, t))
    try {
      const n = e.ownerDocument, r = n.createElement("div"), o = new t(() => {
      });
      o.observe(r, { childList: !0 }), r.appendChild(n.createElement("div"));
      const i = o.takeRecords();
      o.disconnect(), jr = i.length === 1 && i[0].addedNodes.length === 1;
    } catch {
      jr = !1;
    }
  return jr ? t : void 0;
}
function rh(e, t) {
  let n = null, r = [], o = null, i = !1, s = null, l, a = null;
  function c() {
    n = null, o = null, r = [];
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
  function f(g) {
    for (let x = 0; x < g.length; x++) {
      const _ = g[x];
      if (_.type === "attributes") {
        if (_.attributeName === Ri) {
          o = null;
          continue;
        }
      } else if (!eh(_.addedNodes) && !th(_.removedNodes)) continue;
      c();
      return;
    }
  }
  function h(g) {
    const x = be(e.value), _ = g.querySelectorAll(Su), b = [];
    for (let y = 0; y < _.length; y++) x.has(_[y]) && b.push(_[y]);
    if (i = b.length === x.size, i) r = b;
    else {
      const y = new Set(b);
      r = [];
      for (const v of x.keys()) y.has(v) || r.push(v);
      for (let v = 0; v < b.length; v++) r.push(b[v]);
    }
    n = r.map((y) => /* @__PURE__ */ an(x.get(y))), o = null;
  }
  function d() {
    const g = [];
    for (let x = 0; x < r.length; x++) Qp(r[x]) && g.push(n[x]);
    return g;
  }
  function p(g = !1) {
    const x = t.value;
    if (!x)
      return a && u(), [];
    const _ = e.value.size, b = nh(x);
    if (!b) {
      a && u(), h(x);
      const y = g ? n : d();
      return c(), y;
    }
    if (a !== x || l !== b)
      u(), l !== b && (s = new b(f), l = b), s.observe(x, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Do, Ri]
      }), a = x;
    else {
      const y = s.takeRecords();
      y.length && f(y);
    }
    return (!n || n.length !== _) && h(x), g ? n.slice() : i ? (o ?? (o = d())).slice() : d();
  }
  return {
    getItems: p,
    invalidate: c,
    reset: u
  };
}
function Eu() {
  const e = D(/* @__PURE__ */ new Map()), t = D(), n = rh(e, t), r = (c, u = !1) => {
    if (!t.value) return;
    const f = e.value.get(c);
    return f && (u || f.ref.dataset.disabled !== "") ? f : void 0;
  }, o = /* @__PURE__ */ fe({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: f }) {
      const { primitiveElement: h, currentElement: d } = ln();
      return ae(d, () => {
        t.value = d.value, n.reset();
      }), It(() => {
        t.value === d.value && (t.value = void 0, n.reset());
      }), () => bn(al, {
        ref: h,
        ...f
      }, u);
    }
  });
  function i(c, u) {
    let f;
    function h() {
      f && (e.value.delete(f), n.invalidate(), f = void 0);
    }
    function d() {
      const p = c.value ?? void 0;
      p !== f && (h(), p && (f = vi(p), e.value.set(f, {
        ref: p,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    De(d), gn(d), It(h);
  }
  const s = /* @__PURE__ */ fe({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: u, attrs: f }) {
      const { primitiveElement: h, currentElement: d } = ln();
      return _t((p) => {
        if (d.value) {
          const g = vi(d.value);
          e.value.set(g, {
            ref: d.value,
            value: c.value
          }), n.invalidate(), p(() => {
            e.value.delete(g), n.invalidate();
          });
        }
      }), () => bn(al, {
        ...f,
        [Do]: "",
        ref: h
      }, u);
    }
  }), l = R(() => Array.from(e.value.values())), a = R(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: i,
    api: {
      getItems: n.getItems,
      getItem: r,
      reactiveItems: l,
      itemMapSize: a,
      CollectionSlot: o,
      CollectionItem: s
    }
  };
}
function oh(e) {
  return Nt(`${e}CollectionProvider`) ?? Eu();
}
function Jn(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, r = `${t}CollectionProvider`;
  let o;
  if (n) {
    o = Eu(), Rr(r, o);
    const { order: f } = o;
    zn(f.reset);
  } else o = oh(t);
  const { getItems: i, getItem: s, reactiveItems: l, itemMapSize: a, CollectionSlot: c, CollectionItem: u } = o.api;
  return {
    getItems: i,
    getItem: s,
    reactiveItems: l,
    itemMapSize: a,
    CollectionSlot: c,
    CollectionItem: u
  };
}
const bl = /* @__PURE__ */ new Set();
var Ou = class {
  constructor(e, t) {
    ht(this, "strong");
    ht(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    ht(this, "current");
    /** Tracked by readers that hold no cell. */
    ht(this, "currentRef");
    ht(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    ht(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    ht(this, "updating", !1);
    ht(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = et(e), this.activeRef = et(this.isActive(e));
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
      ref: et(this.matches(this.current, e)),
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
      const n = t ?? bl, r = e ?? bl;
      for (const o of n) r.has(o) || this.flip(o, !1);
      for (const o of r) n.has(o) || this.flip(o, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function ih(e) {
  return Au(new Ou(!1), e);
}
function Au(e, t, n) {
  const r = Un();
  return e.pending = () => {
    let o = !1;
    const i = () => ae(t, (s) => {
      if (!o) {
        o = !0, e.start(s);
        return;
      }
      e.update(s), n == null || n(e.current);
    }, {
      flush: "sync",
      immediate: !0
    });
    r ? r.run(i) : i();
  }, e;
}
var Tu = class {
  constructor(e) {
    ht(this, "key");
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
function sh(e, t) {
  const n = new Tu(e);
  return Un() && zn(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var lh = /* @__PURE__ */ fe({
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
      const { name: o } = r;
      return (t.feature === "fully-hidden" || String(r["aria-hidden"]) === "true") && typeof o == "string" && o ? o : void 0;
    }
    return (r, o) => (k(), Z(m(Ae), {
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
      default: Y(() => [de(r.$slots, "default")]),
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
}), ds = lh, ah = /* @__PURE__ */ fe({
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
    const t = e, { primitiveElement: n, currentElement: r } = ln(), o = R(() => t.checked ?? t.value);
    return ae(o, (i, s) => {
      if (!r.value) return;
      const l = r.value, a = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", f = Object.getOwnPropertyDescriptor(a, c).set;
      if (f && i !== s) {
        const h = new Event("input", { bubbles: !0 }), d = new Event("change", { bubbles: !0 });
        f.call(l, i ?? ""), l.dispatchEvent(h), l.dispatchEvent(d);
      }
    }, { flush: "post" }), (i, s) => (k(), Z(ds, xe({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), wl = ah, uh = /* @__PURE__ */ fe({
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
    const t = e, n = R(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), r = R(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((o, i) => o !== null && typeof o == "object" ? Object.entries(o).map(([s, l]) => ({
      name: `${t.name}[${i}][${s}]`,
      value: l
    })) : {
      name: `${t.name}[${i}]`,
      value: o
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([o, i]) => ({
      name: `${t.name}[${o}]`,
      value: i
    })) : []);
    return (o, i) => n.value ? (k(), Z(wl, xe({ key: e.name }, {
      ...t,
      ...o.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (k(!0), he(Re, { key: 1 }, $n(r.value, (s) => (k(), Z(wl, xe({ key: s.name }, { ref_for: !0 }, {
      ...t,
      ...o.$attrs
    }, {
      name: s.name,
      value: s.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Pu = uh;
function Zr(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((r) => Rn(r, t, n)) : Rn(e, t, n);
}
function Rn(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : tn(e, t);
}
const ch = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function Qr(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const r = Object.prototype.toString.call(e);
  if (!ch.has(r) || n && !en(e)) return !1;
  if (t.add(e), r === "[object Map]") {
    for (const [i, s] of e) if (!Qr(i, t, n) || !Qr(s, t, n)) return !1;
    return !0;
  }
  const o = r === "[object Object]" ? Object.values(e) : e;
  for (const i of o) if (!Qr(i, t, n)) return !1;
  return !0;
}
function xl(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !en(e)) return;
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
      return Qr(e, /* @__PURE__ */ new Set(), n) ? `h:${Si(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var fh = class {
  constructor(e, t) {
    ht(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    ht(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !We) return;
    const n = this.selector = new Ou(!0);
    Au(n, () => this.modelKeys(), (o) => {
      this.keyed.value = o !== null;
    });
    const r = n.pending;
    n.pending = () => {
      r(), this.keyed = et(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const r = xl(n, this.by, !0);
      if (r === void 0) return null;
      r !== null && t.add(r);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new Tu(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return Zr(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), Zr(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const r = xl(e, this.by, !1);
    return r === null ? (t == null || t.release(), !1) : r === void 0 ? (t == null || t.release(), Zr(this.model(), e, this.by)) : t ? t.read(r) : n.is(r);
  }
};
const dh = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function ph(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function hh(e, t, n) {
  const r = ph(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r)))
    return dh[r];
}
const [Lo, vh] = /* @__PURE__ */ Xe("ListboxRoot"), [mh, Iu] = /* @__PURE__ */ Xe("ListboxHighlightScroll");
var gh = /* @__PURE__ */ fe({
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
    const r = e, o = n, { multiple: i, max: s, highlightOnHover: l, loop: a, orientation: c, disabled: u, selectionBehavior: f, dir: h } = On(r), { getItems: d, getItem: p } = Jn({ isProvider: !0 }), { handleTypeaheadSearch: g } = Rp(), { primitiveElement: x, currentElement: _ } = ln(), b = yp(), y = as(h), v = mh(null);
    Iu({
      suppressHighlightScroll: D(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const E = pu(_), T = D(), I = D(!1), M = D(!0), S = /* @__PURE__ */ xn(r, "modelValue", o, {
      defaultValue: r.defaultValue ?? (i.value ? [] : void 0),
      passive: r.modelValue === void 0,
      deep: !0
    }), L = new fh(() => S.value, r.by), ne = xu({ modelValue: () => S.value });
    function se(A) {
      return !i.value || !s.value || A.length <= s.value ? !1 : (o("invalid", A[s.value]), !0);
    }
    function Q(A) {
      if (r.multiple) {
        const j = Array.isArray(S.value) ? [...S.value] : [], H = j.findIndex((te) => Rn(te, A, r.by));
        if (r.selectionBehavior === "toggle" && H === -1 && se([...j, A])) return !1;
        I.value = !0, r.selectionBehavior === "toggle" ? (H === -1 ? j.push(A) : j.splice(H, 1), S.value = j) : (S.value = [A], T.value = A);
      } else
        I.value = !0, r.selectionBehavior === "toggle" && Rn(S.value, A, r.by) ? S.value = void 0 : S.value = A;
      return setTimeout(() => {
        I.value = !1;
      }, 1), !0;
    }
    const G = D(null), U = ih(() => G.value), B = D(null), P = D(!1), N = D(!1);
    let pe = 0, J;
    const ge = /* @__PURE__ */ Xr(), me = /* @__PURE__ */ Xr(), Ke = /* @__PURE__ */ Xr();
    function Ne() {
      return d().map((A) => A.ref);
    }
    function Ee(A, j = !0, H) {
      if (!A) return;
      G.value = A;
      const te = (v == null ? void 0 : v.suppressHighlightScroll.value) ?? !1;
      (H ?? M.value) && (te ? G.value.focus({ preventScroll: !0 }) : G.value.focus()), te ? v == null || v.onHighlightScrollRequest(j ? () => {
        const we = G.value;
        we != null && we.isConnected && we.scrollIntoView({ block: "nearest" });
      } : void 0) : j && G.value.scrollIntoView({ block: "nearest" });
      const ce = p(A);
      o("highlight", ce);
    }
    function Le() {
      pe++, J = void 0;
    }
    function ve(A) {
      var er;
      if (pe !== A) return;
      const j = J;
      if (!j || j.token !== A) return;
      J = void 0;
      const H = _.value, te = Pe(), ce = !te || te === document.body || te === document.documentElement, we = !!j.activeElement && j.selectedElement.contains(j.activeElement);
      if (P.value || u.value || !M.value || !(H != null && H.isConnected) || !ce || !we || j.selectedElement.isConnected || G.value && G.value !== j.selectedElement) return;
      const qe = d(), He = j.candidates.findIndex((Yt) => Yt.ref === j.selectedElement);
      if (He === -1) return;
      (B.value === j.selectedElement || !((er = B.value) != null && er.isConnected)) && (B.value = null);
      const pt = (Yt) => {
        const cn = qe.find((Xu) => Rn(Xu.value, Yt.value, r.by));
        return cn != null && cn.ref.isConnected ? cn : void 0;
      }, Be = [...j.candidates.slice(He + 1), ...j.candidates.slice(0, He).reverse()];
      let at;
      for (const Yt of Be) {
        const cn = pt(Yt);
        if (cn) {
          at = cn;
          break;
        }
      }
      at && Ee(at.ref);
    }
    function ye(A, j) {
      const H = ++pe;
      J = void 0;
      const te = Pe(), ce = !!te && A.contains(te), we = ce && !P.value && !u.value && M.value && (A != null && A.isConnected) ? d(!0) : [], qe = ce && we.some((pt) => pt.ref === A) ? {
        token: H,
        selectedElement: A,
        candidates: we.map((pt) => ({
          ref: pt.ref,
          value: pt.value
        })),
        activeElement: te
      } : void 0;
      if (!j()) {
        pe === H && (J = void 0, Ee(A));
        return;
      }
      if (pe !== H) return;
      const He = Pe() !== te;
      He || Ee(A), qe && !He && pe === H && (J = qe, Me(() => ve(H)));
    }
    function _e(A, j = {}) {
      const H = j.focus === !1 ? !1 : void 0;
      if (P.value) Ke.trigger({
        value: A,
        focus: H
      });
      else {
        const te = d().find((ce) => Rn(ce.value, A, r.by));
        te && Ee(te.ref, !0, H);
      }
    }
    function ct(A) {
      if (G.value && G.value.isConnected) {
        if (A.ctrlKey || A.metaKey || A.altKey) return;
        A.preventDefault(), A.stopPropagation(), N.value || G.value.click();
      }
    }
    function Mt(A) {
      if (M.value) {
        if (I.value = !0, P.value) me.trigger(A);
        else {
          const j = A.altKey || A.ctrlKey || A.metaKey;
          if (j && A.key === "a" && i.value) {
            const H = d(), te = H.map((we) => we.value);
            A.preventDefault(), se(te) || (S.value = [...te]);
            const ce = H.at(-1);
            ce && Ee(ce.ref);
          } else if (!j && A.key.length === 1) {
            const H = g(A.key, d());
            H && Ee(H);
          }
        }
        setTimeout(() => {
          I.value = !1;
        }, 1);
      }
    }
    function w() {
      N.value = !0;
    }
    function C() {
      Me(() => {
        N.value = !1;
      });
    }
    function O() {
      Me(() => {
        const A = new KeyboardEvent("keydown", { key: "PageUp" });
        W(A);
      });
    }
    function $(A) {
      Le();
      const j = G.value;
      j != null && j.isConnected && (B.value = j), G.value = null, o("leave", A);
    }
    async function F(A) {
      const j = A.relatedTarget || A.target;
      await Me();
      const H = _.value;
      G.value && H && !H.contains(j) && !H.contains(Pe()) && $(A);
    }
    function q(A) {
      var H, te;
      Le();
      const j = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((H = A.currentTarget) == null || H.dispatchEvent(j), o("entryFocus", j), !j.defaultPrevented)
        if (B.value) Ee(B.value);
        else {
          const ce = (te = Ne()) == null ? void 0 : te[0];
          Ee(ce);
        }
    }
    function z(A) {
      const j = d(!0).map((we) => we.ref), H = A === "next" ? j.at(-1) : j[0];
      if (!H) return !1;
      const te = Number(H.getAttribute("aria-posinset")), ce = Number(H.getAttribute("aria-setsize"));
      return A === "next" ? te === ce : te === 1;
    }
    function W(A) {
      const j = hh(A, c.value, y.value);
      if (!j) return;
      let H = Ne();
      if (G.value) {
        if (j === "last") H.reverse();
        else if (j === "prev" || j === "next") {
          j === "prev" && H.reverse();
          const te = H.indexOf(G.value), ce = a.value && te === H.length - 1;
          if (ce && P.value) {
            if (z(j)) {
              const we = j === "next" ? b.HOME : b.END;
              return me.trigger(new KeyboardEvent("keydown", {
                key: we,
                shiftKey: A.shiftKey
              }));
            }
            H = [];
          } else H = ce ? H.slice(0, 1) : H.slice(te + 1);
        }
        K(A, H[0]);
      }
      if (H.length) {
        const te = !G.value && j === "prev" ? H.length - 1 : 0;
        Ee(H[te]);
      }
      if (P.value) return me.trigger(A);
    }
    function K(A, j) {
      var te, ce, we;
      if (!(P.value || r.selectionBehavior !== "replace" || !i.value || !Array.isArray(S.value) || (A.altKey || A.ctrlKey || A.metaKey) && !A.shiftKey) && A.shiftKey) {
        const qe = d().filter((Be) => Be.ref.dataset.disabled !== "");
        let He = (te = qe.find((Be) => Be.ref === j)) == null ? void 0 : te.value;
        if (A.key === b.END ? He = (ce = qe.at(-1)) == null ? void 0 : ce.value : A.key === b.HOME && (He = (we = qe[0]) == null ? void 0 : we.value), He === void 0 || T.value === void 0) return;
        const pt = _d(qe.map((Be) => Be.value), T.value, He);
        se(pt) || (S.value = pt);
      }
    }
    function V(A, j = !0) {
      return ie(A, j, !1);
    }
    async function ie(A, j, H, te) {
      if (We && (await Me(), !(te != null && te())))
        if (P.value) ge.trigger({
          event: A,
          scroll: j,
          keepFocus: H,
          isStale: te
        });
        else {
          const ce = Ne(), we = ce.find((He) => He.dataset.state === "checked"), qe = j ? void 0 : !1;
          we ? Ee(we, j, qe) : ce.length && Ee(ce[0], j, qe);
        }
    }
    let X = !1, re = 0;
    ae(S, () => {
      var A;
      if (!I.value) {
        const j = X;
        X = !0;
        const H = j && !!r.keepFocusOnValueChange && !((A = _.value) != null && A.contains(Pe())), te = r.keepFocusOnValueChange ? ++re : void 0, ce = te === void 0 ? void 0 : () => te !== re;
        Me(() => {
          ce != null && ce() || ie(void 0, j && !H, H, ce);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: G,
      highlightItem: _e,
      highlightFirstItem: O,
      highlightSelected: V,
      getItems: d
    });
    const le = vh({
      modelValue: S,
      onValueChange: Q,
      onSelection: ye,
      multiple: i,
      max: s,
      exceedsMax: se,
      orientation: c,
      dir: y,
      disabled: u,
      highlightOnHover: l,
      loop: a,
      highlightedElement: G,
      highlight: U,
      selection: L,
      isVirtual: P,
      virtualFocusHook: ge,
      virtualKeydownHook: me,
      virtualHighlightHook: Ke,
      by: r.by,
      firstValue: T,
      selectionBehavior: f,
      focusable: M,
      onLeave: $,
      onEnter: q,
      changeHighlight: Ee,
      onKeydownEnter: ct,
      onKeydownNavigation: W,
      onKeydownTypeAhead: Mt,
      onCompositionStart: w,
      onCompositionEnd: C,
      highlightFirstItem: O
    });
    return Mo("listbox", le, r, _), (A, j) => (k(), Z(m(Ae), {
      ref_key: "primitiveElement",
      ref: x,
      as: e.as,
      "as-child": e.asChild,
      dir: m(y),
      "data-disabled": m(u) ? "" : void 0,
      onPointerleave: $,
      onFocusout: F
    }, {
      default: Y(() => [de(A.$slots, "default", Wn(Gn(m(ne)()))), m(E) && e.name ? (k(), Z(m(Pu), {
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
      ])) : Fe("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), yh = gh, bh = /* @__PURE__ */ fe({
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
    const { CollectionSlot: t } = Jn(), n = Lo(), r = su(!1, 10), o = R(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, s) => (k(), Z(m(t), null, {
      default: Y(() => [ee(m(Ae), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: o.value,
        "aria-orientation": m(n).orientation.value,
        "aria-multiselectable": !!m(n).multiple.value,
        "data-orientation": m(n).orientation.value,
        onMousedown: s[0] || (s[0] = Ft((l) => r.value = !0, ["left"])),
        onFocus: s[1] || (s[1] = (l) => {
          m(r) || m(n).onEnter(l);
        }),
        onKeydown: [
          s[2] || (s[2] = Wt((l) => {
            m(n).orientation.value === "vertical" && (l.key === "ArrowLeft" || l.key === "ArrowRight") || m(n).orientation.value === "horizontal" && (l.key === "ArrowUp" || l.key === "ArrowDown") || (l.preventDefault(), m(n).focusable.value && m(n).onKeydownNavigation(l));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          Wt(m(n).onKeydownEnter, ["enter"]),
          m(n).onKeydownTypeAhead
        ]
      }, {
        default: Y(() => [de(i.$slots, "default")]),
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
}), wh = bh, xh = /* @__PURE__ */ fe({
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
    const n = e, o = /* @__PURE__ */ xn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), i = Lo(), { primitiveElement: s, currentElement: l } = ln(), a = R(() => n.disabled || i.disabled.value || !1), c = D();
    Ha(() => {
      var y;
      return c.value = (y = i.highlightedElement.value) == null ? void 0 : y.id;
    }), De(() => {
      i.focusable.value = !1, setTimeout(() => {
        var y;
        n.autoFocus && ((y = l.value) == null || y.focus());
      }, 1);
    }), kt(() => {
      i.focusable.value = !0;
    });
    const { isComposing: u, shouldDeferInput: f, handleCompositionStart: h, handleCompositionUpdate: d, handleCompositionEnd: p } = du((y) => {
      o.value = y.target.value, i.onCompositionEnd(), i.highlightFirstItem();
    });
    function g() {
      i.onCompositionStart(), h();
    }
    function x(y) {
      f.value || (o.value = y.target.value, i.highlightFirstItem());
    }
    function _(y) {
      u.value || (y.preventDefault(), i.onKeydownNavigation(y));
    }
    function b(y) {
      u.value || i.onKeydownEnter(y);
    }
    return (y, v) => (k(), Z(m(Ae), {
      ref_key: "primitiveElement",
      ref: s,
      as: e.as,
      "as-child": e.asChild,
      value: m(o),
      disabled: a.value ? "" : void 0,
      "data-disabled": a.value ? "" : void 0,
      "aria-disabled": a.value ?? void 0,
      "aria-activedescendant": c.value,
      type: "text",
      onKeydown: [Wt(_, [
        "down",
        "up",
        "home",
        "end"
      ]), Wt(b, ["enter"])],
      onInput: x,
      onCompositionstart: g,
      onCompositionupdate: m(d),
      onCompositionend: m(p)
    }, {
      default: Y(() => [de(y.$slots, "default", { modelValue: m(o) })]),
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
}), _h = xh;
const [Yg, Ch] = /* @__PURE__ */ Xe("ListboxGroup");
var Sh = /* @__PURE__ */ fe({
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
    const t = e, n = Ch({ id: An(void 0, "reka-listbox-group") });
    return (r, o) => (k(), Z(m(Ae), xe({ role: "group" }, t, { "aria-labelledby": m(n).id }), {
      default: Y(() => [de(r.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), Eh = Sh;
const Oh = "listbox.select", [Ah, Th] = /* @__PURE__ */ Xe("ListboxItem");
var Ph = /* @__PURE__ */ fe({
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
    const n = e, r = t, o = An(void 0, "reka-listbox-item"), { CollectionItem: i } = Jn(), { forwardRef: s, currentElement: l } = Ve(), a = Lo();
    mu(a, n, l);
    const c = R(a.highlight ? sh(a.highlight, () => l.value) : () => l.value != null && l.value === a.highlightedElement.value), u = a.selection, f = u == null ? void 0 : u.createHold();
    f && zn(() => f.release());
    const h = R(() => u ? u.isSelected(n.value, f) : Zr(a.modelValue.value, n.value, a.by)), d = R(() => a.disabled.value || n.disabled);
    It(() => {
      !a.isVirtual.value && a.highlightedElement.value === l.value && (a.highlightedElement.value = null);
    });
    async function p(x) {
      if (r("select", x), x != null && x.defaultPrevented) return;
      const _ = l.value;
      _ && !d.value && x && a.onSelection(_, () => a.onValueChange(n.value));
    }
    function g(x) {
      const _ = {
        originalEvent: x,
        value: n.value
      };
      ss(Oh, p, _);
    }
    return Th({ isSelected: h }), (x, _) => (k(), Z(m(i), { value: e.value }, {
      default: Y(() => [os([
        c.value,
        h.value,
        d.value,
        m(a).focusable.value,
        ...Object.entries(x.$attrs).flat()
      ], () => ee(m(Ae), xe({ id: m(o) }, x.$attrs, {
        ref: m(s),
        role: "option",
        tabindex: m(a).focusable.value ? c.value ? "0" : "-1" : -1,
        "aria-selected": h.value,
        "aria-disabled": d.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: d.value ? "" : void 0,
        "data-disabled": d.value ? "" : void 0,
        "data-highlighted": c.value ? "" : void 0,
        "data-state": h.value ? "checked" : "unchecked",
        onClick: g,
        onKeydown: Wt(Ft(g, ["prevent"]), ["space"]),
        onPointermove: _[0] || (_[0] = () => {
          m(a).highlightedElement.value !== m(l) && m(a).highlightOnHover.value && m(a).changeHighlight(m(l), !1, !1);
        })
      }), {
        default: Y(() => [de(x.$slots, "default", { selected: h.value })]),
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
      ]), _, 1)]),
      _: 3
    }, 8, ["value"]));
  }
}), Ih = Ph, Rh = /* @__PURE__ */ fe({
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
    const { forwardRef: t } = Ve(), n = Ah();
    return (r, o) => (k(), Z(m($o), { present: e.forceMount || m(n).isSelected.value }, {
      default: Y(() => [ee(m(Ae), {
        ref: m(t),
        "aria-hidden": "true",
        "data-state": m(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: Y(() => [de(r.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Fh = Rh;
const Ru = /* @__PURE__ */ Xe("PopperRoot"), _l = /* @__PURE__ */ new Map();
function Fu(e) {
  let t = _l.get(e);
  return t || (t = /* @__PURE__ */ Xe(`PopperRoot (${e})`), _l.set(e, t)), t;
}
function ku(e) {
  return (e ? Fu(e) : Ru)[0]();
}
function kh(e, t) {
  Ru[1](e), t && Fu(t)[1](e);
}
var qh = /* @__PURE__ */ fe({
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
    const t = e, { forwardRef: n, currentElement: r } = Ve(), o = ku(t.scope);
    return ja(() => {
      o.onAnchorChange(t.reference ?? r.value);
    }), (i, s) => (k(), Z(m(Ae), {
      ref: m(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: Y(() => [de(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), Mh = qh;
const [Xg, $h] = /* @__PURE__ */ Xe("PopperContent");
function Dh(e) {
  return e !== null;
}
function Lh(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var _, b, y;
      const { placement: n, rects: r, middlewareData: o } = t, s = ((_ = o.arrow) == null ? void 0 : _.centerOffset) !== 0, l = s ? 0 : e.arrowWidth, a = s ? 0 : e.arrowHeight, [c, u] = Fi(n), f = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], h = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], d = (((b = o.arrow) == null ? void 0 : b.x) ?? 0) + l / 2, p = (((y = o.arrow) == null ? void 0 : y.y) ?? 0) + a / 2;
      let g = "", x = "";
      return c === "bottom" ? (g = s ? f : `${d}px`, x = `${-a}px`) : c === "top" ? (g = s ? f : `${d}px`, x = `${r.floating.height + a}px`) : c === "right" ? (g = `${-a}px`, x = s ? h : `${p}px`) : c === "left" && (g = `${r.floating.width + a}px`, x = s ? h : `${p}px`), { data: {
        x: g,
        y: x
      } };
    }
  };
}
function Fi(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const Bh = ["top", "right", "bottom", "left"], _n = Math.min, nn = Math.max, mo = Math.round, Hr = Math.floor, rn = (e) => ({
  x: e,
  y: e
}), Vh = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function ps(e, t, n) {
  return nn(e, _n(t, n));
}
function Ut(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Cn(e) {
  return e.split("-")[0];
}
function Zn(e) {
  return e.split("-")[1];
}
function hs(e) {
  return e === "x" ? "y" : "x";
}
function go(e) {
  return e === "y" ? "height" : "width";
}
function bt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function vs(e) {
  return hs(bt(e));
}
function Nh(e, t, n) {
  n === void 0 && (n = !1);
  const r = Zn(e), o = vs(e), i = go(o);
  let s = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (s = yo(s)), [s, yo(s)];
}
function jh(e) {
  const t = yo(e);
  return [ki(e), t, ki(t)];
}
function ki(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function Hh(e, t, n) {
  return bt(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function Kh(e, t, n, r) {
  const o = Zn(e);
  let i = Hh(e, n === "start", r);
  return o && (i = i.map((s) => s + "-" + o), t && (i = i.concat(i.map(ki)))), i;
}
function yo(e) {
  const t = Cn(e);
  return Vh[t] + e.slice(t.length);
}
function Wh(e) {
  var t, n, r, o;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (r = e.bottom) != null ? r : 0,
    left: (o = e.left) != null ? o : 0
  };
}
function qu(e) {
  return typeof e != "number" ? Wh(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function bo(e) {
  const {
    x: t,
    y: n,
    width: r,
    height: o
  } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n
  };
}
function Cl(e, t, n) {
  let {
    reference: r,
    floating: o
  } = e;
  const i = bt(t), s = vs(t), l = go(i), a = go(s), c = Cn(t), u = Zn(t), f = r[a] / 2 - o[a] / 2;
  return {
    [i]: c === "top" || c === "left" ? r[i] - o[l] : r[i] + r[l],
    [s]: r[s] + r[a] / 2 - o[a] / 2 + (u ? f * (u === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
  };
}
async function Uh(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: r,
    y: o,
    platform: i,
    rects: s,
    elements: l,
    strategy: a
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: f = "floating",
    altBoundary: h = !1,
    padding: d = 0
  } = Ut(t, e), p = qu(d), x = l[h ? f === "floating" ? "reference" : "floating" : f], _ = bo(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(x))) == null || n ? x : x.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(l.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: a
  })), b = f === "floating" ? {
    x: r,
    y: o,
    width: s.floating.width,
    height: s.floating.height
  } : s.reference, y = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(l.floating)), v = bo(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: l,
    rect: b,
    offsetParent: y,
    strategy: a
  }) : b), E = b.width ? v.width / b.width : 0, T = b.height ? v.height / b.height : 0, I = await (i.isElement == null ? void 0 : i.isElement(y)) && await (i.getScale == null ? void 0 : i.getScale(y)) || {
    x: E || T || 1,
    y: T || E || 1
  };
  return {
    top: (_.top - v.top + p.top) / I.y,
    bottom: (v.bottom - _.bottom + p.bottom) / I.y,
    left: (_.left - v.left + p.left) / I.x,
    right: (v.right - _.right + p.right) / I.x
  };
}
const zh = 50, Gh = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: o = "absolute",
    middleware: i = [],
    platform: s
  } = n, l = s.detectOverflow ? s : {
    ...s,
    detectOverflow: Uh
  }, a = await (s.isRTL == null ? void 0 : s.isRTL(t));
  let c = await s.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: u,
    y: f
  } = Cl(c, r, a), h = r, d = 0;
  const p = {};
  for (let g = 0; g < i.length; g++) {
    const x = i[g];
    if (!x)
      continue;
    const {
      name: _,
      fn: b
    } = x, {
      x: y,
      y: v,
      data: E,
      reset: T
    } = await b({
      x: u,
      y: f,
      initialPlacement: r,
      placement: h,
      strategy: o,
      middlewareData: p,
      rects: c,
      platform: l,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = y ?? u, f = v ?? f, p[_] = {
      ...p[_],
      ...E
    }, T && d < zh && (d++, typeof T == "object" && (T.placement && (h = T.placement), T.rects && (c = T.rects === !0 ? await s.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : T.rects), {
      x: u,
      y: f
    } = Cl(c, h, a)), g = -1);
  }
  return {
    x: u,
    y: f,
    placement: h,
    strategy: o,
    middlewareData: p
  };
}, Yh = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      placement: n,
      rects: r,
      platform: o,
      elements: i,
      middlewareData: s
    } = t, {
      element: l,
      padding: a = 0
    } = Ut(e, t) || {};
    if (l == null)
      return {};
    const c = qu(a), u = vs(n), f = go(u), h = await o.getDimensions(l), d = u === "y", p = d ? "top" : "left", g = d ? "bottom" : "right", x = d ? "clientHeight" : "clientWidth", _ = r.reference[f] + r.reference[u] - t[u] - r.floating[f], b = t[u] - r.reference[u], y = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l));
    let v = y ? y[x] : 0;
    (!v || !await (o.isElement == null ? void 0 : o.isElement(y))) && (v = i.floating[x] || r.floating[f]);
    const E = _ / 2 - b / 2, T = v / 2 - h[f] / 2 - 1, I = _n(c[p], T), M = _n(c[g], T), S = v - h[f] - M, L = v / 2 - h[f] / 2 + E, ne = ps(I, L, S), se = !s.arrow && Zn(n) != null && L !== ne && r.reference[f] / 2 - (L < I ? I : M) - h[f] / 2 < 0, Q = se ? L < I ? L - I : L - S : 0;
    return {
      [u]: t[u] + Q,
      data: {
        [u]: ne,
        centerOffset: L - ne - Q,
        ...se && {
          alignmentOffset: Q
        }
      },
      reset: se
    };
  }
}), Xh = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: o,
        middlewareData: i,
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
        flipAlignment: g = !0,
        ...x
      } = Ut(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const _ = Cn(o), b = bt(l), y = Cn(l) === l, v = await (a.isRTL == null ? void 0 : a.isRTL(c.floating)), E = h || (y || !g ? [yo(l)] : jh(l)), T = p !== "none";
      !h && T && E.push(...Kh(l, g, p, v));
      const I = [l, ...E], M = await a.detectOverflow(t, x), S = [];
      let L = ((r = i.flip) == null ? void 0 : r.overflows) || [];
      if (u && S.push(M[_]), f) {
        const G = Nh(o, s, v);
        S.push(M[G[0]], M[G[1]]);
      }
      if (L = [...L, {
        placement: o,
        overflows: S
      }], !S.every((G) => G <= 0)) {
        var ne, se;
        const G = (((ne = i.flip) == null ? void 0 : ne.index) || 0) + 1, U = I[G];
        if (U && (!(f === "alignment" ? b !== bt(U) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        L.every((N) => bt(N.placement) === b ? N.overflows[0] > 0 : !0)))
          return {
            data: {
              index: G,
              overflows: L
            },
            reset: {
              placement: U
            }
          };
        let B = (se = L.filter((P) => P.overflows[0] <= 0).sort((P, N) => P.overflows[1] - N.overflows[1])[0]) == null ? void 0 : se.placement;
        if (!B)
          if (d === "bestFit") {
            var Q;
            B = (Q = L.filter((P) => {
              const N = bt(P.placement);
              return !T || N === b || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              N === "y";
            }).map((P) => [P.placement, P.overflows.reduce((N, pe) => N + (pe > 0 ? pe : 0), 0)]).sort((P, N) => P[1] - N[1])[0]) == null ? void 0 : Q[0];
          } else d === "initialPlacement" && (B = l);
        if (o !== B)
          return {
            reset: {
              placement: B
            }
          };
      }
      return {};
    }
  };
};
function Jh(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Zh(e) {
  return Bh.some((t) => e[t] >= 0);
}
const Qh = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: r
      } = t, {
        strategy: o = "referenceHidden",
        ...i
      } = Ut(e, t), s = o === "escaped", l = await r.detectOverflow(t, {
        ...i,
        ...s ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), a = Jh(l, s ? n.floating : n.reference);
      return {
        data: {
          [o + "Offsets"]: a,
          [o]: Zh(a)
        }
      };
    }
  };
}, Mu = /* @__PURE__ */ new Set(["left", "top"]);
async function ev(e, t) {
  const {
    placement: n,
    platform: r,
    elements: o
  } = e, i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)), s = Cn(n), l = Zn(n), a = bt(n) === "y", c = Mu.has(s) ? -1 : 1, u = i && a ? -1 : 1, f = Ut(t, e);
  let h, d = 0, p;
  return typeof f == "number" ? h = f : (h = f.mainAxis || 0, d = f.crossAxis || 0, p = f.alignmentAxis), l && typeof p == "number" && (d = l === "end" ? p * -1 : p), a ? {
    x: d * u,
    y: h * c
  } : {
    x: h * c,
    y: d * u
  };
}
const tv = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, r;
      const {
        x: o,
        y: i,
        placement: s,
        middlewareData: l
      } = t, a = await ev(t, e);
      return s === ((n = l.offset) == null ? void 0 : n.placement) && (r = l.arrow) != null && r.alignmentOffset ? {} : {
        x: o + a.x,
        y: i + a.y,
        data: {
          ...a,
          placement: s
        }
      };
    }
  };
}, nv = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: r,
        placement: o,
        platform: i
      } = t, {
        mainAxis: s = !0,
        crossAxis: l = !1,
        limiter: a = {
          fn: (_) => {
            let {
              x: b,
              y
            } = _;
            return {
              x: b,
              y
            };
          }
        },
        ...c
      } = Ut(e, t), u = await i.detectOverflow(t, c), f = bt(o), h = hs(f);
      let d = t[h], p = t[f];
      const g = (_, b) => ps(b + u[_ === "y" ? "top" : "left"], b, b - u[_ === "y" ? "bottom" : "right"]);
      s && (d = g(h, d)), l && (p = g(f, p));
      const x = a.fn({
        ...t,
        [h]: d,
        [f]: p
      });
      return {
        ...x,
        data: {
          x: x.x - n,
          y: x.y - r,
          enabled: {
            [h]: s,
            [f]: l
          }
        }
      };
    }
  };
}, rv = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        placement: n,
        rects: r,
        middlewareData: o
      } = t, {
        offset: i = 0,
        mainAxis: s = !0,
        crossAxis: l = !0
      } = Ut(e, t), a = bt(n), c = hs(a);
      let u = t[c], f = t[a];
      const h = Ut(i, t), {
        mainAxis: d = 0,
        crossAxis: p = 0
      } = typeof h == "number" ? {
        mainAxis: h
      } : h;
      if (s) {
        const x = c === "y" ? "height" : "width", _ = r.reference[c] - r.floating[x] + d, b = r.reference[c] + r.reference[x] - d;
        u < _ ? u = _ : u > b && (u = b);
      }
      if (l) {
        var g;
        const x = c === "y" ? "width" : "height", _ = Mu.has(Cn(n)), b = ((g = o.offset) == null ? void 0 : g[a]) || 0, y = r.reference[a] - r.floating[x] + (_ ? b : p), v = r.reference[a] + r.reference[x] + (_ ? -p : b);
        f < y ? f = y : f > v && (f = v);
      }
      return {
        [c]: u,
        [a]: f
      };
    }
  };
}, ov = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: r,
        platform: o,
        elements: i
      } = t, {
        apply: s = () => {
        },
        ...l
      } = Ut(e, t), a = await o.detectOverflow(t, l), c = Cn(n), u = Zn(n), f = bt(n) === "y", {
        width: h,
        height: d
      } = r.floating;
      let p, g;
      f ? (p = c, g = u === (await (o.isRTL == null ? void 0 : o.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (g = c, p = u === "end" ? "top" : "bottom");
      const x = d - a.top - a.bottom, _ = h - a.left - a.right, b = _n(d - a[p], x), y = _n(h - a[g], _), v = t.middlewareData.shift, E = !v;
      let T = b, I = y;
      v != null && v.enabled.x && (I = _), v != null && v.enabled.y && (T = x), E && !u && (f ? I = h - 2 * nn(a.left, a.right) : T = d - 2 * nn(a.top, a.bottom)), await s({
        ...t,
        availableWidth: I,
        availableHeight: T
      });
      const M = await o.getDimensions(i.floating);
      return h !== M.width || d !== M.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Bo() {
  return typeof window < "u";
}
function Qn(e) {
  return ms(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function ut(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function qt(e) {
  var t;
  return (t = (ms(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function ms(e) {
  return Bo() ? e instanceof Node || e instanceof ut(e).Node : !1;
}
function gt(e) {
  return Bo() ? e instanceof Element || e instanceof ut(e).Element : !1;
}
function un(e) {
  return Bo() ? e instanceof HTMLElement || e instanceof ut(e).HTMLElement : !1;
}
function Sl(e) {
  return !Bo() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof ut(e).ShadowRoot;
}
function Vo(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: o
  } = Ct(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && o !== "inline" && o !== "contents";
}
function iv(e) {
  return /^(table|td|th)$/.test(Qn(e));
}
const ii = [":popover-open", ":modal"];
function No(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < ii.length; )
    try {
      if (e.matches(ii[t]))
        return !0;
      t++;
    } catch {
      ii.splice(t, 1);
    }
  return !1;
}
const sv = /transform|translate|scale|rotate|perspective|filter/, lv = /paint|layout|strict|content/, pn = (e) => !!e && e !== "none";
let si;
function gs(e) {
  const t = gt(e) ? Ct(e) : e;
  return pn(t.transform) || pn(t.translate) || pn(t.scale) || pn(t.rotate) || pn(t.perspective) || !ys() && (pn(t.backdropFilter) || pn(t.filter)) || sv.test(t.willChange || "") || lv.test(t.contain || "");
}
function av(e) {
  let t = Sn(e);
  for (; un(t) && !jn(t); ) {
    if (gs(t))
      return t;
    if (No(t))
      return null;
    t = Sn(t);
  }
  return null;
}
function ys() {
  return si == null && (si = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), si;
}
function jn(e) {
  return /^(html|body|#document)$/.test(Qn(e));
}
function Ct(e) {
  return ut(e).getComputedStyle(e);
}
function bs(e) {
  return gt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Sn(e) {
  if (Qn(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Sl(e) && e.host || // Fallback.
    qt(e)
  );
  return Sl(t) ? t.host : t;
}
function $u(e) {
  const t = Sn(e);
  return jn(t) ? (e.ownerDocument || e).body || qt(e) : un(t) && Vo(t) ? t : $u(t);
}
function Hn(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = $u(e), i = o === ((r = e.ownerDocument) == null ? void 0 : r.body) || o === qt(e), s = ut(o);
  if (i) {
    const l = qi(s);
    return t.concat(
      s,
      s.visualViewport || [],
      // A template content document has neither a body nor a document element.
      o && Vo(o) ? o : [],
      l && n ? Hn(l) : []
    );
  } else
    return t.concat(o, Hn(o, [], n));
}
function qi(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Du(e) {
  const t = Ct(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const o = un(e), i = o ? e.offsetWidth : n, s = o ? e.offsetHeight : r, l = mo(n) !== i || mo(r) !== s;
  return l && (n = i, r = s), {
    width: n,
    height: r,
    $: l
  };
}
function ws(e) {
  return gt(e) ? e : e.contextElement;
}
function Ar(e) {
  const t = ws(e);
  if (!un(t))
    return rn(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: o,
    $: i
  } = Du(t), s = (i ? mo(n.width) : n.width) / r, l = (i ? mo(n.height) : n.height) / o;
  return {
    x: s && Number.isFinite(s) ? s : 1,
    y: l && Number.isFinite(l) ? l : 1
  };
}
const uv = /* @__PURE__ */ rn(0);
function Lu(e) {
  const t = ut(e);
  return !ys() || !t.visualViewport ? uv : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function cv(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === ut(e);
}
function Tr(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), i = ws(e), s = t && (!r || gt(r)) ? Ar(r || e) : rn(1), l = cv(i, n, r) ? Lu(i) : rn(0);
  let a = (o.left + l.x) / s.x, c = (o.top + l.y) / s.y, u = o.width / s.x, f = o.height / s.y;
  if (i && r) {
    const h = ut(i), d = gt(r) ? ut(r) : r;
    let p = h, g = qi(p);
    for (; g && d !== p; ) {
      const x = Ar(g), _ = g.getBoundingClientRect(), b = Ct(g), y = _.left + (g.clientLeft + parseFloat(b.paddingLeft)) * x.x, v = _.top + (g.clientTop + parseFloat(b.paddingTop)) * x.y;
      a *= x.x, c *= x.y, u *= x.x, f *= x.y, a += y, c += v, p = ut(g), g = qi(p);
    }
  }
  return bo({
    width: u,
    height: f,
    x: a,
    y: c
  });
}
function wo(e) {
  return e.currentCSSZoom || 1;
}
function jo(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function Bu(e, t) {
  const n = e.getBoundingClientRect(), r = n.left + t.scrollLeft - jo(e, n), o = n.top + t.scrollTop;
  return {
    x: r,
    y: o
  };
}
function fv(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: r,
    strategy: o
  } = e;
  const i = o === "fixed", s = qt(r);
  if (r === s)
    return n;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, a = rn(1), c = 0, u = 0;
  const f = un(r);
  if ((f || !i) && ((Qn(r) !== "body" || Vo(s)) && (l = bs(r)), f)) {
    const d = Tr(r);
    a = Ar(r), c = d.x + r.clientLeft * a.x, u = d.y + r.clientTop * a.y;
  }
  const h = !f && !i ? Bu(s, l) : rn(0);
  return !gt(r) && t && (a = rn(wo(t.floating))), {
    width: n.width * a.x,
    height: n.height * a.y,
    x: n.x * a.x - l.scrollLeft * (f ? a.x : 1) + c + h.x,
    y: n.y * a.y - l.scrollTop * (f ? a.y : 1) + u + h.y
  };
}
function dv(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function pv(e) {
  const t = bs(e), n = e.ownerDocument.body || e, r = nn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), o = nn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + jo(e);
  const s = -t.scrollTop;
  return Ct(n).direction === "rtl" && (i += nn(e.clientWidth, n.clientWidth) - r), {
    width: r,
    height: o,
    x: i,
    y: s
  };
}
const hv = 25;
function vv(e, t, n) {
  n === void 0 && (n = "viewport");
  const r = n === "layoutViewport", o = ut(e), i = qt(e), s = o.visualViewport;
  let l = i.clientWidth, a = i.clientHeight, c = 0, u = 0;
  if (s) {
    const p = !ys() || t === "fixed";
    r ? p || (c = -s.offsetLeft, u = -s.offsetTop) : (l = s.width, a = s.height, p && (c = s.offsetLeft, u = s.offsetTop));
  }
  const f = i.getBoundingClientRect(), h = jo(i, f), d = o.document.compatMode === "BackCompat" ? l - i.clientWidth : i.clientWidth - i.offsetWidth * wo(i);
  if (h <= 0 && d > 0 && d / wo(i.ownerDocument.body || i) <= hv) {
    const p = Ct(i).scrollbarGutter;
    p && p !== "auto" && (l -= d);
  }
  return {
    width: l,
    height: a,
    x: c,
    y: u
  };
}
function mv(e, t) {
  const n = Tr(e, !0, t === "fixed"), r = n.top + e.clientTop, o = n.left + e.clientLeft, i = Ar(e), s = e.clientWidth * i.x, l = e.clientHeight * i.y, a = o * i.x, c = r * i.y;
  return {
    width: s,
    height: l,
    x: a,
    y: c
  };
}
function El(e, t, n) {
  let r;
  if (t === "viewport" || t === "layoutViewport")
    r = vv(e, n, t);
  else if (t === "document")
    r = pv(qt(e));
  else if (gt(t))
    r = mv(t, n);
  else {
    const o = Lu(e);
    r = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return bo(r);
}
function gv(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = Hn(e, [], !1).filter((l) => gt(l) && !jn(l)), o = null;
  const i = Ct(e).position === "fixed";
  let s = i ? Sn(e) : e;
  for (; gt(s) && !jn(s); ) {
    const l = Ct(s), a = gs(s), c = o ? o.position : i ? "fixed" : "";
    if (!a && (c === "fixed" || c === "absolute" && l.position === "static") ? r = r.filter((f) => f !== s) : o = l, No(s)) {
      const f = Hn(s, [], !1);
      r = r.filter((h) => !f.includes(h));
      break;
    }
    s = Sn(s);
  }
  return t.set(e, r), r;
}
function yv(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: o
  } = e;
  const s = [...n === "clippingAncestors" ? No(t) ? [] : gv(t, this._c) : [].concat(n), r], l = El(t, s[0], o);
  let a = l.top, c = l.right, u = l.bottom, f = l.left;
  for (let h = 1; h < s.length; h++) {
    const d = El(t, s[h], o);
    a = nn(d.top, a), c = _n(d.right, c), u = _n(d.bottom, u), f = nn(d.left, f);
  }
  return {
    width: c - f,
    height: u - a,
    x: f,
    y: a
  };
}
function bv(e) {
  const {
    width: t,
    height: n
  } = Du(e);
  return {
    width: t,
    height: n
  };
}
function wv(e, t, n, r) {
  const o = un(t), i = qt(t), s = n === "fixed", l = Tr(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((o || !s) && ((Qn(t) !== "body" || Vo(i)) && (a = bs(t)), o)) {
    const d = Tr(t, !0, s, t);
    c = d.x + t.clientLeft, u = d.y + t.clientTop;
  }
  o || (c = jo(i));
  const f = !o && !s ? Bu(i, a) : rn(0), h = gt(t) ? 1 : wo(r);
  return {
    x: (l.left + a.scrollLeft - c - f.x) / h,
    y: (l.top + a.scrollTop - u - f.y) / h,
    width: l.width / h,
    height: l.height / h
  };
}
function li(e) {
  return Ct(e).position === "static";
}
function Ol(e, t) {
  if (!un(e) || Ct(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return qt(e) === n && (n = n.ownerDocument.body), n;
}
function Vu(e, t) {
  const n = ut(e);
  if (No(e))
    return n;
  if (!un(e)) {
    let o = Sn(e);
    for (; o && !jn(o); ) {
      if (gt(o) && !li(o))
        return o;
      o = Sn(o);
    }
    return n;
  }
  let r = Ol(e, t);
  for (; r && iv(r) && li(r); )
    r = Ol(r, t);
  return r && jn(r) && li(r) && !gs(r) ? n : r || av(e) || n;
}
const xv = async function(e) {
  const t = this.getOffsetParent || Vu, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: wv(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function _v(e) {
  return Ct(e).direction === "rtl";
}
const Cv = {
  convertOffsetParentRelativeRectToViewportRelativeRect: fv,
  getDocumentElement: qt,
  getClippingRect: yv,
  getOffsetParent: Vu,
  getElementRects: xv,
  getClientRects: dv,
  getDimensions: bv,
  getScale: Ar,
  isElement: gt,
  isRTL: _v
};
function Nu(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Sv(e, t, n) {
  let r = null, o;
  const i = qt(e);
  function s() {
    var u;
    clearTimeout(o), (u = r) == null || u.disconnect(), r = null;
  }
  function l(u, f) {
    u === void 0 && (u = !1), f === void 0 && (f = 1), s();
    const h = e.getBoundingClientRect(), {
      left: d,
      top: p,
      width: g,
      height: x
    } = h;
    if (u || t(), !g || !x)
      return;
    const _ = Hr(p), b = Hr(i.clientWidth - (d + g)), y = Hr(i.clientHeight - (p + x)), v = Hr(d), T = {
      rootMargin: -_ + "px " + -b + "px " + -y + "px " + -v + "px",
      threshold: ps(0, f, 1) || 1
    };
    let I = !0;
    function M(S) {
      const L = S[0].intersectionRatio;
      if (!Nu(h, e.getBoundingClientRect()))
        return l();
      if (L !== f) {
        if (!I)
          return l();
        L ? l(!1, L) : o = setTimeout(() => {
          l(!1, 1e-7);
        }, 1e3);
      }
      I = !1;
    }
    try {
      r = new IntersectionObserver(M, {
        ...T,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(M, T);
    }
    r.observe(e);
  }
  const a = ut(e), c = () => l(n);
  return a.addEventListener("resize", c), l(!0), () => {
    a.removeEventListener("resize", c), s();
  };
}
function Ev(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: i = !0,
    elementResize: s = typeof ResizeObserver == "function",
    layoutShift: l = typeof IntersectionObserver == "function",
    animationFrame: a = !1
  } = r, c = ws(e), u = o || i ? [...c ? Hn(c) : [], ...t ? Hn(t) : []] : [];
  u.forEach((E) => {
    o && E.addEventListener("scroll", n), i && E.addEventListener("resize", n);
  });
  const f = c && l ? Sv(c, n, i) : null;
  let h = -1, d = null, p = -1, g = -1, x = !1;
  s && (d = new ResizeObserver((E) => {
    let T = !1, I = !1;
    E.forEach((M) => {
      let {
        target: S,
        contentRect: L
      } = M;
      if (S !== t) {
        T = !0, I = !0;
        return;
      }
      x && (x = !1, T = !0);
      const {
        width: ne,
        height: se
      } = L;
      (ne !== p || se !== g) && (T = !0), p = ne, g = se;
    }), T && (d && t && (d.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var M;
      (M = d) == null || M.observe(t);
    }), x = I), n());
  }), c && !a && d.observe(c), t && d.observe(t));
  let _, b = null, y = !1;
  a && v();
  function v() {
    const E = Tr(e);
    b && !Nu(b, E) && n(), b = E, y || (_ = requestAnimationFrame(v));
  }
  return n(), () => {
    var E;
    u.forEach((T) => {
      o && T.removeEventListener("scroll", n), i && T.removeEventListener("resize", n);
    }), f == null || f(), (E = d) == null || E.disconnect(), d = null, a && (y = !0, cancelAnimationFrame(_));
  };
}
const Ov = tv, Av = nv, Al = Xh, Tv = ov, Pv = Qh, Iv = Yh, Rv = rv, Fv = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), o = n ?? {}, i = {
    ...Cv,
    ...o.platform,
    _c: r
  };
  return Gh(e, t, {
    ...o,
    platform: i
  });
};
function kv(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Mi(e) {
  if (kv(e)) {
    const t = e.$el;
    return ms(t) && Qn(t) === "#comment" ? null : t;
  }
  return e;
}
function qv(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Mi(ke(e.element));
      return n == null ? {} : Iv({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function ju(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Tl(e, t) {
  const n = ju(e);
  return Math.round(t * n) / n;
}
function Mv(e, t, n) {
  n === void 0 && (n = {});
  const r = n.whileElementsMounted, o = R(() => {
    var I;
    return (I = ke(n.open)) != null ? I : !0;
  }), i = R(() => ke(n.middleware)), s = R(() => {
    var I;
    return (I = ke(n.placement)) != null ? I : "bottom";
  }), l = R(() => {
    var I;
    return (I = ke(n.strategy)) != null ? I : "absolute";
  }), a = R(() => {
    var I;
    return (I = ke(n.transform)) != null ? I : !0;
  }), c = R(() => Mi(e.value)), u = R(() => Mi(t.value)), f = D(0), h = D(0), d = D(l.value), p = D(s.value), g = et({}), x = D(!1), _ = R(() => {
    const I = {
      position: d.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return I;
    const M = Tl(u.value, f.value), S = Tl(u.value, h.value);
    return a.value ? {
      ...I,
      transform: "translate(" + M + "px, " + S + "px)",
      ...ju(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: d.value,
      left: M + "px",
      top: S + "px"
    };
  });
  let b;
  function y() {
    if (c.value == null || u.value == null)
      return;
    const I = o.value;
    Fv(c.value, u.value, {
      middleware: i.value,
      placement: s.value,
      strategy: l.value
    }).then((M) => {
      f.value = M.x, h.value = M.y, d.value = M.strategy, p.value = M.placement, g.value = M.middlewareData, x.value = I !== !1;
    });
  }
  function v() {
    typeof b == "function" && (b(), b = void 0);
  }
  function E() {
    if (v(), r === void 0) {
      y();
      return;
    }
    if (c.value != null && u.value != null) {
      b = r(c.value, u.value, y);
      return;
    }
  }
  function T() {
    o.value || (x.value = !1);
  }
  return ae([i, s, l, o], y, {
    flush: "sync"
  }), ae([c, u], E, {
    flush: "sync"
  }), ae(o, T, {
    flush: "sync"
  }), Un() && zn(v), {
    x: Xt(f),
    y: Xt(h),
    strategy: Xt(d),
    placement: Xt(p),
    middlewareData: Xt(g),
    isPositioned: Xt(x),
    floatingStyles: _,
    update: y
  };
}
const $v = ["dir"], Dv = {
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
var Lv = /* @__PURE__ */ fe({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ nf({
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
    ...Dv
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = ku(n.scope), { forwardRef: i, currentElement: s } = Ve(), l = as(R(() => n.dir)), a = D(), c = D(), { width: u, height: f } = Cp(c), h = R(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), d = R(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), p = R(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), g = R(() => ({
      padding: d.value,
      boundary: p.value.filter(Dh),
      altBoundary: p.value.length > 0
    })), x = R(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), _ = R(() => [
      Ov({
        mainAxis: n.sideOffset + f.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && Al({
        ...g.value,
        ...x.value
      }),
      n.avoidCollisions && Av({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? Rv() : void 0,
        ...g.value
      }),
      !n.prioritizePosition && n.avoidCollisions && Al({
        ...g.value,
        ...x.value
      }),
      Tv({
        ...g.value,
        apply: ({ elements: J, rects: ge, availableWidth: me, availableHeight: Ke }) => {
          const { width: Ne, height: Ee } = ge.reference, Le = J.floating.style;
          Le.setProperty("--reka-popper-available-width", `${me}px`), Le.setProperty("--reka-popper-available-height", `${Ke}px`), Le.setProperty("--reka-popper-anchor-width", `${Ne}px`), Le.setProperty("--reka-popper-anchor-height", `${Ee}px`);
        }
      }),
      c.value && qv({
        element: c.value,
        padding: n.arrowPadding
      }),
      Lh({
        arrowWidth: u.value,
        arrowHeight: f.value,
        dir: l.value
      }),
      n.hideWhenDetached && Pv({
        strategy: "referenceHidden",
        ...g.value
      })
    ]), b = D(!1);
    Ji(() => b.value = !0), Xi(() => b.value = !1);
    const y = R(() => n.present && !b.value ? n.reference ?? o.anchor.value : void 0), { floatingStyles: v, placement: E, isPositioned: T, middlewareData: I } = Mv(y, a, {
      strategy: n.positionStrategy,
      placement: h,
      whileElementsMounted: (...J) => Ev(...J, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: _
    }), M = R(() => Fi(E.value)[0]), S = R(() => Fi(E.value)[1]);
    ja(() => {
      T.value && r("placed");
    });
    const L = R(() => {
      var ge;
      const J = ((ge = I.value.arrow) == null ? void 0 : ge.centerOffset) !== 0;
      return n.hideShiftedArrow && J;
    });
    _t(() => {
      s.value && a.value && (a.value.style.zIndex = window.getComputedStyle(s.value).zIndex);
    });
    const ne = R(() => v.value.position), se = R(() => v.value.left), Q = R(() => v.value.top), G = R(() => T.value ? v.value.transform : "translate(0, -200%)"), U = R(() => v.value.willChange), B = R(() => {
      var J, ge;
      return [(J = I.value.transformOrigin) == null ? void 0 : J.x, (ge = I.value.transformOrigin) == null ? void 0 : ge.y].join(" ");
    }), P = R(() => {
      var J;
      return !!((J = I.value.hide) != null && J.referenceHidden);
    }), N = R(() => {
      var J;
      return ((J = I.value.arrow) == null ? void 0 : J.x) ?? 0;
    }), pe = R(() => {
      var J;
      return ((J = I.value.arrow) == null ? void 0 : J.y) ?? 0;
    });
    return $h({
      placedSide: M,
      onArrowChange: (J) => c.value = J,
      arrowX: N,
      arrowY: pe,
      shouldHideArrow: L
    }), (J, ge) => (k(), he("div", {
      ref_key: "floatingRef",
      ref: a,
      "data-reka-popper-content-wrapper": "",
      dir: m(l),
      style: En({
        position: ne.value,
        left: se.value,
        top: Q.value,
        transform: G.value,
        ...U.value && { willChange: U.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": B.value,
        ...P.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? os([
      n.asChild,
      n.as,
      M.value,
      S.value,
      m(l),
      m(T),
      ...Object.values(J.$attrs),
      ...n.memoDependencies
    ], () => (k(), Z(m(Ae), xe({
      key: 0,
      ref: m(i)
    }, J.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": M.value,
      "data-align": S.value,
      dir: m(l),
      style: { animation: m(T) ? void 0 : "none" }
    }), {
      default: Y(() => [de(J.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), ge, 0) : (k(), Z(m(Ae), xe({
      key: 1,
      ref: m(i)
    }, J.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": M.value,
      "data-align": S.value,
      dir: m(l),
      style: { animation: m(T) ? void 0 : "none" }
    }), {
      default: Y(() => [de(J.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, $v));
  }
}), Bv = Lv, Vv = /* @__PURE__ */ fe({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = D();
    return kh({
      anchor: n,
      onAnchorChange: (r) => n.value = r
    }, t.scope), (r, o) => de(r.$slots, "default");
  }
}), Nv = Vv;
function jv(e) {
  const t = D("inline"), n = D(!1), r = D(), o = R(() => t.value === "popper" && !n.value);
  let i;
  Iu({
    suppressHighlightScroll: o,
    onHighlightScrollRequest(c) {
      i = c;
    }
  });
  function s(c, u) {
    (r.value !== c || t.value !== u) && (n.value = !1, i = void 0), r.value = c, t.value = u;
  }
  function l(c) {
    if (r.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = i;
    i = void 0, e.value && (u == null || u());
  }
  function a(c) {
    r.value === c && (r.value = void 0, t.value = "inline", n.value = !1, i = void 0);
  }
  return {
    onContentPositionChange: s,
    onContentPlaced: l,
    onContentUnmount: a
  };
}
const [Tn, Hv] = /* @__PURE__ */ Xe("ComboboxRoot");
var Kv = /* @__PURE__ */ fe({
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
    var Ne, Ee, Le;
    const r = e, o = n, { primitiveElement: i, currentElement: s } = ln(), { multiple: l, disabled: a, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: f, openOnClick: h, dir: d, resetModelValueOnClear: p, highlightOnHover: g, loop: x, unmountOnHide: _ } = On(r), b = as(d), y = /* @__PURE__ */ xn(r, "modelValue", o, {
      defaultValue: r.defaultValue ?? (l.value ? [] : void 0),
      passive: r.modelValue === void 0,
      deep: !0
    }), v = /* @__PURE__ */ xn(r, "open", o, {
      defaultValue: r.defaultOpen,
      passive: r.open === void 0
    }), E = xu({
      open: () => v.value,
      modelValue: () => y.value
    });
    let T = !1;
    async function I(ve) {
      var ye, _e;
      T = ve, v.value = ve, pe.value = "", ve ? (await Me(), T = !1, (ye = i.value) == null || ye.highlightSelected(), S.value = !0, se.value && ((_e = ne.value) == null || _e.focus())) : (S.value = !1, setTimeout(() => {
        !ve && r.resetSearchTermOnBlur && M.trigger();
      }, 1));
    }
    const M = /* @__PURE__ */ Xr(), S = D(!1), L = D(!1), ne = D(), se = D(!0), Q = D(), G = R(() => {
      var ve;
      return ((ve = i.value) == null ? void 0 : ve.highlightedElement) ?? void 0;
    }), U = jv(v);
    ae([v, G], ([ve], [ye]) => {
      const _e = i.value;
      _e && (ve ? !ye && !T && !G.value && _e.getItems().length && _e.highlightSelected() : G.value && (_e.highlightedElement = null));
    });
    const B = D(/* @__PURE__ */ new Map()), P = D(/* @__PURE__ */ new Map()), { contains: N } = lp({ sensitivity: "base" }), pe = D(""), J = R((ve) => {
      if (!pe.value || r.ignoreFilter || L.value) return {
        count: B.value.size,
        items: (ve == null ? void 0 : ve.items) ?? /* @__PURE__ */ new Map(),
        groups: (ve == null ? void 0 : ve.groups) ?? new Set(P.value.keys())
      };
      let ye = 0;
      const _e = /* @__PURE__ */ new Map(), ct = /* @__PURE__ */ new Set();
      for (const [Mt, w] of B.value) {
        const C = N(w, pe.value);
        _e.set(Mt, C ? 1 : 0), C && ye++;
      }
      for (const [Mt, w] of P.value) for (const C of w) if (_e.get(C) > 0) {
        ct.add(Mt);
        break;
      }
      return {
        count: ye,
        items: _e,
        groups: ct
      };
    });
    function ge() {
      const ve = r.clearValue ? r.clearValue() : null;
      return l.value ? Array.isArray(ve) ? ve : [] : ve;
    }
    const me = Ue();
    De(() => {
      var ve, ye, _e;
      me != null && me.exposed && (me.exposed.highlightItem = (ve = i.value) == null ? void 0 : ve.highlightItem, me.exposed.highlightFirstItem = (ye = i.value) == null ? void 0 : ye.highlightFirstItem, me.exposed.highlightSelected = (_e = i.value) == null ? void 0 : _e.highlightSelected);
    }), t({
      filtered: J,
      highlightedElement: G,
      highlightItem: (Ne = i.value) == null ? void 0 : Ne.highlightItem,
      highlightFirstItem: (Ee = i.value) == null ? void 0 : Ee.highlightFirstItem,
      highlightSelected: (Le = i.value) == null ? void 0 : Le.highlightSelected
    });
    const Ke = Hv(Ep({
      modelValue: y,
      multiple: l,
      disabled: a,
      open: v,
      onOpenChange: I,
      ...U,
      contentId: "",
      isUserInputted: S,
      isVirtual: L,
      inputElement: ne,
      highlightedElement: G,
      onInputElementChange: (ve) => ne.value = ve,
      focusInputOnOpen: se,
      triggerElement: Q,
      onTriggerElementChange: (ve) => Q.value = ve,
      parentElement: s,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: M.on,
      allItems: B,
      allGroups: P,
      filterSearch: pe,
      filterState: J,
      ignoreFilter: c,
      openOnFocus: f,
      openOnClick: h,
      resetModelValueOnClear: p,
      getClearValue: ge,
      unmountOnHide: _
    }, ["contentId"]));
    return Mo("combobox", Ke, r, s), (ve, ye) => (k(), Z(m(Nv), { scope: "combobox" }, {
      default: Y(() => [ee(m(yh), xe({
        ref_key: "primitiveElement",
        ref: i
      }, ve.$attrs, {
        modelValue: m(y),
        "onUpdate:modelValue": ye[0] || (ye[0] = (_e) => je(y) ? y.value = _e : null),
        style: { pointerEvents: m(v) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: m(b),
        multiple: m(l),
        max: r.max,
        name: e.name,
        required: e.required,
        disabled: m(a),
        "highlight-on-hover": m(g),
        loop: m(x),
        by: r.by,
        onInvalid: ye[1] || (ye[1] = (_e) => o("invalid", _e)),
        onHighlight: ye[2] || (ye[2] = (_e) => o("highlight", _e))
      }), {
        default: Y(() => [de(ve.$slots, "default", Wn(Gn(m(E)())))]),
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
}), Wv = Kv, Uv = /* @__PURE__ */ fe({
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
    const { forwardRef: t } = Ve();
    return (n, r) => (k(), Z(m(Mh), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: Y(() => [ee(m(Ae), xe({
        ref: m(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: Y(() => [de(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), zv = Uv;
const [Jg, Gv] = /* @__PURE__ */ Xe("ComboboxContent");
var Yv = /* @__PURE__ */ fe({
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
    const n = e, r = t, { position: o } = On(n), i = Tn(), s = Symbol("ComboboxContent");
    ae(o, (b) => i.onContentPositionChange(s, b), { immediate: !0 });
    const l = R(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: a, currentElement: c } = Ve();
    Ap(i, c), Pp(i, c);
    const u = Jd(n.present && n.bodyLock);
    ae([() => n.present, () => n.bodyLock], ([b, y]) => u.value = b && y), ap();
    const f = R(() => {
      if (n.position === "popper") {
        const { present: b, layerPresent: y, ...v } = n;
        return v;
      } else return {};
    }), h = vu(f), d = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    Gv({ position: o });
    const p = D(!1);
    De(() => {
      var b;
      i.inputElement.value && (p.value = ((b = c.value) == null ? void 0 : b.contains(i.inputElement.value)) ?? !1, n.present && p.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), ae(() => n.present, async (b, y) => {
      var E, T;
      if (b) {
        !y && p.value && (await Me(), n.present && i.focusInputOnOpen.value && ((E = i.inputElement.value) == null || E.focus()));
        return;
      }
      if (!y) return;
      const v = Pe();
      !v || !((T = c.value) != null && T.contains(v)) || (await Me(), yt(i.triggerElement.value));
    }), kt(() => {
      i.onContentUnmount(s);
      const b = Pe();
      p.value && (!b || b === document.body) && yt(i.triggerElement.value);
    });
    function g(b) {
      var E, T;
      if ((E = i.parentElement.value) != null && E.contains(b)) return !0;
      const y = b instanceof Element ? b.closest("label") : null, v = y == null ? void 0 : y.control;
      return !!v && !!((T = i.parentElement.value) != null && T.contains(v));
    }
    const x = [], _ = { placed: () => i.onContentPlaced(s) };
    return (b, y) => (k(), Z(m(wh), { "as-child": "" }, {
      default: Y(() => [ee(m(Xp), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: y[5] || (y[5] = Ft(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: y[6] || (y[6] = Ft(() => {
        }, ["prevent"]))
      }, {
        default: Y(() => [ee(m(Kp), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: y[0] || (y[0] = (v) => m(i).onOpenChange(!1)),
          onFocusOutside: y[1] || (y[1] = (v) => {
            g(v.target) && v.preventDefault(), r("focusOutside", v);
          }),
          onInteractOutside: y[2] || (y[2] = (v) => r("interactOutside", v)),
          onEscapeKeyDown: y[3] || (y[3] = (v) => r("escapeKeyDown", v)),
          onPointerDownOutside: y[4] || (y[4] = (v) => {
            g(v.target) && v.preventDefault(), r("pointerDownOutside", v);
          })
        }, {
          default: Y(() => [(k(), Z(Ta(m(o) === "popper" ? m(Bv) : m(Ae)), xe({
            ...b.$attrs,
            ...m(h)
          }, {
            id: m(i).contentId,
            ref: m(a),
            scope: m(o) === "popper" ? "combobox" : void 0,
            "memo-dependencies": m(o) === "popper" ? x : void 0,
            "data-state": m(i).open.value ? "open" : "closed",
            "data-empty": l.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && l.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...m(o) === "popper" ? d : {}
            }
          }, Qc(m(o) === "popper" ? _ : {})), {
            default: Y(() => [de(b.$slots, "default")]),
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
}), Xv = Yv, Jv = /* @__PURE__ */ fe({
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
    const n = e, o = mp(n, t), { forwardRef: i } = Ve(), s = Tn();
    mu(s, Zi(), void 0, "content"), s.contentId || (s.contentId = An(void 0, "reka-combobox-content"));
    const l = R(() => s.open.value || !!n.forceMount);
    return (a, c) => (k(), Z(m($o), {
      present: e.forceMount || m(s).open.value,
      "force-mount": e.forceMount || !m(s).unmountOnHide.value
    }, {
      default: Y(({ present: u }) => [lr(ee(Xv, xe({
        ...m(o),
        ...a.$attrs
      }, {
        ref: m(i),
        present: m(s).unmountOnHide.value || u,
        "layer-present": (m(s).unmountOnHide.value || u) && l.value
      }), {
        default: Y(() => [de(a.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[tu, m(s).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), Zv = Jv;
const [Hu, Qv] = /* @__PURE__ */ Xe("ComboboxGroup");
var em = /* @__PURE__ */ fe({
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
    const t = e, n = An(void 0, "reka-combobox-group"), r = Tn(), o = R(() => r.ignoreFilter.value ? !0 : r.filterSearch.value ? r.filterState.value.groups.has(n) : !0), i = Qv({
      id: n,
      labelId: ""
    });
    return De(() => {
      r.allGroups.value.has(n) || r.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), kt(() => {
      r.allGroups.value.delete(n);
    }), (s, l) => (k(), Z(m(Eh), xe({
      id: m(n),
      "aria-labelledby": m(i).labelId
    }, t, { hidden: o.value ? void 0 : !0 }), {
      default: Y(() => [de(s.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), tm = em, nm = /* @__PURE__ */ fe({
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
    const n = e, r = t, o = Tn(), i = wu(o), s = Lo(), { primitiveElement: l, currentElement: a } = ln(), c = /* @__PURE__ */ xn(n, "modelValue", r, { passive: n.modelValue === void 0 });
    ae(() => n.focusOnOpen, (S) => o.focusInputOnOpen.value = S, { immediate: !0 }), De(() => {
      a.value && o.onInputElementChange(a.value);
    });
    let u;
    const { isComposing: f, shouldDeferInput: h, handleCompositionStart: d, handleCompositionUpdate: p, handleCompositionEnd: g } = du((S) => {
      const L = S.target;
      L && (S.data !== "" || L.value !== u) && _(L.value);
    });
    function x(S) {
      f.value || (S.preventDefault(), o.open.value || o.onOpenChange(!0));
    }
    function _(S) {
      u = void 0, o.open.value ? o.filterSearch.value = S : (o.onOpenChange(!0), Me(() => {
        S && (o.filterSearch.value = S, s.highlightFirstItem());
      }));
    }
    function b(S) {
      h.value || _(S.target.value);
    }
    function y() {
      o.openOnFocus.value && !o.open.value && o.onOpenChange(!0);
    }
    function v(S) {
      var Q, G;
      if (!o.open.value) return;
      const L = S.relatedTarget;
      if (!L) return;
      const ne = (Q = o.parentElement.value) == null ? void 0 : Q.contains(L), se = (G = document.getElementById(o.contentId)) == null ? void 0 : G.contains(L);
      !ne && !se && requestAnimationFrame(() => {
        var P, N;
        if (!o.open.value) return;
        const U = document.activeElement;
        !((P = o.parentElement.value) != null && P.contains(U)) && !((N = document.getElementById(o.contentId)) != null && N.contains(U)) && o.onOpenChange(!1);
      });
    }
    function E() {
      o.openOnClick.value && !o.open.value && o.onOpenChange(!0);
    }
    function T() {
      const S = o.modelValue.value;
      return n.displayValue ? n.displayValue(S) : !o.multiple.value && S != null && typeof S != "object" ? S.toString() : "";
    }
    const I = R(() => {
      if (o.resetSearchTermOnSelect.value && !o.isUserInputted.value) return T();
    });
    function M(S = T()) {
      u = S, c.value = S, Me(() => {
        c.value = c.value;
      });
    }
    return o.onResetSearchTerm(() => {
      M();
    }), ae(o.modelValue, () => {
      !f.value && I.value !== void 0 && M(I.value);
    }, {
      immediate: !0,
      deep: !0
    }), ae([I, f], ([S, L]) => {
      L || S === void 0 || u === void 0 || S !== u && c.value === u && M(S);
    }), ae(o.filterState, (S, L) => {
      !o.isVirtual.value && L.count === 0 && s.highlightFirstItem();
    }), (S, L) => {
      var ne;
      return k(), Z(m(_h), {
        ref_key: "primitiveElement",
        ref: l,
        modelValue: m(c),
        "onUpdate:modelValue": L[0] || (L[0] = (se) => je(c) ? c.value = se : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": m(o).open.value,
        "aria-controls": m(o).open.value ? m(i) : void 0,
        "aria-activedescendant": m(o).open.value ? (ne = m(s).highlightedElement.value) == null ? void 0 : ne.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: E,
        onInput: b,
        onKeydown: Wt(x, ["down", "up"]),
        onFocus: y,
        onBlur: v,
        onCompositionstart: m(d),
        onCompositionupdate: m(p),
        onCompositionend: m(g)
      }, {
        default: Y(() => [de(S.$slots, "default")]),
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
}), rm = nm, om = /* @__PURE__ */ fe({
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
    const n = e, r = t, o = An(void 0, "reka-combobox-item"), i = Tn(), s = Hu(null), { primitiveElement: l, currentElement: a } = ln();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = R(() => {
      if (i.isVirtual.value || i.ignoreFilter.value || !i.filterSearch.value) return !0;
      {
        const u = i.filterState.value.items.get(o);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return De(() => {
      var f, h, d;
      i.allItems.value.set(o, n.textValue || ((f = a.value) == null ? void 0 : f.textContent) || ((h = a.value) == null ? void 0 : h.innerText));
      const u = s == null ? void 0 : s.id;
      u && (i.allGroups.value.has(u) ? (d = i.allGroups.value.get(u)) == null || d.add(o) : i.allGroups.value.set(u, /* @__PURE__ */ new Set([o])));
    }), kt(() => {
      var u;
      i.allItems.value.delete(o), s != null && s.id && ((u = i.allGroups.value.get(s.id)) == null || u.delete(o));
    }), (u, f) => c.value ? os([
      c.value,
      m(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (k(), Z(m(Ih), xe({ key: 0 }, n, {
      id: m(o),
      ref_key: "primitiveElement",
      ref: l,
      disabled: m(i).disabled.value || e.disabled,
      onSelect: f[0] || (f[0] = (h) => {
        var d;
        r("select", h), !h.defaultPrevented && (!m(i).multiple.value && !e.disabled && !m(i).disabled.value ? (h.preventDefault(), m(i).onOpenChange(!1), m(i).modelValue.value = n.value) : m(i).multiple.value && ((d = m(i).inputElement.value) == null || d.focus()));
      })
    }), {
      default: Y((h) => [de(u.$slots, "default", Wn(Gn(h)), () => [dt(Ie(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), f, 1) : Fe("v-if", !0);
  }
}), im = om, sm = /* @__PURE__ */ fe({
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
    return (n, r) => (k(), Z(m(Fh), Wn(Gn(t)), {
      default: Y(() => [de(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), lm = sm, am = /* @__PURE__ */ fe({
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
    Ve();
    const n = Hu({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = An(void 0, "reka-combobox-group-label")), _p(n, "labelId"), (r, o) => (k(), Z(m(Ae), xe(t, { id: m(n).labelId }), {
      default: Y(() => [de(r.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), um = am, cm = /* @__PURE__ */ fe({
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
    return (n, r) => (k(), Z(m(Zp), Wn(Gn(t)), {
      default: Y(() => [de(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), fm = cm, dm = /* @__PURE__ */ fe({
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
    const t = e, n = cs(), { forwardRef: r, currentElement: o } = Ve(), i = Tn(), s = wu(i), l = R(() => t.disabled || i.disabled.value || !1);
    De(() => {
      o.value && i.onTriggerElementChange(o.value);
    });
    function a(c) {
      !i.open.value || i.focusInputOnOpen.value || !i.inputElement.value || (c.preventDefault(), i.inputElement.value.focus());
    }
    return (c, u) => (k(), Z(m(Ae), xe(t, {
      ref: m(r),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": m(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": m(i).open.value,
      "aria-controls": m(i).open.value ? m(s) : void 0,
      "data-state": m(i).open.value ? "open" : "closed",
      disabled: m(ou)(l.value, t.as, t.asChild),
      "data-disabled": l.value ? "" : void 0,
      "aria-disabled": l.value ?? void 0,
      onClick: u[0] || (u[0] = (f) => m(i).onOpenChange(!m(i).open.value)),
      onKeydown: Wt(a, ["down", "up"])
    }), {
      default: Y(() => [de(c.$slots, "default")]),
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
}), pm = dm;
function hm(e) {
  const t = Xn({ nonce: D() });
  return R(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var vm = /* @__PURE__ */ fe({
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
    const t = e, { forwardRef: n } = Ve(), { nonce: r } = On(t), o = hm(r), i = Tn();
    return (s, l) => (k(), he(Re, null, [ee(m(Ae), xe({
      ...s.$attrs,
      ...t
    }, {
      ref: m(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: m(i).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: Y(() => [de(s.$slots, "default")]),
      _: 3
    }, 16, ["style"]), ee(m(Ae), {
      as: "style",
      nonce: m(o)
    }, {
      default: Y(() => [...l[0] || (l[0] = [dt(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), mm = vm;
const [gm, Zg] = /* @__PURE__ */ Xe("CheckboxGroupRoot"), [ym, Qg] = /* @__PURE__ */ Xe("FieldRoot");
var bm = /* @__PURE__ */ fe({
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
    return Ve(), (n, r) => (k(), Z(m(Ae), xe(t, { onMousedown: r[0] || (r[0] = (o) => {
      !o.defaultPrevented && o.detail > 1 && o.preventDefault();
    }) }), {
      default: Y(() => [de(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), wm = bm;
function xs(e) {
  return e === "indeterminate";
}
function Ku(e) {
  return xs(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function Wu(e, t) {
  let n = 0;
  for (const r of e) Qt(t, r) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function xm(e, t, n, r) {
  const o = e.filter((s) => !n(s)), i = t.filter((s) => !Qt(o, s));
  if (Wu(e, t) !== !0) {
    const s = [...t];
    for (const l of o) {
      if (!br(r) && s.length >= r) break;
      Qt(s, l) || s.push(l);
    }
    if (s.length !== t.length) return s;
  }
  return i;
}
function _m(e, t, n) {
  const r = e.modelValue !== void 0;
  let o = !1;
  const i = /* @__PURE__ */ xn(e, "modelValue", t, {
    defaultValue: n,
    passive: !r,
    shouldEmit: () => !o
  });
  return r ? i : (ae(i, (s) => {
    o = !1, e.modelValue !== void 0 && be(s) !== be(e.modelValue) && (o = !0, i.value = e.modelValue);
  }, { flush: "post" }), R({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (s) => i.value = s
  }));
}
const [Cm, Sm] = /* @__PURE__ */ Xe("CheckboxRoot");
let Em = 0;
var Om = /* @__PURE__ */ fe({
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
    const n = e, r = t, { forwardRef: o, currentElement: i } = Ve(), s = gm(null), l = R(() => !!(s && n.parent)), a = () => !!(s != null && s.allValues.value && !n.parent), c = et(a() ? An(void 0, "reka-checkbox") : void 0), u = ym(null), f = _m(n, r, n.defaultValue ?? n.falseValue), h = R(() => {
      const P = s == null ? void 0 : s.max.value;
      if (br(P) || l.value) return !1;
      const N = s.modelValue.value ?? [];
      return !Qt(N, n.value) && N.length >= P;
    }), d = R(() => !!(s != null && s.disabled.value || n.disabled || u != null && u.disabled.value)), p = R(() => d.value || h.value), g = { value: !!u && !s }, x = R(() => n.id ?? (g.value ? u == null ? void 0 : u.fieldId.value : c.value)), _ = R(() => n.name ?? (u == null ? void 0 : u.name.value)), b = R(() => u ? n.required || u.required.value : n.required), y = R(() => tn(f.value, n.trueValue)), v = R(() => br(s == null ? void 0 : s.modelValue.value) ? f.value === "indeterminate" ? "indeterminate" : y.value : l.value ? Wu(s.allValues.value ?? [], s.modelValue.value) : Qt(s.modelValue.value, n.value));
    function E(P) {
      if (p.value) return;
      const N = typeof P == "boolean" ? P : void 0;
      if (N !== void 0 && v.value === N) return;
      const pe = N ?? v.value !== !0;
      if (br(s == null ? void 0 : s.modelValue.value))
        f.value === "indeterminate" ? f.value = N === !1 ? n.falseValue : n.trueValue : f.value = y.value ? n.falseValue : n.trueValue;
      else {
        let J = [...s.modelValue.value || []];
        if (l.value) {
          const ge = G().filter((Ee) => Ee.disabled()), me = (Ee) => ge.some((Le) => tn(Le.value(), Ee)), Ke = s.allValues.value ?? [], Ne = xm(Ke, J, me, s.max.value);
          if (N === !0 && Ne.length <= J.length) return;
          J = N === !1 && v.value !== !0 ? J.filter((Ee) => me(Ee) || !Qt(Ke, Ee)) : Ne;
        } else if (Qt(J, n.value)) {
          const ge = J.findIndex((me) => tn(me, n.value));
          J.splice(ge, 1);
        } else J.push(n.value);
        s.modelValue.value = J;
      }
      g.value && (u == null || u.handleControlInput({ value: pe }));
    }
    g.value && ae(v, (P) => {
      u == null || u.reportControlState({ filled: P === !0 });
    });
    const T = pu(i), I = gp(), M = Zi(), S = R(() => {
      var P;
      if (!M["aria-label"])
        return x.value && i.value ? (P = document.querySelector(`[for="${x.value}"]`)) == null ? void 0 : P.innerText : void 0;
    });
    function L() {
      const P = (N, pe) => [N, pe].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": P(M["aria-labelledby"], g.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": P(M["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": M["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function ne() {
      u == null || u.handleControlFocus();
    }
    function se() {
      g.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let Q;
    De(() => {
      g.value && (Q = u == null ? void 0 : u.registerControl({
        id: () => x.value,
        element: () => i.value,
        getValue: () => v.value,
        required: () => n.required,
        isFilled: (P) => P === !0
      }));
    }), It(() => Q == null ? void 0 : Q());
    function G() {
      const P = s.allValues.value ?? [];
      return [...s.items].filter((N) => Qt(P, N.value()));
    }
    const U = R(() => l.value && G().map((P) => P.id()).filter(Boolean).join(" ") || void 0);
    if (s) {
      const P = s.items, N = {
        value: () => n.value,
        disabled: () => d.value,
        id: () => x.value
      };
      let pe = c.value;
      De(() => {
        a() && P.add(N);
      }), ae(a, (J) => {
        J ? (pe ?? (pe = `reka-checkbox-late-${++Em}`), c.value = pe, P.add(N)) : (c.value = void 0, P.delete(N));
      }), It(() => P.delete(N));
    }
    const B = Sm({
      disabled: d,
      state: v
    });
    return Mo("checkbox", B, n, i, E), (P, N) => {
      var pe, J, ge;
      return k(), he(Re, null, [(k(), Z(Ta((pe = m(s)) != null && pe.rovingFocus.value ? m(s).RovingFocusItem : m(Ae)), xe({
        ...(J = m(u)) == null ? void 0 : J.dataAttributes.value,
        "aria-controls": U.value,
        ...P.$attrs,
        ...m(I),
        ...L()
      }, {
        id: x.value,
        ref: m(o),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": m(xs)(v.value) ? "mixed" : v.value,
        "aria-required": b.value,
        "aria-label": P.$attrs["aria-label"] || S.value,
        "data-state": m(Ku)(v.value),
        "aria-disabled": p.value ? "true" : void 0,
        "data-disabled": d.value ? "" : void 0,
        disabled: m(ou)(d.value, n.as, n.asChild),
        focusable: (ge = m(s)) != null && ge.rovingFocus.value ? !d.value : void 0,
        onKeydown: Wt(Ft(() => {
        }, ["prevent"]), ["enter"]),
        onClick: E,
        onFocus: ne,
        onBlur: se
      }), {
        default: Y(() => [de(P.$slots, "default", {
          modelValue: m(f),
          state: v.value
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
      ])), !m(s) && _.value && m(T) ? (k(), Z(m(Pu), xe({
        key: 0,
        type: "checkbox",
        checked: !!v.value,
        name: _.value,
        value: e.value,
        disabled: d.value,
        required: b.value
      }, m(I)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : Fe("v-if", !0)], 64);
    };
  }
}), Am = Om, Tm = /* @__PURE__ */ fe({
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
    const { forwardRef: t } = Ve(), n = Cm();
    return (r, o) => (k(), Z(m($o), { present: e.forceMount || m(xs)(m(n).state.value) || m(n).state.value === !0 }, {
      default: Y(() => [ee(m(Ae), xe({
        ref: m(t),
        "data-state": m(Ku)(m(n).state.value),
        "data-disabled": m(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, r.$attrs), {
        default: Y(() => [de(r.$slots, "default")]),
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
}), Pm = Tm;
const Im = Symbol("ToastManagerSubscribe");
let ai = 0;
function Rm() {
  return ai = (ai + 1) % Number.MAX_SAFE_INTEGER, `reka-toast-${ai}`;
}
function Pl(e, t) {
  const n = typeof e == "function" ? e(t) : e;
  return typeof n == "string" ? { description: n } : n;
}
function Fm(e, t, n, r) {
  const o = typeof t.loading == "string" ? { description: t.loading } : t.loading, i = Symbol(), s = n({
    ...o,
    status: "loading"
  }, i);
  return e.then((l) => (r(s, {
    ...Pl(t.success, l),
    status: "success"
  }, i), l), (l) => {
    throw r(s, {
      ...Pl(t.error, l),
      status: "error"
    }, i), l;
  });
}
var km = /* @__PURE__ */ fe({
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
    return (t, n) => (k(), Z(m(Ae), {
      as: e.as,
      "as-child": e.asChild,
      "data-reka-toast-announce-exclude": "",
      "data-reka-toast-announce-alt": e.altText || void 0
    }, {
      default: Y(() => [de(t.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-reka-toast-announce-alt"
    ]));
  }
}), qm = km;
function Mm() {
  const e = et([]), t = /* @__PURE__ */ an(/* @__PURE__ */ new Map()), n = /* @__PURE__ */ new Map();
  function r(c) {
    return e.value.find((u) => u.id === c);
  }
  function o(c, u) {
    e.value = e.value.map((f) => f.id === c ? u : f);
  }
  function i(c) {
    var f;
    const u = r(c);
    !u || u.open || (n.delete(c), e.value = e.value.filter((h) => h.id !== c), t.delete(c), (f = u.onRemove) == null || f.call(u));
  }
  function s(c, u) {
    const f = c.id ?? Rm(), h = r(f);
    if (u ? n.set(f, u) : h != null && h.open || n.delete(f), h != null && h.open) {
      const { id: p, ...g } = c;
      return o(f, {
        ...h,
        ...g,
        updateKey: h.updateKey + 1
      }), t.set(f, (t.get(f) ?? 0) + 1), f;
    }
    const d = h ? e.value.filter((p) => p.id !== f) : e.value;
    return e.value = [{
      ...c,
      id: f,
      open: !0,
      updateKey: 0
    }, ...d], f;
  }
  function l(c) {
    const u = e.value.filter((f) => f.open && (c === void 0 || f.id === c));
    u.length && (e.value = e.value.map((f) => u.includes(f) ? {
      ...f,
      open: !1
    } : f), u.forEach((f) => {
      var h;
      return (h = f.onClose) == null ? void 0 : h.call(f);
    }));
  }
  function a(c, u, f) {
    if (f) {
      if (n.get(c) !== f) return;
      n.delete(c);
    }
    const h = r(c);
    if (!(h != null && h.open)) return;
    const d = typeof u == "function" ? u(h) : u, p = r(c);
    p != null && p.open && o(c, {
      ...p,
      ...d,
      id: c,
      open: !0,
      updateKey: p.updateKey + 1
    });
  }
  return {
    onManagerEvent(c) {
      c.action === "add" ? s(c.options, c.promiseKey) : c.action === "close" ? l(c.id) : a(c.id, c.updates, c.promiseKey);
    },
    toasts: e,
    add: s,
    close: l,
    update: a,
    promise: (c, u) => Fm(c, u, s, a),
    remove: i,
    getRestartKey: (c) => t.get(c) ?? 0
  };
}
const [Mr, $m] = /* @__PURE__ */ Xe("ToastProvider");
var Dm = /* @__PURE__ */ fe({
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
    const t = e, n = cs(), r = R(() => t.label ?? n("toastLabel")), { duration: o, disableSwipe: i, swipeDirection: s, swipeThreshold: l, disableHoverPause: a, disableWindowBlurPause: c } = On(t);
    Jn({ isProvider: !0 });
    const u = D(), f = D(0), h = D(!1), d = D(!1), p = Mm();
    De(() => {
      ae(() => t.toastManager, (v, E, T) => {
        if (!v) return;
        const I = v[Im](p.onManagerEvent);
        T(I);
      }, { immediate: !0 });
    });
    const g = aa([]);
    let x = 0;
    const _ = R(() => {
      const v = [...g].sort((M, S) => S.seq - M.seq), E = /* @__PURE__ */ new Map();
      let T = 0, I = 0;
      return v.forEach((M, S) => {
        const L = !M.open;
        E.set(M, {
          index: L ? S : T,
          offsetY: I,
          limited: !L && t.limit !== void 0 && T >= t.limit
        }), L || (I += M.height, T++);
      }), {
        ordered: v,
        states: E
      };
    }), b = D(!1), y = D(!1);
    if (t.label && typeof t.label == "string" && !t.label.trim()) {
      const v = "Invalid prop `label` supplied to `ToastProvider`. Expected non-empty `string`.";
      throw new Error(v);
    }
    return $m({
      label: r,
      duration: o,
      disableSwipe: i,
      swipeDirection: s,
      swipeThreshold: l,
      disableHoverPause: a,
      disableWindowBlurPause: c,
      toastCount: f,
      viewport: u,
      onViewportChange(v) {
        u.value = v;
      },
      onToastAdd() {
        f.value++;
      },
      onToastRemove() {
        f.value--;
      },
      isFocusedToastEscapeKeyDownRef: h,
      isClosePausedRef: d,
      toastStore: p,
      hovering: b,
      focused: y,
      expanded: R(() => b.value || y.value),
      frontmostHeight: R(() => {
        var v;
        return ((v = _.value.ordered.find((E) => E.open)) == null ? void 0 : v.height) || void 0;
      }),
      closingCount: R(() => g.filter((v) => !v.open).length),
      registerToast(v) {
        return v.seq = ++x, g.push(v), () => {
          const E = g.indexOf(v);
          E !== -1 && g.splice(E, 1);
        };
      },
      reopenToast(v) {
        v.seq = ++x;
      },
      getToastStack(v) {
        return _.value.states.get(v) ?? {
          index: 0,
          offsetY: 0,
          limited: !1
        };
      }
    }), (v, E) => de(v.$slots, "default");
  }
}), Lm = Dm, Bm = /* @__PURE__ */ fe({
  __name: "ToastAnnounce",
  setup(e) {
    const t = Mr(), n = Bd(1e3), r = D(!1);
    let o = 0, i = 0;
    return We && (o = requestAnimationFrame(() => {
      i = requestAnimationFrame(() => {
        r.value = !0;
      });
    }), zn(() => {
      cancelAnimationFrame(o), cancelAnimationFrame(i);
    })), (s, l) => m(n) || r.value ? (k(), Z(m(ds), { key: 0 }, {
      default: Y(() => [dt(Ie(m(t).label.value) + " ", 1), de(s.$slots, "default")]),
      _: 3
    })) : Fe("v-if", !0);
  }
}), Vm = Bm;
const [Nm, ey] = /* @__PURE__ */ Xe("ToastPositioner"), jm = "toast.swipeStart", Hm = "toast.swipeMove", Km = "toast.swipeCancel", Wm = "toast.swipeEnd", $i = "toast.viewportPause", Di = "toast.viewportResume";
function Kr(e, t, n) {
  const r = n.originalEvent.currentTarget, o = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(o);
}
function Il(e, t, n = 0) {
  const r = Math.abs(e.x), o = Math.abs(e.y), i = r > o;
  return t === "left" || t === "right" ? i && r > n : !i && o > n;
}
function Uu(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((r) => {
    if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent), Td(r)) {
      const o = r.ariaHidden || r.hidden || r.style.display === "none", i = r.dataset.rekaToastAnnounceExclude === "";
      if (!o) if (i) {
        const s = r.dataset.rekaToastAnnounceAlt;
        s && t.push(s);
      } else t.push(...Uu(r));
    }
  }), t;
}
const [zu, Um] = /* @__PURE__ */ Xe("ToastRoot");
var zm = /* @__PURE__ */ fe({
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
    const n = e, r = t, { forwardRef: o, currentElement: i } = Ve(), { CollectionItem: s } = Jn(), l = Mr(), a = D(null), c = D(null), u = R(() => typeof n.duration == "number" ? n.duration : l.duration.value), f = D(0), h = D(u.value), d = D(0), p = D(u.value), g = Hd(() => {
      const S = Date.now() - f.value;
      p.value = Math.max(h.value - S, 0);
    }, { fpsLimit: 60 });
    function x(S) {
      S <= 0 || S === Number.POSITIVE_INFINITY || We && (window.clearTimeout(d.value), f.value = Date.now(), d.value = window.setTimeout(_, S));
    }
    function _(S) {
      var se, Q;
      const L = !(S != null && S.pointerType);
      ((se = i.value) == null ? void 0 : se.contains(Pe())) && L && ((Q = l.viewport.value) == null || Q.focus()), r("close");
    }
    const b = Nm(null), y = et(null);
    ae([i, () => {
      var S;
      return (S = n.toast) == null ? void 0 : S.updateKey;
    }], ([S]) => {
      y.value = S ? Uu(S) : null;
    }, {
      flush: "post",
      immediate: !0
    });
    const v = /* @__PURE__ */ an({
      seq: 0,
      height: 0,
      open: n.open
    }), E = R(() => l.getToastStack(v));
    function T() {
      const S = i.value;
      if (!S) return;
      const L = S.style.height;
      S.style.height = "auto", v.height = S.offsetHeight, S.style.height = L;
    }
    if (Wd(i, T), ae(() => {
      var S;
      return (S = n.toast) == null ? void 0 : S.updateKey;
    }, T, { flush: "post" }), ae(() => n.open, (S, L) => {
      v.open = S, S && !L && l.reopenToast(v);
    }), n.type && !["foreground", "background"].includes(n.type)) {
      const S = "Invalid prop `type` supplied to `Toast`. Expected `foreground | background`.";
      throw new Error(S);
    }
    _t((S) => {
      const L = l.viewport.value;
      if (L) {
        const ne = () => {
          n.open && x(h.value), g.resume(), r("resume");
        }, se = () => {
          const Q = Date.now() - f.value;
          h.value = h.value - Q, window.clearTimeout(d.value), g.pause(), r("pause");
        };
        L.addEventListener($i, se), L.addEventListener(Di, ne), S(() => {
          L.removeEventListener($i, se), L.removeEventListener(Di, ne);
        });
      }
    });
    const I = R(() => n.toast ? l.toastStore.getRestartKey(n.toast.id) : 0);
    ae([
      () => n.open,
      u,
      I
    ], () => {
      We && window.clearTimeout(d.value), h.value = u.value, n.open && !l.isClosePausedRef.value && x(u.value);
    }, { immediate: !0 }), au("Escape", (S) => {
      var ne, se, Q;
      const L = (se = (ne = S.target) == null ? void 0 : ne.closest) == null ? void 0 : se.call(ne, "[data-dismissable-layer]");
      L && ((Q = i.value) != null && Q.contains(L)) || (S.stopPropagation(), r("escapeKeyDown", S), S.defaultPrevented || (S.preventDefault(), l.isFocusedToastEscapeKeyDownRef.value = !0, _()));
    }, { target: i });
    let M;
    return De(() => {
      l.onToastAdd(), M = l.registerToast(v), T();
    }), kt(() => {
      window.clearTimeout(d.value), l.onToastRemove(), M == null || M();
    }), Um({
      onClose: _,
      toast: da(n, "toast")
    }), (S, L) => {
      var ne;
      return k(), he(Re, null, [y.value ? (k(), Z(Vm, {
        key: ((ne = e.toast) == null ? void 0 : ne.updateKey) ?? 0,
        role: "alert",
        "aria-live": e.type === "foreground" ? "assertive" : "polite"
      }, {
        default: Y(() => [(k(!0), he(Re, null, $n(y.value, (se, Q) => (k(), he(Re, { key: Q }, [dt(Ie(se), 1)], 64))), 128))]),
        _: 1
      }, 8, ["aria-live"])) : Fe("v-if", !0), m(l).viewport.value || m(b) ? (k(), Z(Gi, {
        key: 1,
        to: m(l).viewport.value ?? "body",
        disabled: !!m(b)
      }, [ee(m(s), null, {
        default: Y(() => {
          var se;
          return [ee(m(Ae), xe({
            ref: m(o),
            tabindex: "0"
          }, S.$attrs, {
            as: e.as,
            "as-child": e.asChild,
            "data-state": e.open ? "open" : "closed",
            "data-swipe-direction": m(l).swipeDirection.value,
            "data-status": (se = e.toast) == null ? void 0 : se.status,
            "data-expanded": m(l).expanded.value ? "" : void 0,
            "data-limited": E.value.limited ? "" : void 0,
            inert: E.value.limited || void 0,
            style: {
              ...m(l).disableSwipe.value ? void 0 : {
                userSelect: "none",
                touchAction: "none"
              },
              "--reka-toast-index": E.value.index,
              "--reka-toast-offset-y": `${E.value.offsetY}px`,
              "--reka-toast-height": v.height ? `${v.height}px` : void 0
            },
            onPointerdown: L[0] || (L[0] = Ft((Q) => {
              m(l).disableSwipe.value || (a.value = {
                x: Q.clientX,
                y: Q.clientY
              });
            }, ["left"])),
            onPointermove: L[1] || (L[1] = (Q) => {
              if (m(l).disableSwipe.value || !a.value) return;
              const G = Q.clientX - a.value.x, U = Q.clientY - a.value.y, B = !!c.value, P = ["left", "right"].includes(m(l).swipeDirection.value), N = ["left", "up"].includes(m(l).swipeDirection.value) ? Math.min : Math.max, pe = P ? N(0, G) : 0, J = P ? 0 : N(0, U), ge = Q.pointerType === "touch" ? 10 : 2, me = {
                x: pe,
                y: J
              }, Ke = {
                originalEvent: Q,
                delta: me
              };
              B ? (c.value = me, m(Kr)(m(Hm), (Ne) => r("swipeMove", Ne), Ke)) : m(Il)(me, m(l).swipeDirection.value, ge) ? (c.value = me, m(Kr)(m(jm), (Ne) => r("swipeStart", Ne), Ke), Q.target.setPointerCapture(Q.pointerId)) : (Math.abs(G) > ge || Math.abs(U) > ge) && (a.value = null);
            }),
            onPointerup: L[2] || (L[2] = (Q) => {
              if (m(l).disableSwipe.value) return;
              const G = c.value, U = Q.target;
              if (U.hasPointerCapture(Q.pointerId) && U.releasePointerCapture(Q.pointerId), c.value = null, a.value = null, G) {
                const B = Q.currentTarget, P = {
                  originalEvent: Q,
                  delta: G
                };
                m(Il)(G, m(l).swipeDirection.value, m(l).swipeThreshold.value) ? m(Kr)(m(Wm), (N) => r("swipeEnd", N), P) : m(Kr)(m(Km), (N) => r("swipeCancel", N), P), B == null || B.addEventListener("click", (N) => N.preventDefault(), { once: !0 });
              }
            })
          }), {
            default: Y(() => [de(S.$slots, "default", {
              remaining: p.value,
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
      })], 8, ["to", "disabled"])) : Fe("v-if", !0)], 64);
    };
  }
}), Gm = zm, Ym = /* @__PURE__ */ fe({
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
    const t = e, n = zu(), { forwardRef: r } = Ve();
    return (o, i) => (k(), Z(qm, { "as-child": "" }, {
      default: Y(() => [ee(m(Ae), xe(t, {
        ref: m(r),
        type: e.as === "button" ? "button" : void 0,
        onClick: m(n).onClose
      }), {
        default: Y(() => [de(o.$slots, "default")]),
        _: 3
      }, 16, ["type", "onClick"])]),
      _: 3
    }));
  }
}), Xm = Ym, Jm = /* @__PURE__ */ fe({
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
    Ve();
    const n = zu(null);
    return (r, o) => {
      var i;
      return r.$slots.default || !((i = m(n)) != null && i.toast.value) || m(n).toast.value.description ? (k(), Z(m(Ae), Wn(xe({ key: 0 }, t)), {
        default: Y(() => [de(r.$slots, "default", {}, () => {
          var s, l;
          return [dt(Ie((l = (s = m(n)) == null ? void 0 : s.toast.value) == null ? void 0 : l.description), 1)];
        })]),
        _: 3
      }, 16)) : Fe("v-if", !0);
    };
  }
}), Zm = Jm, Qm = /* @__PURE__ */ fe({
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
    const n = e, r = t, { forwardRef: o } = Ve(), i = /* @__PURE__ */ xn(n, "open", r, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), s = Mr(), l = R(() => n.toast ? n.toast.open : i.value), a = R(() => {
      var h;
      return ((h = n.toast) == null ? void 0 : h.type) ?? n.type;
    }), c = R(() => {
      var h, d;
      return ((h = n.toast) == null ? void 0 : h.status) === "loading" ? Number.POSITIVE_INFINITY : ((d = n.toast) == null ? void 0 : d.duration) ?? n.duration;
    });
    function u() {
      n.toast ? (s.toastStore.close(n.toast.id), r("update:open", !1)) : i.value = !1;
    }
    const f = D(!1);
    return ae([() => n.toast, f], ([h, d]) => {
      h && !h.open && !d && s.toastStore.remove(h.id);
    }, { immediate: !0 }), (h, d) => (k(), Z(m($o), { present: e.forceMount || l.value }, {
      default: Y(() => [ee(Gm, xe({
        ref: m(o),
        open: l.value,
        type: a.value,
        as: e.as,
        "as-child": e.asChild,
        duration: c.value,
        toast: e.toast
      }, h.$attrs, {
        onVnodeMounted: d[0] || (d[0] = (p) => f.value = !0),
        onVnodeUnmounted: d[1] || (d[1] = (p) => f.value = !1),
        onClose: u,
        onPause: d[2] || (d[2] = (p) => r("pause")),
        onResume: d[3] || (d[3] = (p) => r("resume")),
        onEscapeKeyDown: d[4] || (d[4] = (p) => r("escapeKeyDown", p)),
        onSwipeStart: d[5] || (d[5] = (p) => {
          r("swipeStart", p), p.defaultPrevented || p.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: d[6] || (d[6] = (p) => {
          if (r("swipeMove", p), !p.defaultPrevented) {
            const { x: g, y: x } = p.detail.delta, _ = p.currentTarget;
            _.setAttribute("data-swipe", "move"), _.style.setProperty("--reka-toast-swipe-move-x", `${g}px`), _.style.setProperty("--reka-toast-swipe-move-y", `${x}px`);
          }
        }),
        onSwipeCancel: d[7] || (d[7] = (p) => {
          if (r("swipeCancel", p), !p.defaultPrevented) {
            const g = p.currentTarget;
            g.setAttribute("data-swipe", "cancel"), g.style.removeProperty("--reka-toast-swipe-move-x"), g.style.removeProperty("--reka-toast-swipe-move-y"), g.style.removeProperty("--reka-toast-swipe-end-x"), g.style.removeProperty("--reka-toast-swipe-end-y");
          }
        }),
        onSwipeEnd: d[8] || (d[8] = (p) => {
          if (r("swipeEnd", p), !p.defaultPrevented) {
            const { x: g, y: x } = p.detail.delta, _ = p.currentTarget;
            _.setAttribute("data-swipe", "end"), _.style.removeProperty("--reka-toast-swipe-move-x"), _.style.removeProperty("--reka-toast-swipe-move-y"), _.style.setProperty("--reka-toast-swipe-end-x", `${g}px`), _.style.setProperty("--reka-toast-swipe-end-y", `${x}px`), u();
          }
        })
      }), {
        default: Y(({ remaining: p, duration: g }) => [de(h.$slots, "default", {
          remaining: p,
          duration: g,
          open: l.value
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
}), eg = Qm, tg = /* @__PURE__ */ fe({
  __name: "FocusProxy",
  emits: ["focusFromOutsideViewport"],
  setup(e, { emit: t }) {
    const n = t, r = Mr();
    return (o, i) => (k(), Z(m(ds), {
      tabindex: "0",
      style: { position: "fixed" },
      onFocus: i[0] || (i[0] = (s) => {
        var c;
        const l = s.relatedTarget;
        !((c = m(r).viewport.value) != null && c.contains(l)) && n("focusFromOutsideViewport");
      })
    }, {
      default: Y(() => [de(o.$slots, "default")]),
      _: 3
    }));
  }
}), Rl = tg, ng = /* @__PURE__ */ fe({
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
    const t = e, n = cs(), { hotkey: r, label: o } = On(t), { forwardRef: i, currentElement: s } = Ve(), { CollectionSlot: l, getItems: a } = Jn(), c = Mr(), u = R(() => c.toastCount.value > 0), f = D(), h = D(), d = D(!1);
    let p = !1;
    const g = /Key/g, x = /Digit/g, _ = R(() => r.value.join("+").replace(g, "").replace(x, "")), b = D();
    let y = null;
    const v = et();
    let E;
    function T(U) {
      y = U, i(U);
    }
    const I = [
      "altKey",
      "ctrlKey",
      "metaKey",
      "shiftKey"
    ];
    function M(U, B) {
      return I.includes(B) ? U[B] : U.code === B || U.key === B;
    }
    wn("keydown", (U) => {
      var P;
      r.value.length !== 0 && r.value.every((N) => M(U, N)) && ((P = v.value) == null || P.focus());
    }), De(() => {
      c.onViewportChange(s.value), v.value = s.value, E = new MutationObserver(() => {
        const U = us(y);
        U instanceof HTMLElement ? v.value = U : v.value && (c.focused.value = !1, S.value = !0, se() || ne(v.value));
      }), E.observe(Tt(b), { childList: !0 });
    }), It(() => E == null ? void 0 : E.disconnect());
    const S = D(!1);
    ae(v, (U) => {
      const B = c.viewport.value;
      if (!(!U || U === B)) {
        if (!B) {
          c.onViewportChange(U);
          return;
        }
        se() || ne(B), c.focused.value = U.contains(Pe()), S.value = !0, c.onViewportChange(U);
      }
    }, { flush: "post" }), ae([S, c.closingCount], ([U, B]) => {
      U && B === 0 && (c.hovering.value = !1, S.value = !1);
    }), ae(u, (U) => {
      U || (c.hovering.value = !1, c.focused.value = !1, S.value = !1);
    });
    function L(U) {
      c.isClosePausedRef.value || (U == null || U.dispatchEvent(new CustomEvent($i)), c.isClosePausedRef.value = !0);
    }
    function ne(U) {
      c.isClosePausedRef.value && (U == null || U.dispatchEvent(new CustomEvent(Di)), c.isClosePausedRef.value = !1);
    }
    function se() {
      return !c.disableWindowBlurPause.value && !document.hasFocus();
    }
    wn("focus", () => {
      d.value = !1;
      const U = v.value;
      u.value && U && (c.focused.value = U.contains(Pe())), Q() || ne(U);
    });
    function Q() {
      const { focused: U, hovering: B, disableHoverPause: P, disableWindowBlurPause: N } = c;
      return U.value || p || !P.value && B.value && !S.value || !N.value && d.value;
    }
    ae([c.disableHoverPause, c.disableWindowBlurPause], () => {
      u.value && (Q() ? L(v.value) : ne(v.value));
    }), _t((U) => {
      const B = v.value;
      if (u.value && B) {
        const P = () => L(B), N = () => {
          c.disableHoverPause.value || L(B);
        }, pe = () => {
          d.value = !0, c.disableWindowBlurPause.value || L(B);
        }, J = () => ne(B), ge = () => {
          c.disableHoverPause.value && (p = !0, L(B));
        }, me = () => {
          p && (p = !1, Q() || J());
        }, Ke = (ye) => {
          const _e = !B.contains(ye.relatedTarget), ct = c.disableWindowBlurPause.value && B.contains(Pe());
          _e && !ct && (c.focused.value = !1, Q() || J());
        }, Ne = () => {
          S.value = !0;
          const ye = B.contains(Pe()), _e = !c.disableWindowBlurPause.value && d.value;
          !ye && !p && !_e && J();
        }, Ee = () => {
          S.value = !1, c.hovering.value = !0;
        }, Le = () => {
          c.focused.value = !0;
        }, ve = (ye) => {
          var Mt, w, C;
          const _e = ye.altKey || ye.ctrlKey || ye.metaKey;
          if (ye.key === "Tab" && !_e) {
            const O = Pe(), $ = ye.shiftKey;
            if (ye.target === B && $) {
              (Mt = f.value) == null || Mt.focus();
              return;
            }
            const z = G({ tabbingDirection: $ ? "backwards" : "forwards" });
            Jr(_u(z, O)) ? ye.preventDefault() : $ ? (w = f.value) == null || w.focus() : (C = h.value) == null || C.focus();
          }
        };
        B.addEventListener("focusin", P), B.addEventListener("focusin", Le), B.addEventListener("focusout", Ke), B.addEventListener("pointermove", N), B.addEventListener("pointermove", Ee), B.addEventListener("pointerleave", Ne), B.addEventListener("keydown", ve), B.addEventListener("pointerdown", ge), window.addEventListener("pointerup", me), window.addEventListener("pointercancel", me), window.addEventListener("blur", pe), U(() => {
          B.removeEventListener("focusin", P), B.removeEventListener("focusin", Le), B.removeEventListener("focusout", Ke), B.removeEventListener("pointermove", N), B.removeEventListener("pointermove", Ee), B.removeEventListener("pointerleave", Ne), B.removeEventListener("keydown", ve), B.removeEventListener("pointerdown", ge), window.removeEventListener("pointerup", me), window.removeEventListener("pointercancel", me), window.removeEventListener("blur", pe), p = !1, se() || ne(B);
        });
      }
    });
    function G({ tabbingDirection: U }) {
      const P = a().map((N) => N.ref).map((N) => {
        const pe = [N, ...vo(N)];
        return U === "forwards" ? pe : pe.reverse();
      });
      return (U === "forwards" ? P.reverse() : P).flat();
    }
    return (U, B) => (k(), Z(m(Up), {
      ref_key: "branchRef",
      ref: b,
      role: "region",
      "aria-label": m(o) === void 0 ? m(n)("toastViewportLabel", { hotkey: _.value }) : typeof m(o) == "string" ? m(o).replace("{hotkey}", _.value) : m(o)(_.value),
      tabindex: "-1",
      style: En({ pointerEvents: u.value ? void 0 : "none" })
    }, {
      default: Y(() => [
        u.value ? (k(), Z(Rl, {
          key: 0,
          ref: (P) => {
            P && (f.value = m(Tt)(P));
          },
          onFocusFromOutsideViewport: B[0] || (B[0] = () => {
            const P = G({ tabbingDirection: "forwards" });
            m(Jr)(P);
          })
        }, null, 512)) : Fe("v-if", !0),
        ee(m(l), null, {
          default: Y(() => [ee(m(Ae), xe({
            ref: T,
            tabindex: "-1",
            as: e.as,
            "as-child": e.asChild,
            "data-expanded": m(c).expanded.value ? "" : void 0,
            style: { "--reka-toast-frontmost-height": m(c).frontmostHeight.value ? `${m(c).frontmostHeight.value}px` : void 0 }
          }, U.$attrs), {
            default: Y(() => [de(U.$slots, "default")]),
            _: 3
          }, 16, [
            "as",
            "as-child",
            "data-expanded",
            "style"
          ])]),
          _: 3
        }),
        u.value ? (k(), Z(Rl, {
          key: 1,
          ref: (P) => {
            P && (h.value = m(Tt)(P));
          },
          onFocusFromOutsideViewport: B[1] || (B[1] = () => {
            const P = G({ tabbingDirection: "backwards" });
            m(Jr)(P);
          })
        }, null, 512)) : Fe("v-if", !0)
      ]),
      _: 3
    }, 8, ["aria-label", "style"]));
  }
}), rg = ng;
const Fl = Object.freeze({ tone: "success", duration: 0 }), og = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: Fl.tone }, duration: { type: Number, default: Fl.duration } },
  emits: ["dismiss"],
  setup(e) {
    return (t, n) => (k(), he(Re, null, [
      ee(m(eg), {
        duration: e.duration || 1 / 0,
        class: "lab-toast",
        "data-tone": e.tone,
        "onUpdate:open": n[0] || (n[0] = (r) => !r && t.$emit("dismiss"))
      }, {
        default: Y(() => [
          ee(m(Zm), null, {
            default: Y(() => [
              dt(Ie(e.message), 1)
            ]),
            _: 1
          }),
          ee(m(Xm), { "aria-label": "بستن" }, {
            default: Y(() => [...n[1] || (n[1] = [
              dt("×", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["duration", "data-tone"]),
      ee(m(rg), { class: "lab-toasts" })
    ], 64));
  }
}, ui = { fa: { requestError: "درخواست انجام نشد. دوباره تلاش کنید.", logout: "خروج انجام نشد. دوباره تلاش کنید.", login: "ایمیل یا رمز عبور درست نیست.", signup: "ایجاد حساب کاربری ممکن نشد. اطلاعات فرم را بررسی کنید.", rate: "کمی صبر کنید و دوباره تلاش کنید.", connection: "ارتباط با سرور برقرار نشد. دوباره تلاش کنید." } }, kl = document.documentElement.lang, Wr = ui[kl] ?? ui[kl.split("-")[0]] ?? ui.fa, Gu = Symbol.for("carvanak.panel-feedback");
function ig() {
  return Nt(Gu);
}
async function sg(e) {
  var r;
  if (!((r = e.headers.get("content-type")) != null && r.startsWith("application/problem+json")))
    return "";
  const t = await e.json().catch(() => null);
  if (!(t != null && t.errorCode) || t.status !== e.status) return "";
  const n = document.documentElement.lang === "fa" ? t.messageFa || (e.headers.get("content-language") === "fa" ? t.detail : "") : t.detail;
  return typeof n == "string" ? n : "";
}
const lg = {
  class: "panel-feedback",
  dir: "rtl"
}, ag = {
  __name: "PanelFeedback",
  setup(e) {
    const t = D([]);
    let n = 0;
    return Rr(Gu, (r) => {
      !r || t.value.some((o) => o.message === r) || t.value.push({ message: r, id: ++n });
    }), (r, o) => (k(), Z(m(Lm), { label: "پیام" }, {
      default: Y(() => [
        de(r.$slots, "default"),
        (k(), Z(Gi, { to: "body" }, [
          rt("div", lg, [
            t.value.length ? (k(), Z(og, {
              key: t.value[0].id,
              message: t.value[0].message,
              tone: "danger",
              duration: 5500,
              onDismiss: o[0] || (o[0] = (i) => t.value.shift())
            }, null, 8, ["message"])) : Fe("", !0)
          ])
        ]))
      ]),
      _: 3
    }));
  }
}, sr = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
}), ug = ["width", "height"], cg = ["innerHTML"], fg = ["href"], wr = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = Nt("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, r) => (k(), he("svg", {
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
      m(t) ? (k(), he("g", {
        key: 0,
        innerHTML: Object.hasOwn(m(t), e.name) ? m(t)[e.name] : null
      }, null, 8, cg)) : (k(), he("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, fg))
    ], 8, ug));
  }
};
function ql(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const dg = {
  key: 0,
  class: "lab-caption"
}, pg = ["disabled", "onClick"], hg = ["disabled"], vg = { key: 0 }, mg = { key: 1 }, gg = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, yg = {
  __name: "ComboBox",
  props: /* @__PURE__ */ lo({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: sr.searchable },
    multiple: { type: Boolean, default: sr.multiple },
    grouped: { type: Boolean, default: sr.grouped },
    clearable: { type: Boolean, default: sr.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: sr.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ lo(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, r = D(), o = D(document.documentElement.dir || "rtl"), i = D(!1), s = D(!1);
    De(() => {
      var _, b, y, v;
      o.value = getComputedStyle(r.value.$el.closest(".lab-combo").parentElement).direction, i.value = !!((b = (_ = r.value) == null ? void 0 : _.$el) != null && b.closest(".page-size")), s.value = !!((v = (y = r.value) == null ? void 0 : y.$el) != null && v.closest("dialog"));
    });
    const l = ns(e, "modelValue"), a = t, c = D(""), u = R(
      () => n.options.map(
        (_) => typeof _ == "string" ? { label: _, value: _ } : _
      )
    ), f = R(
      () => n.multiple ? l.value ?? [] : [l.value]
    ), h = R(() => {
      const _ = /* @__PURE__ */ new Map();
      for (const b of u.value) {
        if (!ql(b.label).includes(ql(c.value))) continue;
        const y = n.grouped ? b.group || "سایر" : "";
        _.has(y) || _.set(y, []), _.get(y).push(b);
      }
      return Array.from(_);
    });
    function d(_) {
      var b;
      return ((b = u.value.find((y) => y.value === _)) == null ? void 0 : b.label) ?? "";
    }
    function p(_) {
      n.navigation ? a("navigate", _) : l.value = _, c.value = "";
    }
    function g(_) {
      c.value = _, a("search", _);
    }
    function x() {
      n.multiple && !c.value && p(f.value.slice(0, -1));
    }
    return (_, b) => (k(), he(Re, null, [
      e.showLabel ? (k(), he("span", dg, Ie(e.label), 1)) : Fe("", !0),
      ee(m(Wv), {
        class: "lab-combo",
        dir: o.value,
        multiple: e.multiple,
        "model-value": l.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": p,
        "onUpdate:open": b[2] || (b[2] = (y) => !y && g(""))
      }, {
        default: Y(() => [
          ee(m(zv), {
            ref_key: "anchor",
            ref: r,
            class: "lab-anchor"
          }, {
            default: Y(() => [
              e.multiple ? (k(!0), he(Re, { key: 0 }, $n(f.value, (y) => (k(), he("button", {
                key: y,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Ft((v) => p(f.value.filter((E) => E !== y)), ["stop"])
              }, Ie(d(y)) + " × ", 9, pg))), 128)) : Fe("", !0),
              ee(m(rm), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : d,
                placeholder: e.multiple && f.value.length ? "" : e.placeholder,
                onInput: b[0] || (b[0] = (y) => g(y.target.value)),
                onKeydown: Wt(x, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && f.value.some((y) => y != null) ? (k(), he("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: b[1] || (b[1] = Ft((y) => p(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, hg)) : Fe("", !0),
              ee(m(pm), { "aria-label": "گزینه‌ها" }, {
                default: Y(() => [
                  ee(wr, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          ee(m(fm), { disabled: s.value }, {
            default: Y(() => [
              ee(m(Zv), {
                class: jt(["lab-popup lab-options", { "lab-page-options": i.value }]),
                dir: o.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: Y(() => [
                  ee(m(mm), null, {
                    default: Y(() => [
                      e.loading ? (k(), he("p", vg, "در حال بارگذاری…")) : h.value.length ? (k(!0), he(Re, { key: 2 }, $n(h.value, ([y, v]) => (k(), Z(m(tm), { key: y }, {
                        default: Y(() => [
                          y ? (k(), Z(m(um), { key: 0 }, {
                            default: Y(() => [
                              dt(Ie(y), 1)
                            ]),
                            _: 2
                          }, 1024)) : Fe("", !0),
                          (k(!0), he(Re, null, $n(v, (E) => (k(), Z(m(im), {
                            key: E.value,
                            value: E.value,
                            disabled: E.disabled || !!(e.multiple && e.max && f.value.length >= e.max && !f.value.includes(E.value))
                          }, {
                            default: Y(() => [
                              e.multiple ? (k(), he("span", gg, [
                                ee(m(Am), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": f.value.includes(E.value)
                                }, {
                                  default: Y(() => [
                                    ee(m(Pm), null, {
                                      default: Y(() => [
                                        ee(wr, {
                                          name: "check",
                                          size: 14
                                        })
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["model-value"])
                              ])) : Fe("", !0),
                              dt(" " + Ie(E.label), 1),
                              !i.value && !e.multiple ? (k(), Z(m(lm), { key: 1 }, {
                                default: Y(() => [
                                  ee(wr, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : Fe("", !0)
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))), 128))
                        ]),
                        _: 2
                      }, 1024))), 128)) : (k(), he("p", mg, "نتیجه‌ای پیدا نشد"))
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
}, bg = {
  __name: "SelectBox",
  setup(e) {
    const t = D(), n = et([]), r = D(), o = D(""), i = D(!1), s = D(!1);
    let l = "";
    function a() {
      var p, g, x;
      const u = (p = t.value) == null ? void 0 : p.querySelector("select");
      if (!u) return;
      const f = Array.from(u.options, (_, b) => ({ label: _.label, value: b, disabled: _.disabled })), h = JSON.stringify(f);
      h !== l && (n.value = f, l = h), r.value = u.selectedIndex < 0 ? null : u.selectedIndex, i.value = u.disabled, s.value = u.required && !u.value;
      const d = u.closest("label");
      o.value = u.getAttribute("aria-label") || ((x = (g = d == null ? void 0 : d.firstChild) == null ? void 0 : g.textContent) == null ? void 0 : x.trim()) || u.name || "انتخاب";
    }
    function c(u) {
      const f = t.value.querySelector("select");
      f.selectedIndex = u, f.dispatchEvent(new Event("change", { bubbles: !0 })), Me(a);
    }
    return De(a), gn(a), (u, f) => (k(), he("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      rt("span", {
        hidden: "",
        onChange: a,
        onInvalidCapture: f[0] || (f[0] = Ft((h) => {
          var d;
          return (d = t.value.querySelector("input")) == null ? void 0 : d.focus();
        }, ["prevent"]))
      }, [
        de(u.$slots, "default")
      ], 32),
      ee(yg, {
        label: o.value,
        options: n.value,
        disabled: i.value,
        required: s.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": r.value,
        "onUpdate:modelValue": c
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, wg = { class: "ck-field" }, xg = ["aria-required", "id", "aria-describedby", "aria-invalid"], _g = ["value"], Cg = ["aria-required", "id", "aria-describedby", "aria-invalid"], Sg = ["aria-required", "id", "aria-describedby", "aria-invalid"], Eg = ["id", "role"], Og = { key: 1 }, cr = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ lo({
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
    const t = ns(e, "modelValue"), n = _a();
    return (r, o) => (k(), he("div", wg, [
      ee(m(wm), { for: m(n) }, {
        default: Y(() => [
          dt(Ie(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (k(), Z(bg, { key: 0 }, {
        default: Y(() => [
          lr(rt("select", xe(r.$attrs, {
            "aria-required": !!r.$attrs.required || r.$attrs.required === "",
            id: m(n),
            "onUpdate:modelValue": o[0] || (o[0] = (i) => t.value = i),
            "aria-describedby": m(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (k(!0), he(Re, null, $n(e.options, (i) => (k(), he("option", {
              key: i,
              value: i
            }, Ie(i), 9, _g))), 128))
          ], 16, xg), [
            [nu, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? lr((k(), he("textarea", xe({ key: 1 }, r.$attrs, {
        "aria-required": !!r.$attrs.required || r.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": o[1] || (o[1] = (i) => t.value = i),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Cg)), [
        [Ci, t.value]
      ]) : lr((k(), he("input", xe({ key: 2 }, r.$attrs, {
        "aria-required": !!r.$attrs.required || r.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": o[2] || (o[2] = (i) => t.value = i),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Sg)), [
        [cd, t.value]
      ]),
      de(r.$slots, "action", { id: m(n) }),
      lr(rt("small", {
        id: m(n) + "-hint",
        class: jt({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? de(r.$slots, "hintIcon", { key: 0 }) : Fe("", !0),
        dt(Ie(e.error || e.help), 1),
        e.counter && !e.error && r.$attrs.maxlength ? (k(), he("span", Og, Ie(String(t.value ?? "").length) + " از " + Ie(r.$attrs.maxlength) + " نویسه", 1)) : Fe("", !0)
      ], 10, Eg), [
        [tu, e.error || e.help || e.counter]
      ])
    ]));
  }
}), ci = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), Ag = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Tg = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Yu = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: ci.tone },
    variant: { default: ci.variant },
    size: { default: ci.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (k(), he("button", {
      type: e.type,
      class: jt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (k(), he("span", Tg)) : de(t.$slots, "icon", { key: 1 }),
      de(t.$slots, "default")
    ], 10, Ag));
  }
}, Ml = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ lo({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ns(e, "modelValue"), n = D(!1);
    return ae(t, (r) => {
      r || (n.value = !1);
    }), (r, o) => (k(), Z(cr, xe({
      modelValue: t.value,
      "onUpdate:modelValue": o[1] || (o[1] = (i) => t.value = i)
    }, r.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: Y(({ id: i }) => [
        ee(Yu, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: o[0] || (o[0] = (s) => n.value = !n.value)
        }, {
          default: Y(() => [
            ee(wr, {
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
}), Pg = ["autocomplete"], Ig = { key: 0 }, Rg = { key: 1 }, Fg = {
  key: 2,
  class: "account-name"
}, kg = ["role"], qg = ["href"], Mg = ["href"], $g = {
  __name: "AuthPages",
  props: {
    id: String,
    request: Function,
    en: Boolean
  },
  emits: ["failure"],
  setup(e, { emit: t }) {
    const n = e, r = (b, y) => n.en ? y : b, o = D(!1), i = D(!1), s = D(""), l = D(""), a = D(""), c = D(""), u = D(!1), f = D(""), h = D(""), d = D(""), p = R(() => a.value.trim().replace(/[۰-۹٠-٩]/g, (b) => String(b.charCodeAt(0) & 15))), g = R(() => {
      if (n.id !== "signup") return {};
      const b = {}, y = (E) => new TextEncoder().encode(E).length;
      for (const [E, T] of Object.entries({
        firstName: s.value,
        lastName: l.value
      }))
        (!new RegExp("\\p{L}", "u").test(T) || new RegExp("\\p{Cc}", "u").test(T.trim())) && (b[E] = E === "firstName" ? r("نام را وارد کنید.", "Enter a first name.") : r("نام خانوادگی را وارد کنید.", "Enter a last name."));
      const v = s.value.trim() + " " + l.value.trim();
      return (y(v) > 150 || Array.from(v).length > 90) && (b.lastName = r(
        "نام و نام خانوادگی بیش از حد طولانی است.",
        "Full name is too long."
      )), /^09[0-9]{9}$/.test(p.value) || (b.phone = r("شماره همراه ۱۱ رقمی را با ۰۹ وارد کنید.", "Enter an 11-digit mobile number starting with 09.")), (Array.from(h.value).length < 12 || y(h.value) > 256) && (b.password = r(
        "حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت وارد کنید.",
        "Use at least 12 characters and at most 256 bytes."
      )), c.value ? c.value !== h.value && (b.confirmPassword = r(
        "تکرار رمز عبور با رمز عبور یکسان نیست.",
        "Passwords do not match."
      )) : b.confirmPassword = r(
        "رمز عبور را دوباره وارد کنید.",
        "Repeat your password."
      ), b;
    }), x = t;
    async function _(b) {
      var v;
      if (o.value) return;
      i.value = !1, u.value = !0;
      const y = Object.keys(g.value)[0];
      if (y) {
        x("failure", g.value[y]), (v = b.target.elements.namedItem(y)) == null || v.focus();
        return;
      }
      {
        const E = b.target.querySelector("input:invalid");
        if (E) {
          d.value = E.type === "email" ? r("نشانی ایمیل معتبر وارد کنید.", "Enter a valid email address.") : r("رمز عبور را با طول مجاز وارد کنید.", "Enter a valid password."), x("failure", d.value), E.focus();
          return;
        }
      }
      if (n.request) {
        o.value = !0;
        try {
          d.value = await n.request({
            firstName: s.value.trim(),
            lastName: l.value.trim(),
            phone: p.value,
            confirmPassword: c.value,
            email: f.value.trim(),
            password: h.value
          }), d.value && x("failure", d.value), !d.value && n.id === "signup" && (s.value = l.value = a.value = f.value = h.value = c.value = "", u.value = !1, i.value = !0, d.value = r("درخواست بررسی شد. حساب جدید پس از تأیید مدیر فعال می‌شود.", "New accounts require administrator approval before sign-in."));
        } catch {
          d.value = r(
            "اتصال برقرار نشد. دوباره تلاش کنید.",
            "Connection failed. Try again."
          ), x("failure", d.value);
        } finally {
          o.value = !1;
        }
        return;
      }
      i.value = !0, d.value = "نمونه با موفقیت تأیید شد.", u.value = !1, c.value = h.value = "";
    }
    return (b, y) => (k(), he("form", {
      class: jt(["suite auth-preview", { "signup-form": e.id === "signup" }]),
      autocomplete: e.request ? "on" : "off",
      novalidate: "",
      onSubmit: Ft(_, ["prevent"]),
      onInput: y[6] || (y[6] = (v) => d.value = "")
    }, [
      rt("h2", null, Ie(e.id === "login" ? r("ورود به کاروانک", "Sign in to Carvanak") : r("ایجاد حساب کاربری", "Create account")), 1),
      e.request && e.id === "signup" ? (k(), he("small", Ig, Ie(r("ورود پس از تأیید مدیر امکان‌پذیر است.", "Sign-in requires administrator approval.")), 1)) : e.request ? Fe("", !0) : (k(), he("small", Rg, "نمونهٔ محلی · از اطلاعات آزمایشی استفاده کنید.")),
      e.id === "signup" ? (k(), he("div", Fg, [
        ee(cr, {
          label: r("نام", "First name"),
          autocomplete: "given-name",
          name: "firstName",
          required: "",
          modelValue: s.value,
          "onUpdate:modelValue": y[0] || (y[0] = (v) => s.value = v),
          error: u.value ? g.value.firstName : ""
        }, null, 8, ["label", "modelValue", "error"]),
        ee(cr, {
          label: r("نام خانوادگی", "Last name"),
          autocomplete: "family-name",
          name: "lastName",
          required: "",
          modelValue: l.value,
          "onUpdate:modelValue": y[1] || (y[1] = (v) => l.value = v),
          error: u.value ? g.value.lastName : ""
        }, null, 8, ["label", "modelValue", "error"])
      ])) : Fe("", !0),
      ee(cr, {
        label: r("ایمیل", "Email"),
        autocomplete: "username",
        name: "email",
        type: "email",
        placeholder: "name@example.com",
        dir: "ltr",
        required: "",
        modelValue: f.value,
        "onUpdate:modelValue": y[2] || (y[2] = (v) => f.value = v)
      }, null, 8, ["label", "modelValue"]),
      e.id === "signup" ? (k(), Z(cr, {
        key: 3,
        label: r("شماره همراه", "Mobile number"),
        name: "phone",
        type: "tel",
        autocomplete: "tel-national",
        dir: "ltr",
        placeholder: "09xxxxxxxxx",
        required: "",
        modelValue: a.value,
        "onUpdate:modelValue": y[3] || (y[3] = (v) => a.value = v),
        error: u.value ? g.value.phone : ""
      }, null, 8, ["label", "modelValue", "error"])) : Fe("", !0),
      ee(Ml, {
        label: r("رمز عبور", "Password"),
        name: "password",
        "show-label": r("نمایش رمز عبور", "Show password"),
        autocomplete: e.id === "signup" ? "new-password" : "current-password",
        required: "",
        minlength: e.id === "signup" ? 12 : 1,
        help: e.id === "signup" ? r("حداقل ۱۲ نویسه", "At least 12 characters") : "",
        error: u.value ? g.value.password : "",
        modelValue: h.value,
        "onUpdate:modelValue": y[4] || (y[4] = (v) => h.value = v)
      }, null, 8, ["label", "show-label", "autocomplete", "minlength", "help", "error", "modelValue"]),
      e.id === "signup" ? (k(), Z(Ml, {
        key: 4,
        name: "confirmPassword",
        label: r("تکرار رمز عبور", "Repeat password"),
        "show-label": r("نمایش تکرار رمز عبور", "Show repeated password"),
        autocomplete: "new-password",
        required: "",
        error: u.value || c.value ? g.value.confirmPassword : "",
        modelValue: c.value,
        "onUpdate:modelValue": y[5] || (y[5] = (v) => c.value = v)
      }, null, 8, ["label", "show-label", "error", "modelValue"])) : Fe("", !0),
      ee(Yu, {
        class: jt({ "signup-submit": e.id === "signup" }),
        type: "submit",
        busy: o.value
      }, {
        default: Y(() => [
          dt(Ie(e.id === "login" ? r("ورود", "Sign in") : r("ایجاد حساب کاربری", "Create account")), 1)
        ]),
        _: 1
      }, 8, ["class", "busy"]),
      d.value && (i.value || !e.request) ? (k(), he("output", {
        key: 5,
        role: i.value ? "status" : "alert"
      }, Ie(d.value), 9, kg)) : Fe("", !0),
      e.request ? (k(), he("a", {
        key: 6,
        href: e.id === "signup" ? "/admin" : "/admin/signup"
      }, Ie(e.id === "signup" ? r("ورود به حساب کاربری", "Sign in") : r("ایجاد حساب کاربری", "Create account")), 9, qg)) : (k(), he("a", {
        key: 7,
        href: e.id === "login" ? "#signup" : "#login"
      }, Ie(e.id === "login" ? "ایجاد حساب کاربری" : "بازگشت به ورود"), 9, Mg))
    ], 42, Pg));
  }
}, Dg = { class: "status-art" }, Lg = {
  viewBox: "0 0 180 104",
  width: "216",
  "aria-hidden": "true"
}, Bg = {
  transform: "translate(40 4)",
  "stroke-width": "4",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, Vg = ["d"], Ng = { key: 0 }, jg = ["href"], Hg = {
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
    return (r, o) => (k(), he("div", Dg, [
      (k(), he("svg", Lg, [
        o[1] || (o[1] = rt("circle", {
          cx: "90",
          cy: "52",
          r: "51",
          fill: "var(--primary-soft)"
        }, null, -1)),
        rt("g", Bg, [
          rt("path", {
            d: n[e.id][2],
            stroke: "var(--primary-text)"
          }, null, 8, Vg),
          o[0] || (o[0] = rt("path", {
            d: "M-17 36h14m-7-7v14M93 70h12m-6-6v12",
            stroke: "var(--accent)"
          }, null, -1))
        ])
      ])),
      e.id !== "development" ? (k(), he("strong", Ng, Ie(e.id), 1)) : Fe("", !0),
      rt("h2", null, Ie((e.en ? t : n)[e.id][0]), 1),
      rt("p", null, Ie((e.en ? t : n)[e.id][1]), 1),
      rt("a", {
        href: e.home || (e.id === "403" ? "#login" : "#table")
      }, Ie(e.home ? e.en ? "Back to administration" : "بازگشت به پنل مدیریت" : e.id === "403" ? "ورود با حساب دیگر" : "بازگشت به فهرست"), 9, jg)
    ]));
  }
}, Kg = { class: "access" }, Wg = ["aria-pressed", "aria-label"], Ug = {
  __name: "Access",
  setup(e) {
    const t = ig(), n = document.body.dataset.mode, r = n === "signup", o = document.documentElement.lang === "en", i = (a, c) => o ? c : a, s = D(localStorage.getItem("admin-theme") === "dark");
    _t(() => {
      document.body.classList.toggle("dark", s.value), localStorage.setItem("admin-theme", s.value ? "dark" : "light");
    });
    async function l({
      firstName: a,
      lastName: c,
      phone: u,
      email: f,
      password: h,
      confirmPassword: d
    }) {
      const p = await fetch(r ? "/admin/signup" : "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
        body: JSON.stringify(
          r ? { firstName: a, lastName: c, phone: u, email: f, password: h, confirmPassword: d } : { Email: f, Password: h }
        )
      });
      return p.status === 204 ? (r || location.replace("/admin"), "") : await sg(p) || (p.status === 429 ? Wr.rate : p.status >= 500 ? Wr.requestError : r ? Wr.signup : Wr.login);
    }
    return (a, c) => (k(), he("main", Kg, [
      rt("button", {
        class: "icon outline",
        "aria-pressed": s.value,
        "aria-label": i("تغییر روشنایی", "Toggle theme"),
        onClick: c[0] || (c[0] = (u) => s.value = !s.value)
      }, [
        ee(wr, {
          name: s.value ? "sun" : "moon"
        }, null, 8, ["name"])
      ], 8, Wg),
      r || m(n) === "login" ? (k(), Z($g, {
        key: 0,
        id: m(n),
        request: l,
        onFailure: m(t),
        en: o
      }, null, 8, ["id", "onFailure"])) : (k(), Z(Hg, {
        key: 1,
        id: m(n),
        en: o,
        home: "/admin"
      }, null, 8, ["id"]))
    ]));
  }
};
gd({ render: () => bn(ag, null, () => bn(Ug)) }).mount(
  "#lab"
);
