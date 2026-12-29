var pr = (e) => {
  throw TypeError(e);
};
var vl = (e, t, n) => t.has(e) || pr("Cannot " + n);
var Kt = (e, t, n) => (vl(e, t, "read from private field"), n ? n.call(e) : t.get(e)), mr = (e, t, n) => t.has(e) ? pr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Pi(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Z = {}, kt = [], Qe = () => {
}, Jr = () => !1, Un = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ri = (e) => e.startsWith("onUpdate:"), we = Object.assign, Ni = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, gl = Object.prototype.hasOwnProperty, Q = (e, t) => gl.call(e, t), F = Array.isArray, Ot = (e) => gn(e) === "[object Map]", Bt = (e) => gn(e) === "[object Set]", vr = (e) => gn(e) === "[object Date]", z = (e) => typeof e == "function", pe = (e) => typeof e == "string", ze = (e) => typeof e == "symbol", le = (e) => e !== null && typeof e == "object", Yr = (e) => (le(e) || z(e)) && z(e.then) && z(e.catch), Xr = Object.prototype.toString, gn = (e) => Xr.call(e), bl = (e) => gn(e).slice(8, -1), Zr = (e) => gn(e) === "[object Object]", qi = (e) => pe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Zt = /* @__PURE__ */ Pi(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Kn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, yl = /-\w/g, De = Kn(
  (e) => e.replace(yl, (t) => t.slice(1).toUpperCase())
), _l = /\B([A-Z])/g, ut = Kn(
  (e) => e.replace(_l, "-$1").toLowerCase()
), zn = Kn((e) => e.charAt(0).toUpperCase() + e.slice(1)), ri = Kn(
  (e) => e ? `on${zn(e)}` : ""
), Ve = (e, t) => !Object.is(e, t), Mn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Qr = (e, t, n, i = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: i,
    value: n
  });
}, kn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let gr;
const Wn = () => gr || (gr = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Fi(e) {
  if (F(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const i = e[n], r = pe(i) ? Cl(i) : Fi(i);
      if (r)
        for (const s in r)
          t[s] = r[s];
    }
    return t;
  } else if (pe(e) || le(e))
    return e;
}
const xl = /;(?![^(]*\))/g, Sl = /:([^]+)/, wl = /\/\*[^]*?\*\//g;
function Cl(e) {
  const t = {};
  return e.replace(wl, "").split(xl).forEach((n) => {
    if (n) {
      const i = n.split(Sl);
      i.length > 1 && (t[i[0].trim()] = i[1].trim());
    }
  }), t;
}
function bn(e) {
  let t = "";
  if (pe(e))
    t = e;
  else if (F(e))
    for (let n = 0; n < e.length; n++) {
      const i = bn(e[n]);
      i && (t += i + " ");
    }
  else if (le(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const El = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Al = /* @__PURE__ */ Pi(El);
function es(e) {
  return !!e || e === "";
}
function Il(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let i = 0; n && i < e.length; i++)
    n = It(e[i], t[i]);
  return n;
}
function It(e, t) {
  if (e === t) return !0;
  let n = vr(e), i = vr(t);
  if (n || i)
    return n && i ? e.getTime() === t.getTime() : !1;
  if (n = ze(e), i = ze(t), n || i)
    return e === t;
  if (n = F(e), i = F(t), n || i)
    return n && i ? Il(e, t) : !1;
  if (n = le(e), i = le(t), n || i) {
    if (!n || !i)
      return !1;
    const r = Object.keys(e).length, s = Object.keys(t).length;
    if (r !== s)
      return !1;
    for (const l in e) {
      const o = e.hasOwnProperty(l), a = t.hasOwnProperty(l);
      if (o && !a || !o && a || !It(e[l], t[l]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Di(e, t) {
  return e.findIndex((n) => It(n, t));
}
const ts = (e) => !!(e && e.__v_isRef === !0), se = (e) => pe(e) ? e : e == null ? "" : F(e) || le(e) && (e.toString === Xr || !z(e.toString)) ? ts(e) ? se(e.value) : JSON.stringify(e, ns, 2) : String(e), ns = (e, t) => ts(t) ? ns(e, t.value) : Ot(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [i, r], s) => (n[si(i, s) + " =>"] = r, n),
    {}
  )
} : Bt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => si(n))
} : ze(t) ? si(t) : le(t) && !F(t) && !Zr(t) ? String(t) : t, si = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    ze(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Oe;
class Ml {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Oe, !t && Oe && (this.index = (Oe.scopes || (Oe.scopes = [])).push(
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
      const n = Oe;
      try {
        return Oe = this, t();
      } finally {
        Oe = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Oe, Oe = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Oe = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, i;
      for (n = 0, i = this.effects.length; n < i; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, i = this.cleanups.length; n < i; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, i = this.scopes.length; n < i; n++)
          this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function $l() {
  return Oe;
}
let ue;
const li = /* @__PURE__ */ new WeakSet();
class is {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Oe && Oe.active && Oe.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, li.has(this) && (li.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ss(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, br(this), ls(this);
    const t = ue, n = Ke;
    ue = this, Ke = !0;
    try {
      return this.fn();
    } finally {
      os(this), ue = t, Ke = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Li(t);
      this.deps = this.depsTail = void 0, br(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? li.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    gi(this) && this.run();
  }
  get dirty() {
    return gi(this);
  }
}
let rs = 0, Qt, en;
function ss(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = en, en = e;
    return;
  }
  e.next = Qt, Qt = e;
}
function Bi() {
  rs++;
}
function ji() {
  if (--rs > 0)
    return;
  if (en) {
    let t = en;
    for (en = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Qt; ) {
    let t = Qt;
    for (Qt = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (i) {
          e || (e = i);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function ls(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function os(e) {
  let t, n = e.depsTail, i = n;
  for (; i; ) {
    const r = i.prevDep;
    i.version === -1 ? (i === n && (n = r), Li(i), Tl(i)) : t = i, i.dep.activeLink = i.prevActiveLink, i.prevActiveLink = void 0, i = r;
  }
  e.deps = t, e.depsTail = n;
}
function gi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (as(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function as(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === un) || (e.globalVersion = un, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !gi(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ue, i = Ke;
  ue = e, Ke = !0;
  try {
    ls(e);
    const r = e.fn(e._value);
    (t.version === 0 || Ve(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    ue = n, Ke = i, os(e), e.flags &= -3;
  }
}
function Li(e, t = !1) {
  const { dep: n, prevSub: i, nextSub: r } = e;
  if (i && (i.nextSub = r, e.prevSub = void 0), r && (r.prevSub = i, e.nextSub = void 0), n.subs === e && (n.subs = i, !i && n.computed)) {
    n.computed.flags &= -5;
    for (let s = n.computed.deps; s; s = s.nextDep)
      Li(s, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Tl(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ke = !0;
const us = [];
function ot() {
  us.push(Ke), Ke = !1;
}
function at() {
  const e = us.pop();
  Ke = e === void 0 ? !0 : e;
}
function br(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ue;
    ue = void 0;
    try {
      t();
    } finally {
      ue = n;
    }
  }
}
let un = 0;
class kl {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Gn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ue || !Ke || ue === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ue)
      n = this.activeLink = new kl(ue, this), ue.deps ? (n.prevDep = ue.depsTail, ue.depsTail.nextDep = n, ue.depsTail = n) : ue.deps = ue.depsTail = n, cs(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const i = n.nextDep;
      i.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = i), n.prevDep = ue.depsTail, n.nextDep = void 0, ue.depsTail.nextDep = n, ue.depsTail = n, ue.deps === n && (ue.deps = i);
    }
    return n;
  }
  trigger(t) {
    this.version++, un++, this.notify(t);
  }
  notify(t) {
    Bi();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ji();
    }
  }
}
function cs(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let i = t.deps; i; i = i.nextDep)
        cs(i);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const On = /* @__PURE__ */ new WeakMap(), At = Symbol(
  ""
), bi = Symbol(
  ""
), cn = Symbol(
  ""
);
function Ae(e, t, n) {
  if (Ke && ue) {
    let i = On.get(e);
    i || On.set(e, i = /* @__PURE__ */ new Map());
    let r = i.get(n);
    r || (i.set(n, r = new Gn()), r.map = i, r.key = n), r.track();
  }
}
function rt(e, t, n, i, r, s) {
  const l = On.get(e);
  if (!l) {
    un++;
    return;
  }
  const o = (a) => {
    a && a.trigger();
  };
  if (Bi(), t === "clear")
    l.forEach(o);
  else {
    const a = F(e), f = a && qi(n);
    if (a && n === "length") {
      const u = Number(i);
      l.forEach((d, y) => {
        (y === "length" || y === cn || !ze(y) && y >= u) && o(d);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && o(l.get(n)), f && o(l.get(cn)), t) {
        case "add":
          a ? f && o(l.get("length")) : (o(l.get(At)), Ot(e) && o(l.get(bi)));
          break;
        case "delete":
          a || (o(l.get(At)), Ot(e) && o(l.get(bi)));
          break;
        case "set":
          Ot(e) && o(l.get(At));
          break;
      }
  }
  ji();
}
function Ol(e, t) {
  const n = On.get(e);
  return n && n.get(t);
}
function $t(e) {
  const t = X(e);
  return t === e ? t : (Ae(t, "iterate", cn), Be(e) ? t : t.map(_e));
}
function Jn(e) {
  return Ae(e = X(e), "iterate", cn), e;
}
const Vl = {
  __proto__: null,
  [Symbol.iterator]() {
    return oi(this, Symbol.iterator, _e);
  },
  concat(...e) {
    return $t(this).concat(
      ...e.map((t) => F(t) ? $t(t) : t)
    );
  },
  entries() {
    return oi(this, "entries", (e) => (e[1] = _e(e[1]), e));
  },
  every(e, t) {
    return nt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return nt(this, "filter", e, t, (n) => n.map(_e), arguments);
  },
  find(e, t) {
    return nt(this, "find", e, t, _e, arguments);
  },
  findIndex(e, t) {
    return nt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return nt(this, "findLast", e, t, _e, arguments);
  },
  findLastIndex(e, t) {
    return nt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return nt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ai(this, "includes", e);
  },
  indexOf(...e) {
    return ai(this, "indexOf", e);
  },
  join(e) {
    return $t(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ai(this, "lastIndexOf", e);
  },
  map(e, t) {
    return nt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return zt(this, "pop");
  },
  push(...e) {
    return zt(this, "push", e);
  },
  reduce(e, ...t) {
    return yr(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return yr(this, "reduceRight", e, t);
  },
  shift() {
    return zt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return nt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return zt(this, "splice", e);
  },
  toReversed() {
    return $t(this).toReversed();
  },
  toSorted(e) {
    return $t(this).toSorted(e);
  },
  toSpliced(...e) {
    return $t(this).toSpliced(...e);
  },
  unshift(...e) {
    return zt(this, "unshift", e);
  },
  values() {
    return oi(this, "values", _e);
  }
};
function oi(e, t, n) {
  const i = Jn(e), r = i[t]();
  return i !== e && !Be(e) && (r._next = r.next, r.next = () => {
    const s = r._next();
    return s.done || (s.value = n(s.value)), s;
  }), r;
}
const Pl = Array.prototype;
function nt(e, t, n, i, r, s) {
  const l = Jn(e), o = l !== e && !Be(e), a = l[t];
  if (a !== Pl[t]) {
    const d = a.apply(e, s);
    return o ? _e(d) : d;
  }
  let f = n;
  l !== e && (o ? f = function(d, y) {
    return n.call(this, _e(d), y, e);
  } : n.length > 2 && (f = function(d, y) {
    return n.call(this, d, y, e);
  }));
  const u = a.call(l, f, i);
  return o && r ? r(u) : u;
}
function yr(e, t, n, i) {
  const r = Jn(e);
  let s = n;
  return r !== e && (Be(e) ? n.length > 3 && (s = function(l, o, a) {
    return n.call(this, l, o, a, e);
  }) : s = function(l, o, a) {
    return n.call(this, l, _e(o), a, e);
  }), r[t](s, ...i);
}
function ai(e, t, n) {
  const i = X(e);
  Ae(i, "iterate", cn);
  const r = i[t](...n);
  return (r === -1 || r === !1) && zi(n[0]) ? (n[0] = X(n[0]), i[t](...n)) : r;
}
function zt(e, t, n = []) {
  ot(), Bi();
  const i = X(e)[t].apply(e, n);
  return ji(), at(), i;
}
const Rl = /* @__PURE__ */ Pi("__proto__,__v_isRef,__isVue"), fs = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ze)
);
function Nl(e) {
  ze(e) || (e = String(e));
  const t = X(this);
  return Ae(t, "has", e), t.hasOwnProperty(e);
}
class ds {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, i) {
    if (n === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, s = this._isShallow;
    if (n === "__v_isReactive")
      return !r;
    if (n === "__v_isReadonly")
      return r;
    if (n === "__v_isShallow")
      return s;
    if (n === "__v_raw")
      return i === (r ? s ? zl : vs : s ? ms : ps).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(i) ? t : void 0;
    const l = F(t);
    if (!r) {
      let a;
      if (l && (a = Vl[n]))
        return a;
      if (n === "hasOwnProperty")
        return Nl;
    }
    const o = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Se(t) ? t : i
    );
    if ((ze(n) ? fs.has(n) : Rl(n)) || (r || Ae(t, "get", n), s))
      return o;
    if (Se(o)) {
      const a = l && qi(n) ? o : o.value;
      return r && le(a) ? _i(a) : a;
    }
    return le(o) ? r ? _i(o) : Ui(o) : o;
  }
}
class hs extends ds {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, i, r) {
    let s = t[n];
    if (!this._isShallow) {
      const a = bt(s);
      if (!Be(i) && !bt(i) && (s = X(s), i = X(i)), !F(t) && Se(s) && !Se(i))
        return a || (s.value = i), !0;
    }
    const l = F(t) && qi(n) ? Number(n) < t.length : Q(t, n), o = Reflect.set(
      t,
      n,
      i,
      Se(t) ? t : r
    );
    return t === X(r) && (l ? Ve(i, s) && rt(t, "set", n, i) : rt(t, "add", n, i)), o;
  }
  deleteProperty(t, n) {
    const i = Q(t, n);
    t[n];
    const r = Reflect.deleteProperty(t, n);
    return r && i && rt(t, "delete", n, void 0), r;
  }
  has(t, n) {
    const i = Reflect.has(t, n);
    return (!ze(n) || !fs.has(n)) && Ae(t, "has", n), i;
  }
  ownKeys(t) {
    return Ae(
      t,
      "iterate",
      F(t) ? "length" : At
    ), Reflect.ownKeys(t);
  }
}
class ql extends ds {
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
const Fl = /* @__PURE__ */ new hs(), Dl = /* @__PURE__ */ new ql(), Bl = /* @__PURE__ */ new hs(!0);
const yi = (e) => e, wn = (e) => Reflect.getPrototypeOf(e);
function jl(e, t, n) {
  return function(...i) {
    const r = this.__v_raw, s = X(r), l = Ot(s), o = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, f = r[e](...i), u = n ? yi : t ? Vn : _e;
    return !t && Ae(
      s,
      "iterate",
      a ? bi : At
    ), {
      // iterator protocol
      next() {
        const { value: d, done: y } = f.next();
        return y ? { value: d, done: y } : {
          value: o ? [u(d[0]), u(d[1])] : u(d),
          done: y
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Cn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ll(e, t) {
  const n = {
    get(r) {
      const s = this.__v_raw, l = X(s), o = X(r);
      e || (Ve(r, o) && Ae(l, "get", r), Ae(l, "get", o));
      const { has: a } = wn(l), f = t ? yi : e ? Vn : _e;
      if (a.call(l, r))
        return f(s.get(r));
      if (a.call(l, o))
        return f(s.get(o));
      s !== l && s.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && Ae(X(r), "iterate", At), r.size;
    },
    has(r) {
      const s = this.__v_raw, l = X(s), o = X(r);
      return e || (Ve(r, o) && Ae(l, "has", r), Ae(l, "has", o)), r === o ? s.has(r) : s.has(r) || s.has(o);
    },
    forEach(r, s) {
      const l = this, o = l.__v_raw, a = X(o), f = t ? yi : e ? Vn : _e;
      return !e && Ae(a, "iterate", At), o.forEach((u, d) => r.call(s, f(u), f(d), l));
    }
  };
  return we(
    n,
    e ? {
      add: Cn("add"),
      set: Cn("set"),
      delete: Cn("delete"),
      clear: Cn("clear")
    } : {
      add(r) {
        !t && !Be(r) && !bt(r) && (r = X(r));
        const s = X(this);
        return wn(s).has.call(s, r) || (s.add(r), rt(s, "add", r, r)), this;
      },
      set(r, s) {
        !t && !Be(s) && !bt(s) && (s = X(s));
        const l = X(this), { has: o, get: a } = wn(l);
        let f = o.call(l, r);
        f || (r = X(r), f = o.call(l, r));
        const u = a.call(l, r);
        return l.set(r, s), f ? Ve(s, u) && rt(l, "set", r, s) : rt(l, "add", r, s), this;
      },
      delete(r) {
        const s = X(this), { has: l, get: o } = wn(s);
        let a = l.call(s, r);
        a || (r = X(r), a = l.call(s, r)), o && o.call(s, r);
        const f = s.delete(r);
        return a && rt(s, "delete", r, void 0), f;
      },
      clear() {
        const r = X(this), s = r.size !== 0, l = r.clear();
        return s && rt(
          r,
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
  ].forEach((r) => {
    n[r] = jl(r, e, t);
  }), n;
}
function Hi(e, t) {
  const n = Ll(e, t);
  return (i, r, s) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? i : Reflect.get(
    Q(n, r) && r in i ? n : i,
    r,
    s
  );
}
const Hl = {
  get: /* @__PURE__ */ Hi(!1, !1)
}, Ul = {
  get: /* @__PURE__ */ Hi(!1, !0)
}, Kl = {
  get: /* @__PURE__ */ Hi(!0, !1)
};
const ps = /* @__PURE__ */ new WeakMap(), ms = /* @__PURE__ */ new WeakMap(), vs = /* @__PURE__ */ new WeakMap(), zl = /* @__PURE__ */ new WeakMap();
function Wl(e) {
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
function Gl(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Wl(bl(e));
}
function Ui(e) {
  return bt(e) ? e : Ki(
    e,
    !1,
    Fl,
    Hl,
    ps
  );
}
function Jl(e) {
  return Ki(
    e,
    !1,
    Bl,
    Ul,
    ms
  );
}
function _i(e) {
  return Ki(
    e,
    !0,
    Dl,
    Kl,
    vs
  );
}
function Ki(e, t, n, i, r) {
  if (!le(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const s = Gl(e);
  if (s === 0)
    return e;
  const l = r.get(e);
  if (l)
    return l;
  const o = new Proxy(
    e,
    s === 2 ? i : n
  );
  return r.set(e, o), o;
}
function Vt(e) {
  return bt(e) ? Vt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function bt(e) {
  return !!(e && e.__v_isReadonly);
}
function Be(e) {
  return !!(e && e.__v_isShallow);
}
function zi(e) {
  return e ? !!e.__v_raw : !1;
}
function X(e) {
  const t = e && e.__v_raw;
  return t ? X(t) : e;
}
function Yl(e) {
  return !Q(e, "__v_skip") && Object.isExtensible(e) && Qr(e, "__v_skip", !0), e;
}
const _e = (e) => le(e) ? Ui(e) : e, Vn = (e) => le(e) ? _i(e) : e;
function Se(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function J(e) {
  return bs(e, !1);
}
function gs(e) {
  return bs(e, !0);
}
function bs(e, t) {
  return Se(e) ? e : new Xl(e, t);
}
class Xl {
  constructor(t, n) {
    this.dep = new Gn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : X(t), this._value = n ? t : _e(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, i = this.__v_isShallow || Be(t) || bt(t);
    t = i ? t : X(t), Ve(t, n) && (this._rawValue = t, this._value = i ? t : _e(t), this.dep.trigger());
  }
}
function Zl(e) {
  e.dep && e.dep.trigger();
}
function M(e) {
  return Se(e) ? e.value : e;
}
function ys(e) {
  return z(e) ? e() : M(e);
}
const Ql = {
  get: (e, t, n) => t === "__v_raw" ? e : M(Reflect.get(e, t, n)),
  set: (e, t, n, i) => {
    const r = e[t];
    return Se(r) && !Se(n) ? (r.value = n, !0) : Reflect.set(e, t, n, i);
  }
};
function _s(e) {
  return Vt(e) ? e : new Proxy(e, Ql);
}
class eo {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Gn(), { get: i, set: r } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = i, this._set = r;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function to(e) {
  return new eo(e);
}
function Wi(e) {
  const t = F(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = io(e, n);
  return t;
}
class no {
  constructor(t, n, i) {
    this._object = t, this._key = n, this._defaultValue = i, this.__v_isRef = !0, this._value = void 0;
  }
  get value() {
    const t = this._object[this._key];
    return this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    this._object[this._key] = t;
  }
  get dep() {
    return Ol(X(this._object), this._key);
  }
}
function io(e, t, n) {
  const i = e[t];
  return Se(i) ? i : new no(e, t, n);
}
class ro {
  constructor(t, n, i) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Gn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = un - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = i;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ue !== this)
      return ss(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return as(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function so(e, t, n = !1) {
  let i, r;
  return z(e) ? i = e : (i = e.get, r = e.set), new ro(i, r, n);
}
const En = {}, Pn = /* @__PURE__ */ new WeakMap();
let Et;
function lo(e, t = !1, n = Et) {
  if (n) {
    let i = Pn.get(n);
    i || Pn.set(n, i = []), i.push(e);
  }
}
function oo(e, t, n = Z) {
  const { immediate: i, deep: r, once: s, scheduler: l, augmentJob: o, call: a } = n, f = (w) => r ? w : Be(w) || r === !1 || r === 0 ? st(w, 1) : st(w);
  let u, d, y, g, v = !1, I = !1;
  if (Se(e) ? (d = () => e.value, v = Be(e)) : Vt(e) ? (d = () => f(e), v = !0) : F(e) ? (I = !0, v = e.some((w) => Vt(w) || Be(w)), d = () => e.map((w) => {
    if (Se(w))
      return w.value;
    if (Vt(w))
      return f(w);
    if (z(w))
      return a ? a(w, 2) : w();
  })) : z(e) ? t ? d = a ? () => a(e, 2) : e : d = () => {
    if (y) {
      ot();
      try {
        y();
      } finally {
        at();
      }
    }
    const w = Et;
    Et = u;
    try {
      return a ? a(e, 3, [g]) : e(g);
    } finally {
      Et = w;
    }
  } : d = Qe, t && r) {
    const w = d, L = r === !0 ? 1 / 0 : r;
    d = () => st(w(), L);
  }
  const O = $l(), T = () => {
    u.stop(), O && O.active && Ni(O.effects, u);
  };
  if (s && t) {
    const w = t;
    t = (...L) => {
      w(...L), T();
    };
  }
  let q = I ? new Array(e.length).fill(En) : En;
  const V = (w) => {
    if (!(!(u.flags & 1) || !u.dirty && !w))
      if (t) {
        const L = u.run();
        if (r || v || (I ? L.some((re, te) => Ve(re, q[te])) : Ve(L, q))) {
          y && y();
          const re = Et;
          Et = u;
          try {
            const te = [
              L,
              // pass undefined as the old value when it's changed for the first time
              q === En ? void 0 : I && q[0] === En ? [] : q,
              g
            ];
            q = L, a ? a(t, 3, te) : (
              // @ts-expect-error
              t(...te)
            );
          } finally {
            Et = re;
          }
        }
      } else
        u.run();
  };
  return o && o(V), u = new is(d), u.scheduler = l ? () => l(V, !1) : V, g = (w) => lo(w, !1, u), y = u.onStop = () => {
    const w = Pn.get(u);
    if (w) {
      if (a)
        a(w, 4);
      else
        for (const L of w) L();
      Pn.delete(u);
    }
  }, t ? i ? V(!0) : q = u.run() : l ? l(V.bind(null, !0), !0) : u.run(), T.pause = u.pause.bind(u), T.resume = u.resume.bind(u), T.stop = T, T;
}
function st(e, t = 1 / 0, n) {
  if (t <= 0 || !le(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Se(e))
    st(e.value, t, n);
  else if (F(e))
    for (let i = 0; i < e.length; i++)
      st(e[i], t, n);
  else if (Bt(e) || Ot(e))
    e.forEach((i) => {
      st(i, t, n);
    });
  else if (Zr(e)) {
    for (const i in e)
      st(e[i], t, n);
    for (const i of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, i) && st(e[i], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function yn(e, t, n, i) {
  try {
    return i ? e(...i) : e();
  } catch (r) {
    Yn(r, t, n);
  }
}
function et(e, t, n, i) {
  if (z(e)) {
    const r = yn(e, t, n, i);
    return r && Yr(r) && r.catch((s) => {
      Yn(s, t, n);
    }), r;
  }
  if (F(e)) {
    const r = [];
    for (let s = 0; s < e.length; s++)
      r.push(et(e[s], t, n, i));
    return r;
  }
}
function Yn(e, t, n, i = !0) {
  const r = t ? t.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: l } = t && t.appContext.config || Z;
  if (t) {
    let o = t.parent;
    const a = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const u = o.ec;
      if (u) {
        for (let d = 0; d < u.length; d++)
          if (u[d](e, a, f) === !1)
            return;
      }
      o = o.parent;
    }
    if (s) {
      ot(), yn(s, null, 10, [
        e,
        a,
        f
      ]), at();
      return;
    }
  }
  ao(e, n, r, i, l);
}
function ao(e, t, n, i = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const $e = [];
let Xe = -1;
const Pt = [];
let pt = null, Tt = 0;
const xs = /* @__PURE__ */ Promise.resolve();
let Rn = null;
function _t(e) {
  const t = Rn || xs;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function uo(e) {
  let t = Xe + 1, n = $e.length;
  for (; t < n; ) {
    const i = t + n >>> 1, r = $e[i], s = fn(r);
    s < e || s === e && r.flags & 2 ? t = i + 1 : n = i;
  }
  return t;
}
function Gi(e) {
  if (!(e.flags & 1)) {
    const t = fn(e), n = $e[$e.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= fn(n) ? $e.push(e) : $e.splice(uo(t), 0, e), e.flags |= 1, Ss();
  }
}
function Ss() {
  Rn || (Rn = xs.then(Cs));
}
function co(e) {
  F(e) ? Pt.push(...e) : pt && e.id === -1 ? pt.splice(Tt + 1, 0, e) : e.flags & 1 || (Pt.push(e), e.flags |= 1), Ss();
}
function _r(e, t, n = Xe + 1) {
  for (; n < $e.length; n++) {
    const i = $e[n];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid)
        continue;
      $e.splice(n, 1), n--, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function ws(e) {
  if (Pt.length) {
    const t = [...new Set(Pt)].sort(
      (n, i) => fn(n) - fn(i)
    );
    if (Pt.length = 0, pt) {
      pt.push(...t);
      return;
    }
    for (pt = t, Tt = 0; Tt < pt.length; Tt++) {
      const n = pt[Tt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    pt = null, Tt = 0;
  }
}
const fn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Cs(e) {
  try {
    for (Xe = 0; Xe < $e.length; Xe++) {
      const t = $e[Xe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), yn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Xe < $e.length; Xe++) {
      const t = $e[Xe];
      t && (t.flags &= -2);
    }
    Xe = -1, $e.length = 0, ws(), Rn = null, ($e.length || Pt.length) && Cs();
  }
}
let xe = null, Es = null;
function Nn(e) {
  const t = xe;
  return xe = e, Es = e && e.type.__scopeId || null, t;
}
function he(e, t = xe, n) {
  if (!t || e._n)
    return e;
  const i = (...r) => {
    i._d && jn(-1);
    const s = Nn(t);
    let l;
    try {
      l = e(...r);
    } finally {
      Nn(s), i._d && jn(1);
    }
    return l;
  };
  return i._n = !0, i._c = !0, i._d = !0, i;
}
function Yt(e, t) {
  if (xe === null)
    return e;
  const n = ni(xe), i = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [s, l, o, a = Z] = t[r];
    s && (z(s) && (s = {
      mounted: s,
      updated: s
    }), s.deep && st(l), i.push({
      dir: s,
      instance: n,
      value: l,
      oldValue: void 0,
      arg: o,
      modifiers: a
    }));
  }
  return e;
}
function wt(e, t, n, i) {
  const r = e.dirs, s = t && t.dirs;
  for (let l = 0; l < r.length; l++) {
    const o = r[l];
    s && (o.oldValue = s[l].value);
    let a = o.dir[i];
    a && (ot(), et(a, n, 8, [
      e.el,
      o,
      e,
      t
    ]), at());
  }
}
const fo = Symbol("_vte"), ho = (e) => e.__isTeleport, po = Symbol("_leaveCb");
function Ji(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ji(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Le(e, t) {
  return z(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    we({ name: e.name }, t, { setup: e })
  ) : e;
}
function Yi() {
  const e = ft();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function As(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const qn = /* @__PURE__ */ new WeakMap();
function tn(e, t, n, i, r = !1) {
  if (F(e)) {
    e.forEach(
      (v, I) => tn(
        v,
        t && (F(t) ? t[I] : t),
        n,
        i,
        r
      )
    );
    return;
  }
  if (Rt(i) && !r) {
    i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && tn(e, t, n, i.component.subTree);
    return;
  }
  const s = i.shapeFlag & 4 ? ni(i.component) : i.el, l = r ? null : s, { i: o, r: a } = e, f = t && t.r, u = o.refs === Z ? o.refs = {} : o.refs, d = o.setupState, y = X(d), g = d === Z ? Jr : (v) => Q(y, v);
  if (f != null && f !== a) {
    if (xr(t), pe(f))
      u[f] = null, g(f) && (d[f] = null);
    else if (Se(f)) {
      f.value = null;
      const v = t;
      v.k && (u[v.k] = null);
    }
  }
  if (z(a))
    yn(a, o, 12, [l, u]);
  else {
    const v = pe(a), I = Se(a);
    if (v || I) {
      const O = () => {
        if (e.f) {
          const T = v ? g(a) ? d[a] : u[a] : a.value;
          if (r)
            F(T) && Ni(T, s);
          else if (F(T))
            T.includes(s) || T.push(s);
          else if (v)
            u[a] = [s], g(a) && (d[a] = u[a]);
          else {
            const q = [s];
            a.value = q, e.k && (u[e.k] = q);
          }
        } else v ? (u[a] = l, g(a) && (d[a] = l)) : I && (a.value = l, e.k && (u[e.k] = l));
      };
      if (l) {
        const T = () => {
          O(), qn.delete(e);
        };
        T.id = -1, qn.set(e, T), qe(T, n);
      } else
        xr(e), O();
    }
  }
}
function xr(e) {
  const t = qn.get(e);
  t && (t.flags |= 8, qn.delete(e));
}
Wn().requestIdleCallback;
Wn().cancelIdleCallback;
const Rt = (e) => !!e.type.__asyncLoader, Is = (e) => e.type.__isKeepAlive;
function mo(e, t) {
  Ms(e, "a", t);
}
function vo(e, t) {
  Ms(e, "da", t);
}
function Ms(e, t, n = Ie) {
  const i = e.__wdc || (e.__wdc = () => {
    let r = n;
    for (; r; ) {
      if (r.isDeactivated)
        return;
      r = r.parent;
    }
    return e();
  });
  if (Xn(t, i, n), n) {
    let r = n.parent;
    for (; r && r.parent; )
      Is(r.parent.vnode) && go(i, t, n, r), r = r.parent;
  }
}
function go(e, t, n, i) {
  const r = Xn(
    t,
    e,
    i,
    !0
    /* prepend */
  );
  _n(() => {
    Ni(i[t], r);
  }, n);
}
function Xn(e, t, n = Ie, i = !1) {
  if (n) {
    const r = n[e] || (n[e] = []), s = t.__weh || (t.__weh = (...l) => {
      ot();
      const o = xn(n), a = et(t, n, e, l);
      return o(), at(), a;
    });
    return i ? r.unshift(s) : r.push(s), s;
  }
}
const ct = (e) => (t, n = Ie) => {
  (!vn || e === "sp") && Xn(e, (...i) => t(...i), n);
}, bo = ct("bm"), dn = ct("m"), yo = ct(
  "bu"
), Fn = ct("u"), xi = ct(
  "bum"
), _n = ct("um"), _o = ct(
  "sp"
), xo = ct("rtg"), So = ct("rtc");
function wo(e, t = Ie) {
  Xn("ec", e, t);
}
const Co = "components", $s = Symbol.for("v-ndc");
function Eo(e) {
  return pe(e) ? Ao(Co, e, !1) || e : e || $s;
}
function Ao(e, t, n = !0, i = !1) {
  const r = xe || Ie;
  if (r) {
    const s = r.type;
    {
      const o = ha(
        s,
        !1
      );
      if (o && (o === t || o === De(t) || o === zn(De(t))))
        return s;
    }
    const l = (
      // local registration
      // check instance[type] first which is resolved for options API
      Sr(r[e] || s[e], t) || // global registration
      Sr(r.appContext[e], t)
    );
    return !l && i ? s : l;
  }
}
function Sr(e, t) {
  return e && (e[t] || e[De(t)] || e[zn(De(t))]);
}
function Nt(e, t, n, i) {
  let r;
  const s = n, l = F(e);
  if (l || pe(e)) {
    const o = l && Vt(e);
    let a = !1, f = !1;
    o && (a = !Be(e), f = bt(e), e = Jn(e)), r = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      r[u] = t(
        a ? f ? Vn(_e(e[u])) : _e(e[u]) : e[u],
        u,
        void 0,
        s
      );
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let o = 0; o < e; o++)
      r[o] = t(o + 1, o, void 0, s);
  } else if (le(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (o, a) => t(o, a, void 0, s)
      );
    else {
      const o = Object.keys(e);
      r = new Array(o.length);
      for (let a = 0, f = o.length; a < f; a++) {
        const u = o[a];
        r[a] = t(e[u], u, a, s);
      }
    }
  else
    r = [];
  return r;
}
function Re(e, t, n = {}, i, r) {
  if (xe.ce || xe.parent && Rt(xe.parent) && xe.parent.ce) {
    const f = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), N(), fe(
      de,
      null,
      [ee("slot", n, i)],
      f ? -2 : 64
    );
  }
  let s = e[t];
  s && s._c && (s._d = !1), N();
  const l = s && Ts(s(n)), o = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  l && l.key, a = fe(
    de,
    {
      key: (o && !ze(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!l && i ? "_fb" : "")
    },
    l || [],
    l && e._ === 1 ? 64 : -2
  );
  return a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), s && s._c && (s._d = !0), a;
}
function Ts(e) {
  return e.some((t) => mn(t) ? !(t.type === tt || t.type === de && !Ts(t.children)) : !0) ? e : null;
}
const Si = (e) => e ? Zs(e) ? ni(e) : Si(e.parent) : null, nn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ we(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Si(e.parent),
    $root: (e) => Si(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Os(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Gi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = _t.bind(e.proxy)),
    $watch: (e) => Yo.bind(e)
  })
), ui = (e, t) => e !== Z && !e.__isScriptSetup && Q(e, t), Io = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: i, data: r, props: s, accessCache: l, type: o, appContext: a } = e;
    let f;
    if (t[0] !== "$") {
      const g = l[t];
      if (g !== void 0)
        switch (g) {
          case 1:
            return i[t];
          case 2:
            return r[t];
          case 4:
            return n[t];
          case 3:
            return s[t];
        }
      else {
        if (ui(i, t))
          return l[t] = 1, i[t];
        if (r !== Z && Q(r, t))
          return l[t] = 2, r[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (f = e.propsOptions[0]) && Q(f, t)
        )
          return l[t] = 3, s[t];
        if (n !== Z && Q(n, t))
          return l[t] = 4, n[t];
        wi && (l[t] = 0);
      }
    }
    const u = nn[t];
    let d, y;
    if (u)
      return t === "$attrs" && Ae(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = o.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== Z && Q(n, t))
      return l[t] = 4, n[t];
    if (
      // global properties
      y = a.config.globalProperties, Q(y, t)
    )
      return y[t];
  },
  set({ _: e }, t, n) {
    const { data: i, setupState: r, ctx: s } = e;
    return ui(r, t) ? (r[t] = n, !0) : i !== Z && Q(i, t) ? (i[t] = n, !0) : Q(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (s[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: r, propsOptions: s, type: l }
  }, o) {
    let a, f;
    return !!(n[o] || e !== Z && o[0] !== "$" && Q(e, o) || ui(t, o) || (a = s[0]) && Q(a, o) || Q(i, o) || Q(nn, o) || Q(r.config.globalProperties, o) || (f = l.__cssModules) && f[o]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Q(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Mo() {
  return $o().attrs;
}
function $o(e) {
  const t = ft();
  return t.setupContext || (t.setupContext = el(t));
}
function Dn(e) {
  return F(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function hn(e, t) {
  return !e || !t ? e || t : F(e) && F(t) ? e.concat(t) : we({}, Dn(e), Dn(t));
}
let wi = !0;
function To(e) {
  const t = Os(e), n = e.proxy, i = e.ctx;
  wi = !1, t.beforeCreate && wr(t.beforeCreate, e, "bc");
  const {
    // state
    data: r,
    computed: s,
    methods: l,
    watch: o,
    provide: a,
    inject: f,
    // lifecycle
    created: u,
    beforeMount: d,
    mounted: y,
    beforeUpdate: g,
    updated: v,
    activated: I,
    deactivated: O,
    beforeDestroy: T,
    beforeUnmount: q,
    destroyed: V,
    unmounted: w,
    render: L,
    renderTracked: re,
    renderTriggered: te,
    errorCaptured: U,
    serverPrefetch: ie,
    // public API
    expose: oe,
    inheritAttrs: be,
    // assets
    components: Ce,
    directives: Ee,
    filters: He
  } = t;
  if (f && ko(f, i, null), l)
    for (const p in l) {
      const _ = l[p];
      z(_) && (i[p] = _.bind(n));
    }
  if (r) {
    const p = r.call(n, n);
    le(p) && (e.data = Ui(p));
  }
  if (wi = !0, s)
    for (const p in s) {
      const _ = s[p], D = z(_) ? _.bind(n, n) : z(_.get) ? _.get.bind(n, n) : Qe, G = !z(_) && z(_.set) ? _.set.bind(n) : Qe, me = W({
        get: D,
        set: G
      });
      Object.defineProperty(i, p, {
        enumerable: !0,
        configurable: !0,
        get: () => me.value,
        set: (ge) => me.value = ge
      });
    }
  if (o)
    for (const p in o)
      ks(o[p], i, n, p);
  if (a) {
    const p = z(a) ? a.call(n) : a;
    Reflect.ownKeys(p).forEach((_) => {
      Ps(_, p[_]);
    });
  }
  u && wr(u, e, "c");
  function b(p, _) {
    F(_) ? _.forEach((D) => p(D.bind(n))) : _ && p(_.bind(n));
  }
  if (b(bo, d), b(dn, y), b(yo, g), b(Fn, v), b(mo, I), b(vo, O), b(wo, U), b(So, re), b(xo, te), b(xi, q), b(_n, w), b(_o, ie), F(oe))
    if (oe.length) {
      const p = e.exposed || (e.exposed = {});
      oe.forEach((_) => {
        Object.defineProperty(p, _, {
          get: () => n[_],
          set: (D) => n[_] = D,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  L && e.render === Qe && (e.render = L), be != null && (e.inheritAttrs = be), Ce && (e.components = Ce), Ee && (e.directives = Ee), ie && As(e);
}
function ko(e, t, n = Qe) {
  F(e) && (e = Ci(e));
  for (const i in e) {
    const r = e[i];
    let s;
    le(r) ? "default" in r ? s = rn(
      r.from || i,
      r.default,
      !0
    ) : s = rn(r.from || i) : s = rn(r), Se(s) ? Object.defineProperty(t, i, {
      enumerable: !0,
      configurable: !0,
      get: () => s.value,
      set: (l) => s.value = l
    }) : t[i] = s;
  }
}
function wr(e, t, n) {
  et(
    F(e) ? e.map((i) => i.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function ks(e, t, n, i) {
  let r = i.includes(".") ? zs(n, i) : () => n[i];
  if (pe(e)) {
    const s = t[e];
    z(s) && ve(r, s);
  } else if (z(e))
    ve(r, e.bind(n));
  else if (le(e))
    if (F(e))
      e.forEach((s) => ks(s, t, n, i));
    else {
      const s = z(e.handler) ? e.handler.bind(n) : t[e.handler];
      z(s) && ve(r, s, e);
    }
}
function Os(e) {
  const t = e.type, { mixins: n, extends: i } = t, {
    mixins: r,
    optionsCache: s,
    config: { optionMergeStrategies: l }
  } = e.appContext, o = s.get(t);
  let a;
  return o ? a = o : !r.length && !n && !i ? a = t : (a = {}, r.length && r.forEach(
    (f) => Bn(a, f, l, !0)
  ), Bn(a, t, l)), le(t) && s.set(t, a), a;
}
function Bn(e, t, n, i = !1) {
  const { mixins: r, extends: s } = t;
  s && Bn(e, s, n, !0), r && r.forEach(
    (l) => Bn(e, l, n, !0)
  );
  for (const l in t)
    if (!(i && l === "expose")) {
      const o = Oo[l] || n && n[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const Oo = {
  data: Cr,
  props: Er,
  emits: Er,
  // objects
  methods: Xt,
  computed: Xt,
  // lifecycle
  beforeCreate: Me,
  created: Me,
  beforeMount: Me,
  mounted: Me,
  beforeUpdate: Me,
  updated: Me,
  beforeDestroy: Me,
  beforeUnmount: Me,
  destroyed: Me,
  unmounted: Me,
  activated: Me,
  deactivated: Me,
  errorCaptured: Me,
  serverPrefetch: Me,
  // assets
  components: Xt,
  directives: Xt,
  // watch
  watch: Po,
  // provide / inject
  provide: Cr,
  inject: Vo
};
function Cr(e, t) {
  return t ? e ? function() {
    return we(
      z(e) ? e.call(this, this) : e,
      z(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Vo(e, t) {
  return Xt(Ci(e), Ci(t));
}
function Ci(e) {
  if (F(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Me(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Xt(e, t) {
  return e ? we(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Er(e, t) {
  return e ? F(e) && F(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : we(
    /* @__PURE__ */ Object.create(null),
    Dn(e),
    Dn(t ?? {})
  ) : t;
}
function Po(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = we(/* @__PURE__ */ Object.create(null), e);
  for (const i in t)
    n[i] = Me(e[i], t[i]);
  return n;
}
function Vs() {
  return {
    app: null,
    config: {
      isNativeTag: Jr,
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
let Ro = 0;
function No(e, t) {
  return function(i, r = null) {
    z(i) || (i = we({}, i)), r != null && !le(r) && (r = null);
    const s = Vs(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let a = !1;
    const f = s.app = {
      _uid: Ro++,
      _component: i,
      _props: r,
      _container: null,
      _context: s,
      _instance: null,
      version: ma,
      get config() {
        return s.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return l.has(u) || (u && z(u.install) ? (l.add(u), u.install(f, ...d)) : z(u) && (l.add(u), u(f, ...d))), f;
      },
      mixin(u) {
        return s.mixins.includes(u) || s.mixins.push(u), f;
      },
      component(u, d) {
        return d ? (s.components[u] = d, f) : s.components[u];
      },
      directive(u, d) {
        return d ? (s.directives[u] = d, f) : s.directives[u];
      },
      mount(u, d, y) {
        if (!a) {
          const g = f._ceVNode || ee(i, r);
          return g.appContext = s, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(g, u, y), a = !0, f._container = u, u.__vue_app__ = f, ni(g.component);
        }
      },
      onUnmount(u) {
        o.push(u);
      },
      unmount() {
        a && (et(
          o,
          f._instance,
          16
        ), e(null, f._container), delete f._container.__vue_app__);
      },
      provide(u, d) {
        return s.provides[u] = d, f;
      },
      runWithContext(u) {
        const d = qt;
        qt = f;
        try {
          return u();
        } finally {
          qt = d;
        }
      }
    };
    return f;
  };
}
let qt = null;
function Ps(e, t) {
  if (Ie) {
    let n = Ie.provides;
    const i = Ie.parent && Ie.parent.provides;
    i === n && (n = Ie.provides = Object.create(i)), n[e] = t;
  }
}
function rn(e, t, n = !1) {
  const i = ft();
  if (i || qt) {
    let r = qt ? qt._context.provides : i ? i.parent == null || i.ce ? i.vnode.appContext && i.vnode.appContext.provides : i.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return n && z(t) ? t.call(i && i.proxy) : t;
  }
}
const Rs = {}, Ns = () => Object.create(Rs), qs = (e) => Object.getPrototypeOf(e) === Rs;
function qo(e, t, n, i = !1) {
  const r = {}, s = Ns();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Fs(e, t, r, s);
  for (const l in e.propsOptions[0])
    l in r || (r[l] = void 0);
  n ? e.props = i ? r : Jl(r) : e.type.props ? e.props = r : e.props = s, e.attrs = s;
}
function Fo(e, t, n, i) {
  const {
    props: r,
    attrs: s,
    vnode: { patchFlag: l }
  } = e, o = X(r), [a] = e.propsOptions;
  let f = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (i || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const u = e.vnode.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        let y = u[d];
        if (ei(e.emitsOptions, y))
          continue;
        const g = t[y];
        if (a)
          if (Q(s, y))
            g !== s[y] && (s[y] = g, f = !0);
          else {
            const v = De(y);
            r[v] = Ei(
              a,
              o,
              v,
              g,
              e,
              !1
            );
          }
        else
          g !== s[y] && (s[y] = g, f = !0);
      }
    }
  } else {
    Fs(e, t, r, s) && (f = !0);
    let u;
    for (const d in o)
      (!t || // for camelCase
      !Q(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = ut(d)) === d || !Q(t, u))) && (a ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (r[d] = Ei(
        a,
        o,
        d,
        void 0,
        e,
        !0
      )) : delete r[d]);
    if (s !== o)
      for (const d in s)
        (!t || !Q(t, d)) && (delete s[d], f = !0);
  }
  f && rt(e.attrs, "set", "");
}
function Fs(e, t, n, i) {
  const [r, s] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let a in t) {
      if (Zt(a))
        continue;
      const f = t[a];
      let u;
      r && Q(r, u = De(a)) ? !s || !s.includes(u) ? n[u] = f : (o || (o = {}))[u] = f : ei(e.emitsOptions, a) || (!(a in i) || f !== i[a]) && (i[a] = f, l = !0);
    }
  if (s) {
    const a = X(n), f = o || Z;
    for (let u = 0; u < s.length; u++) {
      const d = s[u];
      n[d] = Ei(
        r,
        a,
        d,
        f[d],
        e,
        !Q(f, d)
      );
    }
  }
  return l;
}
function Ei(e, t, n, i, r, s) {
  const l = e[n];
  if (l != null) {
    const o = Q(l, "default");
    if (o && i === void 0) {
      const a = l.default;
      if (l.type !== Function && !l.skipFactory && z(a)) {
        const { propsDefaults: f } = r;
        if (n in f)
          i = f[n];
        else {
          const u = xn(r);
          i = f[n] = a.call(
            null,
            t
          ), u();
        }
      } else
        i = a;
      r.ce && r.ce._setProp(n, i);
    }
    l[
      0
      /* shouldCast */
    ] && (s && !o ? i = !1 : l[
      1
      /* shouldCastTrue */
    ] && (i === "" || i === ut(n)) && (i = !0));
  }
  return i;
}
const Do = /* @__PURE__ */ new WeakMap();
function Ds(e, t, n = !1) {
  const i = n ? Do : t.propsCache, r = i.get(e);
  if (r)
    return r;
  const s = e.props, l = {}, o = [];
  let a = !1;
  if (!z(e)) {
    const u = (d) => {
      a = !0;
      const [y, g] = Ds(d, t, !0);
      we(l, y), g && o.push(...g);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!s && !a)
    return le(e) && i.set(e, kt), kt;
  if (F(s))
    for (let u = 0; u < s.length; u++) {
      const d = De(s[u]);
      Ar(d) && (l[d] = Z);
    }
  else if (s)
    for (const u in s) {
      const d = De(u);
      if (Ar(d)) {
        const y = s[u], g = l[d] = F(y) || z(y) ? { type: y } : we({}, y), v = g.type;
        let I = !1, O = !0;
        if (F(v))
          for (let T = 0; T < v.length; ++T) {
            const q = v[T], V = z(q) && q.name;
            if (V === "Boolean") {
              I = !0;
              break;
            } else V === "String" && (O = !1);
          }
        else
          I = z(v) && v.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = I, g[
          1
          /* shouldCastTrue */
        ] = O, (I || Q(g, "default")) && o.push(d);
      }
    }
  const f = [l, o];
  return le(e) && i.set(e, f), f;
}
function Ar(e) {
  return e[0] !== "$" && !Zt(e);
}
const Xi = (e) => e === "_" || e === "_ctx" || e === "$stable", Zi = (e) => F(e) ? e.map(Ze) : [Ze(e)], Bo = (e, t, n) => {
  if (t._n)
    return t;
  const i = he((...r) => Zi(t(...r)), n);
  return i._c = !1, i;
}, Bs = (e, t, n) => {
  const i = e._ctx;
  for (const r in e) {
    if (Xi(r)) continue;
    const s = e[r];
    if (z(s))
      t[r] = Bo(r, s, i);
    else if (s != null) {
      const l = Zi(s);
      t[r] = () => l;
    }
  }
}, js = (e, t) => {
  const n = Zi(t);
  e.slots.default = () => n;
}, Ls = (e, t, n) => {
  for (const i in t)
    (n || !Xi(i)) && (e[i] = t[i]);
}, jo = (e, t, n) => {
  const i = e.slots = Ns();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Ls(i, t, n), n && Qr(i, "_", r, !0)) : Bs(t, i);
  } else t && js(e, t);
}, Lo = (e, t, n) => {
  const { vnode: i, slots: r } = e;
  let s = !0, l = Z;
  if (i.shapeFlag & 32) {
    const o = t._;
    o ? n && o === 1 ? s = !1 : Ls(r, t, n) : (s = !t.$stable, Bs(t, r)), l = t;
  } else t && (js(e, t), l = { default: 1 });
  if (s)
    for (const o in r)
      !Xi(o) && l[o] == null && delete r[o];
}, qe = ia;
function Ho(e) {
  return Uo(e);
}
function Uo(e, t) {
  const n = Wn();
  n.__VUE__ = !0;
  const {
    insert: i,
    remove: r,
    patchProp: s,
    createElement: l,
    createText: o,
    createComment: a,
    setText: f,
    setElementText: u,
    parentNode: d,
    nextSibling: y,
    setScopeId: g = Qe,
    insertStaticContent: v
  } = e, I = (c, h, m, C = null, x = null, S = null, P = void 0, k = null, $ = !!h.dynamicChildren) => {
    if (c === h)
      return;
    c && !Wt(c, h) && (C = Sn(c), ge(c, x, S, !0), c = null), h.patchFlag === -2 && ($ = !1, h.dynamicChildren = null);
    const { type: E, ref: j, shapeFlag: R } = h;
    switch (E) {
      case ti:
        O(c, h, m, C);
        break;
      case tt:
        T(c, h, m, C);
        break;
      case fi:
        c == null && q(h, m, C, P);
        break;
      case de:
        Ce(
          c,
          h,
          m,
          C,
          x,
          S,
          P,
          k,
          $
        );
        break;
      default:
        R & 1 ? L(
          c,
          h,
          m,
          C,
          x,
          S,
          P,
          k,
          $
        ) : R & 6 ? Ee(
          c,
          h,
          m,
          C,
          x,
          S,
          P,
          k,
          $
        ) : (R & 64 || R & 128) && E.process(
          c,
          h,
          m,
          C,
          x,
          S,
          P,
          k,
          $,
          Ht
        );
    }
    j != null && x ? tn(j, c && c.ref, S, h || c, !h) : j == null && c && c.ref != null && tn(c.ref, null, S, c, !0);
  }, O = (c, h, m, C) => {
    if (c == null)
      i(
        h.el = o(h.children),
        m,
        C
      );
    else {
      const x = h.el = c.el;
      h.children !== c.children && f(x, h.children);
    }
  }, T = (c, h, m, C) => {
    c == null ? i(
      h.el = a(h.children || ""),
      m,
      C
    ) : h.el = c.el;
  }, q = (c, h, m, C) => {
    [c.el, c.anchor] = v(
      c.children,
      h,
      m,
      C,
      c.el,
      c.anchor
    );
  }, V = ({ el: c, anchor: h }, m, C) => {
    let x;
    for (; c && c !== h; )
      x = y(c), i(c, m, C), c = x;
    i(h, m, C);
  }, w = ({ el: c, anchor: h }) => {
    let m;
    for (; c && c !== h; )
      m = y(c), r(c), c = m;
    r(h);
  }, L = (c, h, m, C, x, S, P, k, $) => {
    h.type === "svg" ? P = "svg" : h.type === "math" && (P = "mathml"), c == null ? re(
      h,
      m,
      C,
      x,
      S,
      P,
      k,
      $
    ) : ie(
      c,
      h,
      x,
      S,
      P,
      k,
      $
    );
  }, re = (c, h, m, C, x, S, P, k) => {
    let $, E;
    const { props: j, shapeFlag: R, transition: B, dirs: H } = c;
    if ($ = c.el = l(
      c.type,
      S,
      j && j.is,
      j
    ), R & 8 ? u($, c.children) : R & 16 && U(
      c.children,
      $,
      null,
      C,
      x,
      ci(c, S),
      P,
      k
    ), H && wt(c, null, C, "created"), te($, c, c.scopeId, P, C), j) {
      for (const ae in j)
        ae !== "value" && !Zt(ae) && s($, ae, null, j[ae], S, C);
      "value" in j && s($, "value", null, j.value, S), (E = j.onVnodeBeforeMount) && Ye(E, C, c);
    }
    H && wt(c, null, C, "beforeMount");
    const Y = Ko(x, B);
    Y && B.beforeEnter($), i($, h, m), ((E = j && j.onVnodeMounted) || Y || H) && qe(() => {
      E && Ye(E, C, c), Y && B.enter($), H && wt(c, null, C, "mounted");
    }, x);
  }, te = (c, h, m, C, x) => {
    if (m && g(c, m), C)
      for (let S = 0; S < C.length; S++)
        g(c, C[S]);
    if (x) {
      let S = x.subTree;
      if (h === S || Js(S.type) && (S.ssContent === h || S.ssFallback === h)) {
        const P = x.vnode;
        te(
          c,
          P,
          P.scopeId,
          P.slotScopeIds,
          x.parent
        );
      }
    }
  }, U = (c, h, m, C, x, S, P, k, $ = 0) => {
    for (let E = $; E < c.length; E++) {
      const j = c[E] = k ? mt(c[E]) : Ze(c[E]);
      I(
        null,
        j,
        h,
        m,
        C,
        x,
        S,
        P,
        k
      );
    }
  }, ie = (c, h, m, C, x, S, P) => {
    const k = h.el = c.el;
    let { patchFlag: $, dynamicChildren: E, dirs: j } = h;
    $ |= c.patchFlag & 16;
    const R = c.props || Z, B = h.props || Z;
    let H;
    if (m && Ct(m, !1), (H = B.onVnodeBeforeUpdate) && Ye(H, m, h, c), j && wt(h, c, m, "beforeUpdate"), m && Ct(m, !0), (R.innerHTML && B.innerHTML == null || R.textContent && B.textContent == null) && u(k, ""), E ? oe(
      c.dynamicChildren,
      E,
      k,
      m,
      C,
      ci(h, x),
      S
    ) : P || _(
      c,
      h,
      k,
      null,
      m,
      C,
      ci(h, x),
      S,
      !1
    ), $ > 0) {
      if ($ & 16)
        be(k, R, B, m, x);
      else if ($ & 2 && R.class !== B.class && s(k, "class", null, B.class, x), $ & 4 && s(k, "style", R.style, B.style, x), $ & 8) {
        const Y = h.dynamicProps;
        for (let ae = 0; ae < Y.length; ae++) {
          const ne = Y[ae], Te = R[ne], ke = B[ne];
          (ke !== Te || ne === "value") && s(k, ne, Te, ke, x, m);
        }
      }
      $ & 1 && c.children !== h.children && u(k, h.children);
    } else !P && E == null && be(k, R, B, m, x);
    ((H = B.onVnodeUpdated) || j) && qe(() => {
      H && Ye(H, m, h, c), j && wt(h, c, m, "updated");
    }, C);
  }, oe = (c, h, m, C, x, S, P) => {
    for (let k = 0; k < h.length; k++) {
      const $ = c[k], E = h[k], j = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        $.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        ($.type === de || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Wt($, E) || // - In the case of a component, it could contain anything.
        $.shapeFlag & 198) ? d($.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          m
        )
      );
      I(
        $,
        E,
        j,
        null,
        C,
        x,
        S,
        P,
        !0
      );
    }
  }, be = (c, h, m, C, x) => {
    if (h !== m) {
      if (h !== Z)
        for (const S in h)
          !Zt(S) && !(S in m) && s(
            c,
            S,
            h[S],
            null,
            x,
            C
          );
      for (const S in m) {
        if (Zt(S)) continue;
        const P = m[S], k = h[S];
        P !== k && S !== "value" && s(c, S, k, P, x, C);
      }
      "value" in m && s(c, "value", h.value, m.value, x);
    }
  }, Ce = (c, h, m, C, x, S, P, k, $) => {
    const E = h.el = c ? c.el : o(""), j = h.anchor = c ? c.anchor : o("");
    let { patchFlag: R, dynamicChildren: B, slotScopeIds: H } = h;
    H && (k = k ? k.concat(H) : H), c == null ? (i(E, m, C), i(j, m, C), U(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      m,
      j,
      x,
      S,
      P,
      k,
      $
    )) : R > 0 && R & 64 && B && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (oe(
      c.dynamicChildren,
      B,
      m,
      x,
      S,
      P,
      k
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || x && h === x.subTree) && Hs(
      c,
      h,
      !0
      /* shallow */
    )) : _(
      c,
      h,
      m,
      j,
      x,
      S,
      P,
      k,
      $
    );
  }, Ee = (c, h, m, C, x, S, P, k, $) => {
    h.slotScopeIds = k, c == null ? h.shapeFlag & 512 ? x.ctx.activate(
      h,
      m,
      C,
      P,
      $
    ) : He(
      h,
      m,
      C,
      x,
      S,
      P,
      $
    ) : A(c, h, $);
  }, He = (c, h, m, C, x, S, P) => {
    const k = c.component = ua(
      c,
      C,
      x
    );
    if (Is(c) && (k.ctx.renderer = Ht), ca(k, !1, P), k.asyncDep) {
      if (x && x.registerDep(k, b, P), !c.el) {
        const $ = k.subTree = ee(tt);
        T(null, $, h, m), c.placeholder = $.el;
      }
    } else
      b(
        k,
        c,
        h,
        m,
        x,
        S,
        P
      );
  }, A = (c, h, m) => {
    const C = h.component = c.component;
    if (ta(c, h, m))
      if (C.asyncDep && !C.asyncResolved) {
        p(C, h, m);
        return;
      } else
        C.next = h, C.update();
    else
      h.el = c.el, C.vnode = h;
  }, b = (c, h, m, C, x, S, P) => {
    const k = () => {
      if (c.isMounted) {
        let { next: R, bu: B, u: H, parent: Y, vnode: ae } = c;
        {
          const Ge = Us(c);
          if (Ge) {
            R && (R.el = ae.el, p(c, R, P)), Ge.asyncDep.then(() => {
              c.isUnmounted || k();
            });
            return;
          }
        }
        let ne = R, Te;
        Ct(c, !1), R ? (R.el = ae.el, p(c, R, P)) : R = ae, B && Mn(B), (Te = R.props && R.props.onVnodeBeforeUpdate) && Ye(Te, Y, R, ae), Ct(c, !0);
        const ke = Mr(c), We = c.subTree;
        c.subTree = ke, I(
          We,
          ke,
          // parent may have changed if it's in a teleport
          d(We.el),
          // anchor may have changed if it's in a fragment
          Sn(We),
          c,
          x,
          S
        ), R.el = ke.el, ne === null && na(c, ke.el), H && qe(H, x), (Te = R.props && R.props.onVnodeUpdated) && qe(
          () => Ye(Te, Y, R, ae),
          x
        );
      } else {
        let R;
        const { el: B, props: H } = h, { bm: Y, m: ae, parent: ne, root: Te, type: ke } = c, We = Rt(h);
        Ct(c, !1), Y && Mn(Y), !We && (R = H && H.onVnodeBeforeMount) && Ye(R, ne, h), Ct(c, !0);
        {
          Te.ce && // @ts-expect-error _def is private
          Te.ce._def.shadowRoot !== !1 && Te.ce._injectChildStyle(ke);
          const Ge = c.subTree = Mr(c);
          I(
            null,
            Ge,
            m,
            C,
            c,
            x,
            S
          ), h.el = Ge.el;
        }
        if (ae && qe(ae, x), !We && (R = H && H.onVnodeMounted)) {
          const Ge = h;
          qe(
            () => Ye(R, ne, Ge),
            x
          );
        }
        (h.shapeFlag & 256 || ne && Rt(ne.vnode) && ne.vnode.shapeFlag & 256) && c.a && qe(c.a, x), c.isMounted = !0, h = m = C = null;
      }
    };
    c.scope.on();
    const $ = c.effect = new is(k);
    c.scope.off();
    const E = c.update = $.run.bind($), j = c.job = $.runIfDirty.bind($);
    j.i = c, j.id = c.uid, $.scheduler = () => Gi(j), Ct(c, !0), E();
  }, p = (c, h, m) => {
    h.component = c;
    const C = c.vnode.props;
    c.vnode = h, c.next = null, Fo(c, h.props, C, m), Lo(c, h.children, m), ot(), _r(c), at();
  }, _ = (c, h, m, C, x, S, P, k, $ = !1) => {
    const E = c && c.children, j = c ? c.shapeFlag : 0, R = h.children, { patchFlag: B, shapeFlag: H } = h;
    if (B > 0) {
      if (B & 128) {
        G(
          E,
          R,
          m,
          C,
          x,
          S,
          P,
          k,
          $
        );
        return;
      } else if (B & 256) {
        D(
          E,
          R,
          m,
          C,
          x,
          S,
          P,
          k,
          $
        );
        return;
      }
    }
    H & 8 ? (j & 16 && St(E, x, S), R !== E && u(m, R)) : j & 16 ? H & 16 ? G(
      E,
      R,
      m,
      C,
      x,
      S,
      P,
      k,
      $
    ) : St(E, x, S, !0) : (j & 8 && u(m, ""), H & 16 && U(
      R,
      m,
      C,
      x,
      S,
      P,
      k,
      $
    ));
  }, D = (c, h, m, C, x, S, P, k, $) => {
    c = c || kt, h = h || kt;
    const E = c.length, j = h.length, R = Math.min(E, j);
    let B;
    for (B = 0; B < R; B++) {
      const H = h[B] = $ ? mt(h[B]) : Ze(h[B]);
      I(
        c[B],
        H,
        m,
        null,
        x,
        S,
        P,
        k,
        $
      );
    }
    E > j ? St(
      c,
      x,
      S,
      !0,
      !1,
      R
    ) : U(
      h,
      m,
      C,
      x,
      S,
      P,
      k,
      $,
      R
    );
  }, G = (c, h, m, C, x, S, P, k, $) => {
    let E = 0;
    const j = h.length;
    let R = c.length - 1, B = j - 1;
    for (; E <= R && E <= B; ) {
      const H = c[E], Y = h[E] = $ ? mt(h[E]) : Ze(h[E]);
      if (Wt(H, Y))
        I(
          H,
          Y,
          m,
          null,
          x,
          S,
          P,
          k,
          $
        );
      else
        break;
      E++;
    }
    for (; E <= R && E <= B; ) {
      const H = c[R], Y = h[B] = $ ? mt(h[B]) : Ze(h[B]);
      if (Wt(H, Y))
        I(
          H,
          Y,
          m,
          null,
          x,
          S,
          P,
          k,
          $
        );
      else
        break;
      R--, B--;
    }
    if (E > R) {
      if (E <= B) {
        const H = B + 1, Y = H < j ? h[H].el : C;
        for (; E <= B; )
          I(
            null,
            h[E] = $ ? mt(h[E]) : Ze(h[E]),
            m,
            Y,
            x,
            S,
            P,
            k,
            $
          ), E++;
      }
    } else if (E > B)
      for (; E <= R; )
        ge(c[E], x, S, !0), E++;
    else {
      const H = E, Y = E, ae = /* @__PURE__ */ new Map();
      for (E = Y; E <= B; E++) {
        const Ne = h[E] = $ ? mt(h[E]) : Ze(h[E]);
        Ne.key != null && ae.set(Ne.key, E);
      }
      let ne, Te = 0;
      const ke = B - Y + 1;
      let We = !1, Ge = 0;
      const Ut = new Array(ke);
      for (E = 0; E < ke; E++) Ut[E] = 0;
      for (E = H; E <= R; E++) {
        const Ne = c[E];
        if (Te >= ke) {
          ge(Ne, x, S, !0);
          continue;
        }
        let Je;
        if (Ne.key != null)
          Je = ae.get(Ne.key);
        else
          for (ne = Y; ne <= B; ne++)
            if (Ut[ne - Y] === 0 && Wt(Ne, h[ne])) {
              Je = ne;
              break;
            }
        Je === void 0 ? ge(Ne, x, S, !0) : (Ut[Je - Y] = E + 1, Je >= Ge ? Ge = Je : We = !0, I(
          Ne,
          h[Je],
          m,
          null,
          x,
          S,
          P,
          k,
          $
        ), Te++);
      }
      const fr = We ? zo(Ut) : kt;
      for (ne = fr.length - 1, E = ke - 1; E >= 0; E--) {
        const Ne = Y + E, Je = h[Ne], dr = h[Ne + 1], hr = Ne + 1 < j ? (
          // #13559, fallback to el placeholder for unresolved async component
          dr.el || dr.placeholder
        ) : C;
        Ut[E] === 0 ? I(
          null,
          Je,
          m,
          hr,
          x,
          S,
          P,
          k,
          $
        ) : We && (ne < 0 || E !== fr[ne] ? me(Je, m, hr, 2) : ne--);
      }
    }
  }, me = (c, h, m, C, x = null) => {
    const { el: S, type: P, transition: k, children: $, shapeFlag: E } = c;
    if (E & 6) {
      me(c.component.subTree, h, m, C);
      return;
    }
    if (E & 128) {
      c.suspense.move(h, m, C);
      return;
    }
    if (E & 64) {
      P.move(c, h, m, Ht);
      return;
    }
    if (P === de) {
      i(S, h, m);
      for (let R = 0; R < $.length; R++)
        me($[R], h, m, C);
      i(c.anchor, h, m);
      return;
    }
    if (P === fi) {
      V(c, h, m);
      return;
    }
    if (C !== 2 && E & 1 && k)
      if (C === 0)
        k.beforeEnter(S), i(S, h, m), qe(() => k.enter(S), x);
      else {
        const { leave: R, delayLeave: B, afterLeave: H } = k, Y = () => {
          c.ctx.isUnmounted ? r(S) : i(S, h, m);
        }, ae = () => {
          S._isLeaving && S[po](
            !0
            /* cancelled */
          ), R(S, () => {
            Y(), H && H();
          });
        };
        B ? B(S, Y, ae) : ae();
      }
    else
      i(S, h, m);
  }, ge = (c, h, m, C = !1, x = !1) => {
    const {
      type: S,
      props: P,
      ref: k,
      children: $,
      dynamicChildren: E,
      shapeFlag: j,
      patchFlag: R,
      dirs: B,
      cacheIndex: H
    } = c;
    if (R === -2 && (x = !1), k != null && (ot(), tn(k, null, m, c, !0), at()), H != null && (h.renderCache[H] = void 0), j & 256) {
      h.ctx.deactivate(c);
      return;
    }
    const Y = j & 1 && B, ae = !Rt(c);
    let ne;
    if (ae && (ne = P && P.onVnodeBeforeUnmount) && Ye(ne, h, c), j & 6)
      Ue(c.component, m, C);
    else {
      if (j & 128) {
        c.suspense.unmount(m, C);
        return;
      }
      Y && wt(c, null, h, "beforeUnmount"), j & 64 ? c.type.remove(
        c,
        h,
        m,
        Ht,
        C
      ) : E && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !E.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (S !== de || R > 0 && R & 64) ? St(
        E,
        h,
        m,
        !1,
        !0
      ) : (S === de && R & 384 || !x && j & 16) && St($, h, m), C && ht(c);
    }
    (ae && (ne = P && P.onVnodeUnmounted) || Y) && qe(() => {
      ne && Ye(ne, h, c), Y && wt(c, null, h, "unmounted");
    }, m);
  }, ht = (c) => {
    const { type: h, el: m, anchor: C, transition: x } = c;
    if (h === de) {
      xt(m, C);
      return;
    }
    if (h === fi) {
      w(c);
      return;
    }
    const S = () => {
      r(m), x && !x.persisted && x.afterLeave && x.afterLeave();
    };
    if (c.shapeFlag & 1 && x && !x.persisted) {
      const { leave: P, delayLeave: k } = x, $ = () => P(m, S);
      k ? k(c.el, S, $) : $();
    } else
      S();
  }, xt = (c, h) => {
    let m;
    for (; c !== h; )
      m = y(c), r(c), c = m;
    r(h);
  }, Ue = (c, h, m) => {
    const { bum: C, scope: x, job: S, subTree: P, um: k, m: $, a: E } = c;
    Ir($), Ir(E), C && Mn(C), x.stop(), S && (S.flags |= 8, ge(P, c, h, m)), k && qe(k, h), qe(() => {
      c.isUnmounted = !0;
    }, h);
  }, St = (c, h, m, C = !1, x = !1, S = 0) => {
    for (let P = S; P < c.length; P++)
      ge(c[P], h, m, C, x);
  }, Sn = (c) => {
    if (c.shapeFlag & 6)
      return Sn(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const h = y(c.anchor || c.el), m = h && h[fo];
    return m ? y(m) : h;
  };
  let ii = !1;
  const cr = (c, h, m) => {
    c == null ? h._vnode && ge(h._vnode, null, null, !0) : I(
      h._vnode || null,
      c,
      h,
      null,
      null,
      null,
      m
    ), h._vnode = c, ii || (ii = !0, _r(), ws(), ii = !1);
  }, Ht = {
    p: I,
    um: ge,
    m: me,
    r: ht,
    mt: He,
    mc: U,
    pc: _,
    pbc: oe,
    n: Sn,
    o: e
  };
  return {
    render: cr,
    hydrate: void 0,
    createApp: No(cr)
  };
}
function ci({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ct({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ko(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Hs(e, t, n = !1) {
  const i = e.children, r = t.children;
  if (F(i) && F(r))
    for (let s = 0; s < i.length; s++) {
      const l = i[s];
      let o = r[s];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = r[s] = mt(r[s]), o.el = l.el), !n && o.patchFlag !== -2 && Hs(l, o)), o.type === ti && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = l.el), o.type === tt && !o.el && (o.el = l.el);
    }
}
function zo(e) {
  const t = e.slice(), n = [0];
  let i, r, s, l, o;
  const a = e.length;
  for (i = 0; i < a; i++) {
    const f = e[i];
    if (f !== 0) {
      if (r = n[n.length - 1], e[r] < f) {
        t[i] = r, n.push(i);
        continue;
      }
      for (s = 0, l = n.length - 1; s < l; )
        o = s + l >> 1, e[n[o]] < f ? s = o + 1 : l = o;
      f < e[n[s]] && (s > 0 && (t[i] = n[s - 1]), n[s] = i);
    }
  }
  for (s = n.length, l = n[s - 1]; s-- > 0; )
    n[s] = l, l = t[l];
  return n;
}
function Us(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Us(t);
}
function Ir(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Wo = Symbol.for("v-scx"), Go = () => rn(Wo);
function Ks(e, t) {
  return Zn(e, null, t);
}
function Jo(e, t) {
  return Zn(
    e,
    null,
    { flush: "sync" }
  );
}
function ve(e, t, n) {
  return Zn(e, t, n);
}
function Zn(e, t, n = Z) {
  const { immediate: i, deep: r, flush: s, once: l } = n, o = we({}, n), a = t && i || !t && s !== "post";
  let f;
  if (vn) {
    if (s === "sync") {
      const g = Go();
      f = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!a) {
      const g = () => {
      };
      return g.stop = Qe, g.resume = Qe, g.pause = Qe, g;
    }
  }
  const u = Ie;
  o.call = (g, v, I) => et(g, u, v, I);
  let d = !1;
  s === "post" ? o.scheduler = (g) => {
    qe(g, u && u.suspense);
  } : s !== "sync" && (d = !0, o.scheduler = (g, v) => {
    v ? g() : Gi(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), d && (g.flags |= 2, u && (g.id = u.uid, g.i = u));
  };
  const y = oo(e, t, o);
  return vn && (f ? f.push(y) : a && y()), y;
}
function Yo(e, t, n) {
  const i = this.proxy, r = pe(e) ? e.includes(".") ? zs(i, e) : () => i[e] : e.bind(i, i);
  let s;
  z(t) ? s = t : (s = t.handler, n = t);
  const l = xn(this), o = Zn(r, s.bind(i), n);
  return l(), o;
}
function zs(e, t) {
  const n = t.split(".");
  return () => {
    let i = e;
    for (let r = 0; r < n.length && i; r++)
      i = i[n[r]];
    return i;
  };
}
function Qn(e, t, n = Z) {
  const i = ft(), r = De(t), s = ut(t), l = Ws(e, r), o = to((a, f) => {
    let u, d = Z, y;
    return Jo(() => {
      const g = e[r];
      Ve(u, g) && (u = g, f());
    }), {
      get() {
        return a(), n.get ? n.get(u) : u;
      },
      set(g) {
        const v = n.set ? n.set(g) : g;
        if (!Ve(v, u) && !(d !== Z && Ve(g, d)))
          return;
        const I = i.vnode.props;
        I && // check if parent has passed v-model
        (t in I || r in I || s in I) && (`onUpdate:${t}` in I || `onUpdate:${r}` in I || `onUpdate:${s}` in I) || (u = g, f()), i.emit(`update:${t}`, v), Ve(g, v) && Ve(g, d) && !Ve(v, y) && f(), d = g, y = v;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? l || Z : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Ws = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${De(t)}Modifiers`] || e[`${ut(t)}Modifiers`];
function Xo(e, t, ...n) {
  if (e.isUnmounted) return;
  const i = e.vnode.props || Z;
  let r = n;
  const s = t.startsWith("update:"), l = s && Ws(i, t.slice(7));
  l && (l.trim && (r = n.map((u) => pe(u) ? u.trim() : u)), l.number && (r = n.map(kn)));
  let o, a = i[o = ri(t)] || // also try camelCase event handler (#2249)
  i[o = ri(De(t))];
  !a && s && (a = i[o = ri(ut(t))]), a && et(
    a,
    e,
    6,
    r
  );
  const f = i[o + "Once"];
  if (f) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, et(
      f,
      e,
      6,
      r
    );
  }
}
const Zo = /* @__PURE__ */ new WeakMap();
function Gs(e, t, n = !1) {
  const i = n ? Zo : t.emitsCache, r = i.get(e);
  if (r !== void 0)
    return r;
  const s = e.emits;
  let l = {}, o = !1;
  if (!z(e)) {
    const a = (f) => {
      const u = Gs(f, t, !0);
      u && (o = !0, we(l, u));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !s && !o ? (le(e) && i.set(e, null), null) : (F(s) ? s.forEach((a) => l[a] = null) : we(l, s), le(e) && i.set(e, l), l);
}
function ei(e, t) {
  return !e || !Un(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Q(e, t[0].toLowerCase() + t.slice(1)) || Q(e, ut(t)) || Q(e, t));
}
function Mr(e) {
  const {
    type: t,
    vnode: n,
    proxy: i,
    withProxy: r,
    propsOptions: [s],
    slots: l,
    attrs: o,
    emit: a,
    render: f,
    renderCache: u,
    props: d,
    data: y,
    setupState: g,
    ctx: v,
    inheritAttrs: I
  } = e, O = Nn(e);
  let T, q;
  try {
    if (n.shapeFlag & 4) {
      const w = r || i, L = w;
      T = Ze(
        f.call(
          L,
          w,
          u,
          d,
          g,
          y,
          v
        )
      ), q = o;
    } else {
      const w = t;
      T = Ze(
        w.length > 1 ? w(
          d,
          { attrs: o, slots: l, emit: a }
        ) : w(
          d,
          null
        )
      ), q = t.props ? o : Qo(o);
    }
  } catch (w) {
    sn.length = 0, Yn(w, e, 1), T = ee(tt);
  }
  let V = T;
  if (q && I !== !1) {
    const w = Object.keys(q), { shapeFlag: L } = V;
    w.length && L & 7 && (s && w.some(Ri) && (q = ea(
      q,
      s
    )), V = Mt(V, q, !1, !0));
  }
  return n.dirs && (V = Mt(V, null, !1, !0), V.dirs = V.dirs ? V.dirs.concat(n.dirs) : n.dirs), n.transition && Ji(V, n.transition), T = V, Nn(O), T;
}
const Qo = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Un(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ea = (e, t) => {
  const n = {};
  for (const i in e)
    (!Ri(i) || !(i.slice(9) in t)) && (n[i] = e[i]);
  return n;
};
function ta(e, t, n) {
  const { props: i, children: r, component: s } = e, { props: l, children: o, patchFlag: a } = t, f = s.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return i ? $r(i, l, f) : !!l;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const y = u[d];
        if (l[y] !== i[y] && !ei(f, y))
          return !0;
      }
    }
  } else
    return (r || o) && (!o || !o.$stable) ? !0 : i === l ? !1 : i ? l ? $r(i, l, f) : !0 : !!l;
  return !1;
}
function $r(e, t, n) {
  const i = Object.keys(t);
  if (i.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < i.length; r++) {
    const s = i[r];
    if (t[s] !== e[s] && !ei(n, s))
      return !0;
  }
  return !1;
}
function na({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.el = e.el), i === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Js = (e) => e.__isSuspense;
function ia(e, t) {
  t && t.pendingBranch ? F(e) ? t.effects.push(...e) : t.effects.push(e) : co(e);
}
const de = Symbol.for("v-fgt"), ti = Symbol.for("v-txt"), tt = Symbol.for("v-cmt"), fi = Symbol.for("v-stc"), sn = [];
let Fe = null;
function N(e = !1) {
  sn.push(Fe = e ? null : []);
}
function ra() {
  sn.pop(), Fe = sn[sn.length - 1] || null;
}
let pn = 1;
function jn(e, t = !1) {
  pn += e, e < 0 && Fe && t && (Fe.hasOnce = !0);
}
function Ys(e) {
  return e.dynamicChildren = pn > 0 ? Fe || kt : null, ra(), pn > 0 && Fe && Fe.push(e), e;
}
function K(e, t, n, i, r, s) {
  return Ys(
    ce(
      e,
      t,
      n,
      i,
      r,
      s,
      !0
    )
  );
}
function fe(e, t, n, i, r) {
  return Ys(
    ee(
      e,
      t,
      n,
      i,
      r,
      !0
    )
  );
}
function mn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Wt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Xs = ({ key: e }) => e ?? null, $n = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? pe(e) || Se(e) || z(e) ? { i: xe, r: e, k: t, f: !!n } : e : null);
function ce(e, t = null, n = null, i = 0, r = null, s = e === de ? 0 : 1, l = !1, o = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Xs(t),
    ref: t && $n(t),
    scopeId: Es,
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
    shapeFlag: s,
    patchFlag: i,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: xe
  };
  return o ? (Qi(a, n), s & 128 && e.normalize(a)) : n && (a.shapeFlag |= pe(n) ? 8 : 16), pn > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  Fe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || s & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Fe.push(a), a;
}
const ee = sa;
function sa(e, t = null, n = null, i = 0, r = null, s = !1) {
  if ((!e || e === $s) && (e = tt), mn(e)) {
    const o = Mt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Qi(o, n), pn > 0 && !s && Fe && (o.shapeFlag & 6 ? Fe[Fe.indexOf(e)] = o : Fe.push(o)), o.patchFlag = -2, o;
  }
  if (pa(e) && (e = e.__vccOpts), t) {
    t = la(t);
    let { class: o, style: a } = t;
    o && !pe(o) && (t.class = bn(o)), le(a) && (zi(a) && !F(a) && (a = we({}, a)), t.style = Fi(a));
  }
  const l = pe(e) ? 1 : Js(e) ? 128 : ho(e) ? 64 : le(e) ? 4 : z(e) ? 2 : 0;
  return ce(
    e,
    t,
    n,
    i,
    r,
    l,
    s,
    !0
  );
}
function la(e) {
  return e ? zi(e) || qs(e) ? we({}, e) : e : null;
}
function Mt(e, t, n = !1, i = !1) {
  const { props: r, ref: s, patchFlag: l, children: o, transition: a } = e, f = t ? ye(r || {}, t) : r, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && Xs(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && s ? F(s) ? s.concat($n(t)) : [s, $n(t)] : $n(t)
    ) : s,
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
    patchFlag: t && e.type !== de ? l === -1 ? 16 : l | 16 : l,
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
    ssContent: e.ssContent && Mt(e.ssContent),
    ssFallback: e.ssFallback && Mt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && i && Ji(
    u,
    a.clone(u)
  ), u;
}
function gt(e = " ", t = 0) {
  return ee(ti, null, e, t);
}
function Pe(e = "", t = !1) {
  return t ? (N(), fe(tt, null, e)) : ee(tt, null, e);
}
function Ze(e) {
  return e == null || typeof e == "boolean" ? ee(tt) : F(e) ? ee(
    de,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : mn(e) ? mt(e) : ee(ti, null, String(e));
}
function mt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Mt(e);
}
function Qi(e, t) {
  let n = 0;
  const { shapeFlag: i } = e;
  if (t == null)
    t = null;
  else if (F(t))
    n = 16;
  else if (typeof t == "object")
    if (i & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), Qi(e, r()), r._c && (r._d = !0));
      return;
    } else {
      n = 32;
      const r = t._;
      !r && !qs(t) ? t._ctx = xe : r === 3 && xe && (xe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else z(t) ? (t = { default: t, _ctx: xe }, n = 32) : (t = String(t), i & 64 ? (n = 16, t = [gt(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function ye(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    for (const r in i)
      if (r === "class")
        t.class !== i.class && (t.class = bn([t.class, i.class]));
      else if (r === "style")
        t.style = Fi([t.style, i.style]);
      else if (Un(r)) {
        const s = t[r], l = i[r];
        l && s !== l && !(F(s) && s.includes(l)) && (t[r] = s ? [].concat(s, l) : l);
      } else r !== "" && (t[r] = i[r]);
  }
  return t;
}
function Ye(e, t, n, i = null) {
  et(e, t, 7, [
    n,
    i
  ]);
}
const oa = Vs();
let aa = 0;
function ua(e, t, n) {
  const i = e.type, r = (t ? t.appContext : e.appContext) || oa, s = {
    uid: aa++,
    vnode: e,
    type: i,
    parent: t,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Ml(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(r.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Ds(i, r),
    emitsOptions: Gs(i, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Z,
    // inheritAttrs
    inheritAttrs: i.inheritAttrs,
    // state
    ctx: Z,
    data: Z,
    props: Z,
    attrs: Z,
    slots: Z,
    refs: Z,
    setupState: Z,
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
  return s.ctx = { _: s }, s.root = t ? t.root : s, s.emit = Xo.bind(null, s), e.ce && e.ce(s), s;
}
let Ie = null;
const ft = () => Ie || xe;
let Ln, Ai;
{
  const e = Wn(), t = (n, i) => {
    let r;
    return (r = e[n]) || (r = e[n] = []), r.push(i), (s) => {
      r.length > 1 ? r.forEach((l) => l(s)) : r[0](s);
    };
  };
  Ln = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ie = n
  ), Ai = t(
    "__VUE_SSR_SETTERS__",
    (n) => vn = n
  );
}
const xn = (e) => {
  const t = Ie;
  return Ln(e), e.scope.on(), () => {
    e.scope.off(), Ln(t);
  };
}, Tr = () => {
  Ie && Ie.scope.off(), Ln(null);
};
function Zs(e) {
  return e.vnode.shapeFlag & 4;
}
let vn = !1;
function ca(e, t = !1, n = !1) {
  t && Ai(t);
  const { props: i, children: r } = e.vnode, s = Zs(e);
  qo(e, i, s, t), jo(e, r, n || t);
  const l = s ? fa(e, t) : void 0;
  return t && Ai(!1), l;
}
function fa(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Io);
  const { setup: i } = n;
  if (i) {
    ot();
    const r = e.setupContext = i.length > 1 ? el(e) : null, s = xn(e), l = yn(
      i,
      e,
      0,
      [
        e.props,
        r
      ]
    ), o = Yr(l);
    if (at(), s(), (o || e.sp) && !Rt(e) && As(e), o) {
      if (l.then(Tr, Tr), t)
        return l.then((a) => {
          kr(e, a);
        }).catch((a) => {
          Yn(a, e, 0);
        });
      e.asyncDep = l;
    } else
      kr(e, l);
  } else
    Qs(e);
}
function kr(e, t, n) {
  z(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : le(t) && (e.setupState = _s(t)), Qs(e);
}
function Qs(e, t, n) {
  const i = e.type;
  e.render || (e.render = i.render || Qe);
  {
    const r = xn(e);
    ot();
    try {
      To(e);
    } finally {
      at(), r();
    }
  }
}
const da = {
  get(e, t) {
    return Ae(e, "get", ""), e[t];
  }
};
function el(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, da),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ni(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(_s(Yl(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in nn)
        return nn[n](e);
    },
    has(t, n) {
      return n in t || n in nn;
    }
  })) : e.proxy;
}
function ha(e, t = !0) {
  return z(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function pa(e) {
  return z(e) && "__vccOpts" in e;
}
const W = (e, t) => so(e, t, vn);
function Ii(e, t, n) {
  try {
    jn(-1);
    const i = arguments.length;
    return i === 2 ? le(t) && !F(t) ? mn(t) ? ee(e, null, [t]) : ee(e, t) : ee(e, null, t) : (i > 3 ? n = Array.prototype.slice.call(arguments, 2) : i === 3 && mn(n) && (n = [n]), ee(e, t, n));
  } finally {
    jn(1);
  }
}
const ma = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Mi;
const Or = typeof window < "u" && window.trustedTypes;
if (Or)
  try {
    Mi = /* @__PURE__ */ Or.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const tl = Mi ? (e) => Mi.createHTML(e) : (e) => e, va = "http://www.w3.org/2000/svg", ga = "http://www.w3.org/1998/Math/MathML", it = typeof document < "u" ? document : null, Vr = it && /* @__PURE__ */ it.createElement("template"), ba = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, i) => {
    const r = t === "svg" ? it.createElementNS(va, e) : t === "mathml" ? it.createElementNS(ga, e) : n ? it.createElement(e, { is: n }) : it.createElement(e);
    return e === "select" && i && i.multiple != null && r.setAttribute("multiple", i.multiple), r;
  },
  createText: (e) => it.createTextNode(e),
  createComment: (e) => it.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => it.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, i, r, s) {
    const l = n ? n.previousSibling : t.lastChild;
    if (r && (r === s || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), n), !(r === s || !(r = r.nextSibling)); )
        ;
    else {
      Vr.innerHTML = tl(
        i === "svg" ? `<svg>${e}</svg>` : i === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Vr.content;
      if (i === "svg" || i === "mathml") {
        const a = o.firstChild;
        for (; a.firstChild; )
          o.appendChild(a.firstChild);
        o.removeChild(a);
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
}, ya = Symbol("_vtc");
function _a(e, t, n) {
  const i = e[ya];
  i && (t = (t ? [t, ...i] : [...i]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Hn = Symbol("_vod"), nl = Symbol("_vsh"), il = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Hn] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Gt(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: i }) {
    !t != !n && (i ? t ? (i.beforeEnter(e), Gt(e, !0), i.enter(e)) : i.leave(e, () => {
      Gt(e, !1);
    }) : Gt(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Gt(e, t);
  }
};
function Gt(e, t) {
  e.style.display = t ? e[Hn] : "none", e[nl] = !t;
}
const xa = Symbol(""), Sa = /(?:^|;)\s*display\s*:/;
function wa(e, t, n) {
  const i = e.style, r = pe(n);
  let s = !1;
  if (n && !r) {
    if (t)
      if (pe(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          n[o] == null && Tn(i, o, "");
        }
      else
        for (const l in t)
          n[l] == null && Tn(i, l, "");
    for (const l in n)
      l === "display" && (s = !0), Tn(i, l, n[l]);
  } else if (r) {
    if (t !== n) {
      const l = i[xa];
      l && (n += ";" + l), i.cssText = n, s = Sa.test(n);
    }
  } else t && e.removeAttribute("style");
  Hn in e && (e[Hn] = s ? i.display : "", e[nl] && (i.display = "none"));
}
const Pr = /\s*!important$/;
function Tn(e, t, n) {
  if (F(n))
    n.forEach((i) => Tn(e, t, i));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const i = Ca(e, t);
    Pr.test(n) ? e.setProperty(
      ut(i),
      n.replace(Pr, ""),
      "important"
    ) : e[i] = n;
  }
}
const Rr = ["Webkit", "Moz", "ms"], di = {};
function Ca(e, t) {
  const n = di[t];
  if (n)
    return n;
  let i = De(t);
  if (i !== "filter" && i in e)
    return di[t] = i;
  i = zn(i);
  for (let r = 0; r < Rr.length; r++) {
    const s = Rr[r] + i;
    if (s in e)
      return di[t] = s;
  }
  return t;
}
const Nr = "http://www.w3.org/1999/xlink";
function qr(e, t, n, i, r, s = Al(t)) {
  i && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Nr, t.slice(6, t.length)) : e.setAttributeNS(Nr, t, n) : n == null || s && !es(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    s ? "" : ze(n) ? String(n) : n
  );
}
function Fr(e, t, n, i, r) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? tl(n) : n);
    return;
  }
  const s = e.tagName;
  if (t === "value" && s !== "PROGRESS" && // custom elements may use _value internally
  !s.includes("-")) {
    const o = s === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (o !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let l = !1;
  if (n === "" || n == null) {
    const o = typeof e[t];
    o === "boolean" ? n = es(n) : n == null && o === "string" ? (n = "", l = !0) : o === "number" && (n = 0, l = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  l && e.removeAttribute(r || t);
}
function lt(e, t, n, i) {
  e.addEventListener(t, n, i);
}
function Ea(e, t, n, i) {
  e.removeEventListener(t, n, i);
}
const Dr = Symbol("_vei");
function Aa(e, t, n, i, r = null) {
  const s = e[Dr] || (e[Dr] = {}), l = s[t];
  if (i && l)
    l.value = i;
  else {
    const [o, a] = Ia(t);
    if (i) {
      const f = s[t] = Ta(
        i,
        r
      );
      lt(e, o, f, a);
    } else l && (Ea(e, o, l, a), s[t] = void 0);
  }
}
const Br = /(?:Once|Passive|Capture)$/;
function Ia(e) {
  let t;
  if (Br.test(e)) {
    t = {};
    let i;
    for (; i = e.match(Br); )
      e = e.slice(0, e.length - i[0].length), t[i[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : ut(e.slice(2)), t];
}
let hi = 0;
const Ma = /* @__PURE__ */ Promise.resolve(), $a = () => hi || (Ma.then(() => hi = 0), hi = Date.now());
function Ta(e, t) {
  const n = (i) => {
    if (!i._vts)
      i._vts = Date.now();
    else if (i._vts <= n.attached)
      return;
    et(
      ka(i, n.value),
      t,
      5,
      [i]
    );
  };
  return n.value = e, n.attached = $a(), n;
}
function ka(e, t) {
  if (F(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (i) => (r) => !r._stopped && i && i(r)
    );
  } else
    return t;
}
const jr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Oa = (e, t, n, i, r, s) => {
  const l = r === "svg";
  t === "class" ? _a(e, i, l) : t === "style" ? wa(e, n, i) : Un(t) ? Ri(t) || Aa(e, t, n, i, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Va(e, t, i, l)) ? (Fr(e, t, i), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && qr(e, t, i, l, s, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !pe(i)) ? Fr(e, De(t), i, s, t) : (t === "true-value" ? e._trueValue = i : t === "false-value" && (e._falseValue = i), qr(e, t, i, l));
};
function Va(e, t, n, i) {
  if (i)
    return !!(t === "innerHTML" || t === "textContent" || t in e && jr(t) && z(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return jr(t) && pe(n) ? !1 : t in e;
}
const yt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return F(t) ? (n) => Mn(t, n) : t;
};
function Pa(e) {
  e.target.composing = !0;
}
function Lr(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const je = Symbol("_assign"), $i = {
  created(e, { modifiers: { lazy: t, trim: n, number: i } }, r) {
    e[je] = yt(r);
    const s = i || r.props && r.props.type === "number";
    lt(e, t ? "change" : "input", (l) => {
      if (l.target.composing) return;
      let o = e.value;
      n && (o = o.trim()), s && (o = kn(o)), e[je](o);
    }), n && lt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (lt(e, "compositionstart", Pa), lt(e, "compositionend", Lr), lt(e, "change", Lr));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: i, trim: r, number: s } }, l) {
    if (e[je] = yt(l), e.composing) return;
    const o = (s || e.type === "number") && !/^0\d/.test(e.value) ? kn(e.value) : e.value, a = t ?? "";
    o !== a && (document.activeElement === e && e.type !== "range" && (i && t === n || r && e.value.trim() === a) || (e.value = a));
  }
}, Ra = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[je] = yt(n), lt(e, "change", () => {
      const i = e._modelValue, r = Ft(e), s = e.checked, l = e[je];
      if (F(i)) {
        const o = Di(i, r), a = o !== -1;
        if (s && !a)
          l(i.concat(r));
        else if (!s && a) {
          const f = [...i];
          f.splice(o, 1), l(f);
        }
      } else if (Bt(i)) {
        const o = new Set(i);
        s ? o.add(r) : o.delete(r), l(o);
      } else
        l(sl(e, s));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Hr,
  beforeUpdate(e, t, n) {
    e[je] = yt(n), Hr(e, t, n);
  }
};
function Hr(e, { value: t, oldValue: n }, i) {
  e._modelValue = t;
  let r;
  if (F(t))
    r = Di(t, i.props.value) > -1;
  else if (Bt(t))
    r = t.has(i.props.value);
  else {
    if (t === n) return;
    r = It(t, sl(e, !0));
  }
  e.checked !== r && (e.checked = r);
}
const Na = {
  created(e, { value: t }, n) {
    e.checked = It(t, n.props.value), e[je] = yt(n), lt(e, "change", () => {
      e[je](Ft(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, i) {
    e[je] = yt(i), t !== n && (e.checked = It(t, i.props.value));
  }
}, rl = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, i) {
    const r = Bt(t);
    lt(e, "change", () => {
      const s = Array.prototype.filter.call(e.options, (l) => l.selected).map(
        (l) => n ? kn(Ft(l)) : Ft(l)
      );
      e[je](
        e.multiple ? r ? new Set(s) : s : s[0]
      ), e._assigning = !0, _t(() => {
        e._assigning = !1;
      });
    }), e[je] = yt(i);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Ur(e, t);
  },
  beforeUpdate(e, t, n) {
    e[je] = yt(n);
  },
  updated(e, { value: t }) {
    e._assigning || Ur(e, t);
  }
};
function Ur(e, t) {
  const n = e.multiple, i = F(t);
  if (!(n && !i && !Bt(t))) {
    for (let r = 0, s = e.options.length; r < s; r++) {
      const l = e.options[r], o = Ft(l);
      if (n)
        if (i) {
          const a = typeof o;
          a === "string" || a === "number" ? l.selected = t.some((f) => String(f) === String(o)) : l.selected = Di(t, o) > -1;
        } else
          l.selected = t.has(o);
      else if (It(Ft(l), t)) {
        e.selectedIndex !== r && (e.selectedIndex = r);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Ft(e) {
  return "_value" in e ? e._value : e.value;
}
function sl(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const qa = {
  created(e, t, n) {
    An(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    An(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, i) {
    An(e, t, n, i, "beforeUpdate");
  },
  updated(e, t, n, i) {
    An(e, t, n, i, "updated");
  }
};
function Fa(e, t) {
  switch (e) {
    case "SELECT":
      return rl;
    case "TEXTAREA":
      return $i;
    default:
      switch (t) {
        case "checkbox":
          return Ra;
        case "radio":
          return Na;
        default:
          return $i;
      }
  }
}
function An(e, t, n, i, r) {
  const l = Fa(
    e.tagName,
    n.props && n.props.type
  )[r];
  l && l(e, t, n, i);
}
const Da = ["ctrl", "shift", "alt", "meta"], Ba = {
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
  exact: (e, t) => Da.some((n) => e[`${n}Key`] && !t.includes(n))
}, Dt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), i = t.join(".");
  return n[i] || (n[i] = ((r, ...s) => {
    for (let l = 0; l < t.length; l++) {
      const o = Ba[t[l]];
      if (o && o(r, t)) return;
    }
    return e(r, ...s);
  }));
}, ja = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, ln = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), i = t.join(".");
  return n[i] || (n[i] = ((r) => {
    if (!("key" in r))
      return;
    const s = ut(r.key);
    if (t.some(
      (l) => l === s || ja[l] === s
    ))
      return e(r);
  }));
}, La = /* @__PURE__ */ we({ patchProp: Oa }, ba);
let Kr;
function Ha() {
  return Kr || (Kr = Ho(La));
}
const Ua = ((...e) => {
  const t = Ha().createApp(...e), { mount: n } = t;
  return t.mount = (i) => {
    const r = za(i);
    if (!r) return;
    const s = t._component;
    !z(s) && !s.render && !s.template && (s.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const l = n(r, !1, Ka(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), l;
  }, t;
});
function Ka(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function za(e) {
  return pe(e) ? document.querySelector(e) : e;
}
function zr(e) {
  return typeof e == "string" ? `'${e}'` : new Ga().serialize(e);
}
const Wa = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", In = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[Wa.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function pi(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let i = 0;
  for (let r = 0; r < n; r++) {
    const s = e.charCodeAt(r), l = t.charCodeAt(r);
    if (s === l) continue;
    const o = s < 128 && In[s] ? In[s] : s + 128, a = l < 128 && In[l] ? In[l] : l + 128;
    if (o !== a) return o < a ? -1 : 1;
    i === 0 && (i = s > l ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : i;
}
const Ga = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      mr(this, t, /* @__PURE__ */ new Map());
    }
    compare(i, r) {
      const s = typeof i, l = typeof r;
      return s === "string" && l === "string" ? pi(i, r) : s === "number" && l === "number" ? i - r : pi(this.serialize(i, !0), this.serialize(r, !0));
    }
    serialize(i, r) {
      if (i === null) return "null";
      switch (typeof i) {
        case "string":
          return r ? i : `'${i}'`;
        case "bigint":
          return `${i}n`;
        case "object":
          return this.$object(i);
        case "function":
          return this.$function(i);
      }
      return String(i);
    }
    serializeObject(i) {
      const r = Object.prototype.toString.call(i);
      if (r !== "[object Object]") return this.serializeBuiltInType(r.length < 10 ? `unknown:${r}` : r.slice(8, -1), i);
      const s = i.constructor, l = s === Object || s === void 0 ? "" : s.name;
      if (l !== "" && globalThis[l] === s) return this.serializeBuiltInType(l, i);
      if ("toJSON" in i && typeof i.toJSON == "function") {
        const f = i.toJSON();
        return l + (f !== null && typeof f == "object" ? this.$object(f) : `(${this.serialize(f)})`);
      }
      const o = Object.keys(i).sort(pi);
      let a = `${l}{`;
      for (let f = 0; f < o.length; f++) {
        const u = o[f];
        a += `${u}:${this.serialize(i[u])}`, f < o.length - 1 && (a += ",");
      }
      return a + "}";
    }
    serializeBuiltInType(i, r) {
      const s = this["$" + i];
      if (s) return s.call(this, r);
      if (typeof r.entries == "function") return this.serializeObjectEntries(i, r.entries());
      throw new Error(`Cannot serialize ${i}`);
    }
    serializeObjectEntries(i, r) {
      const s = Array.from(r).sort((o, a) => this.compare(o[0], a[0]));
      let l = `${i}{`;
      for (let o = 0; o < s.length; o++) {
        const [a, f] = s[o];
        l += `${this.serialize(a, !0)}:${this.serialize(f)}`, o < s.length - 1 && (l += ",");
      }
      return l + "}";
    }
    $object(i) {
      let r = Kt(this, t).get(i);
      return r === void 0 && (Kt(this, t).set(i, `#${Kt(this, t).size}`), r = this.serializeObject(i), Kt(this, t).set(i, r)), r;
    }
    $function(i) {
      const r = Function.prototype.toString.call(i);
      return r.slice(-15) === "[native code] }" ? `${i.name || ""}()[native]` : `${i.name}(${i.length})${r.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(i) {
      let r = "[";
      for (let s = 0; s < i.length; s++)
        r += this.serialize(i[s]), s < i.length - 1 && (r += ",");
      return r + "]";
    }
    $Date(i) {
      try {
        return `Date(${i.toISOString()})`;
      } catch {
        return "Date(null)";
      }
    }
    $ArrayBuffer(i) {
      return `ArrayBuffer[${new Uint8Array(i).join(",")}]`;
    }
    $Set(i) {
      return `Set${this.$Array(Array.from(i).sort((r, s) => this.compare(r, s)))}`;
    }
    $Map(i) {
      return this.serializeObjectEntries("Map", i.entries());
    }
  }
  t = new WeakMap();
  for (const n of [
    "Error",
    "RegExp",
    "URL"
  ]) e.prototype["$" + n] = function(i) {
    return `${n}(${i})`;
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
  ]) e.prototype["$" + n] = function(i) {
    return `${n}[${i.join(",")}]`;
  };
  for (const n of ["BigInt64Array", "BigUint64Array"]) e.prototype["$" + n] = function(i) {
    return `${n}[${i.join("n,")}${i.length > 0 ? "n" : ""}]`;
  };
  return e;
})();
function on(e, t) {
  return e === t || zr(e) === zr(t);
}
const Ja = "2.13.1";
function Ya(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function Xa(e, t) {
  return [(r) => {
    const s = rn(t, r);
    if (s || s === null) return s;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (r) => (Ps(t, r), r)];
}
function Za(e, t, n) {
  const i = Symbol.for(`reka-ui@${e}:${Ya(t, n)}`);
  return Xa(t, i);
}
function jt(e, t) {
  return Za(Ja, e, t);
}
function er(e) {
  return typeof e == "string" && !e.includes("-");
}
function tr(e, t, n) {
  return !n && t !== "template" && er(t) ? e || void 0 : e;
}
const Qa = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function ll(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && er(e) && e !== "template" && !Qa.includes(e) ? "true" : void 0;
}
function Wr() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function an(e) {
  return e == null;
}
function vt(e, t) {
  return an(e) ? !1 : Array.isArray(e) ? e.some((n) => on(n, t)) : on(e, t);
}
const nr = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const eu = (e) => typeof e < "u", tu = nr ? window : void 0;
function ir(e) {
  var t;
  const n = ys(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function nu(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function ol(e, t, n, i = {}) {
  var r, s;
  const { clone: l = !1, passive: o = !1, eventName: a, deep: f = !1, defaultValue: u, shouldEmit: d } = i, y = ft(), g = n || (y == null ? void 0 : y.emit) || (y == null || (r = y.$emit) === null || r === void 0 ? void 0 : r.bind(y)) || (y == null || (s = y.proxy) === null || s === void 0 || (s = s.$emit) === null || s === void 0 ? void 0 : s.bind(y == null ? void 0 : y.proxy));
  let v = a;
  v = v || `update:${t.toString()}`;
  const I = (q) => l ? typeof l == "function" ? l(q) : nu(q) : q, O = () => eu(e[t]) ? I(e[t]) : u, T = (q) => {
    d ? d(q) && g(v, q) : g(v, q);
  };
  if (o) {
    const q = J(O());
    let V = !1;
    return ve(() => e[t], (w) => {
      V || (V = !0, q.value = I(w), _t(() => V = !1));
    }), ve(q, (w) => {
      !V && (w !== e[t] || f) && T(w);
    }, { deep: f }), q;
  } else return W({
    get() {
      return O();
    },
    set(q) {
      T(q);
    }
  });
}
function rr(e) {
  return e ? e.flatMap((t) => t.type === de ? rr(t.children) : [t]) : [];
}
const iu = /* @__PURE__ */ Object.freeze({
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
}), ru = /\{(\w+)\}/g;
function su(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(ru, (i, r) => r in n ? String(n[r]) : i);
}
const lu = (e, ...t) => su(e, iu[e], t[0]), ou = ["INPUT", "TEXTAREA"];
function au(e, t, n, i = {}) {
  if (!t || i.enableIgnoredElement && ou.includes(t.nodeName)) return null;
  const { arrowKeyOptions: r = "both", attributeName: s = "[data-reka-collection-item]", itemsArray: l = [], loop: o = !0, dir: a = "ltr", preventScroll: f = !0, focus: u = !1 } = i, [d, y, g, v, I, O] = [
    e.key === "ArrowRight",
    e.key === "ArrowLeft",
    e.key === "ArrowUp",
    e.key === "ArrowDown",
    e.key === "Home",
    e.key === "End"
  ], T = g || v, q = d || y;
  if (!I && !O && (!T && !q || r === "vertical" && q || r === "horizontal" && T)) return null;
  const V = l;
  if (!V.length) return null;
  f && e.preventDefault();
  let w = null;
  return q || T ? w = al(V, t, {
    goForward: T ? v : a === "ltr" ? d : y,
    loop: o
  }) : I ? w = V.at(0) || null : O && (w = V.at(-1) || null), u && (w == null || w.focus()), w;
}
function al(e, t, n, i = e.includes(t) ? e.length : e.length + 1) {
  if (--i === 0) return null;
  const r = e.indexOf(t);
  let s;
  if (r === -1 ? s = n.goForward ? 0 : e.length - 1 : s = n.goForward ? r + 1 : r - 1, !n.loop && (s < 0 || s >= e.length)) return null;
  const l = (s + e.length) % e.length, o = e[l];
  return o ? o.hasAttribute("disabled") && o.getAttribute("disabled") !== "false" ? al(e, o, n, i) : o : null;
}
const [sr] = /* @__PURE__ */ jt("ConfigProvider"), uu = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, cu = /android/i;
function fu() {
  return typeof navigator < "u" && cu.test(navigator.userAgent);
}
function du(e) {
  const t = J(!1), n = J(!0), i = J(!1), r = W(() => t.value && n.value);
  function s() {
    t.value = !0, n.value = !0, i.value = !1;
  }
  function l(a) {
    a.data && (uu.test(a.data) ? (n.value = !0, i.value = !0) : fu() && !i.value && (n.value = !1));
  }
  function o(a) {
    _t(() => {
      t.value = !1, e == null || e(a);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: r,
    handleCompositionStart: s,
    handleCompositionUpdate: l,
    handleCompositionEnd: o
  };
}
function hu(e) {
  const t = sr({ dir: J("ltr") });
  return W(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function ul(e) {
  return W(() => {
    var t;
    return ys(e) ? !!((t = ir(e)) != null && t.closest("form")) : !0;
  });
}
function pu(e, t) {
  if (!t.default) return null;
  const n = rr(t.default()), i = n.findIndex((a) => a.type !== tt);
  if (i === -1) return n;
  const r = n[i], s = r.props ? ye(e, r.props) : e;
  s !== e && delete s.ref;
  const l = Mt({
    ...r,
    props: {}
  }, s);
  l.props.disabled === !1 && er(l.type) && (l.props.disabled = void 0);
  const o = ll(l.type, l.props);
  return o && (l.props["aria-disabled"] = o), n.length === 1 ? l : (n[i] = l, n);
}
const mu = [
  "area",
  "img",
  "input"
];
function Ti(e) {
  return !!e && typeof e == "object" && (!!e.template || Ti(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Ti));
}
function vu(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Ti(t);
}
const gu = /^[a-z][\w.-]*$/i, bu = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, yu = /[_.]/;
function _u(e) {
  return !gu.test(e) || bu.test(e) ? !1 : e.includes("-") || !yu.test(e);
}
function xu(e) {
  return typeof e == "string" ? !_u(e) : vu(e);
}
const dt = /* @__PURE__ */ Le({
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
    const { attrs: t, slots: n } = ft(), i = X(e);
    return () => {
      const r = i.as;
      if (i.asChild || r === "template") return pu(t, n);
      if (typeof r == "string" && mu.includes(r)) return Ii(r, t);
      const l = xu(r) ? "div" : r, o = ll(l, t);
      return Ii(l, o ? {
        ...t,
        "aria-disabled": o
      } : t, { default: n.default });
    };
  }
});
function cl(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const i = e.$el.nextElementSibling;
    return n.anchor && i && i.compareDocumentPosition(n.anchor) & 4 ? i : void 0;
  }
  return ir(e);
}
function lr() {
  const e = J(), t = W(() => cl(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Lt() {
  const e = ft(), t = J(), n = W(() => l());
  function i() {
    var v;
    s((v = t.value) == null ? void 0 : v.$), n.value !== l() && Zl(t);
  }
  Fn(i);
  let r;
  function s(v) {
    var I;
    for (; v; v = (I = v.subTree) == null ? void 0 : I.component)
      v.type === dt && !v.props.asChild && v.props.as !== "template" || (r ?? (r = /* @__PURE__ */ new WeakSet()), r.has(v) || (r.add(v), Fn(i, v)));
  }
  function l() {
    return cl(t.value);
  }
  if (!nr) return {
    forwardRef: (v) => {
      t.value = v;
    },
    currentRef: t,
    currentElement: n
  };
  const o = Object.assign({}, e.exposed), a = {};
  for (const v in e.props) Object.defineProperty(a, v, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[v]
  });
  if (Object.keys(o).length > 0) for (const v in o) Object.defineProperty(a, v, {
    enumerable: !0,
    configurable: !0,
    get: () => o[v]
  });
  Object.defineProperty(a, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const v = t.value;
      return v ? v instanceof Element ? v : v.$el : e.vnode.el;
    }
  }), e.exposed = a;
  let f, u, d = [];
  function y(v) {
    let I = 0;
    for (const O in v) if (d[I++] !== O) return !1;
    return I === d.length;
  }
  function g(v) {
    if (v && v === f && v.$.exposed === u && v.$.vnode.el && y(u)) {
      t.value = v;
      return;
    }
    const I = !v || "$el" in v && !(v.$ ? v.$.vnode.el : v.$el);
    if (t.value = I ? null : v, f = void 0, u = void 0, d = [], I) {
      e.exposed = a, n.value;
      return;
    }
    if (s(v.$), !(v instanceof Element) && !Object.hasOwn(v, "$el")) {
      const O = v.$.exposed;
      let T = a;
      for (const q in O) {
        d.push(q), T === a && (T = Object.defineProperties({}, Object.getOwnPropertyDescriptors(a)));
        const V = Object.getOwnPropertyDescriptor(a, q);
        Object.defineProperty(T, q, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var re, te;
            const w = t.value, L = w instanceof Element || (re = w == null ? void 0 : w.$) == null ? void 0 : re.exposed;
            return L && q in L ? L[q] : (te = V == null ? void 0 : V.get) == null ? void 0 : te.call(V);
          }
        });
      }
      e.exposed = T, f = v, u = O;
    }
  }
  return {
    forwardRef: g,
    currentRef: t,
    currentElement: n
  };
}
function fl() {
  var t, n;
  const e = (n = (t = ft()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const mi = Symbol.for("reka-ui:agent"), vi = globalThis[mi] || (globalThis[mi] = {});
function or(e, t, n, i, r) {
  var s;
  (s = vi.root) == null || s.call(vi, e, t, n, i, r);
}
function Su(e, t = "reka") {
  const n = sr({ useId: void 0 }), i = n.useId ? n.useId() : Yi();
  return t ? `${t}-${i}` : i;
}
function wu(e, t) {
  const n = J(e);
  function i(s) {
    return t[n.value][s] ?? n.value;
  }
  return {
    state: n,
    dispatch: (s) => {
      n.value = i(s);
    }
  };
}
function Cu() {
  var e;
  return ((e = sr(null)) == null ? void 0 : e.translate) ?? lu;
}
function Eu(e, t) {
  var q;
  const n = J(), i = J("none"), r = J(e), s = e.value ? "mounted" : "unmounted";
  let l;
  const o = ((q = t.value) == null ? void 0 : q.ownerDocument.defaultView) ?? tu, { state: a, dispatch: f } = wu(s, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), u = (V) => {
    var w;
    if (nr) {
      const L = new CustomEvent(V, {
        bubbles: !1,
        cancelable: !1
      });
      (w = t.value) == null || w.dispatchEvent(L);
    }
  };
  let d = !1;
  const y = () => {
    u("enter"), Jt(t.value) === "none" && u("after-enter");
  };
  ve(e, async (V, w) => {
    var re;
    const L = w !== V;
    if (await _t(), L) {
      d = !1;
      const te = i.value, U = Jt(t.value);
      V ? (f("MOUNT"), t.value ? y() : d = !0) : U === "none" || U === "undefined" || ((re = n.value) == null ? void 0 : re.display) === "none" ? (f("UNMOUNT"), u("leave"), u("after-leave")) : w && te !== U ? (f("ANIMATION_OUT"), u("leave")) : (f("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const g = (V) => {
    if (V.target !== t.value) return;
    const w = Jt(t.value), L = w.includes(CSS.escape(V.animationName)), re = a.value === "mounted" ? "enter" : "leave";
    if (L && (u(`after-${re}`), f("ANIMATION_END"), !r.value)) {
      const te = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", l = o == null ? void 0 : o.setTimeout(() => {
        var U;
        ((U = t.value) == null ? void 0 : U.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = te);
      });
    }
    w === "none" && f("ANIMATION_END");
  }, v = (V) => {
    V.target === t.value && (i.value = Jt(t.value));
  }, I = ve(t, (V, w, L) => {
    V ? (n.value = getComputedStyle(V), V.addEventListener("animationstart", v), V.addEventListener("animationcancel", g), V.addEventListener("animationend", g), L(() => {
      n.value = void 0, l !== void 0 && (o == null || o.clearTimeout(l)), V.removeEventListener("animationstart", v), V.removeEventListener("animationcancel", g), V.removeEventListener("animationend", g);
    }), d && (d = !1, y())) : f("ANIMATION_END");
  }, { immediate: !0 }), O = ve(a, (V) => {
    i.value = V === "mounted" ? Jt(t.value) : "none";
  });
  return _n(() => {
    I(), O(), l !== void 0 && (o == null || o.clearTimeout(l));
  }), { isPresent: W(() => ["mounted", "unmountSuspended"].includes(a.value)) };
}
function Jt(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var Au = /* @__PURE__ */ Le({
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
    var f;
    const { present: i, forceMount: r } = Wi(e), s = J(), { isPresent: l } = Eu(i, s);
    n({ present: l });
    let o = t.default({ present: l.value });
    o = rr(o || []);
    const a = ft();
    if (o && (o == null ? void 0 : o.length) > 1) {
      const u = (f = a == null ? void 0 : a.parent) != null && f.type.name ? `<${a.parent.type.name} />` : "component";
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
    return () => r.value || i.value || l.value ? Ii(t.default({ present: l.value })[0], { ref: (u) => {
      const d = ir(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? s.value = d.firstElementChild : s.value = d), d) : (s.value = void 0, d);
    } }) : null;
  }
}), Iu = /* @__PURE__ */ Le({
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
    function n(i) {
      const { name: r } = i;
      return (t.feature === "fully-hidden" || String(i["aria-hidden"]) === "true") && typeof r == "string" && r ? r : void 0;
    }
    return (i, r) => (N(), fe(M(dt), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": n(i.$attrs),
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
      default: he(() => [Re(i.$slots, "default")]),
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
}), Mu = Iu, $u = /* @__PURE__ */ Le({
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
    const t = e, { primitiveElement: n, currentElement: i } = lr(), r = W(() => t.checked ?? t.value);
    return ve(r, (s, l) => {
      if (!i.value) return;
      const o = i.value, a = window.HTMLInputElement.prototype, f = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(a, f).set;
      if (d && s !== l) {
        const y = new Event("input", { bubbles: !0 }), g = new Event("change", { bubbles: !0 });
        d.call(o, s ?? ""), o.dispatchEvent(y), o.dispatchEvent(g);
      }
    }, { flush: "post" }), (s, l) => (N(), fe(Mu, ye({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...s.$attrs
    }, { as: "input" }), null, 16));
  }
}), ki = $u, Tu = /* @__PURE__ */ Le({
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
    const t = e, n = W(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), i = W(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((r, s) => r !== null && typeof r == "object" ? Object.entries(r).map(([l, o]) => ({
      name: `${t.name}[${s}][${l}]`,
      value: o
    })) : {
      name: `${t.name}[${s}]`,
      value: r
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([r, s]) => ({
      name: `${t.name}[${r}]`,
      value: s
    })) : []);
    return (r, s) => n.value ? (N(), fe(ki, ye({ key: e.name }, {
      ...t,
      ...r.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (N(!0), K(de, { key: 1 }, Nt(i.value, (l) => (N(), fe(ki, ye({ key: l.name }, { ref_for: !0 }, {
      ...t,
      ...r.$attrs
    }, {
      name: l.name,
      value: l.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), dl = Tu;
const [ku] = /* @__PURE__ */ jt("CheckboxGroupRoot"), [Ou] = /* @__PURE__ */ jt("FieldRoot");
var Vu = /* @__PURE__ */ Le({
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
    return Lt(), (n, i) => (N(), fe(M(dt), ye(t, { onMousedown: i[0] || (i[0] = (r) => {
      !r.defaultPrevented && r.detail > 1 && r.preventDefault();
    }) }), {
      default: he(() => [Re(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Pu = Vu;
function ar(e) {
  return e === "indeterminate";
}
function hl(e) {
  return ar(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function pl(e, t) {
  let n = 0;
  for (const i of e) vt(t, i) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Ru(e, t, n, i) {
  const r = e.filter((l) => !n(l)), s = t.filter((l) => !vt(r, l));
  if (pl(e, t) !== !0) {
    const l = [...t];
    for (const o of r) {
      if (!an(i) && l.length >= i) break;
      vt(l, o) || l.push(o);
    }
    if (l.length !== t.length) return l;
  }
  return s;
}
function ml(e, t, n) {
  const i = e.modelValue !== void 0;
  let r = !1;
  const s = /* @__PURE__ */ ol(e, "modelValue", t, {
    defaultValue: n,
    passive: !i,
    shouldEmit: () => !r
  });
  return i ? s : (ve(s, (l) => {
    r = !1, e.modelValue !== void 0 && X(l) !== X(e.modelValue) && (r = !0, s.value = e.modelValue);
  }, { flush: "post" }), W({
    get: () => e.modelValue !== void 0 ? e.modelValue : s.value,
    set: (l) => s.value = l
  }));
}
const [Nu, qu] = /* @__PURE__ */ jt("CheckboxRoot");
let Fu = 0;
var Du = /* @__PURE__ */ Le({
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
    const n = e, i = t, { forwardRef: r, currentElement: s } = Lt(), l = ku(null), o = W(() => !!(l && n.parent)), a = () => !!(l != null && l.allValues.value && !n.parent), f = gs(a() ? Su(void 0, "reka-checkbox") : void 0), u = Ou(null), d = ml(n, i, n.defaultValue ?? n.falseValue), y = W(() => {
      const p = l == null ? void 0 : l.max.value;
      if (an(p) || o.value) return !1;
      const _ = l.modelValue.value ?? [];
      return !vt(_, n.value) && _.length >= p;
    }), g = W(() => !!(l != null && l.disabled.value || n.disabled || u != null && u.disabled.value)), v = W(() => g.value || y.value), I = { value: !!u && !l }, O = W(() => n.id ?? (I.value ? u == null ? void 0 : u.fieldId.value : f.value)), T = W(() => n.name ?? (u == null ? void 0 : u.name.value)), q = W(() => u ? n.required || u.required.value : n.required), V = W(() => on(d.value, n.trueValue)), w = W(() => an(l == null ? void 0 : l.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : V.value : o.value ? pl(l.allValues.value ?? [], l.modelValue.value) : vt(l.modelValue.value, n.value));
    function L(p) {
      if (v.value) return;
      const _ = typeof p == "boolean" ? p : void 0;
      if (_ !== void 0 && w.value === _) return;
      const D = _ ?? w.value !== !0;
      if (an(l == null ? void 0 : l.modelValue.value))
        d.value === "indeterminate" ? d.value = _ === !1 ? n.falseValue : n.trueValue : d.value = V.value ? n.falseValue : n.trueValue;
      else {
        let G = [...l.modelValue.value || []];
        if (o.value) {
          const me = He().filter((Ue) => Ue.disabled()), ge = (Ue) => me.some((St) => on(St.value(), Ue)), ht = l.allValues.value ?? [], xt = Ru(ht, G, ge, l.max.value);
          if (_ === !0 && xt.length <= G.length) return;
          G = _ === !1 && w.value !== !0 ? G.filter((Ue) => ge(Ue) || !vt(ht, Ue)) : xt;
        } else if (vt(G, n.value)) {
          const me = G.findIndex((ge) => on(ge, n.value));
          G.splice(me, 1);
        } else G.push(n.value);
        l.modelValue.value = G;
      }
      I.value && (u == null || u.handleControlInput({ value: D }));
    }
    I.value && ve(w, (p) => {
      u == null || u.reportControlState({ filled: p === !0 });
    });
    const re = ul(s), te = fl(), U = Mo(), ie = W(() => {
      var p;
      if (!U["aria-label"])
        return O.value && s.value ? (p = document.querySelector(`[for="${O.value}"]`)) == null ? void 0 : p.innerText : void 0;
    });
    function oe() {
      const p = (_, D) => [_, D].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": p(U["aria-labelledby"], I.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": p(U["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": U["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function be() {
      u == null || u.handleControlFocus();
    }
    function Ce() {
      I.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let Ee;
    dn(() => {
      I.value && (Ee = u == null ? void 0 : u.registerControl({
        id: () => O.value,
        element: () => s.value,
        getValue: () => w.value,
        required: () => n.required,
        isFilled: (p) => p === !0
      }));
    }), xi(() => Ee == null ? void 0 : Ee());
    function He() {
      const p = l.allValues.value ?? [];
      return [...l.items].filter((_) => vt(p, _.value()));
    }
    const A = W(() => o.value && He().map((p) => p.id()).filter(Boolean).join(" ") || void 0);
    if (l) {
      const p = l.items, _ = {
        value: () => n.value,
        disabled: () => g.value,
        id: () => O.value
      };
      let D = f.value;
      dn(() => {
        a() && p.add(_);
      }), ve(a, (G) => {
        G ? (D ?? (D = `reka-checkbox-late-${++Fu}`), f.value = D, p.add(_)) : (f.value = void 0, p.delete(_));
      }), xi(() => p.delete(_));
    }
    const b = qu({
      disabled: g,
      state: w
    });
    return or("checkbox", b, n, s, L), (p, _) => {
      var D, G, me;
      return N(), K(de, null, [(N(), fe(Eo((D = M(l)) != null && D.rovingFocus.value ? M(l).RovingFocusItem : M(dt)), ye({
        ...(G = M(u)) == null ? void 0 : G.dataAttributes.value,
        "aria-controls": A.value,
        ...p.$attrs,
        ...M(te),
        ...oe()
      }, {
        id: O.value,
        ref: M(r),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": M(ar)(w.value) ? "mixed" : w.value,
        "aria-required": q.value,
        "aria-label": p.$attrs["aria-label"] || ie.value,
        "data-state": M(hl)(w.value),
        "aria-disabled": v.value ? "true" : void 0,
        "data-disabled": g.value ? "" : void 0,
        disabled: M(tr)(g.value, n.as, n.asChild),
        focusable: (me = M(l)) != null && me.rovingFocus.value ? !g.value : void 0,
        onKeydown: ln(Dt(() => {
        }, ["prevent"]), ["enter"]),
        onClick: L,
        onFocus: be,
        onBlur: Ce
      }), {
        default: he(() => [Re(p.$slots, "default", {
          modelValue: M(d),
          state: w.value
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
      ])), !M(l) && T.value && M(re) ? (N(), fe(M(dl), ye({
        key: 0,
        type: "checkbox",
        checked: !!w.value,
        name: T.value,
        value: e.value,
        disabled: g.value,
        required: q.value
      }, M(te)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : Pe("v-if", !0)], 64);
    };
  }
}), Bu = Du, ju = /* @__PURE__ */ Le({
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
    const { forwardRef: t } = Lt(), n = Nu();
    return (i, r) => (N(), fe(M(Au), { present: e.forceMount || M(ar)(M(n).state.value) || M(n).state.value === !0 }, {
      default: he(() => [ee(M(dt), ye({
        ref: M(t),
        "data-state": M(hl)(M(n).state.value),
        "data-disabled": M(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, i.$attrs), {
        default: he(() => [Re(i.$slots, "default")]),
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
}), Lu = ju;
const [Hu, Uu] = /* @__PURE__ */ jt("PinInputRoot");
var Ku = /* @__PURE__ */ Le({
  inheritAttrs: !1,
  __name: "PinInputRoot",
  props: {
    modelValue: {
      type: null,
      required: !1
    },
    defaultValue: {
      type: null,
      required: !1
    },
    placeholder: {
      type: String,
      required: !1,
      default: ""
    },
    mask: {
      type: Boolean,
      required: !1
    },
    otp: {
      type: Boolean,
      required: !1
    },
    requireComplete: {
      type: Boolean,
      required: !1
    },
    type: {
      type: null,
      required: !1,
      default: "text"
    },
    dir: {
      type: String,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    id: {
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
    name: {
      type: String,
      required: !1
    },
    required: {
      type: Boolean,
      required: !1
    }
  },
  emits: ["update:modelValue", "complete"],
  setup(e, { emit: t }) {
    const n = e, i = t, { mask: r, otp: s, placeholder: l, type: o, disabled: a, dir: f } = Wi(n), { forwardRef: u } = Lt(), { primitiveElement: d, currentElement: y } = lr(), g = hu(f), v = /* @__PURE__ */ ol(n, "modelValue", i, {
      defaultValue: n.defaultValue ?? [],
      passive: !0,
      deep: !0
    }), I = W(() => Array.isArray(v.value) ? [...v.value] : []), O = J(/* @__PURE__ */ new Set()), T = /* @__PURE__ */ new WeakMap();
    function q(U, ie) {
      return T.get(U) ?? ie;
    }
    function V(U, ie) {
      ie !== void 0 && T.set(U, ie);
      const oe = [...O.value, U];
      oe.sort((be, Ce) => be.compareDocumentPosition(Ce) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1), O.value = new Set(oe);
    }
    const w = W(() => n.type === "number"), L = W(() => {
      const U = new Set(Array.from(O.value, q));
      return I.value.filter((ie, oe) => U.has(oe));
    }), re = W(() => L.value.length > 0 && L.value.length === O.value.size && L.value.every((U) => !!U || w.value && U === 0));
    Ks((U) => {
      const ie = y.value;
      ie && n.required && n.requireComplete && !re.value && (ie.setCustomValidity("Please fill in every PIN field."), U(() => ie.setCustomValidity("")));
    }), ve(v, () => {
      re.value && i("complete", L.value);
    }, {
      deep: !0,
      flush: "post"
    });
    const te = Uu({
      modelValue: v,
      currentModelValue: I,
      mask: r,
      otp: s,
      placeholder: l,
      type: o,
      dir: g,
      disabled: a,
      isCompleted: re,
      inputElements: O,
      getModelIndex: q,
      onInputElementChange: V,
      isNumericMode: w
    });
    return or("pin-input", te, n), (U, ie) => (N(), fe(M(dt), ye(U.$attrs, {
      ref: M(u),
      as: e.as,
      "as-child": e.asChild,
      dir: M(g),
      "data-complete": re.value ? "" : void 0,
      "data-disabled": M(a) ? "" : void 0
    }), {
      default: he(() => [Re(U.$slots, "default", { modelValue: M(v) }), ee(ki, {
        id: e.id,
        ref_key: "formInputRef",
        ref: d,
        as: "input",
        feature: "focusable",
        "aria-hidden": "true",
        tabindex: "-1",
        value: L.value.join(""),
        name: e.name ?? "",
        disabled: M(a),
        required: e.required,
        onFocus: ie[0] || (ie[0] = (oe) => {
          var be, Ce;
          return (Ce = (be = Array.from(O.value)) == null ? void 0 : be[0]) == null ? void 0 : Ce.focus();
        })
      }, null, 8, [
        "id",
        "value",
        "name",
        "disabled",
        "required"
      ])]),
      _: 3
    }, 16, [
      "as",
      "as-child",
      "dir",
      "data-complete",
      "data-disabled"
    ]));
  }
}), zu = Ku, Wu = /* @__PURE__ */ Le({
  __name: "PinInputInput",
  props: {
    index: {
      type: Number,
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
      default: "input"
    }
  },
  setup(e) {
    const t = e, n = Cu(), i = Hu(), r = W(() => [...i.inputElements.value]), s = W(() => i.currentModelValue.value[t.index]), l = W(() => t.disabled || i.disabled.value), o = W(() => i.otp.value), a = W(() => i.mask.value), f = /^\d*$/, u = /\D/g, { primitiveElement: d, currentElement: y } = lr(), g = W(() => r.value.indexOf(y.value));
    function v() {
      var p;
      const b = g.value;
      b >= 0 && ((p = r.value[b + 1]) == null || p.focus());
    }
    const { isComposing: I, handleCompositionStart: O, handleCompositionEnd: T } = du((b) => {
      const p = b.target, _ = b.data || p.value;
      if (i.isNumericMode.value) {
        const D = _.replace(u, "");
        if (!D) {
          p.value = "";
          return;
        }
        if (D.length > 1) {
          Ee(D);
          return;
        }
        p.value = D, A(t.index, D), v();
        return;
      }
      if (_.length > 1) {
        Ee(_);
        return;
      }
      p.value = _, A(t.index, _), v();
    });
    function q(b) {
      var _;
      if (I.value || b.isComposing) return;
      const p = b.target;
      if ((((_ = b.data) == null ? void 0 : _.length) ?? 0) > 1) {
        Ee(p.value);
        return;
      }
      if (i.isNumericMode.value && !f.test(p.value)) {
        p.value = p.value.replace(u, "");
        return;
      }
      p.value = b.data || p.value.slice(-1), A(t.index, p.value), p.value && v();
    }
    function V() {
      _t(() => {
        const b = y.value;
        b && (!b.value && b === Wr() ? b.placeholder = "" : b.placeholder = i.placeholder.value);
      });
    }
    function w(b) {
      if (I.value || b.isComposing) return;
      const p = te(), _ = p === -1 ? r.value : r.value.slice(0, p + 1);
      au(b, Wr(), void 0, {
        itemsArray: _,
        focus: !0,
        loop: !1,
        arrowKeyOptions: "horizontal",
        dir: i.dir.value
      });
    }
    function L(b) {
      if (b.preventDefault(), b.target.value) A(t.index, "");
      else {
        const D = g.value - 1, G = r.value[D];
        G && !G.matches(":disabled, [data-disabled]") && (G.focus(), A(i.getModelIndex(G, D), ""));
      }
    }
    function re(b) {
      b.key === "Delete" && (b.preventDefault(), A(t.index, ""));
    }
    function te() {
      return i.otp.value ? r.value.findIndex((b, p) => {
        const _ = i.currentModelValue.value[i.getModelIndex(b, p)];
        return _ === "" || _ === void 0;
      }) : -1;
    }
    function U() {
      const b = te();
      if (b !== -1 && b < g.value) return r.value[b];
    }
    function ie(b) {
      const p = U();
      p && (b.preventDefault(), p.focus());
    }
    function oe(b) {
      if (!r.value.includes(b.relatedTarget)) {
        const D = U();
        if (D) {
          D.focus();
          return;
        }
      }
      b.target.setSelectionRange(1, 1), V();
    }
    function be(b) {
      V();
    }
    function Ce(b) {
      b.preventDefault();
      const p = b.clipboardData;
      if (!p) return;
      const _ = p.getData("text"), D = i.isNumericMode.value ? _.replace(u, "") : _;
      Ee(D);
    }
    function Ee(b) {
      var G;
      const p = [...i.currentModelValue.value], _ = b.length >= r.value.length ? 0 : g.value;
      if (_ < 0) return;
      const D = Math.min(_ + b.length, r.value.length);
      for (let me = _; me < D; me++) {
        const ge = r.value[me];
        if (ge.matches(":disabled, [data-disabled]")) continue;
        const ht = i.getModelIndex(ge, me), xt = b[me - _];
        if (i.isNumericMode.value) {
          const Ue = Number.parseInt(xt);
          if (Number.isNaN(Ue)) continue;
          p[ht] = Ue;
        } else p[ht] = xt;
        ge.focus();
      }
      i.modelValue.value = p, (G = r.value[D]) == null || G.focus();
    }
    function He(b) {
      let p = b.length - 1;
      for (; p >= 0 && b[p] === ""; )
        b.pop(), p--;
      return b;
    }
    function A(b, p) {
      const _ = [...i.currentModelValue.value];
      if (i.isNumericMode.value) {
        const D = +p;
        p === "" || isNaN(D) ? _[b] = void 0 : _[b] = D;
      } else _[b] = p;
      i.modelValue.value = He(_);
    }
    return ve(s, V), ve([y, () => t.index], ([b], p, _) => {
      if (!b) return;
      const D = b;
      i.onInputElementChange(D, t.index), _(() => {
        var G;
        return (G = i.inputElements) == null ? void 0 : G.value.delete(D);
      });
    }, { flush: "post" }), (b, p) => (N(), fe(M(dt), {
      ref_key: "primitiveElement",
      ref: d,
      autocapitalize: "none",
      as: e.as,
      "as-child": e.asChild,
      autocomplete: o.value ? "one-time-code" : "off",
      type: a.value ? "password" : "text",
      inputmode: M(i).isNumericMode.value ? "numeric" : "text",
      pattern: M(i).isNumericMode.value ? "[0-9]*" : void 0,
      placeholder: M(i).placeholder.value,
      value: s.value,
      disabled: M(tr)(l.value, t.as, t.asChild),
      "data-disabled": l.value ? "" : void 0,
      "data-complete": M(i).isCompleted.value ? "" : void 0,
      "data-reka-pin-input": "",
      "aria-label": g.value < 0 ? M(n)("pinInputLabel") : M(n)("pinInputLabelIndexed", {
        index: g.value + 1,
        total: r.value.length
      }),
      onInput: p[0] || (p[0] = (_) => q(_)),
      onKeydown: [
        ln(w, [
          "left",
          "right",
          "up",
          "down",
          "home",
          "end"
        ]),
        ln(L, ["backspace"]),
        ln(re, ["delete"])
      ],
      onMousedown: ie,
      onFocus: oe,
      onBlur: be,
      onPaste: Ce,
      onCompositionstart: M(O),
      onCompositionend: M(T)
    }, {
      default: he(() => [Re(b.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "autocomplete",
      "type",
      "inputmode",
      "pattern",
      "placeholder",
      "value",
      "disabled",
      "data-disabled",
      "data-complete",
      "aria-label",
      "onCompositionstart",
      "onCompositionend"
    ]));
  }
}), Gu = Wu;
const [Ju, Yu] = /* @__PURE__ */ jt("SwitchRoot");
var Xu = /* @__PURE__ */ Le({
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
    const n = e, i = t, { disabled: r } = Wi(n), s = ml(n, i, n.defaultValue ?? n.falseValue), l = W(() => s.value === n.trueValue);
    function o() {
      r.value || (s.value = l.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: a, currentElement: f } = Lt(), u = ul(f), d = fl(), y = W(() => {
      var v;
      return n.id && f.value ? (v = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : v.innerText : void 0;
    }), g = Yu({
      checked: l,
      toggleCheck: o,
      disabled: r
    });
    return or("switch", g, n, f), (v, I) => (N(), K(de, null, [ee(M(dt), ye({
      id: e.id,
      ref: M(a),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": v.$attrs["aria-label"] || y.value,
      "aria-checked": l.value,
      "aria-required": e.required,
      "data-state": l.value ? "checked" : "unchecked",
      "data-disabled": M(r) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: M(tr)(M(r), n.as, n.asChild)
    }, {
      ...M(d),
      ...v.$attrs
    }, {
      onClick: o,
      onKeydown: ln(Dt(o, ["prevent"]), ["enter"])
    }), {
      default: he(() => [Re(v.$slots, "default", {
        modelValue: M(s),
        checked: l.value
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
    ]), M(u) && e.name ? (N(), fe(M(dl), ye({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: M(r),
      required: e.required,
      value: e.value,
      checked: l.value
    }, M(d)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : Pe("v-if", !0)], 64));
  }
}), Zu = Xu, Qu = /* @__PURE__ */ Le({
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
    const t = Ju();
    return Lt(), (n, i) => (N(), fe(M(dt), {
      "data-state": M(t).checked.value ? "checked" : "unchecked",
      "data-disabled": M(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: he(() => [Re(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), ec = Qu;
function Gr(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const tc = ["for"], nc = { class: "ck-entry" }, ic = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], rc = ["disabled"], sc = ["aria-label", "disabled"], lc = ["aria-label", "aria-multiselectable", "aria-busy", "id"], oc = ["role", "aria-label"], ac = { key: 0 }, uc = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], cc = { "aria-hidden": "true" }, fc = {
  key: 0,
  role: "status"
}, dc = {
  key: 0,
  class: "ck-chips"
}, hc = ["disabled", "aria-label", "onClick"], pc = {
  key: 1,
  "aria-live": "polite"
}, mc = {
  __name: "ComboBox",
  props: /* @__PURE__ */ hn({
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
  emits: /* @__PURE__ */ hn(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, i = Qn(e, "modelValue"), r = t, s = Yi(), l = J(), o = J(), a = J(!1), f = J(""), u = J(-1), d = W(
      () => n.multiple ? i.value ?? [] : i.value == null ? [] : [i.value]
    ), y = W(
      () => n.options.map(
        (A) => typeof A == "string" ? { value: A, label: A } : A
      )
    ), g = W(
      () => new Map(y.value.map((A) => [A.value, A.label]))
    ), v = W(
      () => y.value.map((A) => {
        const b = n.grouped ? A.group || "سایر" : "";
        return {
          item: A,
          key: b,
          term: Gr(A.label + " " + b + " " + (A.keywords || ""))
        };
      })
    ), I = W(() => {
      const A = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const b = Gr(f.value);
      for (const { item: _, key: D, term: G } of v.value)
        G.includes(b) && (A.has(D) || A.set(D, []), A.get(D).push(_));
      let p = 0;
      return Array.from(A, ([_, D]) => ({
        name: _,
        rows: D.map((G) => ({ ...G, index: p++ }))
      }));
    }), O = W(() => I.value.flatMap((A) => A.rows)), T = (A) => d.value.includes(A.value), q = (A) => A.disabled || !T(A) && n.multiple && n.max != null && d.value.length >= n.max, V = W(() => O.value.filter((A) => !q(A)));
    function w(A) {
      u.value = A, _t(
        () => {
          var b, p;
          return (p = (b = l.value) == null ? void 0 : b.querySelector('[data-active="true"]')) == null ? void 0 : p.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function L() {
      var A;
      w(((A = V.value.find(T) || V.value[0]) == null ? void 0 : A.index) ?? -1);
    }
    ve(V, () => {
      a.value && L();
    }), ve(f, (A) => r("search", A)), ve(
      () => n.disabled,
      (A) => {
        A && oe();
      }
    );
    function re() {
      o.value.focus(), a.value ? oe() : ie();
    }
    const te = J();
    function U() {
      if (!a.value || !te.value) return;
      const A = l.value.getBoundingClientRect(), b = te.value, p = Math.max(A.width, 184), _ = getComputedStyle(l.value).direction === "rtl" ? A.right - p : A.left, D = innerHeight - A.bottom < 190 && A.top > innerHeight - A.bottom;
      Object.assign(b.style, {
        width: p + "px",
        left: Math.max(8, Math.min(_, innerWidth - p - 8)) + "px",
        top: D ? "auto" : A.bottom + 5 + "px",
        bottom: D ? innerHeight - A.top + 5 + "px" : "auto"
      });
    }
    ve(a, (A, b, p) => {
      !n.navigation || !A || (U(), window.addEventListener("scroll", U, !0), window.addEventListener("resize", U), p(() => {
        window.removeEventListener("scroll", U, !0), window.removeEventListener("resize", U);
      }));
    }, { flush: "post" });
    function ie() {
      n.disabled || a.value || (a.value = !0, L());
    }
    function oe() {
      a.value = !1, f.value = "", u.value = -1;
    }
    function be(A) {
      i.value = d.value.filter((b) => b !== A), o.value.focus();
    }
    function Ce(A) {
      !A || q(A) || (n.multiple ? (T(A) ? be(A.value) : i.value = [...d.value, A.value], f.value = "") : (n.navigation ? r("navigate", A.value) : i.value = A.value, oe()), o.value.focus());
    }
    function Ee(A) {
      if (A.isComposing) return;
      if (A.key === "Backspace" && n.multiple && !f.value && d.value.length) {
        A.preventDefault(), be(d.value.at(-1));
        return;
      }
      if (A.key === "Escape" && a.value) {
        A.preventDefault(), A.stopPropagation(), oe();
        return;
      }
      if (A.key === "Tab") {
        oe();
        return;
      }
      if (A.key === "Enter" || !n.searchable && A.key === " ") {
        A.preventDefault(), a.value ? Ce(O.value[u.value]) : ie();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(A.key) || n.searchable && ["Home", "End"].includes(A.key) && f.value)
        return;
      A.preventDefault();
      const b = V.value, p = a.value;
      if (ie(), !b.length) return;
      const _ = b.findIndex((G) => G.index === u.value), D = A.key === "Home" ? 0 : A.key === "End" ? b.length - 1 : p ? (_ + (A.key === "ArrowDown" ? 1 : -1) + b.length) % b.length : A.key === "ArrowUp" ? b.length - 1 : Math.max(_, 0);
      w(b[D].index);
    }
    function He(A) {
      var b;
      !l.value.contains(A.target) && !((b = l.value.closest("dialog")) != null && b.contains(A.target)) && oe();
    }
    return dn(() => document.addEventListener("pointerdown", He)), _n(() => document.removeEventListener("pointerdown", He)), (A, b) => (N(), K("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: l,
      onFocusout: b[4] || (b[4] = (p) => {
        l.value.contains(p.relatedTarget) || oe();
      })
    }, [
      ce("label", { for: M(s) }, se(e.label), 9, tc),
      ce("div", nc, [
        ce("input", {
          ref_key: "input",
          ref: o,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !d.value.some((p) => p != null && p !== ""),
          id: M(s),
          "aria-expanded": a.value,
          "aria-controls": M(s) + "-list",
          "aria-activedescendant": a.value && u.value >= 0 ? M(s) + "-opt" + u.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: a.value && e.searchable ? f.value : e.multiple ? "" : g.value.get(i.value) ?? i.value ?? "",
          placeholder: a.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: Ee,
          onClick: ie,
          onInput: b[0] || (b[0] = (p) => {
            ie(), f.value = p.target.value;
          })
        }, null, 40, ic),
        e.clearable && d.value.length ? (N(), K("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: b[1] || (b[1] = (p) => {
            i.value = e.multiple ? [] : null, oe(), o.value.focus();
          })
        }, " × ", 8, rc)) : Pe("", !0),
        ce("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": a.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: b[2] || (b[2] = Dt(() => {
          }, ["prevent"])),
          onClick: re
        }, [...b[5] || (b[5] = [
          ce("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            ce("path", {
              d: "M3 6l5 5 5-5",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1)
        ])], 40, sc)
      ]),
      Yt(ce("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: te,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: M(s) + "-list",
        onMousedown: b[3] || (b[3] = Dt(() => {
        }, ["prevent"]))
      }, [
        (N(!0), K(de, null, Nt(I.value, (p) => (N(), K("div", {
          key: p.name,
          role: p.name ? "group" : void 0,
          "aria-label": p.name || void 0
        }, [
          p.name ? (N(), K("strong", ac, se(p.name), 1)) : Pe("", !0),
          (N(!0), K(de, null, Nt(p.rows, (_) => (N(), K("div", {
            key: _.value,
            "data-value": _.value,
            role: "option",
            id: M(s) + "-opt" + _.index,
            "aria-selected": T(_),
            "aria-disabled": !!q(_),
            "data-active": u.value === _.index,
            onClick: (D) => Ce(_)
          }, [
            gt(se(_.label), 1),
            ce("span", cc, se(T(_) ? "✓" : ""), 1)
          ], 8, uc))), 128))
        ], 8, oc))), 128)),
        O.value.length ? Pe("", !0) : (N(), K("p", fc, se(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, lc), [
        [il, a.value]
      ]),
      e.multiple && d.value.length ? (N(), K("div", dc, [
        (N(!0), K(de, null, Nt(d.value, (p) => (N(), K("span", {
          class: "pill",
          key: p
        }, [
          gt(se(g.value.get(p) ?? p), 1),
          ce("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(p) ?? p),
            onClick: (_) => be(p)
          }, " × ", 8, hc)
        ]))), 128))
      ])) : Pe("", !0),
      e.multiple && e.max != null ? (N(), K("small", pc, se(d.value.length) + " از " + se(e.max) + " انتخاب شده", 1)) : Pe("", !0)
    ], 544));
  }
}, vc = {
  __name: "SelectBox",
  setup(e) {
    const t = J(), n = gs([]), i = J(), r = J(""), s = J(!1), l = J(!1);
    let o = "";
    function a() {
      var v, I, O;
      const u = (v = t.value) == null ? void 0 : v.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (T, q) => ({ label: T.label, value: q, disabled: T.disabled })), y = JSON.stringify(d);
      y !== o && (n.value = d, o = y), i.value = u.selectedIndex < 0 ? null : u.selectedIndex, s.value = u.disabled, l.value = u.required && !u.value;
      const g = u.closest("label");
      r.value = u.getAttribute("aria-label") || ((O = (I = g == null ? void 0 : g.firstChild) == null ? void 0 : I.textContent) == null ? void 0 : O.trim()) || u.name || "انتخاب";
    }
    function f(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), _t(a);
    }
    return dn(a), Fn(a), (u, d) => (N(), K("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      ce("span", {
        hidden: "",
        onChange: a,
        onInvalidCapture: d[0] || (d[0] = Dt((y) => {
          var g;
          return (g = t.value.querySelector("input")) == null ? void 0 : g.focus();
        }, ["prevent"]))
      }, [
        Re(u.$slots, "default")
      ], 32),
      ee(mc, {
        label: r.value,
        options: n.value,
        disabled: s.value,
        required: l.value,
        searchable: n.value.length > 6,
        "model-value": i.value,
        "onUpdate:modelValue": f
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, gc = { class: "ck-field" }, bc = ["aria-required", "id", "aria-describedby", "aria-invalid"], yc = ["value"], _c = ["aria-required", "id", "aria-describedby", "aria-invalid"], xc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Sc = ["id"], wc = { key: 1 }, Oi = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ hn({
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
    const t = Qn(e, "modelValue"), n = Yi();
    return (i, r) => (N(), K("div", gc, [
      ee(M(Pu), { for: M(n) }, {
        default: he(() => [
          gt(se(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (N(), fe(vc, { key: 0 }, {
        default: he(() => [
          Yt(ce("select", ye(i.$attrs, {
            "aria-required": !!i.$attrs.required || i.$attrs.required === "",
            id: M(n),
            "onUpdate:modelValue": r[0] || (r[0] = (s) => t.value = s),
            "aria-describedby": M(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (N(!0), K(de, null, Nt(e.options, (s) => (N(), K("option", {
              key: s,
              value: s
            }, se(s), 9, yc))), 128))
          ], 16, bc), [
            [rl, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Yt((N(), K("textarea", ye({ key: 1 }, i.$attrs, {
        "aria-required": !!i.$attrs.required || i.$attrs.required === "",
        id: M(n),
        "onUpdate:modelValue": r[1] || (r[1] = (s) => t.value = s),
        "aria-describedby": M(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, _c)), [
        [$i, t.value]
      ]) : Yt((N(), K("input", ye({ key: 2 }, i.$attrs, {
        "aria-required": !!i.$attrs.required || i.$attrs.required === "",
        id: M(n),
        "onUpdate:modelValue": r[2] || (r[2] = (s) => t.value = s),
        "aria-describedby": M(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, xc)), [
        [qa, t.value]
      ]),
      Re(i.$slots, "action", { id: M(n) }),
      Yt(ce("small", {
        id: M(n) + "-hint",
        class: bn({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        !e.error && e.help ? Re(i.$slots, "hintIcon", { key: 0 }) : Pe("", !0),
        gt(se(e.error || e.help), 1),
        e.counter && !e.error && i.$attrs.maxlength ? (N(), K("span", wc, se(String(t.value ?? "").length) + " از " + se(i.$attrs.maxlength) + " نویسه", 1)) : Pe("", !0)
      ], 10, Sc), [
        [il, e.error || e.help || e.counter]
      ])
    ]));
  }
}), Cc = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Ec = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Vi = {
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
    return (t, n) => (N(), K("button", {
      type: e.type,
      class: bn(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (N(), K("span", Ec)) : Re(t.$slots, "icon", { key: 1 }),
      Re(t.$slots, "default")
    ], 10, Cc));
  }
}, Ac = ["width", "height"], Ic = ["innerHTML"], Mc = ["href"], ur = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (n, i) => (N(), K("svg", {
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
      M(t) ? (N(), K("g", {
        key: 0,
        innerHTML: M(t)[e.name]
      }, null, 8, Ic)) : (N(), K("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Mc))
    ], 8, Ac));
  }
}, $c = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ hn({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Qn(e, "modelValue"), n = J(!1);
    return ve(t, (i) => {
      i || (n.value = !1);
    }), (i, r) => (N(), fe(Oi, ye({
      modelValue: t.value,
      "onUpdate:modelValue": r[1] || (r[1] = (s) => t.value = s)
    }, i.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: he(({ id: s }) => [
        ee(Vi, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": s,
          "aria-pressed": n.value,
          onClick: r[0] || (r[0] = (l) => n.value = !n.value)
        }, {
          default: he(() => [
            ee(ur, {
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
}), Tc = { class: "lab-choice" }, kc = { key: 0 }, Oc = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ hn({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Qn(e, "modelValue");
    return (n, i) => (N(), K("label", Tc, [
      e.kind === "switch" ? (N(), fe(M(Zu), ye({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": i[0] || (i[0] = (r) => t.value = r)
      }, n.$attrs), {
        default: he(() => [
          ee(M(ec))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (N(), fe(M(Bu), ye({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": i[1] || (i[1] = (r) => t.value = r)
      }), {
        default: he(() => [
          ee(M(Lu), null, {
            default: he(() => [
              e.mixed ? (N(), K("span", kc, "−")) : (N(), fe(ur, {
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
      Re(n.$slots, "default")
    ]));
  }
}), Vc = ["autocomplete"], Pc = { key: 0 }, Rc = { key: 1 }, Nc = { key: 2 }, qc = {
  key: 2,
  href: "#otp"
}, Fc = ["role"], Dc = ["href"], Bc = ["href"], jc = {
  __name: "AuthPages",
  props: {
    id: String,
    request: Function,
    en: Boolean,
    gate: Boolean
  },
  setup(e) {
    const t = e, n = (I, O) => t.en ? O : I, i = J(!1), r = J(!1), s = J(""), l = J(""), o = J(""), a = J([]), f = J(!1), u = J(""), d = J(30), y = t.id === "otp" && setInterval(() => {
      d.value && d.value--;
    }, 1e3);
    _n(() => clearInterval(y));
    function g(I) {
      I.target instanceof HTMLInputElement && (I.target.value = I.target.value.replace(
        /[۰-۹٠-٩]/g,
        (O) => O.charCodeAt(0) & 15
      ));
    }
    async function v(I) {
      if (!i.value) {
        if (r.value = !1, t.id !== "otp") {
          const O = I.target.querySelector("input:invalid");
          if (O) {
            u.value = O.type === "email" ? n("نشانی ایمیل معتبر وارد کنید.", "Enter a valid email address.") : n("رمز عبور را با طول مجاز وارد کنید.", "Enter a valid password."), O.focus();
            return;
          }
        }
        if (t.id === "otp" && a.value.join("") !== "123456") {
          u.value = "کد اشتباه است. دوباره تلاش کنید.";
          return;
        }
        if (t.request) {
          i.value = !0;
          try {
            u.value = await t.request({
              name: s.value.trim(),
              email: l.value.trim(),
              password: o.value
            }), !u.value && t.id === "signup" && (s.value = l.value = o.value = "", f.value = !1, r.value = !0, u.value = n("حساب همکار ساخته شد.", "Staff account created."));
          } catch {
            u.value = n(
              "اتصال برقرار نشد. دوباره تلاش کنید.",
              "Connection failed. Try again."
            );
          } finally {
            i.value = !1;
          }
          return;
        }
        r.value = !0, u.value = "نمونه با موفقیت تأیید شد.", o.value = "";
      }
    }
    return (I, O) => (N(), K("form", {
      class: "suite auth-preview",
      autocomplete: e.request ? "on" : "off",
      novalidate: "",
      onSubmit: Dt(v, ["prevent"]),
      onInput: O[6] || (O[6] = (T) => u.value = "")
    }, [
      ce("h2", null, se(e.id === "login" ? n("ورود به کاروانک", "Sign in to Carvanak") : e.id === "signup" ? n("ساخت حساب", "Create account") : "تأیید شمارهٔ همراه"), 1),
      e.request && e.id === "signup" ? (N(), K("small", Pc, se(n(
        "حساب همکار بدون دسترسی به ماژول‌ها ساخته می‌شود.",
        "New staff accounts start without module permissions."
      )), 1)) : e.request && e.gate ? (N(), K("small", Rc, se(n(
        "برای ساخت حساب همکار، با حساب مالک وارد شوید.",
        "Sign in as the owner to create a staff account."
      )), 1)) : e.request ? Pe("", !0) : (N(), K("small", Nc, "نمونهٔ محلی · از اطلاعات آزمایشی استفاده کنید.")),
      e.id === "otp" ? (N(), K(de, { key: 3 }, [
        O[7] || (O[7] = ce("span", null, "کد نمونه برای ۰۹۱۲•••۱۲۳۴ برابر ۱۲۳۴۵۶ است.", -1)),
        ee(M(zu), {
          class: "pin-row",
          onInputCapture: g,
          dir: "ltr",
          type: "number",
          otp: "",
          modelValue: a.value,
          "onUpdate:modelValue": O[0] || (O[0] = (T) => a.value = T),
          "aria-label": "کد تأیید"
        }, {
          default: he(() => [
            (N(), K(de, null, Nt(6, (T) => ee(M(Gu), {
              key: T,
              index: T - 1,
              "aria-label": "رقم " + T
            }, null, 8, ["index", "aria-label"])), 64))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        ee(Vi, {
          type: "button",
          variant: "ghost",
          disabled: d.value > 0,
          onClick: O[1] || (O[1] = (T) => {
            d.value = 30, a.value = [], u.value = "کد نمونه دوباره فعال شد.";
          })
        }, {
          default: he(() => [
            gt("ارسال مجدد " + se(d.value ? d.value.toLocaleString("fa") + " ثانیه" : ""), 1)
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 64)) : (N(), K(de, { key: 4 }, [
        e.id === "signup" ? (N(), fe(Oi, {
          key: 0,
          label: n("نام و نام خانوادگی", "Full name"),
          autocomplete: "name",
          name: "name",
          maxlength: "150",
          required: "",
          modelValue: s.value,
          "onUpdate:modelValue": O[2] || (O[2] = (T) => s.value = T)
        }, null, 8, ["label", "modelValue"])) : Pe("", !0),
        ee(Oi, {
          label: n("ایمیل", "Email"),
          autocomplete: "username",
          name: "email",
          type: "email",
          placeholder: "name@example.com",
          dir: "ltr",
          required: "",
          modelValue: l.value,
          "onUpdate:modelValue": O[3] || (O[3] = (T) => l.value = T)
        }, null, 8, ["label", "modelValue"]),
        ee($c, {
          label: n("رمز عبور", "Password"),
          name: "password",
          "show-label": n("نمایش رمز عبور", "Show password"),
          autocomplete: e.id === "signup" ? "new-password" : "current-password",
          required: "",
          minlength: e.id === "signup" ? 12 : 1,
          help: e.id === "signup" ? n("حداقل ۱۲ نویسه", "At least 12 characters") : "",
          modelValue: o.value,
          "onUpdate:modelValue": O[4] || (O[4] = (T) => o.value = T)
        }, null, 8, ["label", "show-label", "autocomplete", "minlength", "help", "modelValue"]),
        e.id === "signup" ? (N(), fe(Oc, {
          key: 1,
          modelValue: f.value,
          "onUpdate:modelValue": O[5] || (O[5] = (T) => f.value = T)
        }, {
          default: he(() => [
            gt(se(e.request ? n(
              "ساخت حساب بدون دسترسی را تأیید می‌کنم",
              "Create this account without permissions"
            ) : "شرایط استفاده را می‌پذیرم"), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])) : e.request ? Pe("", !0) : (N(), K("a", qc, "ورود با کد یک‌بارمصرف"))
      ], 64)),
      ee(Vi, {
        type: "submit",
        busy: i.value,
        disabled: e.id === "otp" ? a.value.length !== 6 : e.id === "signup" && (!f.value || !s.value.trim())
      }, {
        default: he(() => [
          gt(se(e.id === "login" ? n("ورود", "Sign in") : e.id === "signup" ? n("ثبت‌نام", "Create account") : "تأیید کد"), 1)
        ]),
        _: 1
      }, 8, ["busy", "disabled"]),
      u.value ? (N(), K("output", {
        key: 5,
        role: r.value ? "status" : "alert"
      }, se(u.value), 9, Fc)) : Pe("", !0),
      e.request ? (N(), K("a", {
        key: 6,
        href: e.gate ? "/admin" : "/admin/signup"
      }, se(e.id === "signup" ? n("بازگشت به پیشخوان", "Back to dashboard") : e.gate ? n("بازگشت به ورود", "Back to sign in") : n("ساخت حساب همکار", "Create staff account")), 9, Dc)) : (N(), K("a", {
        key: 7,
        href: e.id === "login" ? "#signup" : "#login"
      }, se(e.id === "login" ? "ساخت حساب جدید" : "بازگشت به ورود"), 9, Bc))
    ], 40, Vc));
  }
}, Lc = { class: "status-art" }, Hc = {
  viewBox: "0 0 180 104",
  width: "216",
  "aria-hidden": "true"
}, Uc = {
  transform: "translate(40 4)",
  "stroke-width": "4",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, Kc = ["d"], zc = { key: 0 }, Wc = ["href"], Gc = {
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
    return (i, r) => (N(), K("div", Lc, [
      (N(), K("svg", Hc, [
        r[1] || (r[1] = ce("circle", {
          cx: "90",
          cy: "52",
          r: "51",
          fill: "var(--primary-soft)"
        }, null, -1)),
        ce("g", Uc, [
          ce("path", {
            d: n[e.id][2],
            stroke: "var(--primary-text)"
          }, null, 8, Kc),
          r[0] || (r[0] = ce("path", {
            d: "M-17 36h14m-7-7v14M93 70h12m-6-6v12",
            stroke: "var(--accent)"
          }, null, -1))
        ])
      ])),
      e.id !== "development" ? (N(), K("strong", zc, se(e.id), 1)) : Pe("", !0),
      ce("h2", null, se((e.en ? t : n)[e.id][0]), 1),
      ce("p", null, se((e.en ? t : n)[e.id][1]), 1),
      ce("a", {
        href: e.home || (e.id === "403" ? "#login" : "#table")
      }, se(e.home ? e.en ? "Back to administration" : "بازگشت به پنل مدیریت" : e.id === "403" ? "ورود با حساب دیگر" : "بازگشت به فهرست"), 9, Wc)
    ]));
  }
}, Jc = { class: "access" }, Yc = ["aria-pressed", "aria-label"], Xc = {
  __name: "Access",
  setup(e) {
    const t = document.body.dataset.mode, n = t === "signup", i = location.pathname === "/admin/signup", r = document.documentElement.lang === "en", s = (a, f) => r ? f : a, l = J(localStorage.getItem("admin-theme") === "dark");
    Ks(() => {
      document.body.classList.toggle("dark", l.value), localStorage.setItem("admin-theme", l.value ? "dark" : "light");
    });
    async function o({ name: a, email: f, password: u }) {
      const d = await fetch(n ? "/admin/api/team" : "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
        body: JSON.stringify(
          n ? { name: a, member: { email: f }, password: u } : { Email: f, Password: u }
        )
      });
      return d.status === 204 ? (n || location.replace(i ? "/admin/signup" : "/admin"), "") : d.status === 429 ? s(
        "کمی صبر کنید و دوباره تلاش کنید.",
        "Please wait before trying again."
      ) : d.status >= 500 ? s(
        "سرویس در دسترس نیست. دوباره تلاش کنید.",
        "Service unavailable. Try again."
      ) : n ? [401, 403].includes(d.status) ? s(
        "دوباره با حساب مالک وارد شوید.",
        "Please sign in again as the owner."
      ) : s(
        "ساخت حساب ممکن نشد. ایمیل و تکراری نبودن آن را بررسی کنید.",
        "Check that the email is valid and unused."
      ) : s("ایمیل یا رمز عبور درست نیست.", "Incorrect email or password.");
    }
    return (a, f) => (N(), K("main", Jc, [
      ce("button", {
        class: "icon outline",
        "aria-pressed": l.value,
        "aria-label": s("تغییر روشنایی", "Toggle theme"),
        onClick: f[0] || (f[0] = (u) => l.value = !l.value)
      }, [
        ee(ur, {
          name: l.value ? "sun" : "moon"
        }, null, 8, ["name"])
      ], 8, Yc),
      n || M(t) === "login" ? (N(), fe(jc, {
        key: 0,
        id: M(t),
        request: o,
        en: r,
        gate: i
      }, null, 8, ["id"])) : (N(), fe(Gc, {
        key: 1,
        id: M(t),
        en: r,
        home: "/admin"
      }, null, 8, ["id"]))
    ]));
  }
};
Ua(Xc).mount("#lab");
