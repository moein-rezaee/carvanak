var dr = (e) => {
  throw TypeError(e);
};
var gs = (e, t, n) => t.has(e) || dr("Cannot " + n);
var Kt = (e, t, n) => (gs(e, t, "read from private field"), n ? n.call(e) : t.get(e)), hr = (e, t, n) => t.has(e) ? dr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Oi(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Z = {}, kt = [], Qe = () => {
}, Jr = () => !1, Un = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Vi = (e) => e.startsWith("onUpdate:"), we = Object.assign, Pi = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, bs = Object.prototype.hasOwnProperty, Q = (e, t) => bs.call(e, t), F = Array.isArray, Ot = (e) => vn(e) === "[object Map]", Bt = (e) => vn(e) === "[object Set]", pr = (e) => vn(e) === "[object Date]", z = (e) => typeof e == "function", he = (e) => typeof e == "string", ze = (e) => typeof e == "symbol", se = (e) => e !== null && typeof e == "object", Yr = (e) => (se(e) || z(e)) && z(e.then) && z(e.catch), Xr = Object.prototype.toString, vn = (e) => Xr.call(e), ys = (e) => vn(e).slice(8, -1), Zr = (e) => vn(e) === "[object Object]", Ri = (e) => he(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Zt = /* @__PURE__ */ Oi(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Kn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, _s = /-\w/g, De = Kn(
  (e) => e.replace(_s, (t) => t.slice(1).toUpperCase())
), xs = /\B([A-Z])/g, ct = Kn(
  (e) => e.replace(xs, "-$1").toLowerCase()
), zn = Kn((e) => e.charAt(0).toUpperCase() + e.slice(1)), ii = Kn(
  (e) => e ? `on${zn(e)}` : ""
), Ve = (e, t) => !Object.is(e, t), In = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Qr = (e, t, n, i = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: i,
    value: n
  });
}, Tn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let mr;
const Wn = () => mr || (mr = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ni(e) {
  if (F(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const i = e[n], r = he(i) ? Es(i) : Ni(i);
      if (r)
        for (const l in r)
          t[l] = r[l];
    }
    return t;
  } else if (he(e) || se(e))
    return e;
}
const Ss = /;(?![^(]*\))/g, ws = /:([^]+)/, Cs = /\/\*[^]*?\*\//g;
function Es(e) {
  const t = {};
  return e.replace(Cs, "").split(Ss).forEach((n) => {
    if (n) {
      const i = n.split(ws);
      i.length > 1 && (t[i[0].trim()] = i[1].trim());
    }
  }), t;
}
function gn(e) {
  let t = "";
  if (he(e))
    t = e;
  else if (F(e))
    for (let n = 0; n < e.length; n++) {
      const i = gn(e[n]);
      i && (t += i + " ");
    }
  else if (se(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const As = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Is = /* @__PURE__ */ Oi(As);
function el(e) {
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
  let n = pr(e), i = pr(t);
  if (n || i)
    return n && i ? e.getTime() === t.getTime() : !1;
  if (n = ze(e), i = ze(t), n || i)
    return e === t;
  if (n = F(e), i = F(t), n || i)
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
function qi(e, t) {
  return e.findIndex((n) => It(n, t));
}
const tl = (e) => !!(e && e.__v_isRef === !0), re = (e) => he(e) ? e : e == null ? "" : F(e) || se(e) && (e.toString === Xr || !z(e.toString)) ? tl(e) ? re(e.value) : JSON.stringify(e, nl, 2) : String(e), nl = (e, t) => tl(t) ? nl(e, t.value) : Ot(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [i, r], l) => (n[ri(i, l) + " =>"] = r, n),
    {}
  )
} : Bt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ri(n))
} : ze(t) ? ri(t) : se(t) && !F(t) && !Zr(t) ? String(t) : t, ri = (e, t = "") => {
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
function Ts() {
  return Oe;
}
let ue;
const li = /* @__PURE__ */ new WeakSet();
class il {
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
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ll(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, vr(this), sl(this);
    const t = ue, n = Ke;
    ue = this, Ke = !0;
    try {
      return this.fn();
    } finally {
      ol(this), ue = t, Ke = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Bi(t);
      this.deps = this.depsTail = void 0, vr(this), this.onStop && this.onStop(), this.flags &= -2;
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
let rl = 0, Qt, en;
function ll(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = en, en = e;
    return;
  }
  e.next = Qt, Qt = e;
}
function Fi() {
  rl++;
}
function Di() {
  if (--rl > 0)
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
function sl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ol(e) {
  let t, n = e.depsTail, i = n;
  for (; i; ) {
    const r = i.prevDep;
    i.version === -1 ? (i === n && (n = r), Bi(i), ks(i)) : t = i, i.dep.activeLink = i.prevActiveLink, i.prevActiveLink = void 0, i = r;
  }
  e.deps = t, e.depsTail = n;
}
function gi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (al(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function al(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === un) || (e.globalVersion = un, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !gi(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ue, i = Ke;
  ue = e, Ke = !0;
  try {
    sl(e);
    const r = e.fn(e._value);
    (t.version === 0 || Ve(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    ue = n, Ke = i, ol(e), e.flags &= -3;
  }
}
function Bi(e, t = !1) {
  const { dep: n, prevSub: i, nextSub: r } = e;
  if (i && (i.nextSub = r, e.prevSub = void 0), r && (r.prevSub = i, e.nextSub = void 0), n.subs === e && (n.subs = i, !i && n.computed)) {
    n.computed.flags &= -5;
    for (let l = n.computed.deps; l; l = l.nextDep)
      Bi(l, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function ks(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Ke = !0;
const ul = [];
function at() {
  ul.push(Ke), Ke = !1;
}
function ut() {
  const e = ul.pop();
  Ke = e === void 0 ? !0 : e;
}
function vr(e) {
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
class Os {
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
      n = this.activeLink = new Os(ue, this), ue.deps ? (n.prevDep = ue.depsTail, ue.depsTail.nextDep = n, ue.depsTail = n) : ue.deps = ue.depsTail = n, cl(n);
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
    Fi();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Di();
    }
  }
}
function cl(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let i = t.deps; i; i = i.nextDep)
        cl(i);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const kn = /* @__PURE__ */ new WeakMap(), At = Symbol(
  ""
), bi = Symbol(
  ""
), cn = Symbol(
  ""
);
function Ae(e, t, n) {
  if (Ke && ue) {
    let i = kn.get(e);
    i || kn.set(e, i = /* @__PURE__ */ new Map());
    let r = i.get(n);
    r || (i.set(n, r = new Gn()), r.map = i, r.key = n), r.track();
  }
}
function rt(e, t, n, i, r, l) {
  const s = kn.get(e);
  if (!s) {
    un++;
    return;
  }
  const o = (a) => {
    a && a.trigger();
  };
  if (Fi(), t === "clear")
    s.forEach(o);
  else {
    const a = F(e), f = a && Ri(n);
    if (a && n === "length") {
      const u = Number(i);
      s.forEach((d, g) => {
        (g === "length" || g === cn || !ze(g) && g >= u) && o(d);
      });
    } else
      switch ((n !== void 0 || s.has(void 0)) && o(s.get(n)), f && o(s.get(cn)), t) {
        case "add":
          a ? f && o(s.get("length")) : (o(s.get(At)), Ot(e) && o(s.get(bi)));
          break;
        case "delete":
          a || (o(s.get(At)), Ot(e) && o(s.get(bi)));
          break;
        case "set":
          Ot(e) && o(s.get(At));
          break;
      }
  }
  Di();
}
function Vs(e, t) {
  const n = kn.get(e);
  return n && n.get(t);
}
function $t(e) {
  const t = X(e);
  return t === e ? t : (Ae(t, "iterate", cn), Be(e) ? t : t.map(ye));
}
function Jn(e) {
  return Ae(e = X(e), "iterate", cn), e;
}
const Ps = {
  __proto__: null,
  [Symbol.iterator]() {
    return si(this, Symbol.iterator, ye);
  },
  concat(...e) {
    return $t(this).concat(
      ...e.map((t) => F(t) ? $t(t) : t)
    );
  },
  entries() {
    return si(this, "entries", (e) => (e[1] = ye(e[1]), e));
  },
  every(e, t) {
    return nt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return nt(this, "filter", e, t, (n) => n.map(ye), arguments);
  },
  find(e, t) {
    return nt(this, "find", e, t, ye, arguments);
  },
  findIndex(e, t) {
    return nt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return nt(this, "findLast", e, t, ye, arguments);
  },
  findLastIndex(e, t) {
    return nt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return nt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return oi(this, "includes", e);
  },
  indexOf(...e) {
    return oi(this, "indexOf", e);
  },
  join(e) {
    return $t(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return oi(this, "lastIndexOf", e);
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
    return gr(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return gr(this, "reduceRight", e, t);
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
    return si(this, "values", ye);
  }
};
function si(e, t, n) {
  const i = Jn(e), r = i[t]();
  return i !== e && !Be(e) && (r._next = r.next, r.next = () => {
    const l = r._next();
    return l.done || (l.value = n(l.value)), l;
  }), r;
}
const Rs = Array.prototype;
function nt(e, t, n, i, r, l) {
  const s = Jn(e), o = s !== e && !Be(e), a = s[t];
  if (a !== Rs[t]) {
    const d = a.apply(e, l);
    return o ? ye(d) : d;
  }
  let f = n;
  s !== e && (o ? f = function(d, g) {
    return n.call(this, ye(d), g, e);
  } : n.length > 2 && (f = function(d, g) {
    return n.call(this, d, g, e);
  }));
  const u = a.call(s, f, i);
  return o && r ? r(u) : u;
}
function gr(e, t, n, i) {
  const r = Jn(e);
  let l = n;
  return r !== e && (Be(e) ? n.length > 3 && (l = function(s, o, a) {
    return n.call(this, s, o, a, e);
  }) : l = function(s, o, a) {
    return n.call(this, s, ye(o), a, e);
  }), r[t](l, ...i);
}
function oi(e, t, n) {
  const i = X(e);
  Ae(i, "iterate", cn);
  const r = i[t](...n);
  return (r === -1 || r === !1) && Ui(n[0]) ? (n[0] = X(n[0]), i[t](...n)) : r;
}
function zt(e, t, n = []) {
  at(), Fi();
  const i = X(e)[t].apply(e, n);
  return Di(), ut(), i;
}
const Ns = /* @__PURE__ */ Oi("__proto__,__v_isRef,__isVue"), fl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ze)
);
function qs(e) {
  ze(e) || (e = String(e));
  const t = X(this);
  return Ae(t, "has", e), t.hasOwnProperty(e);
}
class dl {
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
      return i === (r ? l ? Ws : vl : l ? ml : pl).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(i) ? t : void 0;
    const s = F(t);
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
      xe(t) ? t : i
    );
    if ((ze(n) ? fl.has(n) : Ns(n)) || (r || Ae(t, "get", n), l))
      return o;
    if (xe(o)) {
      const a = s && Ri(n) ? o : o.value;
      return r && se(a) ? _i(a) : a;
    }
    return se(o) ? r ? _i(o) : Li(o) : o;
  }
}
class hl extends dl {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, i, r) {
    let l = t[n];
    if (!this._isShallow) {
      const a = bt(l);
      if (!Be(i) && !bt(i) && (l = X(l), i = X(i)), !F(t) && xe(l) && !xe(i))
        return a || (l.value = i), !0;
    }
    const s = F(t) && Ri(n) ? Number(n) < t.length : Q(t, n), o = Reflect.set(
      t,
      n,
      i,
      xe(t) ? t : r
    );
    return t === X(r) && (s ? Ve(i, l) && rt(t, "set", n, i) : rt(t, "add", n, i)), o;
  }
  deleteProperty(t, n) {
    const i = Q(t, n);
    t[n];
    const r = Reflect.deleteProperty(t, n);
    return r && i && rt(t, "delete", n, void 0), r;
  }
  has(t, n) {
    const i = Reflect.has(t, n);
    return (!ze(n) || !fl.has(n)) && Ae(t, "has", n), i;
  }
  ownKeys(t) {
    return Ae(
      t,
      "iterate",
      F(t) ? "length" : At
    ), Reflect.ownKeys(t);
  }
}
class Fs extends dl {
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
const Ds = /* @__PURE__ */ new hl(), Bs = /* @__PURE__ */ new Fs(), js = /* @__PURE__ */ new hl(!0);
const yi = (e) => e, Sn = (e) => Reflect.getPrototypeOf(e);
function Ls(e, t, n) {
  return function(...i) {
    const r = this.__v_raw, l = X(r), s = Ot(l), o = e === "entries" || e === Symbol.iterator && s, a = e === "keys" && s, f = r[e](...i), u = n ? yi : t ? On : ye;
    return !t && Ae(
      l,
      "iterate",
      a ? bi : At
    ), {
      // iterator protocol
      next() {
        const { value: d, done: g } = f.next();
        return g ? { value: d, done: g } : {
          value: o ? [u(d[0]), u(d[1])] : u(d),
          done: g
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function wn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Hs(e, t) {
  const n = {
    get(r) {
      const l = this.__v_raw, s = X(l), o = X(r);
      e || (Ve(r, o) && Ae(s, "get", r), Ae(s, "get", o));
      const { has: a } = Sn(s), f = t ? yi : e ? On : ye;
      if (a.call(s, r))
        return f(l.get(r));
      if (a.call(s, o))
        return f(l.get(o));
      l !== s && l.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && Ae(X(r), "iterate", At), r.size;
    },
    has(r) {
      const l = this.__v_raw, s = X(l), o = X(r);
      return e || (Ve(r, o) && Ae(s, "has", r), Ae(s, "has", o)), r === o ? l.has(r) : l.has(r) || l.has(o);
    },
    forEach(r, l) {
      const s = this, o = s.__v_raw, a = X(o), f = t ? yi : e ? On : ye;
      return !e && Ae(a, "iterate", At), o.forEach((u, d) => r.call(l, f(u), f(d), s));
    }
  };
  return we(
    n,
    e ? {
      add: wn("add"),
      set: wn("set"),
      delete: wn("delete"),
      clear: wn("clear")
    } : {
      add(r) {
        !t && !Be(r) && !bt(r) && (r = X(r));
        const l = X(this);
        return Sn(l).has.call(l, r) || (l.add(r), rt(l, "add", r, r)), this;
      },
      set(r, l) {
        !t && !Be(l) && !bt(l) && (l = X(l));
        const s = X(this), { has: o, get: a } = Sn(s);
        let f = o.call(s, r);
        f || (r = X(r), f = o.call(s, r));
        const u = a.call(s, r);
        return s.set(r, l), f ? Ve(l, u) && rt(s, "set", r, l) : rt(s, "add", r, l), this;
      },
      delete(r) {
        const l = X(this), { has: s, get: o } = Sn(l);
        let a = s.call(l, r);
        a || (r = X(r), a = s.call(l, r)), o && o.call(l, r);
        const f = l.delete(r);
        return a && rt(l, "delete", r, void 0), f;
      },
      clear() {
        const r = X(this), l = r.size !== 0, s = r.clear();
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
function ji(e, t) {
  const n = Hs(e, t);
  return (i, r, l) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? i : Reflect.get(
    Q(n, r) && r in i ? n : i,
    r,
    l
  );
}
const Us = {
  get: /* @__PURE__ */ ji(!1, !1)
}, Ks = {
  get: /* @__PURE__ */ ji(!1, !0)
}, zs = {
  get: /* @__PURE__ */ ji(!0, !1)
};
const pl = /* @__PURE__ */ new WeakMap(), ml = /* @__PURE__ */ new WeakMap(), vl = /* @__PURE__ */ new WeakMap(), Ws = /* @__PURE__ */ new WeakMap();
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
function Li(e) {
  return bt(e) ? e : Hi(
    e,
    !1,
    Ds,
    Us,
    pl
  );
}
function Ys(e) {
  return Hi(
    e,
    !1,
    js,
    Ks,
    ml
  );
}
function _i(e) {
  return Hi(
    e,
    !0,
    Bs,
    zs,
    vl
  );
}
function Hi(e, t, n, i, r) {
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
function Vt(e) {
  return bt(e) ? Vt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function bt(e) {
  return !!(e && e.__v_isReadonly);
}
function Be(e) {
  return !!(e && e.__v_isShallow);
}
function Ui(e) {
  return e ? !!e.__v_raw : !1;
}
function X(e) {
  const t = e && e.__v_raw;
  return t ? X(t) : e;
}
function Xs(e) {
  return !Q(e, "__v_skip") && Object.isExtensible(e) && Qr(e, "__v_skip", !0), e;
}
const ye = (e) => se(e) ? Li(e) : e, On = (e) => se(e) ? _i(e) : e;
function xe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function J(e) {
  return bl(e, !1);
}
function gl(e) {
  return bl(e, !0);
}
function bl(e, t) {
  return xe(e) ? e : new Zs(e, t);
}
class Zs {
  constructor(t, n) {
    this.dep = new Gn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : X(t), this._value = n ? t : ye(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, i = this.__v_isShallow || Be(t) || bt(t);
    t = i ? t : X(t), Ve(t, n) && (this._rawValue = t, this._value = i ? t : ye(t), this.dep.trigger());
  }
}
function Qs(e) {
  e.dep && e.dep.trigger();
}
function M(e) {
  return xe(e) ? e.value : e;
}
function yl(e) {
  return z(e) ? e() : M(e);
}
const eo = {
  get: (e, t, n) => t === "__v_raw" ? e : M(Reflect.get(e, t, n)),
  set: (e, t, n, i) => {
    const r = e[t];
    return xe(r) && !xe(n) ? (r.value = n, !0) : Reflect.set(e, t, n, i);
  }
};
function _l(e) {
  return Vt(e) ? e : new Proxy(e, eo);
}
class to {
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
function no(e) {
  return new to(e);
}
function Ki(e) {
  const t = F(e) ? new Array(e.length) : {};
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
    return Vs(X(this._object), this._key);
  }
}
function ro(e, t, n) {
  const i = e[t];
  return xe(i) ? i : new io(e, t, n);
}
class lo {
  constructor(t, n, i) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Gn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = un - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = i;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ue !== this)
      return ll(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return al(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function so(e, t, n = !1) {
  let i, r;
  return z(e) ? i = e : (i = e.get, r = e.set), new lo(i, r, n);
}
const Cn = {}, Vn = /* @__PURE__ */ new WeakMap();
let Et;
function oo(e, t = !1, n = Et) {
  if (n) {
    let i = Vn.get(n);
    i || Vn.set(n, i = []), i.push(e);
  }
}
function ao(e, t, n = Z) {
  const { immediate: i, deep: r, once: l, scheduler: s, augmentJob: o, call: a } = n, f = (w) => r ? w : Be(w) || r === !1 || r === 0 ? lt(w, 1) : lt(w);
  let u, d, g, b, v = !1, k = !1;
  if (xe(e) ? (d = () => e.value, v = Be(e)) : Vt(e) ? (d = () => f(e), v = !0) : F(e) ? (k = !0, v = e.some((w) => Vt(w) || Be(w)), d = () => e.map((w) => {
    if (xe(w))
      return w.value;
    if (Vt(w))
      return f(w);
    if (z(w))
      return a ? a(w, 2) : w();
  })) : z(e) ? t ? d = a ? () => a(e, 2) : e : d = () => {
    if (g) {
      at();
      try {
        g();
      } finally {
        ut();
      }
    }
    const w = Et;
    Et = u;
    try {
      return a ? a(e, 3, [b]) : e(b);
    } finally {
      Et = w;
    }
  } : d = Qe, t && r) {
    const w = d, L = r === !0 ? 1 / 0 : r;
    d = () => lt(w(), L);
  }
  const q = Ts(), I = () => {
    u.stop(), q && q.active && Pi(q.effects, u);
  };
  if (l && t) {
    const w = t;
    t = (...L) => {
      w(...L), I();
    };
  }
  let $ = k ? new Array(e.length).fill(Cn) : Cn;
  const V = (w) => {
    if (!(!(u.flags & 1) || !u.dirty && !w))
      if (t) {
        const L = u.run();
        if (r || v || (k ? L.some((le, ee) => Ve(le, $[ee])) : Ve(L, $))) {
          g && g();
          const le = Et;
          Et = u;
          try {
            const ee = [
              L,
              // pass undefined as the old value when it's changed for the first time
              $ === Cn ? void 0 : k && $[0] === Cn ? [] : $,
              b
            ];
            $ = L, a ? a(t, 3, ee) : (
              // @ts-expect-error
              t(...ee)
            );
          } finally {
            Et = le;
          }
        }
      } else
        u.run();
  };
  return o && o(V), u = new il(d), u.scheduler = s ? () => s(V, !1) : V, b = (w) => oo(w, !1, u), g = u.onStop = () => {
    const w = Vn.get(u);
    if (w) {
      if (a)
        a(w, 4);
      else
        for (const L of w) L();
      Vn.delete(u);
    }
  }, t ? i ? V(!0) : $ = u.run() : s ? s(V.bind(null, !0), !0) : u.run(), I.pause = u.pause.bind(u), I.resume = u.resume.bind(u), I.stop = I, I;
}
function lt(e, t = 1 / 0, n) {
  if (t <= 0 || !se(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, xe(e))
    lt(e.value, t, n);
  else if (F(e))
    for (let i = 0; i < e.length; i++)
      lt(e[i], t, n);
  else if (Bt(e) || Ot(e))
    e.forEach((i) => {
      lt(i, t, n);
    });
  else if (Zr(e)) {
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
function bn(e, t, n, i) {
  try {
    return i ? e(...i) : e();
  } catch (r) {
    Yn(r, t, n);
  }
}
function et(e, t, n, i) {
  if (z(e)) {
    const r = bn(e, t, n, i);
    return r && Yr(r) && r.catch((l) => {
      Yn(l, t, n);
    }), r;
  }
  if (F(e)) {
    const r = [];
    for (let l = 0; l < e.length; l++)
      r.push(et(e[l], t, n, i));
    return r;
  }
}
function Yn(e, t, n, i = !0) {
  const r = t ? t.vnode : null, { errorHandler: l, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Z;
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
      at(), bn(l, null, 10, [
        e,
        a,
        f
      ]), ut();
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
const $e = [];
let Xe = -1;
const Pt = [];
let mt = null, Tt = 0;
const xl = /* @__PURE__ */ Promise.resolve();
let Pn = null;
function _t(e) {
  const t = Pn || xl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function co(e) {
  let t = Xe + 1, n = $e.length;
  for (; t < n; ) {
    const i = t + n >>> 1, r = $e[i], l = fn(r);
    l < e || l === e && r.flags & 2 ? t = i + 1 : n = i;
  }
  return t;
}
function zi(e) {
  if (!(e.flags & 1)) {
    const t = fn(e), n = $e[$e.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= fn(n) ? $e.push(e) : $e.splice(co(t), 0, e), e.flags |= 1, Sl();
  }
}
function Sl() {
  Pn || (Pn = xl.then(Cl));
}
function fo(e) {
  F(e) ? Pt.push(...e) : mt && e.id === -1 ? mt.splice(Tt + 1, 0, e) : e.flags & 1 || (Pt.push(e), e.flags |= 1), Sl();
}
function br(e, t, n = Xe + 1) {
  for (; n < $e.length; n++) {
    const i = $e[n];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid)
        continue;
      $e.splice(n, 1), n--, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function wl(e) {
  if (Pt.length) {
    const t = [...new Set(Pt)].sort(
      (n, i) => fn(n) - fn(i)
    );
    if (Pt.length = 0, mt) {
      mt.push(...t);
      return;
    }
    for (mt = t, Tt = 0; Tt < mt.length; Tt++) {
      const n = mt[Tt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    mt = null, Tt = 0;
  }
}
const fn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Cl(e) {
  try {
    for (Xe = 0; Xe < $e.length; Xe++) {
      const t = $e[Xe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), bn(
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
    Xe = -1, $e.length = 0, wl(), Pn = null, ($e.length || Pt.length) && Cl();
  }
}
let _e = null, El = null;
function Rn(e) {
  const t = _e;
  return _e = e, El = e && e.type.__scopeId || null, t;
}
function me(e, t = _e, n) {
  if (!t || e._n)
    return e;
  const i = (...r) => {
    i._d && jn(-1);
    const l = Rn(t);
    let s;
    try {
      s = e(...r);
    } finally {
      Rn(l), i._d && jn(1);
    }
    return s;
  };
  return i._n = !0, i._c = !0, i._d = !0, i;
}
function Yt(e, t) {
  if (_e === null)
    return e;
  const n = ti(_e), i = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [l, s, o, a = Z] = t[r];
    l && (z(l) && (l = {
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
function wt(e, t, n, i) {
  const r = e.dirs, l = t && t.dirs;
  for (let s = 0; s < r.length; s++) {
    const o = r[s];
    l && (o.oldValue = l[s].value);
    let a = o.dir[i];
    a && (at(), et(a, n, 8, [
      e.el,
      o,
      e,
      t
    ]), ut());
  }
}
const ho = Symbol("_vte"), po = (e) => e.__isTeleport, mo = Symbol("_leaveCb");
function Wi(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Wi(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Le(e, t) {
  return z(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    we({ name: e.name }, t, { setup: e })
  ) : e;
}
function Gi() {
  const e = dt();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Al(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Nn = /* @__PURE__ */ new WeakMap();
function tn(e, t, n, i, r = !1) {
  if (F(e)) {
    e.forEach(
      (v, k) => tn(
        v,
        t && (F(t) ? t[k] : t),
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
  const l = i.shapeFlag & 4 ? ti(i.component) : i.el, s = r ? null : l, { i: o, r: a } = e, f = t && t.r, u = o.refs === Z ? o.refs = {} : o.refs, d = o.setupState, g = X(d), b = d === Z ? Jr : (v) => Q(g, v);
  if (f != null && f !== a) {
    if (yr(t), he(f))
      u[f] = null, b(f) && (d[f] = null);
    else if (xe(f)) {
      f.value = null;
      const v = t;
      v.k && (u[v.k] = null);
    }
  }
  if (z(a))
    bn(a, o, 12, [s, u]);
  else {
    const v = he(a), k = xe(a);
    if (v || k) {
      const q = () => {
        if (e.f) {
          const I = v ? b(a) ? d[a] : u[a] : a.value;
          if (r)
            F(I) && Pi(I, l);
          else if (F(I))
            I.includes(l) || I.push(l);
          else if (v)
            u[a] = [l], b(a) && (d[a] = u[a]);
          else {
            const $ = [l];
            a.value = $, e.k && (u[e.k] = $);
          }
        } else v ? (u[a] = s, b(a) && (d[a] = s)) : k && (a.value = s, e.k && (u[e.k] = s));
      };
      if (s) {
        const I = () => {
          q(), Nn.delete(e);
        };
        I.id = -1, Nn.set(e, I), qe(I, n);
      } else
        yr(e), q();
    }
  }
}
function yr(e) {
  const t = Nn.get(e);
  t && (t.flags |= 8, Nn.delete(e));
}
Wn().requestIdleCallback;
Wn().cancelIdleCallback;
const Rt = (e) => !!e.type.__asyncLoader, Il = (e) => e.type.__isKeepAlive;
function vo(e, t) {
  Ml(e, "a", t);
}
function go(e, t) {
  Ml(e, "da", t);
}
function Ml(e, t, n = Ie) {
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
      Il(r.parent.vnode) && bo(i, t, n, r), r = r.parent;
  }
}
function bo(e, t, n, i) {
  const r = Xn(
    t,
    e,
    i,
    !0
    /* prepend */
  );
  yn(() => {
    Pi(i[t], r);
  }, n);
}
function Xn(e, t, n = Ie, i = !1) {
  if (n) {
    const r = n[e] || (n[e] = []), l = t.__weh || (t.__weh = (...s) => {
      at();
      const o = _n(n), a = et(t, n, e, s);
      return o(), ut(), a;
    });
    return i ? r.unshift(l) : r.push(l), l;
  }
}
const ft = (e) => (t, n = Ie) => {
  (!mn || e === "sp") && Xn(e, (...i) => t(...i), n);
}, yo = ft("bm"), dn = ft("m"), _o = ft(
  "bu"
), qn = ft("u"), xi = ft(
  "bum"
), yn = ft("um"), xo = ft(
  "sp"
), So = ft("rtg"), wo = ft("rtc");
function Co(e, t = Ie) {
  Xn("ec", e, t);
}
const Eo = "components", $l = Symbol.for("v-ndc");
function Ao(e) {
  return he(e) ? Io(Eo, e, !1) || e : e || $l;
}
function Io(e, t, n = !0, i = !1) {
  const r = _e || Ie;
  if (r) {
    const l = r.type;
    {
      const o = pa(
        l,
        !1
      );
      if (o && (o === t || o === De(t) || o === zn(De(t))))
        return l;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      _r(r[e] || l[e], t) || // global registration
      _r(r.appContext[e], t)
    );
    return !s && i ? l : s;
  }
}
function _r(e, t) {
  return e && (e[t] || e[De(t)] || e[zn(De(t))]);
}
function Nt(e, t, n, i) {
  let r;
  const l = n, s = F(e);
  if (s || he(e)) {
    const o = s && Vt(e);
    let a = !1, f = !1;
    o && (a = !Be(e), f = bt(e), e = Jn(e)), r = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      r[u] = t(
        a ? f ? On(ye(e[u])) : ye(e[u]) : e[u],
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
  if (_e.ce || _e.parent && Rt(_e.parent) && _e.parent.ce) {
    const f = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), N(), de(
      fe,
      null,
      [ne("slot", n, i)],
      f ? -2 : 64
    );
  }
  let l = e[t];
  l && l._c && (l._d = !1), N();
  const s = l && Tl(l(n)), o = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, a = de(
    fe,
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
  return e.some((t) => pn(t) ? !(t.type === tt || t.type === fe && !Tl(t.children)) : !0) ? e : null;
}
const Si = (e) => e ? Zl(e) ? ti(e) : Si(e.parent) : null, nn = (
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
    $options: (e) => Ol(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      zi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = _t.bind(e.proxy)),
    $watch: (e) => Xo.bind(e)
  })
), ai = (e, t) => e !== Z && !e.__isScriptSetup && Q(e, t), Mo = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: i, data: r, props: l, accessCache: s, type: o, appContext: a } = e;
    let f;
    if (t[0] !== "$") {
      const b = s[t];
      if (b !== void 0)
        switch (b) {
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
        if (ai(i, t))
          return s[t] = 1, i[t];
        if (r !== Z && Q(r, t))
          return s[t] = 2, r[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (f = e.propsOptions[0]) && Q(f, t)
        )
          return s[t] = 3, l[t];
        if (n !== Z && Q(n, t))
          return s[t] = 4, n[t];
        wi && (s[t] = 0);
      }
    }
    const u = nn[t];
    let d, g;
    if (u)
      return t === "$attrs" && Ae(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = o.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== Z && Q(n, t))
      return s[t] = 4, n[t];
    if (
      // global properties
      g = a.config.globalProperties, Q(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, n) {
    const { data: i, setupState: r, ctx: l } = e;
    return ai(r, t) ? (r[t] = n, !0) : i !== Z && Q(i, t) ? (i[t] = n, !0) : Q(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (l[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: r, propsOptions: l, type: s }
  }, o) {
    let a, f;
    return !!(n[o] || e !== Z && o[0] !== "$" && Q(e, o) || ai(t, o) || (a = l[0]) && Q(a, o) || Q(i, o) || Q(nn, o) || Q(r.config.globalProperties, o) || (f = s.__cssModules) && f[o]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Q(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function $o() {
  return To().attrs;
}
function To(e) {
  const t = dt();
  return t.setupContext || (t.setupContext = es(t));
}
function Fn(e) {
  return F(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Dn(e, t) {
  return !e || !t ? e || t : F(e) && F(t) ? e.concat(t) : we({}, Fn(e), Fn(t));
}
let wi = !0;
function ko(e) {
  const t = Ol(e), n = e.proxy, i = e.ctx;
  wi = !1, t.beforeCreate && xr(t.beforeCreate, e, "bc");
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
    mounted: g,
    beforeUpdate: b,
    updated: v,
    activated: k,
    deactivated: q,
    beforeDestroy: I,
    beforeUnmount: $,
    destroyed: V,
    unmounted: w,
    render: L,
    renderTracked: le,
    renderTriggered: ee,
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
  if (f && Oo(f, i, null), s)
    for (const p in s) {
      const _ = s[p];
      z(_) && (i[p] = _.bind(n));
    }
  if (r) {
    const p = r.call(n, n);
    se(p) && (e.data = Li(p));
  }
  if (wi = !0, l)
    for (const p in l) {
      const _ = l[p], D = z(_) ? _.bind(n, n) : z(_.get) ? _.get.bind(n, n) : Qe, G = !z(_) && z(_.set) ? _.set.bind(n) : Qe, pe = W({
        get: D,
        set: G
      });
      Object.defineProperty(i, p, {
        enumerable: !0,
        configurable: !0,
        get: () => pe.value,
        set: (ve) => pe.value = ve
      });
    }
  if (o)
    for (const p in o)
      kl(o[p], i, n, p);
  if (a) {
    const p = z(a) ? a.call(n) : a;
    Reflect.ownKeys(p).forEach((_) => {
      Pl(_, p[_]);
    });
  }
  u && xr(u, e, "c");
  function y(p, _) {
    F(_) ? _.forEach((D) => p(D.bind(n))) : _ && p(_.bind(n));
  }
  if (y(yo, d), y(dn, g), y(_o, b), y(qn, v), y(vo, k), y(go, q), y(Co, U), y(wo, le), y(So, ee), y(xi, $), y(yn, w), y(xo, ie), F(oe))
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
  L && e.render === Qe && (e.render = L), be != null && (e.inheritAttrs = be), Ce && (e.components = Ce), Ee && (e.directives = Ee), ie && Al(e);
}
function Oo(e, t, n = Qe) {
  F(e) && (e = Ci(e));
  for (const i in e) {
    const r = e[i];
    let l;
    se(r) ? "default" in r ? l = rn(
      r.from || i,
      r.default,
      !0
    ) : l = rn(r.from || i) : l = rn(r), xe(l) ? Object.defineProperty(t, i, {
      enumerable: !0,
      configurable: !0,
      get: () => l.value,
      set: (s) => l.value = s
    }) : t[i] = l;
  }
}
function xr(e, t, n) {
  et(
    F(e) ? e.map((i) => i.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function kl(e, t, n, i) {
  let r = i.includes(".") ? zl(n, i) : () => n[i];
  if (he(e)) {
    const l = t[e];
    z(l) && ge(r, l);
  } else if (z(e))
    ge(r, e.bind(n));
  else if (se(e))
    if (F(e))
      e.forEach((l) => kl(l, t, n, i));
    else {
      const l = z(e.handler) ? e.handler.bind(n) : t[e.handler];
      z(l) && ge(r, l, e);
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
    (f) => Bn(a, f, s, !0)
  ), Bn(a, t, s)), se(t) && l.set(t, a), a;
}
function Bn(e, t, n, i = !1) {
  const { mixins: r, extends: l } = t;
  l && Bn(e, l, n, !0), r && r.forEach(
    (s) => Bn(e, s, n, !0)
  );
  for (const s in t)
    if (!(i && s === "expose")) {
      const o = Vo[s] || n && n[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const Vo = {
  data: Sr,
  props: wr,
  emits: wr,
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
  watch: Ro,
  // provide / inject
  provide: Sr,
  inject: Po
};
function Sr(e, t) {
  return t ? e ? function() {
    return we(
      z(e) ? e.call(this, this) : e,
      z(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Po(e, t) {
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
function wr(e, t) {
  return e ? F(e) && F(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : we(
    /* @__PURE__ */ Object.create(null),
    Fn(e),
    Fn(t ?? {})
  ) : t;
}
function Ro(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = we(/* @__PURE__ */ Object.create(null), e);
  for (const i in t)
    n[i] = Me(e[i], t[i]);
  return n;
}
function Vl() {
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
let No = 0;
function qo(e, t) {
  return function(i, r = null) {
    z(i) || (i = we({}, i)), r != null && !se(r) && (r = null);
    const l = Vl(), s = /* @__PURE__ */ new WeakSet(), o = [];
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
        return s.has(u) || (u && z(u.install) ? (s.add(u), u.install(f, ...d)) : z(u) && (s.add(u), u(f, ...d))), f;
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
      mount(u, d, g) {
        if (!a) {
          const b = f._ceVNode || ne(i, r);
          return b.appContext = l, g === !0 ? g = "svg" : g === !1 && (g = void 0), e(b, u, g), a = !0, f._container = u, u.__vue_app__ = f, ti(b.component);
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
function Pl(e, t) {
  if (Ie) {
    let n = Ie.provides;
    const i = Ie.parent && Ie.parent.provides;
    i === n && (n = Ie.provides = Object.create(i)), n[e] = t;
  }
}
function rn(e, t, n = !1) {
  const i = dt();
  if (i || qt) {
    let r = qt ? qt._context.provides : i ? i.parent == null || i.ce ? i.vnode.appContext && i.vnode.appContext.provides : i.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return n && z(t) ? t.call(i && i.proxy) : t;
  }
}
const Rl = {}, Nl = () => Object.create(Rl), ql = (e) => Object.getPrototypeOf(e) === Rl;
function Fo(e, t, n, i = !1) {
  const r = {}, l = Nl();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Fl(e, t, r, l);
  for (const s in e.propsOptions[0])
    s in r || (r[s] = void 0);
  n ? e.props = i ? r : Ys(r) : e.type.props ? e.props = r : e.props = l, e.attrs = l;
}
function Do(e, t, n, i) {
  const {
    props: r,
    attrs: l,
    vnode: { patchFlag: s }
  } = e, o = X(r), [a] = e.propsOptions;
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
        let g = u[d];
        if (Qn(e.emitsOptions, g))
          continue;
        const b = t[g];
        if (a)
          if (Q(l, g))
            b !== l[g] && (l[g] = b, f = !0);
          else {
            const v = De(g);
            r[v] = Ei(
              a,
              o,
              v,
              b,
              e,
              !1
            );
          }
        else
          b !== l[g] && (l[g] = b, f = !0);
      }
    }
  } else {
    Fl(e, t, r, l) && (f = !0);
    let u;
    for (const d in o)
      (!t || // for camelCase
      !Q(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = ct(d)) === d || !Q(t, u))) && (a ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (r[d] = Ei(
        a,
        o,
        d,
        void 0,
        e,
        !0
      )) : delete r[d]);
    if (l !== o)
      for (const d in l)
        (!t || !Q(t, d)) && (delete l[d], f = !0);
  }
  f && rt(e.attrs, "set", "");
}
function Fl(e, t, n, i) {
  const [r, l] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let a in t) {
      if (Zt(a))
        continue;
      const f = t[a];
      let u;
      r && Q(r, u = De(a)) ? !l || !l.includes(u) ? n[u] = f : (o || (o = {}))[u] = f : Qn(e.emitsOptions, a) || (!(a in i) || f !== i[a]) && (i[a] = f, s = !0);
    }
  if (l) {
    const a = X(n), f = o || Z;
    for (let u = 0; u < l.length; u++) {
      const d = l[u];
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
  return s;
}
function Ei(e, t, n, i, r, l) {
  const s = e[n];
  if (s != null) {
    const o = Q(s, "default");
    if (o && i === void 0) {
      const a = s.default;
      if (s.type !== Function && !s.skipFactory && z(a)) {
        const { propsDefaults: f } = r;
        if (n in f)
          i = f[n];
        else {
          const u = _n(r);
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
    ] && (i === "" || i === ct(n)) && (i = !0));
  }
  return i;
}
const Bo = /* @__PURE__ */ new WeakMap();
function Dl(e, t, n = !1) {
  const i = n ? Bo : t.propsCache, r = i.get(e);
  if (r)
    return r;
  const l = e.props, s = {}, o = [];
  let a = !1;
  if (!z(e)) {
    const u = (d) => {
      a = !0;
      const [g, b] = Dl(d, t, !0);
      we(s, g), b && o.push(...b);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!l && !a)
    return se(e) && i.set(e, kt), kt;
  if (F(l))
    for (let u = 0; u < l.length; u++) {
      const d = De(l[u]);
      Cr(d) && (s[d] = Z);
    }
  else if (l)
    for (const u in l) {
      const d = De(u);
      if (Cr(d)) {
        const g = l[u], b = s[d] = F(g) || z(g) ? { type: g } : we({}, g), v = b.type;
        let k = !1, q = !0;
        if (F(v))
          for (let I = 0; I < v.length; ++I) {
            const $ = v[I], V = z($) && $.name;
            if (V === "Boolean") {
              k = !0;
              break;
            } else V === "String" && (q = !1);
          }
        else
          k = z(v) && v.name === "Boolean";
        b[
          0
          /* shouldCast */
        ] = k, b[
          1
          /* shouldCastTrue */
        ] = q, (k || Q(b, "default")) && o.push(d);
      }
    }
  const f = [s, o];
  return se(e) && i.set(e, f), f;
}
function Cr(e) {
  return e[0] !== "$" && !Zt(e);
}
const Ji = (e) => e === "_" || e === "_ctx" || e === "$stable", Yi = (e) => F(e) ? e.map(Ze) : [Ze(e)], jo = (e, t, n) => {
  if (t._n)
    return t;
  const i = me((...r) => Yi(t(...r)), n);
  return i._c = !1, i;
}, Bl = (e, t, n) => {
  const i = e._ctx;
  for (const r in e) {
    if (Ji(r)) continue;
    const l = e[r];
    if (z(l))
      t[r] = jo(r, l, i);
    else if (l != null) {
      const s = Yi(l);
      t[r] = () => s;
    }
  }
}, jl = (e, t) => {
  const n = Yi(t);
  e.slots.default = () => n;
}, Ll = (e, t, n) => {
  for (const i in t)
    (n || !Ji(i)) && (e[i] = t[i]);
}, Lo = (e, t, n) => {
  const i = e.slots = Nl();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Ll(i, t, n), n && Qr(i, "_", r, !0)) : Bl(t, i);
  } else t && jl(e, t);
}, Ho = (e, t, n) => {
  const { vnode: i, slots: r } = e;
  let l = !0, s = Z;
  if (i.shapeFlag & 32) {
    const o = t._;
    o ? n && o === 1 ? l = !1 : Ll(r, t, n) : (l = !t.$stable, Bl(t, r)), s = t;
  } else t && (jl(e, t), s = { default: 1 });
  if (l)
    for (const o in r)
      !Ji(o) && s[o] == null && delete r[o];
}, qe = ra;
function Uo(e) {
  return Ko(e);
}
function Ko(e, t) {
  const n = Wn();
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
    nextSibling: g,
    setScopeId: b = Qe,
    insertStaticContent: v
  } = e, k = (c, h, m, C = null, x = null, S = null, P = void 0, O = null, T = !!h.dynamicChildren) => {
    if (c === h)
      return;
    c && !Wt(c, h) && (C = xn(c), ve(c, x, S, !0), c = null), h.patchFlag === -2 && (T = !1, h.dynamicChildren = null);
    const { type: E, ref: j, shapeFlag: R } = h;
    switch (E) {
      case ei:
        q(c, h, m, C);
        break;
      case tt:
        I(c, h, m, C);
        break;
      case ci:
        c == null && $(h, m, C, P);
        break;
      case fe:
        Ce(
          c,
          h,
          m,
          C,
          x,
          S,
          P,
          O,
          T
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
          O,
          T
        ) : R & 6 ? Ee(
          c,
          h,
          m,
          C,
          x,
          S,
          P,
          O,
          T
        ) : (R & 64 || R & 128) && E.process(
          c,
          h,
          m,
          C,
          x,
          S,
          P,
          O,
          T,
          Ht
        );
    }
    j != null && x ? tn(j, c && c.ref, S, h || c, !h) : j == null && c && c.ref != null && tn(c.ref, null, S, c, !0);
  }, q = (c, h, m, C) => {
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
  }, I = (c, h, m, C) => {
    c == null ? i(
      h.el = a(h.children || ""),
      m,
      C
    ) : h.el = c.el;
  }, $ = (c, h, m, C) => {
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
      x = g(c), i(c, m, C), c = x;
    i(h, m, C);
  }, w = ({ el: c, anchor: h }) => {
    let m;
    for (; c && c !== h; )
      m = g(c), r(c), c = m;
    r(h);
  }, L = (c, h, m, C, x, S, P, O, T) => {
    h.type === "svg" ? P = "svg" : h.type === "math" && (P = "mathml"), c == null ? le(
      h,
      m,
      C,
      x,
      S,
      P,
      O,
      T
    ) : ie(
      c,
      h,
      x,
      S,
      P,
      O,
      T
    );
  }, le = (c, h, m, C, x, S, P, O) => {
    let T, E;
    const { props: j, shapeFlag: R, transition: B, dirs: H } = c;
    if (T = c.el = s(
      c.type,
      S,
      j && j.is,
      j
    ), R & 8 ? u(T, c.children) : R & 16 && U(
      c.children,
      T,
      null,
      C,
      x,
      ui(c, S),
      P,
      O
    ), H && wt(c, null, C, "created"), ee(T, c, c.scopeId, P, C), j) {
      for (const ae in j)
        ae !== "value" && !Zt(ae) && l(T, ae, null, j[ae], S, C);
      "value" in j && l(T, "value", null, j.value, S), (E = j.onVnodeBeforeMount) && Ye(E, C, c);
    }
    H && wt(c, null, C, "beforeMount");
    const Y = zo(x, B);
    Y && B.beforeEnter(T), i(T, h, m), ((E = j && j.onVnodeMounted) || Y || H) && qe(() => {
      E && Ye(E, C, c), Y && B.enter(T), H && wt(c, null, C, "mounted");
    }, x);
  }, ee = (c, h, m, C, x) => {
    if (m && b(c, m), C)
      for (let S = 0; S < C.length; S++)
        b(c, C[S]);
    if (x) {
      let S = x.subTree;
      if (h === S || Jl(S.type) && (S.ssContent === h || S.ssFallback === h)) {
        const P = x.vnode;
        ee(
          c,
          P,
          P.scopeId,
          P.slotScopeIds,
          x.parent
        );
      }
    }
  }, U = (c, h, m, C, x, S, P, O, T = 0) => {
    for (let E = T; E < c.length; E++) {
      const j = c[E] = O ? vt(c[E]) : Ze(c[E]);
      k(
        null,
        j,
        h,
        m,
        C,
        x,
        S,
        P,
        O
      );
    }
  }, ie = (c, h, m, C, x, S, P) => {
    const O = h.el = c.el;
    let { patchFlag: T, dynamicChildren: E, dirs: j } = h;
    T |= c.patchFlag & 16;
    const R = c.props || Z, B = h.props || Z;
    let H;
    if (m && Ct(m, !1), (H = B.onVnodeBeforeUpdate) && Ye(H, m, h, c), j && wt(h, c, m, "beforeUpdate"), m && Ct(m, !0), (R.innerHTML && B.innerHTML == null || R.textContent && B.textContent == null) && u(O, ""), E ? oe(
      c.dynamicChildren,
      E,
      O,
      m,
      C,
      ui(h, x),
      S
    ) : P || _(
      c,
      h,
      O,
      null,
      m,
      C,
      ui(h, x),
      S,
      !1
    ), T > 0) {
      if (T & 16)
        be(O, R, B, m, x);
      else if (T & 2 && R.class !== B.class && l(O, "class", null, B.class, x), T & 4 && l(O, "style", R.style, B.style, x), T & 8) {
        const Y = h.dynamicProps;
        for (let ae = 0; ae < Y.length; ae++) {
          const te = Y[ae], Te = R[te], ke = B[te];
          (ke !== Te || te === "value") && l(O, te, Te, ke, x, m);
        }
      }
      T & 1 && c.children !== h.children && u(O, h.children);
    } else !P && E == null && be(O, R, B, m, x);
    ((H = B.onVnodeUpdated) || j) && qe(() => {
      H && Ye(H, m, h, c), j && wt(h, c, m, "updated");
    }, C);
  }, oe = (c, h, m, C, x, S, P) => {
    for (let O = 0; O < h.length; O++) {
      const T = c[O], E = h[O], j = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        T.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (T.type === fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Wt(T, E) || // - In the case of a component, it could contain anything.
        T.shapeFlag & 198) ? d(T.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          m
        )
      );
      k(
        T,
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
          !Zt(S) && !(S in m) && l(
            c,
            S,
            h[S],
            null,
            x,
            C
          );
      for (const S in m) {
        if (Zt(S)) continue;
        const P = m[S], O = h[S];
        P !== O && S !== "value" && l(c, S, O, P, x, C);
      }
      "value" in m && l(c, "value", h.value, m.value, x);
    }
  }, Ce = (c, h, m, C, x, S, P, O, T) => {
    const E = h.el = c ? c.el : o(""), j = h.anchor = c ? c.anchor : o("");
    let { patchFlag: R, dynamicChildren: B, slotScopeIds: H } = h;
    H && (O = O ? O.concat(H) : H), c == null ? (i(E, m, C), i(j, m, C), U(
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
      O,
      T
    )) : R > 0 && R & 64 && B && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (oe(
      c.dynamicChildren,
      B,
      m,
      x,
      S,
      P,
      O
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || x && h === x.subTree) && Hl(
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
      O,
      T
    );
  }, Ee = (c, h, m, C, x, S, P, O, T) => {
    h.slotScopeIds = O, c == null ? h.shapeFlag & 512 ? x.ctx.activate(
      h,
      m,
      C,
      P,
      T
    ) : He(
      h,
      m,
      C,
      x,
      S,
      P,
      T
    ) : A(c, h, T);
  }, He = (c, h, m, C, x, S, P) => {
    const O = c.component = ca(
      c,
      C,
      x
    );
    if (Il(c) && (O.ctx.renderer = Ht), fa(O, !1, P), O.asyncDep) {
      if (x && x.registerDep(O, y, P), !c.el) {
        const T = O.subTree = ne(tt);
        I(null, T, h, m), c.placeholder = T.el;
      }
    } else
      y(
        O,
        c,
        h,
        m,
        x,
        S,
        P
      );
  }, A = (c, h, m) => {
    const C = h.component = c.component;
    if (na(c, h, m))
      if (C.asyncDep && !C.asyncResolved) {
        p(C, h, m);
        return;
      } else
        C.next = h, C.update();
    else
      h.el = c.el, C.vnode = h;
  }, y = (c, h, m, C, x, S, P) => {
    const O = () => {
      if (c.isMounted) {
        let { next: R, bu: B, u: H, parent: Y, vnode: ae } = c;
        {
          const Ge = Ul(c);
          if (Ge) {
            R && (R.el = ae.el, p(c, R, P)), Ge.asyncDep.then(() => {
              c.isUnmounted || O();
            });
            return;
          }
        }
        let te = R, Te;
        Ct(c, !1), R ? (R.el = ae.el, p(c, R, P)) : R = ae, B && In(B), (Te = R.props && R.props.onVnodeBeforeUpdate) && Ye(Te, Y, R, ae), Ct(c, !0);
        const ke = Ar(c), We = c.subTree;
        c.subTree = ke, k(
          We,
          ke,
          // parent may have changed if it's in a teleport
          d(We.el),
          // anchor may have changed if it's in a fragment
          xn(We),
          c,
          x,
          S
        ), R.el = ke.el, te === null && ia(c, ke.el), H && qe(H, x), (Te = R.props && R.props.onVnodeUpdated) && qe(
          () => Ye(Te, Y, R, ae),
          x
        );
      } else {
        let R;
        const { el: B, props: H } = h, { bm: Y, m: ae, parent: te, root: Te, type: ke } = c, We = Rt(h);
        Ct(c, !1), Y && In(Y), !We && (R = H && H.onVnodeBeforeMount) && Ye(R, te, h), Ct(c, !0);
        {
          Te.ce && // @ts-expect-error _def is private
          Te.ce._def.shadowRoot !== !1 && Te.ce._injectChildStyle(ke);
          const Ge = c.subTree = Ar(c);
          k(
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
            () => Ye(R, te, Ge),
            x
          );
        }
        (h.shapeFlag & 256 || te && Rt(te.vnode) && te.vnode.shapeFlag & 256) && c.a && qe(c.a, x), c.isMounted = !0, h = m = C = null;
      }
    };
    c.scope.on();
    const T = c.effect = new il(O);
    c.scope.off();
    const E = c.update = T.run.bind(T), j = c.job = T.runIfDirty.bind(T);
    j.i = c, j.id = c.uid, T.scheduler = () => zi(j), Ct(c, !0), E();
  }, p = (c, h, m) => {
    h.component = c;
    const C = c.vnode.props;
    c.vnode = h, c.next = null, Do(c, h.props, C, m), Ho(c, h.children, m), at(), br(c), ut();
  }, _ = (c, h, m, C, x, S, P, O, T = !1) => {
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
          O,
          T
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
          O,
          T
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
      O,
      T
    ) : St(E, x, S, !0) : (j & 8 && u(m, ""), H & 16 && U(
      R,
      m,
      C,
      x,
      S,
      P,
      O,
      T
    ));
  }, D = (c, h, m, C, x, S, P, O, T) => {
    c = c || kt, h = h || kt;
    const E = c.length, j = h.length, R = Math.min(E, j);
    let B;
    for (B = 0; B < R; B++) {
      const H = h[B] = T ? vt(h[B]) : Ze(h[B]);
      k(
        c[B],
        H,
        m,
        null,
        x,
        S,
        P,
        O,
        T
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
      O,
      T,
      R
    );
  }, G = (c, h, m, C, x, S, P, O, T) => {
    let E = 0;
    const j = h.length;
    let R = c.length - 1, B = j - 1;
    for (; E <= R && E <= B; ) {
      const H = c[E], Y = h[E] = T ? vt(h[E]) : Ze(h[E]);
      if (Wt(H, Y))
        k(
          H,
          Y,
          m,
          null,
          x,
          S,
          P,
          O,
          T
        );
      else
        break;
      E++;
    }
    for (; E <= R && E <= B; ) {
      const H = c[R], Y = h[B] = T ? vt(h[B]) : Ze(h[B]);
      if (Wt(H, Y))
        k(
          H,
          Y,
          m,
          null,
          x,
          S,
          P,
          O,
          T
        );
      else
        break;
      R--, B--;
    }
    if (E > R) {
      if (E <= B) {
        const H = B + 1, Y = H < j ? h[H].el : C;
        for (; E <= B; )
          k(
            null,
            h[E] = T ? vt(h[E]) : Ze(h[E]),
            m,
            Y,
            x,
            S,
            P,
            O,
            T
          ), E++;
      }
    } else if (E > B)
      for (; E <= R; )
        ve(c[E], x, S, !0), E++;
    else {
      const H = E, Y = E, ae = /* @__PURE__ */ new Map();
      for (E = Y; E <= B; E++) {
        const Ne = h[E] = T ? vt(h[E]) : Ze(h[E]);
        Ne.key != null && ae.set(Ne.key, E);
      }
      let te, Te = 0;
      const ke = B - Y + 1;
      let We = !1, Ge = 0;
      const Ut = new Array(ke);
      for (E = 0; E < ke; E++) Ut[E] = 0;
      for (E = H; E <= R; E++) {
        const Ne = c[E];
        if (Te >= ke) {
          ve(Ne, x, S, !0);
          continue;
        }
        let Je;
        if (Ne.key != null)
          Je = ae.get(Ne.key);
        else
          for (te = Y; te <= B; te++)
            if (Ut[te - Y] === 0 && Wt(Ne, h[te])) {
              Je = te;
              break;
            }
        Je === void 0 ? ve(Ne, x, S, !0) : (Ut[Je - Y] = E + 1, Je >= Ge ? Ge = Je : We = !0, k(
          Ne,
          h[Je],
          m,
          null,
          x,
          S,
          P,
          O,
          T
        ), Te++);
      }
      const ur = We ? Wo(Ut) : kt;
      for (te = ur.length - 1, E = ke - 1; E >= 0; E--) {
        const Ne = Y + E, Je = h[Ne], cr = h[Ne + 1], fr = Ne + 1 < j ? (
          // #13559, fallback to el placeholder for unresolved async component
          cr.el || cr.placeholder
        ) : C;
        Ut[E] === 0 ? k(
          null,
          Je,
          m,
          fr,
          x,
          S,
          P,
          O,
          T
        ) : We && (te < 0 || E !== ur[te] ? pe(Je, m, fr, 2) : te--);
      }
    }
  }, pe = (c, h, m, C, x = null) => {
    const { el: S, type: P, transition: O, children: T, shapeFlag: E } = c;
    if (E & 6) {
      pe(c.component.subTree, h, m, C);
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
    if (P === fe) {
      i(S, h, m);
      for (let R = 0; R < T.length; R++)
        pe(T[R], h, m, C);
      i(c.anchor, h, m);
      return;
    }
    if (P === ci) {
      V(c, h, m);
      return;
    }
    if (C !== 2 && E & 1 && O)
      if (C === 0)
        O.beforeEnter(S), i(S, h, m), qe(() => O.enter(S), x);
      else {
        const { leave: R, delayLeave: B, afterLeave: H } = O, Y = () => {
          c.ctx.isUnmounted ? r(S) : i(S, h, m);
        }, ae = () => {
          S._isLeaving && S[mo](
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
  }, ve = (c, h, m, C = !1, x = !1) => {
    const {
      type: S,
      props: P,
      ref: O,
      children: T,
      dynamicChildren: E,
      shapeFlag: j,
      patchFlag: R,
      dirs: B,
      cacheIndex: H
    } = c;
    if (R === -2 && (x = !1), O != null && (at(), tn(O, null, m, c, !0), ut()), H != null && (h.renderCache[H] = void 0), j & 256) {
      h.ctx.deactivate(c);
      return;
    }
    const Y = j & 1 && B, ae = !Rt(c);
    let te;
    if (ae && (te = P && P.onVnodeBeforeUnmount) && Ye(te, h, c), j & 6)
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
      (S !== fe || R > 0 && R & 64) ? St(
        E,
        h,
        m,
        !1,
        !0
      ) : (S === fe && R & 384 || !x && j & 16) && St(T, h, m), C && pt(c);
    }
    (ae && (te = P && P.onVnodeUnmounted) || Y) && qe(() => {
      te && Ye(te, h, c), Y && wt(c, null, h, "unmounted");
    }, m);
  }, pt = (c) => {
    const { type: h, el: m, anchor: C, transition: x } = c;
    if (h === fe) {
      xt(m, C);
      return;
    }
    if (h === ci) {
      w(c);
      return;
    }
    const S = () => {
      r(m), x && !x.persisted && x.afterLeave && x.afterLeave();
    };
    if (c.shapeFlag & 1 && x && !x.persisted) {
      const { leave: P, delayLeave: O } = x, T = () => P(m, S);
      O ? O(c.el, S, T) : T();
    } else
      S();
  }, xt = (c, h) => {
    let m;
    for (; c !== h; )
      m = g(c), r(c), c = m;
    r(h);
  }, Ue = (c, h, m) => {
    const { bum: C, scope: x, job: S, subTree: P, um: O, m: T, a: E } = c;
    Er(T), Er(E), C && In(C), x.stop(), S && (S.flags |= 8, ve(P, c, h, m)), O && qe(O, h), qe(() => {
      c.isUnmounted = !0;
    }, h);
  }, St = (c, h, m, C = !1, x = !1, S = 0) => {
    for (let P = S; P < c.length; P++)
      ve(c[P], h, m, C, x);
  }, xn = (c) => {
    if (c.shapeFlag & 6)
      return xn(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const h = g(c.anchor || c.el), m = h && h[ho];
    return m ? g(m) : h;
  };
  let ni = !1;
  const ar = (c, h, m) => {
    c == null ? h._vnode && ve(h._vnode, null, null, !0) : k(
      h._vnode || null,
      c,
      h,
      null,
      null,
      null,
      m
    ), h._vnode = c, ni || (ni = !0, br(), wl(), ni = !1);
  }, Ht = {
    p: k,
    um: ve,
    m: pe,
    r: pt,
    mt: He,
    mc: U,
    pc: _,
    pbc: oe,
    n: xn,
    o: e
  };
  return {
    render: ar,
    hydrate: void 0,
    createApp: qo(ar)
  };
}
function ui({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ct({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function zo(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Hl(e, t, n = !1) {
  const i = e.children, r = t.children;
  if (F(i) && F(r))
    for (let l = 0; l < i.length; l++) {
      const s = i[l];
      let o = r[l];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = r[l] = vt(r[l]), o.el = s.el), !n && o.patchFlag !== -2 && Hl(s, o)), o.type === ei && // avoid cached text nodes retaining detached dom nodes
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
function Ul(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ul(t);
}
function Er(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Go = Symbol.for("v-scx"), Jo = () => rn(Go);
function Kl(e, t) {
  return Zn(e, null, t);
}
function Yo(e, t) {
  return Zn(
    e,
    null,
    { flush: "sync" }
  );
}
function ge(e, t, n) {
  return Zn(e, t, n);
}
function Zn(e, t, n = Z) {
  const { immediate: i, deep: r, flush: l, once: s } = n, o = we({}, n), a = t && i || !t && l !== "post";
  let f;
  if (mn) {
    if (l === "sync") {
      const b = Jo();
      f = b.__watcherHandles || (b.__watcherHandles = []);
    } else if (!a) {
      const b = () => {
      };
      return b.stop = Qe, b.resume = Qe, b.pause = Qe, b;
    }
  }
  const u = Ie;
  o.call = (b, v, k) => et(b, u, v, k);
  let d = !1;
  l === "post" ? o.scheduler = (b) => {
    qe(b, u && u.suspense);
  } : l !== "sync" && (d = !0, o.scheduler = (b, v) => {
    v ? b() : zi(b);
  }), o.augmentJob = (b) => {
    t && (b.flags |= 4), d && (b.flags |= 2, u && (b.id = u.uid, b.i = u));
  };
  const g = ao(e, t, o);
  return mn && (f ? f.push(g) : a && g()), g;
}
function Xo(e, t, n) {
  const i = this.proxy, r = he(e) ? e.includes(".") ? zl(i, e) : () => i[e] : e.bind(i, i);
  let l;
  z(t) ? l = t : (l = t.handler, n = t);
  const s = _n(this), o = Zn(r, l.bind(i), n);
  return s(), o;
}
function zl(e, t) {
  const n = t.split(".");
  return () => {
    let i = e;
    for (let r = 0; r < n.length && i; r++)
      i = i[n[r]];
    return i;
  };
}
function Xi(e, t, n = Z) {
  const i = dt(), r = De(t), l = ct(t), s = Wl(e, r), o = no((a, f) => {
    let u, d = Z, g;
    return Yo(() => {
      const b = e[r];
      Ve(u, b) && (u = b, f());
    }), {
      get() {
        return a(), n.get ? n.get(u) : u;
      },
      set(b) {
        const v = n.set ? n.set(b) : b;
        if (!Ve(v, u) && !(d !== Z && Ve(b, d)))
          return;
        const k = i.vnode.props;
        k && // check if parent has passed v-model
        (t in k || r in k || l in k) && (`onUpdate:${t}` in k || `onUpdate:${r}` in k || `onUpdate:${l}` in k) || (u = b, f()), i.emit(`update:${t}`, v), Ve(b, v) && Ve(b, d) && !Ve(v, g) && f(), d = b, g = v;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? s || Z : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Wl = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${De(t)}Modifiers`] || e[`${ct(t)}Modifiers`];
function Zo(e, t, ...n) {
  if (e.isUnmounted) return;
  const i = e.vnode.props || Z;
  let r = n;
  const l = t.startsWith("update:"), s = l && Wl(i, t.slice(7));
  s && (s.trim && (r = n.map((u) => he(u) ? u.trim() : u)), s.number && (r = n.map(Tn)));
  let o, a = i[o = ii(t)] || // also try camelCase event handler (#2249)
  i[o = ii(De(t))];
  !a && l && (a = i[o = ii(ct(t))]), a && et(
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
function Gl(e, t, n = !1) {
  const i = n ? Qo : t.emitsCache, r = i.get(e);
  if (r !== void 0)
    return r;
  const l = e.emits;
  let s = {}, o = !1;
  if (!z(e)) {
    const a = (f) => {
      const u = Gl(f, t, !0);
      u && (o = !0, we(s, u));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !l && !o ? (se(e) && i.set(e, null), null) : (F(l) ? l.forEach((a) => s[a] = null) : we(s, l), se(e) && i.set(e, s), s);
}
function Qn(e, t) {
  return !e || !Un(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Q(e, t[0].toLowerCase() + t.slice(1)) || Q(e, ct(t)) || Q(e, t));
}
function Ar(e) {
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
    data: g,
    setupState: b,
    ctx: v,
    inheritAttrs: k
  } = e, q = Rn(e);
  let I, $;
  try {
    if (n.shapeFlag & 4) {
      const w = r || i, L = w;
      I = Ze(
        f.call(
          L,
          w,
          u,
          d,
          b,
          g,
          v
        )
      ), $ = o;
    } else {
      const w = t;
      I = Ze(
        w.length > 1 ? w(
          d,
          { attrs: o, slots: s, emit: a }
        ) : w(
          d,
          null
        )
      ), $ = t.props ? o : ea(o);
    }
  } catch (w) {
    ln.length = 0, Yn(w, e, 1), I = ne(tt);
  }
  let V = I;
  if ($ && k !== !1) {
    const w = Object.keys($), { shapeFlag: L } = V;
    w.length && L & 7 && (l && w.some(Vi) && ($ = ta(
      $,
      l
    )), V = Mt(V, $, !1, !0));
  }
  return n.dirs && (V = Mt(V, null, !1, !0), V.dirs = V.dirs ? V.dirs.concat(n.dirs) : n.dirs), n.transition && Wi(V, n.transition), I = V, Rn(q), I;
}
const ea = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Un(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, ta = (e, t) => {
  const n = {};
  for (const i in e)
    (!Vi(i) || !(i.slice(9) in t)) && (n[i] = e[i]);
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
      return i ? Ir(i, s, f) : !!s;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const g = u[d];
        if (s[g] !== i[g] && !Qn(f, g))
          return !0;
      }
    }
  } else
    return (r || o) && (!o || !o.$stable) ? !0 : i === s ? !1 : i ? s ? Ir(i, s, f) : !0 : !!s;
  return !1;
}
function Ir(e, t, n) {
  const i = Object.keys(t);
  if (i.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < i.length; r++) {
    const l = i[r];
    if (t[l] !== e[l] && !Qn(n, l))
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
const Jl = (e) => e.__isSuspense;
function ra(e, t) {
  t && t.pendingBranch ? F(e) ? t.effects.push(...e) : t.effects.push(e) : fo(e);
}
const fe = Symbol.for("v-fgt"), ei = Symbol.for("v-txt"), tt = Symbol.for("v-cmt"), ci = Symbol.for("v-stc"), ln = [];
let Fe = null;
function N(e = !1) {
  ln.push(Fe = e ? null : []);
}
function la() {
  ln.pop(), Fe = ln[ln.length - 1] || null;
}
let hn = 1;
function jn(e, t = !1) {
  hn += e, e < 0 && Fe && t && (Fe.hasOnce = !0);
}
function Yl(e) {
  return e.dynamicChildren = hn > 0 ? Fe || kt : null, la(), hn > 0 && Fe && Fe.push(e), e;
}
function K(e, t, n, i, r, l) {
  return Yl(
    ce(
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
function de(e, t, n, i, r) {
  return Yl(
    ne(
      e,
      t,
      n,
      i,
      r,
      !0
    )
  );
}
function pn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Wt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Xl = ({ key: e }) => e ?? null, Mn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? he(e) || xe(e) || z(e) ? { i: _e, r: e, k: t, f: !!n } : e : null);
function ce(e, t = null, n = null, i = 0, r = null, l = e === fe ? 0 : 1, s = !1, o = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Xl(t),
    ref: t && Mn(t),
    scopeId: El,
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
    ctx: _e
  };
  return o ? (Zi(a, n), l & 128 && e.normalize(a)) : n && (a.shapeFlag |= he(n) ? 8 : 16), hn > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  Fe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || l & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Fe.push(a), a;
}
const ne = sa;
function sa(e, t = null, n = null, i = 0, r = null, l = !1) {
  if ((!e || e === $l) && (e = tt), pn(e)) {
    const o = Mt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Zi(o, n), hn > 0 && !l && Fe && (o.shapeFlag & 6 ? Fe[Fe.indexOf(e)] = o : Fe.push(o)), o.patchFlag = -2, o;
  }
  if (ma(e) && (e = e.__vccOpts), t) {
    t = oa(t);
    let { class: o, style: a } = t;
    o && !he(o) && (t.class = gn(o)), se(a) && (Ui(a) && !F(a) && (a = we({}, a)), t.style = Ni(a));
  }
  const s = he(e) ? 1 : Jl(e) ? 128 : po(e) ? 64 : se(e) ? 4 : z(e) ? 2 : 0;
  return ce(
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
  return e ? Ui(e) || ql(e) ? we({}, e) : e : null;
}
function Mt(e, t, n = !1, i = !1) {
  const { props: r, ref: l, patchFlag: s, children: o, transition: a } = e, f = t ? Se(r || {}, t) : r, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && Xl(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && l ? F(l) ? l.concat(Mn(t)) : [l, Mn(t)] : Mn(t)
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
    patchFlag: t && e.type !== fe ? s === -1 ? 16 : s | 16 : s,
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
  return a && i && Wi(
    u,
    a.clone(u)
  ), u;
}
function ot(e = " ", t = 0) {
  return ne(ei, null, e, t);
}
function Pe(e = "", t = !1) {
  return t ? (N(), de(tt, null, e)) : ne(tt, null, e);
}
function Ze(e) {
  return e == null || typeof e == "boolean" ? ne(tt) : F(e) ? ne(
    fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : pn(e) ? vt(e) : ne(ei, null, String(e));
}
function vt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Mt(e);
}
function Zi(e, t) {
  let n = 0;
  const { shapeFlag: i } = e;
  if (t == null)
    t = null;
  else if (F(t))
    n = 16;
  else if (typeof t == "object")
    if (i & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), Zi(e, r()), r._c && (r._d = !0));
      return;
    } else {
      n = 32;
      const r = t._;
      !r && !ql(t) ? t._ctx = _e : r === 3 && _e && (_e.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else z(t) ? (t = { default: t, _ctx: _e }, n = 32) : (t = String(t), i & 64 ? (n = 16, t = [ot(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Se(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    for (const r in i)
      if (r === "class")
        t.class !== i.class && (t.class = gn([t.class, i.class]));
      else if (r === "style")
        t.style = Ni([t.style, i.style]);
      else if (Un(r)) {
        const l = t[r], s = i[r];
        s && l !== s && !(F(l) && l.includes(s)) && (t[r] = l ? [].concat(l, s) : s);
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
const aa = Vl();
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
    propsOptions: Dl(i, r),
    emitsOptions: Gl(i, r),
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
  return l.ctx = { _: l }, l.root = t ? t.root : l, l.emit = Zo.bind(null, l), e.ce && e.ce(l), l;
}
let Ie = null;
const dt = () => Ie || _e;
let Ln, Ai;
{
  const e = Wn(), t = (n, i) => {
    let r;
    return (r = e[n]) || (r = e[n] = []), r.push(i), (l) => {
      r.length > 1 ? r.forEach((s) => s(l)) : r[0](l);
    };
  };
  Ln = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ie = n
  ), Ai = t(
    "__VUE_SSR_SETTERS__",
    (n) => mn = n
  );
}
const _n = (e) => {
  const t = Ie;
  return Ln(e), e.scope.on(), () => {
    e.scope.off(), Ln(t);
  };
}, Mr = () => {
  Ie && Ie.scope.off(), Ln(null);
};
function Zl(e) {
  return e.vnode.shapeFlag & 4;
}
let mn = !1;
function fa(e, t = !1, n = !1) {
  t && Ai(t);
  const { props: i, children: r } = e.vnode, l = Zl(e);
  Fo(e, i, l, t), Lo(e, r, n || t);
  const s = l ? da(e, t) : void 0;
  return t && Ai(!1), s;
}
function da(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Mo);
  const { setup: i } = n;
  if (i) {
    at();
    const r = e.setupContext = i.length > 1 ? es(e) : null, l = _n(e), s = bn(
      i,
      e,
      0,
      [
        e.props,
        r
      ]
    ), o = Yr(s);
    if (ut(), l(), (o || e.sp) && !Rt(e) && Al(e), o) {
      if (s.then(Mr, Mr), t)
        return s.then((a) => {
          $r(e, a);
        }).catch((a) => {
          Yn(a, e, 0);
        });
      e.asyncDep = s;
    } else
      $r(e, s);
  } else
    Ql(e);
}
function $r(e, t, n) {
  z(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : se(t) && (e.setupState = _l(t)), Ql(e);
}
function Ql(e, t, n) {
  const i = e.type;
  e.render || (e.render = i.render || Qe);
  {
    const r = _n(e);
    at();
    try {
      ko(e);
    } finally {
      ut(), r();
    }
  }
}
const ha = {
  get(e, t) {
    return Ae(e, "get", ""), e[t];
  }
};
function es(e) {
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
function ti(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(_l(Xs(e.exposed)), {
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
function pa(e, t = !0) {
  return z(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ma(e) {
  return z(e) && "__vccOpts" in e;
}
const W = (e, t) => so(e, t, mn);
function Ii(e, t, n) {
  try {
    jn(-1);
    const i = arguments.length;
    return i === 2 ? se(t) && !F(t) ? pn(t) ? ne(e, null, [t]) : ne(e, t) : ne(e, null, t) : (i > 3 ? n = Array.prototype.slice.call(arguments, 2) : i === 3 && pn(n) && (n = [n]), ne(e, t, n));
  } finally {
    jn(1);
  }
}
const va = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Mi;
const Tr = typeof window < "u" && window.trustedTypes;
if (Tr)
  try {
    Mi = /* @__PURE__ */ Tr.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const ts = Mi ? (e) => Mi.createHTML(e) : (e) => e, ga = "http://www.w3.org/2000/svg", ba = "http://www.w3.org/1998/Math/MathML", it = typeof document < "u" ? document : null, kr = it && /* @__PURE__ */ it.createElement("template"), ya = {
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
      kr.innerHTML = ts(
        i === "svg" ? `<svg>${e}</svg>` : i === "mathml" ? `<math>${e}</math>` : e
      );
      const o = kr.content;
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
}, _a = Symbol("_vtc");
function xa(e, t, n) {
  const i = e[_a];
  i && (t = (t ? [t, ...i] : [...i]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Hn = Symbol("_vod"), ns = Symbol("_vsh"), is = {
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
  e.style.display = t ? e[Hn] : "none", e[ns] = !t;
}
const Sa = Symbol(""), wa = /(?:^|;)\s*display\s*:/;
function Ca(e, t, n) {
  const i = e.style, r = he(n);
  let l = !1;
  if (n && !r) {
    if (t)
      if (he(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          n[o] == null && $n(i, o, "");
        }
      else
        for (const s in t)
          n[s] == null && $n(i, s, "");
    for (const s in n)
      s === "display" && (l = !0), $n(i, s, n[s]);
  } else if (r) {
    if (t !== n) {
      const s = i[Sa];
      s && (n += ";" + s), i.cssText = n, l = wa.test(n);
    }
  } else t && e.removeAttribute("style");
  Hn in e && (e[Hn] = l ? i.display : "", e[ns] && (i.display = "none"));
}
const Or = /\s*!important$/;
function $n(e, t, n) {
  if (F(n))
    n.forEach((i) => $n(e, t, i));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const i = Ea(e, t);
    Or.test(n) ? e.setProperty(
      ct(i),
      n.replace(Or, ""),
      "important"
    ) : e[i] = n;
  }
}
const Vr = ["Webkit", "Moz", "ms"], fi = {};
function Ea(e, t) {
  const n = fi[t];
  if (n)
    return n;
  let i = De(t);
  if (i !== "filter" && i in e)
    return fi[t] = i;
  i = zn(i);
  for (let r = 0; r < Vr.length; r++) {
    const l = Vr[r] + i;
    if (l in e)
      return fi[t] = l;
  }
  return t;
}
const Pr = "http://www.w3.org/1999/xlink";
function Rr(e, t, n, i, r, l = Is(t)) {
  i && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Pr, t.slice(6, t.length)) : e.setAttributeNS(Pr, t, n) : n == null || l && !el(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    l ? "" : ze(n) ? String(n) : n
  );
}
function Nr(e, t, n, i, r) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? ts(n) : n);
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
    o === "boolean" ? n = el(n) : n == null && o === "string" ? (n = "", s = !0) : o === "number" && (n = 0, s = !0);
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
const qr = Symbol("_vei");
function Ia(e, t, n, i, r = null) {
  const l = e[qr] || (e[qr] = {}), s = l[t];
  if (i && s)
    s.value = i;
  else {
    const [o, a] = Ma(t);
    if (i) {
      const f = l[t] = ka(
        i,
        r
      );
      st(e, o, f, a);
    } else s && (Aa(e, o, s, a), l[t] = void 0);
  }
}
const Fr = /(?:Once|Passive|Capture)$/;
function Ma(e) {
  let t;
  if (Fr.test(e)) {
    t = {};
    let i;
    for (; i = e.match(Fr); )
      e = e.slice(0, e.length - i[0].length), t[i[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : ct(e.slice(2)), t];
}
let di = 0;
const $a = /* @__PURE__ */ Promise.resolve(), Ta = () => di || ($a.then(() => di = 0), di = Date.now());
function ka(e, t) {
  const n = (i) => {
    if (!i._vts)
      i._vts = Date.now();
    else if (i._vts <= n.attached)
      return;
    et(
      Oa(i, n.value),
      t,
      5,
      [i]
    );
  };
  return n.value = e, n.attached = Ta(), n;
}
function Oa(e, t) {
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
const Dr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Va = (e, t, n, i, r, l) => {
  const s = r === "svg";
  t === "class" ? xa(e, i, s) : t === "style" ? Ca(e, n, i) : Un(t) ? Vi(t) || Ia(e, t, n, i, l) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Pa(e, t, i, s)) ? (Nr(e, t, i), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Rr(e, t, i, s, l, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !he(i)) ? Nr(e, De(t), i, l, t) : (t === "true-value" ? e._trueValue = i : t === "false-value" && (e._falseValue = i), Rr(e, t, i, s));
};
function Pa(e, t, n, i) {
  if (i)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Dr(t) && z(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Dr(t) && he(n) ? !1 : t in e;
}
const yt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return F(t) ? (n) => In(t, n) : t;
};
function Ra(e) {
  e.target.composing = !0;
}
function Br(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const je = Symbol("_assign"), $i = {
  created(e, { modifiers: { lazy: t, trim: n, number: i } }, r) {
    e[je] = yt(r);
    const l = i || r.props && r.props.type === "number";
    st(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      n && (o = o.trim()), l && (o = Tn(o)), e[je](o);
    }), n && st(e, "change", () => {
      e.value = e.value.trim();
    }), t || (st(e, "compositionstart", Ra), st(e, "compositionend", Br), st(e, "change", Br));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: i, trim: r, number: l } }, s) {
    if (e[je] = yt(s), e.composing) return;
    const o = (l || e.type === "number") && !/^0\d/.test(e.value) ? Tn(e.value) : e.value, a = t ?? "";
    o !== a && (document.activeElement === e && e.type !== "range" && (i && t === n || r && e.value.trim() === a) || (e.value = a));
  }
}, Na = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[je] = yt(n), st(e, "change", () => {
      const i = e._modelValue, r = Ft(e), l = e.checked, s = e[je];
      if (F(i)) {
        const o = qi(i, r), a = o !== -1;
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
        s(ls(e, l));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: jr,
  beforeUpdate(e, t, n) {
    e[je] = yt(n), jr(e, t, n);
  }
};
function jr(e, { value: t, oldValue: n }, i) {
  e._modelValue = t;
  let r;
  if (F(t))
    r = qi(t, i.props.value) > -1;
  else if (Bt(t))
    r = t.has(i.props.value);
  else {
    if (t === n) return;
    r = It(t, ls(e, !0));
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
}, rs = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, i) {
    const r = Bt(t);
    st(e, "change", () => {
      const l = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => n ? Tn(Ft(s)) : Ft(s)
      );
      e[je](
        e.multiple ? r ? new Set(l) : l : l[0]
      ), e._assigning = !0, _t(() => {
        e._assigning = !1;
      });
    }), e[je] = yt(i);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Lr(e, t);
  },
  beforeUpdate(e, t, n) {
    e[je] = yt(n);
  },
  updated(e, { value: t }) {
    e._assigning || Lr(e, t);
  }
};
function Lr(e, t) {
  const n = e.multiple, i = F(t);
  if (!(n && !i && !Bt(t))) {
    for (let r = 0, l = e.options.length; r < l; r++) {
      const s = e.options[r], o = Ft(s);
      if (n)
        if (i) {
          const a = typeof o;
          a === "string" || a === "number" ? s.selected = t.some((f) => String(f) === String(o)) : s.selected = qi(t, o) > -1;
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
function ls(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Fa = {
  created(e, t, n) {
    En(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    En(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, i) {
    En(e, t, n, i, "beforeUpdate");
  },
  updated(e, t, n, i) {
    En(e, t, n, i, "updated");
  }
};
function Da(e, t) {
  switch (e) {
    case "SELECT":
      return rs;
    case "TEXTAREA":
      return $i;
    default:
      switch (t) {
        case "checkbox":
          return Na;
        case "radio":
          return qa;
        default:
          return $i;
      }
  }
}
function En(e, t, n, i, r) {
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
}, sn = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), i = t.join(".");
  return n[i] || (n[i] = ((r) => {
    if (!("key" in r))
      return;
    const l = ct(r.key);
    if (t.some(
      (s) => s === l || La[s] === l
    ))
      return e(r);
  }));
}, Ha = /* @__PURE__ */ we({ patchProp: Va }, ya);
let Hr;
function Ua() {
  return Hr || (Hr = Uo(Ha));
}
const Ka = ((...e) => {
  const t = Ua().createApp(...e), { mount: n } = t;
  return t.mount = (i) => {
    const r = Wa(i);
    if (!r) return;
    const l = t._component;
    !z(l) && !l.render && !l.template && (l.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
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
  return he(e) ? document.querySelector(e) : e;
}
function Ur(e) {
  return typeof e == "string" ? `'${e}'` : new Ja().serialize(e);
}
const Ga = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", An = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[Ga.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function hi(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let i = 0;
  for (let r = 0; r < n; r++) {
    const l = e.charCodeAt(r), s = t.charCodeAt(r);
    if (l === s) continue;
    const o = l < 128 && An[l] ? An[l] : l + 128, a = s < 128 && An[s] ? An[s] : s + 128;
    if (o !== a) return o < a ? -1 : 1;
    i === 0 && (i = l > s ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : i;
}
const Ja = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      hr(this, t, /* @__PURE__ */ new Map());
    }
    compare(i, r) {
      const l = typeof i, s = typeof r;
      return l === "string" && s === "string" ? hi(i, r) : l === "number" && s === "number" ? i - r : hi(this.serialize(i, !0), this.serialize(r, !0));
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
      const o = Object.keys(i).sort(hi);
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
function on(e, t) {
  return e === t || Ur(e) === Ur(t);
}
const Ya = "2.13.1";
function Xa(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function Za(e, t) {
  return [(r) => {
    const l = rn(t, r);
    if (l || l === null) return l;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (r) => (Pl(t, r), r)];
}
function Qa(e, t, n) {
  const i = Symbol.for(`reka-ui@${e}:${Xa(t, n)}`);
  return Za(t, i);
}
function jt(e, t) {
  return Qa(Ya, e, t);
}
function Qi(e) {
  return typeof e == "string" && !e.includes("-");
}
function er(e, t, n) {
  return !n && t !== "template" && Qi(t) ? e || void 0 : e;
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
function ss(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && Qi(e) && e !== "template" && !eu.includes(e) ? "true" : void 0;
}
function Kr() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function an(e) {
  return e == null;
}
function gt(e, t) {
  return an(e) ? !1 : Array.isArray(e) ? e.some((n) => on(n, t)) : on(e, t);
}
const tr = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const tu = (e) => typeof e < "u", nu = tr ? window : void 0;
function nr(e) {
  var t;
  const n = yl(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function iu(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function os(e, t, n, i = {}) {
  var r, l;
  const { clone: s = !1, passive: o = !1, eventName: a, deep: f = !1, defaultValue: u, shouldEmit: d } = i, g = dt(), b = n || (g == null ? void 0 : g.emit) || (g == null || (r = g.$emit) === null || r === void 0 ? void 0 : r.bind(g)) || (g == null || (l = g.proxy) === null || l === void 0 || (l = l.$emit) === null || l === void 0 ? void 0 : l.bind(g == null ? void 0 : g.proxy));
  let v = a;
  v = v || `update:${t.toString()}`;
  const k = ($) => s ? typeof s == "function" ? s($) : iu($) : $, q = () => tu(e[t]) ? k(e[t]) : u, I = ($) => {
    d ? d($) && b(v, $) : b(v, $);
  };
  if (o) {
    const $ = J(q());
    let V = !1;
    return ge(() => e[t], (w) => {
      V || (V = !0, $.value = k(w), _t(() => V = !1));
    }), ge($, (w) => {
      !V && (w !== e[t] || f) && I(w);
    }, { deep: f }), $;
  } else return W({
    get() {
      return q();
    },
    set($) {
      I($);
    }
  });
}
function ir(e) {
  return e ? e.flatMap((t) => t.type === fe ? ir(t.children) : [t]) : [];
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
  const { arrowKeyOptions: r = "both", attributeName: l = "[data-reka-collection-item]", itemsArray: s = [], loop: o = !0, dir: a = "ltr", preventScroll: f = !0, focus: u = !1 } = i, [d, g, b, v, k, q] = [
    e.key === "ArrowRight",
    e.key === "ArrowLeft",
    e.key === "ArrowUp",
    e.key === "ArrowDown",
    e.key === "Home",
    e.key === "End"
  ], I = b || v, $ = d || g;
  if (!k && !q && (!I && !$ || r === "vertical" && $ || r === "horizontal" && I)) return null;
  const V = s;
  if (!V.length) return null;
  f && e.preventDefault();
  let w = null;
  return $ || I ? w = as(V, t, {
    goForward: I ? v : a === "ltr" ? d : g,
    loop: o
  }) : k ? w = V.at(0) || null : q && (w = V.at(-1) || null), u && (w == null || w.focus()), w;
}
function as(e, t, n, i = e.includes(t) ? e.length : e.length + 1) {
  if (--i === 0) return null;
  const r = e.indexOf(t);
  let l;
  if (r === -1 ? l = n.goForward ? 0 : e.length - 1 : l = n.goForward ? r + 1 : r - 1, !n.loop && (l < 0 || l >= e.length)) return null;
  const s = (l + e.length) % e.length, o = e[s];
  return o ? o.hasAttribute("disabled") && o.getAttribute("disabled") !== "false" ? as(e, o, n, i) : o : null;
}
const [rr] = /* @__PURE__ */ jt("ConfigProvider"), cu = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, fu = /android/i;
function du() {
  return typeof navigator < "u" && fu.test(navigator.userAgent);
}
function hu(e) {
  const t = J(!1), n = J(!0), i = J(!1), r = W(() => t.value && n.value);
  function l() {
    t.value = !0, n.value = !0, i.value = !1;
  }
  function s(a) {
    a.data && (cu.test(a.data) ? (n.value = !0, i.value = !0) : du() && !i.value && (n.value = !1));
  }
  function o(a) {
    _t(() => {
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
  const t = rr({ dir: J("ltr") });
  return W(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function us(e) {
  return W(() => {
    var t;
    return yl(e) ? !!((t = nr(e)) != null && t.closest("form")) : !0;
  });
}
function mu(e, t) {
  if (!t.default) return null;
  const n = ir(t.default()), i = n.findIndex((a) => a.type !== tt);
  if (i === -1) return n;
  const r = n[i], l = r.props ? Se(e, r.props) : e;
  l !== e && delete l.ref;
  const s = Mt({
    ...r,
    props: {}
  }, l);
  s.props.disabled === !1 && Qi(s.type) && (s.props.disabled = void 0);
  const o = ss(s.type, s.props);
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
const bu = /^[a-z][\w.-]*$/i, yu = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, _u = /[_.]/;
function xu(e) {
  return !bu.test(e) || yu.test(e) ? !1 : e.includes("-") || !_u.test(e);
}
function Su(e) {
  return typeof e == "string" ? !xu(e) : gu(e);
}
const ht = /* @__PURE__ */ Le({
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
    const { attrs: t, slots: n } = dt(), i = X(e);
    return () => {
      const r = i.as;
      if (i.asChild || r === "template") return mu(t, n);
      if (typeof r == "string" && vu.includes(r)) return Ii(r, t);
      const s = Su(r) ? "div" : r, o = ss(s, t);
      return Ii(s, o ? {
        ...t,
        "aria-disabled": o
      } : t, { default: n.default });
    };
  }
});
function cs(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const i = e.$el.nextElementSibling;
    return n.anchor && i && i.compareDocumentPosition(n.anchor) & 4 ? i : void 0;
  }
  return nr(e);
}
function lr() {
  const e = J(), t = W(() => cs(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Lt() {
  const e = dt(), t = J(), n = W(() => s());
  function i() {
    var v;
    l((v = t.value) == null ? void 0 : v.$), n.value !== s() && Qs(t);
  }
  qn(i);
  let r;
  function l(v) {
    var k;
    for (; v; v = (k = v.subTree) == null ? void 0 : k.component)
      v.type === ht && !v.props.asChild && v.props.as !== "template" || (r ?? (r = /* @__PURE__ */ new WeakSet()), r.has(v) || (r.add(v), qn(i, v)));
  }
  function s() {
    return cs(t.value);
  }
  if (!tr) return {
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
  function g(v) {
    let k = 0;
    for (const q in v) if (d[k++] !== q) return !1;
    return k === d.length;
  }
  function b(v) {
    if (v && v === f && v.$.exposed === u && v.$.vnode.el && g(u)) {
      t.value = v;
      return;
    }
    const k = !v || "$el" in v && !(v.$ ? v.$.vnode.el : v.$el);
    if (t.value = k ? null : v, f = void 0, u = void 0, d = [], k) {
      e.exposed = a, n.value;
      return;
    }
    if (l(v.$), !(v instanceof Element) && !Object.hasOwn(v, "$el")) {
      const q = v.$.exposed;
      let I = a;
      for (const $ in q) {
        d.push($), I === a && (I = Object.defineProperties({}, Object.getOwnPropertyDescriptors(a)));
        const V = Object.getOwnPropertyDescriptor(a, $);
        Object.defineProperty(I, $, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var le, ee;
            const w = t.value, L = w instanceof Element || (le = w == null ? void 0 : w.$) == null ? void 0 : le.exposed;
            return L && $ in L ? L[$] : (ee = V == null ? void 0 : V.get) == null ? void 0 : ee.call(V);
          }
        });
      }
      e.exposed = I, f = v, u = q;
    }
  }
  return {
    forwardRef: b,
    currentRef: t,
    currentElement: n
  };
}
function fs() {
  var t, n;
  const e = (n = (t = dt()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const pi = Symbol.for("reka-ui:agent"), mi = globalThis[pi] || (globalThis[pi] = {});
function sr(e, t, n, i, r) {
  var l;
  (l = mi.root) == null || l.call(mi, e, t, n, i, r);
}
function wu(e, t = "reka") {
  const n = rr({ useId: void 0 }), i = n.useId ? n.useId() : Gi();
  return t ? `${t}-${i}` : i;
}
function Cu(e, t) {
  const n = J(e);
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
  return ((e = rr(null)) == null ? void 0 : e.translate) ?? ou;
}
function Au(e, t) {
  var $;
  const n = J(), i = J("none"), r = J(e), l = e.value ? "mounted" : "unmounted";
  let s;
  const o = (($ = t.value) == null ? void 0 : $.ownerDocument.defaultView) ?? nu, { state: a, dispatch: f } = Cu(l, {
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
    if (tr) {
      const L = new CustomEvent(V, {
        bubbles: !1,
        cancelable: !1
      });
      (w = t.value) == null || w.dispatchEvent(L);
    }
  };
  let d = !1;
  const g = () => {
    u("enter"), Jt(t.value) === "none" && u("after-enter");
  };
  ge(e, async (V, w) => {
    var le;
    const L = w !== V;
    if (await _t(), L) {
      d = !1;
      const ee = i.value, U = Jt(t.value);
      V ? (f("MOUNT"), t.value ? g() : d = !0) : U === "none" || U === "undefined" || ((le = n.value) == null ? void 0 : le.display) === "none" ? (f("UNMOUNT"), u("leave"), u("after-leave")) : w && ee !== U ? (f("ANIMATION_OUT"), u("leave")) : (f("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const b = (V) => {
    if (V.target !== t.value) return;
    const w = Jt(t.value), L = w.includes(CSS.escape(V.animationName)), le = a.value === "mounted" ? "enter" : "leave";
    if (L && (u(`after-${le}`), f("ANIMATION_END"), !r.value)) {
      const ee = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", s = o == null ? void 0 : o.setTimeout(() => {
        var U;
        ((U = t.value) == null ? void 0 : U.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = ee);
      });
    }
    w === "none" && f("ANIMATION_END");
  }, v = (V) => {
    V.target === t.value && (i.value = Jt(t.value));
  }, k = ge(t, (V, w, L) => {
    V ? (n.value = getComputedStyle(V), V.addEventListener("animationstart", v), V.addEventListener("animationcancel", b), V.addEventListener("animationend", b), L(() => {
      n.value = void 0, s !== void 0 && (o == null || o.clearTimeout(s)), V.removeEventListener("animationstart", v), V.removeEventListener("animationcancel", b), V.removeEventListener("animationend", b);
    }), d && (d = !1, g())) : f("ANIMATION_END");
  }, { immediate: !0 }), q = ge(a, (V) => {
    i.value = V === "mounted" ? Jt(t.value) : "none";
  });
  return yn(() => {
    k(), q(), s !== void 0 && (o == null || o.clearTimeout(s));
  }), { isPresent: W(() => ["mounted", "unmountSuspended"].includes(a.value)) };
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
    const { present: i, forceMount: r } = Ki(e), l = J(), { isPresent: s } = Au(i, l);
    n({ present: s });
    let o = t.default({ present: s.value });
    o = ir(o || []);
    const a = dt();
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
    return () => r.value || i.value || s.value ? Ii(t.default({ present: s.value })[0], { ref: (u) => {
      const d = nr(u);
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
    return (i, r) => (N(), de(M(ht), {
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
      default: me(() => [Re(i.$slots, "default")]),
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
}), $u = Mu, Tu = /* @__PURE__ */ Le({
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
    return ge(r, (l, s) => {
      if (!i.value) return;
      const o = i.value, a = window.HTMLInputElement.prototype, f = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(a, f).set;
      if (d && l !== s) {
        const g = new Event("input", { bubbles: !0 }), b = new Event("change", { bubbles: !0 });
        d.call(o, l ?? ""), o.dispatchEvent(g), o.dispatchEvent(b);
      }
    }, { flush: "post" }), (l, s) => (N(), de($u, Se({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...l.$attrs
    }, { as: "input" }), null, 16));
  }
}), ki = Tu, ku = /* @__PURE__ */ Le({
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
    return (r, l) => n.value ? (N(), de(ki, Se({ key: e.name }, {
      ...t,
      ...r.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (N(!0), K(fe, { key: 1 }, Nt(i.value, (s) => (N(), de(ki, Se({ key: s.name }, { ref_for: !0 }, {
      ...t,
      ...r.$attrs
    }, {
      name: s.name,
      value: s.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), ds = ku;
const [Ou] = /* @__PURE__ */ jt("CheckboxGroupRoot"), [Vu] = /* @__PURE__ */ jt("FieldRoot");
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
    return Lt(), (n, i) => (N(), de(M(ht), Se(t, { onMousedown: i[0] || (i[0] = (r) => {
      !r.defaultPrevented && r.detail > 1 && r.preventDefault();
    }) }), {
      default: me(() => [Re(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Ru = Pu;
function or(e) {
  return e === "indeterminate";
}
function hs(e) {
  return or(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function ps(e, t) {
  let n = 0;
  for (const i of e) gt(t, i) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Nu(e, t, n, i) {
  const r = e.filter((s) => !n(s)), l = t.filter((s) => !gt(r, s));
  if (ps(e, t) !== !0) {
    const s = [...t];
    for (const o of r) {
      if (!an(i) && s.length >= i) break;
      gt(s, o) || s.push(o);
    }
    if (s.length !== t.length) return s;
  }
  return l;
}
function ms(e, t, n) {
  const i = e.modelValue !== void 0;
  let r = !1;
  const l = /* @__PURE__ */ os(e, "modelValue", t, {
    defaultValue: n,
    passive: !i,
    shouldEmit: () => !r
  });
  return i ? l : (ge(l, (s) => {
    r = !1, e.modelValue !== void 0 && X(s) !== X(e.modelValue) && (r = !0, l.value = e.modelValue);
  }, { flush: "post" }), W({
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
    const n = e, i = t, { forwardRef: r, currentElement: l } = Lt(), s = Ou(null), o = W(() => !!(s && n.parent)), a = () => !!(s != null && s.allValues.value && !n.parent), f = gl(a() ? wu(void 0, "reka-checkbox") : void 0), u = Vu(null), d = ms(n, i, n.defaultValue ?? n.falseValue), g = W(() => {
      const p = s == null ? void 0 : s.max.value;
      if (an(p) || o.value) return !1;
      const _ = s.modelValue.value ?? [];
      return !gt(_, n.value) && _.length >= p;
    }), b = W(() => !!(s != null && s.disabled.value || n.disabled || u != null && u.disabled.value)), v = W(() => b.value || g.value), k = { value: !!u && !s }, q = W(() => n.id ?? (k.value ? u == null ? void 0 : u.fieldId.value : f.value)), I = W(() => n.name ?? (u == null ? void 0 : u.name.value)), $ = W(() => u ? n.required || u.required.value : n.required), V = W(() => on(d.value, n.trueValue)), w = W(() => an(s == null ? void 0 : s.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : V.value : o.value ? ps(s.allValues.value ?? [], s.modelValue.value) : gt(s.modelValue.value, n.value));
    function L(p) {
      if (v.value) return;
      const _ = typeof p == "boolean" ? p : void 0;
      if (_ !== void 0 && w.value === _) return;
      const D = _ ?? w.value !== !0;
      if (an(s == null ? void 0 : s.modelValue.value))
        d.value === "indeterminate" ? d.value = _ === !1 ? n.falseValue : n.trueValue : d.value = V.value ? n.falseValue : n.trueValue;
      else {
        let G = [...s.modelValue.value || []];
        if (o.value) {
          const pe = He().filter((Ue) => Ue.disabled()), ve = (Ue) => pe.some((St) => on(St.value(), Ue)), pt = s.allValues.value ?? [], xt = Nu(pt, G, ve, s.max.value);
          if (_ === !0 && xt.length <= G.length) return;
          G = _ === !1 && w.value !== !0 ? G.filter((Ue) => ve(Ue) || !gt(pt, Ue)) : xt;
        } else if (gt(G, n.value)) {
          const pe = G.findIndex((ve) => on(ve, n.value));
          G.splice(pe, 1);
        } else G.push(n.value);
        s.modelValue.value = G;
      }
      k.value && (u == null || u.handleControlInput({ value: D }));
    }
    k.value && ge(w, (p) => {
      u == null || u.reportControlState({ filled: p === !0 });
    });
    const le = us(l), ee = fs(), U = $o(), ie = W(() => {
      var p;
      if (!U["aria-label"])
        return q.value && l.value ? (p = document.querySelector(`[for="${q.value}"]`)) == null ? void 0 : p.innerText : void 0;
    });
    function oe() {
      const p = (_, D) => [_, D].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": p(U["aria-labelledby"], k.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": p(U["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": U["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function be() {
      u == null || u.handleControlFocus();
    }
    function Ce() {
      k.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let Ee;
    dn(() => {
      k.value && (Ee = u == null ? void 0 : u.registerControl({
        id: () => q.value,
        element: () => l.value,
        getValue: () => w.value,
        required: () => n.required,
        isFilled: (p) => p === !0
      }));
    }), xi(() => Ee == null ? void 0 : Ee());
    function He() {
      const p = s.allValues.value ?? [];
      return [...s.items].filter((_) => gt(p, _.value()));
    }
    const A = W(() => o.value && He().map((p) => p.id()).filter(Boolean).join(" ") || void 0);
    if (s) {
      const p = s.items, _ = {
        value: () => n.value,
        disabled: () => b.value,
        id: () => q.value
      };
      let D = f.value;
      dn(() => {
        a() && p.add(_);
      }), ge(a, (G) => {
        G ? (D ?? (D = `reka-checkbox-late-${++Du}`), f.value = D, p.add(_)) : (f.value = void 0, p.delete(_));
      }), xi(() => p.delete(_));
    }
    const y = Fu({
      disabled: b,
      state: w
    });
    return sr("checkbox", y, n, l, L), (p, _) => {
      var D, G, pe;
      return N(), K(fe, null, [(N(), de(Ao((D = M(s)) != null && D.rovingFocus.value ? M(s).RovingFocusItem : M(ht)), Se({
        ...(G = M(u)) == null ? void 0 : G.dataAttributes.value,
        "aria-controls": A.value,
        ...p.$attrs,
        ...M(ee),
        ...oe()
      }, {
        id: q.value,
        ref: M(r),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": M(or)(w.value) ? "mixed" : w.value,
        "aria-required": $.value,
        "aria-label": p.$attrs["aria-label"] || ie.value,
        "data-state": M(hs)(w.value),
        "aria-disabled": v.value ? "true" : void 0,
        "data-disabled": b.value ? "" : void 0,
        disabled: M(er)(b.value, n.as, n.asChild),
        focusable: (pe = M(s)) != null && pe.rovingFocus.value ? !b.value : void 0,
        onKeydown: sn(Dt(() => {
        }, ["prevent"]), ["enter"]),
        onClick: L,
        onFocus: be,
        onBlur: Ce
      }), {
        default: me(() => [Re(p.$slots, "default", {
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
      ])), !M(s) && I.value && M(le) ? (N(), de(M(ds), Se({
        key: 0,
        type: "checkbox",
        checked: !!w.value,
        name: I.value,
        value: e.value,
        disabled: b.value,
        required: $.value
      }, M(ee)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : Pe("v-if", !0)], 64);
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
    return (i, r) => (N(), de(M(Iu), { present: e.forceMount || M(or)(M(n).state.value) || M(n).state.value === !0 }, {
      default: me(() => [ne(M(ht), Se({
        ref: M(t),
        "data-state": M(hs)(M(n).state.value),
        "data-disabled": M(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, i.$attrs), {
        default: me(() => [Re(i.$slots, "default")]),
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
    const n = e, i = t, { mask: r, otp: l, placeholder: s, type: o, disabled: a, dir: f } = Ki(n), { forwardRef: u } = Lt(), { primitiveElement: d, currentElement: g } = lr(), b = pu(f), v = /* @__PURE__ */ os(n, "modelValue", i, {
      defaultValue: n.defaultValue ?? [],
      passive: !0,
      deep: !0
    }), k = W(() => Array.isArray(v.value) ? [...v.value] : []), q = J(/* @__PURE__ */ new Set()), I = /* @__PURE__ */ new WeakMap();
    function $(U, ie) {
      return I.get(U) ?? ie;
    }
    function V(U, ie) {
      ie !== void 0 && I.set(U, ie);
      const oe = [...q.value, U];
      oe.sort((be, Ce) => be.compareDocumentPosition(Ce) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1), q.value = new Set(oe);
    }
    const w = W(() => n.type === "number"), L = W(() => {
      const U = new Set(Array.from(q.value, $));
      return k.value.filter((ie, oe) => U.has(oe));
    }), le = W(() => L.value.length > 0 && L.value.length === q.value.size && L.value.every((U) => !!U || w.value && U === 0));
    Kl((U) => {
      const ie = g.value;
      ie && n.required && n.requireComplete && !le.value && (ie.setCustomValidity("Please fill in every PIN field."), U(() => ie.setCustomValidity("")));
    }), ge(v, () => {
      le.value && i("complete", L.value);
    }, {
      deep: !0,
      flush: "post"
    });
    const ee = Ku({
      modelValue: v,
      currentModelValue: k,
      mask: r,
      otp: l,
      placeholder: s,
      type: o,
      dir: b,
      disabled: a,
      isCompleted: le,
      inputElements: q,
      getModelIndex: $,
      onInputElementChange: V,
      isNumericMode: w
    });
    return sr("pin-input", ee, n), (U, ie) => (N(), de(M(ht), Se(U.$attrs, {
      ref: M(u),
      as: e.as,
      "as-child": e.asChild,
      dir: M(b),
      "data-complete": le.value ? "" : void 0,
      "data-disabled": M(a) ? "" : void 0
    }), {
      default: me(() => [Re(U.$slots, "default", { modelValue: M(v) }), ne(ki, {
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
          return (Ce = (be = Array.from(q.value)) == null ? void 0 : be[0]) == null ? void 0 : Ce.focus();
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
    const t = e, n = Eu(), i = Uu(), r = W(() => [...i.inputElements.value]), l = W(() => i.currentModelValue.value[t.index]), s = W(() => t.disabled || i.disabled.value), o = W(() => i.otp.value), a = W(() => i.mask.value), f = /^\d*$/, u = /\D/g, { primitiveElement: d, currentElement: g } = lr(), b = W(() => r.value.indexOf(g.value));
    function v() {
      var p;
      const y = b.value;
      y >= 0 && ((p = r.value[y + 1]) == null || p.focus());
    }
    const { isComposing: k, handleCompositionStart: q, handleCompositionEnd: I } = hu((y) => {
      const p = y.target, _ = y.data || p.value;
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
    function $(y) {
      var _;
      if (k.value || y.isComposing) return;
      const p = y.target;
      if ((((_ = y.data) == null ? void 0 : _.length) ?? 0) > 1) {
        Ee(p.value);
        return;
      }
      if (i.isNumericMode.value && !f.test(p.value)) {
        p.value = p.value.replace(u, "");
        return;
      }
      p.value = y.data || p.value.slice(-1), A(t.index, p.value), p.value && v();
    }
    function V() {
      _t(() => {
        const y = g.value;
        y && (!y.value && y === Kr() ? y.placeholder = "" : y.placeholder = i.placeholder.value);
      });
    }
    function w(y) {
      if (k.value || y.isComposing) return;
      const p = ee(), _ = p === -1 ? r.value : r.value.slice(0, p + 1);
      uu(y, Kr(), void 0, {
        itemsArray: _,
        focus: !0,
        loop: !1,
        arrowKeyOptions: "horizontal",
        dir: i.dir.value
      });
    }
    function L(y) {
      if (y.preventDefault(), y.target.value) A(t.index, "");
      else {
        const D = b.value - 1, G = r.value[D];
        G && !G.matches(":disabled, [data-disabled]") && (G.focus(), A(i.getModelIndex(G, D), ""));
      }
    }
    function le(y) {
      y.key === "Delete" && (y.preventDefault(), A(t.index, ""));
    }
    function ee() {
      return i.otp.value ? r.value.findIndex((y, p) => {
        const _ = i.currentModelValue.value[i.getModelIndex(y, p)];
        return _ === "" || _ === void 0;
      }) : -1;
    }
    function U() {
      const y = ee();
      if (y !== -1 && y < b.value) return r.value[y];
    }
    function ie(y) {
      const p = U();
      p && (y.preventDefault(), p.focus());
    }
    function oe(y) {
      if (!r.value.includes(y.relatedTarget)) {
        const D = U();
        if (D) {
          D.focus();
          return;
        }
      }
      y.target.setSelectionRange(1, 1), V();
    }
    function be(y) {
      V();
    }
    function Ce(y) {
      y.preventDefault();
      const p = y.clipboardData;
      if (!p) return;
      const _ = p.getData("text"), D = i.isNumericMode.value ? _.replace(u, "") : _;
      Ee(D);
    }
    function Ee(y) {
      var G;
      const p = [...i.currentModelValue.value], _ = y.length >= r.value.length ? 0 : b.value;
      if (_ < 0) return;
      const D = Math.min(_ + y.length, r.value.length);
      for (let pe = _; pe < D; pe++) {
        const ve = r.value[pe];
        if (ve.matches(":disabled, [data-disabled]")) continue;
        const pt = i.getModelIndex(ve, pe), xt = y[pe - _];
        if (i.isNumericMode.value) {
          const Ue = Number.parseInt(xt);
          if (Number.isNaN(Ue)) continue;
          p[pt] = Ue;
        } else p[pt] = xt;
        ve.focus();
      }
      i.modelValue.value = p, (G = r.value[D]) == null || G.focus();
    }
    function He(y) {
      let p = y.length - 1;
      for (; p >= 0 && y[p] === ""; )
        y.pop(), p--;
      return y;
    }
    function A(y, p) {
      const _ = [...i.currentModelValue.value];
      if (i.isNumericMode.value) {
        const D = +p;
        p === "" || isNaN(D) ? _[y] = void 0 : _[y] = D;
      } else _[y] = p;
      i.modelValue.value = He(_);
    }
    return ge(l, V), ge([g, () => t.index], ([y], p, _) => {
      if (!y) return;
      const D = y;
      i.onInputElementChange(D, t.index), _(() => {
        var G;
        return (G = i.inputElements) == null ? void 0 : G.value.delete(D);
      });
    }, { flush: "post" }), (y, p) => (N(), de(M(ht), {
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
      disabled: M(er)(s.value, t.as, t.asChild),
      "data-disabled": s.value ? "" : void 0,
      "data-complete": M(i).isCompleted.value ? "" : void 0,
      "data-reka-pin-input": "",
      "aria-label": b.value < 0 ? M(n)("pinInputLabel") : M(n)("pinInputLabelIndexed", {
        index: b.value + 1,
        total: r.value.length
      }),
      onInput: p[0] || (p[0] = (_) => $(_)),
      onKeydown: [
        sn(w, [
          "left",
          "right",
          "up",
          "down",
          "home",
          "end"
        ]),
        sn(L, ["backspace"]),
        sn(le, ["delete"])
      ],
      onMousedown: ie,
      onFocus: oe,
      onBlur: be,
      onPaste: Ce,
      onCompositionstart: M(q),
      onCompositionend: M(I)
    }, {
      default: me(() => [Re(y.$slots, "default")]),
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
    const n = e, i = t, { disabled: r } = Ki(n), l = ms(n, i, n.defaultValue ?? n.falseValue), s = W(() => l.value === n.trueValue);
    function o() {
      r.value || (l.value = s.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: a, currentElement: f } = Lt(), u = us(f), d = fs(), g = W(() => {
      var v;
      return n.id && f.value ? (v = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : v.innerText : void 0;
    }), b = Xu({
      checked: s,
      toggleCheck: o,
      disabled: r
    });
    return sr("switch", b, n, f), (v, k) => (N(), K(fe, null, [ne(M(ht), Se({
      id: e.id,
      ref: M(a),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": v.$attrs["aria-label"] || g.value,
      "aria-checked": s.value,
      "aria-required": e.required,
      "data-state": s.value ? "checked" : "unchecked",
      "data-disabled": M(r) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: M(er)(M(r), n.as, n.asChild)
    }, {
      ...M(d),
      ...v.$attrs
    }, {
      onClick: o,
      onKeydown: sn(Dt(o, ["prevent"]), ["enter"])
    }), {
      default: me(() => [Re(v.$slots, "default", {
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
    ]), M(u) && e.name ? (N(), de(M(ds), Se({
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
    ])) : Pe("v-if", !0)], 64));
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
    return Lt(), (n, i) => (N(), de(M(ht), {
      "data-state": M(t).checked.value ? "checked" : "unchecked",
      "data-disabled": M(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: me(() => [Re(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), tc = ec;
function zr(e) {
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
  props: /* @__PURE__ */ Dn({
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
  emits: /* @__PURE__ */ Dn(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, i = Xi(e, "modelValue"), r = t, l = Gi(), s = J(), o = J(), a = J(!1), f = J(""), u = J(-1), d = W(
      () => n.multiple ? i.value ?? [] : i.value == null ? [] : [i.value]
    ), g = W(
      () => n.options.map(
        (A) => typeof A == "string" ? { value: A, label: A } : A
      )
    ), b = W(
      () => new Map(g.value.map((A) => [A.value, A.label]))
    ), v = W(
      () => g.value.map((A) => {
        const y = n.grouped ? A.group || "سایر" : "";
        return {
          item: A,
          key: y,
          term: zr(A.label + " " + y + " " + (A.keywords || ""))
        };
      })
    ), k = W(() => {
      const A = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const y = zr(f.value);
      for (const { item: _, key: D, term: G } of v.value)
        G.includes(y) && (A.has(D) || A.set(D, []), A.get(D).push(_));
      let p = 0;
      return Array.from(A, ([_, D]) => ({
        name: _,
        rows: D.map((G) => ({ ...G, index: p++ }))
      }));
    }), q = W(() => k.value.flatMap((A) => A.rows)), I = (A) => d.value.includes(A.value), $ = (A) => A.disabled || !I(A) && n.multiple && n.max != null && d.value.length >= n.max, V = W(() => q.value.filter((A) => !$(A)));
    function w(A) {
      u.value = A, _t(
        () => {
          var y, p;
          return (p = (y = s.value) == null ? void 0 : y.querySelector('[data-active="true"]')) == null ? void 0 : p.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function L() {
      var A;
      w(((A = V.value.find(I) || V.value[0]) == null ? void 0 : A.index) ?? -1);
    }
    ge(V, () => {
      a.value && L();
    }), ge(f, (A) => r("search", A)), ge(
      () => n.disabled,
      (A) => {
        A && oe();
      }
    );
    function le() {
      o.value.focus(), a.value ? oe() : ie();
    }
    const ee = J();
    function U() {
      if (!a.value || !ee.value) return;
      const A = s.value.getBoundingClientRect(), y = ee.value, p = Math.max(A.width, 184), _ = getComputedStyle(s.value).direction === "rtl" ? A.right - p : A.left, D = innerHeight - A.bottom < 190 && A.top > innerHeight - A.bottom;
      Object.assign(y.style, {
        width: p + "px",
        left: Math.max(8, Math.min(_, innerWidth - p - 8)) + "px",
        top: D ? "auto" : A.bottom + 5 + "px",
        bottom: D ? innerHeight - A.top + 5 + "px" : "auto"
      });
    }
    ge(a, (A, y, p) => {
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
      i.value = d.value.filter((y) => y !== A), o.value.focus();
    }
    function Ce(A) {
      !A || $(A) || (n.multiple ? (I(A) ? be(A.value) : i.value = [...d.value, A.value], f.value = "") : (n.navigation ? r("navigate", A.value) : i.value = A.value, oe()), o.value.focus());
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
        A.preventDefault(), a.value ? Ce(q.value[u.value]) : ie();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(A.key) || n.searchable && ["Home", "End"].includes(A.key) && f.value)
        return;
      A.preventDefault();
      const y = V.value, p = a.value;
      if (ie(), !y.length) return;
      const _ = y.findIndex((G) => G.index === u.value), D = A.key === "Home" ? 0 : A.key === "End" ? y.length - 1 : p ? (_ + (A.key === "ArrowDown" ? 1 : -1) + y.length) % y.length : A.key === "ArrowUp" ? y.length - 1 : Math.max(_, 0);
      w(y[D].index);
    }
    function He(A) {
      var y;
      !s.value.contains(A.target) && !((y = s.value.closest("dialog")) != null && y.contains(A.target)) && oe();
    }
    return dn(() => document.addEventListener("pointerdown", He)), yn(() => document.removeEventListener("pointerdown", He)), (A, y) => (N(), K("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: y[4] || (y[4] = (p) => {
        s.value.contains(p.relatedTarget) || oe();
      })
    }, [
      ce("label", { for: M(l) }, re(e.label), 9, nc),
      ce("div", ic, [
        ce("input", {
          ref_key: "input",
          ref: o,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !d.value.some((p) => p != null && p !== ""),
          id: M(l),
          "aria-expanded": a.value,
          "aria-controls": M(l) + "-list",
          "aria-activedescendant": a.value && u.value >= 0 ? M(l) + "-opt" + u.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: a.value && e.searchable ? f.value : e.multiple ? "" : b.value.get(i.value) ?? i.value ?? "",
          placeholder: a.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: Ee,
          onClick: ie,
          onInput: y[0] || (y[0] = (p) => {
            ie(), f.value = p.target.value;
          })
        }, null, 40, rc),
        e.clearable && d.value.length ? (N(), K("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: y[1] || (y[1] = (p) => {
            i.value = e.multiple ? [] : null, oe(), o.value.focus();
          })
        }, " × ", 8, lc)) : Pe("", !0),
        ce("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": a.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: y[2] || (y[2] = Dt(() => {
          }, ["prevent"])),
          onClick: le
        }, [...y[5] || (y[5] = [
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
        ref: ee,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: M(l) + "-list",
        onMousedown: y[3] || (y[3] = Dt(() => {
        }, ["prevent"]))
      }, [
        (N(!0), K(fe, null, Nt(k.value, (p) => (N(), K("div", {
          key: p.name,
          role: p.name ? "group" : void 0,
          "aria-label": p.name || void 0
        }, [
          p.name ? (N(), K("strong", uc, re(p.name), 1)) : Pe("", !0),
          (N(!0), K(fe, null, Nt(p.rows, (_) => (N(), K("div", {
            key: _.value,
            "data-value": _.value,
            role: "option",
            id: M(l) + "-opt" + _.index,
            "aria-selected": I(_),
            "aria-disabled": !!$(_),
            "data-active": u.value === _.index,
            onClick: (D) => Ce(_)
          }, [
            ot(re(_.label), 1),
            ce("span", fc, re(I(_) ? "✓" : ""), 1)
          ], 8, cc))), 128))
        ], 8, ac))), 128)),
        q.value.length ? Pe("", !0) : (N(), K("p", dc, re(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, oc), [
        [is, a.value]
      ]),
      e.multiple && d.value.length ? (N(), K("div", hc, [
        (N(!0), K(fe, null, Nt(d.value, (p) => (N(), K("span", {
          class: "pill",
          key: p
        }, [
          ot(re(b.value.get(p) ?? p), 1),
          ce("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (b.value.get(p) ?? p),
            onClick: (_) => be(p)
          }, " × ", 8, pc)
        ]))), 128))
      ])) : Pe("", !0),
      e.multiple && e.max != null ? (N(), K("small", mc, re(d.value.length) + " از " + re(e.max) + " انتخاب شده", 1)) : Pe("", !0)
    ], 544));
  }
}, gc = {
  __name: "SelectBox",
  setup(e) {
    const t = J(), n = gl([]), i = J(), r = J(""), l = J(!1), s = J(!1);
    let o = "";
    function a() {
      var v, k, q;
      const u = (v = t.value) == null ? void 0 : v.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (I, $) => ({ label: I.label, value: $, disabled: I.disabled })), g = JSON.stringify(d);
      g !== o && (n.value = d, o = g), i.value = u.selectedIndex < 0 ? null : u.selectedIndex, l.value = u.disabled, s.value = u.required && !u.value;
      const b = u.closest("label");
      r.value = u.getAttribute("aria-label") || ((q = (k = b == null ? void 0 : b.firstChild) == null ? void 0 : k.textContent) == null ? void 0 : q.trim()) || u.name || "انتخاب";
    }
    function f(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), _t(a);
    }
    return dn(a), qn(a), (u, d) => (N(), K("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      ce("span", {
        hidden: "",
        onChange: a,
        onInvalidCapture: d[0] || (d[0] = Dt((g) => {
          var b;
          return (b = t.value.querySelector("input")) == null ? void 0 : b.focus();
        }, ["prevent"]))
      }, [
        Re(u.$slots, "default")
      ], 32),
      ne(vc, {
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
}, bc = { class: "ck-field" }, yc = ["aria-required", "id", "aria-describedby", "aria-invalid"], _c = ["value"], xc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Sc = ["aria-required", "id", "aria-describedby", "aria-invalid"], wc = ["id"], Cc = { key: 1 }, vi = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ Dn({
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
    const t = Xi(e, "modelValue"), n = Gi();
    return (i, r) => (N(), K("div", bc, [
      ne(M(Ru), { for: M(n) }, {
        default: me(() => [
          ot(re(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (N(), de(gc, { key: 0 }, {
        default: me(() => [
          Yt(ce("select", Se(i.$attrs, {
            "aria-required": !!i.$attrs.required || i.$attrs.required === "",
            id: M(n),
            "onUpdate:modelValue": r[0] || (r[0] = (l) => t.value = l),
            "aria-describedby": M(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (N(!0), K(fe, null, Nt(e.options, (l) => (N(), K("option", {
              key: l,
              value: l
            }, re(l), 9, _c))), 128))
          ], 16, yc), [
            [rs, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Yt((N(), K("textarea", Se({ key: 1 }, i.$attrs, {
        "aria-required": !!i.$attrs.required || i.$attrs.required === "",
        id: M(n),
        "onUpdate:modelValue": r[1] || (r[1] = (l) => t.value = l),
        "aria-describedby": M(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, xc)), [
        [$i, t.value]
      ]) : Yt((N(), K("input", Se({ key: 2 }, i.$attrs, {
        "aria-required": !!i.$attrs.required || i.$attrs.required === "",
        id: M(n),
        "onUpdate:modelValue": r[2] || (r[2] = (l) => t.value = l),
        "aria-describedby": M(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Sc)), [
        [Fa, t.value]
      ]),
      Re(i.$slots, "action", { id: M(n) }),
      Yt(ce("small", {
        id: M(n) + "-hint",
        class: gn({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        !e.error && e.help ? Re(i.$slots, "hintIcon", { key: 0 }) : Pe("", !0),
        ot(re(e.error || e.help), 1),
        e.counter && !e.error && i.$attrs.maxlength ? (N(), K("span", Cc, re(String(t.value ?? "").length) + " از " + re(i.$attrs.maxlength) + " نویسه", 1)) : Pe("", !0)
      ], 10, wc), [
        [is, e.error || e.help || e.counter]
      ])
    ]));
  }
}), Ec = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Ac = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Wr = {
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
      class: gn(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (N(), K("span", Ac)) : Re(t.$slots, "icon", { key: 1 }),
      Re(t.$slots, "default")
    ], 10, Ec));
  }
}, Ic = ["width", "height"], Mc = ["innerHTML"], $c = ["href"], vs = {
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
      }, null, 8, Mc)) : (N(), K("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, $c))
    ], 8, Ic));
  }
}, Tc = { class: "lab-choice" }, kc = { key: 0 }, Gr = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ Dn({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Xi(e, "modelValue");
    return (n, i) => (N(), K("label", Tc, [
      e.kind === "switch" ? (N(), de(M(Qu), Se({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": i[0] || (i[0] = (r) => t.value = r)
      }, n.$attrs), {
        default: me(() => [
          ne(M(tc))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (N(), de(M(ju), Se({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": i[1] || (i[1] = (r) => t.value = r)
      }), {
        default: me(() => [
          ne(M(Hu), null, {
            default: me(() => [
              e.mixed ? (N(), K("span", kc, "−")) : (N(), de(vs, {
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
}), Oc = ["autocomplete"], Vc = { key: 0 }, Pc = { key: 1 }, Rc = { key: 2 }, Nc = {
  key: 2,
  href: "#otp"
}, qc = ["role"], Fc = ["href"], Dc = ["href"], Bc = {
  __name: "AuthPages",
  props: {
    id: String,
    request: Function,
    en: Boolean,
    gate: Boolean
  },
  setup(e) {
    const t = e, n = (q, I) => t.en ? I : q, i = J(!1), r = J(!1), l = J(""), s = J(""), o = J(""), a = J([]), f = J(!1), u = J(!1), d = J(""), g = J(30), b = t.id === "otp" && setInterval(() => {
      g.value && g.value--;
    }, 1e3);
    yn(() => clearInterval(b));
    function v(q) {
      q.target instanceof HTMLInputElement && (q.target.value = q.target.value.replace(
        /[۰-۹٠-٩]/g,
        (I) => I.charCodeAt(0) & 15
      ));
    }
    async function k(q) {
      if (!i.value) {
        if (r.value = !1, t.id !== "otp") {
          const I = q.target.querySelector("input:invalid");
          if (I) {
            d.value = I.type === "email" ? n("نشانی ایمیل معتبر وارد کنید.", "Enter a valid email address.") : n("رمز عبور را با طول مجاز وارد کنید.", "Enter a valid password."), I.focus();
            return;
          }
        }
        if (t.id === "otp" && a.value.join("") !== "123456") {
          d.value = "کد اشتباه است. دوباره تلاش کنید.";
          return;
        }
        if (t.request) {
          i.value = !0;
          try {
            d.value = await t.request({
              name: l.value.trim(),
              email: s.value.trim(),
              password: o.value
            }), !d.value && t.id === "signup" && (l.value = s.value = o.value = "", u.value = f.value = !1, r.value = !0, d.value = n("حساب همکار ساخته شد.", "Staff account created."));
          } catch {
            d.value = n(
              "اتصال برقرار نشد. دوباره تلاش کنید.",
              "Connection failed. Try again."
            );
          } finally {
            i.value = !1;
          }
          return;
        }
        r.value = !0, d.value = "نمونه با موفقیت تأیید شد.", o.value = "";
      }
    }
    return (q, I) => (N(), K("form", {
      class: "suite auth-preview",
      autocomplete: e.request ? "on" : "off",
      novalidate: "",
      onSubmit: Dt(k, ["prevent"]),
      onInput: I[7] || (I[7] = ($) => d.value = "")
    }, [
      ce("h2", null, re(e.id === "login" ? n("ورود به کاروانک", "Sign in to Carvanak") : e.id === "signup" ? n("ساخت حساب", "Create account") : "تأیید شمارهٔ همراه"), 1),
      e.request && e.id === "signup" ? (N(), K("small", Vc, re(n(
        "حساب همکار بدون دسترسی به ماژول‌ها ساخته می‌شود.",
        "New staff accounts start without module permissions."
      )), 1)) : e.request && e.gate ? (N(), K("small", Pc, re(n(
        "برای ساخت حساب همکار، با حساب مالک وارد شوید.",
        "Sign in as the owner to create a staff account."
      )), 1)) : e.request ? Pe("", !0) : (N(), K("small", Rc, "نمونهٔ محلی · از اطلاعات آزمایشی استفاده کنید.")),
      e.id === "otp" ? (N(), K(fe, { key: 3 }, [
        I[8] || (I[8] = ce("span", null, "کد نمونه برای ۰۹۱۲•••۱۲۳۴ برابر ۱۲۳۴۵۶ است.", -1)),
        ne(M(Wu), {
          class: "pin-row",
          onInputCapture: v,
          dir: "ltr",
          type: "number",
          otp: "",
          modelValue: a.value,
          "onUpdate:modelValue": I[0] || (I[0] = ($) => a.value = $),
          "aria-label": "کد تأیید"
        }, {
          default: me(() => [
            (N(), K(fe, null, Nt(6, ($) => ne(M(Ju), {
              key: $,
              index: $ - 1,
              "aria-label": "رقم " + $
            }, null, 8, ["index", "aria-label"])), 64))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        ne(Wr, {
          type: "button",
          variant: "ghost",
          disabled: g.value > 0,
          onClick: I[1] || (I[1] = ($) => {
            g.value = 30, a.value = [], d.value = "کد نمونه دوباره فعال شد.";
          })
        }, {
          default: me(() => [
            ot("ارسال مجدد " + re(g.value ? g.value.toLocaleString("fa") + " ثانیه" : ""), 1)
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 64)) : (N(), K(fe, { key: 4 }, [
        e.id === "signup" ? (N(), de(vi, {
          key: 0,
          label: n("نام و نام خانوادگی", "Full name"),
          autocomplete: "name",
          name: "name",
          maxlength: "150",
          required: "",
          modelValue: l.value,
          "onUpdate:modelValue": I[2] || (I[2] = ($) => l.value = $)
        }, null, 8, ["label", "modelValue"])) : Pe("", !0),
        ne(vi, {
          label: n("ایمیل", "Email"),
          autocomplete: "username",
          name: "email",
          type: "email",
          placeholder: "name@example.com",
          dir: "ltr",
          required: "",
          modelValue: s.value,
          "onUpdate:modelValue": I[3] || (I[3] = ($) => s.value = $)
        }, null, 8, ["label", "modelValue"]),
        ne(vi, {
          label: n("رمز عبور", "Password"),
          name: "password",
          type: f.value ? "text" : "password",
          autocomplete: e.id === "signup" ? "new-password" : "current-password",
          dir: "ltr",
          required: "",
          minlength: e.id === "signup" ? 12 : 1,
          help: e.id === "signup" ? n("حداقل ۱۲ نویسه", "At least 12 characters") : "",
          modelValue: o.value,
          "onUpdate:modelValue": I[4] || (I[4] = ($) => o.value = $)
        }, null, 8, ["label", "type", "autocomplete", "minlength", "help", "modelValue"]),
        ne(Gr, {
          modelValue: f.value,
          "onUpdate:modelValue": I[5] || (I[5] = ($) => f.value = $)
        }, {
          default: me(() => [
            ot(re(n("نمایش رمز عبور", "Show password")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        e.id === "signup" ? (N(), de(Gr, {
          key: 1,
          modelValue: u.value,
          "onUpdate:modelValue": I[6] || (I[6] = ($) => u.value = $)
        }, {
          default: me(() => [
            ot(re(e.request ? n(
              "ساخت حساب بدون دسترسی را تأیید می‌کنم",
              "Create this account without permissions"
            ) : "شرایط استفاده را می‌پذیرم"), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])) : e.request ? Pe("", !0) : (N(), K("a", Nc, "ورود با کد یک‌بارمصرف"))
      ], 64)),
      ne(Wr, {
        type: "submit",
        busy: i.value,
        disabled: e.id === "otp" ? a.value.length !== 6 : e.id === "signup" && (!u.value || !l.value.trim())
      }, {
        default: me(() => [
          ot(re(e.id === "login" ? n("ورود", "Sign in") : e.id === "signup" ? n("ثبت‌نام", "Create account") : "تأیید کد"), 1)
        ]),
        _: 1
      }, 8, ["busy", "disabled"]),
      d.value ? (N(), K("output", {
        key: 5,
        role: r.value ? "status" : "alert"
      }, re(d.value), 9, qc)) : Pe("", !0),
      e.request ? (N(), K("a", {
        key: 6,
        href: e.gate ? "/admin" : "/admin/signup"
      }, re(e.id === "signup" ? n("بازگشت به پیشخوان", "Back to dashboard") : e.gate ? n("بازگشت به ورود", "Back to sign in") : n("ساخت حساب همکار", "Create staff account")), 9, Fc)) : (N(), K("a", {
        key: 7,
        href: e.id === "login" ? "#signup" : "#login"
      }, re(e.id === "login" ? "ساخت حساب جدید" : "بازگشت به ورود"), 9, Dc))
    ], 40, Oc));
  }
}, jc = { class: "status-art" }, Lc = {
  viewBox: "0 0 180 104",
  width: "216",
  "aria-hidden": "true"
}, Hc = {
  transform: "translate(40 4)",
  "stroke-width": "4",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, Uc = ["d"], Kc = { key: 0 }, zc = ["href"], Wc = {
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
    return (i, r) => (N(), K("div", jc, [
      (N(), K("svg", Lc, [
        r[1] || (r[1] = ce("circle", {
          cx: "90",
          cy: "52",
          r: "51",
          fill: "var(--primary-soft)"
        }, null, -1)),
        ce("g", Hc, [
          ce("path", {
            d: n[e.id][2],
            stroke: "var(--primary-text)"
          }, null, 8, Uc),
          r[0] || (r[0] = ce("path", {
            d: "M-17 36h14m-7-7v14M93 70h12m-6-6v12",
            stroke: "var(--accent)"
          }, null, -1))
        ])
      ])),
      e.id !== "development" ? (N(), K("strong", Kc, re(e.id), 1)) : Pe("", !0),
      ce("h2", null, re((e.en ? t : n)[e.id][0]), 1),
      ce("p", null, re((e.en ? t : n)[e.id][1]), 1),
      ce("a", {
        href: e.home || (e.id === "403" ? "#login" : "#table")
      }, re(e.home ? e.en ? "Back to administration" : "بازگشت به پنل مدیریت" : e.id === "403" ? "ورود با حساب دیگر" : "بازگشت به فهرست"), 9, zc)
    ]));
  }
}, Gc = { class: "access" }, Jc = ["aria-pressed", "aria-label"], Yc = {
  __name: "Access",
  setup(e) {
    const t = document.body.dataset.mode, n = t === "signup", i = location.pathname === "/admin/signup", r = document.documentElement.lang === "en", l = (a, f) => r ? f : a, s = J(localStorage.getItem("admin-theme") === "dark");
    Kl(() => {
      document.body.classList.toggle("dark", s.value), localStorage.setItem("admin-theme", s.value ? "dark" : "light");
    });
    async function o({ name: a, email: f, password: u }) {
      const d = await fetch(n ? "/admin/api/team" : "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
        body: JSON.stringify(
          n ? { name: a, member: { email: f }, password: u } : { Email: f, Password: u }
        )
      });
      return d.status === 204 ? (n || location.replace(i ? "/admin/signup" : "/admin"), "") : d.status === 429 ? l(
        "کمی صبر کنید و دوباره تلاش کنید.",
        "Please wait before trying again."
      ) : d.status >= 500 ? l(
        "سرویس در دسترس نیست. دوباره تلاش کنید.",
        "Service unavailable. Try again."
      ) : n ? [401, 403].includes(d.status) ? l(
        "دوباره با حساب مالک وارد شوید.",
        "Please sign in again as the owner."
      ) : l(
        "ساخت حساب ممکن نشد. ایمیل و تکراری نبودن آن را بررسی کنید.",
        "Check that the email is valid and unused."
      ) : l("ایمیل یا رمز عبور درست نیست.", "Incorrect email or password.");
    }
    return (a, f) => (N(), K("main", Gc, [
      ce("button", {
        class: "icon outline",
        "aria-pressed": s.value,
        "aria-label": l("تغییر روشنایی", "Toggle theme"),
        onClick: f[0] || (f[0] = (u) => s.value = !s.value)
      }, [
        ne(vs, {
          name: s.value ? "sun" : "moon"
        }, null, 8, ["name"])
      ], 8, Jc),
      n || M(t) === "login" ? (N(), de(Bc, {
        key: 0,
        id: M(t),
        request: o,
        en: r,
        gate: i
      }, null, 8, ["id"])) : (N(), de(Wc, {
        key: 1,
        id: M(t),
        en: r,
        home: "/admin"
      }, null, 8, ["id"]))
    ]));
  }
};
Ka(Yc).mount("#lab");
