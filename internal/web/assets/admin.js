/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Sa(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Ve = {}, pl = [], Tt = () => {
}, Ki = () => !1, On = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), xa = (e) => e.startsWith("onUpdate:"), _e = Object.assign, Va = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, fo = Object.prototype.hasOwnProperty, Pe = (e, t) => fo.call(e, t), ke = Array.isArray, gl = (e) => Gl(e) === "[object Map]", Vl = (e) => Gl(e) === "[object Set]", Za = (e) => Gl(e) === "[object Date]", Ce = (e) => typeof e == "function", ze = (e) => typeof e == "string", Ct = (e) => typeof e == "symbol", Ae = (e) => e !== null && typeof e == "object", Wi = (e) => (Ae(e) || Ce(e)) && Ce(e.then) && Ce(e.catch), Ji = Object.prototype.toString, Gl = (e) => Ji.call(e), vo = (e) => Gl(e).slice(8, -1), Gi = (e) => Gl(e) === "[object Object]", Ta = (e) => ze(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Al = /* @__PURE__ */ Sa(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), An = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, mo = /-\w/g, pt = An(
  (e) => e.replace(mo, (t) => t.slice(1).toUpperCase())
), ho = /\B([A-Z])/g, Ft = An(
  (e) => e.replace(ho, "-$1").toLowerCase()
), Un = An((e) => e.charAt(0).toUpperCase() + e.slice(1)), Wn = An(
  (e) => e ? `on${Un(e)}` : ""
), rt = (e, t) => !Object.is(e, t), on = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, Xi = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, vn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Qa;
const Mn = () => Qa || (Qa = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Wt(e) {
  if (ke(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = ze(n) ? bo(n) : Wt(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (ze(e) || Ae(e))
    return e;
}
const po = /;(?![^(]*\))/g, go = /:([^]+)/, yo = /\/\*[^]*?\*\//g;
function bo(e) {
  const t = {};
  return e.replace(yo, "").split(po).forEach((l) => {
    if (l) {
      const n = l.split(go);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Fe(e) {
  let t = "";
  if (ze(e))
    t = e;
  else if (ke(e))
    for (let l = 0; l < e.length; l++) {
      const n = Fe(e[l]);
      n && (t += n + " ");
    }
  else if (Ae(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const ko = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", wo = /* @__PURE__ */ Sa(ko);
function Yi(e) {
  return !!e || e === "";
}
function Co(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = ul(e[n], t[n]);
  return l;
}
function ul(e, t) {
  if (e === t) return !0;
  let l = Za(e), n = Za(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = Ct(e), n = Ct(t), l || n)
    return e === t;
  if (l = ke(e), n = ke(t), l || n)
    return l && n ? Co(e, t) : !1;
  if (l = Ae(e), n = Ae(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), u = t.hasOwnProperty(s);
      if (o && !u || !o && u || !ul(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Pa(e, t) {
  return e.findIndex((l) => ul(l, t));
}
const Zi = (e) => !!(e && e.__v_isRef === !0), m = (e) => ze(e) ? e : e == null ? "" : ke(e) || Ae(e) && (e.toString === Ji || !Ce(e.toString)) ? Zi(e) ? m(e.value) : JSON.stringify(e, Qi, 2) : String(e), Qi = (e, t) => Zi(t) ? Qi(e, t.value) : gl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[Jn(n, i) + " =>"] = a, l),
    {}
  )
} : Vl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => Jn(l))
} : Ct(t) ? Jn(t) : Ae(t) && !ke(t) && !Gi(t) ? String(t) : t, Jn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Ct(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ut;
class $o {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = ut, !t && ut && (this.index = (ut.scopes || (ut.scopes = [])).push(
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
      const l = ut;
      try {
        return ut = this, t();
      } finally {
        ut = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = ut, ut = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (ut = this.prevScope, this.prevScope = void 0);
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
function So() {
  return ut;
}
let Me;
const Gn = /* @__PURE__ */ new WeakSet();
class _i {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ut && ut.active && ut.effects.push(this);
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
    this.flags |= 2, _a(this), ls(this);
    const t = Me, l = wt;
    Me = this, wt = !0;
    try {
      return this.fn();
    } finally {
      ns(this), Me = t, wt = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Oa(t);
      this.deps = this.depsTail = void 0, _a(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Gn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    ia(this) && this.run();
  }
  get dirty() {
    return ia(this);
  }
}
let es = 0, Ul, Ml;
function ts(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ml, Ml = e;
    return;
  }
  e.next = Ul, Ul = e;
}
function Ia() {
  es++;
}
function Ea() {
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
  for (; Ul; ) {
    let t = Ul;
    for (Ul = void 0; t; ) {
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
    n.version === -1 ? (n === l && (l = a), Oa(n), xo(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function ia(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (as(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function as(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ll) || (e.globalVersion = Ll, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ia(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = Me, n = wt;
  Me = e, wt = !0;
  try {
    ls(e);
    const a = e.fn(e._value);
    (t.version === 0 || rt(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    Me = l, wt = n, ns(e), e.flags &= -3;
  }
}
function Oa(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Oa(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function xo(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let wt = !0;
const is = [];
function Nt() {
  is.push(wt), wt = !1;
}
function Dt() {
  const e = is.pop();
  wt = e === void 0 ? !0 : e;
}
function _a(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = Me;
    Me = void 0;
    try {
      t();
    } finally {
      Me = l;
    }
  }
}
let Ll = 0;
class Vo {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Rn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Me || !wt || Me === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== Me)
      l = this.activeLink = new Vo(Me, this), Me.deps ? (l.prevDep = Me.depsTail, Me.depsTail.nextDep = l, Me.depsTail = l) : Me.deps = Me.depsTail = l, ss(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = Me.depsTail, l.nextDep = void 0, Me.depsTail.nextDep = l, Me.depsTail = l, Me.deps === l && (Me.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, Ll++, this.notify(t);
  }
  notify(t) {
    Ia();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Ea();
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
const sa = /* @__PURE__ */ new WeakMap(), ol = Symbol(
  ""
), oa = Symbol(
  ""
), Fl = Symbol(
  ""
);
function tt(e, t, l) {
  if (wt && Me) {
    let n = sa.get(e);
    n || sa.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new Rn()), a.map = n, a.key = l), a.track();
  }
}
function Ut(e, t, l, n, a, i) {
  const s = sa.get(e);
  if (!s) {
    Ll++;
    return;
  }
  const o = (u) => {
    u && u.trigger();
  };
  if (Ia(), t === "clear")
    s.forEach(o);
  else {
    const u = ke(e), r = u && Ta(l);
    if (u && l === "length") {
      const c = Number(n);
      s.forEach((p, h) => {
        (h === "length" || h === Fl || !Ct(h) && h >= c) && o(p);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), r && o(s.get(Fl)), t) {
        case "add":
          u ? r && o(s.get("length")) : (o(s.get(ol)), gl(e) && o(s.get(oa)));
          break;
        case "delete":
          u || (o(s.get(ol)), gl(e) && o(s.get(oa)));
          break;
        case "set":
          gl(e) && o(s.get(ol));
          break;
      }
  }
  Ea();
}
function cl(e) {
  const t = Te(e);
  return t === e ? t : (tt(t, "iterate", Fl), yt(e) ? t : t.map(Ye));
}
function jn(e) {
  return tt(e = Te(e), "iterate", Fl), e;
}
const To = {
  __proto__: null,
  [Symbol.iterator]() {
    return Xn(this, Symbol.iterator, Ye);
  },
  concat(...e) {
    return cl(this).concat(
      ...e.map((t) => ke(t) ? cl(t) : t)
    );
  },
  entries() {
    return Xn(this, "entries", (e) => (e[1] = Ye(e[1]), e));
  },
  every(e, t) {
    return Et(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Et(this, "filter", e, t, (l) => l.map(Ye), arguments);
  },
  find(e, t) {
    return Et(this, "find", e, t, Ye, arguments);
  },
  findIndex(e, t) {
    return Et(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Et(this, "findLast", e, t, Ye, arguments);
  },
  findLastIndex(e, t) {
    return Et(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Et(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Yn(this, "includes", e);
  },
  indexOf(...e) {
    return Yn(this, "indexOf", e);
  },
  join(e) {
    return cl(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Yn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Et(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Pl(this, "pop");
  },
  push(...e) {
    return Pl(this, "push", e);
  },
  reduce(e, ...t) {
    return ei(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ei(this, "reduceRight", e, t);
  },
  shift() {
    return Pl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Et(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Pl(this, "splice", e);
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
    return Pl(this, "unshift", e);
  },
  values() {
    return Xn(this, "values", Ye);
  }
};
function Xn(e, t, l) {
  const n = jn(e), a = n[t]();
  return n !== e && !yt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const Po = Array.prototype;
function Et(e, t, l, n, a, i) {
  const s = jn(e), o = s !== e && !yt(e), u = s[t];
  if (u !== Po[t]) {
    const p = u.apply(e, i);
    return o ? Ye(p) : p;
  }
  let r = l;
  s !== e && (o ? r = function(p, h) {
    return l.call(this, Ye(p), h, e);
  } : l.length > 2 && (r = function(p, h) {
    return l.call(this, p, h, e);
  }));
  const c = u.call(s, r, n);
  return o && a ? a(c) : c;
}
function ei(e, t, l, n) {
  const a = jn(e);
  let i = l;
  return a !== e && (yt(e) ? l.length > 3 && (i = function(s, o, u) {
    return l.call(this, s, o, u, e);
  }) : i = function(s, o, u) {
    return l.call(this, s, Ye(o), u, e);
  }), a[t](i, ...n);
}
function Yn(e, t, l) {
  const n = Te(e);
  tt(n, "iterate", Fl);
  const a = n[t](...l);
  return (a === -1 || a === !1) && Ra(l[0]) ? (l[0] = Te(l[0]), n[t](...l)) : a;
}
function Pl(e, t, l = []) {
  Nt(), Ia();
  const n = Te(e)[t].apply(e, l);
  return Ea(), Dt(), n;
}
const Io = /* @__PURE__ */ Sa("__proto__,__v_isRef,__isVue"), os = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ct)
);
function Eo(e) {
  Ct(e) || (e = String(e));
  const t = Te(this);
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
      return n === (a ? i ? Lo : fs : i ? cs : ds).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = ke(t);
    if (!a) {
      let u;
      if (s && (u = To[l]))
        return u;
      if (l === "hasOwnProperty")
        return Eo;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Qe(t) ? t : n
    );
    if ((Ct(l) ? os.has(l) : Io(l)) || (a || tt(t, "get", l), i))
      return o;
    if (Qe(o)) {
      const u = s && Ta(l) ? o : o.value;
      return a && Ae(u) ? ra(u) : u;
    }
    return Ae(o) ? a ? ra(o) : Ua(o) : o;
  }
}
class rs extends us {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const u = Yt(i);
      if (!yt(n) && !Yt(n) && (i = Te(i), n = Te(n)), !ke(t) && Qe(i) && !Qe(n))
        return u || (i.value = n), !0;
    }
    const s = ke(t) && Ta(l) ? Number(l) < t.length : Pe(t, l), o = Reflect.set(
      t,
      l,
      n,
      Qe(t) ? t : a
    );
    return t === Te(a) && (s ? rt(n, i) && Ut(t, "set", l, n) : Ut(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Pe(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && Ut(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!Ct(l) || !os.has(l)) && tt(t, "has", l), n;
  }
  ownKeys(t) {
    return tt(
      t,
      "iterate",
      ke(t) ? "length" : ol
    ), Reflect.ownKeys(t);
  }
}
class Oo extends us {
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
const Ao = /* @__PURE__ */ new rs(), Uo = /* @__PURE__ */ new Oo(), Mo = /* @__PURE__ */ new rs(!0);
const ua = (e) => e, _l = (e) => Reflect.getPrototypeOf(e);
function Ro(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Te(a), s = gl(i), o = e === "entries" || e === Symbol.iterator && s, u = e === "keys" && s, r = a[e](...n), c = l ? ua : t ? mn : Ye;
    return !t && tt(
      i,
      "iterate",
      u ? oa : ol
    ), {
      // iterator protocol
      next() {
        const { value: p, done: h } = r.next();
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
function en(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function jo(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Te(i), o = Te(a);
      e || (rt(a, o) && tt(s, "get", a), tt(s, "get", o));
      const { has: u } = _l(s), r = t ? ua : e ? mn : Ye;
      if (u.call(s, a))
        return r(i.get(a));
      if (u.call(s, o))
        return r(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && tt(Te(a), "iterate", ol), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Te(i), o = Te(a);
      return e || (rt(a, o) && tt(s, "has", a), tt(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, u = Te(o), r = t ? ua : e ? mn : Ye;
      return !e && tt(u, "iterate", ol), o.forEach((c, p) => a.call(i, r(c), r(p), s));
    }
  };
  return _e(
    l,
    e ? {
      add: en("add"),
      set: en("set"),
      delete: en("delete"),
      clear: en("clear")
    } : {
      add(a) {
        !t && !yt(a) && !Yt(a) && (a = Te(a));
        const i = Te(this);
        return _l(i).has.call(i, a) || (i.add(a), Ut(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !yt(i) && !Yt(i) && (i = Te(i));
        const s = Te(this), { has: o, get: u } = _l(s);
        let r = o.call(s, a);
        r || (a = Te(a), r = o.call(s, a));
        const c = u.call(s, a);
        return s.set(a, i), r ? rt(i, c) && Ut(s, "set", a, i) : Ut(s, "add", a, i), this;
      },
      delete(a) {
        const i = Te(this), { has: s, get: o } = _l(i);
        let u = s.call(i, a);
        u || (a = Te(a), u = s.call(i, a)), o && o.call(i, a);
        const r = i.delete(a);
        return u && Ut(i, "delete", a, void 0), r;
      },
      clear() {
        const a = Te(this), i = a.size !== 0, s = a.clear();
        return i && Ut(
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
    l[a] = Ro(a, e, t);
  }), l;
}
function Aa(e, t) {
  const l = jo(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Pe(l, a) && a in n ? l : n,
    a,
    i
  );
}
const No = {
  get: /* @__PURE__ */ Aa(!1, !1)
}, Do = {
  get: /* @__PURE__ */ Aa(!1, !0)
}, qo = {
  get: /* @__PURE__ */ Aa(!0, !1)
};
const ds = /* @__PURE__ */ new WeakMap(), cs = /* @__PURE__ */ new WeakMap(), fs = /* @__PURE__ */ new WeakMap(), Lo = /* @__PURE__ */ new WeakMap();
function Fo(e) {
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
function Bo(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Fo(vo(e));
}
function Ua(e) {
  return Yt(e) ? e : Ma(
    e,
    !1,
    Ao,
    No,
    ds
  );
}
function zo(e) {
  return Ma(
    e,
    !1,
    Mo,
    Do,
    cs
  );
}
function ra(e) {
  return Ma(
    e,
    !0,
    Uo,
    qo,
    fs
  );
}
function Ma(e, t, l, n, a) {
  if (!Ae(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Bo(e);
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
function yl(e) {
  return Yt(e) ? yl(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Yt(e) {
  return !!(e && e.__v_isReadonly);
}
function yt(e) {
  return !!(e && e.__v_isShallow);
}
function Ra(e) {
  return e ? !!e.__v_raw : !1;
}
function Te(e) {
  const t = e && e.__v_raw;
  return t ? Te(t) : e;
}
function Ho(e) {
  return !Pe(e, "__v_skip") && Object.isExtensible(e) && Xi(e, "__v_skip", !0), e;
}
const Ye = (e) => Ae(e) ? Ua(e) : e, mn = (e) => Ae(e) ? ra(e) : e;
function Qe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function E(e) {
  return vs(e, !1);
}
function ml(e) {
  return vs(e, !0);
}
function vs(e, t) {
  return Qe(e) ? e : new Ko(e, t);
}
class Ko {
  constructor(t, l) {
    this.dep = new Rn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Te(t), this._value = l ? t : Ye(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || yt(t) || Yt(t);
    t = n ? t : Te(t), rt(t, l) && (this._rawValue = t, this._value = n ? t : Ye(t), this.dep.trigger());
  }
}
function te(e) {
  return Qe(e) ? e.value : e;
}
const Wo = {
  get: (e, t, l) => t === "__v_raw" ? e : te(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return Qe(a) && !Qe(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function ms(e) {
  return yl(e) ? e : new Proxy(e, Wo);
}
class Jo {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new Rn(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Go(e) {
  return new Jo(e);
}
class Xo {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new Rn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ll - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Me !== this)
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
function Yo(e, t, l = !1) {
  let n, a;
  return Ce(e) ? n = e : (n = e.get, a = e.set), new Xo(n, a, l);
}
const tn = {}, hn = /* @__PURE__ */ new WeakMap();
let ll;
function Zo(e, t = !1, l = ll) {
  if (l) {
    let n = hn.get(l);
    n || hn.set(l, n = []), n.push(e);
  }
}
function Qo(e, t, l = Ve) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: u } = l, r = (x) => a ? x : yt(x) || a === !1 || a === 0 ? Mt(x, 1) : Mt(x);
  let c, p, h, y, g = !1, b = !1;
  if (Qe(e) ? (p = () => e.value, g = yt(e)) : yl(e) ? (p = () => r(e), g = !0) : ke(e) ? (b = !0, g = e.some((x) => yl(x) || yt(x)), p = () => e.map((x) => {
    if (Qe(x))
      return x.value;
    if (yl(x))
      return r(x);
    if (Ce(x))
      return u ? u(x, 2) : x();
  })) : Ce(e) ? t ? p = u ? () => u(e, 2) : e : p = () => {
    if (h) {
      Nt();
      try {
        h();
      } finally {
        Dt();
      }
    }
    const x = ll;
    ll = c;
    try {
      return u ? u(e, 3, [y]) : e(y);
    } finally {
      ll = x;
    }
  } : p = Tt, t && a) {
    const x = p, B = a === !0 ? 1 / 0 : a;
    p = () => Mt(x(), B);
  }
  const T = So(), S = () => {
    c.stop(), T && T.active && Va(T.effects, c);
  };
  if (i && t) {
    const x = t;
    t = (...B) => {
      x(...B), S();
    };
  }
  let j = b ? new Array(e.length).fill(tn) : tn;
  const q = (x) => {
    if (!(!(c.flags & 1) || !c.dirty && !x))
      if (t) {
        const B = c.run();
        if (a || g || (b ? B.some((X, Y) => rt(X, j[Y])) : rt(B, j))) {
          h && h();
          const X = ll;
          ll = c;
          try {
            const Y = [
              B,
              // pass undefined as the old value when it's changed for the first time
              j === tn ? void 0 : b && j[0] === tn ? [] : j,
              y
            ];
            j = B, u ? u(t, 3, Y) : (
              // @ts-expect-error
              t(...Y)
            );
          } finally {
            ll = X;
          }
        }
      } else
        c.run();
  };
  return o && o(q), c = new _i(p), c.scheduler = s ? () => s(q, !1) : q, y = (x) => Zo(x, !1, c), h = c.onStop = () => {
    const x = hn.get(c);
    if (x) {
      if (u)
        u(x, 4);
      else
        for (const B of x) B();
      hn.delete(c);
    }
  }, t ? n ? q(!0) : j = c.run() : s ? s(q.bind(null, !0), !0) : c.run(), S.pause = c.pause.bind(c), S.resume = c.resume.bind(c), S.stop = S, S;
}
function Mt(e, t = 1 / 0, l) {
  if (t <= 0 || !Ae(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, Qe(e))
    Mt(e.value, t, l);
  else if (ke(e))
    for (let n = 0; n < e.length; n++)
      Mt(e[n], t, l);
  else if (Vl(e) || gl(e))
    e.forEach((n) => {
      Mt(n, t, l);
    });
  else if (Gi(e)) {
    for (const n in e)
      Mt(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Mt(e[n], t, l);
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
    Nn(a, t, l);
  }
}
function Pt(e, t, l, n) {
  if (Ce(e)) {
    const a = Xl(e, t, l, n);
    return a && Wi(a) && a.catch((i) => {
      Nn(i, t, l);
    }), a;
  }
  if (ke(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(Pt(e[i], t, l, n));
    return a;
  }
}
function Nn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ve;
  if (t) {
    let o = t.parent;
    const u = t.proxy, r = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let p = 0; p < c.length; p++)
          if (c[p](e, u, r) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      Nt(), Xl(i, null, 10, [
        e,
        u,
        r
      ]), Dt();
      return;
    }
  }
  _o(e, l, a, n, s);
}
function _o(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const st = [];
let xt = -1;
const bl = [];
let Ht = null, vl = 0;
const hs = /* @__PURE__ */ Promise.resolve();
let pn = null;
function Tl(e) {
  const t = pn || hs;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function eu(e) {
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
    !(e.flags & 2) && t >= Bl(l) ? st.push(e) : st.splice(eu(t), 0, e), e.flags |= 1, ps();
  }
}
function ps() {
  pn || (pn = hs.then(ys));
}
function tu(e) {
  ke(e) ? bl.push(...e) : Ht && e.id === -1 ? Ht.splice(vl + 1, 0, e) : e.flags & 1 || (bl.push(e), e.flags |= 1), ps();
}
function ti(e, t, l = xt + 1) {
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
  if (bl.length) {
    const t = [...new Set(bl)].sort(
      (l, n) => Bl(l) - Bl(n)
    );
    if (bl.length = 0, Ht) {
      Ht.push(...t);
      return;
    }
    for (Ht = t, vl = 0; vl < Ht.length; vl++) {
      const l = Ht[vl];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    Ht = null, vl = 0;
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
    xt = -1, st.length = 0, gs(), pn = null, (st.length || bl.length) && ys();
  }
}
let Ze = null, bs = null;
function gn(e) {
  const t = Ze;
  return Ze = e, bs = e && e.type.__scopeId || null, t;
}
function ae(e, t = Ze, l) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && wn(-1);
    const i = gn(t);
    let s;
    try {
      s = e(...a);
    } finally {
      gn(i), n._d && wn(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function me(e, t) {
  if (Ze === null)
    return e;
  const l = Fn(Ze), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, u = Ve] = t[a];
    i && (Ce(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Mt(s), n.push({
      dir: i,
      instance: l,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: u
    }));
  }
  return e;
}
function el(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let u = o.dir[n];
    u && (Nt(), Pt(u, l, 8, [
      e.el,
      o,
      e,
      t
    ]), Dt());
  }
}
const ks = Symbol("_vte"), lu = (e) => e.__isTeleport, Rl = (e) => e && (e.disabled || e.disabled === ""), li = (e) => e && (e.defer || e.defer === ""), ni = (e) => typeof SVGElement < "u" && e instanceof SVGElement, ai = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, da = (e, t) => {
  const l = e && e.to;
  return ze(l) ? t ? t(l) : null : l;
}, ws = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, u, r) {
    const {
      mc: c,
      pc: p,
      pbc: h,
      o: { insert: y, querySelector: g, createText: b, createComment: T }
    } = r, S = Rl(t.props);
    let { shapeFlag: j, children: q, dynamicChildren: x } = t;
    if (e == null) {
      const B = t.el = b(""), X = t.anchor = b("");
      y(B, l, n), y(X, l, n);
      const Y = (pe, ne) => {
        j & 16 && c(
          q,
          pe,
          ne,
          a,
          i,
          s,
          o,
          u
        );
      }, ce = () => {
        const pe = t.target = da(t.props, g), ne = Cs(pe, t, b, y);
        pe && (s !== "svg" && ni(pe) ? s = "svg" : s !== "mathml" && ai(pe) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(pe), S || (Y(pe, ne), un(t, !1)));
      };
      S && (Y(l, X), un(t, !0)), li(t.props) ? (t.el.__isMounted = !1, at(() => {
        ce(), delete t.el.__isMounted;
      }, i)) : ce();
    } else {
      if (li(t.props) && e.el.__isMounted === !1) {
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
            u,
            r
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const B = t.anchor = e.anchor, X = t.target = e.target, Y = t.targetAnchor = e.targetAnchor, ce = Rl(e.props), pe = ce ? l : X, ne = ce ? B : Y;
      if (s === "svg" || ni(X) ? s = "svg" : (s === "mathml" || ai(X)) && (s = "mathml"), x ? (h(
        e.dynamicChildren,
        x,
        pe,
        a,
        i,
        s,
        o
      ), Fa(e, t, !0)) : u || p(
        e,
        t,
        pe,
        ne,
        a,
        i,
        s,
        o,
        !1
      ), S)
        ce ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ln(
          t,
          l,
          B,
          r,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ve = t.target = da(
          t.props,
          g
        );
        ve && ln(
          t,
          ve,
          null,
          r,
          0
        );
      } else ce && ln(
        t,
        X,
        Y,
        r,
        1
      );
      un(t, S);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: u,
      targetStart: r,
      targetAnchor: c,
      target: p,
      props: h
    } = e;
    if (p && (a(r), a(c)), i && a(u), s & 16) {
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
  move: ln,
  hydrate: nu
};
function ln(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: u, children: r, props: c } = e, p = i === 2;
  if (p && n(s, t, l), (!p || Rl(c)) && u & 16)
    for (let h = 0; h < r.length; h++)
      a(
        r[h],
        t,
        l,
        2
      );
  p && n(o, t, l);
}
function nu(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: u, insert: r, createText: c }
}, p) {
  function h(b, T, S, j) {
    T.anchor = p(
      s(b),
      T,
      o(b),
      l,
      n,
      a,
      i
    ), T.targetStart = S, T.targetAnchor = j;
  }
  const y = t.target = da(
    t.props,
    u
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
        let T = b;
        for (; T; ) {
          if (T && T.nodeType === 8) {
            if (T.data === "teleport start anchor")
              t.targetStart = T;
            else if (T.data === "teleport anchor") {
              t.targetAnchor = T, y._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          T = s(T);
        }
        t.targetAnchor || Cs(y, t, c, r), p(
          b && s(b),
          t,
          y,
          l,
          n,
          a,
          i
        );
      }
    un(t, g);
  } else g && t.shapeFlag & 16 && h(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const au = ws;
function un(e, t) {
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
const iu = Symbol("_leaveCb");
function Na(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Na(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function _t(e, t) {
  return Ce(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    _e({ name: e.name }, t, { setup: e })
  ) : e;
}
function Yl() {
  const e = Ha();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function $s(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const yn = /* @__PURE__ */ new WeakMap();
function jl(e, t, l, n, a = !1) {
  if (ke(e)) {
    e.forEach(
      (g, b) => jl(
        g,
        t && (ke(t) ? t[b] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (kl(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && jl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? Fn(n.component) : n.el, s = a ? null : i, { i: o, r: u } = e, r = t && t.r, c = o.refs === Ve ? o.refs = {} : o.refs, p = o.setupState, h = Te(p), y = p === Ve ? Ki : (g) => Pe(h, g);
  if (r != null && r !== u) {
    if (ii(t), ze(r))
      c[r] = null, y(r) && (p[r] = null);
    else if (Qe(r)) {
      r.value = null;
      const g = t;
      g.k && (c[g.k] = null);
    }
  }
  if (Ce(u))
    Xl(u, o, 12, [s, c]);
  else {
    const g = ze(u), b = Qe(u);
    if (g || b) {
      const T = () => {
        if (e.f) {
          const S = g ? y(u) ? p[u] : c[u] : u.value;
          if (a)
            ke(S) && Va(S, i);
          else if (ke(S))
            S.includes(i) || S.push(i);
          else if (g)
            c[u] = [i], y(u) && (p[u] = c[u]);
          else {
            const j = [i];
            u.value = j, e.k && (c[e.k] = j);
          }
        } else g ? (c[u] = s, y(u) && (p[u] = s)) : b && (u.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const S = () => {
          T(), yn.delete(e);
        };
        S.id = -1, yn.set(e, S), at(S, l);
      } else
        ii(e), T();
    }
  }
}
function ii(e) {
  const t = yn.get(e);
  t && (t.flags |= 8, yn.delete(e));
}
Mn().requestIdleCallback;
Mn().cancelIdleCallback;
const kl = (e) => !!e.type.__asyncLoader, Ss = (e) => e.type.__isKeepAlive;
function su(e, t) {
  xs(e, "a", t);
}
function ou(e, t) {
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
  if (Dn(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      Ss(a.parent.vnode) && uu(n, t, l, a), a = a.parent;
  }
}
function uu(e, t, l, n) {
  const a = Dn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  zt(() => {
    Va(n[t], a);
  }, l);
}
function Dn(e, t, l = lt, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      Nt();
      const o = Zl(l), u = Pt(t, l, e, s);
      return o(), Dt(), u;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const Bt = (e) => (t, l = lt) => {
  (!Kl || e === "sp") && Dn(e, (...n) => t(...n), l);
}, ru = Bt("bm"), ft = Bt("m"), du = Bt(
  "bu"
), Vs = Bt("u"), Da = Bt(
  "bum"
), zt = Bt("um"), cu = Bt(
  "sp"
), fu = Bt("rtg"), vu = Bt("rtc");
function mu(e, t = lt) {
  Dn("ec", e, t);
}
const Ts = "components";
function Ps(e, t) {
  return Os(Ts, e, !0, t) || e;
}
const Is = Symbol.for("v-ndc");
function Es(e) {
  return ze(e) ? Os(Ts, e, !1) || e : e || Is;
}
function Os(e, t, l = !0, n = !1) {
  const a = Ze || lt;
  if (a) {
    const i = a.type;
    {
      const o = lr(
        i,
        !1
      );
      if (o && (o === t || o === pt(t) || o === Un(pt(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      si(a[e] || i[e], t) || // global registration
      si(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function si(e, t) {
  return e && (e[t] || e[pt(t)] || e[Un(pt(t))]);
}
function se(e, t, l, n) {
  let a;
  const i = l, s = ke(e);
  if (s || ze(e)) {
    const o = s && yl(e);
    let u = !1, r = !1;
    o && (u = !yt(e), r = Yt(e), e = jn(e)), a = new Array(e.length);
    for (let c = 0, p = e.length; c < p; c++)
      a[c] = t(
        u ? r ? mn(Ye(e[c])) : Ye(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let o = 0; o < e; o++)
      a[o] = t(o + 1, o, void 0, i);
  } else if (Ae(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (o, u) => t(o, u, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let u = 0, r = o.length; u < r; u++) {
        const c = o[u];
        a[u] = t(e[c], c, u, i);
      }
    }
  else
    a = [];
  return a;
}
function it(e, t, l = {}, n, a) {
  if (Ze.ce || Ze.parent && kl(Ze.parent) && Ze.parent.ce) {
    const r = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), d(), fe(
      z,
      null,
      [F("slot", l, n && n())],
      r ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), d();
  const s = i && As(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, u = fe(
    z,
    {
      key: (o && !Ct(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return u.scopeId && (u.slotScopeIds = [u.scopeId + "-s"]), i && i._c && (i._d = !0), u;
}
function As(e) {
  return e.some((t) => Hl(t) ? !(t.type === qt || t.type === z && !As(t.children)) : !0) ? e : null;
}
const ca = (e) => e ? Zs(e) ? Fn(e) : ca(e.parent) : null, Nl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ _e(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ca(e.parent),
    $root: (e) => ca(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Ms(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ja(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Tl.bind(e.proxy)),
    $watch: (e) => Nu.bind(e)
  })
), Zn = (e, t) => e !== Ve && !e.__isScriptSetup && Pe(e, t), hu = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: u } = e;
    let r;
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
        if (a !== Ve && Pe(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (r = e.propsOptions[0]) && Pe(r, t)
        )
          return s[t] = 3, i[t];
        if (l !== Ve && Pe(l, t))
          return s[t] = 4, l[t];
        fa && (s[t] = 0);
      }
    }
    const c = Nl[t];
    let p, h;
    if (c)
      return t === "$attrs" && tt(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (p = o.__cssModules) && (p = p[t])
    )
      return p;
    if (l !== Ve && Pe(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      h = u.config.globalProperties, Pe(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return Zn(a, t) ? (a[t] = l, !0) : n !== Ve && Pe(n, t) ? (n[t] = l, !0) : Pe(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let u, r;
    return !!(l[o] || e !== Ve && o[0] !== "$" && Pe(e, o) || Zn(t, o) || (u = i[0]) && Pe(u, o) || Pe(n, o) || Pe(Nl, o) || Pe(a.config.globalProperties, o) || (r = s.__cssModules) && r[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Pe(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function bn(e) {
  return ke(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ct(e, t) {
  return !e || !t ? e || t : ke(e) && ke(t) ? e.concat(t) : _e({}, bn(e), bn(t));
}
let fa = !0;
function pu(e) {
  const t = Ms(e), l = e.proxy, n = e.ctx;
  fa = !1, t.beforeCreate && oi(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: s,
    watch: o,
    provide: u,
    inject: r,
    // lifecycle
    created: c,
    beforeMount: p,
    mounted: h,
    beforeUpdate: y,
    updated: g,
    activated: b,
    deactivated: T,
    beforeDestroy: S,
    beforeUnmount: j,
    destroyed: q,
    unmounted: x,
    render: B,
    renderTracked: X,
    renderTriggered: Y,
    errorCaptured: ce,
    serverPrefetch: pe,
    // public API
    expose: ne,
    inheritAttrs: ve,
    // assets
    components: R,
    directives: A,
    filters: N
  } = t;
  if (r && gu(r, n, null), s)
    for (const de in s) {
      const k = s[de];
      Ce(k) && (n[de] = k.bind(l));
    }
  if (a) {
    const de = a.call(l, l);
    Ae(de) && (e.data = Ua(de));
  }
  if (fa = !0, i)
    for (const de in i) {
      const k = i[de], V = Ce(k) ? k.bind(l, l) : Ce(k.get) ? k.get.bind(l, l) : Tt, $ = !Ce(k) && Ce(k.set) ? k.set.bind(l) : Tt, le = ue({
        get: V,
        set: $
      });
      Object.defineProperty(n, de, {
        enumerable: !0,
        configurable: !0,
        get: () => le.value,
        set: (we) => le.value = we
      });
    }
  if (o)
    for (const de in o)
      Us(o[de], n, l, de);
  if (u) {
    const de = Ce(u) ? u.call(l) : u;
    Reflect.ownKeys(de).forEach((k) => {
      $u(k, de[k]);
    });
  }
  c && oi(c, e, "c");
  function J(de, k) {
    ke(k) ? k.forEach((V) => de(V.bind(l))) : k && de(k.bind(l));
  }
  if (J(ru, p), J(ft, h), J(du, y), J(Vs, g), J(su, b), J(ou, T), J(mu, ce), J(vu, X), J(fu, Y), J(Da, j), J(zt, x), J(cu, pe), ke(ne))
    if (ne.length) {
      const de = e.exposed || (e.exposed = {});
      ne.forEach((k) => {
        Object.defineProperty(de, k, {
          get: () => l[k],
          set: (V) => l[k] = V,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  B && e.render === Tt && (e.render = B), ve != null && (e.inheritAttrs = ve), R && (e.components = R), A && (e.directives = A), pe && $s(e);
}
function gu(e, t, l = Tt) {
  ke(e) && (e = va(e));
  for (const n in e) {
    const a = e[n];
    let i;
    Ae(a) ? "default" in a ? i = rn(
      a.from || n,
      a.default,
      !0
    ) : i = rn(a.from || n) : i = rn(a), Qe(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function oi(e, t, l) {
  Pt(
    ke(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function Us(e, t, l, n) {
  let a = n.includes(".") ? Ks(l, n) : () => l[n];
  if (ze(e)) {
    const i = t[e];
    Ce(i) && Re(a, i);
  } else if (Ce(e))
    Re(a, e.bind(l));
  else if (Ae(e))
    if (ke(e))
      e.forEach((i) => Us(i, t, l, n));
    else {
      const i = Ce(e.handler) ? e.handler.bind(l) : t[e.handler];
      Ce(i) && Re(a, i, e);
    }
}
function Ms(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let u;
  return o ? u = o : !a.length && !l && !n ? u = t : (u = {}, a.length && a.forEach(
    (r) => kn(u, r, s, !0)
  ), kn(u, t, s)), Ae(t) && i.set(t, u), u;
}
function kn(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && kn(e, i, l, !0), a && a.forEach(
    (s) => kn(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = yu[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const yu = {
  data: ui,
  props: ri,
  emits: ri,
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
  watch: ku,
  // provide / inject
  provide: ui,
  inject: bu
};
function ui(e, t) {
  return t ? e ? function() {
    return _e(
      Ce(e) ? e.call(this, this) : e,
      Ce(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function bu(e, t) {
  return Ol(va(e), va(t));
}
function va(e) {
  if (ke(e)) {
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
  return e ? _e(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ri(e, t) {
  return e ? ke(e) && ke(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : _e(
    /* @__PURE__ */ Object.create(null),
    bn(e),
    bn(t ?? {})
  ) : t;
}
function ku(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = _e(/* @__PURE__ */ Object.create(null), e);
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
let wu = 0;
function Cu(e, t) {
  return function(n, a = null) {
    Ce(n) || (n = _e({}, n)), a != null && !Ae(a) && (a = null);
    const i = Rs(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let u = !1;
    const r = i.app = {
      _uid: wu++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: ar,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...p) {
        return s.has(c) || (c && Ce(c.install) ? (s.add(c), c.install(r, ...p)) : Ce(c) && (s.add(c), c(r, ...p))), r;
      },
      mixin(c) {
        return i.mixins.includes(c) || i.mixins.push(c), r;
      },
      component(c, p) {
        return p ? (i.components[c] = p, r) : i.components[c];
      },
      directive(c, p) {
        return p ? (i.directives[c] = p, r) : i.directives[c];
      },
      mount(c, p, h) {
        if (!u) {
          const y = r._ceVNode || F(n, a);
          return y.appContext = i, h === !0 ? h = "svg" : h === !1 && (h = void 0), e(y, c, h), u = !0, r._container = c, c.__vue_app__ = r, Fn(y.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        u && (Pt(
          o,
          r._instance,
          16
        ), e(null, r._container), delete r._container.__vue_app__);
      },
      provide(c, p) {
        return i.provides[c] = p, r;
      },
      runWithContext(c) {
        const p = wl;
        wl = r;
        try {
          return c();
        } finally {
          wl = p;
        }
      }
    };
    return r;
  };
}
let wl = null;
function $u(e, t) {
  if (lt) {
    let l = lt.provides;
    const n = lt.parent && lt.parent.provides;
    n === l && (l = lt.provides = Object.create(n)), l[e] = t;
  }
}
function rn(e, t, l = !1) {
  const n = Ha();
  if (n || wl) {
    let a = wl ? wl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && Ce(t) ? t.call(n && n.proxy) : t;
  }
}
const js = {}, Ns = () => Object.create(js), Ds = (e) => Object.getPrototypeOf(e) === js;
function Su(e, t, l, n = !1) {
  const a = {}, i = Ns();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), qs(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : zo(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function xu(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Te(a), [u] = e.propsOptions;
  let r = !1;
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
        if (qn(e.emitsOptions, h))
          continue;
        const y = t[h];
        if (u)
          if (Pe(i, h))
            y !== i[h] && (i[h] = y, r = !0);
          else {
            const g = pt(h);
            a[g] = ma(
              u,
              o,
              g,
              y,
              e,
              !1
            );
          }
        else
          y !== i[h] && (i[h] = y, r = !0);
      }
    }
  } else {
    qs(e, t, a, i) && (r = !0);
    let c;
    for (const p in o)
      (!t || // for camelCase
      !Pe(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = Ft(p)) === p || !Pe(t, c))) && (u ? l && // for camelCase
      (l[p] !== void 0 || // for kebab-case
      l[c] !== void 0) && (a[p] = ma(
        u,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete a[p]);
    if (i !== o)
      for (const p in i)
        (!t || !Pe(t, p)) && (delete i[p], r = !0);
  }
  r && Ut(e.attrs, "set", "");
}
function qs(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let u in t) {
      if (Al(u))
        continue;
      const r = t[u];
      let c;
      a && Pe(a, c = pt(u)) ? !i || !i.includes(c) ? l[c] = r : (o || (o = {}))[c] = r : qn(e.emitsOptions, u) || (!(u in n) || r !== n[u]) && (n[u] = r, s = !0);
    }
  if (i) {
    const u = Te(l), r = o || Ve;
    for (let c = 0; c < i.length; c++) {
      const p = i[c];
      l[p] = ma(
        a,
        u,
        p,
        r[p],
        e,
        !Pe(r, p)
      );
    }
  }
  return s;
}
function ma(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Pe(s, "default");
    if (o && n === void 0) {
      const u = s.default;
      if (s.type !== Function && !s.skipFactory && Ce(u)) {
        const { propsDefaults: r } = a;
        if (l in r)
          n = r[l];
        else {
          const c = Zl(a);
          n = r[l] = u.call(
            null,
            t
          ), c();
        }
      } else
        n = u;
      a.ce && a.ce._setProp(l, n);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !o ? n = !1 : s[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Ft(l)) && (n = !0));
  }
  return n;
}
const Vu = /* @__PURE__ */ new WeakMap();
function Ls(e, t, l = !1) {
  const n = l ? Vu : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let u = !1;
  if (!Ce(e)) {
    const c = (p) => {
      u = !0;
      const [h, y] = Ls(p, t, !0);
      _e(s, h), y && o.push(...y);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !u)
    return Ae(e) && n.set(e, pl), pl;
  if (ke(i))
    for (let c = 0; c < i.length; c++) {
      const p = pt(i[c]);
      di(p) && (s[p] = Ve);
    }
  else if (i)
    for (const c in i) {
      const p = pt(c);
      if (di(p)) {
        const h = i[c], y = s[p] = ke(h) || Ce(h) ? { type: h } : _e({}, h), g = y.type;
        let b = !1, T = !0;
        if (ke(g))
          for (let S = 0; S < g.length; ++S) {
            const j = g[S], q = Ce(j) && j.name;
            if (q === "Boolean") {
              b = !0;
              break;
            } else q === "String" && (T = !1);
          }
        else
          b = Ce(g) && g.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = b, y[
          1
          /* shouldCastTrue */
        ] = T, (b || Pe(y, "default")) && o.push(p);
      }
    }
  const r = [s, o];
  return Ae(e) && n.set(e, r), r;
}
function di(e) {
  return e[0] !== "$" && !Al(e);
}
const qa = (e) => e === "_" || e === "_ctx" || e === "$stable", La = (e) => ke(e) ? e.map(Vt) : [Vt(e)], Tu = (e, t, l) => {
  if (t._n)
    return t;
  const n = ae((...a) => La(t(...a)), l);
  return n._c = !1, n;
}, Fs = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (qa(a)) continue;
    const i = e[a];
    if (Ce(i))
      t[a] = Tu(a, i, n);
    else if (i != null) {
      const s = La(i);
      t[a] = () => s;
    }
  }
}, Bs = (e, t) => {
  const l = La(t);
  e.slots.default = () => l;
}, zs = (e, t, l) => {
  for (const n in t)
    (l || !qa(n)) && (e[n] = t[n]);
}, Pu = (e, t, l) => {
  const n = e.slots = Ns();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (zs(n, t, l), l && Xi(n, "_", a, !0)) : Fs(t, n);
  } else t && Bs(e, t);
}, Iu = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Ve;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : zs(a, t, l) : (i = !t.$stable, Fs(t, a)), s = t;
  } else t && (Bs(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !qa(o) && s[o] == null && delete a[o];
}, at = Hu;
function Eu(e) {
  return Ou(e);
}
function Ou(e, t) {
  const l = Mn();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: u,
    setText: r,
    setElementText: c,
    parentNode: p,
    nextSibling: h,
    setScopeId: y = Tt,
    insertStaticContent: g
  } = e, b = (w, P, D, C = null, I = null, U = null, W = void 0, H = null, ee = !!P.dynamicChildren) => {
    if (w === P)
      return;
    w && !Il(w, P) && (C = We(w), we(w, I, U, !0), w = null), P.patchFlag === -2 && (ee = !1, P.dynamicChildren = null);
    const { type: Z, ref: oe, shapeFlag: L } = P;
    switch (Z) {
      case Ln:
        T(w, P, D, C);
        break;
      case qt:
        S(w, P, D, C);
        break;
      case dn:
        w == null && j(P, D, C, W);
        break;
      case z:
        R(
          w,
          P,
          D,
          C,
          I,
          U,
          W,
          H,
          ee
        );
        break;
      default:
        L & 1 ? B(
          w,
          P,
          D,
          C,
          I,
          U,
          W,
          H,
          ee
        ) : L & 6 ? A(
          w,
          P,
          D,
          C,
          I,
          U,
          W,
          H,
          ee
        ) : (L & 64 || L & 128) && Z.process(
          w,
          P,
          D,
          C,
          I,
          U,
          W,
          H,
          ee,
          Le
        );
    }
    oe != null && I ? jl(oe, w && w.ref, U, P || w, !P) : oe == null && w && w.ref != null && jl(w.ref, null, U, w, !0);
  }, T = (w, P, D, C) => {
    if (w == null)
      n(
        P.el = o(P.children),
        D,
        C
      );
    else {
      const I = P.el = w.el;
      P.children !== w.children && r(I, P.children);
    }
  }, S = (w, P, D, C) => {
    w == null ? n(
      P.el = u(P.children || ""),
      D,
      C
    ) : P.el = w.el;
  }, j = (w, P, D, C) => {
    [w.el, w.anchor] = g(
      w.children,
      P,
      D,
      C,
      w.el,
      w.anchor
    );
  }, q = ({ el: w, anchor: P }, D, C) => {
    let I;
    for (; w && w !== P; )
      I = h(w), n(w, D, C), w = I;
    n(P, D, C);
  }, x = ({ el: w, anchor: P }) => {
    let D;
    for (; w && w !== P; )
      D = h(w), a(w), w = D;
    a(P);
  }, B = (w, P, D, C, I, U, W, H, ee) => {
    P.type === "svg" ? W = "svg" : P.type === "math" && (W = "mathml"), w == null ? X(
      P,
      D,
      C,
      I,
      U,
      W,
      H,
      ee
    ) : pe(
      w,
      P,
      I,
      U,
      W,
      H,
      ee
    );
  }, X = (w, P, D, C, I, U, W, H) => {
    let ee, Z;
    const { props: oe, shapeFlag: L, transition: re, dirs: be } = w;
    if (ee = w.el = s(
      w.type,
      U,
      oe && oe.is,
      oe
    ), L & 8 ? c(ee, w.children) : L & 16 && ce(
      w.children,
      ee,
      null,
      C,
      I,
      Qn(w, U),
      W,
      H
    ), be && el(w, null, C, "created"), Y(ee, w, w.scopeId, W, C), oe) {
      for (const Ee in oe)
        Ee !== "value" && !Al(Ee) && i(ee, Ee, null, oe[Ee], U, C);
      "value" in oe && i(ee, "value", null, oe.value, U), (Z = oe.onVnodeBeforeMount) && St(Z, C, w);
    }
    be && el(w, null, C, "beforeMount");
    const $e = Au(I, re);
    $e && re.beforeEnter(ee), n(ee, P, D), ((Z = oe && oe.onVnodeMounted) || $e || be) && at(() => {
      Z && St(Z, C, w), $e && re.enter(ee), be && el(w, null, C, "mounted");
    }, I);
  }, Y = (w, P, D, C, I) => {
    if (D && y(w, D), C)
      for (let U = 0; U < C.length; U++)
        y(w, C[U]);
    if (I) {
      let U = I.subTree;
      if (P === U || Gs(U.type) && (U.ssContent === P || U.ssFallback === P)) {
        const W = I.vnode;
        Y(
          w,
          W,
          W.scopeId,
          W.slotScopeIds,
          I.parent
        );
      }
    }
  }, ce = (w, P, D, C, I, U, W, H, ee = 0) => {
    for (let Z = ee; Z < w.length; Z++) {
      const oe = w[Z] = H ? Kt(w[Z]) : Vt(w[Z]);
      b(
        null,
        oe,
        P,
        D,
        C,
        I,
        U,
        W,
        H
      );
    }
  }, pe = (w, P, D, C, I, U, W) => {
    const H = P.el = w.el;
    let { patchFlag: ee, dynamicChildren: Z, dirs: oe } = P;
    ee |= w.patchFlag & 16;
    const L = w.props || Ve, re = P.props || Ve;
    let be;
    if (D && tl(D, !1), (be = re.onVnodeBeforeUpdate) && St(be, D, P, w), oe && el(P, w, D, "beforeUpdate"), D && tl(D, !0), (L.innerHTML && re.innerHTML == null || L.textContent && re.textContent == null) && c(H, ""), Z ? ne(
      w.dynamicChildren,
      Z,
      H,
      D,
      C,
      Qn(P, I),
      U
    ) : W || k(
      w,
      P,
      H,
      null,
      D,
      C,
      Qn(P, I),
      U,
      !1
    ), ee > 0) {
      if (ee & 16)
        ve(H, L, re, D, I);
      else if (ee & 2 && L.class !== re.class && i(H, "class", null, re.class, I), ee & 4 && i(H, "style", L.style, re.style, I), ee & 8) {
        const $e = P.dynamicProps;
        for (let Ee = 0; Ee < $e.length; Ee++) {
          const xe = $e[Ee], Q = L[xe], K = re[xe];
          (K !== Q || xe === "value") && i(H, xe, Q, K, I, D);
        }
      }
      ee & 1 && w.children !== P.children && c(H, P.children);
    } else !W && Z == null && ve(H, L, re, D, I);
    ((be = re.onVnodeUpdated) || oe) && at(() => {
      be && St(be, D, P, w), oe && el(P, w, D, "updated");
    }, C);
  }, ne = (w, P, D, C, I, U, W) => {
    for (let H = 0; H < P.length; H++) {
      const ee = w[H], Z = P[H], oe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ee.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ee.type === z || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Il(ee, Z) || // - In the case of a component, it could contain anything.
        ee.shapeFlag & 198) ? p(ee.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          D
        )
      );
      b(
        ee,
        Z,
        oe,
        null,
        C,
        I,
        U,
        W,
        !0
      );
    }
  }, ve = (w, P, D, C, I) => {
    if (P !== D) {
      if (P !== Ve)
        for (const U in P)
          !Al(U) && !(U in D) && i(
            w,
            U,
            P[U],
            null,
            I,
            C
          );
      for (const U in D) {
        if (Al(U)) continue;
        const W = D[U], H = P[U];
        W !== H && U !== "value" && i(w, U, H, W, I, C);
      }
      "value" in D && i(w, "value", P.value, D.value, I);
    }
  }, R = (w, P, D, C, I, U, W, H, ee) => {
    const Z = P.el = w ? w.el : o(""), oe = P.anchor = w ? w.anchor : o("");
    let { patchFlag: L, dynamicChildren: re, slotScopeIds: be } = P;
    be && (H = H ? H.concat(be) : be), w == null ? (n(Z, D, C), n(oe, D, C), ce(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      P.children || [],
      D,
      oe,
      I,
      U,
      W,
      H,
      ee
    )) : L > 0 && L & 64 && re && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    w.dynamicChildren ? (ne(
      w.dynamicChildren,
      re,
      D,
      I,
      U,
      W,
      H
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (P.key != null || I && P === I.subTree) && Fa(
      w,
      P,
      !0
      /* shallow */
    )) : k(
      w,
      P,
      D,
      oe,
      I,
      U,
      W,
      H,
      ee
    );
  }, A = (w, P, D, C, I, U, W, H, ee) => {
    P.slotScopeIds = H, w == null ? P.shapeFlag & 512 ? I.ctx.activate(
      P,
      D,
      C,
      W,
      ee
    ) : N(
      P,
      D,
      C,
      I,
      U,
      W,
      ee
    ) : G(w, P, ee);
  }, N = (w, P, D, C, I, U, W) => {
    const H = w.component = Zu(
      w,
      C,
      I
    );
    if (Ss(w) && (H.ctx.renderer = Le), Qu(H, !1, W), H.asyncDep) {
      if (I && I.registerDep(H, J, W), !w.el) {
        const ee = H.subTree = F(qt);
        S(null, ee, P, D), w.placeholder = ee.el;
      }
    } else
      J(
        H,
        w,
        P,
        D,
        I,
        U,
        W
      );
  }, G = (w, P, D) => {
    const C = P.component = w.component;
    if (Bu(w, P, D))
      if (C.asyncDep && !C.asyncResolved) {
        de(C, P, D);
        return;
      } else
        C.next = P, C.update();
    else
      P.el = w.el, C.vnode = P;
  }, J = (w, P, D, C, I, U, W) => {
    const H = () => {
      if (w.isMounted) {
        let { next: L, bu: re, u: be, parent: $e, vnode: Ee } = w;
        {
          const he = Hs(w);
          if (he) {
            L && (L.el = Ee.el, de(w, L, W)), he.asyncDep.then(() => {
              w.isUnmounted || H();
            });
            return;
          }
        }
        let xe = L, Q;
        tl(w, !1), L ? (L.el = Ee.el, de(w, L, W)) : L = Ee, re && on(re), (Q = L.props && L.props.onVnodeBeforeUpdate) && St(Q, $e, L, Ee), tl(w, !0);
        const K = fi(w), O = w.subTree;
        w.subTree = K, b(
          O,
          K,
          // parent may have changed if it's in a teleport
          p(O.el),
          // anchor may have changed if it's in a fragment
          We(O),
          w,
          I,
          U
        ), L.el = K.el, xe === null && zu(w, K.el), be && at(be, I), (Q = L.props && L.props.onVnodeUpdated) && at(
          () => St(Q, $e, L, Ee),
          I
        );
      } else {
        let L;
        const { el: re, props: be } = P, { bm: $e, m: Ee, parent: xe, root: Q, type: K } = w, O = kl(P);
        tl(w, !1), $e && on($e), !O && (L = be && be.onVnodeBeforeMount) && St(L, xe, P), tl(w, !0);
        {
          Q.ce && // @ts-expect-error _def is private
          Q.ce._def.shadowRoot !== !1 && Q.ce._injectChildStyle(K);
          const he = w.subTree = fi(w);
          b(
            null,
            he,
            D,
            C,
            w,
            I,
            U
          ), P.el = he.el;
        }
        if (Ee && at(Ee, I), !O && (L = be && be.onVnodeMounted)) {
          const he = P;
          at(
            () => St(L, xe, he),
            I
          );
        }
        (P.shapeFlag & 256 || xe && kl(xe.vnode) && xe.vnode.shapeFlag & 256) && w.a && at(w.a, I), w.isMounted = !0, P = D = C = null;
      }
    };
    w.scope.on();
    const ee = w.effect = new _i(H);
    w.scope.off();
    const Z = w.update = ee.run.bind(ee), oe = w.job = ee.runIfDirty.bind(ee);
    oe.i = w, oe.id = w.uid, ee.scheduler = () => ja(oe), tl(w, !0), Z();
  }, de = (w, P, D) => {
    P.component = w;
    const C = w.vnode.props;
    w.vnode = P, w.next = null, xu(w, P.props, C, D), Iu(w, P.children, D), Nt(), ti(w), Dt();
  }, k = (w, P, D, C, I, U, W, H, ee = !1) => {
    const Z = w && w.children, oe = w ? w.shapeFlag : 0, L = P.children, { patchFlag: re, shapeFlag: be } = P;
    if (re > 0) {
      if (re & 128) {
        $(
          Z,
          L,
          D,
          C,
          I,
          U,
          W,
          H,
          ee
        );
        return;
      } else if (re & 256) {
        V(
          Z,
          L,
          D,
          C,
          I,
          U,
          W,
          H,
          ee
        );
        return;
      }
    }
    be & 8 ? (oe & 16 && Ge(Z, I, U), L !== Z && c(D, L)) : oe & 16 ? be & 16 ? $(
      Z,
      L,
      D,
      C,
      I,
      U,
      W,
      H,
      ee
    ) : Ge(Z, I, U, !0) : (oe & 8 && c(D, ""), be & 16 && ce(
      L,
      D,
      C,
      I,
      U,
      W,
      H,
      ee
    ));
  }, V = (w, P, D, C, I, U, W, H, ee) => {
    w = w || pl, P = P || pl;
    const Z = w.length, oe = P.length, L = Math.min(Z, oe);
    let re;
    for (re = 0; re < L; re++) {
      const be = P[re] = ee ? Kt(P[re]) : Vt(P[re]);
      b(
        w[re],
        be,
        D,
        null,
        I,
        U,
        W,
        H,
        ee
      );
    }
    Z > oe ? Ge(
      w,
      I,
      U,
      !0,
      !1,
      L
    ) : ce(
      P,
      D,
      C,
      I,
      U,
      W,
      H,
      ee,
      L
    );
  }, $ = (w, P, D, C, I, U, W, H, ee) => {
    let Z = 0;
    const oe = P.length;
    let L = w.length - 1, re = oe - 1;
    for (; Z <= L && Z <= re; ) {
      const be = w[Z], $e = P[Z] = ee ? Kt(P[Z]) : Vt(P[Z]);
      if (Il(be, $e))
        b(
          be,
          $e,
          D,
          null,
          I,
          U,
          W,
          H,
          ee
        );
      else
        break;
      Z++;
    }
    for (; Z <= L && Z <= re; ) {
      const be = w[L], $e = P[re] = ee ? Kt(P[re]) : Vt(P[re]);
      if (Il(be, $e))
        b(
          be,
          $e,
          D,
          null,
          I,
          U,
          W,
          H,
          ee
        );
      else
        break;
      L--, re--;
    }
    if (Z > L) {
      if (Z <= re) {
        const be = re + 1, $e = be < oe ? P[be].el : C;
        for (; Z <= re; )
          b(
            null,
            P[Z] = ee ? Kt(P[Z]) : Vt(P[Z]),
            D,
            $e,
            I,
            U,
            W,
            H,
            ee
          ), Z++;
      }
    } else if (Z > re)
      for (; Z <= L; )
        we(w[Z], I, U, !0), Z++;
    else {
      const be = Z, $e = Z, Ee = /* @__PURE__ */ new Map();
      for (Z = $e; Z <= re; Z++) {
        const Ue = P[Z] = ee ? Kt(P[Z]) : Vt(P[Z]);
        Ue.key != null && Ee.set(Ue.key, Z);
      }
      let xe, Q = 0;
      const K = re - $e + 1;
      let O = !1, he = 0;
      const He = new Array(K);
      for (Z = 0; Z < K; Z++) He[Z] = 0;
      for (Z = be; Z <= L; Z++) {
        const Ue = w[Z];
        if (Q >= K) {
          we(Ue, I, U, !0);
          continue;
        }
        let Ke;
        if (Ue.key != null)
          Ke = Ee.get(Ue.key);
        else
          for (xe = $e; xe <= re; xe++)
            if (He[xe - $e] === 0 && Il(Ue, P[xe])) {
              Ke = xe;
              break;
            }
        Ke === void 0 ? we(Ue, I, U, !0) : (He[Ke - $e] = Z + 1, Ke >= he ? he = Ke : O = !0, b(
          Ue,
          P[Ke],
          D,
          null,
          I,
          U,
          W,
          H,
          ee
        ), Q++);
      }
      const It = O ? Uu(He) : pl;
      for (xe = It.length - 1, Z = K - 1; Z >= 0; Z--) {
        const Ue = $e + Z, Ke = P[Ue], Xa = P[Ue + 1], Ya = Ue + 1 < oe ? (
          // #13559, fallback to el placeholder for unresolved async component
          Xa.el || Xa.placeholder
        ) : C;
        He[Z] === 0 ? b(
          null,
          Ke,
          D,
          Ya,
          I,
          U,
          W,
          H,
          ee
        ) : O && (xe < 0 || Z !== It[xe] ? le(Ke, D, Ya, 2) : xe--);
      }
    }
  }, le = (w, P, D, C, I = null) => {
    const { el: U, type: W, transition: H, children: ee, shapeFlag: Z } = w;
    if (Z & 6) {
      le(w.component.subTree, P, D, C);
      return;
    }
    if (Z & 128) {
      w.suspense.move(P, D, C);
      return;
    }
    if (Z & 64) {
      W.move(w, P, D, Le);
      return;
    }
    if (W === z) {
      n(U, P, D);
      for (let L = 0; L < ee.length; L++)
        le(ee[L], P, D, C);
      n(w.anchor, P, D);
      return;
    }
    if (W === dn) {
      q(w, P, D);
      return;
    }
    if (C !== 2 && Z & 1 && H)
      if (C === 0)
        H.beforeEnter(U), n(U, P, D), at(() => H.enter(U), I);
      else {
        const { leave: L, delayLeave: re, afterLeave: be } = H, $e = () => {
          w.ctx.isUnmounted ? a(U) : n(U, P, D);
        }, Ee = () => {
          U._isLeaving && U[iu](
            !0
            /* cancelled */
          ), L(U, () => {
            $e(), be && be();
          });
        };
        re ? re(U, $e, Ee) : Ee();
      }
    else
      n(U, P, D);
  }, we = (w, P, D, C = !1, I = !1) => {
    const {
      type: U,
      props: W,
      ref: H,
      children: ee,
      dynamicChildren: Z,
      shapeFlag: oe,
      patchFlag: L,
      dirs: re,
      cacheIndex: be
    } = w;
    if (L === -2 && (I = !1), H != null && (Nt(), jl(H, null, D, w, !0), Dt()), be != null && (P.renderCache[be] = void 0), oe & 256) {
      P.ctx.deactivate(w);
      return;
    }
    const $e = oe & 1 && re, Ee = !kl(w);
    let xe;
    if (Ee && (xe = W && W.onVnodeBeforeUnmount) && St(xe, P, w), oe & 6)
      ge(w.component, D, C);
    else {
      if (oe & 128) {
        w.suspense.unmount(D, C);
        return;
      }
      $e && el(w, null, P, "beforeUnmount"), oe & 64 ? w.type.remove(
        w,
        P,
        D,
        Le,
        C
      ) : Z && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !Z.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (U !== z || L > 0 && L & 64) ? Ge(
        Z,
        P,
        D,
        !1,
        !0
      ) : (U === z && L & 384 || !I && oe & 16) && Ge(ee, P, D), C && De(w);
    }
    (Ee && (xe = W && W.onVnodeUnmounted) || $e) && at(() => {
      xe && St(xe, P, w), $e && el(w, null, P, "unmounted");
    }, D);
  }, De = (w) => {
    const { type: P, el: D, anchor: C, transition: I } = w;
    if (P === z) {
      je(D, C);
      return;
    }
    if (P === dn) {
      x(w);
      return;
    }
    const U = () => {
      a(D), I && !I.persisted && I.afterLeave && I.afterLeave();
    };
    if (w.shapeFlag & 1 && I && !I.persisted) {
      const { leave: W, delayLeave: H } = I, ee = () => W(D, U);
      H ? H(w.el, U, ee) : ee();
    } else
      U();
  }, je = (w, P) => {
    let D;
    for (; w !== P; )
      D = h(w), a(w), w = D;
    a(P);
  }, ge = (w, P, D) => {
    const { bum: C, scope: I, job: U, subTree: W, um: H, m: ee, a: Z } = w;
    ci(ee), ci(Z), C && on(C), I.stop(), U && (U.flags |= 8, we(W, w, P, D)), H && at(H, P), at(() => {
      w.isUnmounted = !0;
    }, P);
  }, Ge = (w, P, D, C = !1, I = !1, U = 0) => {
    for (let W = U; W < w.length; W++)
      we(w[W], P, D, C, I);
  }, We = (w) => {
    if (w.shapeFlag & 6)
      return We(w.component.subTree);
    if (w.shapeFlag & 128)
      return w.suspense.next();
    const P = h(w.anchor || w.el), D = P && P[ks];
    return D ? h(D) : P;
  };
  let Oe = !1;
  const gt = (w, P, D) => {
    w == null ? P._vnode && we(P._vnode, null, null, !0) : b(
      P._vnode || null,
      w,
      P,
      null,
      null,
      null,
      D
    ), P._vnode = w, Oe || (Oe = !0, ti(), gs(), Oe = !1);
  }, Le = {
    p: b,
    um: we,
    m: le,
    r: De,
    mt: N,
    mc: ce,
    pc: k,
    pbc: ne,
    n: We,
    o: e
  };
  return {
    render: gt,
    hydrate: void 0,
    createApp: Cu(gt)
  };
}
function Qn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function tl({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Au(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Fa(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (ke(n) && ke(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = Kt(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && Fa(s, o)), o.type === Ln && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === qt && !o.el && (o.el = s.el);
    }
}
function Uu(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const u = e.length;
  for (n = 0; n < u; n++) {
    const r = e[n];
    if (r !== 0) {
      if (a = l[l.length - 1], e[a] < r) {
        t[n] = a, l.push(n);
        continue;
      }
      for (i = 0, s = l.length - 1; i < s; )
        o = i + s >> 1, e[l[o]] < r ? i = o + 1 : s = o;
      r < e[l[i]] && (i > 0 && (t[n] = l[i - 1]), l[i] = n);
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
function ci(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Mu = Symbol.for("v-scx"), Ru = () => rn(Mu);
function ju(e, t) {
  return Ba(
    e,
    null,
    { flush: "sync" }
  );
}
function Re(e, t, l) {
  return Ba(e, t, l);
}
function Ba(e, t, l = Ve) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = _e({}, l), u = t && n || !t && i !== "post";
  let r;
  if (Kl) {
    if (i === "sync") {
      const y = Ru();
      r = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!u) {
      const y = () => {
      };
      return y.stop = Tt, y.resume = Tt, y.pause = Tt, y;
    }
  }
  const c = lt;
  o.call = (y, g, b) => Pt(y, c, g, b);
  let p = !1;
  i === "post" ? o.scheduler = (y) => {
    at(y, c && c.suspense);
  } : i !== "sync" && (p = !0, o.scheduler = (y, g) => {
    g ? y() : ja(y);
  }), o.augmentJob = (y) => {
    t && (y.flags |= 4), p && (y.flags |= 2, c && (y.id = c.uid, y.i = c));
  };
  const h = Qo(e, t, o);
  return Kl && (r ? r.push(h) : u && h()), h;
}
function Nu(e, t, l) {
  const n = this.proxy, a = ze(e) ? e.includes(".") ? Ks(n, e) : () => n[e] : e.bind(n, n);
  let i;
  Ce(t) ? i = t : (i = t.handler, l = t);
  const s = Zl(this), o = Ba(a, i.bind(n), l);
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
function $t(e, t, l = Ve) {
  const n = Ha(), a = pt(t), i = Ft(t), s = Ws(e, a), o = Go((u, r) => {
    let c, p = Ve, h;
    return ju(() => {
      const y = e[a];
      rt(c, y) && (c = y, r());
    }), {
      get() {
        return u(), l.get ? l.get(c) : c;
      },
      set(y) {
        const g = l.set ? l.set(y) : y;
        if (!rt(g, c) && !(p !== Ve && rt(y, p)))
          return;
        const b = n.vnode.props;
        b && // check if parent has passed v-model
        (t in b || a in b || i in b) && (`onUpdate:${t}` in b || `onUpdate:${a}` in b || `onUpdate:${i}` in b) || (c = y, r()), n.emit(`update:${t}`, g), rt(y, g) && rt(y, p) && !rt(g, h) && r(), p = y, h = g;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let u = 0;
    return {
      next() {
        return u < 2 ? { value: u++ ? s || Ve : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Ws = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${pt(t)}Modifiers`] || e[`${Ft(t)}Modifiers`];
function Du(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Ve;
  let a = l;
  const i = t.startsWith("update:"), s = i && Ws(n, t.slice(7));
  s && (s.trim && (a = l.map((c) => ze(c) ? c.trim() : c)), s.number && (a = l.map(vn)));
  let o, u = n[o = Wn(t)] || // also try camelCase event handler (#2249)
  n[o = Wn(pt(t))];
  !u && i && (u = n[o = Wn(Ft(t))]), u && Pt(
    u,
    e,
    6,
    a
  );
  const r = n[o + "Once"];
  if (r) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, Pt(
      r,
      e,
      6,
      a
    );
  }
}
const qu = /* @__PURE__ */ new WeakMap();
function Js(e, t, l = !1) {
  const n = l ? qu : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!Ce(e)) {
    const u = (r) => {
      const c = Js(r, t, !0);
      c && (o = !0, _e(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !i && !o ? (Ae(e) && n.set(e, null), null) : (ke(i) ? i.forEach((u) => s[u] = null) : _e(s, i), Ae(e) && n.set(e, s), s);
}
function qn(e, t) {
  return !e || !On(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Pe(e, t[0].toLowerCase() + t.slice(1)) || Pe(e, Ft(t)) || Pe(e, t));
}
function fi(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: u,
    render: r,
    renderCache: c,
    props: p,
    data: h,
    setupState: y,
    ctx: g,
    inheritAttrs: b
  } = e, T = gn(e);
  let S, j;
  try {
    if (l.shapeFlag & 4) {
      const x = a || n, B = x;
      S = Vt(
        r.call(
          B,
          x,
          c,
          p,
          y,
          h,
          g
        )
      ), j = o;
    } else {
      const x = t;
      S = Vt(
        x.length > 1 ? x(
          p,
          { attrs: o, slots: s, emit: u }
        ) : x(
          p,
          null
        )
      ), j = t.props ? o : Lu(o);
    }
  } catch (x) {
    Dl.length = 0, Nn(x, e, 1), S = F(qt);
  }
  let q = S;
  if (j && b !== !1) {
    const x = Object.keys(j), { shapeFlag: B } = q;
    x.length && B & 7 && (i && x.some(xa) && (j = Fu(
      j,
      i
    )), q = $l(q, j, !1, !0));
  }
  return l.dirs && (q = $l(q, null, !1, !0), q.dirs = q.dirs ? q.dirs.concat(l.dirs) : l.dirs), l.transition && Na(q, l.transition), S = q, gn(T), S;
}
const Lu = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || On(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, Fu = (e, t) => {
  const l = {};
  for (const n in e)
    (!xa(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function Bu(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: u } = t, r = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return n ? vi(n, s, r) : !!s;
    if (u & 8) {
      const c = t.dynamicProps;
      for (let p = 0; p < c.length; p++) {
        const h = c[p];
        if (s[h] !== n[h] && !qn(r, h))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? vi(n, s, r) : !0 : !!s;
  return !1;
}
function vi(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (t[i] !== e[i] && !qn(l, i))
      return !0;
  }
  return !1;
}
function zu({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const Gs = (e) => e.__isSuspense;
function Hu(e, t) {
  t && t.pendingBranch ? ke(e) ? t.effects.push(...e) : t.effects.push(e) : tu(e);
}
const z = Symbol.for("v-fgt"), Ln = Symbol.for("v-txt"), qt = Symbol.for("v-cmt"), dn = Symbol.for("v-stc"), Dl = [];
let mt = null;
function d(e = !1) {
  Dl.push(mt = e ? null : []);
}
function Ku() {
  Dl.pop(), mt = Dl[Dl.length - 1] || null;
}
let zl = 1;
function wn(e, t = !1) {
  zl += e, e < 0 && mt && t && (mt.hasOnce = !0);
}
function Xs(e) {
  return e.dynamicChildren = zl > 0 ? mt || pl : null, Ku(), zl > 0 && mt && mt.push(e), e;
}
function v(e, t, l, n, a, i) {
  return Xs(
    f(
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
function fe(e, t, l, n, a) {
  return Xs(
    F(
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
function Il(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ys = ({ key: e }) => e ?? null, cn = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? ze(e) || Qe(e) || Ce(e) ? { i: Ze, r: e, k: t, f: !!l } : e : null);
function f(e, t = null, l = null, n = 0, a = null, i = e === z ? 0 : 1, s = !1, o = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ys(t),
    ref: t && cn(t),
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
    ctx: Ze
  };
  return o ? (za(u, l), i & 128 && e.normalize(u)) : l && (u.shapeFlag |= ze(l) ? 8 : 16), zl > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  mt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && mt.push(u), u;
}
const F = Wu;
function Wu(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === Is) && (e = qt), Hl(e)) {
    const o = $l(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && za(o, l), zl > 0 && !i && mt && (o.shapeFlag & 6 ? mt[mt.indexOf(e)] = o : mt.push(o)), o.patchFlag = -2, o;
  }
  if (nr(e) && (e = e.__vccOpts), t) {
    t = Ju(t);
    let { class: o, style: u } = t;
    o && !ze(o) && (t.class = Fe(o)), Ae(u) && (Ra(u) && !ke(u) && (u = _e({}, u)), t.style = Wt(u));
  }
  const s = ze(e) ? 1 : Gs(e) ? 128 : lu(e) ? 64 : Ae(e) ? 4 : Ce(e) ? 2 : 0;
  return f(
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
function Ju(e) {
  return e ? Ra(e) || Ds(e) ? _e({}, e) : e : null;
}
function $l(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: u } = e, r = t ? Jt(a || {}, t) : a, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: r,
    key: r && Ys(r),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? ke(i) ? i.concat(cn(t)) : [i, cn(t)] : cn(t)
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
    patchFlag: t && e.type !== z ? s === -1 ? 16 : s | 16 : s,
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
    ssContent: e.ssContent && $l(e.ssContent),
    ssFallback: e.ssFallback && $l(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return u && n && Na(
    c,
    u.clone(c)
  ), c;
}
function _(e = " ", t = 0) {
  return F(Ln, null, e, t);
}
function Gu(e, t) {
  const l = F(dn, null, e);
  return l.staticCount = t, l;
}
function M(e = "", t = !1) {
  return t ? (d(), fe(qt, null, e)) : F(qt, null, e);
}
function Vt(e) {
  return e == null || typeof e == "boolean" ? F(qt) : ke(e) ? F(
    z,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Hl(e) ? Kt(e) : F(Ln, null, String(e));
}
function Kt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : $l(e);
}
function za(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (ke(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), za(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !Ds(t) ? t._ctx = Ze : a === 3 && Ze && (Ze.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ce(t) ? (t = { default: t, _ctx: Ze }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [_(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function Jt(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = Fe([t.class, n.class]));
      else if (a === "style")
        t.style = Wt([t.style, n.style]);
      else if (On(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !(ke(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
      } else a !== "" && (t[a] = n[a]);
  }
  return t;
}
function St(e, t, l, n = null) {
  Pt(e, t, 7, [
    l,
    n
  ]);
}
const Xu = Rs();
let Yu = 0;
function Zu(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || Xu, i = {
    uid: Yu++,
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
    scope: new $o(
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
    propsDefaults: Ve,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Ve,
    data: Ve,
    props: Ve,
    attrs: Ve,
    slots: Ve,
    refs: Ve,
    setupState: Ve,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Du.bind(null, i), e.ce && e.ce(i), i;
}
let lt = null;
const Ha = () => lt || Ze;
let Cn, ha;
{
  const e = Mn(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  Cn = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => lt = l
  ), ha = t(
    "__VUE_SSR_SETTERS__",
    (l) => Kl = l
  );
}
const Zl = (e) => {
  const t = lt;
  return Cn(e), e.scope.on(), () => {
    e.scope.off(), Cn(t);
  };
}, mi = () => {
  lt && lt.scope.off(), Cn(null);
};
function Zs(e) {
  return e.vnode.shapeFlag & 4;
}
let Kl = !1;
function Qu(e, t = !1, l = !1) {
  t && ha(t);
  const { props: n, children: a } = e.vnode, i = Zs(e);
  Su(e, n, i, t), Pu(e, a, l || t);
  const s = i ? _u(e, t) : void 0;
  return t && ha(!1), s;
}
function _u(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, hu);
  const { setup: n } = l;
  if (n) {
    Nt();
    const a = e.setupContext = n.length > 1 ? tr(e) : null, i = Zl(e), s = Xl(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = Wi(s);
    if (Dt(), i(), (o || e.sp) && !kl(e) && $s(e), o) {
      if (s.then(mi, mi), t)
        return s.then((u) => {
          hi(e, u);
        }).catch((u) => {
          Nn(u, e, 0);
        });
      e.asyncDep = s;
    } else
      hi(e, s);
  } else
    Qs(e);
}
function hi(e, t, l) {
  Ce(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ae(t) && (e.setupState = ms(t)), Qs(e);
}
function Qs(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || Tt);
  {
    const a = Zl(e);
    Nt();
    try {
      pu(e);
    } finally {
      Dt(), a();
    }
  }
}
const er = {
  get(e, t) {
    return tt(e, "get", ""), e[t];
  }
};
function tr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, er),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Fn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ms(Ho(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in Nl)
        return Nl[l](e);
    },
    has(t, l) {
      return l in t || l in Nl;
    }
  })) : e.proxy;
}
function lr(e, t = !0) {
  return Ce(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function nr(e) {
  return Ce(e) && "__vccOpts" in e;
}
const ue = (e, t) => Yo(e, t, Kl);
function ie(e, t, l) {
  try {
    wn(-1);
    const n = arguments.length;
    return n === 2 ? Ae(t) && !ke(t) ? Hl(t) ? F(e, null, [t]) : F(e, t) : F(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && Hl(l) && (l = [l]), F(e, t, l));
  } finally {
    wn(1);
  }
}
const ar = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let pa;
const pi = typeof window < "u" && window.trustedTypes;
if (pi)
  try {
    pa = /* @__PURE__ */ pi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const _s = pa ? (e) => pa.createHTML(e) : (e) => e, ir = "http://www.w3.org/2000/svg", sr = "http://www.w3.org/1998/Math/MathML", At = typeof document < "u" ? document : null, gi = At && /* @__PURE__ */ At.createElement("template"), or = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? At.createElementNS(ir, e) : t === "mathml" ? At.createElementNS(sr, e) : l ? At.createElement(e, { is: l }) : At.createElement(e);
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
      gi.innerHTML = _s(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = gi.content;
      if (n === "svg" || n === "mathml") {
        const u = o.firstChild;
        for (; u.firstChild; )
          o.appendChild(u.firstChild);
        o.removeChild(u);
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
}, ur = Symbol("_vtc");
function rr(e, t, l) {
  const n = e[ur];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const $n = Symbol("_vod"), eo = Symbol("_vsh"), Cl = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[$n] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : El(e, t);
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
  e.style.display = t ? e[$n] : "none", e[eo] = !t;
}
const dr = Symbol(""), cr = /(?:^|;)\s*display\s*:/;
function fr(e, t, l) {
  const n = e.style, a = ze(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (ze(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && fn(n, o, "");
        }
      else
        for (const s in t)
          l[s] == null && fn(n, s, "");
    for (const s in l)
      s === "display" && (i = !0), fn(n, s, l[s]);
  } else if (a) {
    if (t !== l) {
      const s = n[dr];
      s && (l += ";" + s), n.cssText = l, i = cr.test(l);
    }
  } else t && e.removeAttribute("style");
  $n in e && (e[$n] = i ? n.display : "", e[eo] && (n.display = "none"));
}
const yi = /\s*!important$/;
function fn(e, t, l) {
  if (ke(l))
    l.forEach((n) => fn(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = vr(e, t);
    yi.test(l) ? e.setProperty(
      Ft(n),
      l.replace(yi, ""),
      "important"
    ) : e[n] = l;
  }
}
const bi = ["Webkit", "Moz", "ms"], _n = {};
function vr(e, t) {
  const l = _n[t];
  if (l)
    return l;
  let n = pt(t);
  if (n !== "filter" && n in e)
    return _n[t] = n;
  n = Un(n);
  for (let a = 0; a < bi.length; a++) {
    const i = bi[a] + n;
    if (i in e)
      return _n[t] = i;
  }
  return t;
}
const ki = "http://www.w3.org/1999/xlink";
function wi(e, t, l, n, a, i = wo(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(ki, t.slice(6, t.length)) : e.setAttributeNS(ki, t, l) : l == null || i && !Yi(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Ct(l) ? String(l) : l
  );
}
function Ci(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? _s(l) : l);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, u = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (o !== u || !("_value" in e)) && (e.value = u), l == null && e.removeAttribute(t), e._value = l;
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
function Rt(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function mr(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const $i = Symbol("_vei");
function hr(e, t, l, n, a = null) {
  const i = e[$i] || (e[$i] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, u] = pr(t);
    if (n) {
      const r = i[t] = br(
        n,
        a
      );
      Rt(e, o, r, u);
    } else s && (mr(e, o, s, u), i[t] = void 0);
  }
}
const Si = /(?:Once|Passive|Capture)$/;
function pr(e) {
  let t;
  if (Si.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Si); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Ft(e.slice(2)), t];
}
let ea = 0;
const gr = /* @__PURE__ */ Promise.resolve(), yr = () => ea || (gr.then(() => ea = 0), ea = Date.now());
function br(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    Pt(
      kr(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = yr(), l;
}
function kr(e, t) {
  if (ke(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (a) => !a._stopped && n && n(a)
    );
  } else
    return t;
}
const xi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, wr = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? rr(e, n, s) : t === "style" ? fr(e, l, n) : On(t) ? xa(t) || hr(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Cr(e, t, n, s)) ? (Ci(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && wi(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !ze(n)) ? Ci(e, pt(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), wi(e, t, n, s));
};
function Cr(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && xi(t) && Ce(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return xi(t) && ze(l) ? !1 : t in e;
}
const Zt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return ke(t) ? (l) => on(t, l) : t;
};
function $r(e) {
  e.target.composing = !0;
}
function Vi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const bt = Symbol("_assign"), Ie = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[bt] = Zt(a);
    const i = n || a.props && a.props.type === "number";
    Rt(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = vn(o)), e[bt](o);
    }), l && Rt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Rt(e, "compositionstart", $r), Rt(e, "compositionend", Vi), Rt(e, "change", Vi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[bt] = Zt(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? vn(e.value) : e.value, u = t ?? "";
    o !== u && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === u) || (e.value = u));
  }
}, Sn = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[bt] = Zt(l), Rt(e, "change", () => {
      const n = e._modelValue, a = Sl(e), i = e.checked, s = e[bt];
      if (ke(n)) {
        const o = Pa(n, a), u = o !== -1;
        if (i && !u)
          s(n.concat(a));
        else if (!i && u) {
          const r = [...n];
          r.splice(o, 1), s(r);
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
    e[bt] = Zt(l), Ti(e, t, l);
  }
};
function Ti(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (ke(t))
    a = Pa(t, n.props.value) > -1;
  else if (Vl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = ul(t, lo(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const to = {
  created(e, { value: t }, l) {
    e.checked = ul(t, l.props.value), e[bt] = Zt(l), Rt(e, "change", () => {
      e[bt](Sl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[bt] = Zt(n), t !== l && (e.checked = ul(t, n.props.value));
  }
}, Je = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = Vl(t);
    Rt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? vn(Sl(s)) : Sl(s)
      );
      e[bt](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, Tl(() => {
        e._assigning = !1;
      });
    }), e[bt] = Zt(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Pi(e, t);
  },
  beforeUpdate(e, t, l) {
    e[bt] = Zt(l);
  },
  updated(e, { value: t }) {
    e._assigning || Pi(e, t);
  }
};
function Pi(e, t) {
  const l = e.multiple, n = ke(t);
  if (!(l && !n && !Vl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = Sl(s);
      if (l)
        if (n) {
          const u = typeof o;
          u === "string" || u === "number" ? s.selected = t.some((r) => String(r) === String(o)) : s.selected = Pa(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (ul(Sl(s), t)) {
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
    nn(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    nn(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    nn(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    nn(e, t, l, n, "updated");
  }
};
function Sr(e, t) {
  switch (e) {
    case "SELECT":
      return Je;
    case "TEXTAREA":
      return Ie;
    default:
      switch (t) {
        case "checkbox":
          return Sn;
        case "radio":
          return to;
        default:
          return Ie;
      }
  }
}
function nn(e, t, l, n, a) {
  const s = Sr(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const xr = ["ctrl", "shift", "alt", "meta"], Vr = {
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
  exact: (e, t) => xr.some((l) => e[`${l}Key`] && !t.includes(l))
}, Se = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = Vr[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, Tr = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Qt = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((a) => {
    if (!("key" in a))
      return;
    const i = Ft(a.key);
    if (t.some(
      (s) => s === i || Tr[s] === i
    ))
      return e(a);
  }));
}, Pr = /* @__PURE__ */ _e({ patchProp: wr }, or);
let Ii;
function Ir() {
  return Ii || (Ii = Eu(Pr));
}
const Wl = ((...e) => {
  const t = Ir().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = Or(n);
    if (!a) return;
    const i = t._component;
    !Ce(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, Er(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function Er(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Or(e) {
  return ze(e) ? document.querySelector(e) : e;
}
const Ar = ["aria-labelledby"], Ur = { class: "between" }, Mr = ["id"], rl = {
  __name: "Overlay",
  props: /* @__PURE__ */ ct({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = $t(e, "modelValue"), l = E(), n = Yl();
    let a;
    return Da(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Re(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (d(), v("dialog", {
      ref_key: "el",
      ref: l,
      class: Fe(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": te(n),
      onClose: s[2] || (s[2] = (o) => {
        var u;
        t.value = !1, (u = te(a)) == null || u.focus();
      }),
      onClick: s[3] || (s[3] = Se((o) => l.value.close(), ["self"]))
    }, [
      f("div", null, [
        f("div", Ur, [
          f("h2", { id: te(n) }, m(e.title), 9, Mr),
          f("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = Se((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = Se(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        it(i.$slots, "default")
      ])
    ], 42, Ar));
  }
}, Rr = {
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
}, Ei = {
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
}, il = (e, t) => t(Rr[e] || ao[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), jr = {
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها"
};
function Nr(e, t, l, n, a, i) {
  var o, u;
  const s = [];
  for (const [r, c] of Object.entries(e.paths))
    if (!(r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && r === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !a && r.startsWith("/signing-keys/"))))
      for (const [p, h] of Object.entries(c)) {
        if (!n && p !== "get") continue;
        const y = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((B) => !B.startsWith("{")), g = y[0], b = y.at(-1), T = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[p], S = l(
          jr[r] || (Ei[b] ? (["keys", "Preferences"].includes(b) ? T + " " : "") + Ei[b] : y.length > 1 ? T + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[b] || b) : T) + " " + (ao[g] || { api: "فروشگاه", media: "رسانه" }[g] || g),
          p.toUpperCase() + " · " + y.join(" / ")
        ), j = ((o = h.requestBody) == null ? void 0 : o.content) || {}, q = ga(e, ((u = j["application/json"]) == null ? void 0 : u.schema) || {}), x = (h.parameters || []).filter(
          (B) => ["path", "query"].includes(B.in) && !(r === "/tickets/search" && B.name === "preview")
        );
        s.push({
          title: S,
          method: p,
          path: r,
          resource: g,
          params: x,
          schema: q,
          binary: !!h.requestBody && !j["application/json"],
          key: p + " " + r
        });
      }
  return s;
}
function ga(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function xn(e) {
  return Array.isArray(e) ? e.map(xn) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, xn(l)])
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
const Dr = ["title", "disabled"], qr = { class: "avatar" }, Lr = { key: 0 }, Fr = {
  key: 0,
  role: "alert"
}, Br = ["disabled"], Oi = "/admin/api/me", zr = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = E(), l = E({}), n = E(!1), a = E(!1), i = E("");
    ft(async () => {
      try {
        t.value = await Xe(Oi);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    });
    async function s() {
      if (!a.value) {
        a.value = !0;
        try {
          const o = { name: l.value.name.trim(), phone: l.value.phone.replace(/[۰-۹٠-٩]/g, (u) => u.charCodeAt(0) & 15).trim() };
          await Xe(Oi, "put", o), t.value = o, n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (o, u) => {
      var r, c, p, h;
      return d(), v(z, null, [
        f("button", {
          class: "profile-button",
          title: i.value || e.t("نمایهٔ من", "My profile"),
          disabled: !t.value,
          onClick: u[0] || (u[0] = (y) => {
            l.value = { ...t.value }, i.value = "", n.value = !0;
          })
        }, [
          f("span", qr, m(((c = (r = t.value) == null ? void 0 : r.name) == null ? void 0 : c.slice(0, 1)) || (e.owner ? "م" : "ه")), 1),
          f("span", null, [
            f("b", null, m(((p = t.value) == null ? void 0 : p.name) || (e.owner ? e.t("مدیر فروشگاه", "Owner") : e.t("همکار", "Staff"))), 1),
            (h = t.value) != null && h.phone ? (d(), v("bdi", Lr, m(t.value.phone), 1)) : M("", !0)
          ])
        ], 8, Dr),
        F(rl, {
          modelValue: n.value,
          "onUpdate:modelValue": u[3] || (u[3] = (y) => n.value = y),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: ae(() => [
            f("form", {
              class: "staff-card-form",
              onSubmit: Se(s, ["prevent"])
            }, [
              f("label", null, [
                _(m(e.t("نام و نام خانوادگی", "Full name")), 1),
                me(f("input", {
                  "onUpdate:modelValue": u[1] || (u[1] = (y) => l.value.name = y),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [Ie, l.value.name]
                ])
              ]),
              f("label", null, [
                _(m(e.t("شماره تماس", "Phone")), 1),
                me(f("input", {
                  "onUpdate:modelValue": u[2] || (u[2] = (y) => l.value.phone = y),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [Ie, l.value.phone]
                ])
              ]),
              i.value ? (d(), v("p", Fr, m(i.value), 1)) : M("", !0),
              f("button", { disabled: a.value }, m(e.t("ذخیره", "Save")), 9, Br)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function dt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Hr = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function Kr(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((h) => h.hash !== "#overview"));
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem(n) || "{}") || {};
  } catch {
  }
  function u() {
    try {
      localStorage.setItem(n, JSON.stringify(o));
    } catch {
    }
  }
  const r = () => {
    var y, g;
    const h = dt(t.value);
    for (const b of a) b.hidden = !dt(b.textContent + " " + b.hash + (b.hash === "#support" ? " تیکت" : "") + " " + (((g = (y = b.closest("details")) == null ? void 0 : y.querySelector("summary")) == null ? void 0 : g.textContent) || "")).includes(h);
    for (const b of i)
      b.hidden = !b.querySelector("a:not([hidden])"), b.open = h ? !b.hidden : !!o[b.dataset.group] || !!b.querySelector("[aria-current]");
    c.textContent = a.some((b) => !b.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [h, y, g] of [...Hr, ["سایر", "Other", ""]]) {
    const b = [...s].filter((B) => !g || g.split(" ").includes(B.hash.slice(1)));
    if (!b.length) continue;
    const T = document.createElement("details"), S = document.createElement("summary");
    T.dataset.group = y, S.textContent = l(h, y);
    const j = document.createElement("small");
    j.className = "nav-count", j.textContent = b.length.toLocaleString(document.documentElement.lang), S.append(j), T.append(S);
    const q = /* @__PURE__ */ new Map(), x = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const B of b) {
      const X = B.dataset.module || "";
      if (y === "Locations" || !x[X] || b.filter((Y) => Y.dataset.module === X).length < 2) {
        T.append(B);
        continue;
      }
      if (!q.has(X)) {
        const Y = document.createElement("details"), ce = document.createElement("summary");
        Y.dataset.group = y + "-" + X, ce.textContent = x[X], Y.append(ce), T.append(Y), q.set(X, Y), i.push(Y), Y.open = o[Y.dataset.group] ?? !0, o[Y.dataset.group] = Y.open, ce.addEventListener("click", () => {
          t.value || (o[Y.dataset.group] = !Y.open, u());
        });
      }
      q.get(X).append(B);
    }
    for (const B of b) s.delete(B);
    T.open = o[y] ?? i.length === 0, o[y] = T.open, S.addEventListener("click", () => {
      dt(t.value) || (o[y] = !T.open, u());
    }), i.push(T), e.append(T);
  }
  const c = document.createElement("span");
  c.className = "search-empty", c.setAttribute("role", "status"), e.append(c);
  const p = () => {
    t.value = "", r();
  };
  t.addEventListener("input", r), t.addEventListener("keydown", (h) => {
    var y;
    h.isComposing || (h.key === "Escape" && p(), h.key === "Enter" && ((y = e.querySelector("a:not([hidden])")) == null || y.click()));
  });
  for (const h of a) h.addEventListener("click", p);
  return function(y) {
    var g;
    for (const b of a)
      if (b.hash === y) {
        b.setAttribute("aria-current", "page");
        const T = b.closest("details");
        if (T) {
          T.open = !0;
          const S = (g = T.parentElement) == null ? void 0 : g.closest("details");
          S && (S.open = !0);
        }
        e.clientHeight && (e.scrollTop += b.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else b.removeAttribute("aria-current");
  };
}
const Wr = ["for"], Jr = { class: "ck-entry" }, Gr = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Xr = ["disabled"], Yr = ["aria-label", "disabled"], Zr = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Qr = ["role", "aria-label"], _r = { key: 0 }, ed = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], td = { "aria-hidden": "true" }, ld = {
  key: 0,
  role: "status"
}, nd = {
  key: 0,
  class: "ck-chips"
}, ad = ["disabled", "aria-label", "onClick"], id = {
  key: 1,
  "aria-live": "polite"
}, Gt = {
  __name: "ComboBox",
  props: /* @__PURE__ */ ct({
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
  emits: /* @__PURE__ */ ct(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = $t(e, "modelValue"), a = t, i = Yl(), s = E(), o = E(), u = E(!1), r = E(""), c = E(-1), p = ue(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), h = ue(
      () => l.options.map(
        (R) => typeof R == "string" ? { value: R, label: R } : R
      )
    ), y = ue(
      () => new Map(h.value.map((R) => [R.value, R.label]))
    ), g = ue(
      () => h.value.map((R) => {
        const A = l.grouped ? R.group || "سایر" : "";
        return {
          item: R,
          key: A,
          term: dt(R.label + " " + A + " " + (R.keywords || ""))
        };
      })
    ), b = ue(() => {
      const R = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const A = dt(r.value);
      for (const { item: G, key: J, term: de } of g.value)
        de.includes(A) && (R.has(J) || R.set(J, []), R.get(J).push(G));
      let N = 0;
      return Array.from(R, ([G, J]) => ({
        name: G,
        rows: J.map((de) => ({ ...de, index: N++ }))
      }));
    }), T = ue(() => b.value.flatMap((R) => R.rows)), S = (R) => p.value.includes(R.value), j = (R) => R.disabled || !S(R) && l.multiple && l.max != null && p.value.length >= l.max, q = ue(() => T.value.filter((R) => !j(R)));
    function x(R) {
      c.value = R, Tl(
        () => {
          var A, N;
          return (N = (A = s.value) == null ? void 0 : A.querySelector('[data-active="true"]')) == null ? void 0 : N.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function B() {
      var R;
      x(((R = q.value.find(S) || q.value[0]) == null ? void 0 : R.index) ?? -1);
    }
    Re(q, () => {
      u.value && B();
    }), Re(r, (R) => a("search", R)), Re(
      () => l.disabled,
      (R) => {
        R && Y();
      }
    );
    function X() {
      l.disabled || u.value || (u.value = !0, B());
    }
    function Y() {
      u.value = !1, r.value = "", c.value = -1;
    }
    function ce(R) {
      n.value = p.value.filter((A) => A !== R), o.value.focus();
    }
    function pe(R) {
      !R || j(R) || (l.multiple ? (S(R) ? ce(R.value) : n.value = [...p.value, R.value], r.value = "") : (n.value = R.value, Y()), o.value.focus());
    }
    function ne(R) {
      if (R.isComposing) return;
      if (R.key === "Backspace" && l.multiple && !r.value && p.value.length) {
        R.preventDefault(), ce(p.value.at(-1));
        return;
      }
      if (R.key === "Escape" && u.value) {
        R.preventDefault(), R.stopPropagation(), Y();
        return;
      }
      if (R.key === "Tab") {
        Y();
        return;
      }
      if (R.key === "Enter" || !l.searchable && R.key === " ") {
        R.preventDefault(), u.value ? pe(T.value[c.value]) : X();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(R.key) || l.searchable && ["Home", "End"].includes(R.key) && r.value)
        return;
      R.preventDefault();
      const A = q.value, N = u.value;
      if (X(), !A.length) return;
      const G = A.findIndex((de) => de.index === c.value), J = R.key === "Home" ? 0 : R.key === "End" ? A.length - 1 : N ? (G + (R.key === "ArrowDown" ? 1 : -1) + A.length) % A.length : R.key === "ArrowUp" ? A.length - 1 : Math.max(G, 0);
      x(A[J].index);
    }
    function ve(R) {
      var A;
      !s.value.contains(R.target) && !((A = s.value.closest("dialog")) != null && A.contains(R.target)) && Y();
    }
    return ft(() => document.addEventListener("pointerdown", ve)), zt(() => document.removeEventListener("pointerdown", ve)), (R, A) => (d(), v("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: A[5] || (A[5] = (N) => {
        s.value.contains(N.relatedTarget) || Y();
      })
    }, [
      f("label", { for: te(i) }, m(e.label), 9, Wr),
      f("div", Jr, [
        f("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !p.value.some((N) => N != null && N !== ""),
          id: te(i),
          "aria-expanded": u.value,
          "aria-controls": te(i) + "-list",
          "aria-activedescendant": u.value && c.value >= 0 ? te(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: u.value ? r.value : e.multiple ? "" : y.value.get(n.value) ?? n.value ?? "",
          placeholder: u.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ne,
          onClick: X,
          onInput: A[0] || (A[0] = (N) => {
            X(), r.value = N.target.value;
          })
        }, null, 40, Gr),
        e.clearable && p.value.length ? (d(), v("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: A[1] || (A[1] = (N) => {
            n.value = e.multiple ? [] : null, Y(), o.value.focus();
          })
        }, " × ", 8, Xr)) : M("", !0),
        f("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": u.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: A[2] || (A[2] = Se(() => {
          }, ["prevent"])),
          onClick: A[3] || (A[3] = (N) => {
            o.value.focus(), u.value ? Y() : X();
          })
        }, [...A[6] || (A[6] = [
          f("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            f("path", {
              d: "M3 6l5 5 5-5",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1)
        ])], 40, Yr)
      ]),
      me(f("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: te(i) + "-list",
        onMousedown: A[4] || (A[4] = Se(() => {
        }, ["prevent"]))
      }, [
        (d(!0), v(z, null, se(b.value, (N) => (d(), v("div", {
          key: N.name,
          role: N.name ? "group" : void 0,
          "aria-label": N.name || void 0
        }, [
          N.name ? (d(), v("strong", _r, m(N.name), 1)) : M("", !0),
          (d(!0), v(z, null, se(N.rows, (G) => (d(), v("div", {
            key: G.value,
            role: "option",
            id: te(i) + "-opt" + G.index,
            "aria-selected": S(G),
            "aria-disabled": !!j(G),
            "data-active": c.value === G.index,
            onClick: (J) => pe(G)
          }, [
            _(m(G.label), 1),
            f("span", td, m(S(G) ? "✓" : ""), 1)
          ], 8, ed))), 128))
        ], 8, Qr))), 128)),
        T.value.length ? M("", !0) : (d(), v("p", ld, m(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Zr), [
        [Cl, u.value]
      ]),
      e.multiple && p.value.length ? (d(), v("div", nd, [
        (d(!0), v(z, null, se(p.value, (N) => (d(), v("span", {
          class: "pill",
          key: N
        }, [
          _(m(y.value.get(N) ?? N), 1),
          f("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (y.value.get(N) ?? N),
            onClick: (G) => ce(N)
          }, " × ", 8, ad)
        ]))), 128))
      ])) : M("", !0),
      e.multiple && e.max != null ? (d(), v("small", id, m(p.value.length) + " از " + m(e.max) + " انتخاب شده", 1)) : M("", !0)
    ], 544));
  }
}, Be = {
  __name: "SelectBox",
  setup(e) {
    const t = E(), l = ml([]), n = E(), a = E(""), i = E(!1), s = E(!1);
    let o = "";
    function u() {
      var g, b, T;
      const c = (g = t.value) == null ? void 0 : g.querySelector("select");
      if (!c) return;
      const p = Array.from(c.options, (S, j) => ({ label: S.label, value: j, disabled: S.disabled })), h = JSON.stringify(p);
      h !== o && (l.value = p, o = h), n.value = c.selectedIndex < 0 ? null : c.selectedIndex, i.value = c.disabled, s.value = c.required && !c.value;
      const y = c.closest("label");
      a.value = c.getAttribute("aria-label") || ((T = (b = y == null ? void 0 : y.firstChild) == null ? void 0 : b.textContent) == null ? void 0 : T.trim()) || c.name || "انتخاب";
    }
    function r(c) {
      const p = t.value.querySelector("select");
      p.selectedIndex = c, p.dispatchEvent(new Event("change", { bubbles: !0 })), Tl(u);
    }
    return ft(u), Vs(u), (c, p) => (d(), v("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      f("span", {
        hidden: "",
        onChange: u,
        onInvalidCapture: p[0] || (p[0] = Se((h) => {
          var y;
          return (y = t.value.querySelector("input")) == null ? void 0 : y.focus();
        }, ["prevent"]))
      }, [
        it(c.$slots, "default")
      ], 32),
      F(Gt, {
        label: a.value,
        options: l.value,
        disabled: i.value,
        required: s.value,
        searchable: l.value.length > 6,
        "model-value": n.value,
        "onUpdate:modelValue": r
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, sd = ["width", "height"], od = ["innerHTML"], ud = ["href"], et = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (l, n) => (d(), v("svg", {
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
      te(t) ? (d(), v("g", {
        key: 0,
        innerHTML: te(t)[e.name]
      }, null, 8, od)) : (d(), v("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, ud))
    ], 8, sd));
  }
}, rd = { class: "dt-photo" }, dd = ["src", "alt"], Ai = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = E(!1);
    return Re(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (d(), v("span", rd, [
      e.src && !l.value ? (d(), v("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, dd)) : (d(), fe(et, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function cd(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = dt(l), o = t.filter((p) => p.searchable !== !1), u = [];
  for (const { key: p, type: h } of t) {
    const y = n[p];
    if (y != null) {
      if (h === "number" || h === "date") {
        const g = h === "number" ? (b) => Number(
          String(b).replace(/[۰-۹٠-٩]/g, (T) => T.charCodeAt(0) & 15)
        ) : String;
        for (const b of ["min", "max"]) {
          if (y[b] == null || y[b] === "") continue;
          const T = g(y[b]);
          u.push(
            (S) => S[p] != null && S[p] !== "" && (b === "min" ? g(S[p]) >= T : g(S[p]) <= T)
          );
        }
      } else if (Array.isArray(y)) {
        if (y.length) {
          const g = new Set(y);
          u.push((b) => g.has(b[p]));
        }
      } else if (dt(y)) {
        const g = dt(y);
        u.push((b) => dt(b[p]).includes(g));
      }
    }
  }
  const r = s || u.length ? e.filter(
    (p) => u.every((h) => h(p)) && (!s || o.some((h) => dt(p[h.key]).includes(s)))
  ) : e;
  if (!a.length) return r;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return r.slice().sort((p, h) => {
    for (const { key: y, desc: g } of a) {
      const b = p[y], T = h[y];
      if (b == null && T == null) continue;
      if (b == null || T == null) return b == null ? 1 : -1;
      const S = typeof b == "number" && typeof T == "number" ? b - T : c(b, T);
      if (S) return g ? -S : S;
    }
    return 0;
  });
}
function fd(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function vd(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function md(e, t) {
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
function an(e, t = {}) {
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
const dl = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
  var a;
  return ie(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && ie(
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
dl.props = { tone: String, toast: Boolean };
dl.emits = ["dismiss"];
const ya = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ie("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ie("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ie("span", { class: e ? "ck-hidden" : "" }, t)
]);
ya.props = { skeleton: Boolean, label: String };
const Ka = ({ title: e }, { slots: t }) => {
  var l, n;
  return ie("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    ie("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
Ka.props = ["title"];
const Bn = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (u, r) => ie(
    "button",
    {
      type: "button",
      "aria-label": r || (a === "fa" ? "صفحهٔ " : "Page ") + u.toLocaleString(a),
      disabled: u < 1 || u > t || l && !!r && u === e,
      "aria-current": !r && e === u ? "page" : void 0,
      onClick: () => i("update:modelValue", u)
    },
    r ? ie("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(r) === (a === "fa") ? "rotate(180deg)" : "none" } }, [ie("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(r) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : u.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return ie("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (u, r) => s(o + r)),
    s(e + 1, a === "fa" ? "بعدی" : "Next"),
    l && s(t, a === "fa" ? "آخر" : "Last")
  ]);
};
Bn.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
Bn.emits = ["update:modelValue"];
const hd = { class: "ck-search" }, pd = ["aria-label", "placeholder", "onKeydown"], io = {
  __name: "SearchBox",
  props: /* @__PURE__ */ ct({
    label: { default: "جست‌وجو" },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = $t(e, "modelValue"), n = E(l.value);
    let a;
    Re(l, (u) => {
      clearTimeout(a), n.value = u;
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
    return zt(() => clearTimeout(a)), (u, r) => (d(), v("label", hd, [
      it(u.$slots, "default"),
      me(f("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (c) => n.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Qt(Se(i, ["prevent"]), ["enter"]),
          Qt(Se(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, pd), [
        [Ie, n.value]
      ])
    ]));
  }
}, gd = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], yd = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, qe = {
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
    return (t, l) => (d(), v("button", {
      type: e.type,
      class: Fe(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (d(), v("span", yd)) : it(t.$slots, "icon", { key: 1 }),
      it(t.$slots, "default")
    ], 10, gd));
  }
}, Xt = 864e5, bd = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), kd = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), hl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function zn(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    bd.formatToParts(e * Xt).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const ba = (e) => new Date(e * Xt).toISOString().slice(0, 10), sn = (e) => Date.parse(e + "T00:00:00Z") / Xt;
function ta() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Xt;
}
function wd(e) {
  const { year: t, month: l, date: n } = zn(e);
  return hl(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function Hn(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Xt;
  return l - zn(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Ui = Hn(1200), Mi = Hn(1600) - 1, la = (e) => (e % 7 + 12) % 7;
function so(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Cd(e) {
  const t = so(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = Hn(l, n) + a - 1;
  return zn(i).month === n ? i : null;
}
const $d = { months: kd, parts: zn, start: Hn, display: wd, parse: Cd }, oo = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Xt);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Xt;
  },
  display(e) {
    return hl(ba(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = so(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / Xt;
    return oo.parts(i).month === n ? i : null;
  }
}, Sd = { class: "ck-field" }, xd = ["for"], Vd = { class: "ck-date" }, Td = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Pd = ["aria-label", "disabled"], Id = ["id"], Ed = ["aria-label"], Od = { class: "between" }, Ad = { class: "ck-month" }, Ud = ["disabled"], Md = ["value"], Rd = ["value", "disabled"], jd = ["value"], Nd = ["value"], Dd = ["disabled"], qd = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Ld = { class: "ck-actions" }, Fd = ["disabled"], Vn = {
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
    const t = e, l = ue(
      () => t.calendar === "gregory" ? oo : $d
    ), n = (k) => l.value.parts(k), a = (k, V) => l.value.start(k, V), i = (k) => l.value.display(k), s = (k) => l.value.parse(k), o = ue(() => l.value.months), u = $t(e, "modelValue"), r = Yl(), c = E(), p = E(), h = E(""), y = E(""), g = E(ta()), b = E(ta()), T = ue(
      () => t.min ? Math.max(Ui, sn(t.min)) : Ui
    ), S = ue(
      () => t.max ? Math.min(Mi, sn(t.max)) : Mi
    ), j = ue(() => u.value ? sn(u.value) : null), q = ue(() => n(g.value)), x = ue(() => a(q.value.year, q.value.month)), B = ue(
      () => q.value.month === 12 ? a(q.value.year + 1) : a(q.value.year, q.value.month + 1)
    ), X = ue(
      () => Array.from(
        { length: Math.max(0, n(S.value).year - n(T.value).year + 1) },
        (k, V) => n(T.value).year + V
      )
    );
    function Y(k) {
      return k >= T.value && k <= S.value;
    }
    function ce(k = "") {
      var V;
      y.value = k, (V = p.value) == null || V.setCustomValidity(k);
    }
    function pe(k) {
      ce(
        k == null ? h.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : Y(k) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Re(
      [u, p, l],
      ([k]) => {
        const V = k ? sn(k) : null;
        h.value = V === null ? "" : Number.isFinite(V) ? i(V) : k, k ? pe(V) : ce();
      },
      { immediate: !0 }
    ), Re([T, S], () => pe(s(h.value)));
    function ne() {
      const k = s(h.value);
      pe(k), y.value || (u.value = k === null ? "" : ba(k), k !== null && (h.value = i(k)));
    }
    function ve(k) {
      Y(k) && (u.value = ba(k), h.value = i(k), ce(), c.value.close());
    }
    function R() {
      h.value = "", u.value = "", ce(), c.value.close(), p.value.focus();
    }
    function A(k, V = !0) {
      g.value = Math.max(T.value, Math.min(S.value, k)), V && Tl(() => {
        var $;
        return ($ = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : $.focus();
      });
    }
    function N() {
      b.value = ta(), c.value.showModal(), A(Number.isFinite(j.value) ? j.value : b.value);
    }
    function G(k, V, $ = !1) {
      const le = V === 12 ? a(k + 1) : a(k, V + 1);
      A(Math.min(a(k, V) + q.value.date - 1, le - 1), $);
    }
    function J(k, V = !1) {
      const { year: $, month: le } = n(k > 0 ? B.value : x.value - 1);
      G($, le, V);
    }
    function de(k) {
      const V = g.value, $ = getComputedStyle(c.value).direction === "rtl", le = {
        ArrowLeft: $ ? 1 : -1,
        ArrowRight: $ ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -la(V),
        End: 6 - la(V)
      }[k.key];
      if (le !== void 0) A(V + le);
      else if (["PageUp", "PageDown"].includes(k.key)) {
        const we = k.key === "PageUp" ? -1 : 1;
        k.shiftKey ? G(q.value.year + we, q.value.month, !0) : J(we, !0);
      } else return;
      k.preventDefault();
    }
    return (k, V) => (d(), v("div", Sd, [
      f("label", { for: te(r) }, m(e.label), 9, xd),
      f("div", Vd, [
        me(f("input", {
          ref_key: "input",
          ref: p,
          id: te(r),
          "onUpdate:modelValue": V[0] || (V[0] = ($) => h.value = $),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!y.value,
          "aria-describedby": te(r) + "hint",
          onInput: V[1] || (V[1] = ($) => ce()),
          onInvalid: V[2] || (V[2] = ($) => pe(s(h.value))),
          onBlur: ne,
          onKeydown: [
            Qt(Se(ne, ["prevent"]), ["enter"]),
            Qt(Se(N, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Td), [
          [Ie, h.value]
        ]),
        f("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || T.value > S.value,
          onClick: N
        }, [...V[10] || (V[10] = [
          f("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            f("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            f("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, Pd)
      ]),
      f("small", {
        id: te(r) + "hint",
        "aria-live": "polite",
        class: Fe({ "ck-error": y.value })
      }, m(y.value || "سال / ماه / روز"), 11, Id),
      f("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: V[9] || (V[9] = Se(($) => c.value.close(), ["self"]))
      }, [
        f("div", null, [
          f("div", Od, [
            f("strong", null, m(e.label), 1),
            f("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: V[3] || (V[3] = ($) => c.value.close())
            }, " × ")
          ]),
          f("div", Ad, [
            f("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: x.value <= T.value,
              onClick: V[4] || (V[4] = ($) => J(-1))
            }, " ‹ ", 8, Ud),
            F(Be, null, {
              default: ae(() => [
                f("select", {
                  "aria-label": "ماه",
                  value: q.value.month,
                  onChange: V[5] || (V[5] = ($) => G(q.value.year, +$.target.value))
                }, [
                  (d(!0), v(z, null, se(o.value, ($, le) => (d(), v("option", {
                    key: $,
                    value: le + 1,
                    disabled: le + 1 < (q.value.year === n(T.value).year ? n(T.value).month : 1) || le + 1 > (q.value.year === n(S.value).year ? n(S.value).month : 12)
                  }, m($), 9, Rd))), 128))
                ], 40, Md)
              ]),
              _: 1
            }),
            F(Be, null, {
              default: ae(() => [
                f("select", {
                  "aria-label": "سال",
                  value: q.value.year,
                  onChange: V[6] || (V[6] = ($) => G(+$.target.value, q.value.month))
                }, [
                  (d(!0), v(z, null, se(X.value, ($) => (d(), v("option", {
                    key: $,
                    value: $
                  }, m(te(hl)($)), 9, Nd))), 128))
                ], 40, jd)
              ]),
              _: 1
            }),
            f("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: B.value > S.value,
              onClick: V[7] || (V[7] = ($) => J(1))
            }, " › ", 8, Dd)
          ]),
          f("div", {
            class: "ck-grid",
            onKeydown: de
          }, [
            (d(), v(z, null, se(["ش", "ی", "د", "س", "چ", "پ", "ج"], ($) => f("small", { key: $ }, m($), 1)), 64)),
            (d(!0), v(z, null, se(te(la)(x.value), ($) => (d(), v("span", {
              key: "pad" + $
            }))), 128)),
            (d(!0), v(z, null, se(B.value - x.value, ($) => (d(), v("button", {
              type: "button",
              key: $,
              "aria-label": te(hl)($) + " " + o.value[q.value.month - 1] + " " + te(hl)(q.value.year),
              tabindex: x.value + $ - 1 === g.value ? 0 : -1,
              disabled: !Y(x.value + $ - 1),
              "aria-current": x.value + $ - 1 === b.value ? "date" : void 0,
              "aria-pressed": x.value + $ - 1 === j.value,
              onClick: (le) => ve(x.value + $ - 1)
            }, m(te(hl)($)), 9, qd))), 128))
          ], 32),
          f("div", Ld, [
            f("button", {
              type: "button",
              disabled: !Y(b.value),
              onClick: V[8] || (V[8] = ($) => ve(b.value))
            }, " امروز", 8, Fd),
            e.required ? M("", !0) : (d(), v("button", {
              key: 0,
              type: "button",
              onClick: R
            }, " پاک کردن "))
          ])
        ])
      ], 8, Ed)
    ]));
  }
}, Bd = { class: "ck-field" }, zd = ["for"], Hd = ["aria-required", "id", "aria-describedby", "aria-invalid"], Kd = ["value"], Wd = ["aria-required", "id", "aria-describedby", "aria-invalid"], Jd = ["aria-required", "id", "aria-describedby", "aria-invalid"], Gd = ["id"], Xd = { key: 0 }, Ne = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = $t(e, "modelValue"), l = Yl();
    return (n, a) => (d(), v("div", Bd, [
      f("label", { for: te(l) }, m(e.label), 9, zd),
      e.options ? (d(), fe(Be, { key: 0 }, {
        default: ae(() => [
          me(f("select", Jt(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: te(l),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": te(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (d(!0), v(z, null, se(e.options, (i) => (d(), v("option", {
              key: i,
              value: i
            }, m(i), 9, Kd))), 128))
          ], 16, Hd), [
            [Je, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? me((d(), v("textarea", Jt({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: te(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": te(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Wd)), [
        [Ie, t.value]
      ]) : me((d(), v("input", Jt({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: te(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": te(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Jd)), [
        [no, t.value]
      ]),
      f("small", {
        id: te(l) + "-hint",
        class: Fe({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        _(m(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (d(), v("span", Xd, m(String(t.value ?? "").length) + " از " + m(n.$attrs.maxlength) + " نویسه", 1)) : M("", !0)
      ], 10, Gd)
    ]));
  }
}), Yd = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, Zd = { key: 1 }, Qd = { class: "row" }, _d = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ct({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = $t(e, "modelValue"), a = t, i = E({});
    Re(n, (o) => {
      o && (i.value = Object.fromEntries(
        l.columns.map((u) => [
          u.key,
          JSON.parse(
            JSON.stringify(
              l.filters[u.key] ?? (u.options ? [] : ["number", "date"].includes(u.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const o = {};
      for (const [u, r] of Object.entries(i.value))
        r != null && (typeof r == "object" ? Object.values(r).some((c) => c != null && c !== "") : String(r).trim()) && (o[u] = r);
      a("apply", o), n.value = !1;
    }
    return (o, u) => n.value ? (d(), v("div", Yd, [
      n.value ? (d(), v("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Se(s, ["prevent"])
      }, [
        (d(!0), v(z, null, se(e.columns, (r) => (d(), v(z, {
          key: r.key
        }, [
          r.options ? (d(), fe(Gt, {
            key: 0,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c,
            label: r.label,
            options: r.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : r.type === "date" || r.type === "number" ? (d(), v("fieldset", Zd, [
            f("legend", null, m(r.label), 1),
            r.type === "date" ? (d(), v(z, { key: 0 }, [
              F(Vn, {
                label: "از تاریخ",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              F(Vn, {
                label: "تا تاریخ",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (d(), v(z, { key: 1 }, [
              F(Ne, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              F(Ne, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (d(), fe(Ne, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        f("div", Qd, [
          F(qe, { type: "submit" }, {
            default: ae(() => [...u[1] || (u[1] = [
              _("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          F(qe, {
            variant: "ghost",
            onClick: u[0] || (u[0] = (r) => {
              a("apply", {}), n.value = !1;
            })
          }, {
            default: ae(() => [...u[2] || (u[2] = [
              _("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : M("", !0)
    ])) : M("", !0);
  }
}, ec = ["data-view", "data-density"], tc = { class: "dt-head" }, lc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, nc = ["title", "aria-label", "aria-pressed", "onClick"], ac = {
  key: 0,
  class: "dt-tools dt-primary"
}, ic = { key: 0 }, sc = ["aria-expanded"], oc = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, uc = { class: "dt-form" }, rc = { key: 0 }, dc = { key: 1 }, cc = ["checked", "disabled", "onChange"], fc = ["aria-pressed", "aria-label", "onClick"], vc = ["disabled", "aria-label", "onClick"], mc = ["disabled", "aria-label", "onClick"], hc = { key: 2 }, pc = {
  key: 3,
  class: "dt-tools"
}, gc = ["onClick"], yc = {
  key: 4,
  class: "dt-tools dt-selection"
}, bc = {
  key: 5,
  class: "dt-cardtools"
}, kc = { key: 0 }, wc = ["disabled", "checked", "indeterminate"], Cc = ["value"], $c = ["onClick"], Sc = {
  key: 6,
  class: "dt-records"
}, xc = { class: "dt-record-top" }, Vc = ["type", "name", "aria-label", "checked", "onChange"], Tc = { class: "dt-record-title" }, Pc = ["aria-expanded", "onClick"], Ic = {
  key: 1,
  class: "dt-description"
}, Ec = ["aria-label", "aria-busy"], Oc = ["aria-label"], Ac = {
  key: 0,
  style: { width: "48px" }
}, Uc = {
  key: 1,
  style: { width: "48px" }
}, Mc = {
  key: 0,
  scope: "col"
}, Rc = ["disabled", "checked", "indeterminate"], jc = {
  key: 1,
  class: "ck-hidden"
}, Nc = {
  key: 1,
  scope: "col"
}, Dc = ["aria-sort"], qc = ["onClick", "title"], Lc = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], Fc = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, Bc = { key: 0 }, zc = { key: 0 }, Hc = ["type", "name", "aria-label", "checked", "onChange"], Kc = { key: 1 }, Wc = ["aria-label", "aria-expanded", "onClick"], Jc = {
  key: 2,
  class: "dt-actions"
}, Gc = { key: 0 }, Xc = ["colspan"], Yc = {
  key: 8,
  class: "dt-message"
}, Zc = {
  key: 9,
  class: "dt-message"
}, Qc = {
  key: 10,
  class: "dt-message"
}, _c = {
  key: 11,
  class: "dt-foot"
}, ef = {
  key: 0,
  class: "page-size"
}, tf = ["value"], lf = { "aria-live": "polite" }, Ql = {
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
  emits: /* @__PURE__ */ ct(["retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t, a = $t(e, "selected"), i = ue(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), s = E(!1), o = Yl(), u = E(1), r = E(l.sizes[0]), c = E(""), p = E({}), h = E([]), y = E(/* @__PURE__ */ new Set()), g = E(!1), b = E(!1), T = ml({ rows: [], total: 0 }), S = E(!1), j = E(!1), q = E(0), x = ue(() => l.loading || S.value), B = ue(
      () => l.error || (j.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), X = (Q) => Q.toLocaleString(l.locale), Y = (Q) => Q[l.rowKey], ce = ue(
      () => l.columns.filter((Q) => Q.filterable !== !1)
    ), pe = ue((Q) => {
      const K = {
        locale: l.locale,
        search: i.value.search ? c.value : "",
        sort: i.value.sort ? h.value : [],
        filters: i.value.filters ? { ...p.value } : {}
      };
      return Q && Q.search === K.search && Q.locale === K.locale && JSON.stringify(Q.sort) === JSON.stringify(K.sort) && JSON.stringify(Q.filters) === JSON.stringify(K.filters) ? Q : K;
    }), ne = ue(() => i.value.pagination ? r.value : 0);
    Re(
      [pe, ne],
      () => {
        u.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), Re(
      () => l.sizes,
      (Q) => {
        Q.includes(r.value) || (r.value = Q[0]);
      }
    ), Re(
      () => i.value.selection,
      () => a.value = []
    ), Re(
      () => i.value.multiSort,
      (Q) => {
        Q || (h.value = h.value.slice(0, 1));
      }
    );
    const ve = ue(
      () => l.loadPage ? T.value.rows : cd(l.rows, l.columns, pe.value)
    ), R = ue(
      () => l.loadPage ? T.value.total : ve.value.length
    ), A = ue(
      () => ne.value ? Math.max(1, Math.ceil(R.value / ne.value)) : 1
    );
    Re([u], () => y.value.clear()), Re(A, (Q) => {
      u.value > Q && (u.value = Q);
    });
    const N = ue(
      () => l.loadPage ? ve.value : fd(ve.value, u.value, ne.value)
    );
    Re(N, (Q) => n("visible", Q), { immediate: !0 }), Re(
      [() => l.loadPage, pe, u, ne, q],
      async ([Q, K, O, he], He, It) => {
        if (S.value = !1, j.value = !1, !Q) return;
        const Ue = new AbortController();
        It(() => Ue.abort()), S.value = !0;
        try {
          const Ke = await Q(
            {
              ...K,
              sort: JSON.parse(JSON.stringify(K.sort)),
              filters: JSON.parse(JSON.stringify(K.filters)),
              page: O,
              size: he
            },
            Ue.signal
          );
          if (Ue.signal.aborted) return;
          if (!Array.isArray(Ke.rows) || !Number.isSafeInteger(Ke.total) || Ke.total < 0)
            throw Error("Invalid page");
          T.value = Ke, n("loaded", Ke.total);
        } catch (Ke) {
          Ue.signal.aborted || (j.value = !0, n("load-error", Ke));
        } finally {
          Ue.signal.aborted || (S.value = !1);
        }
      },
      { immediate: !0 }
    );
    function G() {
      q.value++, n("retry");
    }
    const J = ue(() => new Set(a.value)), de = ue(
      () => N.value.filter((Q) => J.value.has(Y(Q))).length
    );
    function k(Q) {
      const K = new Set(a.value);
      for (const O of N.value)
        Q ? K.add(Y(O)) : K.delete(Y(O));
      a.value = [...K];
    }
    function V(Q, K) {
      const O = Y(Q);
      a.value = i.value.selection === "single" ? [O] : K ? [...a.value, O] : a.value.filter((he) => he !== O);
    }
    function $(Q) {
      y.value.has(Q) ? y.value.delete(Q) : y.value.add(Q);
    }
    const le = ue(
      () => l.storageKey && i.value.persist ? "ck:table:1:" + l.storageKey : null
    ), we = E(!0);
    function De() {
      try {
        return le.value ? JSON.parse(localStorage.getItem(le.value)) : null;
      } catch {
        return we.value = !1, null;
      }
    }
    const je = De();
    l.sizes.includes(je == null ? void 0 : je.size) && (r.value = je.size);
    const ge = E(an(l.columns, je));
    Re(le, () => {
      we.value = !0;
      const Q = De();
      ge.value = an(l.columns, Q), r.value = l.sizes.includes(Q == null ? void 0 : Q.size) ? Q.size : l.sizes[0];
    }), Re(
      () => l.columns,
      (Q) => ge.value = an(Q, ge.value)
    );
    const Ge = E(!1);
    Re(
      [ge, r, Ge],
      ([Q, K, O]) => {
        if (le.value && !O)
          try {
            localStorage.setItem(le.value, JSON.stringify({ ...Q, size: K })), we.value = !0;
          } catch {
            we.value = !1;
          }
      },
      { deep: !0 }
    );
    const We = ue(
      () => ["density", "hide", "reorder", "pin"].some((Q) => i.value[Q])
    ), Oe = ue(() => new Map(l.columns.map((Q) => [Q.key, Q]))), gt = ue(() => i.value.pin ? ge.value.pin : null), Le = ue(() => (i.value.reorder ? ge.value.order : [...Oe.value.keys()]).filter((K) => !i.value.hide || !ge.value.hidden.includes(K)).map((K) => Oe.value.get(K)).sort((K, O) => +(O.key === gt.value) - +(K.key === gt.value))), kt = ue(
      () => +!!i.value.selection + +!!i.value.details + +!!i.value.actions
    );
    function w(Q, K) {
      const O = ge.value.order;
      O.splice(Q + K, 0, ...O.splice(Q, 1));
    }
    function P(Q) {
      return i.value.resize ? ge.value.widths[Q.key] : Q.width || 150;
    }
    function D(Q, K) {
      ge.value.widths[Q.key] = Math.max(100, Math.min(600, K));
    }
    function C(Q) {
      return getComputedStyle(Q).direction === "rtl";
    }
    function I(Q, K) {
      const O = Q.currentTarget, he = C(O) ? -1 : 1, He = P(K), It = Q.clientX;
      O.setPointerCapture(Q.pointerId), Ge.value = !0, O.onpointermove = (Ue) => D(K, He + he * (Ue.clientX - It)), O.onlostpointercapture = () => {
        O.onpointermove = null, Ge.value = !1;
      };
    }
    function U(Q) {
      return pe.value.sort.find((K) => K.key === Q.key);
    }
    function W(Q, K) {
      h.value = vd(
        h.value,
        Q.key,
        i.value.multiSort && (K.shiftKey || s.value)
      );
    }
    function H() {
      const Q = md(
        l.loadPage ? N.value : ve.value,
        Le.value.filter((O) => O.exportable !== !1)
      ), K = document.createElement("a");
      K.href = URL.createObjectURL(
        new Blob([Q], { type: "text/csv;charset=utf-8" })
      ), K.download = l.title + ".csv", K.click(), setTimeout(() => URL.revokeObjectURL(K.href), 1e3);
    }
    const ee = E(), Z = E(!1), oe = E(""), L = E(!1), re = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, be = ue(
      () => l.views.includes(oe.value) ? oe.value : Z.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let $e;
    ft(() => {
      l.views.length > 1 && ($e = new ResizeObserver(
        ([Q]) => Z.value = Q.contentRect.width < 580
      ), $e.observe(ee.value));
    }), zt(() => $e == null ? void 0 : $e.disconnect());
    const Ee = ue(() => l.imageKey && i.value.images !== !1), xe = E("");
    return (Q, K) => (d(), v("section", {
      ref_key: "host",
      ref: ee,
      class: Fe(["dt", { "dt-more": L.value }]),
      "data-view": be.value,
      "data-density": i.value.density ? ge.value.density : "normal"
    }, [
      f("div", tc, [
        f("h2", null, [
          _(m(e.title) + " ", 1),
          f("small", null, m(X(R.value)), 1)
        ]),
        e.views.length > 1 ? (d(), v("div", lc, [
          (d(!0), v(z, null, se(e.views, (O) => (d(), v("button", {
            type: "button",
            key: O,
            title: re[O][0],
            "aria-label": re[O][0],
            "aria-pressed": be.value === O,
            onClick: (he) => oe.value = O
          }, [
            F(et, {
              name: re[O][1],
              size: 17
            }, null, 8, ["name"]),
            f("span", null, m(re[O][0]), 1)
          ], 8, nc))), 128))
        ])) : M("", !0),
        it(Q.$slots, "toolbar")
      ]),
      i.value.search || i.value.filters || We.value || i.value.csv || i.value.multiSort && i.value.sort ? (d(), v("div", ac, [
        i.value.search ? (d(), fe(io, {
          key: 0,
          delay: e.delay,
          modelValue: c.value,
          "onUpdate:modelValue": K[0] || (K[0] = (O) => c.value = O),
          label: "جست‌وجو در " + e.title
        }, {
          default: ae(() => [
            F(et, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : M("", !0),
        i.value.filters ? (d(), fe(qe, {
          key: 1,
          size: "sm",
          variant: "outline",
          "aria-expanded": b.value,
          onClick: K[1] || (K[1] = (O) => {
            b.value = !b.value, g.value = !1, L.value = !1;
          })
        }, {
          default: ae(() => [
            F(et, {
              name: "funnel",
              size: 16
            }),
            K[19] || (K[19] = _("فیلتر ", -1)),
            Object.keys(p.value).length ? (d(), v("span", ic, m(X(Object.keys(p.value).length)), 1)) : M("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : M("", !0),
        We.value || i.value.csv || i.value.sort && i.value.multiSort ? (d(), v("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": L.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: K[2] || (K[2] = (O) => {
            L.value = !L.value, g.value = !1, b.value = !1;
          })
        }, [
          F(et, { name: "ellipsis" })
        ], 8, sc)) : M("", !0),
        i.value.sort && i.value.multiSort ? me((d(), fe(qe, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: K[3] || (K[3] = (O) => s.value = !s.value)
        }, {
          default: ae(() => [
            F(et, {
              name: "list-filter",
              size: 16
            }),
            K[20] || (K[20] = _("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [Cl, L.value]
        ]) : M("", !0),
        We.value ? me((d(), fe(qe, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": g.value,
          onClick: K[4] || (K[4] = (O) => {
            g.value = !g.value, b.value = !1;
          })
        }, {
          default: ae(() => [
            F(et, {
              name: "sliders-horizontal",
              size: 16
            }),
            K[21] || (K[21] = _("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [Cl, L.value]
        ]) : M("", !0),
        i.value.csv ? me((d(), fe(qe, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: x.value || !!B.value || !N.value.length,
          onClick: H
        }, {
          default: ae(() => [
            F(et, {
              name: "download",
              size: 16
            }),
            _(m(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [Cl, L.value]
        ]) : M("", !0)
      ])) : M("", !0),
      i.value.filters ? (d(), fe(_d, {
        key: 1,
        modelValue: b.value,
        "onUpdate:modelValue": K[5] || (K[5] = (O) => b.value = O),
        columns: ce.value,
        filters: p.value,
        onApply: K[6] || (K[6] = (O) => p.value = O)
      }, null, 8, ["modelValue", "columns", "filters"])) : M("", !0),
      g.value ? (d(), v("div", oc, [
        f("div", uc, [
          i.value.density ? (d(), v("label", rc, [
            K[23] || (K[23] = _("تراکم ردیف‌ها ", -1)),
            F(Be, null, {
              default: ae(() => [
                me(f("select", {
                  "onUpdate:modelValue": K[7] || (K[7] = (O) => ge.value.density = O)
                }, [...K[22] || (K[22] = [
                  f("option", { value: "compact" }, "فشرده", -1),
                  f("option", { value: "normal" }, "معمولی", -1),
                  f("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [Je, ge.value.density]
                ])
              ]),
              _: 1
            })
          ])) : M("", !0),
          i.value.pin ? (d(), v("p", dc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : M("", !0),
          (d(!0), v(z, null, se(ge.value.order, (O, he) => {
            var He, It;
            return d(), v("div", {
              class: "dt-config",
              key: O
            }, [
              f("label", null, [
                i.value.hide ? (d(), v("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !ge.value.hidden.includes(O),
                  disabled: Le.value.length === 1 && Le.value[0].key === O,
                  onChange: (Ue) => ge.value.hidden = Ue.target.checked ? ge.value.hidden.filter((Ke) => Ke !== O) : [...ge.value.hidden, O]
                }, null, 40, cc)) : M("", !0),
                _(m((He = Oe.value.get(O)) == null ? void 0 : He.label), 1)
              ]),
              i.value.pin ? (d(), v("button", {
                key: 0,
                type: "button",
                "aria-pressed": ge.value.pin === O,
                "aria-label": "ثابت کردن " + ((It = Oe.value.get(O)) == null ? void 0 : It.label),
                onClick: (Ue) => ge.value.pin = ge.value.pin === O ? null : O
              }, m(ge.value.pin === O ? "آزاد" : "ثابت"), 9, fc)) : M("", !0),
              i.value.reorder ? (d(), v(z, { key: 1 }, [
                f("button", {
                  type: "button",
                  disabled: he === 0,
                  "aria-label": "بالا " + O,
                  onClick: (Ue) => w(he, -1)
                }, " ↑", 8, vc),
                f("button", {
                  type: "button",
                  disabled: he === ge.value.order.length - 1,
                  "aria-label": "پایین " + O,
                  onClick: (Ue) => w(he, 1)
                }, " ↓ ", 8, mc)
              ], 64)) : M("", !0)
            ]);
          }), 128)),
          we.value ? M("", !0) : (d(), v("p", hc, "ذخیرهٔ محلی در دسترس نیست.")),
          F(qe, {
            variant: "outline",
            onClick: K[8] || (K[8] = (O) => {
              ge.value = te(an)(l.columns), r.value = e.sizes[0];
            })
          }, {
            default: ae(() => [...K[24] || (K[24] = [
              _("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          F(qe, {
            onClick: K[9] || (K[9] = (O) => g.value = !1)
          }, {
            default: ae(() => [...K[25] || (K[25] = [
              _("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : M("", !0),
      Object.keys(pe.value.filters).length ? (d(), v("div", pc, [
        (d(!0), v(z, null, se(Object.keys(pe.value.filters), (O) => {
          var he;
          return d(), v("button", {
            type: "button",
            class: "pill",
            key: O,
            onClick: (He) => delete p.value[O]
          }, m((he = Oe.value.get(O)) == null ? void 0 : he.label) + " × ", 9, gc);
        }), 128))
      ])) : M("", !0),
      a.value.length && i.value.selection ? (d(), v("div", yc, [
        f("strong", null, m(X(a.value.length)) + " انتخاب", 1),
        i.value.bulk && !x.value && !B.value ? it(Q.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : M("", !0),
        f("button", {
          type: "button",
          onClick: K[10] || (K[10] = (O) => a.value = [])
        }, "لغو انتخاب")
      ])) : M("", !0),
      be.value !== "table" ? (d(), v("div", bc, [
        i.value.selection === "multiple" ? (d(), v("label", kc, [
          f("input", {
            type: "checkbox",
            disabled: x.value || !!B.value || !N.value.length,
            checked: !!N.value.length && de.value === N.value.length,
            indeterminate: de.value > 0 && de.value < N.value.length,
            onChange: K[11] || (K[11] = (O) => k(O.target.checked))
          }, null, 40, wc),
          K[26] || (K[26] = _(" انتخاب صفحه", -1))
        ])) : M("", !0),
        i.value.sort ? (d(), fe(Be, { key: 1 }, {
          default: ae(() => [
            me(f("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": K[12] || (K[12] = (O) => xe.value = O),
              onChange: K[13] || (K[13] = (O) => {
                xe.value ? W(Oe.value.get(xe.value), O) : h.value = [], xe.value = "";
              })
            }, [
              K[27] || (K[27] = f("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (d(!0), v(z, null, se(Le.value.filter((O) => O.sortable !== !1), (O) => (d(), v("option", {
                key: O.key,
                value: O.key
              }, m(O.label) + " " + m(U(O) ? U(O).desc ? "↓" : "↑" : ""), 9, Cc))), 128))
            ], 544), [
              [Je, xe.value]
            ])
          ]),
          _: 1
        })) : M("", !0),
        (d(!0), v(z, null, se(pe.value.sort, (O) => (d(), v("button", {
          key: O.key,
          type: "button",
          class: "pill",
          onClick: (he) => W(Oe.value.get(O.key), he)
        }, m(Oe.value.get(O.key).label) + " " + m(O.desc ? "↓" : "↑"), 9, $c))), 128)),
        pe.value.sort.length ? (d(), v("button", {
          key: 2,
          type: "button",
          onClick: K[14] || (K[14] = (O) => h.value = [])
        }, " پاک کردن ترتیب ")) : M("", !0)
      ])) : M("", !0),
      be.value !== "table" && !x.value && !B.value && N.value.length ? (d(), v("div", Sc, [
        (d(!0), v(z, null, se(N.value, (O) => (d(), v("article", {
          key: Y(O),
          class: Fe({ "dt-chosen": J.value.has(Y(O)) })
        }, [
          f("div", xc, [
            i.value.selection ? (d(), v("input", {
              key: 0,
              type: i.value.selection === "single" ? "radio" : "checkbox",
              name: te(o),
              "aria-label": "انتخاب " + Y(O),
              checked: J.value.has(Y(O)),
              onChange: (he) => V(O, he.target.checked)
            }, null, 40, Vc)) : M("", !0),
            Ee.value ? (d(), fe(Ai, {
              key: 1,
              src: O[e.imageKey],
              alt: O[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : M("", !0),
            f("div", Tc, [
              it(Q.$slots, "heading", { row: O }, () => [
                f("bdi", null, m(O[Le.value[0].key]), 1)
              ])
            ]),
            i.value.actions ? it(Q.$slots, "actions", {
              key: 2,
              row: O
            }) : M("", !0)
          ]),
          f("dl", null, [
            (d(!0), v(z, null, se(Le.value.slice(1), (he) => (d(), v("div", {
              key: he.key
            }, [
              f("dt", null, m(he.label), 1),
              f("dd", null, [
                it(Q.$slots, "cell-" + he.key, {
                  row: O,
                  value: O[he.key]
                }, () => [
                  f("bdi", null, m(he.format ? he.format(O[he.key]) : O[he.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          i.value.details ? (d(), v("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(Y(O)),
            onClick: (he) => $(Y(O))
          }, [
            _(m(y.value.has(Y(O)) ? "بستن جزئیات" : "جزئیات"), 1),
            F(et, {
              name: "chevron-down",
              size: 15
            })
          ], 8, Pc)) : M("", !0),
          i.value.details && y.value.has(Y(O)) ? (d(), v("div", Ic, [
            it(Q.$slots, "details", { row: O })
          ])) : M("", !0)
        ], 2))), 128))
      ])) : M("", !0),
      be.value === "table" ? (d(), v("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": x.value
      }, [
        f("table", {
          "aria-label": e.title,
          class: Fe({ "dt-sticky": i.value.sticky }),
          style: Wt({
            width: Le.value.reduce((O, he) => O + P(he), kt.value * 48 + (i.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          f("colgroup", null, [
            i.value.selection ? (d(), v("col", Ac)) : M("", !0),
            i.value.details ? (d(), v("col", Uc)) : M("", !0),
            (d(!0), v(z, null, se(Le.value, (O) => (d(), v("col", {
              key: O.key,
              style: Wt({ width: P(O) + "px" })
            }, null, 4))), 128)),
            i.value.actions ? (d(), v("col", {
              key: 2,
              style: Wt({ width: e.actionWidth + "px" })
            }, null, 4)) : M("", !0)
          ]),
          f("thead", null, [
            f("tr", null, [
              i.value.selection ? (d(), v("th", Mc, [
                i.value.selection === "multiple" ? (d(), v("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: x.value || !!B.value || !N.value.length,
                  checked: !!N.value.length && de.value === N.value.length,
                  indeterminate: de.value > 0 && de.value < N.value.length,
                  onChange: K[15] || (K[15] = (O) => k(O.target.checked))
                }, null, 40, Rc)) : (d(), v("span", jc, "انتخاب"))
              ])) : M("", !0),
              i.value.details ? (d(), v("th", Nc, [...K[28] || (K[28] = [
                f("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : M("", !0),
              (d(!0), v(z, null, se(Le.value, (O) => {
                var he;
                return d(), v("th", {
                  key: O.key,
                  scope: "col",
                  class: Fe({ "dt-pin": gt.value === O.key }),
                  "aria-sort": U(O) && ((he = pe.value.sort[0]) == null ? void 0 : he.key) === O.key ? U(O).desc ? "descending" : "ascending" : void 0
                }, [
                  i.value.sort && O.sortable !== !1 ? (d(), v("button", {
                    key: 0,
                    type: "button",
                    onClick: (He) => W(O, He),
                    title: i.value.multiSort ? "با Shift چند ستون را مرتب کنید" : O.label
                  }, [
                    _(m(O.label) + " ", 1),
                    f("span", null, m(U(O) ? U(O).desc ? "↓" : "↑" : "") + m(U(O) && h.value.length > 1 ? X(h.value.indexOf(U(O)) + 1) : ""), 1)
                  ], 8, qc)) : (d(), v(z, { key: 1 }, [
                    _(m(O.label), 1)
                  ], 64)),
                  i.value.resize && O.resizable !== !1 ? (d(), v("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + O.label,
                    "aria-valuenow": P(O),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Se((He) => I(He, O), ["prevent"]),
                    onKeydown: [
                      Qt(Se((He) => D(O, P(O) + (C(He.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Qt(Se((He) => D(O, P(O) + (C(He.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, Lc)) : M("", !0)
                ], 10, Dc);
              }), 128)),
              i.value.actions ? (d(), v("th", Fc, [...K[29] || (K[29] = [
                f("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : M("", !0)
            ])
          ]),
          !x.value && !B.value ? (d(), v("tbody", Bc, [
            (d(!0), v(z, null, se(N.value, (O) => (d(), v(z, {
              key: Y(O)
            }, [
              f("tr", {
                class: Fe({ "dt-chosen": J.value.has(Y(O)) })
              }, [
                i.value.selection ? (d(), v("td", zc, [
                  f("input", {
                    type: i.value.selection === "single" ? "radio" : "checkbox",
                    name: te(o),
                    "aria-label": "انتخاب " + Y(O),
                    checked: J.value.has(Y(O)),
                    onChange: (he) => V(O, he.target.checked)
                  }, null, 40, Hc)
                ])) : M("", !0),
                i.value.details ? (d(), v("td", Kc, [
                  f("button", {
                    type: "button",
                    "aria-label": "جزئیات " + Y(O),
                    "aria-expanded": y.value.has(Y(O)),
                    onClick: (he) => $(Y(O))
                  }, [
                    F(et, {
                      name: y.value.has(Y(O)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Wc)
                ])) : M("", !0),
                (d(!0), v(z, null, se(Le.value, (he) => (d(), v("td", {
                  key: he.key,
                  class: Fe({ "dt-pin": gt.value === he.key })
                }, [
                  Ee.value && he.key === Le.value[0].key ? (d(), fe(Ai, {
                    key: 0,
                    src: O[e.imageKey],
                    alt: O[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : M("", !0),
                  it(Q.$slots, "cell-" + he.key, {
                    row: O,
                    value: O[he.key]
                  }, () => [
                    f("bdi", null, m(he.format ? he.format(O[he.key]) : O[he.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                i.value.actions ? (d(), v("td", Jc, [
                  it(Q.$slots, "actions", { row: O })
                ])) : M("", !0)
              ], 2),
              i.value.details && y.value.has(Y(O)) ? (d(), v("tr", Gc, [
                f("td", {
                  colspan: Le.value.length + kt.value
                }, [
                  it(Q.$slots, "details", { row: O })
                ], 8, Xc)
              ])) : M("", !0)
            ], 64))), 128))
          ])) : M("", !0)
        ], 14, Oc)
      ], 8, Ec)) : M("", !0),
      x.value ? (d(), v("div", Yc, [
        F(te(ya), { skeleton: "" }),
        F(te(ya))
      ])) : B.value ? (d(), v("div", Zc, [
        F(te(dl), { tone: "danger" }, {
          default: ae(() => [
            _(m(B.value), 1)
          ]),
          _: 1
        }),
        F(qe, {
          size: "sm",
          onClick: G
        }, {
          default: ae(() => [...K[30] || (K[30] = [
            _("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : N.value.length ? M("", !0) : (d(), v("div", Qc, [
        F(te(Ka), { title: "نتیجه‌ای پیدا نشد" }, {
          default: ae(() => [
            c.value || Object.keys(pe.value.filters).length ? (d(), fe(qe, {
              key: 0,
              variant: "soft",
              onClick: K[16] || (K[16] = (O) => {
                p.value = {}, c.value = "";
              })
            }, {
              default: ae(() => [...K[31] || (K[31] = [
                _("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : M("", !0)
          ]),
          _: 1
        })
      ])),
      i.value.pagination ? (d(), v("div", _c, [
        i.value.size ? (d(), v("label", ef, [
          K[32] || (K[32] = _("ردیف ", -1)),
          F(Be, null, {
            default: ae(() => [
              me(f("select", {
                "onUpdate:modelValue": K[17] || (K[17] = (O) => r.value = O),
                "aria-label": "تعداد ردیف"
              }, [
                (d(!0), v(z, null, se(e.sizes, (O) => (d(), v("option", {
                  key: O,
                  value: O
                }, m(X(O)), 9, tf))), 128))
              ], 512), [
                [Je, r.value]
              ])
            ]),
            _: 1
          })
        ])) : M("", !0),
        f("span", lf, m(X(R.value ? (u.value - 1) * r.value + 1 : 0)) + " تا " + m(X(Math.min(u.value * r.value, R.value))) + " از " + m(X(R.value)), 1),
        A.value > 1 ? (d(), fe(te(Bn), {
          key: 1,
          total: A.value,
          modelValue: u.value,
          "onUpdate:modelValue": K[18] || (K[18] = (O) => u.value = O),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : M("", !0)
      ])) : M("", !0)
    ], 10, ec));
  }
}, nf = ["id", "data-module-id"], af = ["data-module-id", "id"], sf = ["href"], of = { key: 2 }, uf = ["href"], rf = {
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
    return (a, i) => (d(), fe(Ql, {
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
      heading: ae(({ row: s }) => [
        f("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, m(s.name), 9, nf)
      ]),
      "cell-name": ae(({ row: s }) => [
        f("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, m(s.name), 9, af)
      ]),
      "cell-pages": ae(({ row: s }) => [
        s.controls.length > 1 ? (d(), fe(Gt, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (d(!0), v(z, { key: 1 }, se(s.controls, (o) => (d(), v("a", {
          key: o.href,
          href: o.href
        }, m(o.text), 9, sf))), 128)),
        s.controls.length ? M("", !0) : (d(), v("span", of, "—"))
      ]),
      "cell-docs": ae(({ row: s }) => [
        (d(!0), v(z, null, se(s.references, (o) => (d(), v("a", {
          key: o.href,
          href: o.href
        }, m(o.text), 9, uf))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
}, df = { key: 0 }, cf = { key: 1 }, ff = {
  key: 0,
  class: "record-group"
}, vf = { key: 2 }, mf = { key: 3 }, ka = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = Ps("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (d(), v("span", df, m("—"))) : Array.isArray(e.value) ? (d(), v("ol", cf, [
        (d(!0), v(z, null, se(e.value, (a, i) => (d(), v("li", { key: i }, [
          a && typeof a == "object" ? (d(), v("details", ff, [
            f("summary", null, m(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            F(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (d(), fe(n, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (d(), v("dl", vf, [
        (d(!0), v(z, null, se(e.value, (a, i) => (d(), v(z, { key: i }, [
          f("dt", null, m(te(il)(i, e.t)), 1),
          f("dd", null, [
            F(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (d(), v("bdi", mf, m(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, hf = { class: "record-details" }, pf = ["open"], gf = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, l = ue(() => {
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
    return (n, a) => (d(), v("div", hf, [
      (d(!0), v(z, null, se(l.value, (i) => (d(), v("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        f("summary", null, m(i.name), 1),
        F(ka, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, pf))), 128))
    ]));
  }
};
function Lt(e, t = !0) {
  const l = document.documentElement.lang === "fa", n = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let s = !1;
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", u), r.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(c));
    }
    const u = () => o(!1), r = Wl({ render: () => ie(rl, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": u,
      class: "confirm-action"
    }, () => [ie("p", { dir: "auto" }, e), ie("div", { class: "confirm-buttons" }, [
      ie(qe, { variant: "outline", onClick: u }, () => l ? "انصراف" : "Cancel"),
      ie(qe, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", u), r.mount(a);
  });
}
const yf = ["accept", "disabled"], bf = ["disabled"], kf = ["aria-label", "disabled"], wf = {
  key: 1,
  role: "alert"
}, Kn = {
  __name: "DropFile",
  props: /* @__PURE__ */ ct({ label: String, accept: String, disabled: Boolean, limit: Number }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = $t(e, "modelValue"), n = E(), a = E(!1), i = E(""), s = document.documentElement.lang === "fa";
    function o(u) {
      if (i.value = "", l.value = null, !(u != null && u.length)) return;
      const r = u[0];
      u.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((c) => c.startsWith(".") ? r.name.toLowerCase().endsWith(c) : c === r.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : r.size > (t.limit || (r.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = r, n.value.value = "";
    }
    return (u, r) => (d(), v("div", {
      class: Fe(["drop-file", { over: a.value }]),
      onDragover: r[3] || (r[3] = Se((c) => a.value = !e.disabled, ["prevent"])),
      onDragleave: r[4] || (r[4] = (c) => a.value = !1),
      onDrop: r[5] || (r[5] = Se((c) => {
        a.value = !1, e.disabled || o(c.dataTransfer.files);
      }, ["prevent"]))
    }, [
      f("input", {
        hidden: "",
        ref_key: "input",
        ref: n,
        type: "file",
        accept: e.accept,
        disabled: e.disabled,
        onChange: r[0] || (r[0] = (c) => o(c.target.files))
      }, null, 40, yf),
      f("button", {
        type: "button",
        class: "drop-target",
        disabled: e.disabled,
        onClick: r[1] || (r[1] = (c) => n.value.click())
      }, [
        r[6] || (r[6] = Gu('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
        f("span", null, [
          f("strong", null, m(l.value ? l.value.name : e.label), 1),
          f("small", null, m(l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
        ])
      ], 8, bf),
      l.value ? (d(), v("button", {
        key: 0,
        type: "button",
        class: "row-action danger",
        "aria-label": s ? "برداشتن فایل" : "Remove file",
        disabled: e.disabled,
        onClick: r[2] || (r[2] = (c) => l.value = null)
      }, [
        F(et, { name: "trash" })
      ], 8, kf)) : M("", !0),
      i.value ? (d(), v("small", wf, m(i.value), 1)) : M("", !0)
    ], 34));
  }
}, Cf = { class: "ck-choice" }, $f = ["value"], Sf = ["aria-checked", "indeterminate", "role"], jt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ ct({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = $t(e, "modelValue");
    return (l, n) => (d(), v("label", Cf, [
      e.kind === "radio" ? me((d(), v("input", Jt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, $f)), [
        [to, t.value]
      ]) : me((d(), v("input", Jt({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Sf)), [
        [Sn, t.value]
      ]),
      it(l.$slots, "default")
    ]));
  }
}), xf = {
  key: 0,
  role: "alert"
}, Vf = ["disabled", "onClick", "aria-pressed"], Tf = { class: "avatar" }, Pf = ["title"], If = ["disabled"], Ef = { key: 0 }, Of = { key: 0 }, Af = { class: "chat-head" }, Uf = ["disabled"], Mf = ["disabled"], Rf = { dir: "auto" }, jf = ["href"], Nf = ["datetime"], Df = ["disabled", "placeholder", "aria-label"], qf = ["disabled"], Lf = { key: 1 }, Ff = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = E([]), n = E(), a = E(""), i = E(), s = E(!1), o = E(""), u = E(!1), r = E(!1), c = E(!1), p = E(), h = E(), y = E({}), g = document.documentElement.lang === "fa", b = (ne) => g && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[ne] || ne, T = (ne) => new Date(ne).toLocaleString(g ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), S = (ne, ve) => t.base + "/tickets/" + ne + (ve ? "?id=" + encodeURIComponent(ve) : ""), j = (ne) => o.value = ne.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let q = 1, x, B = 0, X;
    Re(() => t.initial, (ne) => {
      l.value = [...(ne == null ? void 0 : ne.items) || []], q = 1, c.value = l.value.length < ((ne == null ? void 0 : ne.totalCount) || 0);
    }, { immediate: !0 });
    async function Y() {
      if (!(!c.value || r.value)) {
        r.value = !0;
        try {
          const ne = await Xe(S("search") + "?preview=1&pageNumber=" + (q + 1) + "&pageSize=20"), ve = new Set(l.value.map((R) => R.id));
          l.value.push(...ne.items.filter((R) => !ve.has(R.id))), c.value = ++q * 20 < ne.totalCount;
        } catch (ne) {
          j(ne);
        } finally {
          r.value = !1;
        }
      }
    }
    async function ce(ne, ve = !1) {
      var A, N, G, J, de, k;
      if (!ve && ((A = n.value) == null ? void 0 : A.ticket.id) === ne.id || !ve && (a.value || i.value) && !await Lt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const R = ++B;
      try {
        const V = await Xe(S("find", ne.id));
        if (R !== B) return;
        const $ = !ve || ((G = (N = n.value) == null ? void 0 : N.messages) == null ? void 0 : G.length) !== ((J = V.messages) == null ? void 0 : J.length);
        n.value = V, Object.assign(ne, V.ticket, { lastText: (k = (de = V.messages) == null ? void 0 : de.at(-1)) == null ? void 0 : k.text }), y.value[ne.id] = V.ticket.lastMessageAtUtc, ve || (a.value = "", i.value = null, s.value = !1, o.value = ""), await Tl(), $ && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (V) {
        R === B && j(V);
      }
    }
    async function pe(ne) {
      if (u.value) return;
      const ve = n.value.ticket.id;
      if (!(ne !== "reply" && !await Lt(ne === "close" ? t.t("تیکت بسته شود؟", "Close ticket?") : t.t("تیکت باز شود؟", "Reopen ticket?")))) {
        u.value = !0, o.value = "";
        try {
          const R = { id: ve };
          if (ne === "reply" && (R.text = a.value.trim(), R.isInternal = s.value, i.value)) {
            const A = await Xe(S("upload") + "?" + new URLSearchParams({ id: ve, name: i.value.name }), "post", i.value);
            R.attachment = "media:" + A.id;
          }
          await Xe(S(ne), "post", R), ne === "reply" && (a.value = "", i.value = null, s.value = !1), await ce(l.value.find((A) => A.id === ve), !0);
        } catch (R) {
          j(R);
        } finally {
          u.value = !1;
        }
      }
    }
    return ft(() => {
      x = new IntersectionObserver((ne) => {
        ne[0].isIntersecting && Y();
      }), x.observe(p.value), X = setInterval(() => {
        const ne = l.value.find((ve) => {
          var R;
          return ve.id === ((R = n.value) == null ? void 0 : R.ticket.id);
        });
        ne && !u.value && !document.hidden && ce(ne, !0);
      }, 3e4);
    }), zt(() => {
      B++, x.disconnect(), clearInterval(X);
    }), (ne, ve) => (d(), v(z, null, [
      o.value ? (d(), v("p", xf, m(o.value), 1)) : M("", !0),
      f("div", {
        class: Fe(["inbox", { reading: n.value }])
      }, [
        f("aside", null, [
          (d(!0), v(z, null, se(l.value, (R) => {
            var A;
            return d(), v("button", {
              type: "button",
              key: R.id,
              disabled: u.value,
              onClick: (N) => ce(R),
              "aria-pressed": ((A = n.value) == null ? void 0 : A.ticket.id) === R.id
            }, [
              f("span", Tf, m((R.ownerName || "؟").slice(0, 1)), 1),
              f("span", null, [
                f("b", null, m(R.ownerName || R.subject), 1),
                f("small", null, m(R.lastText || R.subject), 1)
              ]),
              f("span", {
                class: Fe(["priority", R.priority])
              }, [
                _(m(b(R.priority)), 1),
                y.value[R.id] !== R.lastMessageAtUtc ? (d(), v("i", {
                  key: 0,
                  title: e.t("در این نشست باز نشده", "Not opened this session")
                }, " •", 8, Pf)) : M("", !0)
              ], 2)
            ], 8, Vf);
          }), 128)),
          f("div", {
            ref_key: "sentinel",
            ref: p
          }, [
            c.value ? (d(), v("button", {
              key: 0,
              disabled: r.value,
              onClick: Y
            }, m(e.t("بیشتر", "More")), 9, If)) : M("", !0)
          ], 512),
          l.value.length ? M("", !0) : (d(), v("p", Ef, m(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        n.value ? (d(), v("section", Of, [
          f("div", Af, [
            f("button", {
              disabled: u.value,
              onClick: ve[0] || (ve[0] = (R) => {
                n.value = null, Qe(B) ? B.value++ : B++;
              })
            }, m(e.t("فهرست", "List")), 9, Uf),
            f("strong", null, m(n.value.ticket.ownerName) + " · " + m(n.value.ticket.subject), 1),
            f("span", {
              class: Fe(["priority", n.value.ticket.priority])
            }, m(b(n.value.ticket.priority)), 3),
            e.write ? (d(), v("button", {
              key: 0,
              disabled: u.value,
              onClick: ve[1] || (ve[1] = (R) => pe(n.value.ticket.status === "Closed" ? "reopen" : "close"))
            }, m(n.value.ticket.status === "Closed" ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, Mf)) : M("", !0)
          ]),
          f("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (d(!0), v(z, null, se(n.value.messages, (R) => {
              var A;
              return d(), v("article", {
                key: R.id,
                class: Fe({ out: R.author === "Support", note: R.isInternal })
              }, [
                f("b", null, m(R.authorName) + " " + m(R.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
                f("p", Rf, m(R.text), 1),
                (A = R.attachment) != null && A.startsWith("media:") ? (d(), v("a", {
                  key: 0,
                  href: S("download", n.value.ticket.id) + "&file=" + encodeURIComponent(R.attachment.slice(6)),
                  download: ""
                }, m(e.t("دریافت پیوست", "Download")), 9, jf)) : M("", !0),
                f("time", {
                  datetime: R.postedAtUtc
                }, m(T(R.postedAtUtc)), 9, Nf)
              ], 2);
            }), 128))
          ], 512),
          e.write && n.value.ticket.status !== "Closed" ? (d(), v("form", {
            key: 0,
            onSubmit: ve[5] || (ve[5] = Se((R) => pe("reply"), ["prevent"]))
          }, [
            me(f("textarea", {
              required: "",
              maxlength: "2000",
              "onUpdate:modelValue": ve[2] || (ve[2] = (R) => a.value = R),
              disabled: u.value,
              placeholder: e.t("متن پیام", "Message"),
              "aria-label": e.t("متن پیام", "Message")
            }, null, 8, Df), [
              [Ie, a.value]
            ]),
            F(Kn, {
              modelValue: i.value,
              "onUpdate:modelValue": ve[3] || (ve[3] = (R) => i.value = R),
              disabled: u.value,
              label: e.t("پیوست", "Attachment")
            }, null, 8, ["modelValue", "disabled", "label"]),
            F(jt, {
              modelValue: s.value,
              "onUpdate:modelValue": ve[4] || (ve[4] = (R) => s.value = R),
              disabled: u.value
            }, {
              default: ae(() => [
                _(m(e.t("یادداشت داخلی", "Internal note")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            f("button", {
              disabled: u.value || !a.value.trim()
            }, m(s.value ? e.t("ثبت یادداشت", "Save note") : e.t("ارسال", "Send")), 9, qf)
          ], 32)) : M("", !0)
        ])) : (d(), v("p", Lf, m(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, Bf = ["title", "aria-label"], ht = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (d(), v("button", {
      type: "button",
      class: Fe(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      F(et, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, Bf));
  }
}, xl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = E(!1), i = E(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return Re(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), Da(() => clearTimeout(s)), (u, r) => e.message ? (d(), fe(te(dl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: r[0] || (r[0] = (c) => a.value = !0),
      onMouseleave: r[1] || (r[1] = (c) => a.value = !1),
      onFocusin: r[2] || (r[2] = (c) => i.value = !0),
      onFocusout: r[3] || (r[3] = (c) => i.value = !1),
      onKeydown: Qt(o, ["esc"])
    }, {
      default: ae(() => [
        _(m(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : M("", !0);
  }
};
async function wa(e, t) {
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
const zf = { class: "contacts" }, Hf = { class: "op-actions" }, Kf = { class: "place-actions" }, Wf = { class: "op-fields" }, Jf = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = E(""), a = E(null), i = E([]), s = E(!1), o = E(""), u = E(""), r = ue(() => n.value === "Phone"), c = ue(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), p = ue(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), h = ue(() => p.value.map((T) => ({ key: T, label: il(T, e.t), width: T === "address" ? 280 : 155, format: (S) => typeof S == "boolean" ? S ? e.t("بله", "Yes") : e.t("خیر", "No") : S })));
    function y(T) {
      n.value = T, a.value = null, o.value = u.value = "";
    }
    async function g(T = {}) {
      var S, j;
      if (o.value = u.value = "", a.value = { ...T, cityId: (S = T.city) == null ? void 0 : S.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await wa("City")).map((q) => {
            var x, B, X;
            return { value: q.id, label: [q.name, (x = q.province) == null ? void 0 : x.name, (X = (B = q.province) == null ? void 0 : B.country) == null ? void 0 : X.name].filter(Boolean).join(" · ") };
          }), (j = T.city) != null && j.id && !i.value.some((q) => q.value === T.city.id) && i.value.push({ value: T.city.id, label: T.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function b(T, S = !1) {
      if (!e.write || s.value || !T || S && !await Lt(e.t("حذف شود؟ ", "Delete? ") + (T.number || T.title || T.address))) return;
      const j = { customerId: e.customer.id };
      for (const q of p.value) j[q] = T[q];
      r.value || (j.cityId = T.cityId), s.value = !0;
      try {
        await Xe("/v1/api/" + n.value + (T.id ? "/" + T.id : ""), S ? "delete" : T.id ? "put" : "post", S ? void 0 : xn(j)), a.value = null, o.value = "", u.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (q) {
        o.value = q.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (T, S) => (d(), v("div", zf, [
      f("div", Hf, [
        F(qe, {
          disabled: s.value,
          variant: "outline",
          onClick: S[0] || (S[0] = (j) => y("Phone"))
        }, {
          default: ae(() => {
            var j;
            return [
              _(m(e.t("تلفن‌ها", "Phones")) + " (" + m(((j = e.customer.phones) == null ? void 0 : j.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        F(qe, {
          disabled: s.value,
          variant: "outline",
          onClick: S[1] || (S[1] = (j) => y("Address"))
        }, {
          default: ae(() => {
            var j;
            return [
              _(m(e.t("نشانی‌ها", "Addresses")) + " (" + m(((j = e.customer.addresses) == null ? void 0 : j.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? M("", !0) : (d(), fe(xl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: S[2] || (S[2] = (j) => o.value = "")
      }, null, 8, ["message"])),
      F(xl, {
        message: u.value,
        tone: "success",
        duration: 5e3,
        onDismiss: S[3] || (S[3] = (j) => u.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || r.value) ? (d(), fe(Ql, {
        key: n.value,
        title: c.value,
        columns: h.value,
        rows: (r.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards", "list"],
        locale: e.t("fa", "en")
      }, {
        toolbar: ae(() => [
          e.write ? (d(), fe(qe, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: S[4] || (S[4] = (j) => g())
          }, {
            default: ae(() => [
              _(m(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : M("", !0)
        ]),
        actions: ae(({ row: j }) => [
          f("div", Kf, [
            F(ht, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (q) => g(j)
            }, null, 8, ["label", "disabled", "onClick"]),
            F(ht, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (q) => b(j, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : M("", !0),
      a.value ? (d(), fe(Es(r.value ? rl : "div"), Jt({ key: 2 }, r.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": S[18] || (S[18] = (j) => {
          a.value = null, o.value = "";
        })
      }), {
        default: ae(() => [
          f("form", {
            onSubmit: S[17] || (S[17] = Se((j) => b(a.value), ["prevent"]))
          }, [
            o.value ? (d(), fe(te(dl), {
              key: 0,
              tone: "danger"
            }, {
              default: ae(() => [
                _(m(o.value), 1)
              ]),
              _: 1
            })) : M("", !0),
            f("div", Wf, [
              r.value ? (d(), v(z, { key: 0 }, [
                F(Ne, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": S[5] || (S[5] = (j) => a.value.number = j),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                F(Ne, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": S[6] || (S[6] = (j) => a.value.type = j),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                F(jt, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": S[7] || (S[7] = (j) => a.value.isPrimary = j)
                }, {
                  default: ae(() => [
                    _(m(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (d(), v(z, { key: 1 }, [
                F(Ne, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": S[8] || (S[8] = (j) => a.value.title = j),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                F(Gt, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": S[9] || (S[9] = (j) => a.value.cityId = j),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                F(Ne, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": S[10] || (S[10] = (j) => a.value.address = j),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                F(Ne, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": S[11] || (S[11] = (j) => a.value.postalCode = j),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                F(Ne, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": S[12] || (S[12] = (j) => a.value.latitude = j),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                F(Ne, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": S[13] || (S[13] = (j) => a.value.longitude = j),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                F(jt, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": S[14] || (S[14] = (j) => a.value.isMain = j)
                }, {
                  default: ae(() => [
                    _(m(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              F(Ne, {
                modelValue: a.value.description,
                "onUpdate:modelValue": S[15] || (S[15] = (j) => a.value.description = j),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            F(qe, {
              type: "submit",
              busy: s.value
            }, {
              default: ae(() => [
                _(m(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            F(qe, {
              variant: "outline",
              disabled: s.value,
              onClick: S[16] || (S[16] = (j) => {
                a.value = null, o.value = "";
              })
            }, {
              default: ae(() => [
                _(m(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : M("", !0)
    ]));
  }
}, Gf = { class: "operation-date" }, Xf = ["aria-label", "value", "disabled", "required"], Yf = ["name", "value"], Zf = {
  __name: "OperationDate",
  props: /* @__PURE__ */ ct([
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
    const t = e, l = $t(e, "modelValue"), n = E(""), a = E("");
    Re(
      l,
      (s) => {
        if (!s || !t.withTime) {
          n.value = s || "", a.value = "";
          return;
        }
        const o = new Date(s);
        if (!Number.isFinite(o.getTime())) return;
        const u = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        n.value = u.slice(0, 10), a.value = u.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(s, o) {
      n.value = s, a.value = s ? o : "", l.value = t.withTime && s ? (/* @__PURE__ */ new Date(s + "T" + (o || "00:00"))).toISOString() : s;
    }
    return (s, o) => (d(), v("div", Gf, [
      F(Vn, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": n.value,
        "onUpdate:modelValue": o[0] || (o[0] = (u) => i(u, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (d(), v("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (u) => i(n.value, u.target.value))
      }, null, 40, Xf)) : M("", !0),
      f("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, Yf)
    ]));
  }
}, Qf = {
  key: 0,
  class: "wide"
}, _f = ["checked", "onChange"], ev = ["disabled", "onClick"], tv = ["disabled"], lv = {
  key: 1,
  class: "wide"
}, nv = {
  key: 1,
  class: "op-fields"
}, av = { key: 3 }, iv = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, sv = ["name", "required"], ov = ["value"], uv = ["name", "required"], rv = { value: !0 }, dv = { value: !1 }, cv = ["name", "minlength", "maxlength", "required"], fv = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], na = {
  __name: "OpField",
  props: /* @__PURE__ */ ct(["doc", "schema", "field", "t", "required", "path"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = $t(e, "modelValue"), n = ue(() => ga(t.doc, t.schema) || {}), a = ue(
      () => n.value.enum || {
        kind: ["percent", "fixed"],
        priority: ["Low", "Normal", "High", "Urgent"],
        category: t.path.startsWith("/tickets/") ? ["Technical", "Billing", "Training", "Feature", "Other"] : null,
        status: t.path.startsWith("/tickets/") ? ["Open", "AwaitingSupport", "AwaitingCustomer", "Resolved", "Closed"] : t.path.startsWith("/v1/api/Order/") ? [1, 2, 3, 4, 5] : null
      }[t.field]
    ), i = {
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
    function s() {
      var o;
      l.value = [
        ...l.value || [],
        ((o = ga(t.doc, n.value.items)) == null ? void 0 : o.type) === "object" ? {} : ""
      ];
    }
    return (o, u) => {
      var c, p;
      const r = Ps("OpField", !0);
      return n.value.type === "array" ? (d(), v("fieldset", Qf, [
        f("legend", null, m(te(il)(e.field, e.t)), 1),
        (c = n.value.items) != null && c.enum ? (d(!0), v(z, { key: 0 }, se(n.value.items.enum, (h) => {
          var y;
          return d(), v("label", {
            key: h,
            class: "check"
          }, [
            f("input", {
              type: "checkbox",
              checked: (y = l.value) == null ? void 0 : y.includes(h),
              onChange: (g) => l.value = g.target.checked ? [...l.value || [], h] : l.value.filter((b) => b !== h)
            }, null, 40, _f),
            _(m(h), 1)
          ]);
        }), 128)) : (d(), v(z, { key: 1 }, [
          (d(!0), v(z, null, se(l.value, (h, y) => (d(), v("fieldset", {
            class: "nested-row",
            key: y
          }, [
            f("legend", null, m(e.t("ردیف", "Row")) + " " + m((y + 1).toLocaleString(e.t("fa", "en"))), 1),
            F(r, {
              schema: n.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: l.value[y],
              "onUpdate:modelValue": (g) => l.value[y] = g,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            f("button", {
              type: "button",
              class: "link",
              disabled: l.value.length <= (n.value.minItems || 0),
              onClick: (g) => l.value.splice(y, 1)
            }, m(e.t("حذف ردیف", "Remove row")), 9, ev)
          ]))), 128)),
          f("button", {
            type: "button",
            class: "link",
            disabled: ((p = l.value) == null ? void 0 : p.length) >= n.value.maxItems,
            onClick: s
          }, m(e.t("افزودن ردیف", "Add row")), 9, tv)
        ], 64))
      ])) : n.value.properties ? (d(), v("fieldset", lv, [
        f("legend", null, m(te(il)(e.field, e.t)), 1),
        l.value ? (d(), v("div", nv, [
          (d(!0), v(z, null, se(n.value.properties, (h, y) => {
            var g;
            return d(), fe(r, {
              key: y,
              field: y,
              schema: h,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (g = n.value.required) == null ? void 0 : g.includes(y),
              modelValue: l.value[y],
              "onUpdate:modelValue": (b) => l.value[y] = b
            }, null, 8, ["field", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (d(), v("button", {
          key: 0,
          type: "button",
          onClick: u[0] || (u[0] = (h) => l.value = {})
        }, m(e.t("افزودن", "Add")), 1))
      ])) : ["date", "date-time"].includes(n.value.format) && !a.value ? (d(), fe(Zf, {
        key: 2,
        modelValue: l.value,
        "onUpdate:modelValue": u[1] || (u[1] = (h) => l.value = h),
        field: e.field,
        label: te(il)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": n.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (d(), v("label", av, [
        f("span", null, [
          _(m(te(il)(e.field, e.t)), 1),
          e.required ? (d(), v("b", iv, " *")) : M("", !0)
        ]),
        a.value ? (d(), fe(Be, { key: 0 }, {
          default: ae(() => [
            me(f("select", {
              name: e.field,
              "onUpdate:modelValue": u[2] || (u[2] = (h) => l.value = h),
              required: e.required
            }, [
              u[6] || (u[6] = f("option", { value: "" }, "—", -1)),
              (d(!0), v(z, null, se(a.value, (h) => (d(), v("option", { value: h }, m(e.t(i[h] || h, h)), 9, ov))), 256))
            ], 8, sv), [
              [Je, l.value]
            ])
          ]),
          _: 1
        })) : n.value.type === "boolean" ? (d(), fe(Be, { key: 1 }, {
          default: ae(() => [
            me(f("select", {
              name: e.field,
              "onUpdate:modelValue": u[3] || (u[3] = (h) => l.value = h),
              required: e.required
            }, [
              u[7] || (u[7] = f("option", { value: "" }, "—", -1)),
              f("option", rv, m(e.t("بله", "Yes")), 1),
              f("option", dv, m(e.t("خیر", "No")), 1)
            ], 8, uv), [
              [Je, l.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? me((d(), v("textarea", {
          key: 2,
          name: e.field,
          minlength: n.value.minLength,
          maxlength: n.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": u[4] || (u[4] = (h) => l.value = h),
          required: e.required
        }, null, 8, cv)), [
          [Ie, l.value]
        ]) : me((d(), v("input", {
          key: 3,
          name: e.field,
          type: ["integer", "number"].includes(n.value.type) ? "number" : ["date", "email", "password", "url"].includes(n.value.format) ? n.value.format : "text",
          step: n.value.type === "integer" ? 1 : "any",
          min: n.value.minimum,
          max: n.value.maximum,
          required: e.required,
          maxlength: n.value.maxLength,
          minlength: n.value.minLength,
          inputmode: n.value.type === "integer" ? "numeric" : n.value.type === "number" ? "decimal" : void 0,
          autocomplete: n.value.format === "password" ? "new-password" : void 0,
          dir: /(email|phone|mobile|barcode|url|sku|Id$)/i.test(e.field) ? "ltr" : "auto",
          "onUpdate:modelValue": u[5] || (u[5] = (h) => l.value = h)
        }, null, 8, fv)), [
          [no, l.value]
        ])
      ]));
    };
  }
}, vv = {
  key: 0,
  role: "alert"
}, mv = {
  key: 1,
  class: "team"
}, hv = { class: "op-actions" }, pv = ["disabled"], gv = { class: "op-fields" }, yv = ["disabled"], bv = ["required"], kv = ["value"], wv = ["disabled"], Cv = { key: 2 }, $v = ["onClick"], Sv = ["disabled", "onClick"], xv = { key: 3 }, Vv = { class: "op-actions" }, Tv = ["onClick"], Pv = { key: 4 }, Iv = { class: "op-actions" }, ji = "/admin/api/team", Ev = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = E(), l = E(), n = E(), a = E(""), i = E(""), s = E(!1);
    async function o(p) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          p && await Xe(ji, "post", p), l.value = n.value = null, a.value = "", t.value = await Xe(ji);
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
    function u(p) {
      n.value = { ...p }, a.value = "", l.value = null;
    }
    async function r(p) {
      await Lt(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: p, remove: !0 });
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
      return d(), v(z, null, [
        i.value ? (d(), v("p", vv, m(i.value), 1)) : M("", !0),
        t.value ? (d(), v("div", mv, [
          f("p", null, m(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          f("div", hv, [
            f("button", {
              onClick: h[0] || (h[0] = (g) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, m(e.t("نقش جدید", "New role")), 1),
            f("button", {
              disabled: !t.value.roles.length,
              onClick: h[1] || (h[1] = (g) => u({ email: "", roleId: "", active: !0 }))
            }, m(e.t("همکار جدید", "Add staff")), 9, pv)
          ]),
          l.value ? (d(), v("form", {
            key: 0,
            onSubmit: h[5] || (h[5] = Se((g) => o({ role: l.value }), ["prevent"]))
          }, [
            f("label", null, [
              _(m(e.t("نام نقش", "Role name")), 1),
              me(f("input", {
                required: "",
                "onUpdate:modelValue": h[2] || (h[2] = (g) => l.value.name = g),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  Ie,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            f("div", gv, [
              (d(!0), v(z, null, se(t.value.available, (g) => (d(), fe(jt, {
                class: "check",
                key: g,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": h[3] || (h[3] = (b) => l.value.scopes = b),
                value: g
              }, {
                default: ae(() => [
                  _(m(e.t(
                    (g.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[g.split(".")[0]] || g),
                    g
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (d(!0), v(z, null, se(l.value.scopes.filter((g) => !t.value.available.includes(g)), (g) => (d(), v("small", null, m(g) + " · " + m(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            f("button", {
              disabled: s.value || !l.value.scopes.length
            }, m(e.t("ذخیره نقش", "Save role")), 9, yv),
            f("button", {
              type: "button",
              class: "link",
              onClick: h[4] || (h[4] = (g) => l.value = null)
            }, m(e.t("لغو", "Cancel")), 1)
          ], 32)) : M("", !0),
          n.value ? (d(), v("form", {
            key: 1,
            onSubmit: h[11] || (h[11] = Se((g) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            f("label", null, [
              _(m(e.t("ایمیل همکار", "Staff email")), 1),
              me(f("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": h[6] || (h[6] = (g) => n.value.email = g)
              }, null, 512), [
                [
                  Ie,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            f("label", null, [
              _(m(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              me(f("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": h[7] || (h[7] = (g) => a.value = g)
              }, null, 8, bv), [
                [Ie, a.value]
              ])
            ]),
            f("label", null, [
              _(m(e.t("نقش", "Role")), 1),
              F(Be, null, {
                default: ae(() => [
                  me(f("select", {
                    name: "roleId",
                    "onUpdate:modelValue": h[8] || (h[8] = (g) => n.value.roleId = g),
                    required: ""
                  }, [
                    h[12] || (h[12] = f("option", { value: "" }, "—", -1)),
                    (d(!0), v(z, null, se(t.value.roles, (g) => (d(), v("option", {
                      value: g.id
                    }, m(g.name), 9, kv))), 256))
                  ], 512), [
                    [Je, n.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            F(jt, {
              kind: "switch",
              modelValue: n.value.active,
              "onUpdate:modelValue": h[9] || (h[9] = (g) => n.value.active = g)
            }, {
              default: ae(() => [
                _(m(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            f("button", { disabled: s.value }, m(e.t("ذخیره همکار", "Save staff")), 9, wv),
            f("button", {
              type: "button",
              class: "link",
              onClick: h[10] || (h[10] = (g) => {
                n.value = null, a.value = "";
              })
            }, m(e.t("لغو", "Cancel")), 1)
          ], 32)) : M("", !0),
          t.value.roles.length ? (d(), v("h3", Cv, m(e.t("نقش‌ها", "Roles")), 1)) : M("", !0),
          (d(!0), v(z, null, se(t.value.roles, (g) => (d(), v("div", {
            key: g.id,
            class: "op-actions"
          }, [
            f("strong", null, m(g.name), 1),
            f("button", {
              class: "link",
              onClick: (b) => {
                l.value = { ...g, scopes: [...g.scopes] }, n.value = null, a.value = "";
              }
            }, m(e.t("ویرایش نقش", "Edit role")), 9, $v),
            f("button", {
              class: "link",
              disabled: s.value || t.value.members.some((b) => b.roleId === g.id),
              onClick: (b) => r(g)
            }, m(e.t("حذف نقش", "Remove role")), 9, Sv)
          ]))), 128)),
          t.value.members.length ? (d(), v("h3", xv, m(e.t("همکاران", "Staff")), 1)) : M("", !0),
          (d(!0), v(z, null, se(t.value.members, (g) => {
            var b;
            return d(), v("div", Vv, [
              f("bdi", null, m(g.email), 1),
              _(m((b = t.value.roles.find((T) => T.id === g.roleId)) == null ? void 0 : b.name) + " · " + m(g.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              f("button", {
                class: "link",
                onClick: (T) => u(g)
              }, m(e.t("ویرایش همکار", "Edit staff")), 9, Tv)
            ]);
          }), 256)),
          (y = t.value.events) != null && y.length ? (d(), v("details", Pv, [
            f("summary", null, m(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (d(!0), v(z, null, se(t.value.events, (g) => {
              var b;
              return d(), v("div", Iv, [
                f("time", null, m(new Date(g.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                f("bdi", null, m(g.actor === "owner" ? e.t("مالک", "Owner") : ((b = t.value.members.find((T) => T.id === g.actor)) == null ? void 0 : b.email) || g.actor), 1),
                f("bdi", null, m(g.operation), 1),
                f("strong", null, m(g.status), 1)
              ]);
            }), 256))
          ])) : M("", !0)
        ])) : M("", !0)
      ], 64);
    };
  }
}, Ov = ["id"], Av = { key: 0 }, Uv = { class: "op-actions" }, Mv = ["aria-expanded"], Rv = ["data-method"], jv = { class: "action-heading" }, Nv = ["value", "disabled"], Dv = ["value"], qv = ["disabled"], Lv = { key: 0 }, Fv = { key: 0 }, Bv = {
  key: 4,
  class: "dt server-footer"
}, zv = { class: "dt-foot" }, Hv = {
  key: 0,
  class: "page-size"
}, Kv = ["disabled"], Wv = ["value"], Jv = { "aria-live": "polite" }, Gv = {
  key: 2,
  class: "op-actions"
}, Xv = ["onClick"], Yv = {
  key: 3,
  role: "status"
}, Zv = ["href"], Qv = {
  key: 8,
  class: "op-actions"
}, _v = ["disabled", "onClick"], em = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    const t = e, l = t.t, n = ml(), a = ml([]), i = E(""), s = E({}), o = E({}), u = ml(), r = ml(), c = E(!1), p = E(""), h = E(""), y = E(!1), g = E(), b = E(), T = E(), S = document.querySelector("#app").dataset.grants.split(" "), j = S.includes("owner"), q = j || S.includes(t.module + ".write"), x = ue(() => a.value.find((C) => C.key === i.value)), B = E(!1), X = E(!1), Y = ue(() => a.value.find((C) => C.path === t.home && C.method === "get") || a.value.find((C) => C.method === "get")), ce = ue(() => a.value.filter((C) => C.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|Invoice|issue|Send)$/.test(C.path)));
    function pe(C, I) {
      ve();
      const U = Object.values(C.schema.properties || {});
      X.value = C.method !== "get" && !C.binary && C.schema.type !== "array" && U.length + C.params.length <= 5 && !U.some((W) => W.$ref || ["object", "array"].includes(W.type)), Oe(C, I);
    }
    const ne = E();
    function ve() {
      var C;
      V.value && ((C = x.value) == null ? void 0 : C.method) === "get" && (ne.value = { key: i.value, params: { ...s.value } });
    }
    async function R() {
      const C = D.value;
      try {
        const I = await Xe("/v1/api/Customer/" + encodeURIComponent(C.id));
        if (D.value !== C) return;
        r.value ? r.value = I : u.value = I;
      } catch {
        p.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function A() {
      if (c.value) return;
      X.value = B.value = !1;
      const C = ne.value;
      ne.value = void 0, C ? (Oe(a.value.find((I) => I.key === C.key)), s.value = C.params, kt()) : Y.value && (Oe(Y.value), kt());
    }
    const N = ue(() => {
      var H, ee;
      const C = D.value;
      if (!C) return [];
      const I = C.orderId || (t.module === "order" ? C.id : null), U = C.invoiceId || (t.module === "invoice" ? C.id : null), W = C.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          I,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          W,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          U,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          I,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((ee = (H = x.value) == null ? void 0 : H.resource) != null && ee.endsWith("Customer")) ? C.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([Z, , , oe]) => oe && Z !== t.anchor && document.getElementById(Z));
    });
    let G;
    function J([C, I, U, W]) {
      const H = document.getElementById(C);
      H && (location.hash && (location.hash = C), H.dispatchEvent(
        new CustomEvent("record", { detail: { path: I, key: U, value: W } })
      ), H.scrollIntoView({ block: "start" }));
    }
    function de() {
      if (!G || c.value) return;
      const { path: C, key: I, value: U } = G;
      G = null;
      const W = a.value.find((H) => H.method === "get" && H.path === C);
      W && (Oe(W), s.value[I] = U, kt());
    }
    function k(C) {
      c.value || (G = C.detail, T.value.open ? de() : T.value.open = !0);
    }
    ft(() => T.value.addEventListener("record", k)), zt(() => {
      G = null;
    });
    const V = ue(() => {
      const C = u.value;
      return Array.isArray(C) ? C : Array.isArray(C == null ? void 0 : C.items) && !C.id && !C.ticket ? C.items : Array.isArray(C == null ? void 0 : C.keys) ? C.keys : null;
    }), $ = E({}), le = ue(
      () => {
        var C;
        return ((C = V.value) == null ? void 0 : C.map((I, U) => ({ ...I, ...t.module === "referral" && I.typeId ? { referralType: $.value[I.typeId] || "—" } : {}, _idx: U }))) || [];
      }
    ), we = ue(() => {
      const C = Array.from(new Set(le.value.flatMap((U) => Object.keys(U)))).filter(
        (U) => U !== "_idx" && !(["referral", "customer", "discount"].includes(t.module) && (/Id$/.test(U) || U === "id")) && le.value.some((W) => W[U] != null && typeof W[U] != "object")
      ), I = [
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
      return [...new Set(I.concat(C))].filter((U) => C.includes(U)).map((U) => {
        var W;
        return {
          key: U,
          label: il(U, l),
          width: 150,
          type: typeof ((W = le.value.find((H) => H[U] != null)) == null ? void 0 : W[U]) == "number" ? "number" : "text",
          format: (H) => H == null || H === "" ? "—" : U === "customerType" && [1, 2].includes(Number(H)) ? Number(H) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof H == "boolean" ? H ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(U) && typeof H == "string" && Number.isFinite(Date.parse(H)) ? new Date(H).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && U === "status" && [1, 2].includes(H) ? H === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : H
        };
      });
    }), De = ue(() => {
      var C, I, U;
      return ((U = (I = (C = n.value) == null ? void 0 : C.servers) == null ? void 0 : I[0]) == null ? void 0 : U.url) || "";
    }), je = ue(
      () => a.value.filter(
        (C) => {
          var I, U, W;
          return C.resource === ((I = x.value) == null ? void 0 : I.resource) && C !== x.value && (C.path.includes("{") || C.params.some((H) => H.name === "id") || ((U = C.schema.properties) == null ? void 0 : U.id) || ((W = C.schema.properties) == null ? void 0 : W.paymentId)) && !C.path.endsWith("/upload") && !C.path.endsWith("/download");
        }
      )
    ), ge = ue(() => Number(s.value.pageNumber) || 1), Ge = ue(
      () => {
        var C;
        return (C = x.value) == null ? void 0 : C.params.some((I) => I.name === "pageNumber");
      }
    ), We = ue(
      () => {
        var C, I, U;
        return ((C = u.value) == null ? void 0 : C.hasNext) ?? (((I = u.value) == null ? void 0 : I.totalCount) != null ? ge.value * (u.value.pageSize || s.value.pageSize || 20) < u.value.totalCount : ((U = V.value) == null ? void 0 : U.length) >= (s.value.pageSize || 20));
      }
    );
    function Oe(C, I) {
      var U, W, H, ee, Z;
      if (C) {
        i.value = C.key, s.value = {}, o.value = C.schema.type === "array" ? [] : {}, u.value = r.value = b.value = g.value = void 0, p.value = h.value = "";
        for (const oe of C.params) {
          const L = (I == null ? void 0 : I[oe.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local" }[oe.name];
          L != null && (s.value[oe.name] = L);
        }
        if ((U = C.schema.properties) != null && U.tenantId && (o.value.tenantId = "local"), I) {
          if (C.method === "put" && !C.path.endsWith("/Status"))
            for (const oe in C.schema.properties)
              I[oe] != null && (o.value[oe] = JSON.parse(JSON.stringify(I[oe])));
          if (C.method === "put") for (const oe of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit"])
            (W = C.schema.properties) != null && W[oe + "Id"] && ((H = I[oe]) != null && H.id) && (o.value[oe + "Id"] = I[oe].id);
          (ee = C.schema.properties) != null && ee.id && (o.value.id = I.id), (Z = C.schema.properties) != null && Z.paymentId && (o.value.paymentId = I.id), C.path === "/tickets/reply" && (b.value = I.id), C.method === "get" && C.params.every((oe) => !oe.required || s.value[oe.name]) && kt(), T.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function gt(C) {
      if (y.value = C.target.open, !y.value) {
        ne.value = void 0, X.value = B.value = !1, r.value = u.value = void 0, g.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!n.value)
        try {
          n.value = await Xe("/admin/docs/" + t.module + "/openapi.json"), a.value = Nr(n.value, t.module, l, q, j, t.anchor);
        } catch {
          p.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (G) {
        de();
        return;
      }
      const I = a.value.find((U) => U.path === t.home && U.method === "get") || a.value.find((U) => U.method === "get");
      Oe(I), I && await kt();
    }
    function Le(C) {
      let I = C.path;
      const U = new URLSearchParams();
      for (const W of C.params) {
        const H = s.value[W.name];
        if (W.in === "path") {
          if (!H || [".", ".."].includes(H) || /[/?#\\]/.test(H))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          I = I.replace("{" + W.name + "}", encodeURIComponent(H));
        } else H != null && H !== "" && U.set(W.name, H);
      }
      return C.path === "/tickets/search" && U.set("preview", "1"), De.value + I + (U.size ? "?" + U : "");
    }
    async function kt() {
      if (c.value) return;
      const C = x.value;
      if (C.binary && !g.value) {
        p.value = l("فایل را انتخاب کنید.", "Choose a file.");
        return;
      }
      if (!(C.method !== "get" && !await Lt(
        [
          C.title,
          s.value.id || o.value.id || o.value.paymentId || o.value.code,
          o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
          l("تغییر ثبت شود؟", "Apply this change?")
        ].filter(Boolean).join(" · "),
        C.method === "delete"
      ))) {
        c.value = !0, p.value = h.value = "", u.value = r.value = void 0;
        try {
          let I = xn(o.value);
          if (C.binary && (I = g.value), C.path === "/tickets/reply" && g.value) {
            const W = await Xe(
              De.value + "/tickets/upload?" + new URLSearchParams({ id: I.id, name: g.value.name }),
              "post",
              g.value
            );
            I.attachment = "media:" + W.id;
          }
          const U = await Xe(
            Le(C),
            C.method,
            C.method === "get" ? void 0 : I
          );
          if (!y.value) return;
          u.value = U, t.module === "referral" && C.path === "/referrers/search" && Xe(De.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((W) => {
            $.value = Object.fromEntries(((W == null ? void 0 : W.items) || []).map((H) => [H.id, H.name]));
          }).catch(() => {
          }), C.method !== "get" && (X.value = !1, h.value = l("عملیات انجام شد.", "Saved."), C.path === "/tickets/reply" ? (Oe(a.value.find((W) => W.path === "/tickets/find")), s.value.id = I.id, u.value = await Xe(Le(x.value))) : U || (Oe(
            a.value.find((W) => W.path === t.home && W.method === "get") || a.value.find((W) => W.method === "get")
          ), u.value = await Xe(Le(x.value)), h.value = l("تغییر ثبت شد.", "Saved.")));
        } catch (I) {
          p.value = {
            401: l("دوباره وارد شوید.", "Please sign in again."),
            403: l("اجازه این عملیات را ندارید.", "Access denied."),
            404: l("موردی پیدا نشد.", "Not found."),
            409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
          }[I.status] || I.message || l("درخواست انجام نشد.", "Request failed.");
        } finally {
          c.value = !1;
        }
      }
    }
    function w(C) {
      s.value.pageNumber = ge.value + C, kt();
    }
    function P(C) {
      ve(), r.value = V.value[C._idx];
      const I = je.value.find(
        (U) => U.method === "get" && (U.path.endsWith("/{id}") || U.path.endsWith("/find"))
      );
      I && r.value.id && Oe(I, r.value);
    }
    const D = ue(
      () => {
        var C, I, U;
        return r.value || ((C = u.value) == null ? void 0 : C.ticket) || ((I = u.value) != null && I.id || (U = u.value) != null && U.code ? u.value : null);
      }
    );
    return (C, I) => {
      var U, W, H, ee, Z, oe;
      return d(), v("details", {
        ref_key: "root",
        ref: T,
        class: "op",
        id: e.anchor,
        onToggle: Se(gt, ["self"])
      }, [
        f("summary", null, [
          _(m(e.title) + " ", 1),
          te(q) ? M("", !0) : (d(), v("small", Av, m(te(l)("فقط خواندن", "Read only")), 1))
        ]),
        y.value ? (d(), v(z, { key: 0 }, [
          e.module === "identity" ? (d(), fe(Ev, {
            key: 0,
            t: te(l)
          }, null, 8, ["t"])) : M("", !0),
          F(xl, {
            message: p.value,
            tone: "danger",
            onDismiss: I[0] || (I[0] = (L) => p.value = "")
          }, null, 8, ["message"]),
          F(xl, {
            message: h.value,
            tone: "success",
            duration: 5e3,
            onDismiss: I[1] || (I[1] = (L) => h.value = "")
          }, null, 8, ["message"]),
          x.value ? (d(), v(z, { key: 1 }, [
            f("div", Uv, [
              x.value !== Y.value || r.value ? (d(), fe(qe, {
                key: 0,
                disabled: c.value,
                variant: "outline",
                onClick: A
              }, {
                default: ae(() => [
                  _(m(te(l)("بازگشت به فهرست", "Back to list")), 1)
                ]),
                _: 1
              }, 8, ["disabled"])) : (d(), v(z, { key: 1 }, [
                (d(!0), v(z, null, se(ce.value, (L) => (d(), fe(qe, {
                  class: "add-action",
                  key: L.key,
                  disabled: c.value,
                  onClick: (re) => pe(L)
                }, {
                  default: ae(() => [
                    _(m(L.title), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"]))), 128)),
                f("button", {
                  type: "button",
                  class: "link advanced",
                  "aria-expanded": B.value,
                  onClick: I[2] || (I[2] = (L) => B.value = !B.value)
                }, m(te(l)("فیلترها و عملیات دیگر", "Filters and more actions")), 9, Mv)
              ], 64))
            ]),
            (d(), fe(Es(X.value ? rl : "div"), Jt(X.value ? { modelValue: !0, title: x.value.title } : {}, {
              "onUpdate:modelValue": I[6] || (I[6] = (L) => {
                L || A();
              })
            }), {
              default: ae(() => [
                X.value && p.value ? (d(), fe(te(dl), {
                  key: 0,
                  tone: "danger"
                }, {
                  default: ae(() => [
                    _(m(p.value), 1)
                  ]),
                  _: 1
                })) : M("", !0),
                me(f("form", {
                  class: "action-form",
                  "data-method": x.value.method,
                  onSubmit: Se(kt, ["prevent"])
                }, [
                  f("div", jv, [
                    f("strong", null, m(x.value.title), 1),
                    f("span", null, m(x.value.method === "get" ? te(l)("مشاهده", "Read") : x.value.method === "delete" ? te(l)("حذف", "Delete") : x.value.method === "post" ? te(l)("ثبت یا اجرا", "Submit") : te(l)("ویرایش", "Edit")), 1)
                  ]),
                  me(f("label", null, [
                    _(m(te(l)("عملیات", "Action")), 1),
                    F(Be, null, {
                      default: ae(() => [
                        f("select", {
                          value: i.value,
                          disabled: c.value,
                          onChange: I[3] || (I[3] = (L) => Oe(a.value.find((re) => re.key === L.target.value)))
                        }, [
                          (d(!0), v(z, null, se(a.value, (L) => (d(), v("option", {
                            key: L.key,
                            value: L.key
                          }, m(L.title), 9, Dv))), 128))
                        ], 40, Nv)
                      ]),
                      _: 1
                    })
                  ], 512), [
                    [Cl, B.value || !X.value && !V.value && x.value === Y.value]
                  ]),
                  (d(), v("fieldset", {
                    key: i.value,
                    disabled: c.value,
                    class: "op-fields"
                  }, [
                    (d(!0), v(z, null, se(x.value.params.filter((L) => !Ge.value || !["pageNumber", "pageSize"].includes(L.name)), (L) => (d(), fe(na, {
                      key: L.name,
                      schema: L.schema,
                      doc: n.value,
                      field: L.name,
                      modelValue: s.value[L.name],
                      "onUpdate:modelValue": (re) => s.value[L.name] = re,
                      required: L.required,
                      path: x.value.path,
                      t: te(l)
                    }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                    (d(!0), v(z, null, se(x.value.schema.properties, (L, re) => {
                      var be;
                      return d(), fe(na, {
                        key: "b" + re,
                        schema: L,
                        doc: n.value,
                        field: re,
                        modelValue: o.value[re],
                        "onUpdate:modelValue": ($e) => o.value[re] = $e,
                        required: (be = x.value.schema.required) == null ? void 0 : be.includes(re),
                        path: x.value.path,
                        t: te(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]);
                    }), 128)),
                    x.value.schema.type === "array" ? (d(), fe(na, {
                      key: 0,
                      schema: x.value.schema,
                      doc: n.value,
                      field: "items",
                      modelValue: o.value,
                      "onUpdate:modelValue": I[4] || (I[4] = (L) => o.value = L),
                      path: x.value.path,
                      t: te(l)
                    }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : M("", !0),
                    x.value.binary || x.value.path === "/tickets/reply" ? (d(), fe(Kn, {
                      key: 1,
                      modelValue: g.value,
                      "onUpdate:modelValue": I[5] || (I[5] = (L) => g.value = L),
                      label: te(l)("پیوست خصوصی", "Private attachment"),
                      disabled: c.value
                    }, null, 8, ["modelValue", "label", "disabled"])) : M("", !0)
                  ], 8, qv)),
                  x.value.method !== "get" ? (d(), v("small", Lv, m(te(l)(
                    "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                    "Amounts in IRR. Review before submitting."
                  )), 1)) : M("", !0),
                  F(qe, {
                    class: "execute",
                    type: "submit",
                    tone: x.value.method === "delete" ? "danger" : "primary",
                    busy: c.value
                  }, {
                    default: ae(() => [
                      _(m(c.value ? te(l)("در حال اجرا…", "Working…") : x.value.title), 1)
                    ]),
                    _: 1
                  }, 8, ["tone", "busy"])
                ], 40, Rv), [
                  [Cl, B.value || (x.value.method !== "get" || !D.value) && (x.value !== Y.value || !V.value && !c.value)]
                ])
              ]),
              _: 1
            }, 16)),
            e.module === "ticketing" && x.value === Y.value && V.value && !B.value ? (d(), fe(Ff, {
              key: 0,
              initial: u.value,
              base: De.value,
              t: te(l),
              write: te(q)
            }, null, 8, ["initial", "base", "t", "write"])) : V.value && !r.value ? (d(), v(z, { key: 1 }, [
              Ge.value && V.value.length ? (d(), v("small", Fv, m(te(l)("جست‌وجو، فیلتر و مرتب‌سازی جدول روی همین صفحه انجام می‌شود.", "Table search, filters and sorting apply to this page.")), 1)) : M("", !0),
              we.value.length ? (d(), fe(Ql, {
                key: i.value + ge.value,
                title: e.title,
                columns: we.value,
                rows: le.value,
                "row-key": "_idx",
                views: ["table", "cards", "list"],
                features: { actions: !0, filters: !0, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !Ge.value, size: !Ge.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: te(l)("fa", "en")
              }, {
                actions: ae(({ row: L }) => [
                  F(ht, {
                    icon: "eye",
                    label: te(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (re) => P(L)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : V.value.length ? (d(), fe(ka, {
                key: 2,
                value: V.value,
                t: te(l)
              }, null, 8, ["value", "t"])) : (d(), fe(te(Ka), {
                key: 3,
                title: te(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              Ge.value ? (d(), v("div", Bv, [
                f("div", zv, [
                  x.value.params.some((L) => L.name === "pageSize") ? (d(), v("label", Hv, [
                    _(m(te(l)("ردیف", "Rows")) + " ", 1),
                    F(Be, null, {
                      default: ae(() => [
                        me(f("select", {
                          "onUpdate:modelValue": I[7] || (I[7] = (L) => s.value.pageSize = L),
                          disabled: c.value,
                          onChange: I[8] || (I[8] = (L) => w(1 - ge.value))
                        }, [
                          (d(), v(z, null, se([10, 20, 50, 100], (L) => f("option", {
                            key: L,
                            value: L
                          }, m(L.toLocaleString(te(l)("fa", "en"))), 9, Wv)), 64))
                        ], 40, Kv), [
                          [
                            Je,
                            s.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : M("", !0),
                  f("span", Jv, m(te(l)("صفحهٔ ", "Page ")) + m(ge.value.toLocaleString(te(l)("fa", "en"))), 1),
                  ge.value > 1 || We.value ? (d(), fe(te(Bn), {
                    key: 1,
                    "model-value": ge.value,
                    locale: te(l)("fa", "en"),
                    total: Math.max(ge.value + +!!We.value, Math.ceil((((U = u.value) == null ? void 0 : U.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": I[9] || (I[9] = (L) => !c.value && w(L - ge.value))
                  }, null, 8, ["model-value", "locale", "total"])) : M("", !0)
                ])
              ])) : M("", !0)
            ], 64)) : M("", !0),
            N.value.length ? (d(), v("div", Gv, [
              (d(!0), v(z, null, se(N.value, (L) => (d(), v("button", {
                class: "link",
                onClick: (re) => J(L)
              }, m(L[4]), 9, Xv))), 256))
            ])) : M("", !0),
            (W = u.value) != null && W.token || (H = u.value) != null && H.activationKey ? (d(), v("p", Yv, m(te(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : M("", !0),
            e.module === "customer" && ((ee = D.value) != null && ee.id) && ((Z = x.value.resource) != null && Z.endsWith("Customer")) && x.value.method === "get" ? (d(), fe(Jf, {
              key: D.value.id,
              customer: D.value,
              write: te(q),
              t: te(l),
              onReload: R
            }, null, 8, ["customer", "write", "t"])) : M("", !0),
            D.value && ["customer", "referral", "discount"].includes(e.module) ? (d(), fe(gf, {
              key: 5,
              record: D.value,
              types: $.value,
              module: e.module,
              t: te(l)
            }, null, 8, ["record", "types", "module", "t"])) : r.value != null || !V.value && u.value != null ? (d(), fe(ka, {
              key: 6,
              value: r.value ?? u.value,
              t: te(l)
            }, null, 8, ["value", "t"])) : M("", !0),
            (oe = u.value) != null && oe.ticket ? (d(!0), v(z, { key: 7 }, se(u.value.messages, (L) => {
              var re;
              return d(), v(z, null, [
                (re = L.attachment) != null && re.startsWith("media:") ? (d(), v("a", {
                  key: 0,
                  href: De.value + "/tickets/download?id=" + encodeURIComponent(u.value.ticket.id) + "&file=" + encodeURIComponent(L.attachment.slice(6)),
                  download: ""
                }, m(te(l)("دریافت پیوست", "Download attachment")) + " · " + m(L.authorName), 9, Zv)) : M("", !0)
              ], 64);
            }), 256)) : M("", !0),
            D.value ? (d(), v("div", Qv, [
              (d(!0), v(z, null, se(je.value, (L) => (d(), v("button", {
                key: L.key,
                disabled: c.value,
                onClick: (re) => pe(L, D.value)
              }, m(L.title), 9, _v))), 128))
            ])) : M("", !0)
          ], 64)) : M("", !0)
        ], 64)) : M("", !0)
      ], 40, Ov);
    };
  }
};
function ot(e, t, l, n, a) {
  return (i) => () => ie(em, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const tm = ot("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), lm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: tm
}, Symbol.toStringTag, { value: "Module" })), nm = ["id"], am = { class: "place-actions" }, im = { key: 1 }, sm = { key: 1 }, Wa = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = E([]), n = E([]), a = E(!1), i = E(""), s = E(""), o = E({}), u = E(!1), r = E(!1), c = ue(() => l.value.map(Ri)), p = ue(() => t[e.depth]), h = ue(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...p.value.code ? [{ key: p.value.code, label: p.value.caption, width: 140 }] : []]);
    async function y(j, q = "GET", x) {
      const B = await fetch("/v1/api/" + j, { method: q, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: x && JSON.stringify(x) });
      if (!B.ok) throw Error(B.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return q === "GET" ? B.json() : null;
    }
    let g;
    async function b() {
      g == null || g.abort();
      const j = g = new AbortController(), q = e.depth;
      a.value = !0, i.value = "";
      try {
        const [x, B] = await Promise.all([wa(t[q].api, j.signal), q ? wa(t[q - 1].api, j.signal) : []]);
        if (j.signal.aborted) return;
        n.value = x.map((X) => ({ ...X, parent: Ri(X.province || X.country || {}).label })), l.value = B;
      } catch {
        j.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        j === g && (a.value = !1);
      }
    }
    function T(j = {}, q = !1) {
      var x, B;
      i.value = s.value = "", o.value = { ...j, parentId: ((x = j.province) == null ? void 0 : x.id) || ((B = j.country) == null ? void 0 : B.id) }, r.value = q, u.value = !0;
    }
    async function S() {
      var ce, pe;
      if (a.value) return;
      const { id: j, name: q } = o.value;
      if (!(q != null && q.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: x, code: B } = p.value, X = l.value.find((ne) => ne.id === o.value.parentId);
      if (e.depth && !X && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const Y = { name: q.trim(), countryId: e.depth === 1 ? X == null ? void 0 : X.id : (ce = X == null ? void 0 : X.country) == null ? void 0 : ce.id, provinceId: e.depth === 2 ? X == null ? void 0 : X.id : void 0 };
      B && (Y[B] = ((pe = o.value[B]) == null ? void 0 : pe.trim()) || null), a.value = !0;
      try {
        await y(x + (j ? "/" + j : ""), r.value ? "DELETE" : j ? "PUT" : "POST", r.value ? void 0 : Y), u.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (ne) {
        i.value = ne.message;
        return;
      } finally {
        a.value = !1;
      }
      await b();
    }
    return (j, q) => (d(), v("details", {
      id: e.anchor,
      class: "places",
      onToggle: q[8] || (q[8] = Se((x) => x.target.open && b(), ["self"]))
    }, [
      f("summary", null, m(p.value.title), 1),
      u.value ? M("", !0) : (d(), fe(xl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: q[0] || (q[0] = (x) => i.value = "")
      }, null, 8, ["message"])),
      F(xl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: q[1] || (q[1] = (x) => s.value = "")
      }, null, 8, ["message"]),
      (d(), fe(Ql, {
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
        toolbar: ae(() => [
          F(qe, {
            class: "add-action",
            disabled: a.value,
            onClick: q[2] || (q[2] = (x) => T())
          }, {
            default: ae(() => [
              _(m(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: ae(({ row: x }) => [
          f("div", am, [
            F(ht, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (B) => T(x)
            }, null, 8, ["label", "disabled", "onClick"]),
            F(ht, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (B) => T(x, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      F(rl, {
        modelValue: u.value,
        "onUpdate:modelValue": [
          q[6] || (q[6] = (x) => u.value = x),
          q[7] || (q[7] = (x) => i.value = "")
        ],
        title: p.value.title
      }, {
        default: ae(() => [
          f("form", {
            onSubmit: Se(S, ["prevent"])
          }, [
            i.value ? (d(), fe(te(dl), {
              key: 0,
              tone: "danger"
            }, {
              default: ae(() => [
                _(m(i.value), 1)
              ]),
              _: 1
            })) : M("", !0),
            r.value ? (d(), v("p", im, m(o.value.name) + " · " + m(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (d(), v(z, { key: 2 }, [
              F(Ne, {
                modelValue: o.value.name,
                "onUpdate:modelValue": q[3] || (q[3] = (x) => o.value.name = x),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (d(), fe(Gt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": q[4] || (q[4] = (x) => o.value.parentId = x),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : M("", !0),
              e.depth && o.value.id ? (d(), v("small", sm, m(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : M("", !0),
              p.value.code ? (d(), fe(Ne, {
                key: 2,
                modelValue: o.value[p.value.code],
                "onUpdate:modelValue": q[5] || (q[5] = (x) => o.value[p.value.code] = x),
                name: p.value.code,
                label: p.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : M("", !0)
            ], 64)),
            F(qe, {
              type: "submit",
              tone: r.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: ae(() => [
                _(m(r.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, nm));
  }
}, om = (e) => () => ie(Wa, { t: e, depth: 2, anchor: "cities" }), um = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: om
}, Symbol.toStringTag, { value: "Module" })), rm = ot("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), dm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rm
}, Symbol.toStringTag, { value: "Module" })), cm = { class: "library" }, fm = { class: "media-space" }, vm = ["max", "value", "aria-label"], mm = ["disabled"], hm = ["aria-label"], pm = ["aria-pressed", "disabled", "onClick"], gm = { value: "" }, ym = ["disabled"], bm = {
  key: 1,
  role: "alert"
}, km = { role: "status" }, wm = { class: "media-cards" }, Cm = ["onClick"], $m = ["src", "alt"], Sm = { key: 1 }, xm = { key: 2 }, Vm = {
  key: 3,
  class: "pair"
}, Tm = ["disabled"], Pm = ["disabled"], Im = ["src", "alt"], Em = ["href"], Om = {
  key: 1,
  role: "alert"
}, Am = ["disabled"], Um = ["disabled"], uo = /* @__PURE__ */ _t({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = E([]), a = E([]), i = E(0), s = E(0), o = E(0), u = E(0), r = E(""), c = E(""), p = E(!1), h = E(!1), y = E(""), g = E(""), b = E(!1), T = E(), S = E(), j = E(""), q = E(!!e.picker), x = (R) => "/media/library/" + R;
    function B(R) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        R >= 1073741824 ? R / 1073741824 : R >= 1048576 ? R / 1048576 : R / 1024
      ) + (R >= 1073741824 ? " GiB" : R >= 1048576 ? " MiB" : " KiB");
    }
    async function X(R, A = "GET", N) {
      const G = await fetch("/api/v1/media" + R, {
        method: A,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": N instanceof File ? "application/octet-stream" : "application/json"
        },
        body: N,
        cache: "no-store"
      });
      if (!G.ok) throw G.status;
      if (G.status !== 204) return G.json();
    }
    async function Y(R) {
      if (!h.value) {
        h.value = !0, y.value = "", g.value = "";
        try {
          await R();
        } catch (A) {
          const N = {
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
          y.value = N[Number(A)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          h.value = !1;
        }
      }
    }
    async function ce(R = 0) {
      const A = await X(
        "?" + new URLSearchParams({
          q: r.value,
          folder: c.value,
          unused: p.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(R)
        })
      );
      n.value = A.files, a.value = A.folders, i.value = A.used, s.value = A.quota, o.value = A.total, u.value = R;
    }
    ft(() => Y(() => ce()));
    function pe() {
      const R = S.value;
      R && Y(async () => {
        const A = await X(
          "?" + new URLSearchParams({
            name: R.name,
            imageOnly: String(!!e.picker),
            public: String(q.value),
            folder: j.value
          }),
          "POST",
          R
        );
        r.value = "", c.value = "", p.value = !1, S.value = void 0, await ce(), g.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + A.name, e.picker && A.thumbnail && l("pick", A.id);
      });
    }
    function ne(R) {
      y.value = "", T.value = { ...R }, b.value = !0;
    }
    async function ve(R = !1) {
      const A = T.value;
      R && !await Lt(e.t("فایل حذف شود؟ ", "Delete file? ") + A.name) || Y(async () => {
        await X(
          "/" + A.id,
          R ? "DELETE" : "PUT",
          JSON.stringify({
            name: A.name,
            folder: A.folder,
            public: A.public,
            alt: A.alt,
            revision: A.revision
          })
        ), b.value = !1, await ce(), g.value = e.t("انجام شد.", "Done.");
      });
    }
    return (R, A) => (d(), v("div", cm, [
      f("div", fm, [
        f("strong", null, [
          _(m(e.t("فضای آزاد", "Available")) + " · ", 1),
          f("bdi", null, m(B(Math.max(0, s.value - i.value))), 1)
        ]),
        f("span", null, m(e.t("فضای مصرف‌شده", "Storage used")), 1),
        f("bdi", null, m(B(i.value)) + " / " + m(B(s.value)), 1),
        f("progress", {
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, vm)
      ]),
      f("form", {
        class: "media-tools",
        onSubmit: Se(pe, ["prevent"])
      }, [
        F(Kn, {
          modelValue: S.value,
          "onUpdate:modelValue": A[0] || (A[0] = (N) => S.value = N),
          disabled: h.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        F(Ne, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: j.value,
          "onUpdate:modelValue": A[1] || (A[1] = (N) => j.value = N),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? M("", !0) : (d(), fe(jt, {
          key: 0,
          kind: "switch",
          modelValue: q.value,
          "onUpdate:modelValue": A[2] || (A[2] = (N) => q.value = N)
        }, {
          default: ae(() => [
            _(m(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        f("button", {
          class: "add-action",
          disabled: h.value || !S.value
        }, m(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, mm)
      ], 32),
      f("small", null, m(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      a.value.length ? (d(), v("nav", {
        key: 0,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (d(!0), v(z, null, se(["", ...a.value], (N) => (d(), v("button", {
          type: "button",
          "aria-pressed": c.value === N,
          disabled: h.value,
          onClick: (G) => {
            c.value = N, Y(() => ce());
          }
        }, [
          F(et, {
            name: "folder-open",
            size: 17
          }),
          _(m(N || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, pm))), 256))
      ], 8, hm)) : M("", !0),
      f("form", {
        class: "media-tools",
        onSubmit: A[6] || (A[6] = Se((N) => Y(() => ce()), ["prevent"]))
      }, [
        F(Ne, {
          modelValue: r.value,
          "onUpdate:modelValue": A[3] || (A[3] = (N) => r.value = N),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        f("label", null, [
          _(m(e.t("پوشه", "Folder")), 1),
          F(Be, null, {
            default: ae(() => [
              me(f("select", {
                "onUpdate:modelValue": A[4] || (A[4] = (N) => c.value = N)
              }, [
                f("option", gm, m(e.t("همه", "All")), 1),
                (d(!0), v(z, null, se(a.value, (N) => (d(), v("option", { key: N }, m(N), 1))), 128))
              ], 512), [
                [Je, c.value]
              ])
            ]),
            _: 1
          })
        ]),
        F(jt, {
          modelValue: p.value,
          "onUpdate:modelValue": A[5] || (A[5] = (N) => p.value = N)
        }, {
          default: ae(() => [
            _(m(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        f("button", { disabled: h.value }, m(e.t("جست‌وجو در رسانه", "Find media")), 9, ym)
      ], 32),
      y.value && !b.value ? (d(), v("p", bm, m(y.value), 1)) : M("", !0),
      f("p", km, m(h.value ? e.t("در حال پردازش…", "Working…") : g.value), 1),
      f("div", wm, [
        (d(!0), v(z, null, se(n.value, (N) => (d(), v("button", {
          key: N.id,
          type: "button",
          class: "asset",
          onClick: (G) => e.picker ? l("pick", N.id) : ne(N)
        }, [
          N.thumbnail ? (d(), v("img", {
            key: 0,
            src: x(N.id) + "?thumb=1",
            alt: N.alt,
            loading: "lazy"
          }, null, 8, $m)) : (d(), v("bdi", Sm, m(N.mime), 1)),
          A[16] || (A[16] = _()),
          f("bdi", null, m(N.name), 1),
          f("small", null, m(N.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + m(B(N.size + N.thumbnail)) + " · " + m(N.references) + " " + m(e.t("ارجاع", "links")), 1)
        ], 8, Cm))), 128))
      ]),
      !o.value && !h.value ? (d(), v("p", xm, m(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : M("", !0),
      o.value > 30 ? (d(), v("div", Vm, [
        f("button", {
          type: "button",
          disabled: !u.value,
          onClick: A[7] || (A[7] = (N) => Y(() => ce(u.value - 30)))
        }, m(e.t("قبلی", "Previous")), 9, Tm),
        f("button", {
          type: "button",
          disabled: u.value + 30 >= o.value,
          onClick: A[8] || (A[8] = (N) => Y(() => ce(u.value + 30)))
        }, m(e.t("بعدی", "Next")), 9, Pm)
      ])) : M("", !0),
      F(rl, {
        modelValue: b.value,
        "onUpdate:modelValue": A[15] || (A[15] = (N) => b.value = N),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: ae(() => [
          T.value ? (d(), v("form", {
            key: 0,
            onSubmit: A[14] || (A[14] = Se((N) => ve(), ["prevent"]))
          }, [
            f("bdi", null, m(T.value.id), 1),
            T.value.thumbnail ? (d(), v("img", {
              key: 0,
              src: x(T.value.id) + "?thumb=1",
              alt: T.value.alt
            }, null, 8, Im)) : M("", !0),
            F(Ne, {
              required: "",
              modelValue: T.value.name,
              "onUpdate:modelValue": A[9] || (A[9] = (N) => T.value.name = N),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            F(Ne, {
              modelValue: T.value.folder,
              "onUpdate:modelValue": A[10] || (A[10] = (N) => T.value.folder = N),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            F(Ne, {
              modelValue: T.value.alt,
              "onUpdate:modelValue": A[11] || (A[11] = (N) => T.value.alt = N),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            F(jt, {
              modelValue: T.value.public,
              "onUpdate:modelValue": A[12] || (A[12] = (N) => T.value.public = N),
              disabled: !!T.value.references
            }, {
              default: ae(() => [
                _(m(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            f("a", {
              href: x(T.value.id) + "?download=1"
            }, m(e.t("دریافت فایل", "Download")), 9, Em),
            y.value ? (d(), v("p", Om, m(y.value), 1)) : M("", !0),
            f("button", { disabled: h.value }, m(e.t("ذخیرهٔ فایل", "Save file")), 9, Am),
            f("button", {
              class: "link",
              type: "button",
              disabled: h.value || !!T.value.references,
              onClick: A[13] || (A[13] = (N) => ve(!0))
            }, m(e.t("حذف فایل", "Delete file")), 9, Um)
          ], 32)) : M("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Tn = /* @__PURE__ */ _t({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = E(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (d(), v(z, { key: 0 }, [
      f("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, m(e.label), 1),
      (d(), fe(au, { to: "body" }, [
        F(rl, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: ae(() => [
            l.value ? (d(), fe(uo, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                n("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : M("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : M("", !0);
  }
}), Mm = ["id"], Rm = ["aria-pressed", "onClick"], jm = { class: "pub-grid" }, Nm = ["placeholder", "aria-label"], Dm = { class: "pub-line" }, qm = { key: 0 }, Lm = ["onClick", "aria-pressed"], Fm = ["title"], Bm = {
  key: 0,
  "aria-hidden": "true"
}, zm = ["value"], Hm = { key: 0 }, Km = { key: 0 }, Wm = { class: "pub-line" }, Jm = ["aria-label"], Gm = {
  key: 0,
  class: "pub-check"
}, Xm = ["onUpdate:modelValue"], Ym = ["value"], Zm = { class: "pub-line" }, Qm = ["src"], _m = ["onClick"], eh = { key: 6 }, th = { class: "pub-line" }, lh = ["onUpdate:modelValue", "aria-label"], nh = { class: "pub-check" }, ah = ["disabled"], ih = ["href"], sh = ["disabled"], oh = {
  role: "status",
  "aria-live": "polite"
}, ro = /* @__PURE__ */ _t({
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
    }, i = E([]), s = E([]), o = E([]), u = E([]), r = E({}), c = E("page"), p = E("header"), h = E(!1), y = E(""), g = E(""), b = E(""), T = E(""), S = E({}), j = E({}), q = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function x(k) {
      const V = k ? { ...i.value.find(($) => $.id === k.id) || k } : t ? {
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
      r.value = {
        title: "",
        parent: "",
        position: 0,
        image: "",
        published: !1,
        ...V
      }, T.value = (V.tags || []).join("، ");
      for (const $ of Object.keys(q)) {
        const le = V[$] ? new Date(V[$]) : null, we = le ? new Date(le.getTime() - le.getTimezoneOffset() * 6e4).toISOString() : "";
        S.value[$] = we.slice(0, 10), j.value[$] = we.slice(11, 16) || "00:00";
      }
    }
    x();
    async function B(k, V = "GET", $) {
      const le = await fetch(k, {
        method: V,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: $ ? JSON.stringify($) : void 0
      });
      if (!le.ok)
        throw new Error(
          le.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : le.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return le.status === 204 ? null : le.json();
    }
    async function X(k) {
      if (!h.value) {
        h.value = !0, y.value = "";
        try {
          await k();
        } catch (V) {
          y.value = V.message;
        } finally {
          h.value = !1;
        }
      }
    }
    async function Y() {
      const [k, V, $] = await Promise.all([
        B(l),
        B("/api/v1/catalog/taxonomy"),
        t ? B("/api/v1/content") : null
      ]);
      i.value = k, o.value = V.terms, s.value = $ || k, await ce();
    }
    async function ce() {
      const k = await B(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(b.value)
      ), V = u.value.filter(
        ($) => {
          var le;
          return r.value.target === $.id || ((le = r.value.products) == null ? void 0 : le.includes($.id));
        }
      );
      u.value = [
        ...new Map([...V, ...k].map(($) => [$.id, $])).values()
      ];
    }
    function pe(k) {
      t ? p.value = k : c.value = k, g.value = "", y.value = "", x();
    }
    const ne = ue(
      () => i.value.filter(
        (k) => t ? k.location === p.value : k.kind === c.value
      )
    );
    function ve(k, V) {
      const $ = [k.title || k.name];
      let le = k.parent;
      for (; le && $.length < 10; ) {
        const we = V.find((De) => De.id === le);
        if (!we) break;
        $.unshift(we.title || we.name), le = we.parent;
      }
      return $.join(" / ");
    }
    const R = ue(() => {
      const k = t ? ne.value : i.value.filter((je) => je.kind === "category"), V = /* @__PURE__ */ new Map(), $ = new Set(k.map((je) => je.id));
      for (const je of k) {
        const ge = $.has(je.parent) ? je.parent : "";
        V.has(ge) || V.set(ge, []), V.get(ge).push(je);
      }
      const le = [], we = /* @__PURE__ */ new Set();
      function De(je, ge, Ge) {
        for (const We of (V.get(je) || []).sort((Oe, gt) => Oe.position - gt.position || Oe.title.localeCompare(gt.title, "fa"))) {
          if (we.has(We.id)) continue;
          we.add(We.id);
          const Oe = Ge || We.id === r.value.id;
          le.push({ ...We, depth: ge, omit: Oe, label: ve(We, k), branch: V.has(We.id) }), De(We.id, ge + 1, Oe);
        }
      }
      return De("", 0, !1), le;
    }), A = ue(() => R.value.filter((k) => !k.omit)), N = ue(() => (t || c.value === "category" ? R.value : ne.value.map((V) => ({ ...V, label: ve(V, i.value), depth: 0 }))).filter((V) => dt(V.label).includes(dt(g.value))));
    function G(k) {
      const V = k === "product" ? u.value : k === "brand" || k === "category" ? o.value.filter((le) => le.kind === k) : s.value.filter(
        (le) => le.kind === (k === "topic" ? "category" : k)
      ), $ = V.map((le) => ({ value: le.id, label: ve(le, V) }));
      if (k === "product")
        for (const le of t ? [r.value.target] : r.value.products || [])
          le && !$.some((we) => we.value === le) && $.push({
            value: le,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + le.slice(0, 8)
          });
      return $;
    }
    async function J(k = !1) {
      if (!k && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        y.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const V = { ...r.value };
      delete V.label, !(k && !await Lt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && X(async () => {
        if (!t) {
          V.tags = T.value.split(/[,،]/).map(($) => $.trim()).filter(Boolean);
          for (const $ of Object.keys(q))
            V[$] = S.value[$] ? (/* @__PURE__ */ new Date(
              S.value[$] + "T" + (j.value[$] || "00:00")
            )).toISOString() : null;
        }
        await B(
          l + (V.id ? "/" + V.id : ""),
          k ? "DELETE" : V.id ? "PUT" : "POST",
          k ? { revision: V.revision } : V
        ), x(), await Y(), y.value = k ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function de(k) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[k.kind] + "/" + encodeURIComponent(k.slug);
    }
    return (k, V) => (d(), v("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: V[25] || (V[25] = Se(($) => $.target.open && X(Y), ["self"]))
    }, [
      f("summary", null, m(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      f("nav", null, [
        (d(!0), v(z, null, se(t ? a : n, ($, le) => (d(), v("button", {
          "aria-pressed": le === (t ? p.value : c.value),
          onClick: (we) => pe(String(le))
        }, m($), 9, Rm))), 256))
      ]),
      f("div", jm, [
        f("div", null, [
          me(f("input", {
            type: "search",
            "onUpdate:modelValue": V[0] || (V[0] = ($) => g.value = $),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, Nm), [
            [Ie, g.value]
          ]),
          f("div", Dm, [
            f("button", {
              class: "link",
              onClick: V[1] || (V[1] = ($) => x())
            }, m(e.t("＋ مورد جدید", "New entry")), 1),
            f("button", {
              class: "link",
              onClick: V[2] || (V[2] = ($) => X(Y))
            }, m(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !N.value.length && !h.value ? (d(), v("p", qm, m(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : M("", !0),
          f("ul", null, [
            (d(!0), v(z, null, se(N.value, ($) => (d(), v("li", {
              key: $.id,
              class: Fe({ child: $.depth }),
              style: Wt({ paddingInlineStart: Math.min($.depth, 5) * 14 + "px" })
            }, [
              f("button", {
                type: "button",
                class: "link",
                onClick: (le) => x($),
                "aria-pressed": r.value.id === $.id
              }, [
                f("bdi", {
                  title: $.label
                }, [
                  $.depth ? (d(), v("span", Bm, "↳ ")) : M("", !0),
                  _(m($.depth && !g.value ? $.title : $.label), 1)
                ], 8, Fm),
                f("small", null, m($.published ? $.start && Date.parse($.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : $.end && Date.parse($.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, Lm)
            ], 6))), 128))
          ])
        ]),
        (d(), v("form", {
          onSubmit: V[24] || (V[24] = Se(($) => J(), ["prevent"])),
          key: r.value.id || c.value + p.value
        }, [
          f("label", null, [
            _(m(e.t("عنوان", "Title")), 1),
            me(f("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": V[3] || (V[3] = ($) => r.value.title = $),
              dir: "auto"
            }, null, 512), [
              [Ie, r.value.title]
            ])
          ]),
          t ? (d(), v(z, { key: 0 }, [
            f("label", null, [
              _(m(e.t("نوع مقصد", "Destination type")), 1),
              F(Be, null, {
                default: ae(() => [
                  me(f("select", {
                    name: "destination",
                    "onUpdate:modelValue": V[4] || (V[4] = ($) => r.value.kind = $),
                    onChange: V[5] || (V[5] = ($) => {
                      r.value.target = "", r.value.auto = !1;
                    })
                  }, [
                    (d(), v(z, null, se(n, ($, le) => f("option", { value: le }, m($), 9, zm)), 64))
                  ], 544), [
                    [Je, r.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            r.value.kind === "link" ? (d(), v("label", Hm, [
              _(m(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              me(f("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": V[6] || (V[6] = ($) => r.value.target = $),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Ie, r.value.target]
              ])
            ])) : M("", !0)
          ], 64)) : (d(), v(z, { key: 1 }, [
            f("label", null, [
              _(m(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              me(f("input", {
                name: "slug",
                "onUpdate:modelValue": V[7] || (V[7] = ($) => r.value.slug = $),
                dir: "auto"
              }, null, 512), [
                [Ie, r.value.slug]
              ])
            ]),
            c.value === "banner" ? (d(), v("label", Km, [
              _(m(e.t("پیوند بنر", "Banner URL")), 1),
              me(f("input", {
                dir: "ltr",
                "onUpdate:modelValue": V[8] || (V[8] = ($) => r.value.link = $)
              }, null, 512), [
                [Ie, r.value.link]
              ])
            ])) : (d(), v(z, { key: 1 }, [
              f("label", null, [
                _(m(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                me(f("textarea", {
                  "onUpdate:modelValue": V[9] || (V[9] = ($) => r.value.summary = $),
                  rows: "2"
                }, null, 512), [
                  [Ie, r.value.summary]
                ])
              ]),
              f("label", null, [
                _(m(e.t("متن", "Body")), 1),
                me(f("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": V[10] || (V[10] = ($) => r.value.body = $),
                  rows: "6"
                }, null, 512), [
                  [Ie, r.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (d(), v(z, { key: 2 }, [
              f("label", null, [
                _(m(e.t("نویسنده", "Author")), 1),
                me(f("input", {
                  "onUpdate:modelValue": V[11] || (V[11] = ($) => r.value.author = $)
                }, null, 512), [
                  [Ie, r.value.author]
                ])
              ]),
              f("label", null, [
                _(m(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                me(f("input", {
                  "onUpdate:modelValue": V[12] || (V[12] = ($) => T.value = $)
                }, null, 512), [
                  [Ie, T.value]
                ])
              ])
            ], 64)) : M("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (d(), fe(Gt, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": V[13] || (V[13] = ($) => r.value.parent = $),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...A.value.map(($) => ({ label: $.label, value: $.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : M("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (d(), v(z, { key: 3 }, [
            f("div", Wm, [
              me(f("input", {
                "onUpdate:modelValue": V[14] || (V[14] = ($) => b.value = $),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: V[15] || (V[15] = Qt(Se(($) => X(ce), ["prevent"]), ["enter"]))
              }, null, 40, Jm), [
                [Ie, b.value]
              ]),
              f("button", {
                type: "button",
                class: "link",
                onClick: V[16] || (V[16] = ($) => X(ce))
              }, m(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? M("", !0) : (d(), fe(Gt, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": V[17] || (V[17] = ($) => r.value.products = $),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: G("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : M("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (d(), v(z, { key: 4 }, [
            F(Gt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": V[18] || (V[18] = ($) => r.value.target = $),
              options: G(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (d(), v("label", Gm, [
              me(f("input", {
                type: "checkbox",
                "onUpdate:modelValue": V[19] || (V[19] = ($) => r.value.auto = $)
              }, null, 512), [
                [Sn, r.value.auto]
              ]),
              _(m(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : M("", !0)
          ], 64)) : M("", !0),
          !t && c.value === "collection" ? (d(), v(z, { key: 5 }, [
            (d(), v(z, null, se(["category", "brand"], ($) => f("label", null, [
              _(m($ === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              F(Be, null, {
                default: ae(() => [
                  me(f("select", {
                    "onUpdate:modelValue": (le) => r.value[$] = le
                  }, [
                    V[26] || (V[26] = f("option", { value: "" }, "—", -1)),
                    (d(!0), v(z, null, se(G($), (le) => (d(), v("option", {
                      value: le.value
                    }, m(le.label), 9, Ym))), 256))
                  ], 8, Xm), [
                    [Je, r.value[$]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            f("label", null, [
              _(m(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              me(f("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": V[20] || (V[20] = ($) => r.value.maxPrice = $)
              }, null, 512), [
                [
                  Ie,
                  r.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : M("", !0),
          (d(!0), v(z, null, se(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], ($) => (d(), v("div", Zm, [
            r.value[$] ? (d(), v("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[$] + "?thumb=1",
              alt: ""
            }, null, 8, Qm)) : M("", !0),
            F(Tn, {
              t: e.t,
              label: $ === "icon" ? e.t("انتخاب آیکون", "Pick icon") : $ === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (le) => r.value[$] = le
            }, null, 8, ["t", "label", "onPick"]),
            r.value[$] ? (d(), v("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (le) => r.value[$] = ""
            }, m(e.t("برداشتن", "Remove")), 9, _m)) : M("", !0)
          ]))), 256)),
          f("label", null, [
            _(m(e.t("ترتیب", "Position")), 1),
            me(f("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": V[21] || (V[21] = ($) => r.value.position = $),
              required: ""
            }, null, 512), [
              [
                Ie,
                r.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? M("", !0) : (d(), v("details", eh, [
            f("summary", null, m(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (d(), v(z, null, se(q, ($, le) => f("div", th, [
              F(Vn, {
                modelValue: S.value[le],
                "onUpdate:modelValue": (we) => S.value[le] = we,
                label: $,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              me(f("input", {
                type: "time",
                "onUpdate:modelValue": (we) => j.value[le] = we,
                "aria-label": $
              }, null, 8, lh), [
                [Ie, j.value[le]]
              ])
            ])), 64))
          ])),
          f("label", nh, [
            me(f("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": V[22] || (V[22] = ($) => r.value.published = $)
            }, null, 512), [
              [Sn, r.value.published]
            ]),
            _(m(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          f("button", { disabled: h.value }, m(e.t("ذخیره تغییرها", "Save entry")), 9, ah),
          !t && r.value.id && r.value.published && c.value !== "banner" ? (d(), v("a", {
            key: 7,
            href: de(r.value),
            target: "_blank",
            rel: "noopener"
          }, m(e.t("مشاهده در فروشگاه", "Open storefront")), 9, ih)) : M("", !0),
          r.value.id ? (d(), v("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: h.value,
            onClick: V[23] || (V[23] = ($) => J(!0))
          }, m(e.t("حذف مورد", "Delete entry")), 9, sh)) : M("", !0),
          f("p", oh, m(h.value ? e.t("در حال دریافت…", "Loading…") : y.value), 1)
        ], 32))
      ])
    ], 40, Mm));
  }
}), uh = (e) => () => ie(ro, { t: e, module: "content" }), rh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: uh
}, Symbol.toStringTag, { value: "Module" })), dh = ot("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), ch = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dh
}, Symbol.toStringTag, { value: "Module" })), fh = ot("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), vh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fh
}, Symbol.toStringTag, { value: "Module" })), mh = ot("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), hh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mh
}, Symbol.toStringTag, { value: "Module" })), ph = ot("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), gh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ph
}, Symbol.toStringTag, { value: "Module" })), yh = (e) => {
  const t = E(!1);
  return () => ie("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ie("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ie(uo, { t: e }) : null
  ]);
}, bh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yh
}, Symbol.toStringTag, { value: "Module" })), kh = ot("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), wh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: kh
}, Symbol.toStringTag, { value: "Module" })), Ch = (e) => () => ie(Wa, { t: e, depth: 0, anchor: "locations" }), $h = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ch
}, Symbol.toStringTag, { value: "Module" })), Sh = ot("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), xh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Sh
}, Symbol.toStringTag, { value: "Module" })), Vh = (e) => () => ie(ro, { t: e, module: "navigation" }), Th = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vh
}, Symbol.toStringTag, { value: "Module" })), Ph = ot("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Ih = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ph
}, Symbol.toStringTag, { value: "Module" })), Eh = ot("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), Oh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Eh
}, Symbol.toStringTag, { value: "Module" })), Ah = ot("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Uh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ah
}, Symbol.toStringTag, { value: "Module" })), Mh = { class: "place-actions" }, Rh = {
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
    ], o = new Set((g = (y = document.querySelector("#app")) == null ? void 0 : y.dataset.pages) == null ? void 0 : g.split(/\s+/)), u = E({}), r = E({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function c(b, T) {
      location.hash = T + "?item=" + encodeURIComponent(b.id);
    }
    async function p(b) {
      var j, q;
      const T = b.filter((x) => !(x.id in u.value)).map((x) => x.id);
      if (o.has("popular") && T.length) {
        for (const x of T) u.value[x] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(T.map((x) => ["item", x]))).then((x) => x.ok ? x.json() : null).then((x) => {
          if (x != null && x.counts) for (const B of T) u.value[B] = x.counts[B] ?? 0;
        }).catch(() => {
        });
      }
      const S = new URLSearchParams();
      for (const x of b) !x.photo && !(x.id in r.value) && (r.value[x.id] = null, S.append("preview", x.id));
      if (S.size)
        try {
          const x = await fetch("/api/v1/catalog/variants?" + S);
          if (!x.ok) throw Error();
          for (const B of (await x.json()).rows) r.value[B.item.id] = ((q = (j = B.images) == null ? void 0 : j[0]) == null ? void 0 : q.url) || null;
        } catch {
        }
    }
    const h = ue(() => t.rows.map((b) => {
      var T, S;
      return {
        likes: u.value[b.item.id] ?? "—",
        id: b.item.id,
        title: b.item.title,
        code: b.item.code,
        price: b.price / (i ? 10 : 1),
        stock: b.item.totalInventory,
        barcode: b.item.barcode,
        photo: ((S = (T = b.images) == null ? void 0 : T[0]) == null ? void 0 : S.url) || r.value[b.item.id],
        state: b.item.isActive ? b.item.isSellable ? b.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: b
      };
    }));
    return (b, T) => (d(), fe(Ql, {
      "action-width": 198,
      onVisible: p,
      rows: h.value,
      columns: s,
      locale: te(n),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards", "list"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: ae(() => [
        F(qe, {
          class: "add-action",
          onClick: T[0] || (T[0] = (S) => l())
        }, {
          default: ae(() => [
            _(m(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": ae(({ row: S }) => [
        f("span", {
          class: Fe(["state-chip", S.source.item.isActive && S.source.item.isSellable && S.stock > 0 ? "success" : "warning"])
        }, m(S.state), 3)
      ]),
      "cell-price": ae(({ value: S }) => [
        _(m(te(a).format(S)), 1)
      ]),
      "cell-stock": ae(({ value: S }) => [
        _(m(te(a).format(S)), 1)
      ]),
      actions: ae(({ row: S }) => [
        f("div", Mh, [
          te(o).has("ratings") ? (d(), fe(ht, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (j) => c(S, "ratings")
          }, null, 8, ["label", "onClick"])) : M("", !0),
          te(o).has("reviews") ? (d(), fe(ht, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (j) => c(S, "reviews")
          }, null, 8, ["label", "onClick"])) : M("", !0),
          F(ht, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + S.title,
            onClick: (j) => b.$emit("edit", S.source)
          }, null, 8, ["label", "onClick"]),
          F(ht, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + S.title,
            onClick: (j) => b.$emit("remove", S.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function jh(e) {
  const t = E(""), l = E(), n = E([]), a = E([]), i = E(), s = E(""), o = E(!1);
  async function u(y) {
    if (!(o.value || !await Lt(e("این قلم حذف شود؟ ", "Delete this item? ") + y.item.title + " · " + y.item.code))) {
      o.value = !0;
      try {
        const g = await fetch("/v1/api/Item/" + encodeURIComponent(y.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!g.ok) {
          s.value = g.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
          return;
        }
        await r(), s.value = e("قلم حذف شد.", "Item deleted.");
      } catch {
        s.value = e("فهرست را دوباره بررسی کنید.", "Reload to verify.");
      } finally {
        o.value = !1;
      }
    }
  }
  async function r() {
    const y = await fetch("/api/v1/catalog/variants");
    if (!y.ok) throw Error();
    const g = await y.json();
    n.value = g.rows, a.value = g.units;
  }
  function c() {
    var g;
    const y = location.hash.slice(1);
    if (y === "products" && (i.value = void 0), y.startsWith("products-edit-")) {
      i.value = n.value.find((T) => T.item.id === y.slice(14)), l.value = void 0, t.value = "";
      const b = i.value;
      b && !((g = b.images) != null && g.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(b.item.id)).then((T) => T.json()).then((T) => {
        var S, j, q;
        i.value === b && (t.value = ((q = (j = (S = T.rows[0]) == null ? void 0 : S.images) == null ? void 0 : j[0]) == null ? void 0 : q.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", c), window.addEventListener("product-created", async () => {
    try {
      await r(), s.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      s.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), r().then(c).catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function p(y) {
    y.preventDefault();
    const g = i.value;
    if (!g || o.value) return;
    const b = new FormData(y.target), T = (j) => b.get(j) === "" ? null : Number(b.get(j)), S = {
      Media: l.value,
      Revision: g.revision,
      Code: b.get("code"),
      Barcode: b.get("barcode") || null,
      IsActive: b.has("active"),
      IsSellable: b.has("sellable"),
      Price: T("price"),
      Stock: T("stock"),
      TaxRate: T("tax"),
      DutyRate: T("duty"),
      PrimaryUnitId: b.get("primary") || null,
      SecondaryUnitId: b.get("secondary") || null,
      UnitsRatio: T("ratio"),
      ConsumerFee: T("consumerFee"),
      Weight: T("weight"),
      Volume: T("volume")
    };
    o.value = !0;
    try {
      const j = await fetch("/api/v1/catalog/variants/" + g.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(S) });
      if (j.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!j.ok) throw Error();
      await r(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function h(y) {
    var j, q;
    const g = y.item, b = (x, B, X, Y = "number", ce = {}) => ie("label", [x, ie("input", { type: Y, name: B, value: X, dir: "ltr", min: 0, step: "any", ...ce })]), T = (x, B, X) => ie("label", [x, ie(Be, {}, () => ie("select", { name: B, value: (X == null ? void 0 : X.id) || "" }, [ie("option", { value: "" }, "—"), ...a.value.map((Y) => ie("option", { value: Y.id }, Y.title))]))]), S = (x, B, X) => ie("label", { class: "check" }, [ie("input", { type: "checkbox", name: x, checked: X }), B]);
    return ie("form", { key: g.id, onSubmit: p }, [
      ie("h2", g.title),
      t.value && !((j = l.value) != null && j.length) ? ie("img", { src: t.value, alt: g.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ie("div", { class: "gallery" }, (l.value ?? ((q = y.images) == null ? void 0 : q.map((x) => x.url)) ?? []).map((x, B, X) => ie("div", { key: x }, [
        ie("img", { src: x, alt: g.title, width: 72, height: 72 }),
        ie("button", { type: "button", class: "link", disabled: B === 0, onClick: () => l.value = [x, ...X.filter((Y) => Y !== x)] }, e("تصویر اصلی", "Cover")),
        ie("button", { type: "button", class: "link", onClick: () => l.value = X.filter((Y) => Y !== x) }, e("برداشتن", "Remove"))
      ]))),
      ie(Tn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (x) => {
        var X;
        const B = l.value ?? ((X = y.images) == null ? void 0 : X.map((Y) => Y.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...B, "/media/library/" + x]));
      } }),
      ie("div", { class: "pair" }, [b(e("کد کالا", "SKU"), "code", g.code, "text", { required: !0 }), b(e("بارکد", "Barcode"), "barcode", g.barcode, "text")]),
      ie("div", { class: "pair" }, [b(e("قیمت به ریال", "Price in IRR"), "price", y.price, "number", { required: !0, min: 1, step: 1 }), b(e("موجودی", "Stock"), "stock", g.totalInventory, "number", { required: !0, step: 1 })]),
      ie("div", { class: "pair" }, [T(e("واحد اصلی", "Primary unit"), "primary", g.primaryUnit), T(e("واحد دوم", "Secondary unit"), "secondary", g.secondaryUnit)]),
      ie("div", { class: "pair" }, [b(e("وزن", "Weight"), "weight", g.weight), b(e("حجم", "Volume"), "volume", g.volume)]),
      b(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", g.consumerFee),
      b(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", g.unitsRatio),
      ie("div", { class: "pair" }, [b(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", g.taxRate), b(e("نرخ عوارض", "Duty rate"), "duty", g.dutyRate)]),
      ie("div", { class: "pair" }, [S("active", e("فعال", "Active"), g.isActive), S("sellable", e("قابل فروش", "Sellable"), g.isSellable)]),
      ie("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ie("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ie("section", { id: "products" }, [
    s.value ? ie("p", { role: "status" }, s.value) : null,
    i.value ? h(i.value) : ie(Rh, { rows: n.value, t: e, onRemove: u, onEdit: (y) => {
      s.value = "", location.hash = "products-edit-" + y.item.id;
    } })
  ]);
}
const Nh = "after", Dh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jh,
  placement: Nh
}, Symbol.toStringTag, { value: "Module" })), qh = (e) => () => ie(Wa, { t: e, depth: 1, anchor: "provinces" }), Lh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: qh
}, Symbol.toStringTag, { value: "Module" })), Fh = { id: "ratings" }, Bh = ["disabled"], zh = { role: "status" }, Hh = {
  key: 0,
  class: "subject-heading"
}, Kh = ["src"], Wh = { href: "#products" }, Jh = { key: 1 }, Gh = {
  key: 0,
  class: "moderation"
}, Xh = { class: "stars" }, Yh = /* @__PURE__ */ _t({
  __name: "Ratings",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = E([]), l = E(!1), n = E(""), a = E(""), i = E({ title: "", image: "" });
    async function s() {
      var p, h, y;
      const [u, r] = location.hash.slice(1).split("?");
      if (u !== "ratings") return;
      const c = new URLSearchParams(r).get("item") || "";
      if (a.value = c, i.value = { title: "", image: "" }, o(), c) try {
        const g = await fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(c));
        if (!g.ok) return;
        const b = (p = (await g.json()).rows) == null ? void 0 : p.find((T) => T.item.id === c);
        b && c === a.value && (i.value = { title: b.item.title, image: (y = (h = b.images) == null ? void 0 : h[0]) == null ? void 0 : y.url });
      } catch {
      }
    }
    ft(() => {
      window.addEventListener("hashchange", s), s();
    }), zt(() => window.removeEventListener("hashchange", s));
    async function o(u = "", r = !1) {
      if (l.value && u) return;
      const c = a.value;
      l.value = !0, n.value = "";
      try {
        const p = "/checkout/api/ratings/pending";
        if (u && !(await fetch(p + "/" + u, {
          method: "PUT",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: JSON.stringify({ approve: r })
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
    return (u, r) => (d(), v("section", Fh, [
      f("h2", null, m(e.t("بررسی امتیازها", "Rating moderation")), 1),
      f("button", {
        disabled: l.value,
        onClick: r[0] || (r[0] = (c) => o())
      }, m(e.t("دریافت امتیازها", "Load pending ratings")), 9, Bh),
      f("p", zh, m(n.value), 1),
      a.value ? (d(), v("div", Hh, [
        i.value.image ? (d(), v("img", {
          key: 0,
          src: i.value.image,
          alt: "",
          width: "58",
          height: "58"
        }, null, 8, Kh)) : M("", !0),
        f("strong", null, m(i.value.title), 1),
        f("a", Wh, m(e.t("بازگشت به کالاها", "Products")), 1)
      ])) : M("", !0),
      a.value && !l.value && t.value.length && !t.value.some((c) => c.kind === "product" && c.key === a.value) ? (d(), v("p", Jh, m(e.t("موردی در صف این کالا نیست.", "No pending entries for this product.")), 1)) : M("", !0),
      (d(!0), v(z, null, se(t.value, (c, p) => (d(), v(z, {
        key: c.id
      }, [
        !a.value || c.kind === "product" && c.key === a.value ? (d(), v("article", Gh, [
          f("div", null, [
            f("strong", null, m(i.value.title || (c.kind === "seller" ? e.t("فروشگاه", "Store") : c.key)), 1),
            f("p", Xh, m("★".repeat(c.stars)), 1)
          ]),
          F(ht, {
            icon: "badge-check",
            tone: "success",
            label: e.t("انتشار", "Publish"),
            disabled: l.value,
            onClick: (h) => o(c.id, !0)
          }, null, 8, ["label", "disabled", "onClick"]),
          F(ht, {
            icon: "trash",
            tone: "danger",
            label: e.t("رد", "Decline"),
            disabled: l.value,
            onClick: (h) => o(c.id, !1)
          }, null, 8, ["label", "disabled", "onClick"])
        ])) : M("", !0)
      ], 64))), 128))
    ]));
  }
}), Zh = (e) => () => ie(Yh, { t: e }), Qh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zh
}, Symbol.toStringTag, { value: "Module" })), _h = ot("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), ep = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _h
}, Symbol.toStringTag, { value: "Module" })), tp = { id: "reviews" }, lp = ["disabled"], np = { role: "status" }, ap = {
  key: 0,
  class: "subject-heading"
}, ip = ["src"], sp = { href: "#products" }, op = { key: 1 }, up = {
  key: 0,
  class: "moderation"
}, rp = { dir: "auto" }, dp = ["onUpdate:modelValue", "aria-label", "placeholder"], cp = /* @__PURE__ */ _t({
  __name: "Reviews",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = E({}), l = E([]), n = E([]), a = E(!1), i = E(""), s = E(""), o = E({ title: "", image: "" });
    async function u() {
      var y, g, b;
      const [c, p] = location.hash.slice(1).split("?");
      if (c !== "reviews") return;
      const h = new URLSearchParams(p).get("item") || "";
      if (s.value = h, o.value = { title: "", image: "" }, r(), h) try {
        const T = await fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(h));
        if (!T.ok) return;
        const S = (y = (await T.json()).rows) == null ? void 0 : y.find((j) => j.item.id === h);
        S && h === s.value && (o.value = { title: S.item.title, image: (b = (g = S.images) == null ? void 0 : g[0]) == null ? void 0 : b.url });
      } catch {
      }
    }
    ft(() => {
      window.addEventListener("hashchange", u), u();
    }), zt(() => window.removeEventListener("hashchange", u));
    async function r(c = "", p = !1) {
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
    return (c, p) => (d(), v("section", tp, [
      f("h2", null, m(e.t("بررسی دیدگاه‌ها", "Review moderation")), 1),
      f("button", {
        disabled: a.value,
        onClick: p[0] || (p[0] = (h) => r())
      }, m(e.t("دریافت دیدگاه‌ها", "Load pending reviews")), 9, lp),
      f("p", np, m(i.value), 1),
      s.value ? (d(), v("div", ap, [
        o.value.image ? (d(), v("img", {
          key: 0,
          src: o.value.image,
          alt: "",
          width: "58",
          height: "58"
        }, null, 8, ip)) : M("", !0),
        f("strong", null, m(o.value.title), 1),
        f("a", sp, m(e.t("بازگشت به کالاها", "Products")), 1)
      ])) : M("", !0),
      s.value && !a.value && l.value.length && !l.value.some((h) => h.item === s.value) ? (d(), v("p", op, m(e.t("موردی در صف این کالا نیست.", "No pending entries for this product.")), 1)) : M("", !0),
      (d(!0), v(z, null, se(l.value, (h, y) => {
        var g;
        return d(), v(z, {
          key: h.id
        }, [
          !s.value || h.item === s.value ? (d(), v("article", up, [
            f("div", null, [
              f("strong", null, m((g = n.value[y]) == null ? void 0 : g.name), 1),
              f("p", null, m(h.author || e.t("مشتری", "Customer")), 1),
              f("blockquote", rp, m(h.text), 1),
              me(f("textarea", {
                "onUpdate:modelValue": (b) => t.value[h.id] = b,
                maxlength: "1000",
                "aria-label": e.t("پاسخ فروشگاه", "Store reply"),
                placeholder: e.t("پاسخ اختیاری همراه با انتشار", "Optional reply on approval")
              }, null, 8, dp), [
                [Ie, t.value[h.id]]
              ])
            ]),
            F(ht, {
              icon: "badge-check",
              tone: "success",
              label: e.t("انتشار", "Publish"),
              disabled: a.value,
              onClick: (b) => r(h.id, !0)
            }, null, 8, ["label", "disabled", "onClick"]),
            F(ht, {
              icon: "trash",
              tone: "danger",
              label: e.t("رد", "Decline"),
              disabled: a.value,
              onClick: (b) => r(h.id, !1)
            }, null, 8, ["label", "disabled", "onClick"])
          ])) : M("", !0)
        ], 64);
      }), 128))
    ]));
  }
}), fp = (e) => () => ie(cp, { t: e }), vp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fp
}, Symbol.toStringTag, { value: "Module" })), mp = ot("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), hp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mp
}, Symbol.toStringTag, { value: "Module" })), pp = { class: "term-tree" }, gp = ["aria-expanded", "disabled", "aria-label", "onClick"], yp = ["aria-pressed", "onClick"], bp = { key: 0 }, kp = { key: 0 }, wp = {
  __name: "TermTree",
  props: ["nodes", "selected", "t"],
  emits: ["pick"],
  setup(e) {
    const t = e, l = E(""), n = E(/* @__PURE__ */ new Set()), a = ue(() => {
      const s = dt(l.value);
      function o(u, r) {
        return u.flatMap((c) => {
          const p = c.children || [], h = !!s || !n.value.has(c.id), y = h ? o(p, r + 1) : [];
          return s && !dt(c.name).includes(s) && !y.length ? [] : [{ ...c, depth: r, open: h, count: p.length }, ...y];
        });
      }
      return o(t.nodes, 0);
    });
    function i(s) {
      n.value.delete(s) || n.value.add(s);
    }
    return (s, o) => (d(), v("div", pp, [
      F(io, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (u) => l.value = u),
        label: e.t("جست‌وجوی عنوان", "Search by name")
      }, {
        default: ae(() => [
          F(et, { name: "search" })
        ]),
        _: 1
      }, 8, ["modelValue", "label"]),
      f("ul", null, [
        (d(!0), v(z, null, se(a.value, (u) => (d(), v("li", {
          key: u.id,
          style: Wt({ paddingInlineStart: Math.min(u.depth, 8) * 14 + "px" })
        }, [
          u.count ? (d(), v("button", {
            key: 0,
            type: "button",
            "aria-expanded": u.open,
            disabled: !!l.value,
            "aria-label": e.t("زیرشاخه‌های ", "Children of ") + u.name,
            onClick: (r) => i(u.id)
          }, [
            F(et, {
              name: u.open ? "chevron-down" : "chevron-left"
            }, null, 8, ["name"])
          ], 8, gp)) : (d(), fe(et, {
            key: 1,
            name: "tags",
            size: 15
          })),
          f("button", {
            type: "button",
            class: "tax-entry",
            "aria-pressed": u.id === e.selected,
            onClick: (r) => s.$emit("pick", u.id)
          }, [
            _(m(u.name), 1),
            u.count ? (d(), v("small", bp, m(u.count.toLocaleString("fa")), 1)) : M("", !0)
          ], 8, yp)
        ], 4))), 128))
      ]),
      a.value.length ? M("", !0) : (d(), v("p", kp, m(e.t("موردی پیدا نشد.", "No matches.")), 1))
    ]));
  }
}, Cp = ["disabled", "aria-pressed", "onClick"], $p = {
  key: 0,
  role: "alert"
}, Sp = {
  key: 1,
  role: "status"
}, xp = ["inert"], Vp = { key: 0 }, Tp = { value: "" }, Pp = ["disabled", "value"], Ip = {
  key: 1,
  class: "pair"
}, Ep = {
  key: 0,
  class: "tax-asset"
}, Op = {
  key: 1,
  class: "tax-asset"
}, Ap = ["value"], Up = { key: 0 }, Mp = { key: 1 }, Rp = ["aria-pressed", "onClick"], jp = { key: 0 }, Np = ["value"], Dp = { key: 0 }, qp = { key: 1 }, Lp = ["value"], Fp = ["onUpdate:modelValue"], Bp = ["value"], zp = ["onUpdate:modelValue", "inputmode"], Hp = /* @__PURE__ */ _t({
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
    ], n = E("category"), a = E([]), i = E([]), s = E(), o = E(""), u = E(!1), r = E(""), c = E(""), p = E(!1), h = E([]), y = E(), g = E(), b = E(""), T = E(""), S = ue(() => {
      const G = [];
      function J(de, k) {
        for (const V of de) {
          const $ = k + V.name;
          G.push({ id: V.id, name: $ }), J(V.children || [], $ + " / ");
        }
      }
      return J(i.value, ""), G;
    }), j = ue(() => a.value.filter((G) => G.kind === "brand")), q = ue(() => a.value.filter((G) => G.kind === "attribute")), x = ue(
      () => n.value === "category" ? S.value : n.value === "brand" ? j.value : q.value
    );
    async function B(G, J = "GET", de) {
      const k = await fetch("/api/v1/catalog/" + G, {
        method: J,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(de),
        cache: "no-store"
      });
      if (!k.ok) throw k.status;
      if (k.status !== 204) return k.json();
    }
    async function X(G) {
      if (!u.value) {
        u.value = !0, r.value = "", c.value = "";
        try {
          await G();
        } catch (J) {
          c.value = J === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : J === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : J === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          u.value = !1;
        }
      }
    }
    async function Y() {
      const G = await B("taxonomy");
      a.value = G.terms, i.value = G.tree, p.value = !0;
    }
    function ce(G = "") {
      var de;
      const J = a.value.find((k) => k.id === G);
      s.value = J ? { ...J, parent: J.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((de = J == null ? void 0 : J.options) == null ? void 0 : de.join(`
`)) || "";
    }
    function pe(G) {
      X(async () => {
        n.value = G, s.value = void 0, y.value = void 0, g.value = void 0, await Y(), G === "group" && await R("");
      });
    }
    function ne() {
      X(async () => {
        const G = { ...s.value };
        G.kind === "attribute" && (G.options = G.type === "choice" ? o.value.split(/\r?\n/).map((J) => J.trim()).filter(Boolean) : []), await B(G.id ? "terms/" + G.id : "terms", G.id ? "PUT" : "POST", G), s.value = void 0, await Y(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function ve() {
      const G = s.value;
      await Lt(e.t("حذف شود؟ ", "Delete? ") + G.name) && X(async () => {
        await B("terms/" + G.id, "DELETE", { revision: G.revision }), s.value = void 0, await Y(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function R(G) {
      const J = await B(
        "groups?" + (G ? "after=" + G + "&" : "") + "q=" + encodeURIComponent(b.value)
      );
      h.value = J, T.value = G, y.value = void 0, g.value = void 0;
    }
    function A(G) {
      X(async () => {
        const J = await B("groups/" + G.id);
        y.value = G, g.value = J;
      });
    }
    function N() {
      X(async () => {
        const G = g.value, J = Object.fromEntries(
          Object.entries(G.values).filter(([, de]) => de == null ? void 0 : de.trim())
        );
        await B("groups/" + y.value.id, "PUT", {
          ...G,
          values: J,
          primary: G.categories.length === 1 ? G.categories[0] : G.categories.length ? G.primary : ""
        }), G.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (G, J) => {
      var de;
      return d(), v("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: J[18] || (J[18] = (k) => {
          k.target.open && !p.value && pe("category");
        })
      }, [
        f("summary", null, m(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        f("nav", null, [
          (d(), v(z, null, se(t, ([k, V]) => f("button", {
            key: k,
            type: "button",
            disabled: u.value,
            "aria-pressed": n.value === k,
            onClick: ($) => pe(k)
          }, m(V), 9, Cp)), 64))
        ]),
        c.value ? (d(), v("p", $p, m(c.value), 1)) : M("", !0),
        r.value ? (d(), v("p", Sp, m(r.value), 1)) : M("", !0),
        p.value ? (d(), v("div", {
          key: 2,
          class: "tax-grid",
          inert: u.value
        }, [
          n.value !== "group" ? (d(), v(z, { key: 0 }, [
            f("div", null, [
              f("button", {
                type: "button",
                class: "add-action",
                onClick: J[0] || (J[0] = (k) => ce())
              }, m(e.t("افزودن", "Add")), 1),
              (d(), fe(wp, {
                key: n.value,
                nodes: n.value === "category" ? i.value : x.value,
                selected: (de = s.value) == null ? void 0 : de.id,
                t: e.t,
                onPick: ce
              }, null, 8, ["nodes", "selected", "t"]))
            ]),
            s.value ? (d(), v("form", {
              key: s.value.id,
              onSubmit: Se(ne, ["prevent"])
            }, [
              F(Ne, {
                modelValue: s.value.name,
                "onUpdate:modelValue": J[1] || (J[1] = (k) => s.value.name = k),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              F(Ne, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": J[2] || (J[2] = (k) => s.value.slug = k),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              F(Ne, {
                modelValue: s.value.position,
                "onUpdate:modelValue": J[3] || (J[3] = (k) => s.value.position = k),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (d(), v("label", Vp, [
                _(m(e.t("والد", "Parent")), 1),
                F(Be, null, {
                  default: ae(() => [
                    me(f("select", {
                      "onUpdate:modelValue": J[4] || (J[4] = (k) => s.value.parent = k)
                    }, [
                      f("option", Tp, m(e.t("ریشه", "Root")), 1),
                      (d(!0), v(z, null, se(S.value, (k) => (d(), v("option", {
                        key: k.id,
                        disabled: k.id === s.value.id,
                        value: k.id
                      }, m(k.name), 9, Pp))), 128))
                    ], 512), [
                      [Je, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : M("", !0),
              n.value !== "attribute" ? (d(), v("div", Ip, [
                F(Ne, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": J[5] || (J[5] = (k) => s.value.image = k),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                F(Ne, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": J[6] || (J[6] = (k) => s.value.icon = k),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                F(Tn, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: J[7] || (J[7] = (k) => {
                    s.value && (s.value.image = k);
                  })
                }, null, 8, ["t", "label"]),
                F(Tn, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: J[8] || (J[8] = (k) => {
                    s.value && (s.value.icon = k);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (d(), v("small", Ep, "media/taxonomy/" + m(s.value.image) + ".webp", 1)) : M("", !0),
                s.value.icon ? (d(), v("small", Op, "media/icons/" + m(s.value.icon) + ".webp", 1)) : M("", !0)
              ])) : (d(), v(z, { key: 2 }, [
                f("label", null, [
                  _(m(e.t("نوع مقدار", "Value type")), 1),
                  F(Be, null, {
                    default: ae(() => [
                      me(f("select", {
                        "onUpdate:modelValue": J[9] || (J[9] = (k) => s.value.type = k)
                      }, [
                        (d(), v(z, null, se(l, ([k, V]) => f("option", {
                          key: k,
                          value: k
                        }, m(V), 9, Ap)), 64))
                      ], 512), [
                        [Je, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (d(), v("label", Up, [
                  _(m(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  me(f("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": J[10] || (J[10] = (k) => o.value = k)
                  }, null, 512), [
                    [Ie, o.value]
                  ])
                ])) : M("", !0)
              ], 64)),
              f("button", null, m(e.t("ذخیره", "Save")), 1),
              s.value.id ? (d(), v("button", {
                key: 3,
                type: "button",
                class: "link",
                onClick: ve
              }, m(e.t("حذف", "Delete")), 1)) : M("", !0)
            ], 32)) : (d(), v("p", Mp, m(e.t(
              "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
              "Select an entry or create one."
            )), 1))
          ], 64)) : (d(), v(z, { key: 1 }, [
            f("div", null, [
              f("form", {
                class: "tax-search",
                onSubmit: J[12] || (J[12] = Se((k) => X(() => R("")), ["prevent"]))
              }, [
                F(Ne, {
                  modelValue: b.value,
                  "onUpdate:modelValue": J[11] || (J[11] = (k) => b.value = k),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                f("button", null, m(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              f("ul", null, [
                (d(!0), v(z, null, se(h.value, (k) => {
                  var V;
                  return d(), v("li", {
                    key: k.id
                  }, [
                    f("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": k.id === ((V = y.value) == null ? void 0 : V.id),
                      onClick: ($) => A(k)
                    }, m(k.name) + " · " + m(k.id), 9, Rp)
                  ]);
                }), 128))
              ]),
              h.value.length ? M("", !0) : (d(), v("p", jp, m(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              T.value ? (d(), v("button", {
                key: 1,
                class: "link",
                onClick: J[13] || (J[13] = (k) => X(() => R("")))
              }, m(e.t("از ابتدا", "First page")), 1)) : M("", !0),
              h.value.length === 50 ? (d(), v("button", {
                key: 2,
                onClick: J[14] || (J[14] = (k) => X(() => R(h.value.at(-1).id)))
              }, m(e.t("ادامه", "More")), 1)) : M("", !0)
            ]),
            g.value && y.value ? (d(), v("form", {
              key: 0,
              onSubmit: Se(N, ["prevent"])
            }, [
              f("h2", null, m(y.value.name), 1),
              f("label", null, [
                _(m(e.t("برند", "Brand")), 1),
                F(Be, null, {
                  default: ae(() => [
                    me(f("select", {
                      "onUpdate:modelValue": J[15] || (J[15] = (k) => g.value.brand = k)
                    }, [
                      J[19] || (J[19] = f("option", { value: "" }, "—", -1)),
                      (d(!0), v(z, null, se(j.value, (k) => (d(), v("option", {
                        key: k.id,
                        value: k.id
                      }, m(k.name), 9, Np))), 128))
                    ], 512), [
                      [Je, g.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              S.value.length ? (d(), v("fieldset", Dp, [
                f("legend", null, m(e.t("دسته‌ها", "Categories")), 1),
                (d(!0), v(z, null, se(S.value, (k) => (d(), fe(jt, {
                  key: k.id,
                  value: k.id,
                  modelValue: g.value.categories,
                  "onUpdate:modelValue": J[16] || (J[16] = (V) => g.value.categories = V)
                }, {
                  default: ae(() => [
                    _(m(k.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : M("", !0),
              g.value.categories.length > 1 ? (d(), v("label", qp, [
                _(m(e.t("دستهٔ اصلی", "Primary category")), 1),
                F(Be, null, {
                  default: ae(() => [
                    me(f("select", {
                      required: "",
                      "onUpdate:modelValue": J[17] || (J[17] = (k) => g.value.primary = k)
                    }, [
                      (d(!0), v(z, null, se(S.value.filter(
                        (k) => g.value.categories.includes(k.id)
                      ), (k) => (d(), v("option", {
                        key: k.id,
                        value: k.id
                      }, m(k.name), 9, Lp))), 128))
                    ], 512), [
                      [Je, g.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : M("", !0),
              (d(!0), v(z, null, se(q.value, (k) => (d(), v("label", {
                key: k.id
              }, [
                _(m(k.name) + " ", 1),
                k.type === "choice" || k.type === "boolean" ? (d(), fe(Be, { key: 0 }, {
                  default: ae(() => [
                    me(f("select", {
                      "onUpdate:modelValue": (V) => g.value.values[k.id] = V
                    }, [
                      J[20] || (J[20] = f("option", { value: "" }, "—", -1)),
                      (d(!0), v(z, null, se(k.type === "choice" ? k.options : ["true", "false"], (V) => (d(), v("option", {
                        key: V,
                        value: V
                      }, m(k.type === "boolean" ? V === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : V), 9, Bp))), 128))
                    ], 8, Fp), [
                      [Je, g.value.values[k.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : me((d(), v("input", {
                  key: 1,
                  "onUpdate:modelValue": (V) => g.value.values[k.id] = V,
                  inputmode: k.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, zp)), [
                  [Ie, g.value.values[k.id]]
                ])
              ]))), 128)),
              f("button", null, m(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : M("", !0)
          ], 64))
        ], 8, xp)) : M("", !0)
      ], 32);
    };
  }
}), Kp = (e) => () => ie(Hp, { t: e }), Wp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Kp
}, Symbol.toStringTag, { value: "Module" })), Jp = ot("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), Gp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Jp
}, Symbol.toStringTag, { value: "Module" })), Xp = { class: "home-editor" }, Yp = ["disabled"], Zp = ["onUpdate:modelValue"], Qp = ["onUpdate:modelValue"], _p = { key: 0 }, eg = ["onUpdate:modelValue", "required"], tg = { value: "" }, lg = ["value"], ng = ["value"], ag = ["disabled", "onClick"], ig = ["disabled", "onClick"], sg = ["onClick"], og = ["disabled", "onClick"], ug = ["onClick"], rg = ["value"], dg = ["disabled"], cg = { role: "status" }, fg = ["disabled"], Ni = "/api/v1/themes/home", vg = /* @__PURE__ */ _t({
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
    }, l = E(), n = E([]), a = E("banner"), i = E(""), s = E(!1);
    async function o() {
      s.value = !0;
      try {
        const [c, p] = await Promise.all([
          fetch(Ni),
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
    async function u() {
      s.value = !0;
      try {
        const c = await fetch(Ni, {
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
    function r(c, p) {
      const h = l.value.sections;
      h.splice(c + p, 0, h.splice(c, 1)[0]);
    }
    return ft(o), (c, p) => (d(), v("details", Xp, [
      f("summary", null, m(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      f("p", null, m(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (d(), v("form", {
        key: 0,
        onSubmit: Se(u, ["prevent"])
      }, [
        f("fieldset", { disabled: s.value }, [
          (d(!0), v(z, null, se(l.value.sections, (h, y) => (d(), v("div", {
            key: y,
            class: "section-row"
          }, [
            f("strong", null, m(y + 1) + " · " + m(t[h.kind]), 1),
            f("label", null, [
              _(m(e.t("عنوان دلخواه", "Heading")), 1),
              me(f("input", {
                "onUpdate:modelValue": (g) => h.heading = g,
                maxlength: "90"
              }, null, 8, Zp), [
                [Ie, h.heading]
              ])
            ]),
            f("label", null, [
              _(m(h.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              me(f("input", {
                type: "number",
                "onUpdate:modelValue": (g) => h.limit = g,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Qp), [
                [
                  Ie,
                  h.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(h.kind) ? (d(), v("label", _p, [
              _(m(e.t("منبع", "Source")) + " ", 1),
              F(Be, null, {
                default: ae(() => [
                  me(f("select", {
                    "onUpdate:modelValue": (g) => h.target = g,
                    required: h.kind === "showcase"
                  }, [
                    f("option", tg, m(h.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (d(!0), v(z, null, se(n.value.filter(
                      (g) => g.kind === (h.kind === "showcase" ? "collection" : h.kind)
                    ), (g) => (d(), v("option", {
                      key: g.id,
                      value: g.id
                    }, m(g.title), 9, lg))), 128)),
                    h.target && !n.value.some((g) => g.id === h.target) ? (d(), v("option", {
                      key: 0,
                      value: h.target,
                      disabled: ""
                    }, m(e.t("حذف شده", "Deleted")), 9, ng)) : M("", !0)
                  ], 8, eg), [
                    [Je, h.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : M("", !0),
            f("nav", null, [
              f("button", {
                class: "link",
                type: "button",
                disabled: !y,
                onClick: (g) => r(y, -1)
              }, m(e.t("بالاتر", "Up")), 9, ag),
              f("button", {
                class: "link",
                type: "button",
                disabled: y === l.value.sections.length - 1,
                onClick: (g) => r(y, 1)
              }, m(e.t("پایین‌تر", "Down")), 9, ig),
              h.kind !== "products" ? (d(), v(z, { key: 0 }, [
                f("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => h.hidden = !h.hidden
                }, m(h.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, sg),
                f("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (g) => l.value.sections.splice(y + 1, 0, { ...h })
                }, m(e.t("تکثیر", "Duplicate")), 9, og),
                f("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => l.value.sections.splice(y, 1)
                }, m(e.t("حذف", "Delete")), 9, ug)
              ], 64)) : M("", !0)
            ])
          ]))), 128)),
          f("label", null, [
            _(m(e.t("بخش جدید", "New section")), 1),
            F(Be, null, {
              default: ae(() => [
                me(f("select", {
                  "onUpdate:modelValue": p[0] || (p[0] = (h) => a.value = h)
                }, [
                  (d(!0), v(z, null, se(Object.keys(t).filter((h) => h !== "products"), (h) => (d(), v("option", {
                    key: h,
                    value: h
                  }, m(t[h]), 9, rg))), 128))
                ], 512), [
                  [Je, a.value]
                ])
              ]),
              _: 1
            })
          ]),
          f("nav", null, [
            f("button", {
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
            }, m(e.t("افزودن بخش", "Add section")), 9, dg),
            f("button", null, m(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Yp)
      ], 32)) : M("", !0),
      f("p", cg, m(i.value), 1),
      f("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, m(e.t("بازخوانی", "Reload")), 9, fg)
    ]));
  }
}), mg = { class: "theme-panel" }, hg = ["disabled"], pg = { role: "status" }, gg = { key: 0 }, yg = ["href"], bg = ["disabled"], kg = ["disabled", "onClick"], Di = "/api/v1/themes", wg = /* @__PURE__ */ _t({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = E(), l = E(!1), n = E(""), a = E(), i = ue(() => {
      var r;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((r = t.value) == null ? void 0 : r.themes) ?? []
      ];
    });
    async function s() {
      const r = await fetch(Di);
      if (!r.ok) throw Error();
      t.value = await r.json();
    }
    async function o(r, c) {
      var p;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (r !== void 0) {
            const h = await fetch(Di + r, {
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
    function u() {
      const r = a.value;
      r && o("", r);
    }
    return ft(() => o()), (r, c) => (d(), v("div", mg, [
      F(vg, { t: e.t }, null, 8, ["t"]),
      f("form", {
        onSubmit: Se(u, ["prevent"])
      }, [
        F(Kn, {
          modelValue: a.value,
          "onUpdate:modelValue": c[0] || (c[0] = (p) => a.value = p),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        f("button", {
          class: "add-action",
          disabled: l.value || !a.value
        }, m(e.t("نصب قالب", "Install theme")), 9, hg)
      ], 32),
      f("p", pg, m(n.value), 1),
      t.value ? (d(!0), v(z, { key: 0 }, se(i.value, (p) => (d(), v("div", {
        class: "theme-version",
        key: p.id
      }, [
        f("strong", null, [
          f("bdi", null, m(p.name), 1),
          c[3] || (c[3] = _()),
          f("bdi", null, m(p.version), 1)
        ]),
        t.value.active === p.id ? (d(), v("small", gg, m(e.t("فعال", "Active")), 1)) : M("", !0),
        f("a", {
          href: "/?theme_preview=" + p.id,
          target: "_blank",
          rel: "noopener"
        }, m(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, yg),
        t.value.previous === p.id ? (d(), v("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[1] || (c[1] = (h) => o("/rollback"))
        }, m(e.t("بازگشت به این نسخه", "Restore this version")), 9, bg)) : t.value.active !== p.id ? (d(), v("button", {
          key: 2,
          disabled: l.value,
          onClick: (h) => o("/" + p.id + "/activate")
        }, m(e.t("فعال‌سازی", "Activate")), 9, kg)) : M("", !0)
      ]))), 128)) : l.value ? M("", !0) : (d(), v("button", {
        key: 1,
        onClick: c[2] || (c[2] = (p) => o())
      }, m(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), Cg = (e) => {
  const t = E(!1);
  return () => ie("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ie("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ie(wg, { t: e }) : null
  ]);
}, $g = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Cg
}, Symbol.toStringTag, { value: "Module" })), Sg = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": lm, "./pages/cities.ts": um, "./pages/connections.ts": dm, "./pages/content.ts": rh, "./pages/coupons.ts": ch, "./pages/customers.ts": vh, "./pages/inventory.ts": hh, "./pages/invoices.ts": gh, "./pages/library.ts": bh, "./pages/licenses.ts": wh, "./pages/locations.ts": $h, "./pages/messages.ts": xh, "./pages/navigation.ts": Th, "./pages/orders.ts": Ih, "./pages/payments.ts": Oh, "./pages/popular.ts": Uh, "./pages/products.ts": Dh, "./pages/provinces.ts": Lh, "./pages/ratings.ts": Qh, "./pages/referrals.ts": ep, "./pages/reviews.ts": vp, "./pages/support.ts": hp, "./pages/taxonomy.ts": Wp, "./pages/team.ts": Gp, "./pages/themes.ts": $g });
function xg(e, t) {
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
  for (const u of e) {
    const r = Sg["./pages/" + u + ".ts"];
    if (!r) continue;
    const c = r.placement === "after" ? i : a, p = n[u];
    p && !l.includes("owner") && !l.includes(p[0] + ".write") ? c.push(ot(p[0], u, p[1], p[2], p[3])(t)) : c.push(r.default(t));
  }
  return { before: a, after: i };
}
const Vg = { class: "dash-title" }, Tg = {
  key: 0,
  href: "#orders"
}, Pg = { key: 0 }, Ig = { class: "metrics" }, Eg = ["href"], Og = { class: "plots" }, Ag = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, Ug = ["points"], Mg = ["cx", "cy"], Rg = { class: "ring" }, jg = { viewBox: "0 0 100 100" }, Ng = ["stroke-dasharray"], Dg = { class: "key" }, qg = { class: "latest" }, Lg = { href: "#orders" }, Fg = { key: 1 }, Bg = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = E(), n = E(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (y) => a.format(y / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), u = ue(() => {
      var y;
      return ((y = l.value) == null ? void 0 : y.items) || [];
    }), r = ue(() => u.value.filter((y) => y.closed).length), c = ue(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        e.t("مبلغ این صفحه", "Page total"),
        s(u.value.reduce((y, g) => y + (g.netPrice ?? g.price), 0))
      ],
      [
        "package",
        e.t("باز در این صفحه", "Open on page"),
        a.format(u.value.length - r.value)
      ],
      [
        "badge-check",
        e.t("بسته در این صفحه", "Closed on page"),
        a.format(r.value)
      ]
    ]), p = ue(() => {
      const y = u.value.slice().reverse().map((b) => b.netPrice ?? b.price), g = Math.max(1, ...y);
      return y.map((b, T) => [
        y.length === 1 ? 300 : 10 + 580 * T / (y.length - 1),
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
    }), (y, g) => (d(), v(z, null, [
      f("div", Vg, [
        f("div", null, [
          f("h1", null, m(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          f("small", null, m(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + m(te(t)), 1)
        ]),
        e.pages.has("orders") ? (d(), v("a", Tg, m(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : M("", !0)
      ]),
      n.value ? (d(), v("p", Pg, [
        _(m(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        f("button", { onClick: h }, m(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (d(), v(z, { key: 1 }, [
        f("div", Ig, [
          (d(!0), v(z, null, se(c.value, ([b, T, S]) => (d(), v("article", { key: b }, [
            (d(), v("svg", null, [
              f("use", {
                href: "/assets/navigation.svg#" + b
              }, null, 8, Eg)
            ])),
            _(m(T), 1),
            f("strong", null, m(S), 1)
          ]))), 128))
        ]),
        u.value.length ? (d(), v(z, { key: 0 }, [
          f("div", Og, [
            f("article", null, [
              f("h2", null, m(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              f("small", null, m(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (d(), v("svg", Ag, [
                g[0] || (g[0] = f("path", {
                  d: "M0 15H600M0 77H600M0 140H600",
                  stroke: "var(--line)",
                  "stroke-dasharray": "4 4"
                }, null, -1)),
                f("polyline", {
                  points: p.value.join(" "),
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "3"
                }, null, 8, Ug),
                (d(!0), v(z, null, se(p.value, ([b, T]) => (d(), v("circle", {
                  key: b,
                  cx: b,
                  cy: T,
                  r: "5",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, Mg))), 128))
              ]))
            ]),
            f("article", null, [
              f("h2", null, m(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              f("div", Rg, [
                (d(), v("svg", jg, [
                  g[1] || (g[1] = f("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--info)"
                  }, null, -1)),
                  f("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": r.value * 100 / u.value.length + " 100",
                    stroke: "var(--success)"
                  }, null, 8, Ng)
                ])),
                f("b", null, m(te(a).format(u.value.length)), 1)
              ]),
              f("div", Dg, m(e.t("باز", "Open")) + " " + m(te(a).format(u.value.length - r.value)) + " · " + m(e.t("بسته", "Closed")) + " " + m(te(a).format(r.value)), 1)
            ])
          ]),
          f("article", qg, [
            f("h2", null, m(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            f("table", null, [
              f("thead", null, [
                f("tr", null, [
                  (d(!0), v(z, null, se([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (b) => (d(), v("th", { key: b }, m(b), 1))), 128))
                ])
              ]),
              f("tbody", null, [
                (d(!0), v(z, null, se(u.value.slice(0, 6), (b) => (d(), v("tr", {
                  key: b.id
                }, [
                  f("td", null, [
                    f("a", Lg, [
                      f("bdi", null, m(b.number || b.id.slice(0, 8)), 1)
                    ])
                  ]),
                  f("td", null, m(te(o).format(new Date(b.date))), 1),
                  f("td", null, m(s(b.netPrice ?? b.price)), 1),
                  f("td", null, [
                    f("span", {
                      class: Fe({ closed: b.closed })
                    }, m(b.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (d(), v("article", Fg, m(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : M("", !0)
    ], 64));
  }
}, { mode: Ja, unit: zg, name: Hg } = document.body.dataset, nl = Ja === "setup", vt = Ja === "admin", Jl = E(document.documentElement.lang), ye = (e, t) => Jl.value === "fa" ? e : t, ql = E(""), Pn = E(!1), Ga = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), al = E([Ga()]), In = E(zg || "IRT");
function Ot(e, t, l = "text", n = {}) {
  return ie("label", [e, ie("input", { name: t, type: l, required: !0, ...n })]);
}
async function Ca(e, t) {
  var l;
  Pn.value = !0, ql.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (al.value = [Ga()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (vt && n.status === 401) {
      location.reload();
      return;
    }
    ql.value = n.status === 429 ? ye("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : vt ? ye("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : ye("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    ql.value = ye("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Pn.value = !1;
  }
}
function Kg(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (vt) {
    const l = al.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (In.value === "IRT" ? 10 : 1) }));
    return Ca("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  Ca(nl ? "/setup" : "/login", Object.fromEntries(t));
}
function aa(e, t, l, n, a) {
  return ie("label", [e, ie("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => ie("option", { value: i }, s)))]);
}
const Wg = () => In.value === "IRT" ? ye("تومان", "Toman") : ye("ریال", "Rial"), fl = document.querySelector("#workspace-search");
var qi, Li;
const sl = new Set((Li = (qi = document.getElementById("app")) == null ? void 0 : qi.dataset.pages) == null ? void 0 : Li.trim().split(/\s+/));
var Fi, Bi;
const En = ((Bi = (Fi = document.getElementById("app")) == null ? void 0 : Fi.dataset.grants) == null ? void 0 : Bi.split(" ")) || [], Jg = En.includes("owner") || En.includes("catalog.write");
function co(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), a = l.map((i) => {
    var r;
    const s = [...i.querySelectorAll("a")].map((c) => ({ href: c.getAttribute("href"), text: c.textContent })), o = s.filter((c) => c.href.startsWith("/admin#")), u = s.filter((c) => !o.includes(c));
    return {
      id: i.id,
      name: n.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((r = i.dataset.requires) == null ? void 0 : r.trim().split(/\s+/).filter(Boolean).map((c) => n.get(c) || c).join("، ")) || "—",
      pages: o.map((c) => c.text).join(" "),
      docs: u.map((c) => c.text).join(" "),
      controls: o,
      references: u
    };
  });
  Wl(rf, { rows: a, t: ye }).mount(e);
}
Ja === "guides" ? co(document.querySelector(".module-index")) : Wl({ setup() {
  const e = xg(sl, ye);
  return () => [...e.before.map((t) => t()), vt && (!sl.has("products") || !Jg) ? null : ie("form", { id: vt ? "products-new" : void 0, class: vt ? "create-product" : "access-form", onSubmit: Kg }, [
    ie("small", nl ? "CARVANAK   /   01" : Hg),
    ie("h1", vt ? ye("افزودن کالا", "New product") : nl ? ye("فروشگاه‌تان را بسازید", "Create your store") : ye("ورود مدیر", "Admin sign in")),
    ...nl ? [
      aa(ye("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Jl.value, (t) => {
        Jl.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Ot(ye("نام فروشگاه", "Store name"), "Name"),
      ie("div", { class: "pair" }, [aa(ye("نوع فروشگاه", "Store type"), "Kind", [["physical", ye("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), aa(ye("واحد نمایش", "Display currency"), "Unit", [["IRT", ye("تومان", "Toman")], ["IRR", ye("ریال", "Rial")]], In.value, (t) => In.value = t)]),
      Ot(ye("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...vt ? [
      ie("a", { href: "#products" }, ye("بازگشت به کالاها", "Back to products")),
      Ot(ye("نام کالا", "Product name"), "Name"),
      ...al.value.map((t, l) => ie("fieldset", { key: l }, [
        ie("legend", ye("قلم ", "Item ") + (l + 1)),
        ie("div", { class: "pair" }, [Ot(ye("رنگ", "Color"), "color" + l, "text", { required: !1 }), Ot(ye("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        ie("div", { class: "pair" }, [Ot(ye("قیمت", "Price") + " (" + Wg() + ")", "price" + l, "number", { min: 1 }), Ot(ye("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      ie("button", { type: "button", class: "link", disabled: al.value.length >= 100, onClick: () => al.value.push(Ga()) }, ye("+ افزودن تنوع", "+ Add variant")),
      al.value.length > 1 ? ie("button", { type: "button", class: "link", onClick: () => al.value.pop() }, ye("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Ot(ye("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Ot(nl ? ye("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : ye("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: nl ? "new-password" : "current-password" })],
    ql.value ? ie("span", { role: "alert" }, ql.value) : null,
    ie("button", { disabled: Pn.value }, Pn.value ? "…" : vt ? ye("انتشار کالا", "Publish product") : nl ? ye("ساخت فروشگاه", "Create store") : ye("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function $a() {
  const e = location.hash.slice(1);
  if (!vt || !sl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
vt && ($a(), window.addEventListener("hashchange", $a));
var zi;
if (vt) {
  let e = function() {
    y.close(), b.matches ? y.append(i) : S.after(i), g.setAttribute("aria-expanded", String(!b.matches && !document.body.classList.contains("nav-small")));
  }, t = function(A, N, G) {
    A.title = G, A.setAttribute("aria-label", G), A.classList.add("head-icon"), A.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + N + '"/></svg>';
  }, l = function(A) {
    document.body.classList.toggle("dark", A), X.setAttribute("aria-pressed", String(A)), X.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (A ? "sun" : "moon") + '"/></svg>';
  }, n = function(A, N) {
    const G = document.createElement("a");
    G.href = N, G.textContent = A, ne.append(G);
  }, a = function() {
    const A = location.hash.slice(1), N = ve && /^reference-[a-z]+$/.test(A) ? A.slice(10) : "", G = N ? "reference" : ["ratings", "reviews"].includes(A.split("?")[0]) ? A.split("?")[0] : A.startsWith("products-edit-") ? "products" : A, J = [...Y.children].find(($) => $.id === G && G);
    for (const $ of Y.children) $.classList.toggle("current-page", $ === J);
    document.body.classList.toggle("focused", !!J), ne.replaceChildren(), pe.replaceChildren();
    const de = G === "products-new" ? "products" : G, k = [...i.querySelectorAll("a")].find(($) => $.hash === "#" + de), V = k == null ? void 0 : k.dataset.module;
    if (J && (n(ye("پیشخوان", "Overview"), "#overview"), k && n(k.textContent || "", k.hash), ve && V && (n("Scalar", "#reference-" + V), n("OpenAPI", "/admin/docs/" + V + "/openapi.json")), G === "registry" && R(), N)) {
      n(ye("ماژول‌ها", "Modules"), "#registry"), n("OpenAPI", "/admin/docs/" + N + "/openapi.json");
      const $ = document.createElement("iframe");
      $.title = "Scalar · " + N, $.src = "/admin/docs/" + N + "?panel=1", pe.append($);
    }
    window.scrollTo(0, 0), p(J ? "#" + de : "#overview");
  };
  const i = document.querySelector(".workbar"), s = document.querySelector("body>header"), o = document.createElement("a");
  o.href = "#overview", o.textContent = ye("پیشخوان", "Overview"), i.prepend(o);
  const u = s.querySelector('a[href="#registry"]'), r = s.querySelector('a[href="#reference-integration"]');
  u && i.append(u), r && i.append(r), (zi = s.querySelector(".brand svg")) == null || zi.remove();
  const c = i.querySelector('a[href="#popular"]');
  c && sl.has("products") && c.remove();
  const p = Kr(i, fl, ye, "carvanak.nav.v1"), h = document.createElement("div");
  h.className = "staff-card", i.prepend(h), Wl(zr, { t: ye, owner: En.includes("owner") }).mount(h);
  const y = document.createElement("dialog");
  y.className = "nav-drawer", y.setAttribute("aria-label", ye("منوی مدیریت", "Management menu"));
  const g = document.createElement("button");
  g.type = "button", g.className = "nav-toggle", g.setAttribute("aria-label", ye("منوی مدیریت", "Management menu")), g.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#chevron-left"/></svg>';
  const b = matchMedia("(max-width:1050px)"), T = document.createElement("button");
  T.textContent = ye("بستن منو", "Close menu"), T.onclick = () => y.close(), y.append(T);
  const S = document.createComment("workspace");
  i.before(S), document.body.append(y), s.querySelector(".brand").after(g), e(), b.addEventListener("change", e), g.onclick = () => {
    b.matches ? (y.showModal(), g.setAttribute("aria-expanded", "true")) : g.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, y.onclose = () => {
    b.matches && g.setAttribute("aria-expanded", "false");
  }, y.onclick = (A) => {
    A.target === y && y.close();
  }, fl.addEventListener("input", () => {
    b.matches && fl.value && !y.open && (y.showModal(), g.setAttribute("aria-expanded", "true"), y.prepend(fl.closest(".admin-search")), fl.focus());
  }), y.addEventListener("close", () => {
    y.querySelector(".admin-search") && g.after(fl.closest(".admin-search"));
  });
  for (const A of i.querySelectorAll("a"))
    A.title = A.textContent || "", A.addEventListener("click", () => {
      y.close(), location.hash === A.hash && $a();
    });
  const j = document.createElement("button");
  j.className = "sign-out", j.textContent = ye("خروج", "Sign out"), j.onclick = async () => {
    j.disabled = !0, await Ca("/logout", {}), j.disabled = !1;
  }, t(j, "log-out", j.textContent);
  const q = s.querySelector('a[href="/"]:not(.brand)');
  if (q && t(q, "globe", q.textContent), sl.has("messages")) {
    const A = document.createElement("a");
    A.href = "#messages", t(A, "bell", ye("اعلان‌ها", "Notifications")), s.append(A);
    const N = document.createElement("details");
    N.className = "head-queue";
    const G = document.createElement("summary");
    t(G, "bell", ye("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const J = document.createElement("div");
    J.append(A), A.textContent = ye("مدیریت اعلان‌ها", "Manage notifications"), A.className = "", N.append(G, J), s.append(N);
    const de = document.createElement("small");
    G.append(de);
    const k = /* @__PURE__ */ new Map(), V = ($, le) => {
      k.set($, le);
      const we = [...k.values()].reduce((De, je) => De + je, 0);
      de.hidden = !we, de.textContent = we.toLocaleString(Jl.value), G.setAttribute("aria-label", ye("اعلان‌ها، در انتظار بررسی ", "Notifications, pending ") + de.textContent);
    };
    de.hidden = !0;
    for (const [$, le, we] of [["reviews", "/checkout/api/moderation", ye("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", ye("امتیازها", "Ratings")]]) {
      if (!sl.has($)) continue;
      const De = document.createElement("a");
      De.href = "#" + $, De.textContent = we, J.append(De);
      const je = (ge) => {
        V($, ge), De.textContent = we + " · " + ge.toLocaleString(Jl.value);
      };
      fetch(le).then((ge) => ge.ok ? ge.json() : null).then((ge) => {
        ge && je((ge.reviews || ge).length);
      }).catch(() => {
      }), window.addEventListener($ + "-count", (ge) => je(ge.detail));
    }
    J.onclick = () => N.open = !1, document.addEventListener("pointerdown", ($) => {
      N.contains($.target) || (N.open = !1);
    }), N.onkeydown = ($) => {
      $.key === "Escape" && (N.open = !1, G.focus());
    };
  }
  j.append(document.createTextNode(ye("خروج", "Sign out"))), i.append(j);
  const x = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const A of i.querySelectorAll("a")) {
    const N = A.hash.slice(1);
    A.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (x[N] || "layers") + '"/></svg>');
  }
  const B = document.querySelector(".admin-search");
  B.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), g.after(B);
  const X = document.createElement("button");
  X.type = "button", X.setAttribute("aria-label", ye("تغییر روشنایی", "Toggle theme")), X.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(X), Wl(Bg, { pages: sl, t: ye }).mount("#overview"), document.addEventListener("click", async (A) => {
    const N = A.target.closest('a[href$="/openapi.json"]');
    if (!(!N || !N.href.startsWith(location.origin + "/admin/docs/"))) {
      A.preventDefault();
      try {
        await navigator.clipboard.writeText(N.href), N.dataset.copied = "true", setTimeout(() => delete N.dataset.copied, 2e3);
      } catch {
        window.prompt(ye("کپی نشانی", "Copy address"), N.href);
      }
    }
  });
  const Y = document.getElementById("app"), ce = document.createElement("section");
  ce.className = "module-index", ce.id = "registry";
  const pe = document.createElement("section");
  pe.id = "reference";
  const ne = document.createElement("nav");
  ne.className = "page-tools";
  const ve = En.includes("owner");
  ve && Y.append(ce, pe), Y.before(ne), ce.addEventListener("click", (A) => {
    const N = A.target.closest("a");
    N && /^[/]admin[/]docs[/][a-z]+$/.test(N.pathname) && !A.ctrlKey && !A.metaKey && (A.preventDefault(), location.hash = "reference-" + N.pathname.split("/").pop());
  });
  async function R() {
    if (!ce.hasChildNodes()) {
      ce.textContent = ye("در حال دریافت…", "Loading…");
      try {
        const A = await fetch("/admin/modules");
        if (!A.ok) throw Error();
        const N = new DOMParser().parseFromString(await A.text(), "text/html").querySelector(".module-index");
        if (!N) throw Error();
        co(ce, N);
      } catch {
        ce.textContent = ye("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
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
