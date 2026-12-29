var pr = (e) => {
  throw TypeError(e);
};
var gs = (e, t, n) => t.has(e) || pr("Cannot " + n);
var Kt = (e, t, n) => (gs(e, t, "read from private field"), n ? n.call(e) : t.get(e)), mr = (e, t, n) => t.has(e) ? pr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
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
const ee = {}, Tt = [], Qe = () => {
}, Yr = () => !1, Kn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ri = (e) => e.startsWith("onUpdate:"), Ce = Object.assign, Ni = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, bs = Object.prototype.hasOwnProperty, ne = (e, t) => bs.call(e, t), j = Array.isArray, Vt = (e) => bn(e) === "[object Map]", Bt = (e) => bn(e) === "[object Set]", vr = (e) => bn(e) === "[object Date]", J = (e) => typeof e == "function", pe = (e) => typeof e == "string", ze = (e) => typeof e == "symbol", se = (e) => e !== null && typeof e == "object", Xr = (e) => (se(e) || J(e)) && J(e.then) && J(e.catch), Zr = Object.prototype.toString, bn = (e) => Zr.call(e), ys = (e) => bn(e).slice(8, -1), Qr = (e) => bn(e) === "[object Object]", qi = (e) => pe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Qt = /* @__PURE__ */ Pi(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), zn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, xs = /-\w/g, De = zn(
  (e) => e.replace(xs, (t) => t.slice(1).toUpperCase())
), _s = /\B([A-Z])/g, ut = zn(
  (e) => e.replace(_s, "-$1").toLowerCase()
), Wn = zn((e) => e.charAt(0).toUpperCase() + e.slice(1)), li = zn(
  (e) => e ? `on${Wn(e)}` : ""
), Pe = (e, t) => !Object.is(e, t), $n = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, el = (e, t, n, i = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: i,
    value: n
  });
}, Vn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let gr;
const Gn = () => gr || (gr = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Fi(e) {
  if (j(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const i = e[n], r = pe(i) ? Es(i) : Fi(i);
      if (r)
        for (const l in r)
          t[l] = r[l];
    }
    return t;
  } else if (pe(e) || se(e))
    return e;
}
const ws = /;(?![^(]*\))/g, Ss = /:([^]+)/, Cs = /\/\*[^]*?\*\//g;
function Es(e) {
  const t = {};
  return e.replace(Cs, "").split(ws).forEach((n) => {
    if (n) {
      const i = n.split(Ss);
      i.length > 1 && (t[i[0].trim()] = i[1].trim());
    }
  }), t;
}
function yn(e) {
  let t = "";
  if (pe(e))
    t = e;
  else if (j(e))
    for (let n = 0; n < e.length; n++) {
      const i = yn(e[n]);
      i && (t += i + " ");
    }
  else if (se(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const As = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Is = /* @__PURE__ */ Pi(As);
function tl(e) {
  return !!e || e === "";
}
function Ms(e, t) {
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
  if (n = j(e), i = j(t), n || i)
    return n && i ? Ms(e, t) : !1;
  if (n = se(e), i = se(t), n || i) {
    if (!n || !i)
      return !1;
    const r = Object.keys(e).length, l = Object.keys(t).length;
    if (r !== l)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), a = t.hasOwnProperty(s);
      if (o && !a || !o && a || !It(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Di(e, t) {
  return e.findIndex((n) => It(n, t));
}
const nl = (e) => !!(e && e.__v_isRef === !0), re = (e) => pe(e) ? e : e == null ? "" : j(e) || se(e) && (e.toString === Zr || !J(e.toString)) ? nl(e) ? re(e.value) : JSON.stringify(e, il, 2) : String(e), il = (e, t) => nl(t) ? il(e, t.value) : Vt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [i, r], l) => (n[si(i, l) + " =>"] = r, n),
    {}
  )
} : Bt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => si(n))
} : ze(t) ? si(t) : se(t) && !j(t) && !Qr(t) ? String(t) : t, si = (e, t = "") => {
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
class $s {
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
function ks() {
  return Oe;
}
let ue;
const oi = /* @__PURE__ */ new WeakSet();
class rl {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Oe && Oe.active && Oe.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, oi.has(this) && (oi.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || sl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, br(this), ol(this);
    const t = ue, n = Ke;
    ue = this, Ke = !0;
    try {
      return this.fn();
    } finally {
      al(this), ue = t, Ke = n, this.flags &= -3;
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
    this.flags & 64 ? oi.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    bi(this) && this.run();
  }
  get dirty() {
    return bi(this);
  }
}
let ll = 0, en, tn;
function sl(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = tn, tn = e;
    return;
  }
  e.next = en, en = e;
}
function Bi() {
  ll++;
}
function ji() {
  if (--ll > 0)
    return;
  if (tn) {
    let t = tn;
    for (tn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; en; ) {
    let t = en;
    for (en = void 0; t; ) {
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
function ol(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function al(e) {
  let t, n = e.depsTail, i = n;
  for (; i; ) {
    const r = i.prevDep;
    i.version === -1 ? (i === n && (n = r), Li(i), Ts(i)) : t = i, i.dep.activeLink = i.prevActiveLink, i.prevActiveLink = void 0, i = r;
  }
  e.deps = t, e.depsTail = n;
}
function bi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ul(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ul(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === cn) || (e.globalVersion = cn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !bi(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ue, i = Ke;
  ue = e, Ke = !0;
  try {
    ol(e);
    const r = e.fn(e._value);
    (t.version === 0 || Pe(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    ue = n, Ke = i, al(e), e.flags &= -3;
  }
}
function Li(e, t = !1) {
  const { dep: n, prevSub: i, nextSub: r } = e;
  if (i && (i.nextSub = r, e.prevSub = void 0), r && (r.prevSub = i, e.nextSub = void 0), n.subs === e && (n.subs = i, !i && n.computed)) {
    n.computed.flags &= -5;
    for (let l = n.computed.deps; l; l = l.nextDep)
      Li(l, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ts(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ke = !0;
const cl = [];
function ot() {
  cl.push(Ke), Ke = !1;
}
function at() {
  const e = cl.pop();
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
let cn = 0;
class Vs {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Jn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ue || !Ke || ue === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ue)
      n = this.activeLink = new Vs(ue, this), ue.deps ? (n.prevDep = ue.depsTail, ue.depsTail.nextDep = n, ue.depsTail = n) : ue.deps = ue.depsTail = n, fl(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const i = n.nextDep;
      i.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = i), n.prevDep = ue.depsTail, n.nextDep = void 0, ue.depsTail.nextDep = n, ue.depsTail = n, ue.deps === n && (ue.deps = i);
    }
    return n;
  }
  trigger(t) {
    this.version++, cn++, this.notify(t);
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
function fl(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let i = t.deps; i; i = i.nextDep)
        fl(i);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const On = /* @__PURE__ */ new WeakMap(), At = Symbol(
  ""
), yi = Symbol(
  ""
), fn = Symbol(
  ""
);
function Ie(e, t, n) {
  if (Ke && ue) {
    let i = On.get(e);
    i || On.set(e, i = /* @__PURE__ */ new Map());
    let r = i.get(n);
    r || (i.set(n, r = new Jn()), r.map = i, r.key = n), r.track();
  }
}
function rt(e, t, n, i, r, l) {
  const s = On.get(e);
  if (!s) {
    cn++;
    return;
  }
  const o = (a) => {
    a && a.trigger();
  };
  if (Bi(), t === "clear")
    s.forEach(o);
  else {
    const a = j(e), f = a && qi(n);
    if (a && n === "length") {
      const u = Number(i);
      s.forEach((d, b) => {
        (b === "length" || b === fn || !ze(b) && b >= u) && o(d);
      });
    } else
      switch ((n !== void 0 || s.has(void 0)) && o(s.get(n)), f && o(s.get(fn)), t) {
        case "add":
          a ? f && o(s.get("length")) : (o(s.get(At)), Vt(e) && o(s.get(yi)));
          break;
        case "delete":
          a || (o(s.get(At)), Vt(e) && o(s.get(yi)));
          break;
        case "set":
          Vt(e) && o(s.get(At));
          break;
      }
  }
  ji();
}
function Os(e, t) {
  const n = On.get(e);
  return n && n.get(t);
}
function $t(e) {
  const t = Q(e);
  return t === e ? t : (Ie(t, "iterate", fn), Be(e) ? t : t.map(_e));
}
function Yn(e) {
  return Ie(e = Q(e), "iterate", fn), e;
}
const Ps = {
  __proto__: null,
  [Symbol.iterator]() {
    return ai(this, Symbol.iterator, _e);
  },
  concat(...e) {
    return $t(this).concat(
      ...e.map((t) => j(t) ? $t(t) : t)
    );
  },
  entries() {
    return ai(this, "entries", (e) => (e[1] = _e(e[1]), e));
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
    return ui(this, "includes", e);
  },
  indexOf(...e) {
    return ui(this, "indexOf", e);
  },
  join(e) {
    return $t(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ui(this, "lastIndexOf", e);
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
    return ai(this, "values", _e);
  }
};
function ai(e, t, n) {
  const i = Yn(e), r = i[t]();
  return i !== e && !Be(e) && (r._next = r.next, r.next = () => {
    const l = r._next();
    return l.done || (l.value = n(l.value)), l;
  }), r;
}
const Rs = Array.prototype;
function nt(e, t, n, i, r, l) {
  const s = Yn(e), o = s !== e && !Be(e), a = s[t];
  if (a !== Rs[t]) {
    const d = a.apply(e, l);
    return o ? _e(d) : d;
  }
  let f = n;
  s !== e && (o ? f = function(d, b) {
    return n.call(this, _e(d), b, e);
  } : n.length > 2 && (f = function(d, b) {
    return n.call(this, d, b, e);
  }));
  const u = a.call(s, f, i);
  return o && r ? r(u) : u;
}
function yr(e, t, n, i) {
  const r = Yn(e);
  let l = n;
  return r !== e && (Be(e) ? n.length > 3 && (l = function(s, o, a) {
    return n.call(this, s, o, a, e);
  }) : l = function(s, o, a) {
    return n.call(this, s, _e(o), a, e);
  }), r[t](l, ...i);
}
function ui(e, t, n) {
  const i = Q(e);
  Ie(i, "iterate", fn);
  const r = i[t](...n);
  return (r === -1 || r === !1) && zi(n[0]) ? (n[0] = Q(n[0]), i[t](...n)) : r;
}
function zt(e, t, n = []) {
  ot(), Bi();
  const i = Q(e)[t].apply(e, n);
  return ji(), at(), i;
}
const Ns = /* @__PURE__ */ Pi("__proto__,__v_isRef,__isVue"), dl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ze)
);
function qs(e) {
  ze(e) || (e = String(e));
  const t = Q(this);
  return Ie(t, "has", e), t.hasOwnProperty(e);
}
class hl {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, i) {
    if (n === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, l = this._isShallow;
    if (n === "__v_isReactive")
      return !r;
    if (n === "__v_isReadonly")
      return r;
    if (n === "__v_isShallow")
      return l;
    if (n === "__v_raw")
      return i === (r ? l ? Ws : gl : l ? vl : ml).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(i) ? t : void 0;
    const s = j(t);
    if (!r) {
      let a;
      if (s && (a = Ps[n]))
        return a;
      if (n === "hasOwnProperty")
        return qs;
    }
    const o = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Se(t) ? t : i
    );
    if ((ze(n) ? dl.has(n) : Ns(n)) || (r || Ie(t, "get", n), l))
      return o;
    if (Se(o)) {
      const a = s && qi(n) ? o : o.value;
      return r && se(a) ? _i(a) : a;
    }
    return se(o) ? r ? _i(o) : Ui(o) : o;
  }
}
class pl extends hl {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, i, r) {
    let l = t[n];
    if (!this._isShallow) {
      const a = bt(l);
      if (!Be(i) && !bt(i) && (l = Q(l), i = Q(i)), !j(t) && Se(l) && !Se(i))
        return a || (l.value = i), !0;
    }
    const s = j(t) && qi(n) ? Number(n) < t.length : ne(t, n), o = Reflect.set(
      t,
      n,
      i,
      Se(t) ? t : r
    );
    return t === Q(r) && (s ? Pe(i, l) && rt(t, "set", n, i) : rt(t, "add", n, i)), o;
  }
  deleteProperty(t, n) {
    const i = ne(t, n);
    t[n];
    const r = Reflect.deleteProperty(t, n);
    return r && i && rt(t, "delete", n, void 0), r;
  }
  has(t, n) {
    const i = Reflect.has(t, n);
    return (!ze(n) || !dl.has(n)) && Ie(t, "has", n), i;
  }
  ownKeys(t) {
    return Ie(
      t,
      "iterate",
      j(t) ? "length" : At
    ), Reflect.ownKeys(t);
  }
}
class Fs extends hl {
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
const Ds = /* @__PURE__ */ new pl(), Bs = /* @__PURE__ */ new Fs(), js = /* @__PURE__ */ new pl(!0);
const xi = (e) => e, Cn = (e) => Reflect.getPrototypeOf(e);
function Ls(e, t, n) {
  return function(...i) {
    const r = this.__v_raw, l = Q(r), s = Vt(l), o = e === "entries" || e === Symbol.iterator && s, a = e === "keys" && s, f = r[e](...i), u = n ? xi : t ? Pn : _e;
    return !t && Ie(
      l,
      "iterate",
      a ? yi : At
    ), {
      // iterator protocol
      next() {
        const { value: d, done: b } = f.next();
        return b ? { value: d, done: b } : {
          value: o ? [u(d[0]), u(d[1])] : u(d),
          done: b
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function En(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Hs(e, t) {
  const n = {
    get(r) {
      const l = this.__v_raw, s = Q(l), o = Q(r);
      e || (Pe(r, o) && Ie(s, "get", r), Ie(s, "get", o));
      const { has: a } = Cn(s), f = t ? xi : e ? Pn : _e;
      if (a.call(s, r))
        return f(l.get(r));
      if (a.call(s, o))
        return f(l.get(o));
      l !== s && l.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && Ie(Q(r), "iterate", At), r.size;
    },
    has(r) {
      const l = this.__v_raw, s = Q(l), o = Q(r);
      return e || (Pe(r, o) && Ie(s, "has", r), Ie(s, "has", o)), r === o ? l.has(r) : l.has(r) || l.has(o);
    },
    forEach(r, l) {
      const s = this, o = s.__v_raw, a = Q(o), f = t ? xi : e ? Pn : _e;
      return !e && Ie(a, "iterate", At), o.forEach((u, d) => r.call(l, f(u), f(d), s));
    }
  };
  return Ce(
    n,
    e ? {
      add: En("add"),
      set: En("set"),
      delete: En("delete"),
      clear: En("clear")
    } : {
      add(r) {
        !t && !Be(r) && !bt(r) && (r = Q(r));
        const l = Q(this);
        return Cn(l).has.call(l, r) || (l.add(r), rt(l, "add", r, r)), this;
      },
      set(r, l) {
        !t && !Be(l) && !bt(l) && (l = Q(l));
        const s = Q(this), { has: o, get: a } = Cn(s);
        let f = o.call(s, r);
        f || (r = Q(r), f = o.call(s, r));
        const u = a.call(s, r);
        return s.set(r, l), f ? Pe(l, u) && rt(s, "set", r, l) : rt(s, "add", r, l), this;
      },
      delete(r) {
        const l = Q(this), { has: s, get: o } = Cn(l);
        let a = s.call(l, r);
        a || (r = Q(r), a = s.call(l, r)), o && o.call(l, r);
        const f = l.delete(r);
        return a && rt(l, "delete", r, void 0), f;
      },
      clear() {
        const r = Q(this), l = r.size !== 0, s = r.clear();
        return l && rt(
          r,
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
  ].forEach((r) => {
    n[r] = Ls(r, e, t);
  }), n;
}
function Hi(e, t) {
  const n = Hs(e, t);
  return (i, r, l) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? i : Reflect.get(
    ne(n, r) && r in i ? n : i,
    r,
    l
  );
}
const Us = {
  get: /* @__PURE__ */ Hi(!1, !1)
}, Ks = {
  get: /* @__PURE__ */ Hi(!1, !0)
}, zs = {
  get: /* @__PURE__ */ Hi(!0, !1)
};
const ml = /* @__PURE__ */ new WeakMap(), vl = /* @__PURE__ */ new WeakMap(), gl = /* @__PURE__ */ new WeakMap(), Ws = /* @__PURE__ */ new WeakMap();
function Gs(e) {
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
function Js(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Gs(ys(e));
}
function Ui(e) {
  return bt(e) ? e : Ki(
    e,
    !1,
    Ds,
    Us,
    ml
  );
}
function Ys(e) {
  return Ki(
    e,
    !1,
    js,
    Ks,
    vl
  );
}
function _i(e) {
  return Ki(
    e,
    !0,
    Bs,
    zs,
    gl
  );
}
function Ki(e, t, n, i, r) {
  if (!se(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const l = Js(e);
  if (l === 0)
    return e;
  const s = r.get(e);
  if (s)
    return s;
  const o = new Proxy(
    e,
    l === 2 ? i : n
  );
  return r.set(e, o), o;
}
function Ot(e) {
  return bt(e) ? Ot(e.__v_raw) : !!(e && e.__v_isReactive);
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
function Q(e) {
  const t = e && e.__v_raw;
  return t ? Q(t) : e;
}
function Xs(e) {
  return !ne(e, "__v_skip") && Object.isExtensible(e) && el(e, "__v_skip", !0), e;
}
const _e = (e) => se(e) ? Ui(e) : e, Pn = (e) => se(e) ? _i(e) : e;
function Se(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function Y(e) {
  return yl(e, !1);
}
function bl(e) {
  return yl(e, !0);
}
function yl(e, t) {
  return Se(e) ? e : new Zs(e, t);
}
class Zs {
  constructor(t, n) {
    this.dep = new Jn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Q(t), this._value = n ? t : _e(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, i = this.__v_isShallow || Be(t) || bt(t);
    t = i ? t : Q(t), Pe(t, n) && (this._rawValue = t, this._value = i ? t : _e(t), this.dep.trigger());
  }
}
function Qs(e) {
  e.dep && e.dep.trigger();
}
function M(e) {
  return Se(e) ? e.value : e;
}
function xl(e) {
  return J(e) ? e() : M(e);
}
const eo = {
  get: (e, t, n) => t === "__v_raw" ? e : M(Reflect.get(e, t, n)),
  set: (e, t, n, i) => {
    const r = e[t];
    return Se(r) && !Se(n) ? (r.value = n, !0) : Reflect.set(e, t, n, i);
  }
};
function _l(e) {
  return Ot(e) ? e : new Proxy(e, eo);
}
class to {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Jn(), { get: i, set: r } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = i, this._set = r;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function no(e) {
  return new to(e);
}
function Wi(e) {
  const t = j(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = ro(e, n);
  return t;
}
class io {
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
    return Os(Q(this._object), this._key);
  }
}
function ro(e, t, n) {
  const i = e[t];
  return Se(i) ? i : new io(e, t, n);
}
class lo {
  constructor(t, n, i) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Jn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = cn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = i;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ue !== this)
      return sl(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ul(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function so(e, t, n = !1) {
  let i, r;
  return J(e) ? i = e : (i = e.get, r = e.set), new lo(i, r, n);
}
const An = {}, Rn = /* @__PURE__ */ new WeakMap();
let Et;
function oo(e, t = !1, n = Et) {
  if (n) {
    let i = Rn.get(n);
    i || Rn.set(n, i = []), i.push(e);
  }
}
function ao(e, t, n = ee) {
  const { immediate: i, deep: r, once: l, scheduler: s, augmentJob: o, call: a } = n, f = (S) => r ? S : Be(S) || r === !1 || r === 0 ? lt(S, 1) : lt(S);
  let u, d, b, g, p = !1, A = !1;
  if (Se(e) ? (d = () => e.value, p = Be(e)) : Ot(e) ? (d = () => f(e), p = !0) : j(e) ? (A = !0, p = e.some((S) => Ot(S) || Be(S)), d = () => e.map((S) => {
    if (Se(S))
      return S.value;
    if (Ot(S))
      return f(S);
    if (J(S))
      return a ? a(S, 2) : S();
  })) : J(e) ? t ? d = a ? () => a(e, 2) : e : d = () => {
    if (b) {
      ot();
      try {
        b();
      } finally {
        at();
      }
    }
    const S = Et;
    Et = u;
    try {
      return a ? a(e, 3, [g]) : e(g);
    } finally {
      Et = S;
    }
  } : d = Qe, t && r) {
    const S = d, q = r === !0 ? 1 / 0 : r;
    d = () => lt(S(), q);
  }
  const B = ks(), P = () => {
    u.stop(), B && B.active && Ni(B.effects, u);
  };
  if (l && t) {
    const S = t;
    t = (...q) => {
      S(...q), P();
    };
  }
  let N = A ? new Array(e.length).fill(An) : An;
  const T = (S) => {
    if (!(!(u.flags & 1) || !u.dirty && !S))
      if (t) {
        const q = u.run();
        if (r || p || (A ? q.some((F, D) => Pe(F, N[D])) : Pe(q, N))) {
          b && b();
          const F = Et;
          Et = u;
          try {
            const D = [
              q,
              // pass undefined as the old value when it's changed for the first time
              N === An ? void 0 : A && N[0] === An ? [] : N,
              g
            ];
            N = q, a ? a(t, 3, D) : (
              // @ts-expect-error
              t(...D)
            );
          } finally {
            Et = F;
          }
        }
      } else
        u.run();
  };
  return o && o(T), u = new rl(d), u.scheduler = s ? () => s(T, !1) : T, g = (S) => oo(S, !1, u), b = u.onStop = () => {
    const S = Rn.get(u);
    if (S) {
      if (a)
        a(S, 4);
      else
        for (const q of S) q();
      Rn.delete(u);
    }
  }, t ? i ? T(!0) : N = u.run() : s ? s(T.bind(null, !0), !0) : u.run(), P.pause = u.pause.bind(u), P.resume = u.resume.bind(u), P.stop = P, P;
}
function lt(e, t = 1 / 0, n) {
  if (t <= 0 || !se(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Se(e))
    lt(e.value, t, n);
  else if (j(e))
    for (let i = 0; i < e.length; i++)
      lt(e[i], t, n);
  else if (Bt(e) || Vt(e))
    e.forEach((i) => {
      lt(i, t, n);
    });
  else if (Qr(e)) {
    for (const i in e)
      lt(e[i], t, n);
    for (const i of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, i) && lt(e[i], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function xn(e, t, n, i) {
  try {
    return i ? e(...i) : e();
  } catch (r) {
    Xn(r, t, n);
  }
}
function et(e, t, n, i) {
  if (J(e)) {
    const r = xn(e, t, n, i);
    return r && Xr(r) && r.catch((l) => {
      Xn(l, t, n);
    }), r;
  }
  if (j(e)) {
    const r = [];
    for (let l = 0; l < e.length; l++)
      r.push(et(e[l], t, n, i));
    return r;
  }
}
function Xn(e, t, n, i = !0) {
  const r = t ? t.vnode : null, { errorHandler: l, throwUnhandledErrorInProduction: s } = t && t.appContext.config || ee;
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
    if (l) {
      ot(), xn(l, null, 10, [
        e,
        a,
        f
      ]), at();
      return;
    }
  }
  uo(e, n, r, i, s);
}
function uo(e, t, n, i = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const ke = [];
let Xe = -1;
const Pt = [];
let pt = null, kt = 0;
const wl = /* @__PURE__ */ Promise.resolve();
let Nn = null;
function xt(e) {
  const t = Nn || wl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function co(e) {
  let t = Xe + 1, n = ke.length;
  for (; t < n; ) {
    const i = t + n >>> 1, r = ke[i], l = dn(r);
    l < e || l === e && r.flags & 2 ? t = i + 1 : n = i;
  }
  return t;
}
function Gi(e) {
  if (!(e.flags & 1)) {
    const t = dn(e), n = ke[ke.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= dn(n) ? ke.push(e) : ke.splice(co(t), 0, e), e.flags |= 1, Sl();
  }
}
function Sl() {
  Nn || (Nn = wl.then(El));
}
function fo(e) {
  j(e) ? Pt.push(...e) : pt && e.id === -1 ? pt.splice(kt + 1, 0, e) : e.flags & 1 || (Pt.push(e), e.flags |= 1), Sl();
}
function xr(e, t, n = Xe + 1) {
  for (; n < ke.length; n++) {
    const i = ke[n];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid)
        continue;
      ke.splice(n, 1), n--, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function Cl(e) {
  if (Pt.length) {
    const t = [...new Set(Pt)].sort(
      (n, i) => dn(n) - dn(i)
    );
    if (Pt.length = 0, pt) {
      pt.push(...t);
      return;
    }
    for (pt = t, kt = 0; kt < pt.length; kt++) {
      const n = pt[kt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    pt = null, kt = 0;
  }
}
const dn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function El(e) {
  try {
    for (Xe = 0; Xe < ke.length; Xe++) {
      const t = ke[Xe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), xn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Xe < ke.length; Xe++) {
      const t = ke[Xe];
      t && (t.flags &= -2);
    }
    Xe = -1, ke.length = 0, Cl(), Nn = null, (ke.length || Pt.length) && El();
  }
}
let we = null, Al = null;
function qn(e) {
  const t = we;
  return we = e, Al = e && e.type.__scopeId || null, t;
}
function he(e, t = we, n) {
  if (!t || e._n)
    return e;
  const i = (...r) => {
    i._d && Ln(-1);
    const l = qn(t);
    let s;
    try {
      s = e(...r);
    } finally {
      qn(l), i._d && Ln(1);
    }
    return s;
  };
  return i._n = !0, i._c = !0, i._d = !0, i;
}
function Yt(e, t) {
  if (we === null)
    return e;
  const n = ii(we), i = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [l, s, o, a = ee] = t[r];
    l && (J(l) && (l = {
      mounted: l,
      updated: l
    }), l.deep && lt(s), i.push({
      dir: l,
      instance: n,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: a
    }));
  }
  return e;
}
function St(e, t, n, i) {
  const r = e.dirs, l = t && t.dirs;
  for (let s = 0; s < r.length; s++) {
    const o = r[s];
    l && (o.oldValue = l[s].value);
    let a = o.dir[i];
    a && (ot(), et(a, n, 8, [
      e.el,
      o,
      e,
      t
    ]), at());
  }
}
const ho = Symbol("_vte"), po = (e) => e.__isTeleport, mo = Symbol("_leaveCb");
function Ji(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ji(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Le(e, t) {
  return J(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ce({ name: e.name }, t, { setup: e })
  ) : e;
}
function Yi() {
  const e = ft();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Il(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Fn = /* @__PURE__ */ new WeakMap();
function nn(e, t, n, i, r = !1) {
  if (j(e)) {
    e.forEach(
      (p, A) => nn(
        p,
        t && (j(t) ? t[A] : t),
        n,
        i,
        r
      )
    );
    return;
  }
  if (Rt(i) && !r) {
    i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && nn(e, t, n, i.component.subTree);
    return;
  }
  const l = i.shapeFlag & 4 ? ii(i.component) : i.el, s = r ? null : l, { i: o, r: a } = e, f = t && t.r, u = o.refs === ee ? o.refs = {} : o.refs, d = o.setupState, b = Q(d), g = d === ee ? Yr : (p) => ne(b, p);
  if (f != null && f !== a) {
    if (_r(t), pe(f))
      u[f] = null, g(f) && (d[f] = null);
    else if (Se(f)) {
      f.value = null;
      const p = t;
      p.k && (u[p.k] = null);
    }
  }
  if (J(a))
    xn(a, o, 12, [s, u]);
  else {
    const p = pe(a), A = Se(a);
    if (p || A) {
      const B = () => {
        if (e.f) {
          const P = p ? g(a) ? d[a] : u[a] : a.value;
          if (r)
            j(P) && Ni(P, l);
          else if (j(P))
            P.includes(l) || P.push(l);
          else if (p)
            u[a] = [l], g(a) && (d[a] = u[a]);
          else {
            const N = [l];
            a.value = N, e.k && (u[e.k] = N);
          }
        } else p ? (u[a] = s, g(a) && (d[a] = s)) : A && (a.value = s, e.k && (u[e.k] = s));
      };
      if (s) {
        const P = () => {
          B(), Fn.delete(e);
        };
        P.id = -1, Fn.set(e, P), qe(P, n);
      } else
        _r(e), B();
    }
  }
}
function _r(e) {
  const t = Fn.get(e);
  t && (t.flags |= 8, Fn.delete(e));
}
Gn().requestIdleCallback;
Gn().cancelIdleCallback;
const Rt = (e) => !!e.type.__asyncLoader, Ml = (e) => e.type.__isKeepAlive;
function vo(e, t) {
  $l(e, "a", t);
}
function go(e, t) {
  $l(e, "da", t);
}
function $l(e, t, n = Me) {
  const i = e.__wdc || (e.__wdc = () => {
    let r = n;
    for (; r; ) {
      if (r.isDeactivated)
        return;
      r = r.parent;
    }
    return e();
  });
  if (Zn(t, i, n), n) {
    let r = n.parent;
    for (; r && r.parent; )
      Ml(r.parent.vnode) && bo(i, t, n, r), r = r.parent;
  }
}
function bo(e, t, n, i) {
  const r = Zn(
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
function Zn(e, t, n = Me, i = !1) {
  if (n) {
    const r = n[e] || (n[e] = []), l = t.__weh || (t.__weh = (...s) => {
      ot();
      const o = wn(n), a = et(t, n, e, s);
      return o(), at(), a;
    });
    return i ? r.unshift(l) : r.push(l), l;
  }
}
const ct = (e) => (t, n = Me) => {
  (!gn || e === "sp") && Zn(e, (...i) => t(...i), n);
}, yo = ct("bm"), hn = ct("m"), xo = ct(
  "bu"
), Dn = ct("u"), wi = ct(
  "bum"
), _n = ct("um"), _o = ct(
  "sp"
), wo = ct("rtg"), So = ct("rtc");
function Co(e, t = Me) {
  Zn("ec", e, t);
}
const Eo = "components", kl = Symbol.for("v-ndc");
function Ao(e) {
  return pe(e) ? Io(Eo, e, !1) || e : e || kl;
}
function Io(e, t, n = !0, i = !1) {
  const r = we || Me;
  if (r) {
    const l = r.type;
    {
      const o = pa(
        l,
        !1
      );
      if (o && (o === t || o === De(t) || o === Wn(De(t))))
        return l;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      wr(r[e] || l[e], t) || // global registration
      wr(r.appContext[e], t)
    );
    return !s && i ? l : s;
  }
}
function wr(e, t) {
  return e && (e[t] || e[De(t)] || e[Wn(De(t))]);
}
function Nt(e, t, n, i) {
  let r;
  const l = n, s = j(e);
  if (s || pe(e)) {
    const o = s && Ot(e);
    let a = !1, f = !1;
    o && (a = !Be(e), f = bt(e), e = Yn(e)), r = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      r[u] = t(
        a ? f ? Pn(_e(e[u])) : _e(e[u]) : e[u],
        u,
        void 0,
        l
      );
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let o = 0; o < e; o++)
      r[o] = t(o + 1, o, void 0, l);
  } else if (se(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (o, a) => t(o, a, void 0, l)
      );
    else {
      const o = Object.keys(e);
      r = new Array(o.length);
      for (let a = 0, f = o.length; a < f; a++) {
        const u = o[a];
        r[a] = t(e[u], u, a, l);
      }
    }
  else
    r = [];
  return r;
}
function Re(e, t, n = {}, i, r) {
  if (we.ce || we.parent && Rt(we.parent) && we.parent.ce) {
    const f = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), O(), ce(
      de,
      null,
      [te("slot", n, i)],
      f ? -2 : 64
    );
  }
  let l = e[t];
  l && l._c && (l._d = !1), O();
  const s = l && Tl(l(n)), o = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, a = ce(
    de,
    {
      key: (o && !ze(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && i ? "_fb" : "")
    },
    s || [],
    s && e._ === 1 ? 64 : -2
  );
  return a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), l && l._c && (l._d = !0), a;
}
function Tl(e) {
  return e.some((t) => vn(t) ? !(t.type === tt || t.type === de && !Tl(t.children)) : !0) ? e : null;
}
const Si = (e) => e ? Ql(e) ? ii(e) : Si(e.parent) : null, rn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ce(/* @__PURE__ */ Object.create(null), {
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
    $options: (e) => Ol(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Gi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = xt.bind(e.proxy)),
    $watch: (e) => Xo.bind(e)
  })
), ci = (e, t) => e !== ee && !e.__isScriptSetup && ne(e, t), Mo = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: i, data: r, props: l, accessCache: s, type: o, appContext: a } = e;
    let f;
    if (t[0] !== "$") {
      const g = s[t];
      if (g !== void 0)
        switch (g) {
          case 1:
            return i[t];
          case 2:
            return r[t];
          case 4:
            return n[t];
          case 3:
            return l[t];
        }
      else {
        if (ci(i, t))
          return s[t] = 1, i[t];
        if (r !== ee && ne(r, t))
          return s[t] = 2, r[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (f = e.propsOptions[0]) && ne(f, t)
        )
          return s[t] = 3, l[t];
        if (n !== ee && ne(n, t))
          return s[t] = 4, n[t];
        Ci && (s[t] = 0);
      }
    }
    const u = rn[t];
    let d, b;
    if (u)
      return t === "$attrs" && Ie(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = o.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== ee && ne(n, t))
      return s[t] = 4, n[t];
    if (
      // global properties
      b = a.config.globalProperties, ne(b, t)
    )
      return b[t];
  },
  set({ _: e }, t, n) {
    const { data: i, setupState: r, ctx: l } = e;
    return ci(r, t) ? (r[t] = n, !0) : i !== ee && ne(i, t) ? (i[t] = n, !0) : ne(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (l[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: r, propsOptions: l, type: s }
  }, o) {
    let a, f;
    return !!(n[o] || e !== ee && o[0] !== "$" && ne(e, o) || ci(t, o) || (a = l[0]) && ne(a, o) || ne(i, o) || ne(rn, o) || ne(r.config.globalProperties, o) || (f = s.__cssModules) && f[o]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ne(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function $o() {
  return ko().attrs;
}
function ko(e) {
  const t = ft();
  return t.setupContext || (t.setupContext = ts(t));
}
function Bn(e) {
  return j(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function pn(e, t) {
  return !e || !t ? e || t : j(e) && j(t) ? e.concat(t) : Ce({}, Bn(e), Bn(t));
}
let Ci = !0;
function To(e) {
  const t = Ol(e), n = e.proxy, i = e.ctx;
  Ci = !1, t.beforeCreate && Sr(t.beforeCreate, e, "bc");
  const {
    // state
    data: r,
    computed: l,
    methods: s,
    watch: o,
    provide: a,
    inject: f,
    // lifecycle
    created: u,
    beforeMount: d,
    mounted: b,
    beforeUpdate: g,
    updated: p,
    activated: A,
    deactivated: B,
    beforeDestroy: P,
    beforeUnmount: N,
    destroyed: T,
    unmounted: S,
    render: q,
    renderTracked: F,
    renderTriggered: D,
    errorCaptured: U,
    serverPrefetch: le,
    // public API
    expose: oe,
    inheritAttrs: be,
    // assets
    components: Ee,
    directives: Ae,
    filters: He
  } = t;
  if (f && Vo(f, i, null), s)
    for (const m in s) {
      const x = s[m];
      J(x) && (i[m] = x.bind(n));
    }
  if (r) {
    const m = r.call(n, n);
    se(m) && (e.data = Ui(m));
  }
  if (Ci = !0, l)
    for (const m in l) {
      const x = l[m], L = J(x) ? x.bind(n, n) : J(x.get) ? x.get.bind(n, n) : Qe, X = !J(x) && J(x.set) ? x.set.bind(n) : Qe, me = G({
        get: L,
        set: X
      });
      Object.defineProperty(i, m, {
        enumerable: !0,
        configurable: !0,
        get: () => me.value,
        set: (ge) => me.value = ge
      });
    }
  if (o)
    for (const m in o)
      Vl(o[m], i, n, m);
  if (a) {
    const m = J(a) ? a.call(n) : a;
    Reflect.ownKeys(m).forEach((x) => {
      Rl(x, m[x]);
    });
  }
  u && Sr(u, e, "c");
  function y(m, x) {
    j(x) ? x.forEach((L) => m(L.bind(n))) : x && m(x.bind(n));
  }
  if (y(yo, d), y(hn, b), y(xo, g), y(Dn, p), y(vo, A), y(go, B), y(Co, U), y(So, F), y(wo, D), y(wi, N), y(_n, S), y(_o, le), j(oe))
    if (oe.length) {
      const m = e.exposed || (e.exposed = {});
      oe.forEach((x) => {
        Object.defineProperty(m, x, {
          get: () => n[x],
          set: (L) => n[x] = L,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  q && e.render === Qe && (e.render = q), be != null && (e.inheritAttrs = be), Ee && (e.components = Ee), Ae && (e.directives = Ae), le && Il(e);
}
function Vo(e, t, n = Qe) {
  j(e) && (e = Ei(e));
  for (const i in e) {
    const r = e[i];
    let l;
    se(r) ? "default" in r ? l = ln(
      r.from || i,
      r.default,
      !0
    ) : l = ln(r.from || i) : l = ln(r), Se(l) ? Object.defineProperty(t, i, {
      enumerable: !0,
      configurable: !0,
      get: () => l.value,
      set: (s) => l.value = s
    }) : t[i] = l;
  }
}
function Sr(e, t, n) {
  et(
    j(e) ? e.map((i) => i.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Vl(e, t, n, i) {
  let r = i.includes(".") ? Wl(n, i) : () => n[i];
  if (pe(e)) {
    const l = t[e];
    J(l) && ve(r, l);
  } else if (J(e))
    ve(r, e.bind(n));
  else if (se(e))
    if (j(e))
      e.forEach((l) => Vl(l, t, n, i));
    else {
      const l = J(e.handler) ? e.handler.bind(n) : t[e.handler];
      J(l) && ve(r, l, e);
    }
}
function Ol(e) {
  const t = e.type, { mixins: n, extends: i } = t, {
    mixins: r,
    optionsCache: l,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = l.get(t);
  let a;
  return o ? a = o : !r.length && !n && !i ? a = t : (a = {}, r.length && r.forEach(
    (f) => jn(a, f, s, !0)
  ), jn(a, t, s)), se(t) && l.set(t, a), a;
}
function jn(e, t, n, i = !1) {
  const { mixins: r, extends: l } = t;
  l && jn(e, l, n, !0), r && r.forEach(
    (s) => jn(e, s, n, !0)
  );
  for (const s in t)
    if (!(i && s === "expose")) {
      const o = Oo[s] || n && n[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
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
  beforeCreate: $e,
  created: $e,
  beforeMount: $e,
  mounted: $e,
  beforeUpdate: $e,
  updated: $e,
  beforeDestroy: $e,
  beforeUnmount: $e,
  destroyed: $e,
  unmounted: $e,
  activated: $e,
  deactivated: $e,
  errorCaptured: $e,
  serverPrefetch: $e,
  // assets
  components: Xt,
  directives: Xt,
  // watch
  watch: Ro,
  // provide / inject
  provide: Cr,
  inject: Po
};
function Cr(e, t) {
  return t ? e ? function() {
    return Ce(
      J(e) ? e.call(this, this) : e,
      J(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Po(e, t) {
  return Xt(Ei(e), Ei(t));
}
function Ei(e) {
  if (j(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function $e(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Xt(e, t) {
  return e ? Ce(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Er(e, t) {
  return e ? j(e) && j(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ce(
    /* @__PURE__ */ Object.create(null),
    Bn(e),
    Bn(t ?? {})
  ) : t;
}
function Ro(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ce(/* @__PURE__ */ Object.create(null), e);
  for (const i in t)
    n[i] = $e(e[i], t[i]);
  return n;
}
function Pl() {
  return {
    app: null,
    config: {
      isNativeTag: Yr,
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
let No = 0;
function qo(e, t) {
  return function(i, r = null) {
    J(i) || (i = Ce({}, i)), r != null && !se(r) && (r = null);
    const l = Pl(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let a = !1;
    const f = l.app = {
      _uid: No++,
      _component: i,
      _props: r,
      _container: null,
      _context: l,
      _instance: null,
      version: va,
      get config() {
        return l.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return s.has(u) || (u && J(u.install) ? (s.add(u), u.install(f, ...d)) : J(u) && (s.add(u), u(f, ...d))), f;
      },
      mixin(u) {
        return l.mixins.includes(u) || l.mixins.push(u), f;
      },
      component(u, d) {
        return d ? (l.components[u] = d, f) : l.components[u];
      },
      directive(u, d) {
        return d ? (l.directives[u] = d, f) : l.directives[u];
      },
      mount(u, d, b) {
        if (!a) {
          const g = f._ceVNode || te(i, r);
          return g.appContext = l, b === !0 ? b = "svg" : b === !1 && (b = void 0), e(g, u, b), a = !0, f._container = u, u.__vue_app__ = f, ii(g.component);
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
        return l.provides[u] = d, f;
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
function Rl(e, t) {
  if (Me) {
    let n = Me.provides;
    const i = Me.parent && Me.parent.provides;
    i === n && (n = Me.provides = Object.create(i)), n[e] = t;
  }
}
function ln(e, t, n = !1) {
  const i = ft();
  if (i || qt) {
    let r = qt ? qt._context.provides : i ? i.parent == null || i.ce ? i.vnode.appContext && i.vnode.appContext.provides : i.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return n && J(t) ? t.call(i && i.proxy) : t;
  }
}
const Nl = {}, ql = () => Object.create(Nl), Fl = (e) => Object.getPrototypeOf(e) === Nl;
function Fo(e, t, n, i = !1) {
  const r = {}, l = ql();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Dl(e, t, r, l);
  for (const s in e.propsOptions[0])
    s in r || (r[s] = void 0);
  n ? e.props = i ? r : Ys(r) : e.type.props ? e.props = r : e.props = l, e.attrs = l;
}
function Do(e, t, n, i) {
  const {
    props: r,
    attrs: l,
    vnode: { patchFlag: s }
  } = e, o = Q(r), [a] = e.propsOptions;
  let f = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (i || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const u = e.vnode.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        let b = u[d];
        if (ti(e.emitsOptions, b))
          continue;
        const g = t[b];
        if (a)
          if (ne(l, b))
            g !== l[b] && (l[b] = g, f = !0);
          else {
            const p = De(b);
            r[p] = Ai(
              a,
              o,
              p,
              g,
              e,
              !1
            );
          }
        else
          g !== l[b] && (l[b] = g, f = !0);
      }
    }
  } else {
    Dl(e, t, r, l) && (f = !0);
    let u;
    for (const d in o)
      (!t || // for camelCase
      !ne(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = ut(d)) === d || !ne(t, u))) && (a ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (r[d] = Ai(
        a,
        o,
        d,
        void 0,
        e,
        !0
      )) : delete r[d]);
    if (l !== o)
      for (const d in l)
        (!t || !ne(t, d)) && (delete l[d], f = !0);
  }
  f && rt(e.attrs, "set", "");
}
function Dl(e, t, n, i) {
  const [r, l] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let a in t) {
      if (Qt(a))
        continue;
      const f = t[a];
      let u;
      r && ne(r, u = De(a)) ? !l || !l.includes(u) ? n[u] = f : (o || (o = {}))[u] = f : ti(e.emitsOptions, a) || (!(a in i) || f !== i[a]) && (i[a] = f, s = !0);
    }
  if (l) {
    const a = Q(n), f = o || ee;
    for (let u = 0; u < l.length; u++) {
      const d = l[u];
      n[d] = Ai(
        r,
        a,
        d,
        f[d],
        e,
        !ne(f, d)
      );
    }
  }
  return s;
}
function Ai(e, t, n, i, r, l) {
  const s = e[n];
  if (s != null) {
    const o = ne(s, "default");
    if (o && i === void 0) {
      const a = s.default;
      if (s.type !== Function && !s.skipFactory && J(a)) {
        const { propsDefaults: f } = r;
        if (n in f)
          i = f[n];
        else {
          const u = wn(r);
          i = f[n] = a.call(
            null,
            t
          ), u();
        }
      } else
        i = a;
      r.ce && r.ce._setProp(n, i);
    }
    s[
      0
      /* shouldCast */
    ] && (l && !o ? i = !1 : s[
      1
      /* shouldCastTrue */
    ] && (i === "" || i === ut(n)) && (i = !0));
  }
  return i;
}
const Bo = /* @__PURE__ */ new WeakMap();
function Bl(e, t, n = !1) {
  const i = n ? Bo : t.propsCache, r = i.get(e);
  if (r)
    return r;
  const l = e.props, s = {}, o = [];
  let a = !1;
  if (!J(e)) {
    const u = (d) => {
      a = !0;
      const [b, g] = Bl(d, t, !0);
      Ce(s, b), g && o.push(...g);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!l && !a)
    return se(e) && i.set(e, Tt), Tt;
  if (j(l))
    for (let u = 0; u < l.length; u++) {
      const d = De(l[u]);
      Ar(d) && (s[d] = ee);
    }
  else if (l)
    for (const u in l) {
      const d = De(u);
      if (Ar(d)) {
        const b = l[u], g = s[d] = j(b) || J(b) ? { type: b } : Ce({}, b), p = g.type;
        let A = !1, B = !0;
        if (j(p))
          for (let P = 0; P < p.length; ++P) {
            const N = p[P], T = J(N) && N.name;
            if (T === "Boolean") {
              A = !0;
              break;
            } else T === "String" && (B = !1);
          }
        else
          A = J(p) && p.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = A, g[
          1
          /* shouldCastTrue */
        ] = B, (A || ne(g, "default")) && o.push(d);
      }
    }
  const f = [s, o];
  return se(e) && i.set(e, f), f;
}
function Ar(e) {
  return e[0] !== "$" && !Qt(e);
}
const Xi = (e) => e === "_" || e === "_ctx" || e === "$stable", Zi = (e) => j(e) ? e.map(Ze) : [Ze(e)], jo = (e, t, n) => {
  if (t._n)
    return t;
  const i = he((...r) => Zi(t(...r)), n);
  return i._c = !1, i;
}, jl = (e, t, n) => {
  const i = e._ctx;
  for (const r in e) {
    if (Xi(r)) continue;
    const l = e[r];
    if (J(l))
      t[r] = jo(r, l, i);
    else if (l != null) {
      const s = Zi(l);
      t[r] = () => s;
    }
  }
}, Ll = (e, t) => {
  const n = Zi(t);
  e.slots.default = () => n;
}, Hl = (e, t, n) => {
  for (const i in t)
    (n || !Xi(i)) && (e[i] = t[i]);
}, Lo = (e, t, n) => {
  const i = e.slots = ql();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Hl(i, t, n), n && el(i, "_", r, !0)) : jl(t, i);
  } else t && Ll(e, t);
}, Ho = (e, t, n) => {
  const { vnode: i, slots: r } = e;
  let l = !0, s = ee;
  if (i.shapeFlag & 32) {
    const o = t._;
    o ? n && o === 1 ? l = !1 : Hl(r, t, n) : (l = !t.$stable, jl(t, r)), s = t;
  } else t && (Ll(e, t), s = { default: 1 });
  if (l)
    for (const o in r)
      !Xi(o) && s[o] == null && delete r[o];
}, qe = ra;
function Uo(e) {
  return Ko(e);
}
function Ko(e, t) {
  const n = Gn();
  n.__VUE__ = !0;
  const {
    insert: i,
    remove: r,
    patchProp: l,
    createElement: s,
    createText: o,
    createComment: a,
    setText: f,
    setElementText: u,
    parentNode: d,
    nextSibling: b,
    setScopeId: g = Qe,
    insertStaticContent: p
  } = e, A = (c, h, v, C = null, _ = null, w = null, V = void 0, k = null, $ = !!h.dynamicChildren) => {
    if (c === h)
      return;
    c && !Wt(c, h) && (C = Sn(c), ge(c, _, w, !0), c = null), h.patchFlag === -2 && ($ = !1, h.dynamicChildren = null);
    const { type: E, ref: K, shapeFlag: R } = h;
    switch (E) {
      case ni:
        B(c, h, v, C);
        break;
      case tt:
        P(c, h, v, C);
        break;
      case di:
        c == null && N(h, v, C, V);
        break;
      case de:
        Ee(
          c,
          h,
          v,
          C,
          _,
          w,
          V,
          k,
          $
        );
        break;
      default:
        R & 1 ? q(
          c,
          h,
          v,
          C,
          _,
          w,
          V,
          k,
          $
        ) : R & 6 ? Ae(
          c,
          h,
          v,
          C,
          _,
          w,
          V,
          k,
          $
        ) : (R & 64 || R & 128) && E.process(
          c,
          h,
          v,
          C,
          _,
          w,
          V,
          k,
          $,
          Ht
        );
    }
    K != null && _ ? nn(K, c && c.ref, w, h || c, !h) : K == null && c && c.ref != null && nn(c.ref, null, w, c, !0);
  }, B = (c, h, v, C) => {
    if (c == null)
      i(
        h.el = o(h.children),
        v,
        C
      );
    else {
      const _ = h.el = c.el;
      h.children !== c.children && f(_, h.children);
    }
  }, P = (c, h, v, C) => {
    c == null ? i(
      h.el = a(h.children || ""),
      v,
      C
    ) : h.el = c.el;
  }, N = (c, h, v, C) => {
    [c.el, c.anchor] = p(
      c.children,
      h,
      v,
      C,
      c.el,
      c.anchor
    );
  }, T = ({ el: c, anchor: h }, v, C) => {
    let _;
    for (; c && c !== h; )
      _ = b(c), i(c, v, C), c = _;
    i(h, v, C);
  }, S = ({ el: c, anchor: h }) => {
    let v;
    for (; c && c !== h; )
      v = b(c), r(c), c = v;
    r(h);
  }, q = (c, h, v, C, _, w, V, k, $) => {
    h.type === "svg" ? V = "svg" : h.type === "math" && (V = "mathml"), c == null ? F(
      h,
      v,
      C,
      _,
      w,
      V,
      k,
      $
    ) : le(
      c,
      h,
      _,
      w,
      V,
      k,
      $
    );
  }, F = (c, h, v, C, _, w, V, k) => {
    let $, E;
    const { props: K, shapeFlag: R, transition: H, dirs: W } = c;
    if ($ = c.el = s(
      c.type,
      w,
      K && K.is,
      K
    ), R & 8 ? u($, c.children) : R & 16 && U(
      c.children,
      $,
      null,
      C,
      _,
      fi(c, w),
      V,
      k
    ), W && St(c, null, C, "created"), D($, c, c.scopeId, V, C), K) {
      for (const ae in K)
        ae !== "value" && !Qt(ae) && l($, ae, null, K[ae], w, C);
      "value" in K && l($, "value", null, K.value, w), (E = K.onVnodeBeforeMount) && Ye(E, C, c);
    }
    W && St(c, null, C, "beforeMount");
    const Z = zo(_, H);
    Z && H.beforeEnter($), i($, h, v), ((E = K && K.onVnodeMounted) || Z || W) && qe(() => {
      E && Ye(E, C, c), Z && H.enter($), W && St(c, null, C, "mounted");
    }, _);
  }, D = (c, h, v, C, _) => {
    if (v && g(c, v), C)
      for (let w = 0; w < C.length; w++)
        g(c, C[w]);
    if (_) {
      let w = _.subTree;
      if (h === w || Yl(w.type) && (w.ssContent === h || w.ssFallback === h)) {
        const V = _.vnode;
        D(
          c,
          V,
          V.scopeId,
          V.slotScopeIds,
          _.parent
        );
      }
    }
  }, U = (c, h, v, C, _, w, V, k, $ = 0) => {
    for (let E = $; E < c.length; E++) {
      const K = c[E] = k ? mt(c[E]) : Ze(c[E]);
      A(
        null,
        K,
        h,
        v,
        C,
        _,
        w,
        V,
        k
      );
    }
  }, le = (c, h, v, C, _, w, V) => {
    const k = h.el = c.el;
    let { patchFlag: $, dynamicChildren: E, dirs: K } = h;
    $ |= c.patchFlag & 16;
    const R = c.props || ee, H = h.props || ee;
    let W;
    if (v && Ct(v, !1), (W = H.onVnodeBeforeUpdate) && Ye(W, v, h, c), K && St(h, c, v, "beforeUpdate"), v && Ct(v, !0), (R.innerHTML && H.innerHTML == null || R.textContent && H.textContent == null) && u(k, ""), E ? oe(
      c.dynamicChildren,
      E,
      k,
      v,
      C,
      fi(h, _),
      w
    ) : V || x(
      c,
      h,
      k,
      null,
      v,
      C,
      fi(h, _),
      w,
      !1
    ), $ > 0) {
      if ($ & 16)
        be(k, R, H, v, _);
      else if ($ & 2 && R.class !== H.class && l(k, "class", null, H.class, _), $ & 4 && l(k, "style", R.style, H.style, _), $ & 8) {
        const Z = h.dynamicProps;
        for (let ae = 0; ae < Z.length; ae++) {
          const ie = Z[ae], Te = R[ie], Ve = H[ie];
          (Ve !== Te || ie === "value") && l(k, ie, Te, Ve, _, v);
        }
      }
      $ & 1 && c.children !== h.children && u(k, h.children);
    } else !V && E == null && be(k, R, H, v, _);
    ((W = H.onVnodeUpdated) || K) && qe(() => {
      W && Ye(W, v, h, c), K && St(h, c, v, "updated");
    }, C);
  }, oe = (c, h, v, C, _, w, V) => {
    for (let k = 0; k < h.length; k++) {
      const $ = c[k], E = h[k], K = (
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
          v
        )
      );
      A(
        $,
        E,
        K,
        null,
        C,
        _,
        w,
        V,
        !0
      );
    }
  }, be = (c, h, v, C, _) => {
    if (h !== v) {
      if (h !== ee)
        for (const w in h)
          !Qt(w) && !(w in v) && l(
            c,
            w,
            h[w],
            null,
            _,
            C
          );
      for (const w in v) {
        if (Qt(w)) continue;
        const V = v[w], k = h[w];
        V !== k && w !== "value" && l(c, w, k, V, _, C);
      }
      "value" in v && l(c, "value", h.value, v.value, _);
    }
  }, Ee = (c, h, v, C, _, w, V, k, $) => {
    const E = h.el = c ? c.el : o(""), K = h.anchor = c ? c.anchor : o("");
    let { patchFlag: R, dynamicChildren: H, slotScopeIds: W } = h;
    W && (k = k ? k.concat(W) : W), c == null ? (i(E, v, C), i(K, v, C), U(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      v,
      K,
      _,
      w,
      V,
      k,
      $
    )) : R > 0 && R & 64 && H && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (oe(
      c.dynamicChildren,
      H,
      v,
      _,
      w,
      V,
      k
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || _ && h === _.subTree) && Ul(
      c,
      h,
      !0
      /* shallow */
    )) : x(
      c,
      h,
      v,
      K,
      _,
      w,
      V,
      k,
      $
    );
  }, Ae = (c, h, v, C, _, w, V, k, $) => {
    h.slotScopeIds = k, c == null ? h.shapeFlag & 512 ? _.ctx.activate(
      h,
      v,
      C,
      V,
      $
    ) : He(
      h,
      v,
      C,
      _,
      w,
      V,
      $
    ) : I(c, h, $);
  }, He = (c, h, v, C, _, w, V) => {
    const k = c.component = ca(
      c,
      C,
      _
    );
    if (Ml(c) && (k.ctx.renderer = Ht), fa(k, !1, V), k.asyncDep) {
      if (_ && _.registerDep(k, y, V), !c.el) {
        const $ = k.subTree = te(tt);
        P(null, $, h, v), c.placeholder = $.el;
      }
    } else
      y(
        k,
        c,
        h,
        v,
        _,
        w,
        V
      );
  }, I = (c, h, v) => {
    const C = h.component = c.component;
    if (na(c, h, v))
      if (C.asyncDep && !C.asyncResolved) {
        m(C, h, v);
        return;
      } else
        C.next = h, C.update();
    else
      h.el = c.el, C.vnode = h;
  }, y = (c, h, v, C, _, w, V) => {
    const k = () => {
      if (c.isMounted) {
        let { next: R, bu: H, u: W, parent: Z, vnode: ae } = c;
        {
          const Ge = Kl(c);
          if (Ge) {
            R && (R.el = ae.el, m(c, R, V)), Ge.asyncDep.then(() => {
              c.isUnmounted || k();
            });
            return;
          }
        }
        let ie = R, Te;
        Ct(c, !1), R ? (R.el = ae.el, m(c, R, V)) : R = ae, H && $n(H), (Te = R.props && R.props.onVnodeBeforeUpdate) && Ye(Te, Z, R, ae), Ct(c, !0);
        const Ve = Mr(c), We = c.subTree;
        c.subTree = Ve, A(
          We,
          Ve,
          // parent may have changed if it's in a teleport
          d(We.el),
          // anchor may have changed if it's in a fragment
          Sn(We),
          c,
          _,
          w
        ), R.el = Ve.el, ie === null && ia(c, Ve.el), W && qe(W, _), (Te = R.props && R.props.onVnodeUpdated) && qe(
          () => Ye(Te, Z, R, ae),
          _
        );
      } else {
        let R;
        const { el: H, props: W } = h, { bm: Z, m: ae, parent: ie, root: Te, type: Ve } = c, We = Rt(h);
        Ct(c, !1), Z && $n(Z), !We && (R = W && W.onVnodeBeforeMount) && Ye(R, ie, h), Ct(c, !0);
        {
          Te.ce && // @ts-expect-error _def is private
          Te.ce._def.shadowRoot !== !1 && Te.ce._injectChildStyle(Ve);
          const Ge = c.subTree = Mr(c);
          A(
            null,
            Ge,
            v,
            C,
            c,
            _,
            w
          ), h.el = Ge.el;
        }
        if (ae && qe(ae, _), !We && (R = W && W.onVnodeMounted)) {
          const Ge = h;
          qe(
            () => Ye(R, ie, Ge),
            _
          );
        }
        (h.shapeFlag & 256 || ie && Rt(ie.vnode) && ie.vnode.shapeFlag & 256) && c.a && qe(c.a, _), c.isMounted = !0, h = v = C = null;
      }
    };
    c.scope.on();
    const $ = c.effect = new rl(k);
    c.scope.off();
    const E = c.update = $.run.bind($), K = c.job = $.runIfDirty.bind($);
    K.i = c, K.id = c.uid, $.scheduler = () => Gi(K), Ct(c, !0), E();
  }, m = (c, h, v) => {
    h.component = c;
    const C = c.vnode.props;
    c.vnode = h, c.next = null, Do(c, h.props, C, v), Ho(c, h.children, v), ot(), xr(c), at();
  }, x = (c, h, v, C, _, w, V, k, $ = !1) => {
    const E = c && c.children, K = c ? c.shapeFlag : 0, R = h.children, { patchFlag: H, shapeFlag: W } = h;
    if (H > 0) {
      if (H & 128) {
        X(
          E,
          R,
          v,
          C,
          _,
          w,
          V,
          k,
          $
        );
        return;
      } else if (H & 256) {
        L(
          E,
          R,
          v,
          C,
          _,
          w,
          V,
          k,
          $
        );
        return;
      }
    }
    W & 8 ? (K & 16 && wt(E, _, w), R !== E && u(v, R)) : K & 16 ? W & 16 ? X(
      E,
      R,
      v,
      C,
      _,
      w,
      V,
      k,
      $
    ) : wt(E, _, w, !0) : (K & 8 && u(v, ""), W & 16 && U(
      R,
      v,
      C,
      _,
      w,
      V,
      k,
      $
    ));
  }, L = (c, h, v, C, _, w, V, k, $) => {
    c = c || Tt, h = h || Tt;
    const E = c.length, K = h.length, R = Math.min(E, K);
    let H;
    for (H = 0; H < R; H++) {
      const W = h[H] = $ ? mt(h[H]) : Ze(h[H]);
      A(
        c[H],
        W,
        v,
        null,
        _,
        w,
        V,
        k,
        $
      );
    }
    E > K ? wt(
      c,
      _,
      w,
      !0,
      !1,
      R
    ) : U(
      h,
      v,
      C,
      _,
      w,
      V,
      k,
      $,
      R
    );
  }, X = (c, h, v, C, _, w, V, k, $) => {
    let E = 0;
    const K = h.length;
    let R = c.length - 1, H = K - 1;
    for (; E <= R && E <= H; ) {
      const W = c[E], Z = h[E] = $ ? mt(h[E]) : Ze(h[E]);
      if (Wt(W, Z))
        A(
          W,
          Z,
          v,
          null,
          _,
          w,
          V,
          k,
          $
        );
      else
        break;
      E++;
    }
    for (; E <= R && E <= H; ) {
      const W = c[R], Z = h[H] = $ ? mt(h[H]) : Ze(h[H]);
      if (Wt(W, Z))
        A(
          W,
          Z,
          v,
          null,
          _,
          w,
          V,
          k,
          $
        );
      else
        break;
      R--, H--;
    }
    if (E > R) {
      if (E <= H) {
        const W = H + 1, Z = W < K ? h[W].el : C;
        for (; E <= H; )
          A(
            null,
            h[E] = $ ? mt(h[E]) : Ze(h[E]),
            v,
            Z,
            _,
            w,
            V,
            k,
            $
          ), E++;
      }
    } else if (E > H)
      for (; E <= R; )
        ge(c[E], _, w, !0), E++;
    else {
      const W = E, Z = E, ae = /* @__PURE__ */ new Map();
      for (E = Z; E <= H; E++) {
        const Ne = h[E] = $ ? mt(h[E]) : Ze(h[E]);
        Ne.key != null && ae.set(Ne.key, E);
      }
      let ie, Te = 0;
      const Ve = H - Z + 1;
      let We = !1, Ge = 0;
      const Ut = new Array(Ve);
      for (E = 0; E < Ve; E++) Ut[E] = 0;
      for (E = W; E <= R; E++) {
        const Ne = c[E];
        if (Te >= Ve) {
          ge(Ne, _, w, !0);
          continue;
        }
        let Je;
        if (Ne.key != null)
          Je = ae.get(Ne.key);
        else
          for (ie = Z; ie <= H; ie++)
            if (Ut[ie - Z] === 0 && Wt(Ne, h[ie])) {
              Je = ie;
              break;
            }
        Je === void 0 ? ge(Ne, _, w, !0) : (Ut[Je - Z] = E + 1, Je >= Ge ? Ge = Je : We = !0, A(
          Ne,
          h[Je],
          v,
          null,
          _,
          w,
          V,
          k,
          $
        ), Te++);
      }
      const fr = We ? Wo(Ut) : Tt;
      for (ie = fr.length - 1, E = Ve - 1; E >= 0; E--) {
        const Ne = Z + E, Je = h[Ne], dr = h[Ne + 1], hr = Ne + 1 < K ? (
          // #13559, fallback to el placeholder for unresolved async component
          dr.el || dr.placeholder
        ) : C;
        Ut[E] === 0 ? A(
          null,
          Je,
          v,
          hr,
          _,
          w,
          V,
          k,
          $
        ) : We && (ie < 0 || E !== fr[ie] ? me(Je, v, hr, 2) : ie--);
      }
    }
  }, me = (c, h, v, C, _ = null) => {
    const { el: w, type: V, transition: k, children: $, shapeFlag: E } = c;
    if (E & 6) {
      me(c.component.subTree, h, v, C);
      return;
    }
    if (E & 128) {
      c.suspense.move(h, v, C);
      return;
    }
    if (E & 64) {
      V.move(c, h, v, Ht);
      return;
    }
    if (V === de) {
      i(w, h, v);
      for (let R = 0; R < $.length; R++)
        me($[R], h, v, C);
      i(c.anchor, h, v);
      return;
    }
    if (V === di) {
      T(c, h, v);
      return;
    }
    if (C !== 2 && E & 1 && k)
      if (C === 0)
        k.beforeEnter(w), i(w, h, v), qe(() => k.enter(w), _);
      else {
        const { leave: R, delayLeave: H, afterLeave: W } = k, Z = () => {
          c.ctx.isUnmounted ? r(w) : i(w, h, v);
        }, ae = () => {
          w._isLeaving && w[mo](
            !0
            /* cancelled */
          ), R(w, () => {
            Z(), W && W();
          });
        };
        H ? H(w, Z, ae) : ae();
      }
    else
      i(w, h, v);
  }, ge = (c, h, v, C = !1, _ = !1) => {
    const {
      type: w,
      props: V,
      ref: k,
      children: $,
      dynamicChildren: E,
      shapeFlag: K,
      patchFlag: R,
      dirs: H,
      cacheIndex: W
    } = c;
    if (R === -2 && (_ = !1), k != null && (ot(), nn(k, null, v, c, !0), at()), W != null && (h.renderCache[W] = void 0), K & 256) {
      h.ctx.deactivate(c);
      return;
    }
    const Z = K & 1 && H, ae = !Rt(c);
    let ie;
    if (ae && (ie = V && V.onVnodeBeforeUnmount) && Ye(ie, h, c), K & 6)
      Ue(c.component, v, C);
    else {
      if (K & 128) {
        c.suspense.unmount(v, C);
        return;
      }
      Z && St(c, null, h, "beforeUnmount"), K & 64 ? c.type.remove(
        c,
        h,
        v,
        Ht,
        C
      ) : E && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !E.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (w !== de || R > 0 && R & 64) ? wt(
        E,
        h,
        v,
        !1,
        !0
      ) : (w === de && R & 384 || !_ && K & 16) && wt($, h, v), C && ht(c);
    }
    (ae && (ie = V && V.onVnodeUnmounted) || Z) && qe(() => {
      ie && Ye(ie, h, c), Z && St(c, null, h, "unmounted");
    }, v);
  }, ht = (c) => {
    const { type: h, el: v, anchor: C, transition: _ } = c;
    if (h === de) {
      _t(v, C);
      return;
    }
    if (h === di) {
      S(c);
      return;
    }
    const w = () => {
      r(v), _ && !_.persisted && _.afterLeave && _.afterLeave();
    };
    if (c.shapeFlag & 1 && _ && !_.persisted) {
      const { leave: V, delayLeave: k } = _, $ = () => V(v, w);
      k ? k(c.el, w, $) : $();
    } else
      w();
  }, _t = (c, h) => {
    let v;
    for (; c !== h; )
      v = b(c), r(c), c = v;
    r(h);
  }, Ue = (c, h, v) => {
    const { bum: C, scope: _, job: w, subTree: V, um: k, m: $, a: E } = c;
    Ir($), Ir(E), C && $n(C), _.stop(), w && (w.flags |= 8, ge(V, c, h, v)), k && qe(k, h), qe(() => {
      c.isUnmounted = !0;
    }, h);
  }, wt = (c, h, v, C = !1, _ = !1, w = 0) => {
    for (let V = w; V < c.length; V++)
      ge(c[V], h, v, C, _);
  }, Sn = (c) => {
    if (c.shapeFlag & 6)
      return Sn(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const h = b(c.anchor || c.el), v = h && h[ho];
    return v ? b(v) : h;
  };
  let ri = !1;
  const cr = (c, h, v) => {
    c == null ? h._vnode && ge(h._vnode, null, null, !0) : A(
      h._vnode || null,
      c,
      h,
      null,
      null,
      null,
      v
    ), h._vnode = c, ri || (ri = !0, xr(), Cl(), ri = !1);
  }, Ht = {
    p: A,
    um: ge,
    m: me,
    r: ht,
    mt: He,
    mc: U,
    pc: x,
    pbc: oe,
    n: Sn,
    o: e
  };
  return {
    render: cr,
    hydrate: void 0,
    createApp: qo(cr)
  };
}
function fi({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ct({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function zo(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ul(e, t, n = !1) {
  const i = e.children, r = t.children;
  if (j(i) && j(r))
    for (let l = 0; l < i.length; l++) {
      const s = i[l];
      let o = r[l];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = r[l] = mt(r[l]), o.el = s.el), !n && o.patchFlag !== -2 && Ul(s, o)), o.type === ni && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === tt && !o.el && (o.el = s.el);
    }
}
function Wo(e) {
  const t = e.slice(), n = [0];
  let i, r, l, s, o;
  const a = e.length;
  for (i = 0; i < a; i++) {
    const f = e[i];
    if (f !== 0) {
      if (r = n[n.length - 1], e[r] < f) {
        t[i] = r, n.push(i);
        continue;
      }
      for (l = 0, s = n.length - 1; l < s; )
        o = l + s >> 1, e[n[o]] < f ? l = o + 1 : s = o;
      f < e[n[l]] && (l > 0 && (t[i] = n[l - 1]), n[l] = i);
    }
  }
  for (l = n.length, s = n[l - 1]; l-- > 0; )
    n[l] = s, s = t[s];
  return n;
}
function Kl(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Kl(t);
}
function Ir(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Go = Symbol.for("v-scx"), Jo = () => ln(Go);
function zl(e, t) {
  return Qn(e, null, t);
}
function Yo(e, t) {
  return Qn(
    e,
    null,
    { flush: "sync" }
  );
}
function ve(e, t, n) {
  return Qn(e, t, n);
}
function Qn(e, t, n = ee) {
  const { immediate: i, deep: r, flush: l, once: s } = n, o = Ce({}, n), a = t && i || !t && l !== "post";
  let f;
  if (gn) {
    if (l === "sync") {
      const g = Jo();
      f = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!a) {
      const g = () => {
      };
      return g.stop = Qe, g.resume = Qe, g.pause = Qe, g;
    }
  }
  const u = Me;
  o.call = (g, p, A) => et(g, u, p, A);
  let d = !1;
  l === "post" ? o.scheduler = (g) => {
    qe(g, u && u.suspense);
  } : l !== "sync" && (d = !0, o.scheduler = (g, p) => {
    p ? g() : Gi(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), d && (g.flags |= 2, u && (g.id = u.uid, g.i = u));
  };
  const b = ao(e, t, o);
  return gn && (f ? f.push(b) : a && b()), b;
}
function Xo(e, t, n) {
  const i = this.proxy, r = pe(e) ? e.includes(".") ? Wl(i, e) : () => i[e] : e.bind(i, i);
  let l;
  J(t) ? l = t : (l = t.handler, n = t);
  const s = wn(this), o = Qn(r, l.bind(i), n);
  return s(), o;
}
function Wl(e, t) {
  const n = t.split(".");
  return () => {
    let i = e;
    for (let r = 0; r < n.length && i; r++)
      i = i[n[r]];
    return i;
  };
}
function ei(e, t, n = ee) {
  const i = ft(), r = De(t), l = ut(t), s = Gl(e, r), o = no((a, f) => {
    let u, d = ee, b;
    return Yo(() => {
      const g = e[r];
      Pe(u, g) && (u = g, f());
    }), {
      get() {
        return a(), n.get ? n.get(u) : u;
      },
      set(g) {
        const p = n.set ? n.set(g) : g;
        if (!Pe(p, u) && !(d !== ee && Pe(g, d)))
          return;
        const A = i.vnode.props;
        A && // check if parent has passed v-model
        (t in A || r in A || l in A) && (`onUpdate:${t}` in A || `onUpdate:${r}` in A || `onUpdate:${l}` in A) || (u = g, f()), i.emit(`update:${t}`, p), Pe(g, p) && Pe(g, d) && !Pe(p, b) && f(), d = g, b = p;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? s || ee : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Gl = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${De(t)}Modifiers`] || e[`${ut(t)}Modifiers`];
function Zo(e, t, ...n) {
  if (e.isUnmounted) return;
  const i = e.vnode.props || ee;
  let r = n;
  const l = t.startsWith("update:"), s = l && Gl(i, t.slice(7));
  s && (s.trim && (r = n.map((u) => pe(u) ? u.trim() : u)), s.number && (r = n.map(Vn)));
  let o, a = i[o = li(t)] || // also try camelCase event handler (#2249)
  i[o = li(De(t))];
  !a && l && (a = i[o = li(ut(t))]), a && et(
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
const Qo = /* @__PURE__ */ new WeakMap();
function Jl(e, t, n = !1) {
  const i = n ? Qo : t.emitsCache, r = i.get(e);
  if (r !== void 0)
    return r;
  const l = e.emits;
  let s = {}, o = !1;
  if (!J(e)) {
    const a = (f) => {
      const u = Jl(f, t, !0);
      u && (o = !0, Ce(s, u));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !l && !o ? (se(e) && i.set(e, null), null) : (j(l) ? l.forEach((a) => s[a] = null) : Ce(s, l), se(e) && i.set(e, s), s);
}
function ti(e, t) {
  return !e || !Kn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ne(e, t[0].toLowerCase() + t.slice(1)) || ne(e, ut(t)) || ne(e, t));
}
function Mr(e) {
  const {
    type: t,
    vnode: n,
    proxy: i,
    withProxy: r,
    propsOptions: [l],
    slots: s,
    attrs: o,
    emit: a,
    render: f,
    renderCache: u,
    props: d,
    data: b,
    setupState: g,
    ctx: p,
    inheritAttrs: A
  } = e, B = qn(e);
  let P, N;
  try {
    if (n.shapeFlag & 4) {
      const S = r || i, q = S;
      P = Ze(
        f.call(
          q,
          S,
          u,
          d,
          g,
          b,
          p
        )
      ), N = o;
    } else {
      const S = t;
      P = Ze(
        S.length > 1 ? S(
          d,
          { attrs: o, slots: s, emit: a }
        ) : S(
          d,
          null
        )
      ), N = t.props ? o : ea(o);
    }
  } catch (S) {
    sn.length = 0, Xn(S, e, 1), P = te(tt);
  }
  let T = P;
  if (N && A !== !1) {
    const S = Object.keys(N), { shapeFlag: q } = T;
    S.length && q & 7 && (l && S.some(Ri) && (N = ta(
      N,
      l
    )), T = Mt(T, N, !1, !0));
  }
  return n.dirs && (T = Mt(T, null, !1, !0), T.dirs = T.dirs ? T.dirs.concat(n.dirs) : n.dirs), n.transition && Ji(T, n.transition), P = T, qn(B), P;
}
const ea = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Kn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ta = (e, t) => {
  const n = {};
  for (const i in e)
    (!Ri(i) || !(i.slice(9) in t)) && (n[i] = e[i]);
  return n;
};
function na(e, t, n) {
  const { props: i, children: r, component: l } = e, { props: s, children: o, patchFlag: a } = t, f = l.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return i ? $r(i, s, f) : !!s;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const b = u[d];
        if (s[b] !== i[b] && !ti(f, b))
          return !0;
      }
    }
  } else
    return (r || o) && (!o || !o.$stable) ? !0 : i === s ? !1 : i ? s ? $r(i, s, f) : !0 : !!s;
  return !1;
}
function $r(e, t, n) {
  const i = Object.keys(t);
  if (i.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < i.length; r++) {
    const l = i[r];
    if (t[l] !== e[l] && !ti(n, l))
      return !0;
  }
  return !1;
}
function ia({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.el = e.el), i === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Yl = (e) => e.__isSuspense;
function ra(e, t) {
  t && t.pendingBranch ? j(e) ? t.effects.push(...e) : t.effects.push(e) : fo(e);
}
const de = Symbol.for("v-fgt"), ni = Symbol.for("v-txt"), tt = Symbol.for("v-cmt"), di = Symbol.for("v-stc"), sn = [];
let Fe = null;
function O(e = !1) {
  sn.push(Fe = e ? null : []);
}
function la() {
  sn.pop(), Fe = sn[sn.length - 1] || null;
}
let mn = 1;
function Ln(e, t = !1) {
  mn += e, e < 0 && Fe && t && (Fe.hasOnce = !0);
}
function Xl(e) {
  return e.dynamicChildren = mn > 0 ? Fe || Tt : null, la(), mn > 0 && Fe && Fe.push(e), e;
}
function z(e, t, n, i, r, l) {
  return Xl(
    fe(
      e,
      t,
      n,
      i,
      r,
      l,
      !0
    )
  );
}
function ce(e, t, n, i, r) {
  return Xl(
    te(
      e,
      t,
      n,
      i,
      r,
      !0
    )
  );
}
function vn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Wt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Zl = ({ key: e }) => e ?? null, kn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? pe(e) || Se(e) || J(e) ? { i: we, r: e, k: t, f: !!n } : e : null);
function fe(e, t = null, n = null, i = 0, r = null, l = e === de ? 0 : 1, s = !1, o = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Zl(t),
    ref: t && kn(t),
    scopeId: Al,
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
    shapeFlag: l,
    patchFlag: i,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: we
  };
  return o ? (Qi(a, n), l & 128 && e.normalize(a)) : n && (a.shapeFlag |= pe(n) ? 8 : 16), mn > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  Fe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || l & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Fe.push(a), a;
}
const te = sa;
function sa(e, t = null, n = null, i = 0, r = null, l = !1) {
  if ((!e || e === kl) && (e = tt), vn(e)) {
    const o = Mt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Qi(o, n), mn > 0 && !l && Fe && (o.shapeFlag & 6 ? Fe[Fe.indexOf(e)] = o : Fe.push(o)), o.patchFlag = -2, o;
  }
  if (ma(e) && (e = e.__vccOpts), t) {
    t = oa(t);
    let { class: o, style: a } = t;
    o && !pe(o) && (t.class = yn(o)), se(a) && (zi(a) && !j(a) && (a = Ce({}, a)), t.style = Fi(a));
  }
  const s = pe(e) ? 1 : Yl(e) ? 128 : po(e) ? 64 : se(e) ? 4 : J(e) ? 2 : 0;
  return fe(
    e,
    t,
    n,
    i,
    r,
    s,
    l,
    !0
  );
}
function oa(e) {
  return e ? zi(e) || Fl(e) ? Ce({}, e) : e : null;
}
function Mt(e, t, n = !1, i = !1) {
  const { props: r, ref: l, patchFlag: s, children: o, transition: a } = e, f = t ? xe(r || {}, t) : r, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && Zl(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && l ? j(l) ? l.concat(kn(t)) : [l, kn(t)] : kn(t)
    ) : l,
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
    patchFlag: t && e.type !== de ? s === -1 ? 16 : s | 16 : s,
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
  return te(ni, null, e, t);
}
function ye(e = "", t = !1) {
  return t ? (O(), ce(tt, null, e)) : te(tt, null, e);
}
function Ze(e) {
  return e == null || typeof e == "boolean" ? te(tt) : j(e) ? te(
    de,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : vn(e) ? mt(e) : te(ni, null, String(e));
}
function mt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Mt(e);
}
function Qi(e, t) {
  let n = 0;
  const { shapeFlag: i } = e;
  if (t == null)
    t = null;
  else if (j(t))
    n = 16;
  else if (typeof t == "object")
    if (i & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), Qi(e, r()), r._c && (r._d = !0));
      return;
    } else {
      n = 32;
      const r = t._;
      !r && !Fl(t) ? t._ctx = we : r === 3 && we && (we.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else J(t) ? (t = { default: t, _ctx: we }, n = 32) : (t = String(t), i & 64 ? (n = 16, t = [gt(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function xe(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    for (const r in i)
      if (r === "class")
        t.class !== i.class && (t.class = yn([t.class, i.class]));
      else if (r === "style")
        t.style = Fi([t.style, i.style]);
      else if (Kn(r)) {
        const l = t[r], s = i[r];
        s && l !== s && !(j(l) && l.includes(s)) && (t[r] = l ? [].concat(l, s) : s);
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
const aa = Pl();
let ua = 0;
function ca(e, t, n) {
  const i = e.type, r = (t ? t.appContext : e.appContext) || aa, l = {
    uid: ua++,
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
    scope: new $s(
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
    propsOptions: Bl(i, r),
    emitsOptions: Jl(i, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ee,
    // inheritAttrs
    inheritAttrs: i.inheritAttrs,
    // state
    ctx: ee,
    data: ee,
    props: ee,
    attrs: ee,
    slots: ee,
    refs: ee,
    setupState: ee,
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
  return l.ctx = { _: l }, l.root = t ? t.root : l, l.emit = Zo.bind(null, l), e.ce && e.ce(l), l;
}
let Me = null;
const ft = () => Me || we;
let Hn, Ii;
{
  const e = Gn(), t = (n, i) => {
    let r;
    return (r = e[n]) || (r = e[n] = []), r.push(i), (l) => {
      r.length > 1 ? r.forEach((s) => s(l)) : r[0](l);
    };
  };
  Hn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Me = n
  ), Ii = t(
    "__VUE_SSR_SETTERS__",
    (n) => gn = n
  );
}
const wn = (e) => {
  const t = Me;
  return Hn(e), e.scope.on(), () => {
    e.scope.off(), Hn(t);
  };
}, kr = () => {
  Me && Me.scope.off(), Hn(null);
};
function Ql(e) {
  return e.vnode.shapeFlag & 4;
}
let gn = !1;
function fa(e, t = !1, n = !1) {
  t && Ii(t);
  const { props: i, children: r } = e.vnode, l = Ql(e);
  Fo(e, i, l, t), Lo(e, r, n || t);
  const s = l ? da(e, t) : void 0;
  return t && Ii(!1), s;
}
function da(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Mo);
  const { setup: i } = n;
  if (i) {
    ot();
    const r = e.setupContext = i.length > 1 ? ts(e) : null, l = wn(e), s = xn(
      i,
      e,
      0,
      [
        e.props,
        r
      ]
    ), o = Xr(s);
    if (at(), l(), (o || e.sp) && !Rt(e) && Il(e), o) {
      if (s.then(kr, kr), t)
        return s.then((a) => {
          Tr(e, a);
        }).catch((a) => {
          Xn(a, e, 0);
        });
      e.asyncDep = s;
    } else
      Tr(e, s);
  } else
    es(e);
}
function Tr(e, t, n) {
  J(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : se(t) && (e.setupState = _l(t)), es(e);
}
function es(e, t, n) {
  const i = e.type;
  e.render || (e.render = i.render || Qe);
  {
    const r = wn(e);
    ot();
    try {
      To(e);
    } finally {
      at(), r();
    }
  }
}
const ha = {
  get(e, t) {
    return Ie(e, "get", ""), e[t];
  }
};
function ts(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, ha),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ii(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(_l(Xs(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in rn)
        return rn[n](e);
    },
    has(t, n) {
      return n in t || n in rn;
    }
  })) : e.proxy;
}
function pa(e, t = !0) {
  return J(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ma(e) {
  return J(e) && "__vccOpts" in e;
}
const G = (e, t) => so(e, t, gn);
function Mi(e, t, n) {
  try {
    Ln(-1);
    const i = arguments.length;
    return i === 2 ? se(t) && !j(t) ? vn(t) ? te(e, null, [t]) : te(e, t) : te(e, null, t) : (i > 3 ? n = Array.prototype.slice.call(arguments, 2) : i === 3 && vn(n) && (n = [n]), te(e, t, n));
  } finally {
    Ln(1);
  }
}
const va = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let $i;
const Vr = typeof window < "u" && window.trustedTypes;
if (Vr)
  try {
    $i = /* @__PURE__ */ Vr.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const ns = $i ? (e) => $i.createHTML(e) : (e) => e, ga = "http://www.w3.org/2000/svg", ba = "http://www.w3.org/1998/Math/MathML", it = typeof document < "u" ? document : null, Or = it && /* @__PURE__ */ it.createElement("template"), ya = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, i) => {
    const r = t === "svg" ? it.createElementNS(ga, e) : t === "mathml" ? it.createElementNS(ba, e) : n ? it.createElement(e, { is: n }) : it.createElement(e);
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
  insertStaticContent(e, t, n, i, r, l) {
    const s = n ? n.previousSibling : t.lastChild;
    if (r && (r === l || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), n), !(r === l || !(r = r.nextSibling)); )
        ;
    else {
      Or.innerHTML = ns(
        i === "svg" ? `<svg>${e}</svg>` : i === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Or.content;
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
      s ? s.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, xa = Symbol("_vtc");
function _a(e, t, n) {
  const i = e[xa];
  i && (t = (t ? [t, ...i] : [...i]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Un = Symbol("_vod"), is = Symbol("_vsh"), rs = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Un] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Gt(e, t);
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
  e.style.display = t ? e[Un] : "none", e[is] = !t;
}
const wa = Symbol(""), Sa = /(?:^|;)\s*display\s*:/;
function Ca(e, t, n) {
  const i = e.style, r = pe(n);
  let l = !1;
  if (n && !r) {
    if (t)
      if (pe(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          n[o] == null && Tn(i, o, "");
        }
      else
        for (const s in t)
          n[s] == null && Tn(i, s, "");
    for (const s in n)
      s === "display" && (l = !0), Tn(i, s, n[s]);
  } else if (r) {
    if (t !== n) {
      const s = i[wa];
      s && (n += ";" + s), i.cssText = n, l = Sa.test(n);
    }
  } else t && e.removeAttribute("style");
  Un in e && (e[Un] = l ? i.display : "", e[is] && (i.display = "none"));
}
const Pr = /\s*!important$/;
function Tn(e, t, n) {
  if (j(n))
    n.forEach((i) => Tn(e, t, i));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const i = Ea(e, t);
    Pr.test(n) ? e.setProperty(
      ut(i),
      n.replace(Pr, ""),
      "important"
    ) : e[i] = n;
  }
}
const Rr = ["Webkit", "Moz", "ms"], hi = {};
function Ea(e, t) {
  const n = hi[t];
  if (n)
    return n;
  let i = De(t);
  if (i !== "filter" && i in e)
    return hi[t] = i;
  i = Wn(i);
  for (let r = 0; r < Rr.length; r++) {
    const l = Rr[r] + i;
    if (l in e)
      return hi[t] = l;
  }
  return t;
}
const Nr = "http://www.w3.org/1999/xlink";
function qr(e, t, n, i, r, l = Is(t)) {
  i && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Nr, t.slice(6, t.length)) : e.setAttributeNS(Nr, t, n) : n == null || l && !tl(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    l ? "" : ze(n) ? String(n) : n
  );
}
function Fr(e, t, n, i, r) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? ns(n) : n);
    return;
  }
  const l = e.tagName;
  if (t === "value" && l !== "PROGRESS" && // custom elements may use _value internally
  !l.includes("-")) {
    const o = l === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (o !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let s = !1;
  if (n === "" || n == null) {
    const o = typeof e[t];
    o === "boolean" ? n = tl(n) : n == null && o === "string" ? (n = "", s = !0) : o === "number" && (n = 0, s = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  s && e.removeAttribute(r || t);
}
function st(e, t, n, i) {
  e.addEventListener(t, n, i);
}
function Aa(e, t, n, i) {
  e.removeEventListener(t, n, i);
}
const Dr = Symbol("_vei");
function Ia(e, t, n, i, r = null) {
  const l = e[Dr] || (e[Dr] = {}), s = l[t];
  if (i && s)
    s.value = i;
  else {
    const [o, a] = Ma(t);
    if (i) {
      const f = l[t] = Ta(
        i,
        r
      );
      st(e, o, f, a);
    } else s && (Aa(e, o, s, a), l[t] = void 0);
  }
}
const Br = /(?:Once|Passive|Capture)$/;
function Ma(e) {
  let t;
  if (Br.test(e)) {
    t = {};
    let i;
    for (; i = e.match(Br); )
      e = e.slice(0, e.length - i[0].length), t[i[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : ut(e.slice(2)), t];
}
let pi = 0;
const $a = /* @__PURE__ */ Promise.resolve(), ka = () => pi || ($a.then(() => pi = 0), pi = Date.now());
function Ta(e, t) {
  const n = (i) => {
    if (!i._vts)
      i._vts = Date.now();
    else if (i._vts <= n.attached)
      return;
    et(
      Va(i, n.value),
      t,
      5,
      [i]
    );
  };
  return n.value = e, n.attached = ka(), n;
}
function Va(e, t) {
  if (j(t)) {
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
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Oa = (e, t, n, i, r, l) => {
  const s = r === "svg";
  t === "class" ? _a(e, i, s) : t === "style" ? Ca(e, n, i) : Kn(t) ? Ri(t) || Ia(e, t, n, i, l) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Pa(e, t, i, s)) ? (Fr(e, t, i), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && qr(e, t, i, s, l, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !pe(i)) ? Fr(e, De(t), i, l, t) : (t === "true-value" ? e._trueValue = i : t === "false-value" && (e._falseValue = i), qr(e, t, i, s));
};
function Pa(e, t, n, i) {
  if (i)
    return !!(t === "innerHTML" || t === "textContent" || t in e && jr(t) && J(n));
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
  return j(t) ? (n) => $n(t, n) : t;
};
function Ra(e) {
  e.target.composing = !0;
}
function Lr(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const je = Symbol("_assign"), ki = {
  created(e, { modifiers: { lazy: t, trim: n, number: i } }, r) {
    e[je] = yt(r);
    const l = i || r.props && r.props.type === "number";
    st(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      n && (o = o.trim()), l && (o = Vn(o)), e[je](o);
    }), n && st(e, "change", () => {
      e.value = e.value.trim();
    }), t || (st(e, "compositionstart", Ra), st(e, "compositionend", Lr), st(e, "change", Lr));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: i, trim: r, number: l } }, s) {
    if (e[je] = yt(s), e.composing) return;
    const o = (l || e.type === "number") && !/^0\d/.test(e.value) ? Vn(e.value) : e.value, a = t ?? "";
    o !== a && (document.activeElement === e && e.type !== "range" && (i && t === n || r && e.value.trim() === a) || (e.value = a));
  }
}, Na = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[je] = yt(n), st(e, "change", () => {
      const i = e._modelValue, r = Ft(e), l = e.checked, s = e[je];
      if (j(i)) {
        const o = Di(i, r), a = o !== -1;
        if (l && !a)
          s(i.concat(r));
        else if (!l && a) {
          const f = [...i];
          f.splice(o, 1), s(f);
        }
      } else if (Bt(i)) {
        const o = new Set(i);
        l ? o.add(r) : o.delete(r), s(o);
      } else
        s(ss(e, l));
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
  if (j(t))
    r = Di(t, i.props.value) > -1;
  else if (Bt(t))
    r = t.has(i.props.value);
  else {
    if (t === n) return;
    r = It(t, ss(e, !0));
  }
  e.checked !== r && (e.checked = r);
}
const qa = {
  created(e, { value: t }, n) {
    e.checked = It(t, n.props.value), e[je] = yt(n), st(e, "change", () => {
      e[je](Ft(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, i) {
    e[je] = yt(i), t !== n && (e.checked = It(t, i.props.value));
  }
}, ls = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, i) {
    const r = Bt(t);
    st(e, "change", () => {
      const l = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => n ? Vn(Ft(s)) : Ft(s)
      );
      e[je](
        e.multiple ? r ? new Set(l) : l : l[0]
      ), e._assigning = !0, xt(() => {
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
  const n = e.multiple, i = j(t);
  if (!(n && !i && !Bt(t))) {
    for (let r = 0, l = e.options.length; r < l; r++) {
      const s = e.options[r], o = Ft(s);
      if (n)
        if (i) {
          const a = typeof o;
          a === "string" || a === "number" ? s.selected = t.some((f) => String(f) === String(o)) : s.selected = Di(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (It(Ft(s), t)) {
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
function ss(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Fa = {
  created(e, t, n) {
    In(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    In(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, i) {
    In(e, t, n, i, "beforeUpdate");
  },
  updated(e, t, n, i) {
    In(e, t, n, i, "updated");
  }
};
function Da(e, t) {
  switch (e) {
    case "SELECT":
      return ls;
    case "TEXTAREA":
      return ki;
    default:
      switch (t) {
        case "checkbox":
          return Na;
        case "radio":
          return qa;
        default:
          return ki;
      }
  }
}
function In(e, t, n, i, r) {
  const s = Da(
    e.tagName,
    n.props && n.props.type
  )[r];
  s && s(e, t, n, i);
}
const Ba = ["ctrl", "shift", "alt", "meta"], ja = {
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
  exact: (e, t) => Ba.some((n) => e[`${n}Key`] && !t.includes(n))
}, Dt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), i = t.join(".");
  return n[i] || (n[i] = ((r, ...l) => {
    for (let s = 0; s < t.length; s++) {
      const o = ja[t[s]];
      if (o && o(r, t)) return;
    }
    return e(r, ...l);
  }));
}, La = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, on = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), i = t.join(".");
  return n[i] || (n[i] = ((r) => {
    if (!("key" in r))
      return;
    const l = ut(r.key);
    if (t.some(
      (s) => s === l || La[s] === l
    ))
      return e(r);
  }));
}, Ha = /* @__PURE__ */ Ce({ patchProp: Oa }, ya);
let Kr;
function Ua() {
  return Kr || (Kr = Uo(Ha));
}
const Ka = ((...e) => {
  const t = Ua().createApp(...e), { mount: n } = t;
  return t.mount = (i) => {
    const r = Wa(i);
    if (!r) return;
    const l = t._component;
    !J(l) && !l.render && !l.template && (l.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const s = n(r, !1, za(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), s;
  }, t;
});
function za(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Wa(e) {
  return pe(e) ? document.querySelector(e) : e;
}
function zr(e) {
  return typeof e == "string" ? `'${e}'` : new Ja().serialize(e);
}
const Ga = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", Mn = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[Ga.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function mi(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let i = 0;
  for (let r = 0; r < n; r++) {
    const l = e.charCodeAt(r), s = t.charCodeAt(r);
    if (l === s) continue;
    const o = l < 128 && Mn[l] ? Mn[l] : l + 128, a = s < 128 && Mn[s] ? Mn[s] : s + 128;
    if (o !== a) return o < a ? -1 : 1;
    i === 0 && (i = l > s ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : i;
}
const Ja = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      mr(this, t, /* @__PURE__ */ new Map());
    }
    compare(i, r) {
      const l = typeof i, s = typeof r;
      return l === "string" && s === "string" ? mi(i, r) : l === "number" && s === "number" ? i - r : mi(this.serialize(i, !0), this.serialize(r, !0));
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
      const l = i.constructor, s = l === Object || l === void 0 ? "" : l.name;
      if (s !== "" && globalThis[s] === l) return this.serializeBuiltInType(s, i);
      if ("toJSON" in i && typeof i.toJSON == "function") {
        const f = i.toJSON();
        return s + (f !== null && typeof f == "object" ? this.$object(f) : `(${this.serialize(f)})`);
      }
      const o = Object.keys(i).sort(mi);
      let a = `${s}{`;
      for (let f = 0; f < o.length; f++) {
        const u = o[f];
        a += `${u}:${this.serialize(i[u])}`, f < o.length - 1 && (a += ",");
      }
      return a + "}";
    }
    serializeBuiltInType(i, r) {
      const l = this["$" + i];
      if (l) return l.call(this, r);
      if (typeof r.entries == "function") return this.serializeObjectEntries(i, r.entries());
      throw new Error(`Cannot serialize ${i}`);
    }
    serializeObjectEntries(i, r) {
      const l = Array.from(r).sort((o, a) => this.compare(o[0], a[0]));
      let s = `${i}{`;
      for (let o = 0; o < l.length; o++) {
        const [a, f] = l[o];
        s += `${this.serialize(a, !0)}:${this.serialize(f)}`, o < l.length - 1 && (s += ",");
      }
      return s + "}";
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
      for (let l = 0; l < i.length; l++)
        r += this.serialize(i[l]), l < i.length - 1 && (r += ",");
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
      return `Set${this.$Array(Array.from(i).sort((r, l) => this.compare(r, l)))}`;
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
function an(e, t) {
  return e === t || zr(e) === zr(t);
}
const Ya = "2.13.1";
function Xa(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function Za(e, t) {
  return [(r) => {
    const l = ln(t, r);
    if (l || l === null) return l;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (r) => (Rl(t, r), r)];
}
function Qa(e, t, n) {
  const i = Symbol.for(`reka-ui@${e}:${Xa(t, n)}`);
  return Za(t, i);
}
function jt(e, t) {
  return Qa(Ya, e, t);
}
function er(e) {
  return typeof e == "string" && !e.includes("-");
}
function tr(e, t, n) {
  return !n && t !== "template" && er(t) ? e || void 0 : e;
}
const eu = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function os(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && er(e) && e !== "template" && !eu.includes(e) ? "true" : void 0;
}
function Wr() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function un(e) {
  return e == null;
}
function vt(e, t) {
  return un(e) ? !1 : Array.isArray(e) ? e.some((n) => an(n, t)) : an(e, t);
}
const nr = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const tu = (e) => typeof e < "u", nu = nr ? window : void 0;
function ir(e) {
  var t;
  const n = xl(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function iu(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function as(e, t, n, i = {}) {
  var r, l;
  const { clone: s = !1, passive: o = !1, eventName: a, deep: f = !1, defaultValue: u, shouldEmit: d } = i, b = ft(), g = n || (b == null ? void 0 : b.emit) || (b == null || (r = b.$emit) === null || r === void 0 ? void 0 : r.bind(b)) || (b == null || (l = b.proxy) === null || l === void 0 || (l = l.$emit) === null || l === void 0 ? void 0 : l.bind(b == null ? void 0 : b.proxy));
  let p = a;
  p = p || `update:${t.toString()}`;
  const A = (N) => s ? typeof s == "function" ? s(N) : iu(N) : N, B = () => tu(e[t]) ? A(e[t]) : u, P = (N) => {
    d ? d(N) && g(p, N) : g(p, N);
  };
  if (o) {
    const N = Y(B());
    let T = !1;
    return ve(() => e[t], (S) => {
      T || (T = !0, N.value = A(S), xt(() => T = !1));
    }), ve(N, (S) => {
      !T && (S !== e[t] || f) && P(S);
    }, { deep: f }), N;
  } else return G({
    get() {
      return B();
    },
    set(N) {
      P(N);
    }
  });
}
function rr(e) {
  return e ? e.flatMap((t) => t.type === de ? rr(t.children) : [t]) : [];
}
const ru = /* @__PURE__ */ Object.freeze({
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
}), lu = /\{(\w+)\}/g;
function su(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(lu, (i, r) => r in n ? String(n[r]) : i);
}
const ou = (e, ...t) => su(e, ru[e], t[0]), au = ["INPUT", "TEXTAREA"];
function uu(e, t, n, i = {}) {
  if (!t || i.enableIgnoredElement && au.includes(t.nodeName)) return null;
  const { arrowKeyOptions: r = "both", attributeName: l = "[data-reka-collection-item]", itemsArray: s = [], loop: o = !0, dir: a = "ltr", preventScroll: f = !0, focus: u = !1 } = i, [d, b, g, p, A, B] = [
    e.key === "ArrowRight",
    e.key === "ArrowLeft",
    e.key === "ArrowUp",
    e.key === "ArrowDown",
    e.key === "Home",
    e.key === "End"
  ], P = g || p, N = d || b;
  if (!A && !B && (!P && !N || r === "vertical" && N || r === "horizontal" && P)) return null;
  const T = s;
  if (!T.length) return null;
  f && e.preventDefault();
  let S = null;
  return N || P ? S = us(T, t, {
    goForward: P ? p : a === "ltr" ? d : b,
    loop: o
  }) : A ? S = T.at(0) || null : B && (S = T.at(-1) || null), u && (S == null || S.focus()), S;
}
function us(e, t, n, i = e.includes(t) ? e.length : e.length + 1) {
  if (--i === 0) return null;
  const r = e.indexOf(t);
  let l;
  if (r === -1 ? l = n.goForward ? 0 : e.length - 1 : l = n.goForward ? r + 1 : r - 1, !n.loop && (l < 0 || l >= e.length)) return null;
  const s = (l + e.length) % e.length, o = e[s];
  return o ? o.hasAttribute("disabled") && o.getAttribute("disabled") !== "false" ? us(e, o, n, i) : o : null;
}
const [lr] = /* @__PURE__ */ jt("ConfigProvider"), cu = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, fu = /android/i;
function du() {
  return typeof navigator < "u" && fu.test(navigator.userAgent);
}
function hu(e) {
  const t = Y(!1), n = Y(!0), i = Y(!1), r = G(() => t.value && n.value);
  function l() {
    t.value = !0, n.value = !0, i.value = !1;
  }
  function s(a) {
    a.data && (cu.test(a.data) ? (n.value = !0, i.value = !0) : du() && !i.value && (n.value = !1));
  }
  function o(a) {
    xt(() => {
      t.value = !1, e == null || e(a);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: r,
    handleCompositionStart: l,
    handleCompositionUpdate: s,
    handleCompositionEnd: o
  };
}
function pu(e) {
  const t = lr({ dir: Y("ltr") });
  return G(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function cs(e) {
  return G(() => {
    var t;
    return xl(e) ? !!((t = ir(e)) != null && t.closest("form")) : !0;
  });
}
function mu(e, t) {
  if (!t.default) return null;
  const n = rr(t.default()), i = n.findIndex((a) => a.type !== tt);
  if (i === -1) return n;
  const r = n[i], l = r.props ? xe(e, r.props) : e;
  l !== e && delete l.ref;
  const s = Mt({
    ...r,
    props: {}
  }, l);
  s.props.disabled === !1 && er(s.type) && (s.props.disabled = void 0);
  const o = os(s.type, s.props);
  return o && (s.props["aria-disabled"] = o), n.length === 1 ? s : (n[i] = s, n);
}
const vu = [
  "area",
  "img",
  "input"
];
function Ti(e) {
  return !!e && typeof e == "object" && (!!e.template || Ti(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Ti));
}
function gu(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Ti(t);
}
const bu = /^[a-z][\w.-]*$/i, yu = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, xu = /[_.]/;
function _u(e) {
  return !bu.test(e) || yu.test(e) ? !1 : e.includes("-") || !xu.test(e);
}
function wu(e) {
  return typeof e == "string" ? !_u(e) : gu(e);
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
    const { attrs: t, slots: n } = ft(), i = Q(e);
    return () => {
      const r = i.as;
      if (i.asChild || r === "template") return mu(t, n);
      if (typeof r == "string" && vu.includes(r)) return Mi(r, t);
      const s = wu(r) ? "div" : r, o = os(s, t);
      return Mi(s, o ? {
        ...t,
        "aria-disabled": o
      } : t, { default: n.default });
    };
  }
});
function fs(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const i = e.$el.nextElementSibling;
    return n.anchor && i && i.compareDocumentPosition(n.anchor) & 4 ? i : void 0;
  }
  return ir(e);
}
function sr() {
  const e = Y(), t = G(() => fs(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Lt() {
  const e = ft(), t = Y(), n = G(() => s());
  function i() {
    var p;
    l((p = t.value) == null ? void 0 : p.$), n.value !== s() && Qs(t);
  }
  Dn(i);
  let r;
  function l(p) {
    var A;
    for (; p; p = (A = p.subTree) == null ? void 0 : A.component)
      p.type === dt && !p.props.asChild && p.props.as !== "template" || (r ?? (r = /* @__PURE__ */ new WeakSet()), r.has(p) || (r.add(p), Dn(i, p)));
  }
  function s() {
    return fs(t.value);
  }
  if (!nr) return {
    forwardRef: (p) => {
      t.value = p;
    },
    currentRef: t,
    currentElement: n
  };
  const o = Object.assign({}, e.exposed), a = {};
  for (const p in e.props) Object.defineProperty(a, p, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[p]
  });
  if (Object.keys(o).length > 0) for (const p in o) Object.defineProperty(a, p, {
    enumerable: !0,
    configurable: !0,
    get: () => o[p]
  });
  Object.defineProperty(a, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const p = t.value;
      return p ? p instanceof Element ? p : p.$el : e.vnode.el;
    }
  }), e.exposed = a;
  let f, u, d = [];
  function b(p) {
    let A = 0;
    for (const B in p) if (d[A++] !== B) return !1;
    return A === d.length;
  }
  function g(p) {
    if (p && p === f && p.$.exposed === u && p.$.vnode.el && b(u)) {
      t.value = p;
      return;
    }
    const A = !p || "$el" in p && !(p.$ ? p.$.vnode.el : p.$el);
    if (t.value = A ? null : p, f = void 0, u = void 0, d = [], A) {
      e.exposed = a, n.value;
      return;
    }
    if (l(p.$), !(p instanceof Element) && !Object.hasOwn(p, "$el")) {
      const B = p.$.exposed;
      let P = a;
      for (const N in B) {
        d.push(N), P === a && (P = Object.defineProperties({}, Object.getOwnPropertyDescriptors(a)));
        const T = Object.getOwnPropertyDescriptor(a, N);
        Object.defineProperty(P, N, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var F, D;
            const S = t.value, q = S instanceof Element || (F = S == null ? void 0 : S.$) == null ? void 0 : F.exposed;
            return q && N in q ? q[N] : (D = T == null ? void 0 : T.get) == null ? void 0 : D.call(T);
          }
        });
      }
      e.exposed = P, f = p, u = B;
    }
  }
  return {
    forwardRef: g,
    currentRef: t,
    currentElement: n
  };
}
function ds() {
  var t, n;
  const e = (n = (t = ft()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const vi = Symbol.for("reka-ui:agent"), gi = globalThis[vi] || (globalThis[vi] = {});
function or(e, t, n, i, r) {
  var l;
  (l = gi.root) == null || l.call(gi, e, t, n, i, r);
}
function Su(e, t = "reka") {
  const n = lr({ useId: void 0 }), i = n.useId ? n.useId() : Yi();
  return t ? `${t}-${i}` : i;
}
function Cu(e, t) {
  const n = Y(e);
  function i(l) {
    return t[n.value][l] ?? n.value;
  }
  return {
    state: n,
    dispatch: (l) => {
      n.value = i(l);
    }
  };
}
function Eu() {
  var e;
  return ((e = lr(null)) == null ? void 0 : e.translate) ?? ou;
}
function Au(e, t) {
  var N;
  const n = Y(), i = Y("none"), r = Y(e), l = e.value ? "mounted" : "unmounted";
  let s;
  const o = ((N = t.value) == null ? void 0 : N.ownerDocument.defaultView) ?? nu, { state: a, dispatch: f } = Cu(l, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), u = (T) => {
    var S;
    if (nr) {
      const q = new CustomEvent(T, {
        bubbles: !1,
        cancelable: !1
      });
      (S = t.value) == null || S.dispatchEvent(q);
    }
  };
  let d = !1;
  const b = () => {
    u("enter"), Jt(t.value) === "none" && u("after-enter");
  };
  ve(e, async (T, S) => {
    var F;
    const q = S !== T;
    if (await xt(), q) {
      d = !1;
      const D = i.value, U = Jt(t.value);
      T ? (f("MOUNT"), t.value ? b() : d = !0) : U === "none" || U === "undefined" || ((F = n.value) == null ? void 0 : F.display) === "none" ? (f("UNMOUNT"), u("leave"), u("after-leave")) : S && D !== U ? (f("ANIMATION_OUT"), u("leave")) : (f("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const g = (T) => {
    if (T.target !== t.value) return;
    const S = Jt(t.value), q = S.includes(CSS.escape(T.animationName)), F = a.value === "mounted" ? "enter" : "leave";
    if (q && (u(`after-${F}`), f("ANIMATION_END"), !r.value)) {
      const D = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", s = o == null ? void 0 : o.setTimeout(() => {
        var U;
        ((U = t.value) == null ? void 0 : U.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = D);
      });
    }
    S === "none" && f("ANIMATION_END");
  }, p = (T) => {
    T.target === t.value && (i.value = Jt(t.value));
  }, A = ve(t, (T, S, q) => {
    T ? (n.value = getComputedStyle(T), T.addEventListener("animationstart", p), T.addEventListener("animationcancel", g), T.addEventListener("animationend", g), q(() => {
      n.value = void 0, s !== void 0 && (o == null || o.clearTimeout(s)), T.removeEventListener("animationstart", p), T.removeEventListener("animationcancel", g), T.removeEventListener("animationend", g);
    }), d && (d = !1, b())) : f("ANIMATION_END");
  }, { immediate: !0 }), B = ve(a, (T) => {
    i.value = T === "mounted" ? Jt(t.value) : "none";
  });
  return _n(() => {
    A(), B(), s !== void 0 && (o == null || o.clearTimeout(s));
  }), { isPresent: G(() => ["mounted", "unmountSuspended"].includes(a.value)) };
}
function Jt(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var Iu = /* @__PURE__ */ Le({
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
    const { present: i, forceMount: r } = Wi(e), l = Y(), { isPresent: s } = Au(i, l);
    n({ present: s });
    let o = t.default({ present: s.value });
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
    return () => r.value || i.value || s.value ? Mi(t.default({ present: s.value })[0], { ref: (u) => {
      const d = ir(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? l.value = d.firstElementChild : l.value = d), d) : (l.value = void 0, d);
    } }) : null;
  }
}), Mu = /* @__PURE__ */ Le({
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
    return (i, r) => (O(), ce(M(dt), {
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
}), $u = Mu, ku = /* @__PURE__ */ Le({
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
    const t = e, { primitiveElement: n, currentElement: i } = sr(), r = G(() => t.checked ?? t.value);
    return ve(r, (l, s) => {
      if (!i.value) return;
      const o = i.value, a = window.HTMLInputElement.prototype, f = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(a, f).set;
      if (d && l !== s) {
        const b = new Event("input", { bubbles: !0 }), g = new Event("change", { bubbles: !0 });
        d.call(o, l ?? ""), o.dispatchEvent(b), o.dispatchEvent(g);
      }
    }, { flush: "post" }), (l, s) => (O(), ce($u, xe({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...l.$attrs
    }, { as: "input" }), null, 16));
  }
}), Vi = ku, Tu = /* @__PURE__ */ Le({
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
    const t = e, n = G(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), i = G(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((r, l) => r !== null && typeof r == "object" ? Object.entries(r).map(([s, o]) => ({
      name: `${t.name}[${l}][${s}]`,
      value: o
    })) : {
      name: `${t.name}[${l}]`,
      value: r
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([r, l]) => ({
      name: `${t.name}[${r}]`,
      value: l
    })) : []);
    return (r, l) => n.value ? (O(), ce(Vi, xe({ key: e.name }, {
      ...t,
      ...r.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (O(!0), z(de, { key: 1 }, Nt(i.value, (s) => (O(), ce(Vi, xe({ key: s.name }, { ref_for: !0 }, {
      ...t,
      ...r.$attrs
    }, {
      name: s.name,
      value: s.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), hs = Tu;
const [Vu] = /* @__PURE__ */ jt("CheckboxGroupRoot"), [Ou] = /* @__PURE__ */ jt("FieldRoot");
var Pu = /* @__PURE__ */ Le({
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
    return Lt(), (n, i) => (O(), ce(M(dt), xe(t, { onMousedown: i[0] || (i[0] = (r) => {
      !r.defaultPrevented && r.detail > 1 && r.preventDefault();
    }) }), {
      default: he(() => [Re(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Ru = Pu;
function ar(e) {
  return e === "indeterminate";
}
function ps(e) {
  return ar(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function ms(e, t) {
  let n = 0;
  for (const i of e) vt(t, i) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Nu(e, t, n, i) {
  const r = e.filter((s) => !n(s)), l = t.filter((s) => !vt(r, s));
  if (ms(e, t) !== !0) {
    const s = [...t];
    for (const o of r) {
      if (!un(i) && s.length >= i) break;
      vt(s, o) || s.push(o);
    }
    if (s.length !== t.length) return s;
  }
  return l;
}
function vs(e, t, n) {
  const i = e.modelValue !== void 0;
  let r = !1;
  const l = /* @__PURE__ */ as(e, "modelValue", t, {
    defaultValue: n,
    passive: !i,
    shouldEmit: () => !r
  });
  return i ? l : (ve(l, (s) => {
    r = !1, e.modelValue !== void 0 && Q(s) !== Q(e.modelValue) && (r = !0, l.value = e.modelValue);
  }, { flush: "post" }), G({
    get: () => e.modelValue !== void 0 ? e.modelValue : l.value,
    set: (s) => l.value = s
  }));
}
const [qu, Fu] = /* @__PURE__ */ jt("CheckboxRoot");
let Du = 0;
var Bu = /* @__PURE__ */ Le({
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
    const n = e, i = t, { forwardRef: r, currentElement: l } = Lt(), s = Vu(null), o = G(() => !!(s && n.parent)), a = () => !!(s != null && s.allValues.value && !n.parent), f = bl(a() ? Su(void 0, "reka-checkbox") : void 0), u = Ou(null), d = vs(n, i, n.defaultValue ?? n.falseValue), b = G(() => {
      const m = s == null ? void 0 : s.max.value;
      if (un(m) || o.value) return !1;
      const x = s.modelValue.value ?? [];
      return !vt(x, n.value) && x.length >= m;
    }), g = G(() => !!(s != null && s.disabled.value || n.disabled || u != null && u.disabled.value)), p = G(() => g.value || b.value), A = { value: !!u && !s }, B = G(() => n.id ?? (A.value ? u == null ? void 0 : u.fieldId.value : f.value)), P = G(() => n.name ?? (u == null ? void 0 : u.name.value)), N = G(() => u ? n.required || u.required.value : n.required), T = G(() => an(d.value, n.trueValue)), S = G(() => un(s == null ? void 0 : s.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : T.value : o.value ? ms(s.allValues.value ?? [], s.modelValue.value) : vt(s.modelValue.value, n.value));
    function q(m) {
      if (p.value) return;
      const x = typeof m == "boolean" ? m : void 0;
      if (x !== void 0 && S.value === x) return;
      const L = x ?? S.value !== !0;
      if (un(s == null ? void 0 : s.modelValue.value))
        d.value === "indeterminate" ? d.value = x === !1 ? n.falseValue : n.trueValue : d.value = T.value ? n.falseValue : n.trueValue;
      else {
        let X = [...s.modelValue.value || []];
        if (o.value) {
          const me = He().filter((Ue) => Ue.disabled()), ge = (Ue) => me.some((wt) => an(wt.value(), Ue)), ht = s.allValues.value ?? [], _t = Nu(ht, X, ge, s.max.value);
          if (x === !0 && _t.length <= X.length) return;
          X = x === !1 && S.value !== !0 ? X.filter((Ue) => ge(Ue) || !vt(ht, Ue)) : _t;
        } else if (vt(X, n.value)) {
          const me = X.findIndex((ge) => an(ge, n.value));
          X.splice(me, 1);
        } else X.push(n.value);
        s.modelValue.value = X;
      }
      A.value && (u == null || u.handleControlInput({ value: L }));
    }
    A.value && ve(S, (m) => {
      u == null || u.reportControlState({ filled: m === !0 });
    });
    const F = cs(l), D = ds(), U = $o(), le = G(() => {
      var m;
      if (!U["aria-label"])
        return B.value && l.value ? (m = document.querySelector(`[for="${B.value}"]`)) == null ? void 0 : m.innerText : void 0;
    });
    function oe() {
      const m = (x, L) => [x, L].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": m(U["aria-labelledby"], A.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": m(U["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": U["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function be() {
      u == null || u.handleControlFocus();
    }
    function Ee() {
      A.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let Ae;
    hn(() => {
      A.value && (Ae = u == null ? void 0 : u.registerControl({
        id: () => B.value,
        element: () => l.value,
        getValue: () => S.value,
        required: () => n.required,
        isFilled: (m) => m === !0
      }));
    }), wi(() => Ae == null ? void 0 : Ae());
    function He() {
      const m = s.allValues.value ?? [];
      return [...s.items].filter((x) => vt(m, x.value()));
    }
    const I = G(() => o.value && He().map((m) => m.id()).filter(Boolean).join(" ") || void 0);
    if (s) {
      const m = s.items, x = {
        value: () => n.value,
        disabled: () => g.value,
        id: () => B.value
      };
      let L = f.value;
      hn(() => {
        a() && m.add(x);
      }), ve(a, (X) => {
        X ? (L ?? (L = `reka-checkbox-late-${++Du}`), f.value = L, m.add(x)) : (f.value = void 0, m.delete(x));
      }), wi(() => m.delete(x));
    }
    const y = Fu({
      disabled: g,
      state: S
    });
    return or("checkbox", y, n, l, q), (m, x) => {
      var L, X, me;
      return O(), z(de, null, [(O(), ce(Ao((L = M(s)) != null && L.rovingFocus.value ? M(s).RovingFocusItem : M(dt)), xe({
        ...(X = M(u)) == null ? void 0 : X.dataAttributes.value,
        "aria-controls": I.value,
        ...m.$attrs,
        ...M(D),
        ...oe()
      }, {
        id: B.value,
        ref: M(r),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": M(ar)(S.value) ? "mixed" : S.value,
        "aria-required": N.value,
        "aria-label": m.$attrs["aria-label"] || le.value,
        "data-state": M(ps)(S.value),
        "aria-disabled": p.value ? "true" : void 0,
        "data-disabled": g.value ? "" : void 0,
        disabled: M(tr)(g.value, n.as, n.asChild),
        focusable: (me = M(s)) != null && me.rovingFocus.value ? !g.value : void 0,
        onKeydown: on(Dt(() => {
        }, ["prevent"]), ["enter"]),
        onClick: q,
        onFocus: be,
        onBlur: Ee
      }), {
        default: he(() => [Re(m.$slots, "default", {
          modelValue: M(d),
          state: S.value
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
      ])), !M(s) && P.value && M(F) ? (O(), ce(M(hs), xe({
        key: 0,
        type: "checkbox",
        checked: !!S.value,
        name: P.value,
        value: e.value,
        disabled: g.value,
        required: N.value
      }, M(D)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : ye("v-if", !0)], 64);
    };
  }
}), ju = Bu, Lu = /* @__PURE__ */ Le({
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
    const { forwardRef: t } = Lt(), n = qu();
    return (i, r) => (O(), ce(M(Iu), { present: e.forceMount || M(ar)(M(n).state.value) || M(n).state.value === !0 }, {
      default: he(() => [te(M(dt), xe({
        ref: M(t),
        "data-state": M(ps)(M(n).state.value),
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
}), Hu = Lu;
const [Uu, Ku] = /* @__PURE__ */ jt("PinInputRoot");
var zu = /* @__PURE__ */ Le({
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
    const n = e, i = t, { mask: r, otp: l, placeholder: s, type: o, disabled: a, dir: f } = Wi(n), { forwardRef: u } = Lt(), { primitiveElement: d, currentElement: b } = sr(), g = pu(f), p = /* @__PURE__ */ as(n, "modelValue", i, {
      defaultValue: n.defaultValue ?? [],
      passive: !0,
      deep: !0
    }), A = G(() => Array.isArray(p.value) ? [...p.value] : []), B = Y(/* @__PURE__ */ new Set()), P = /* @__PURE__ */ new WeakMap();
    function N(U, le) {
      return P.get(U) ?? le;
    }
    function T(U, le) {
      le !== void 0 && P.set(U, le);
      const oe = [...B.value, U];
      oe.sort((be, Ee) => be.compareDocumentPosition(Ee) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1), B.value = new Set(oe);
    }
    const S = G(() => n.type === "number"), q = G(() => {
      const U = new Set(Array.from(B.value, N));
      return A.value.filter((le, oe) => U.has(oe));
    }), F = G(() => q.value.length > 0 && q.value.length === B.value.size && q.value.every((U) => !!U || S.value && U === 0));
    zl((U) => {
      const le = b.value;
      le && n.required && n.requireComplete && !F.value && (le.setCustomValidity("Please fill in every PIN field."), U(() => le.setCustomValidity("")));
    }), ve(p, () => {
      F.value && i("complete", q.value);
    }, {
      deep: !0,
      flush: "post"
    });
    const D = Ku({
      modelValue: p,
      currentModelValue: A,
      mask: r,
      otp: l,
      placeholder: s,
      type: o,
      dir: g,
      disabled: a,
      isCompleted: F,
      inputElements: B,
      getModelIndex: N,
      onInputElementChange: T,
      isNumericMode: S
    });
    return or("pin-input", D, n), (U, le) => (O(), ce(M(dt), xe(U.$attrs, {
      ref: M(u),
      as: e.as,
      "as-child": e.asChild,
      dir: M(g),
      "data-complete": F.value ? "" : void 0,
      "data-disabled": M(a) ? "" : void 0
    }), {
      default: he(() => [Re(U.$slots, "default", { modelValue: M(p) }), te(Vi, {
        id: e.id,
        ref_key: "formInputRef",
        ref: d,
        as: "input",
        feature: "focusable",
        "aria-hidden": "true",
        tabindex: "-1",
        value: q.value.join(""),
        name: e.name ?? "",
        disabled: M(a),
        required: e.required,
        onFocus: le[0] || (le[0] = (oe) => {
          var be, Ee;
          return (Ee = (be = Array.from(B.value)) == null ? void 0 : be[0]) == null ? void 0 : Ee.focus();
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
}), Wu = zu, Gu = /* @__PURE__ */ Le({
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
    const t = e, n = Eu(), i = Uu(), r = G(() => [...i.inputElements.value]), l = G(() => i.currentModelValue.value[t.index]), s = G(() => t.disabled || i.disabled.value), o = G(() => i.otp.value), a = G(() => i.mask.value), f = /^\d*$/, u = /\D/g, { primitiveElement: d, currentElement: b } = sr(), g = G(() => r.value.indexOf(b.value));
    function p() {
      var m;
      const y = g.value;
      y >= 0 && ((m = r.value[y + 1]) == null || m.focus());
    }
    const { isComposing: A, handleCompositionStart: B, handleCompositionEnd: P } = hu((y) => {
      const m = y.target, x = y.data || m.value;
      if (i.isNumericMode.value) {
        const L = x.replace(u, "");
        if (!L) {
          m.value = "";
          return;
        }
        if (L.length > 1) {
          Ae(L);
          return;
        }
        m.value = L, I(t.index, L), p();
        return;
      }
      if (x.length > 1) {
        Ae(x);
        return;
      }
      m.value = x, I(t.index, x), p();
    });
    function N(y) {
      var x;
      if (A.value || y.isComposing) return;
      const m = y.target;
      if ((((x = y.data) == null ? void 0 : x.length) ?? 0) > 1) {
        Ae(m.value);
        return;
      }
      if (i.isNumericMode.value && !f.test(m.value)) {
        m.value = m.value.replace(u, "");
        return;
      }
      m.value = y.data || m.value.slice(-1), I(t.index, m.value), m.value && p();
    }
    function T() {
      xt(() => {
        const y = b.value;
        y && (!y.value && y === Wr() ? y.placeholder = "" : y.placeholder = i.placeholder.value);
      });
    }
    function S(y) {
      if (A.value || y.isComposing) return;
      const m = D(), x = m === -1 ? r.value : r.value.slice(0, m + 1);
      uu(y, Wr(), void 0, {
        itemsArray: x,
        focus: !0,
        loop: !1,
        arrowKeyOptions: "horizontal",
        dir: i.dir.value
      });
    }
    function q(y) {
      if (y.preventDefault(), y.target.value) I(t.index, "");
      else {
        const L = g.value - 1, X = r.value[L];
        X && !X.matches(":disabled, [data-disabled]") && (X.focus(), I(i.getModelIndex(X, L), ""));
      }
    }
    function F(y) {
      y.key === "Delete" && (y.preventDefault(), I(t.index, ""));
    }
    function D() {
      return i.otp.value ? r.value.findIndex((y, m) => {
        const x = i.currentModelValue.value[i.getModelIndex(y, m)];
        return x === "" || x === void 0;
      }) : -1;
    }
    function U() {
      const y = D();
      if (y !== -1 && y < g.value) return r.value[y];
    }
    function le(y) {
      const m = U();
      m && (y.preventDefault(), m.focus());
    }
    function oe(y) {
      if (!r.value.includes(y.relatedTarget)) {
        const L = U();
        if (L) {
          L.focus();
          return;
        }
      }
      y.target.setSelectionRange(1, 1), T();
    }
    function be(y) {
      T();
    }
    function Ee(y) {
      y.preventDefault();
      const m = y.clipboardData;
      if (!m) return;
      const x = m.getData("text"), L = i.isNumericMode.value ? x.replace(u, "") : x;
      Ae(L);
    }
    function Ae(y) {
      var X;
      const m = [...i.currentModelValue.value], x = y.length >= r.value.length ? 0 : g.value;
      if (x < 0) return;
      const L = Math.min(x + y.length, r.value.length);
      for (let me = x; me < L; me++) {
        const ge = r.value[me];
        if (ge.matches(":disabled, [data-disabled]")) continue;
        const ht = i.getModelIndex(ge, me), _t = y[me - x];
        if (i.isNumericMode.value) {
          const Ue = Number.parseInt(_t);
          if (Number.isNaN(Ue)) continue;
          m[ht] = Ue;
        } else m[ht] = _t;
        ge.focus();
      }
      i.modelValue.value = m, (X = r.value[L]) == null || X.focus();
    }
    function He(y) {
      let m = y.length - 1;
      for (; m >= 0 && y[m] === ""; )
        y.pop(), m--;
      return y;
    }
    function I(y, m) {
      const x = [...i.currentModelValue.value];
      if (i.isNumericMode.value) {
        const L = +m;
        m === "" || isNaN(L) ? x[y] = void 0 : x[y] = L;
      } else x[y] = m;
      i.modelValue.value = He(x);
    }
    return ve(l, T), ve([b, () => t.index], ([y], m, x) => {
      if (!y) return;
      const L = y;
      i.onInputElementChange(L, t.index), x(() => {
        var X;
        return (X = i.inputElements) == null ? void 0 : X.value.delete(L);
      });
    }, { flush: "post" }), (y, m) => (O(), ce(M(dt), {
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
      value: l.value,
      disabled: M(tr)(s.value, t.as, t.asChild),
      "data-disabled": s.value ? "" : void 0,
      "data-complete": M(i).isCompleted.value ? "" : void 0,
      "data-reka-pin-input": "",
      "aria-label": g.value < 0 ? M(n)("pinInputLabel") : M(n)("pinInputLabelIndexed", {
        index: g.value + 1,
        total: r.value.length
      }),
      onInput: m[0] || (m[0] = (x) => N(x)),
      onKeydown: [
        on(S, [
          "left",
          "right",
          "up",
          "down",
          "home",
          "end"
        ]),
        on(q, ["backspace"]),
        on(F, ["delete"])
      ],
      onMousedown: le,
      onFocus: oe,
      onBlur: be,
      onPaste: Ee,
      onCompositionstart: M(B),
      onCompositionend: M(P)
    }, {
      default: he(() => [Re(y.$slots, "default")]),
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
}), Ju = Gu;
const [Yu, Xu] = /* @__PURE__ */ jt("SwitchRoot");
var Zu = /* @__PURE__ */ Le({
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
    const n = e, i = t, { disabled: r } = Wi(n), l = vs(n, i, n.defaultValue ?? n.falseValue), s = G(() => l.value === n.trueValue);
    function o() {
      r.value || (l.value = s.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: a, currentElement: f } = Lt(), u = cs(f), d = ds(), b = G(() => {
      var p;
      return n.id && f.value ? (p = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : p.innerText : void 0;
    }), g = Xu({
      checked: s,
      toggleCheck: o,
      disabled: r
    });
    return or("switch", g, n, f), (p, A) => (O(), z(de, null, [te(M(dt), xe({
      id: e.id,
      ref: M(a),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": p.$attrs["aria-label"] || b.value,
      "aria-checked": s.value,
      "aria-required": e.required,
      "data-state": s.value ? "checked" : "unchecked",
      "data-disabled": M(r) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: M(tr)(M(r), n.as, n.asChild)
    }, {
      ...M(d),
      ...p.$attrs
    }, {
      onClick: o,
      onKeydown: on(Dt(o, ["prevent"]), ["enter"])
    }), {
      default: he(() => [Re(p.$slots, "default", {
        modelValue: M(l),
        checked: s.value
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
    ]), M(u) && e.name ? (O(), ce(M(hs), xe({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: M(r),
      required: e.required,
      value: e.value,
      checked: s.value
    }, M(d)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : ye("v-if", !0)], 64));
  }
}), Qu = Zu, ec = /* @__PURE__ */ Le({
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
    const t = Yu();
    return Lt(), (n, i) => (O(), ce(M(dt), {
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
}), tc = ec;
function Gr(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const nc = ["for"], ic = { class: "ck-entry" }, rc = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], lc = ["disabled"], sc = ["aria-label", "disabled"], oc = ["aria-label", "aria-multiselectable", "aria-busy", "id"], ac = ["role", "aria-label"], uc = { key: 0 }, cc = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], fc = { "aria-hidden": "true" }, dc = {
  key: 0,
  role: "status"
}, hc = {
  key: 0,
  class: "ck-chips"
}, pc = ["disabled", "aria-label", "onClick"], mc = {
  key: 1,
  "aria-live": "polite"
}, vc = {
  __name: "ComboBox",
  props: /* @__PURE__ */ pn({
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
  emits: /* @__PURE__ */ pn(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, i = ei(e, "modelValue"), r = t, l = Yi(), s = Y(), o = Y(), a = Y(!1), f = Y(""), u = Y(-1), d = G(
      () => n.multiple ? i.value ?? [] : i.value == null ? [] : [i.value]
    ), b = G(
      () => n.options.map(
        (I) => typeof I == "string" ? { value: I, label: I } : I
      )
    ), g = G(
      () => new Map(b.value.map((I) => [I.value, I.label]))
    ), p = G(
      () => b.value.map((I) => {
        const y = n.grouped ? I.group || "سایر" : "";
        return {
          item: I,
          key: y,
          term: Gr(I.label + " " + y + " " + (I.keywords || ""))
        };
      })
    ), A = G(() => {
      const I = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const y = Gr(f.value);
      for (const { item: x, key: L, term: X } of p.value)
        X.includes(y) && (I.has(L) || I.set(L, []), I.get(L).push(x));
      let m = 0;
      return Array.from(I, ([x, L]) => ({
        name: x,
        rows: L.map((X) => ({ ...X, index: m++ }))
      }));
    }), B = G(() => A.value.flatMap((I) => I.rows)), P = (I) => d.value.includes(I.value), N = (I) => I.disabled || !P(I) && n.multiple && n.max != null && d.value.length >= n.max, T = G(() => B.value.filter((I) => !N(I)));
    function S(I) {
      u.value = I, xt(
        () => {
          var y, m;
          return (m = (y = s.value) == null ? void 0 : y.querySelector('[data-active="true"]')) == null ? void 0 : m.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function q() {
      var I;
      S(((I = T.value.find(P) || T.value[0]) == null ? void 0 : I.index) ?? -1);
    }
    ve(T, () => {
      a.value && q();
    }), ve(f, (I) => r("search", I)), ve(
      () => n.disabled,
      (I) => {
        I && oe();
      }
    );
    function F() {
      o.value.focus(), a.value ? oe() : le();
    }
    const D = Y();
    function U() {
      if (!a.value || !D.value) return;
      const I = s.value.getBoundingClientRect(), y = D.value, m = Math.max(I.width, 184), x = getComputedStyle(s.value).direction === "rtl" ? I.right - m : I.left, L = innerHeight - I.bottom < 190 && I.top > innerHeight - I.bottom;
      Object.assign(y.style, {
        width: m + "px",
        left: Math.max(8, Math.min(x, innerWidth - m - 8)) + "px",
        top: L ? "auto" : I.bottom + 5 + "px",
        bottom: L ? innerHeight - I.top + 5 + "px" : "auto"
      });
    }
    ve(a, (I, y, m) => {
      !n.navigation || !I || (U(), window.addEventListener("scroll", U, !0), window.addEventListener("resize", U), m(() => {
        window.removeEventListener("scroll", U, !0), window.removeEventListener("resize", U);
      }));
    }, { flush: "post" });
    function le() {
      n.disabled || a.value || (a.value = !0, q());
    }
    function oe() {
      a.value = !1, f.value = "", u.value = -1;
    }
    function be(I) {
      i.value = d.value.filter((y) => y !== I), o.value.focus();
    }
    function Ee(I) {
      !I || N(I) || (n.multiple ? (P(I) ? be(I.value) : i.value = [...d.value, I.value], f.value = "") : (n.navigation ? r("navigate", I.value) : i.value = I.value, oe()), o.value.focus());
    }
    function Ae(I) {
      if (I.isComposing) return;
      if (I.key === "Backspace" && n.multiple && !f.value && d.value.length) {
        I.preventDefault(), be(d.value.at(-1));
        return;
      }
      if (I.key === "Escape" && a.value) {
        I.preventDefault(), I.stopPropagation(), oe();
        return;
      }
      if (I.key === "Tab") {
        oe();
        return;
      }
      if (I.key === "Enter" || !n.searchable && I.key === " ") {
        I.preventDefault(), a.value ? Ee(B.value[u.value]) : le();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(I.key) || n.searchable && ["Home", "End"].includes(I.key) && f.value)
        return;
      I.preventDefault();
      const y = T.value, m = a.value;
      if (le(), !y.length) return;
      const x = y.findIndex((X) => X.index === u.value), L = I.key === "Home" ? 0 : I.key === "End" ? y.length - 1 : m ? (x + (I.key === "ArrowDown" ? 1 : -1) + y.length) % y.length : I.key === "ArrowUp" ? y.length - 1 : Math.max(x, 0);
      S(y[L].index);
    }
    function He(I) {
      var y;
      !s.value.contains(I.target) && !((y = s.value.closest("dialog")) != null && y.contains(I.target)) && oe();
    }
    return hn(() => document.addEventListener("pointerdown", He)), _n(() => document.removeEventListener("pointerdown", He)), (I, y) => (O(), z("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: y[4] || (y[4] = (m) => {
        s.value.contains(m.relatedTarget) || oe();
      })
    }, [
      fe("label", { for: M(l) }, re(e.label), 9, nc),
      fe("div", ic, [
        fe("input", {
          ref_key: "input",
          ref: o,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !d.value.some((m) => m != null && m !== ""),
          id: M(l),
          "aria-expanded": a.value,
          "aria-controls": M(l) + "-list",
          "aria-activedescendant": a.value && u.value >= 0 ? M(l) + "-opt" + u.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: a.value && e.searchable ? f.value : e.multiple ? "" : g.value.get(i.value) ?? i.value ?? "",
          placeholder: a.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: Ae,
          onClick: le,
          onInput: y[0] || (y[0] = (m) => {
            le(), f.value = m.target.value;
          })
        }, null, 40, rc),
        e.clearable && d.value.length ? (O(), z("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: y[1] || (y[1] = (m) => {
            i.value = e.multiple ? [] : null, oe(), o.value.focus();
          })
        }, " × ", 8, lc)) : ye("", !0),
        fe("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": a.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: y[2] || (y[2] = Dt(() => {
          }, ["prevent"])),
          onClick: F
        }, [...y[5] || (y[5] = [
          fe("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            fe("path", {
              d: "M3 6l5 5 5-5",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1)
        ])], 40, sc)
      ]),
      Yt(fe("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: D,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: M(l) + "-list",
        onMousedown: y[3] || (y[3] = Dt(() => {
        }, ["prevent"]))
      }, [
        (O(!0), z(de, null, Nt(A.value, (m) => (O(), z("div", {
          key: m.name,
          role: m.name ? "group" : void 0,
          "aria-label": m.name || void 0
        }, [
          m.name ? (O(), z("strong", uc, re(m.name), 1)) : ye("", !0),
          (O(!0), z(de, null, Nt(m.rows, (x) => (O(), z("div", {
            key: x.value,
            "data-value": x.value,
            role: "option",
            id: M(l) + "-opt" + x.index,
            "aria-selected": P(x),
            "aria-disabled": !!N(x),
            "data-active": u.value === x.index,
            onClick: (L) => Ee(x)
          }, [
            gt(re(x.label), 1),
            fe("span", fc, re(P(x) ? "✓" : ""), 1)
          ], 8, cc))), 128))
        ], 8, ac))), 128)),
        B.value.length ? ye("", !0) : (O(), z("p", dc, re(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, oc), [
        [rs, a.value]
      ]),
      e.multiple && d.value.length ? (O(), z("div", hc, [
        (O(!0), z(de, null, Nt(d.value, (m) => (O(), z("span", {
          class: "pill",
          key: m
        }, [
          gt(re(g.value.get(m) ?? m), 1),
          fe("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(m) ?? m),
            onClick: (x) => be(m)
          }, " × ", 8, pc)
        ]))), 128))
      ])) : ye("", !0),
      e.multiple && e.max != null ? (O(), z("small", mc, re(d.value.length) + " از " + re(e.max) + " انتخاب شده", 1)) : ye("", !0)
    ], 544));
  }
}, gc = {
  __name: "SelectBox",
  setup(e) {
    const t = Y(), n = bl([]), i = Y(), r = Y(""), l = Y(!1), s = Y(!1);
    let o = "";
    function a() {
      var p, A, B;
      const u = (p = t.value) == null ? void 0 : p.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (P, N) => ({ label: P.label, value: N, disabled: P.disabled })), b = JSON.stringify(d);
      b !== o && (n.value = d, o = b), i.value = u.selectedIndex < 0 ? null : u.selectedIndex, l.value = u.disabled, s.value = u.required && !u.value;
      const g = u.closest("label");
      r.value = u.getAttribute("aria-label") || ((B = (A = g == null ? void 0 : g.firstChild) == null ? void 0 : A.textContent) == null ? void 0 : B.trim()) || u.name || "انتخاب";
    }
    function f(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), xt(a);
    }
    return hn(a), Dn(a), (u, d) => (O(), z("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      fe("span", {
        hidden: "",
        onChange: a,
        onInvalidCapture: d[0] || (d[0] = Dt((b) => {
          var g;
          return (g = t.value.querySelector("input")) == null ? void 0 : g.focus();
        }, ["prevent"]))
      }, [
        Re(u.$slots, "default")
      ], 32),
      te(vc, {
        label: r.value,
        options: n.value,
        disabled: l.value,
        required: s.value,
        searchable: n.value.length > 6,
        "model-value": i.value,
        "onUpdate:modelValue": f
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, bc = { class: "ck-field" }, yc = ["aria-required", "id", "aria-describedby", "aria-invalid"], xc = ["value"], _c = ["aria-required", "id", "aria-describedby", "aria-invalid"], wc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Sc = ["id"], Cc = { key: 1 }, Zt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ pn({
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
    const t = ei(e, "modelValue"), n = Yi();
    return (i, r) => (O(), z("div", bc, [
      te(M(Ru), { for: M(n) }, {
        default: he(() => [
          gt(re(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (O(), ce(gc, { key: 0 }, {
        default: he(() => [
          Yt(fe("select", xe(i.$attrs, {
            "aria-required": !!i.$attrs.required || i.$attrs.required === "",
            id: M(n),
            "onUpdate:modelValue": r[0] || (r[0] = (l) => t.value = l),
            "aria-describedby": M(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (O(!0), z(de, null, Nt(e.options, (l) => (O(), z("option", {
              key: l,
              value: l
            }, re(l), 9, xc))), 128))
          ], 16, yc), [
            [ls, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Yt((O(), z("textarea", xe({ key: 1 }, i.$attrs, {
        "aria-required": !!i.$attrs.required || i.$attrs.required === "",
        id: M(n),
        "onUpdate:modelValue": r[1] || (r[1] = (l) => t.value = l),
        "aria-describedby": M(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, _c)), [
        [ki, t.value]
      ]) : Yt((O(), z("input", xe({ key: 2 }, i.$attrs, {
        "aria-required": !!i.$attrs.required || i.$attrs.required === "",
        id: M(n),
        "onUpdate:modelValue": r[2] || (r[2] = (l) => t.value = l),
        "aria-describedby": M(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, wc)), [
        [Fa, t.value]
      ]),
      Re(i.$slots, "action", { id: M(n) }),
      Yt(fe("small", {
        id: M(n) + "-hint",
        class: yn({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        !e.error && e.help ? Re(i.$slots, "hintIcon", { key: 0 }) : ye("", !0),
        gt(re(e.error || e.help), 1),
        e.counter && !e.error && i.$attrs.maxlength ? (O(), z("span", Cc, re(String(t.value ?? "").length) + " از " + re(i.$attrs.maxlength) + " نویسه", 1)) : ye("", !0)
      ], 10, Sc), [
        [rs, e.error || e.help || e.counter]
      ])
    ]));
  }
}), Ec = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Ac = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Oi = {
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
    return (t, n) => (O(), z("button", {
      type: e.type,
      class: yn(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (O(), z("span", Ac)) : Re(t.$slots, "icon", { key: 1 }),
      Re(t.$slots, "default")
    ], 10, Ec));
  }
}, Ic = ["width", "height"], Mc = ["innerHTML"], $c = ["href"], ur = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (n, i) => (O(), z("svg", {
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
      M(t) ? (O(), z("g", {
        key: 0,
        innerHTML: M(t)[e.name]
      }, null, 8, Mc)) : (O(), z("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, $c))
    ], 8, Ic));
  }
}, Jr = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ pn({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ei(e, "modelValue"), n = Y(!1);
    return ve(t, (i) => {
      i || (n.value = !1);
    }), (i, r) => (O(), ce(Zt, xe({
      modelValue: t.value,
      "onUpdate:modelValue": r[1] || (r[1] = (l) => t.value = l)
    }, i.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: he(({ id: l }) => [
        te(Oi, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": l,
          "aria-pressed": n.value,
          onClick: r[0] || (r[0] = (s) => n.value = !n.value)
        }, {
          default: he(() => [
            te(ur, {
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
}), kc = { class: "lab-choice" }, Tc = { key: 0 }, Vc = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ pn({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ei(e, "modelValue");
    return (n, i) => (O(), z("label", kc, [
      e.kind === "switch" ? (O(), ce(M(Qu), xe({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": i[0] || (i[0] = (r) => t.value = r)
      }, n.$attrs), {
        default: he(() => [
          te(M(tc))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (O(), ce(M(ju), xe({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": i[1] || (i[1] = (r) => t.value = r)
      }), {
        default: he(() => [
          te(M(Hu), null, {
            default: he(() => [
              e.mixed ? (O(), z("span", Tc, "−")) : (O(), ce(ur, {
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
}), Oc = ["autocomplete"], Pc = { key: 0 }, Rc = {
  key: 1,
  href: "/admin/signup?login"
}, Nc = { key: 2 }, qc = { key: 3 }, Fc = { key: 4 }, Dc = ["disabled"], Bc = {
  key: 0,
  class: "account-name"
}, jc = {
  key: 4,
  href: "#otp"
}, Lc = ["role"], Hc = ["href"], Uc = ["href"], Kc = {
  __name: "AuthPages",
  props: {
    id: String,
    request: Function,
    en: Boolean,
    gate: Boolean,
    locked: Boolean
  },
  setup(e) {
    const t = e, n = (q, F) => t.en ? F : q, i = Y(!1), r = Y(!1), l = Y(""), s = Y(""), o = Y(""), a = Y(""), f = Y(!1), u = Y(""), d = Y(""), b = Y([]), g = Y(!1), p = Y(""), A = Y(30), B = G(() => o.value.trim().replace(/[۰-۹٠-٩]/g, (q) => String(q.charCodeAt(0) & 15))), P = G(() => {
      if (t.id !== "signup") return {};
      const q = {}, F = (D) => new TextEncoder().encode(D).length;
      for (const [D, U] of Object.entries({
        firstName: l.value,
        lastName: s.value
      }))
        (!new RegExp("\\p{L}", "u").test(U) || new RegExp("\\p{Cc}", "u").test(U.trim())) && (q[D] = D === "firstName" ? n("نام را وارد کنید.", "Enter a first name.") : n("نام خانوادگی را وارد کنید.", "Enter a last name."));
      return F(l.value.trim() + " " + s.value.trim()) > 150 && (q.lastName = n(
        "نام و نام خانوادگی بیش از حد طولانی است.",
        "Full name is too long."
      )), /^09[0-9]{9}$/.test(B.value) || (q.phone = n("شماره همراه ۱۱ رقمی را با ۰۹ وارد کنید.", "Enter an 11-digit mobile number starting with 09.")), (Array.from(d.value).length < 12 || F(d.value) > 256) && (q.password = n(
        "حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت وارد کنید.",
        "Use at least 12 characters and at most 256 bytes."
      )), a.value ? a.value !== d.value && (q.confirmPassword = n(
        "تکرار رمز عبور با رمز عبور یکسان نیست.",
        "Passwords do not match."
      )) : q.confirmPassword = n(
        "رمز عبور را دوباره وارد کنید.",
        "Repeat your password."
      ), q;
    }), N = t.id === "otp" && setInterval(() => {
      A.value && A.value--;
    }, 1e3);
    _n(() => clearInterval(N));
    function T(q) {
      q.target instanceof HTMLInputElement && (q.target.value = q.target.value.replace(
        /[۰-۹٠-٩]/g,
        (F) => F.charCodeAt(0) & 15
      ));
    }
    async function S(q) {
      var D;
      if (t.locked || i.value) return;
      r.value = !1, f.value = !0;
      const F = Object.keys(P.value)[0];
      if (F) {
        (D = q.target.elements.namedItem(F)) == null || D.focus();
        return;
      }
      if (t.id !== "otp") {
        const U = q.target.querySelector("input:invalid");
        if (U) {
          p.value = U.type === "email" ? n("نشانی ایمیل معتبر وارد کنید.", "Enter a valid email address.") : n("رمز عبور را با طول مجاز وارد کنید.", "Enter a valid password."), U.focus();
          return;
        }
      }
      if (t.id === "otp" && b.value.join("") !== "123456") {
        p.value = "کد اشتباه است. دوباره تلاش کنید.";
        return;
      }
      if (t.request) {
        i.value = !0;
        try {
          p.value = await t.request({
            firstName: l.value.trim(),
            lastName: s.value.trim(),
            phone: B.value,
            confirmPassword: a.value,
            email: u.value.trim(),
            password: d.value
          }), !p.value && t.id === "signup" && (l.value = s.value = o.value = u.value = d.value = a.value = "", f.value = !1, g.value = !1, r.value = !0, p.value = n("حساب کاربری ایجاد شد.", "Account created."));
        } catch {
          p.value = n(
            "اتصال برقرار نشد. دوباره تلاش کنید.",
            "Connection failed. Try again."
          );
        } finally {
          i.value = !1;
        }
        return;
      }
      r.value = !0, p.value = "نمونه با موفقیت تأیید شد.", f.value = !1, a.value = d.value = "";
    }
    return (q, F) => (O(), z("form", {
      class: "suite auth-preview",
      autocomplete: e.request ? "on" : "off",
      novalidate: "",
      onSubmit: Dt(S, ["prevent"]),
      onInput: F[9] || (F[9] = (D) => p.value = "")
    }, [
      fe("h2", null, re(e.id === "login" ? n("ورود به کاروانک", "Sign in to Carvanak") : e.id === "signup" ? n("ایجاد حساب کاربری", "Create account") : "تأیید شمارهٔ همراه"), 1),
      e.locked ? (O(), z("small", Pc, re(n("برای فعال شدن فرم، ابتدا با حساب مالک وارد شوید.", "Sign in as the owner to enable this form.")), 1)) : ye("", !0),
      e.locked ? (O(), z("a", Rc, re(n("ورود مالک", "Owner sign in")), 1)) : e.request && e.id === "signup" ? (O(), z("small", Nc, re(n(
        "حساب کاربری بدون دسترسی به ماژول‌ها ساخته می‌شود.",
        "New accounts start without module permissions."
      )), 1)) : e.request && e.gate ? (O(), z("small", qc, re(n(
        "برای ایجاد حساب کاربری، با حساب مالک وارد شوید.",
        "Sign in as the owner to create an account."
      )), 1)) : e.request ? ye("", !0) : (O(), z("small", Fc, "نمونهٔ محلی · از اطلاعات آزمایشی استفاده کنید.")),
      e.id === "otp" ? (O(), z(de, { key: 5 }, [
        F[10] || (F[10] = fe("span", null, "کد نمونه برای ۰۹۱۲•••۱۲۳۴ برابر ۱۲۳۴۵۶ است.", -1)),
        te(M(Wu), {
          class: "pin-row",
          onInputCapture: T,
          dir: "ltr",
          type: "number",
          otp: "",
          modelValue: b.value,
          "onUpdate:modelValue": F[0] || (F[0] = (D) => b.value = D),
          "aria-label": "کد تأیید"
        }, {
          default: he(() => [
            (O(), z(de, null, Nt(6, (D) => te(M(Ju), {
              key: D,
              index: D - 1,
              "aria-label": "رقم " + D
            }, null, 8, ["index", "aria-label"])), 64))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        te(Oi, {
          type: "button",
          variant: "ghost",
          disabled: A.value > 0,
          onClick: F[1] || (F[1] = (D) => {
            A.value = 30, b.value = [], p.value = "کد نمونه دوباره فعال شد.";
          })
        }, {
          default: he(() => [
            gt("ارسال مجدد " + re(A.value ? A.value.toLocaleString("fa") + " ثانیه" : ""), 1)
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 64)) : (O(), z("fieldset", {
        key: 6,
        class: "auth-fields",
        disabled: e.locked
      }, [
        e.id === "signup" ? (O(), z("div", Bc, [
          te(Zt, {
            label: n("نام", "First name"),
            autocomplete: "given-name",
            name: "firstName",
            required: "",
            modelValue: l.value,
            "onUpdate:modelValue": F[2] || (F[2] = (D) => l.value = D),
            error: f.value ? P.value.firstName : ""
          }, null, 8, ["label", "modelValue", "error"]),
          te(Zt, {
            label: n("نام خانوادگی", "Last name"),
            autocomplete: "family-name",
            name: "lastName",
            required: "",
            modelValue: s.value,
            "onUpdate:modelValue": F[3] || (F[3] = (D) => s.value = D),
            error: f.value ? P.value.lastName : ""
          }, null, 8, ["label", "modelValue", "error"])
        ])) : ye("", !0),
        te(Zt, {
          label: n("ایمیل", "Email"),
          autocomplete: "username",
          name: "email",
          type: "email",
          placeholder: "name@example.com",
          dir: "ltr",
          required: "",
          modelValue: u.value,
          "onUpdate:modelValue": F[4] || (F[4] = (D) => u.value = D)
        }, null, 8, ["label", "modelValue"]),
        e.id === "signup" ? (O(), ce(Zt, {
          key: 1,
          label: n("شماره همراه", "Mobile number"),
          name: "phone",
          type: "tel",
          autocomplete: "tel-national",
          dir: "ltr",
          placeholder: "09xxxxxxxxx",
          required: "",
          modelValue: o.value,
          "onUpdate:modelValue": F[5] || (F[5] = (D) => o.value = D),
          error: f.value ? P.value.phone : ""
        }, null, 8, ["label", "modelValue", "error"])) : ye("", !0),
        te(Jr, {
          label: n("رمز عبور", "Password"),
          name: "password",
          "show-label": n("نمایش رمز عبور", "Show password"),
          autocomplete: e.id === "signup" ? "new-password" : "current-password",
          required: "",
          minlength: e.id === "signup" ? 12 : 1,
          help: e.id === "signup" ? n("حداقل ۱۲ نویسه", "At least 12 characters") : "",
          error: f.value ? P.value.password : "",
          modelValue: d.value,
          "onUpdate:modelValue": F[6] || (F[6] = (D) => d.value = D)
        }, null, 8, ["label", "show-label", "autocomplete", "minlength", "help", "error", "modelValue"]),
        e.id === "signup" ? (O(), ce(Jr, {
          key: 2,
          name: "confirmPassword",
          label: n("تکرار رمز عبور", "Repeat password"),
          "show-label": n("نمایش تکرار رمز عبور", "Show repeated password"),
          autocomplete: "new-password",
          required: "",
          error: f.value || a.value ? P.value.confirmPassword : "",
          modelValue: a.value,
          "onUpdate:modelValue": F[7] || (F[7] = (D) => a.value = D)
        }, null, 8, ["label", "show-label", "error", "modelValue"])) : ye("", !0),
        e.id === "signup" ? (O(), ce(Vc, {
          key: 3,
          modelValue: g.value,
          "onUpdate:modelValue": F[8] || (F[8] = (D) => g.value = D)
        }, {
          default: he(() => [
            gt(re(e.request ? n(
              "ایجاد حساب بدون دسترسی را تأیید می‌کنم",
              "Create this account without permissions"
            ) : "شرایط استفاده را می‌پذیرم"), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])) : e.request ? ye("", !0) : (O(), z("a", jc, "ورود با کد یک‌بارمصرف"))
      ], 8, Dc)),
      e.locked ? ye("", !0) : (O(), ce(Oi, {
        key: 7,
        type: "submit",
        busy: i.value,
        disabled: e.id === "otp" ? b.value.length !== 6 : e.id === "signup" && !g.value
      }, {
        default: he(() => [
          gt(re(e.id === "login" ? n("ورود", "Sign in") : e.id === "signup" ? n("ایجاد حساب کاربری", "Create account") : "تأیید کد"), 1)
        ]),
        _: 1
      }, 8, ["busy", "disabled"])),
      p.value ? (O(), z("output", {
        key: 8,
        role: r.value ? "status" : "alert"
      }, re(p.value), 9, Lc)) : ye("", !0),
      e.request ? (O(), z("a", {
        key: 9,
        href: e.gate ? "/admin" : "/admin/signup"
      }, re(e.id === "signup" && !e.locked ? n("بازگشت به پیشخوان", "Back to dashboard") : e.gate ? n("بازگشت به ورود", "Back to sign in") : n("ایجاد حساب کاربری", "Create account")), 9, Hc)) : (O(), z("a", {
        key: 10,
        href: e.id === "login" ? "#signup" : "#login"
      }, re(e.id === "login" ? "ایجاد حساب کاربری" : "بازگشت به ورود"), 9, Uc))
    ], 40, Oc));
  }
}, zc = { class: "status-art" }, Wc = {
  viewBox: "0 0 180 104",
  width: "216",
  "aria-hidden": "true"
}, Gc = {
  transform: "translate(40 4)",
  "stroke-width": "4",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, Jc = ["d"], Yc = { key: 0 }, Xc = ["href"], Zc = {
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
    return (i, r) => (O(), z("div", zc, [
      (O(), z("svg", Wc, [
        r[1] || (r[1] = fe("circle", {
          cx: "90",
          cy: "52",
          r: "51",
          fill: "var(--primary-soft)"
        }, null, -1)),
        fe("g", Gc, [
          fe("path", {
            d: n[e.id][2],
            stroke: "var(--primary-text)"
          }, null, 8, Jc),
          r[0] || (r[0] = fe("path", {
            d: "M-17 36h14m-7-7v14M93 70h12m-6-6v12",
            stroke: "var(--accent)"
          }, null, -1))
        ])
      ])),
      e.id !== "development" ? (O(), z("strong", Yc, re(e.id), 1)) : ye("", !0),
      fe("h2", null, re((e.en ? t : n)[e.id][0]), 1),
      fe("p", null, re((e.en ? t : n)[e.id][1]), 1),
      fe("a", {
        href: e.home || (e.id === "403" ? "#login" : "#table")
      }, re(e.home ? e.en ? "Back to administration" : "بازگشت به پنل مدیریت" : e.id === "403" ? "ورود با حساب دیگر" : "بازگشت به فهرست"), 9, Xc)
    ]));
  }
}, Qc = { class: "access" }, ef = ["aria-pressed", "aria-label"], tf = {
  __name: "Access",
  setup(e) {
    const t = document.body.dataset.mode, n = t === "signup", i = location.pathname === "/admin/signup", r = i && t === "login" && !new URLSearchParams(location.search).has("login"), l = document.documentElement.lang === "en", s = (f, u) => l ? u : f, o = Y(localStorage.getItem("admin-theme") === "dark");
    zl(() => {
      document.body.classList.toggle("dark", o.value), localStorage.setItem("admin-theme", o.value ? "dark" : "light");
    });
    async function a({ firstName: f, lastName: u, phone: d, email: b, password: g, confirmPassword: p }) {
      const A = await fetch(n ? "/admin/api/team" : "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
        body: JSON.stringify(
          n ? { firstName: f, lastName: u, phone: d, member: { email: b }, password: g, confirmPassword: p } : { Email: b, Password: g }
        )
      });
      return A.status === 204 ? (n || location.replace(i ? "/admin/signup" : "/admin"), "") : A.status === 429 ? s(
        "کمی صبر کنید و دوباره تلاش کنید.",
        "Please wait before trying again."
      ) : A.status >= 500 ? s(
        "سرویس در دسترس نیست. دوباره تلاش کنید.",
        "Service unavailable. Try again."
      ) : n ? [401, 403].includes(A.status) ? s(
        "دوباره با حساب مالک وارد شوید.",
        "Please sign in again as the owner."
      ) : s(
        "ایجاد حساب کاربری ممکن نشد. ایمیل را بررسی کنید.",
        "Check that the email is valid and unused."
      ) : s("ایمیل یا رمز عبور درست نیست.", "Incorrect email or password.");
    }
    return (f, u) => (O(), z("main", Qc, [
      fe("button", {
        class: "icon outline",
        "aria-pressed": o.value,
        "aria-label": s("تغییر روشنایی", "Toggle theme"),
        onClick: u[0] || (u[0] = (d) => o.value = !o.value)
      }, [
        te(ur, {
          name: o.value ? "sun" : "moon"
        }, null, 8, ["name"])
      ], 8, ef),
      n || M(t) === "login" ? (O(), ce(Kc, {
        key: 0,
        id: M(r) ? "signup" : M(t),
        locked: M(r),
        request: a,
        en: l,
        gate: i
      }, null, 8, ["id", "locked"])) : (O(), ce(Zc, {
        key: 1,
        id: M(t),
        en: l,
        home: "/admin"
      }, null, 8, ["id"]))
    ]));
  }
};
Ka(tf).mount("#lab");
