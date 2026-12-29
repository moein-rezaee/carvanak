/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function us(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const K = {}, xt = [], Le = () => {
}, hi = () => !1, Mn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), cs = (e) => e.startsWith("onUpdate:"), ae = Object.assign, fs = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Or = Object.prototype.hasOwnProperty, W = (e, t) => Or.call(e, t), k = Array.isArray, wt = (e) => Zt(e) === "[object Map]", Pt = (e) => Zt(e) === "[object Set]", Vs = (e) => Zt(e) === "[object Date]", L = (e) => typeof e == "function", se = (e) => typeof e == "string", Pe = (e) => typeof e == "symbol", G = (e) => e !== null && typeof e == "object", pi = (e) => (G(e) || L(e)) && L(e.then) && L(e.catch), gi = Object.prototype.toString, Zt = (e) => gi.call(e), Pr = (e) => Zt(e).slice(8, -1), mi = (e) => Zt(e) === "[object Object]", ds = (e) => se(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Lt = /* @__PURE__ */ us(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), An = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, $r = /-\w/g, Ye = An(
  (e) => e.replace($r, (t) => t.slice(1).toUpperCase())
), Ir = /\B([A-Z])/g, rt = An(
  (e) => e.replace(Ir, "-$1").toLowerCase()
), bi = An((e) => e.charAt(0).toUpperCase() + e.slice(1)), Ln = An(
  (e) => e ? `on${bi(e)}` : ""
), _e = (e, t) => !Object.is(e, t), an = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, vi = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, hn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Fs;
const On = () => Fs || (Fs = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function hs(e) {
  if (k(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = se(s) ? Fr(s) : hs(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (se(e) || G(e))
    return e;
}
const Rr = /;(?![^(]*\))/g, kr = /:([^]+)/, Vr = /\/\*[^]*?\*\//g;
function Fr(e) {
  const t = {};
  return e.replace(Vr, "").split(Rr).forEach((n) => {
    if (n) {
      const s = n.split(kr);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function ht(e) {
  let t = "";
  if (se(e))
    t = e;
  else if (k(e))
    for (let n = 0; n < e.length; n++) {
      const s = ht(e[n]);
      s && (t += s + " ");
    }
  else if (G(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Dr = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", jr = /* @__PURE__ */ us(Dr);
function yi(e) {
  return !!e || e === "";
}
function Nr(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let s = 0; n && s < e.length; s++)
    n = pt(e[s], t[s]);
  return n;
}
function pt(e, t) {
  if (e === t) return !0;
  let n = Vs(e), s = Vs(t);
  if (n || s)
    return n && s ? e.getTime() === t.getTime() : !1;
  if (n = Pe(e), s = Pe(t), n || s)
    return e === t;
  if (n = k(e), s = k(t), n || s)
    return n && s ? Nr(e, t) : !1;
  if (n = G(e), s = G(t), n || s) {
    if (!n || !s)
      return !1;
    const i = Object.keys(e).length, r = Object.keys(t).length;
    if (i !== r)
      return !1;
    for (const l in e) {
      const o = e.hasOwnProperty(l), a = t.hasOwnProperty(l);
      if (o && !a || !o && a || !pt(e[l], t[l]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function ps(e, t) {
  return e.findIndex((n) => pt(n, t));
}
const _i = (e) => !!(e && e.__v_isRef === !0), ee = (e) => se(e) ? e : e == null ? "" : k(e) || G(e) && (e.toString === gi || !L(e.toString)) ? _i(e) ? ee(e.value) : JSON.stringify(e, xi, 2) : String(e), xi = (e, t) => _i(t) ? xi(e, t.value) : wt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[Hn(s, r) + " =>"] = i, n),
    {}
  )
} : Pt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Hn(n))
} : Pe(t) ? Hn(t) : G(t) && !k(t) && !mi(t) ? String(t) : t, Hn = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Pe(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ye;
class Lr {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = ye, !t && ye && (this.index = (ye.scopes || (ye.scopes = [])).push(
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
      const n = ye;
      try {
        return ye = this, t();
      } finally {
        ye = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = ye, ye = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (ye = this.prevScope, this.prevScope = void 0);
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
function Hr() {
  return ye;
}
let X;
const Un = /* @__PURE__ */ new WeakSet();
class wi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ye && ye.active && ye.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Un.has(this) && (Un.delete(this), this.trigger()));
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
    this.flags |= 2, Ds(this), Ei(this);
    const t = X, n = Oe;
    X = this, Oe = !0;
    try {
      return this.fn();
    } finally {
      Ti(this), X = t, Oe = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        bs(t);
      this.deps = this.depsTail = void 0, Ds(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Un.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Yn(this) && this.run();
  }
  get dirty() {
    return Yn(this);
  }
}
let Si = 0, Ht, Ut;
function Ci(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ut, Ut = e;
    return;
  }
  e.next = Ht, Ht = e;
}
function gs() {
  Si++;
}
function ms() {
  if (--Si > 0)
    return;
  if (Ut) {
    let t = Ut;
    for (Ut = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Ht; ) {
    let t = Ht;
    for (Ht = void 0; t; ) {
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
function Ei(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ti(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), bs(s), Ur(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function Yn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Mi(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Mi(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Wt) || (e.globalVersion = Wt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Yn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = X, s = Oe;
  X = e, Oe = !0;
  try {
    Ei(e);
    const i = e.fn(e._value);
    (t.version === 0 || _e(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    X = n, Oe = s, Ti(e), e.flags &= -3;
  }
}
function bs(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      bs(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ur(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Oe = !0;
const Ai = [];
function Xe() {
  Ai.push(Oe), Oe = !1;
}
function Ze() {
  const e = Ai.pop();
  Oe = e === void 0 ? !0 : e;
}
function Ds(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = X;
    X = void 0;
    try {
      t();
    } finally {
      X = n;
    }
  }
}
let Wt = 0;
class Br {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Pn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!X || !Oe || X === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== X)
      n = this.activeLink = new Br(X, this), X.deps ? (n.prevDep = X.depsTail, X.depsTail.nextDep = n, X.depsTail = n) : X.deps = X.depsTail = n, Oi(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = X.depsTail, n.nextDep = void 0, X.depsTail.nextDep = n, X.depsTail = n, X.deps === n && (X.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, Wt++, this.notify(t);
  }
  notify(t) {
    gs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ms();
    }
  }
}
function Oi(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Oi(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Xn = /* @__PURE__ */ new WeakMap(), ft = Symbol(
  ""
), Zn = Symbol(
  ""
), zt = Symbol(
  ""
);
function ce(e, t, n) {
  if (Oe && X) {
    let s = Xn.get(e);
    s || Xn.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new Pn()), i.map = s, i.key = n), i.track();
  }
}
function ze(e, t, n, s, i, r) {
  const l = Xn.get(e);
  if (!l) {
    Wt++;
    return;
  }
  const o = (a) => {
    a && a.trigger();
  };
  if (gs(), t === "clear")
    l.forEach(o);
  else {
    const a = k(e), d = a && ds(n);
    if (a && n === "length") {
      const c = Number(s);
      l.forEach((h, _) => {
        (_ === "length" || _ === zt || !Pe(_) && _ >= c) && o(h);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && o(l.get(n)), d && o(l.get(zt)), t) {
        case "add":
          a ? d && o(l.get("length")) : (o(l.get(ft)), wt(e) && o(l.get(Zn)));
          break;
        case "delete":
          a || (o(l.get(ft)), wt(e) && o(l.get(Zn)));
          break;
        case "set":
          wt(e) && o(l.get(ft));
          break;
      }
  }
  ms();
}
function yt(e) {
  const t = q(e);
  return t === e ? t : (ce(t, "iterate", zt), Te(e) ? t : t.map(le));
}
function $n(e) {
  return ce(e = q(e), "iterate", zt), e;
}
const qr = {
  __proto__: null,
  [Symbol.iterator]() {
    return Bn(this, Symbol.iterator, le);
  },
  concat(...e) {
    return yt(this).concat(
      ...e.map((t) => k(t) ? yt(t) : t)
    );
  },
  entries() {
    return Bn(this, "entries", (e) => (e[1] = le(e[1]), e));
  },
  every(e, t) {
    return Ke(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Ke(this, "filter", e, t, (n) => n.map(le), arguments);
  },
  find(e, t) {
    return Ke(this, "find", e, t, le, arguments);
  },
  findIndex(e, t) {
    return Ke(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Ke(this, "findLast", e, t, le, arguments);
  },
  findLastIndex(e, t) {
    return Ke(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Ke(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return qn(this, "includes", e);
  },
  indexOf(...e) {
    return qn(this, "indexOf", e);
  },
  join(e) {
    return yt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return qn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Ke(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return kt(this, "pop");
  },
  push(...e) {
    return kt(this, "push", e);
  },
  reduce(e, ...t) {
    return js(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return js(this, "reduceRight", e, t);
  },
  shift() {
    return kt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Ke(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return kt(this, "splice", e);
  },
  toReversed() {
    return yt(this).toReversed();
  },
  toSorted(e) {
    return yt(this).toSorted(e);
  },
  toSpliced(...e) {
    return yt(this).toSpliced(...e);
  },
  unshift(...e) {
    return kt(this, "unshift", e);
  },
  values() {
    return Bn(this, "values", le);
  }
};
function Bn(e, t, n) {
  const s = $n(e), i = s[t]();
  return s !== e && !Te(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.done || (r.value = n(r.value)), r;
  }), i;
}
const Kr = Array.prototype;
function Ke(e, t, n, s, i, r) {
  const l = $n(e), o = l !== e && !Te(e), a = l[t];
  if (a !== Kr[t]) {
    const h = a.apply(e, r);
    return o ? le(h) : h;
  }
  let d = n;
  l !== e && (o ? d = function(h, _) {
    return n.call(this, le(h), _, e);
  } : n.length > 2 && (d = function(h, _) {
    return n.call(this, h, _, e);
  }));
  const c = a.call(l, d, s);
  return o && i ? i(c) : c;
}
function js(e, t, n, s) {
  const i = $n(e);
  let r = n;
  return i !== e && (Te(e) ? n.length > 3 && (r = function(l, o, a) {
    return n.call(this, l, o, a, e);
  }) : r = function(l, o, a) {
    return n.call(this, l, le(o), a, e);
  }), i[t](r, ...s);
}
function qn(e, t, n) {
  const s = q(e);
  ce(s, "iterate", zt);
  const i = s[t](...n);
  return (i === -1 || i === !1) && xs(n[0]) ? (n[0] = q(n[0]), s[t](...n)) : i;
}
function kt(e, t, n = []) {
  Xe(), gs();
  const s = q(e)[t].apply(e, n);
  return ms(), Ze(), s;
}
const Wr = /* @__PURE__ */ us("__proto__,__v_isRef,__isVue"), Pi = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Pe)
);
function zr(e) {
  Pe(e) || (e = String(e));
  const t = q(this);
  return ce(t, "has", e), t.hasOwnProperty(e);
}
class $i {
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
      return s === (i ? r ? sl : Vi : r ? ki : Ri).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const l = k(t);
    if (!i) {
      let a;
      if (l && (a = qr[n]))
        return a;
      if (n === "hasOwnProperty")
        return zr;
    }
    const o = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      de(t) ? t : s
    );
    if ((Pe(n) ? Pi.has(n) : Wr(n)) || (i || ce(t, "get", n), r))
      return o;
    if (de(o)) {
      const a = l && ds(n) ? o : o.value;
      return i && G(a) ? es(a) : a;
    }
    return G(o) ? i ? es(o) : ys(o) : o;
  }
}
class Ii extends $i {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    if (!this._isShallow) {
      const a = st(r);
      if (!Te(s) && !st(s) && (r = q(r), s = q(s)), !k(t) && de(r) && !de(s))
        return a || (r.value = s), !0;
    }
    const l = k(t) && ds(n) ? Number(n) < t.length : W(t, n), o = Reflect.set(
      t,
      n,
      s,
      de(t) ? t : i
    );
    return t === q(i) && (l ? _e(s, r) && ze(t, "set", n, s) : ze(t, "add", n, s)), o;
  }
  deleteProperty(t, n) {
    const s = W(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && ze(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Pe(n) || !Pi.has(n)) && ce(t, "has", n), s;
  }
  ownKeys(t) {
    return ce(
      t,
      "iterate",
      k(t) ? "length" : ft
    ), Reflect.ownKeys(t);
  }
}
class Gr extends $i {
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
const Jr = /* @__PURE__ */ new Ii(), Yr = /* @__PURE__ */ new Gr(), Xr = /* @__PURE__ */ new Ii(!0);
const Qn = (e) => e, sn = (e) => Reflect.getPrototypeOf(e);
function Zr(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = q(i), l = wt(r), o = e === "entries" || e === Symbol.iterator && l, a = e === "keys" && l, d = i[e](...s), c = n ? Qn : t ? pn : le;
    return !t && ce(
      r,
      "iterate",
      a ? Zn : ft
    ), {
      // iterator protocol
      next() {
        const { value: h, done: _ } = d.next();
        return _ ? { value: h, done: _ } : {
          value: o ? [c(h[0]), c(h[1])] : c(h),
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
function rn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Qr(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, l = q(r), o = q(i);
      e || (_e(i, o) && ce(l, "get", i), ce(l, "get", o));
      const { has: a } = sn(l), d = t ? Qn : e ? pn : le;
      if (a.call(l, i))
        return d(r.get(i));
      if (a.call(l, o))
        return d(r.get(o));
      r !== l && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && ce(q(i), "iterate", ft), i.size;
    },
    has(i) {
      const r = this.__v_raw, l = q(r), o = q(i);
      return e || (_e(i, o) && ce(l, "has", i), ce(l, "has", o)), i === o ? r.has(i) : r.has(i) || r.has(o);
    },
    forEach(i, r) {
      const l = this, o = l.__v_raw, a = q(o), d = t ? Qn : e ? pn : le;
      return !e && ce(a, "iterate", ft), o.forEach((c, h) => i.call(r, d(c), d(h), l));
    }
  };
  return ae(
    n,
    e ? {
      add: rn("add"),
      set: rn("set"),
      delete: rn("delete"),
      clear: rn("clear")
    } : {
      add(i) {
        !t && !Te(i) && !st(i) && (i = q(i));
        const r = q(this);
        return sn(r).has.call(r, i) || (r.add(i), ze(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !Te(r) && !st(r) && (r = q(r));
        const l = q(this), { has: o, get: a } = sn(l);
        let d = o.call(l, i);
        d || (i = q(i), d = o.call(l, i));
        const c = a.call(l, i);
        return l.set(i, r), d ? _e(r, c) && ze(l, "set", i, r) : ze(l, "add", i, r), this;
      },
      delete(i) {
        const r = q(this), { has: l, get: o } = sn(r);
        let a = l.call(r, i);
        a || (i = q(i), a = l.call(r, i)), o && o.call(r, i);
        const d = r.delete(i);
        return a && ze(r, "delete", i, void 0), d;
      },
      clear() {
        const i = q(this), r = i.size !== 0, l = i.clear();
        return r && ze(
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
    n[i] = Zr(i, e, t);
  }), n;
}
function vs(e, t) {
  const n = Qr(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    W(n, i) && i in s ? n : s,
    i,
    r
  );
}
const el = {
  get: /* @__PURE__ */ vs(!1, !1)
}, tl = {
  get: /* @__PURE__ */ vs(!1, !0)
}, nl = {
  get: /* @__PURE__ */ vs(!0, !1)
};
const Ri = /* @__PURE__ */ new WeakMap(), ki = /* @__PURE__ */ new WeakMap(), Vi = /* @__PURE__ */ new WeakMap(), sl = /* @__PURE__ */ new WeakMap();
function il(e) {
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
function rl(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : il(Pr(e));
}
function ys(e) {
  return st(e) ? e : _s(
    e,
    !1,
    Jr,
    el,
    Ri
  );
}
function ll(e) {
  return _s(
    e,
    !1,
    Xr,
    tl,
    ki
  );
}
function es(e) {
  return _s(
    e,
    !0,
    Yr,
    nl,
    Vi
  );
}
function _s(e, t, n, s, i) {
  if (!G(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = rl(e);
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
function St(e) {
  return st(e) ? St(e.__v_raw) : !!(e && e.__v_isReactive);
}
function st(e) {
  return !!(e && e.__v_isReadonly);
}
function Te(e) {
  return !!(e && e.__v_isShallow);
}
function xs(e) {
  return e ? !!e.__v_raw : !1;
}
function q(e) {
  const t = e && e.__v_raw;
  return t ? q(t) : e;
}
function ol(e) {
  return !W(e, "__v_skip") && Object.isExtensible(e) && vi(e, "__v_skip", !0), e;
}
const le = (e) => G(e) ? ys(e) : e, pn = (e) => G(e) ? es(e) : e;
function de(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function Z(e) {
  return Fi(e, !1);
}
function al(e) {
  return Fi(e, !0);
}
function Fi(e, t) {
  return de(e) ? e : new ul(e, t);
}
class ul {
  constructor(t, n) {
    this.dep = new Pn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : q(t), this._value = n ? t : le(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Te(t) || st(t);
    t = s ? t : q(t), _e(t, n) && (this._rawValue = t, this._value = s ? t : le(t), this.dep.trigger());
  }
}
function cl(e) {
  e.dep && e.dep.trigger();
}
function Q(e) {
  return de(e) ? e.value : e;
}
function fl(e) {
  return L(e) ? e() : Q(e);
}
const dl = {
  get: (e, t, n) => t === "__v_raw" ? e : Q(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return de(i) && !de(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Di(e) {
  return St(e) ? e : new Proxy(e, dl);
}
class hl {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Pn(), { get: s, set: i } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = s, this._set = i;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function pl(e) {
  return new hl(e);
}
class gl {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Pn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Wt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    X !== this)
      return Ci(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Mi(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function ml(e, t, n = !1) {
  let s, i;
  return L(e) ? s = e : (s = e.get, i = e.set), new gl(s, i, n);
}
const ln = {}, gn = /* @__PURE__ */ new WeakMap();
let ct;
function bl(e, t = !1, n = ct) {
  if (n) {
    let s = gn.get(n);
    s || gn.set(n, s = []), s.push(e);
  }
}
function vl(e, t, n = K) {
  const { immediate: s, deep: i, once: r, scheduler: l, augmentJob: o, call: a } = n, d = ($) => i ? $ : Te($) || i === !1 || i === 0 ? Ge($, 1) : Ge($);
  let c, h, _, x, m = !1, A = !1;
  if (de(e) ? (h = () => e.value, m = Te(e)) : St(e) ? (h = () => d(e), m = !0) : k(e) ? (A = !0, m = e.some(($) => St($) || Te($)), h = () => e.map(($) => {
    if (de($))
      return $.value;
    if (St($))
      return d($);
    if (L($))
      return a ? a($, 2) : $();
  })) : L(e) ? t ? h = a ? () => a(e, 2) : e : h = () => {
    if (_) {
      Xe();
      try {
        _();
      } finally {
        Ze();
      }
    }
    const $ = ct;
    ct = c;
    try {
      return a ? a(e, 3, [x]) : e(x);
    } finally {
      ct = $;
    }
  } : h = Le, t && i) {
    const $ = h, J = i === !0 ? 1 / 0 : i;
    h = () => Ge($(), J);
  }
  const N = Hr(), M = () => {
    c.stop(), N && N.active && fs(N.effects, c);
  };
  if (r && t) {
    const $ = t;
    t = (...J) => {
      $(...J), M();
    };
  }
  let O = A ? new Array(e.length).fill(ln) : ln;
  const H = ($) => {
    if (!(!(c.flags & 1) || !c.dirty && !$))
      if (t) {
        const J = c.run();
        if (i || m || (A ? J.some((xe, re) => _e(xe, O[re])) : _e(J, O))) {
          _ && _();
          const xe = ct;
          ct = c;
          try {
            const re = [
              J,
              // pass undefined as the old value when it's changed for the first time
              O === ln ? void 0 : A && O[0] === ln ? [] : O,
              x
            ];
            O = J, a ? a(t, 3, re) : (
              // @ts-expect-error
              t(...re)
            );
          } finally {
            ct = xe;
          }
        }
      } else
        c.run();
  };
  return o && o(H), c = new wi(h), c.scheduler = l ? () => l(H, !1) : H, x = ($) => bl($, !1, c), _ = c.onStop = () => {
    const $ = gn.get(c);
    if ($) {
      if (a)
        a($, 4);
      else
        for (const J of $) J();
      gn.delete(c);
    }
  }, t ? s ? H(!0) : O = c.run() : l ? l(H.bind(null, !0), !0) : c.run(), M.pause = c.pause.bind(c), M.resume = c.resume.bind(c), M.stop = M, M;
}
function Ge(e, t = 1 / 0, n) {
  if (t <= 0 || !G(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, de(e))
    Ge(e.value, t, n);
  else if (k(e))
    for (let s = 0; s < e.length; s++)
      Ge(e[s], t, n);
  else if (Pt(e) || wt(e))
    e.forEach((s) => {
      Ge(s, t, n);
    });
  else if (mi(e)) {
    for (const s in e)
      Ge(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && Ge(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Qt(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    In(i, t, n);
  }
}
function He(e, t, n, s) {
  if (L(e)) {
    const i = Qt(e, t, n, s);
    return i && pi(i) && i.catch((r) => {
      In(r, t, n);
    }), i;
  }
  if (k(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(He(e[r], t, n, s));
    return i;
  }
}
function In(e, t, n, s = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = t && t.appContext.config || K;
  if (t) {
    let o = t.parent;
    const a = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let h = 0; h < c.length; h++)
          if (c[h](e, a, d) === !1)
            return;
      }
      o = o.parent;
    }
    if (r) {
      Xe(), Qt(r, null, 10, [
        e,
        a,
        d
      ]), Ze();
      return;
    }
  }
  yl(e, n, i, s, l);
}
function yl(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const pe = [];
let je = -1;
const Ct = [];
let et = null, _t = 0;
const ji = /* @__PURE__ */ Promise.resolve();
let mn = null;
function Rn(e) {
  const t = mn || ji;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function _l(e) {
  let t = je + 1, n = pe.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = pe[s], r = Gt(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function ws(e) {
  if (!(e.flags & 1)) {
    const t = Gt(e), n = pe[pe.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Gt(n) ? pe.push(e) : pe.splice(_l(t), 0, e), e.flags |= 1, Ni();
  }
}
function Ni() {
  mn || (mn = ji.then(Hi));
}
function xl(e) {
  k(e) ? Ct.push(...e) : et && e.id === -1 ? et.splice(_t + 1, 0, e) : e.flags & 1 || (Ct.push(e), e.flags |= 1), Ni();
}
function Ns(e, t, n = je + 1) {
  for (; n < pe.length; n++) {
    const s = pe[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      pe.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Li(e) {
  if (Ct.length) {
    const t = [...new Set(Ct)].sort(
      (n, s) => Gt(n) - Gt(s)
    );
    if (Ct.length = 0, et) {
      et.push(...t);
      return;
    }
    for (et = t, _t = 0; _t < et.length; _t++) {
      const n = et[_t];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    et = null, _t = 0;
  }
}
const Gt = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Hi(e) {
  try {
    for (je = 0; je < pe.length; je++) {
      const t = pe[je];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Qt(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; je < pe.length; je++) {
      const t = pe[je];
      t && (t.flags &= -2);
    }
    je = -1, pe.length = 0, Li(), mn = null, (pe.length || Ct.length) && Hi();
  }
}
let fe = null, Ui = null;
function bn(e) {
  const t = fe;
  return fe = e, Ui = e && e.type.__scopeId || null, t;
}
function gt(e, t = fe, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && Sn(-1);
    const r = bn(t);
    let l;
    try {
      l = e(...i);
    } finally {
      bn(r), s._d && Sn(1);
    }
    return l;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Dt(e, t) {
  if (fe === null)
    return e;
  const n = jn(fe), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, l, o, a = K] = t[i];
    r && (L(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && Ge(l), s.push({
      dir: r,
      instance: n,
      value: l,
      oldValue: void 0,
      arg: o,
      modifiers: a
    }));
  }
  return e;
}
function at(e, t, n, s) {
  const i = e.dirs, r = t && t.dirs;
  for (let l = 0; l < i.length; l++) {
    const o = i[l];
    r && (o.oldValue = r[l].value);
    let a = o.dir[s];
    a && (Xe(), He(a, n, 8, [
      e.el,
      o,
      e,
      t
    ]), Ze());
  }
}
const wl = Symbol("_vte"), Sl = (e) => e.__isTeleport, Cl = Symbol("_leaveCb");
function Ss(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ss(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Bi(e, t) {
  return L(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ae({ name: e.name }, t, { setup: e })
  ) : e;
}
function qi() {
  const e = en();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Ki(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const vn = /* @__PURE__ */ new WeakMap();
function Bt(e, t, n, s, i = !1) {
  if (k(e)) {
    e.forEach(
      (m, A) => Bt(
        m,
        t && (k(t) ? t[A] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (Et(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Bt(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? jn(s.component) : s.el, l = i ? null : r, { i: o, r: a } = e, d = t && t.r, c = o.refs === K ? o.refs = {} : o.refs, h = o.setupState, _ = q(h), x = h === K ? hi : (m) => W(_, m);
  if (d != null && d !== a) {
    if (Ls(t), se(d))
      c[d] = null, x(d) && (h[d] = null);
    else if (de(d)) {
      d.value = null;
      const m = t;
      m.k && (c[m.k] = null);
    }
  }
  if (L(a))
    Qt(a, o, 12, [l, c]);
  else {
    const m = se(a), A = de(a);
    if (m || A) {
      const N = () => {
        if (e.f) {
          const M = m ? x(a) ? h[a] : c[a] : a.value;
          if (i)
            k(M) && fs(M, r);
          else if (k(M))
            M.includes(r) || M.push(r);
          else if (m)
            c[a] = [r], x(a) && (h[a] = c[a]);
          else {
            const O = [r];
            a.value = O, e.k && (c[e.k] = O);
          }
        } else m ? (c[a] = l, x(a) && (h[a] = l)) : A && (a.value = l, e.k && (c[e.k] = l));
      };
      if (l) {
        const M = () => {
          N(), vn.delete(e);
        };
        M.id = -1, vn.set(e, M), Se(M, n);
      } else
        Ls(e), N();
    }
  }
}
function Ls(e) {
  const t = vn.get(e);
  t && (t.flags |= 8, vn.delete(e));
}
On().requestIdleCallback;
On().cancelIdleCallback;
const Et = (e) => !!e.type.__asyncLoader, Wi = (e) => e.type.__isKeepAlive;
function El(e, t) {
  zi(e, "a", t);
}
function Tl(e, t) {
  zi(e, "da", t);
}
function zi(e, t, n = ge) {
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
      Wi(i.parent.vnode) && Ml(s, t, n, i), i = i.parent;
  }
}
function Ml(e, t, n, s) {
  const i = kn(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  Es(() => {
    fs(s[t], i);
  }, n);
}
function kn(e, t, n = ge, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...l) => {
      Xe();
      const o = tn(n), a = He(t, n, e, l);
      return o(), Ze(), a;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const Qe = (e) => (t, n = ge) => {
  (!Xt || e === "sp") && kn(e, (...s) => t(...s), n);
}, Al = Qe("bm"), Cs = Qe("m"), Ol = Qe(
  "bu"
), yn = Qe("u"), Pl = Qe(
  "bum"
), Es = Qe("um"), $l = Qe(
  "sp"
), Il = Qe("rtg"), Rl = Qe("rtc");
function kl(e, t = ge) {
  kn("ec", e, t);
}
const Vl = Symbol.for("v-ndc");
function un(e, t, n, s) {
  let i;
  const r = n, l = k(e);
  if (l || se(e)) {
    const o = l && St(e);
    let a = !1, d = !1;
    o && (a = !Te(e), d = st(e), e = $n(e)), i = new Array(e.length);
    for (let c = 0, h = e.length; c < h; c++)
      i[c] = t(
        a ? d ? pn(le(e[c])) : le(e[c]) : e[c],
        c,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let o = 0; o < e; o++)
      i[o] = t(o + 1, o, void 0, r);
  } else if (G(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (o, a) => t(o, a, void 0, r)
      );
    else {
      const o = Object.keys(e);
      i = new Array(o.length);
      for (let a = 0, d = o.length; a < d; a++) {
        const c = o[a];
        i[a] = t(e[c], c, a, r);
      }
    }
  else
    i = [];
  return i;
}
function Mt(e, t, n = {}, s, i) {
  if (fe.ce || fe.parent && Et(fe.parent) && fe.parent.ce) {
    const d = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), j(), Be(
      oe,
      null,
      [te("slot", n, s)],
      d ? -2 : 64
    );
  }
  let r = e[t];
  r && r._c && (r._d = !1), j();
  const l = r && Gi(r(n)), o = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  l && l.key, a = Be(
    oe,
    {
      key: (o && !Pe(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!l && s ? "_fb" : "")
    },
    l || [],
    l && e._ === 1 ? 64 : -2
  );
  return a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), r && r._c && (r._d = !0), a;
}
function Gi(e) {
  return e.some((t) => Yt(t) ? !(t.type === Ue || t.type === oe && !Gi(t.children)) : !0) ? e : null;
}
const ts = (e) => e ? pr(e) ? jn(e) : ts(e.parent) : null, qt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ae(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ts(e.parent),
    $root: (e) => ts(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Yi(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ws(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Rn.bind(e.proxy)),
    $watch: (e) => ro.bind(e)
  })
), Kn = (e, t) => e !== K && !e.__isScriptSetup && W(e, t), Fl = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: r, accessCache: l, type: o, appContext: a } = e;
    let d;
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
        if (Kn(s, t))
          return l[t] = 1, s[t];
        if (i !== K && W(i, t))
          return l[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && W(d, t)
        )
          return l[t] = 3, r[t];
        if (n !== K && W(n, t))
          return l[t] = 4, n[t];
        ns && (l[t] = 0);
      }
    }
    const c = qt[t];
    let h, _;
    if (c)
      return t === "$attrs" && ce(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (n !== K && W(n, t))
      return l[t] = 4, n[t];
    if (
      // global properties
      _ = a.config.globalProperties, W(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return Kn(i, t) ? (i[t] = n, !0) : s !== K && W(s, t) ? (s[t] = n, !0) : W(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, propsOptions: r, type: l }
  }, o) {
    let a, d;
    return !!(n[o] || e !== K && o[0] !== "$" && W(e, o) || Kn(t, o) || (a = r[0]) && W(a, o) || W(s, o) || W(qt, o) || W(i.config.globalProperties, o) || (d = l.__cssModules) && d[o]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : W(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function _n(e) {
  return k(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function xn(e, t) {
  return !e || !t ? e || t : k(e) && k(t) ? e.concat(t) : ae({}, _n(e), _n(t));
}
let ns = !0;
function Dl(e) {
  const t = Yi(e), n = e.proxy, s = e.ctx;
  ns = !1, t.beforeCreate && Hs(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: r,
    methods: l,
    watch: o,
    provide: a,
    inject: d,
    // lifecycle
    created: c,
    beforeMount: h,
    mounted: _,
    beforeUpdate: x,
    updated: m,
    activated: A,
    deactivated: N,
    beforeDestroy: M,
    beforeUnmount: O,
    destroyed: H,
    unmounted: $,
    render: J,
    renderTracked: xe,
    renderTriggered: re,
    errorCaptured: me,
    serverPrefetch: $e,
    // public API
    expose: ue,
    inheritAttrs: qe,
    // assets
    components: lt,
    directives: bt,
    filters: vt
  } = t;
  if (d && jl(d, s, null), l)
    for (const P in l) {
      const F = l[P];
      L(F) && (s[P] = F.bind(n));
    }
  if (i) {
    const P = i.call(n, n);
    G(P) && (e.data = ys(P));
  }
  if (ns = !0, r)
    for (const P in r) {
      const F = r[P], ie = L(F) ? F.bind(n, n) : L(F.get) ? F.get.bind(n, n) : Le, Ie = !L(F) && L(F.set) ? F.set.bind(n) : Le, ot = Ae({
        get: ie,
        set: Ie
      });
      Object.defineProperty(s, P, {
        enumerable: !0,
        configurable: !0,
        get: () => ot.value,
        set: (Re) => ot.value = Re
      });
    }
  if (o)
    for (const P in o)
      Ji(o[P], s, n, P);
  if (a) {
    const P = L(a) ? a.call(n) : a;
    Reflect.ownKeys(P).forEach((F) => {
      ql(F, P[F]);
    });
  }
  c && Hs(c, e, "c");
  function I(P, F) {
    k(F) ? F.forEach((ie) => P(ie.bind(n))) : F && P(F.bind(n));
  }
  if (I(Al, h), I(Cs, _), I(Ol, x), I(yn, m), I(El, A), I(Tl, N), I(kl, me), I(Rl, xe), I(Il, re), I(Pl, O), I(Es, $), I($l, $e), k(ue))
    if (ue.length) {
      const P = e.exposed || (e.exposed = {});
      ue.forEach((F) => {
        Object.defineProperty(P, F, {
          get: () => n[F],
          set: (ie) => n[F] = ie,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  J && e.render === Le && (e.render = J), qe != null && (e.inheritAttrs = qe), lt && (e.components = lt), bt && (e.directives = bt), $e && Ki(e);
}
function jl(e, t, n = Le) {
  k(e) && (e = ss(e));
  for (const s in e) {
    const i = e[s];
    let r;
    G(i) ? "default" in i ? r = cn(
      i.from || s,
      i.default,
      !0
    ) : r = cn(i.from || s) : r = cn(i), de(r) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (l) => r.value = l
    }) : t[s] = r;
  }
}
function Hs(e, t, n) {
  He(
    k(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Ji(e, t, n, s) {
  let i = s.includes(".") ? ar(n, s) : () => n[s];
  if (se(e)) {
    const r = t[e];
    L(r) && nt(i, r);
  } else if (L(e))
    nt(i, e.bind(n));
  else if (G(e))
    if (k(e))
      e.forEach((r) => Ji(r, t, n, s));
    else {
      const r = L(e.handler) ? e.handler.bind(n) : t[e.handler];
      L(r) && nt(i, r, e);
    }
}
function Yi(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: l }
  } = e.appContext, o = r.get(t);
  let a;
  return o ? a = o : !i.length && !n && !s ? a = t : (a = {}, i.length && i.forEach(
    (d) => wn(a, d, l, !0)
  ), wn(a, t, l)), G(t) && r.set(t, a), a;
}
function wn(e, t, n, s = !1) {
  const { mixins: i, extends: r } = t;
  r && wn(e, r, n, !0), i && i.forEach(
    (l) => wn(e, l, n, !0)
  );
  for (const l in t)
    if (!(s && l === "expose")) {
      const o = Nl[l] || n && n[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const Nl = {
  data: Us,
  props: Bs,
  emits: Bs,
  // objects
  methods: jt,
  computed: jt,
  // lifecycle
  beforeCreate: he,
  created: he,
  beforeMount: he,
  mounted: he,
  beforeUpdate: he,
  updated: he,
  beforeDestroy: he,
  beforeUnmount: he,
  destroyed: he,
  unmounted: he,
  activated: he,
  deactivated: he,
  errorCaptured: he,
  serverPrefetch: he,
  // assets
  components: jt,
  directives: jt,
  // watch
  watch: Hl,
  // provide / inject
  provide: Us,
  inject: Ll
};
function Us(e, t) {
  return t ? e ? function() {
    return ae(
      L(e) ? e.call(this, this) : e,
      L(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ll(e, t) {
  return jt(ss(e), ss(t));
}
function ss(e) {
  if (k(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function he(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function jt(e, t) {
  return e ? ae(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Bs(e, t) {
  return e ? k(e) && k(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ae(
    /* @__PURE__ */ Object.create(null),
    _n(e),
    _n(t ?? {})
  ) : t;
}
function Hl(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = ae(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = he(e[s], t[s]);
  return n;
}
function Xi() {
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
let Ul = 0;
function Bl(e, t) {
  return function(s, i = null) {
    L(s) || (s = ae({}, s)), i != null && !G(i) && (i = null);
    const r = Xi(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let a = !1;
    const d = r.app = {
      _uid: Ul++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: Eo,
      get config() {
        return r.config;
      },
      set config(c) {
      },
      use(c, ...h) {
        return l.has(c) || (c && L(c.install) ? (l.add(c), c.install(d, ...h)) : L(c) && (l.add(c), c(d, ...h))), d;
      },
      mixin(c) {
        return r.mixins.includes(c) || r.mixins.push(c), d;
      },
      component(c, h) {
        return h ? (r.components[c] = h, d) : r.components[c];
      },
      directive(c, h) {
        return h ? (r.directives[c] = h, d) : r.directives[c];
      },
      mount(c, h, _) {
        if (!a) {
          const x = d._ceVNode || te(s, i);
          return x.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(x, c, _), a = !0, d._container = c, c.__vue_app__ = d, jn(x.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        a && (He(
          o,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(c, h) {
        return r.provides[c] = h, d;
      },
      runWithContext(c) {
        const h = Tt;
        Tt = d;
        try {
          return c();
        } finally {
          Tt = h;
        }
      }
    };
    return d;
  };
}
let Tt = null;
function ql(e, t) {
  if (ge) {
    let n = ge.provides;
    const s = ge.parent && ge.parent.provides;
    s === n && (n = ge.provides = Object.create(s)), n[e] = t;
  }
}
function cn(e, t, n = !1) {
  const s = en();
  if (s || Tt) {
    let i = Tt ? Tt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && L(t) ? t.call(s && s.proxy) : t;
  }
}
const Zi = {}, Qi = () => Object.create(Zi), er = (e) => Object.getPrototypeOf(e) === Zi;
function Kl(e, t, n, s = !1) {
  const i = {}, r = Qi();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), tr(e, t, i, r);
  for (const l in e.propsOptions[0])
    l in i || (i[l] = void 0);
  n ? e.props = s ? i : ll(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function Wl(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: l }
  } = e, o = q(i), [a] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const c = e.vnode.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        let _ = c[h];
        if (Fn(e.emitsOptions, _))
          continue;
        const x = t[_];
        if (a)
          if (W(r, _))
            x !== r[_] && (r[_] = x, d = !0);
          else {
            const m = Ye(_);
            i[m] = is(
              a,
              o,
              m,
              x,
              e,
              !1
            );
          }
        else
          x !== r[_] && (r[_] = x, d = !0);
      }
    }
  } else {
    tr(e, t, i, r) && (d = !0);
    let c;
    for (const h in o)
      (!t || // for camelCase
      !W(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = rt(h)) === h || !W(t, c))) && (a ? n && // for camelCase
      (n[h] !== void 0 || // for kebab-case
      n[c] !== void 0) && (i[h] = is(
        a,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete i[h]);
    if (r !== o)
      for (const h in r)
        (!t || !W(t, h)) && (delete r[h], d = !0);
  }
  d && ze(e.attrs, "set", "");
}
function tr(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let a in t) {
      if (Lt(a))
        continue;
      const d = t[a];
      let c;
      i && W(i, c = Ye(a)) ? !r || !r.includes(c) ? n[c] = d : (o || (o = {}))[c] = d : Fn(e.emitsOptions, a) || (!(a in s) || d !== s[a]) && (s[a] = d, l = !0);
    }
  if (r) {
    const a = q(n), d = o || K;
    for (let c = 0; c < r.length; c++) {
      const h = r[c];
      n[h] = is(
        i,
        a,
        h,
        d[h],
        e,
        !W(d, h)
      );
    }
  }
  return l;
}
function is(e, t, n, s, i, r) {
  const l = e[n];
  if (l != null) {
    const o = W(l, "default");
    if (o && s === void 0) {
      const a = l.default;
      if (l.type !== Function && !l.skipFactory && L(a)) {
        const { propsDefaults: d } = i;
        if (n in d)
          s = d[n];
        else {
          const c = tn(i);
          s = d[n] = a.call(
            null,
            t
          ), c();
        }
      } else
        s = a;
      i.ce && i.ce._setProp(n, s);
    }
    l[
      0
      /* shouldCast */
    ] && (r && !o ? s = !1 : l[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === rt(n)) && (s = !0));
  }
  return s;
}
const zl = /* @__PURE__ */ new WeakMap();
function nr(e, t, n = !1) {
  const s = n ? zl : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, l = {}, o = [];
  let a = !1;
  if (!L(e)) {
    const c = (h) => {
      a = !0;
      const [_, x] = nr(h, t, !0);
      ae(l, _), x && o.push(...x);
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!r && !a)
    return G(e) && s.set(e, xt), xt;
  if (k(r))
    for (let c = 0; c < r.length; c++) {
      const h = Ye(r[c]);
      qs(h) && (l[h] = K);
    }
  else if (r)
    for (const c in r) {
      const h = Ye(c);
      if (qs(h)) {
        const _ = r[c], x = l[h] = k(_) || L(_) ? { type: _ } : ae({}, _), m = x.type;
        let A = !1, N = !0;
        if (k(m))
          for (let M = 0; M < m.length; ++M) {
            const O = m[M], H = L(O) && O.name;
            if (H === "Boolean") {
              A = !0;
              break;
            } else H === "String" && (N = !1);
          }
        else
          A = L(m) && m.name === "Boolean";
        x[
          0
          /* shouldCast */
        ] = A, x[
          1
          /* shouldCastTrue */
        ] = N, (A || W(x, "default")) && o.push(h);
      }
    }
  const d = [l, o];
  return G(e) && s.set(e, d), d;
}
function qs(e) {
  return e[0] !== "$" && !Lt(e);
}
const Ts = (e) => e === "_" || e === "_ctx" || e === "$stable", Ms = (e) => k(e) ? e.map(Ne) : [Ne(e)], Gl = (e, t, n) => {
  if (t._n)
    return t;
  const s = gt((...i) => Ms(t(...i)), n);
  return s._c = !1, s;
}, sr = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (Ts(i)) continue;
    const r = e[i];
    if (L(r))
      t[i] = Gl(i, r, s);
    else if (r != null) {
      const l = Ms(r);
      t[i] = () => l;
    }
  }
}, ir = (e, t) => {
  const n = Ms(t);
  e.slots.default = () => n;
}, rr = (e, t, n) => {
  for (const s in t)
    (n || !Ts(s)) && (e[s] = t[s]);
}, Jl = (e, t, n) => {
  const s = e.slots = Qi();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (rr(s, t, n), n && vi(s, "_", i, !0)) : sr(t, s);
  } else t && ir(e, t);
}, Yl = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, l = K;
  if (s.shapeFlag & 32) {
    const o = t._;
    o ? n && o === 1 ? r = !1 : rr(i, t, n) : (r = !t.$stable, sr(t, i)), l = t;
  } else t && (ir(e, t), l = { default: 1 });
  if (r)
    for (const o in i)
      !Ts(o) && l[o] == null && delete i[o];
}, Se = ho;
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
    createComment: a,
    setText: d,
    setElementText: c,
    parentNode: h,
    nextSibling: _,
    setScopeId: x = Le,
    insertStaticContent: m
  } = e, A = (u, f, p, v = null, g = null, b = null, E = void 0, C = null, S = !!f.dynamicChildren) => {
    if (u === f)
      return;
    u && !Vt(u, f) && (v = nn(u), Re(u, g, b, !0), u = null), f.patchFlag === -2 && (S = !1, f.dynamicChildren = null);
    const { type: y, ref: V, shapeFlag: T } = f;
    switch (y) {
      case Dn:
        N(u, f, p, v);
        break;
      case Ue:
        M(u, f, p, v);
        break;
      case zn:
        u == null && O(f, p, v, E);
        break;
      case oe:
        lt(
          u,
          f,
          p,
          v,
          g,
          b,
          E,
          C,
          S
        );
        break;
      default:
        T & 1 ? J(
          u,
          f,
          p,
          v,
          g,
          b,
          E,
          C,
          S
        ) : T & 6 ? bt(
          u,
          f,
          p,
          v,
          g,
          b,
          E,
          C,
          S
        ) : (T & 64 || T & 128) && y.process(
          u,
          f,
          p,
          v,
          g,
          b,
          E,
          C,
          S,
          It
        );
    }
    V != null && g ? Bt(V, u && u.ref, b, f || u, !f) : V == null && u && u.ref != null && Bt(u.ref, null, b, u, !0);
  }, N = (u, f, p, v) => {
    if (u == null)
      s(
        f.el = o(f.children),
        p,
        v
      );
    else {
      const g = f.el = u.el;
      f.children !== u.children && d(g, f.children);
    }
  }, M = (u, f, p, v) => {
    u == null ? s(
      f.el = a(f.children || ""),
      p,
      v
    ) : f.el = u.el;
  }, O = (u, f, p, v) => {
    [u.el, u.anchor] = m(
      u.children,
      f,
      p,
      v,
      u.el,
      u.anchor
    );
  }, H = ({ el: u, anchor: f }, p, v) => {
    let g;
    for (; u && u !== f; )
      g = _(u), s(u, p, v), u = g;
    s(f, p, v);
  }, $ = ({ el: u, anchor: f }) => {
    let p;
    for (; u && u !== f; )
      p = _(u), i(u), u = p;
    i(f);
  }, J = (u, f, p, v, g, b, E, C, S) => {
    f.type === "svg" ? E = "svg" : f.type === "math" && (E = "mathml"), u == null ? xe(
      f,
      p,
      v,
      g,
      b,
      E,
      C,
      S
    ) : $e(
      u,
      f,
      g,
      b,
      E,
      C,
      S
    );
  }, xe = (u, f, p, v, g, b, E, C) => {
    let S, y;
    const { props: V, shapeFlag: T, transition: R, dirs: D } = u;
    if (S = u.el = l(
      u.type,
      b,
      V && V.is,
      V
    ), T & 8 ? c(S, u.children) : T & 16 && me(
      u.children,
      S,
      null,
      v,
      g,
      Wn(u, b),
      E,
      C
    ), D && at(u, null, v, "created"), re(S, u, u.scopeId, E, v), V) {
      for (const Y in V)
        Y !== "value" && !Lt(Y) && r(S, Y, null, V[Y], b, v);
      "value" in V && r(S, "value", null, V.value, b), (y = V.onVnodeBeforeMount) && De(y, v, u);
    }
    D && at(u, null, v, "beforeMount");
    const B = Ql(g, R);
    B && R.beforeEnter(S), s(S, f, p), ((y = V && V.onVnodeMounted) || B || D) && Se(() => {
      y && De(y, v, u), B && R.enter(S), D && at(u, null, v, "mounted");
    }, g);
  }, re = (u, f, p, v, g) => {
    if (p && x(u, p), v)
      for (let b = 0; b < v.length; b++)
        x(u, v[b]);
    if (g) {
      let b = g.subTree;
      if (f === b || fr(b.type) && (b.ssContent === f || b.ssFallback === f)) {
        const E = g.vnode;
        re(
          u,
          E,
          E.scopeId,
          E.slotScopeIds,
          g.parent
        );
      }
    }
  }, me = (u, f, p, v, g, b, E, C, S = 0) => {
    for (let y = S; y < u.length; y++) {
      const V = u[y] = C ? tt(u[y]) : Ne(u[y]);
      A(
        null,
        V,
        f,
        p,
        v,
        g,
        b,
        E,
        C
      );
    }
  }, $e = (u, f, p, v, g, b, E) => {
    const C = f.el = u.el;
    let { patchFlag: S, dynamicChildren: y, dirs: V } = f;
    S |= u.patchFlag & 16;
    const T = u.props || K, R = f.props || K;
    let D;
    if (p && ut(p, !1), (D = R.onVnodeBeforeUpdate) && De(D, p, f, u), V && at(f, u, p, "beforeUpdate"), p && ut(p, !0), (T.innerHTML && R.innerHTML == null || T.textContent && R.textContent == null) && c(C, ""), y ? ue(
      u.dynamicChildren,
      y,
      C,
      p,
      v,
      Wn(f, g),
      b
    ) : E || F(
      u,
      f,
      C,
      null,
      p,
      v,
      Wn(f, g),
      b,
      !1
    ), S > 0) {
      if (S & 16)
        qe(C, T, R, p, g);
      else if (S & 2 && T.class !== R.class && r(C, "class", null, R.class, g), S & 4 && r(C, "style", T.style, R.style, g), S & 8) {
        const B = f.dynamicProps;
        for (let Y = 0; Y < B.length; Y++) {
          const z = B[Y], be = T[z], ve = R[z];
          (ve !== be || z === "value") && r(C, z, be, ve, g, p);
        }
      }
      S & 1 && u.children !== f.children && c(C, f.children);
    } else !E && y == null && qe(C, T, R, p, g);
    ((D = R.onVnodeUpdated) || V) && Se(() => {
      D && De(D, p, f, u), V && at(f, u, p, "updated");
    }, v);
  }, ue = (u, f, p, v, g, b, E) => {
    for (let C = 0; C < f.length; C++) {
      const S = u[C], y = f[C], V = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        S.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (S.type === oe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Vt(S, y) || // - In the case of a component, it could contain anything.
        S.shapeFlag & 198) ? h(S.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          p
        )
      );
      A(
        S,
        y,
        V,
        null,
        v,
        g,
        b,
        E,
        !0
      );
    }
  }, qe = (u, f, p, v, g) => {
    if (f !== p) {
      if (f !== K)
        for (const b in f)
          !Lt(b) && !(b in p) && r(
            u,
            b,
            f[b],
            null,
            g,
            v
          );
      for (const b in p) {
        if (Lt(b)) continue;
        const E = p[b], C = f[b];
        E !== C && b !== "value" && r(u, b, C, E, g, v);
      }
      "value" in p && r(u, "value", f.value, p.value, g);
    }
  }, lt = (u, f, p, v, g, b, E, C, S) => {
    const y = f.el = u ? u.el : o(""), V = f.anchor = u ? u.anchor : o("");
    let { patchFlag: T, dynamicChildren: R, slotScopeIds: D } = f;
    D && (C = C ? C.concat(D) : D), u == null ? (s(y, p, v), s(V, p, v), me(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      f.children || [],
      p,
      V,
      g,
      b,
      E,
      C,
      S
    )) : T > 0 && T & 64 && R && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    u.dynamicChildren ? (ue(
      u.dynamicChildren,
      R,
      p,
      g,
      b,
      E,
      C
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (f.key != null || g && f === g.subTree) && lr(
      u,
      f,
      !0
      /* shallow */
    )) : F(
      u,
      f,
      p,
      V,
      g,
      b,
      E,
      C,
      S
    );
  }, bt = (u, f, p, v, g, b, E, C, S) => {
    f.slotScopeIds = C, u == null ? f.shapeFlag & 512 ? g.ctx.activate(
      f,
      p,
      v,
      E,
      S
    ) : vt(
      f,
      p,
      v,
      g,
      b,
      E,
      S
    ) : w(u, f, S);
  }, vt = (u, f, p, v, g, b, E) => {
    const C = u.component = yo(
      u,
      v,
      g
    );
    if (Wi(u) && (C.ctx.renderer = It), _o(C, !1, E), C.asyncDep) {
      if (g && g.registerDep(C, I, E), !u.el) {
        const S = C.subTree = te(Ue);
        M(null, S, f, p), u.placeholder = S.el;
      }
    } else
      I(
        C,
        u,
        f,
        p,
        g,
        b,
        E
      );
  }, w = (u, f, p) => {
    const v = f.component = u.component;
    if (co(u, f, p))
      if (v.asyncDep && !v.asyncResolved) {
        P(v, f, p);
        return;
      } else
        v.next = f, v.update();
    else
      f.el = u.el, v.vnode = f;
  }, I = (u, f, p, v, g, b, E) => {
    const C = () => {
      if (u.isMounted) {
        let { next: T, bu: R, u: D, parent: B, vnode: Y } = u;
        {
          const Ve = or(u);
          if (Ve) {
            T && (T.el = Y.el, P(u, T, E)), Ve.asyncDep.then(() => {
              u.isUnmounted || C();
            });
            return;
          }
        }
        let z = T, be;
        ut(u, !1), T ? (T.el = Y.el, P(u, T, E)) : T = Y, R && an(R), (be = T.props && T.props.onVnodeBeforeUpdate) && De(be, B, T, Y), ut(u, !0);
        const ve = Ws(u), ke = u.subTree;
        u.subTree = ve, A(
          ke,
          ve,
          // parent may have changed if it's in a teleport
          h(ke.el),
          // anchor may have changed if it's in a fragment
          nn(ke),
          u,
          g,
          b
        ), T.el = ve.el, z === null && fo(u, ve.el), D && Se(D, g), (be = T.props && T.props.onVnodeUpdated) && Se(
          () => De(be, B, T, Y),
          g
        );
      } else {
        let T;
        const { el: R, props: D } = f, { bm: B, m: Y, parent: z, root: be, type: ve } = u, ke = Et(f);
        ut(u, !1), B && an(B), !ke && (T = D && D.onVnodeBeforeMount) && De(T, z, f), ut(u, !0);
        {
          be.ce && // @ts-expect-error _def is private
          be.ce._def.shadowRoot !== !1 && be.ce._injectChildStyle(ve);
          const Ve = u.subTree = Ws(u);
          A(
            null,
            Ve,
            p,
            v,
            u,
            g,
            b
          ), f.el = Ve.el;
        }
        if (Y && Se(Y, g), !ke && (T = D && D.onVnodeMounted)) {
          const Ve = f;
          Se(
            () => De(T, z, Ve),
            g
          );
        }
        (f.shapeFlag & 256 || z && Et(z.vnode) && z.vnode.shapeFlag & 256) && u.a && Se(u.a, g), u.isMounted = !0, f = p = v = null;
      }
    };
    u.scope.on();
    const S = u.effect = new wi(C);
    u.scope.off();
    const y = u.update = S.run.bind(S), V = u.job = S.runIfDirty.bind(S);
    V.i = u, V.id = u.uid, S.scheduler = () => ws(V), ut(u, !0), y();
  }, P = (u, f, p) => {
    f.component = u;
    const v = u.vnode.props;
    u.vnode = f, u.next = null, Wl(u, f.props, v, p), Yl(u, f.children, p), Xe(), Ns(u), Ze();
  }, F = (u, f, p, v, g, b, E, C, S = !1) => {
    const y = u && u.children, V = u ? u.shapeFlag : 0, T = f.children, { patchFlag: R, shapeFlag: D } = f;
    if (R > 0) {
      if (R & 128) {
        Ie(
          y,
          T,
          p,
          v,
          g,
          b,
          E,
          C,
          S
        );
        return;
      } else if (R & 256) {
        ie(
          y,
          T,
          p,
          v,
          g,
          b,
          E,
          C,
          S
        );
        return;
      }
    }
    D & 8 ? (V & 16 && $t(y, g, b), T !== y && c(p, T)) : V & 16 ? D & 16 ? Ie(
      y,
      T,
      p,
      v,
      g,
      b,
      E,
      C,
      S
    ) : $t(y, g, b, !0) : (V & 8 && c(p, ""), D & 16 && me(
      T,
      p,
      v,
      g,
      b,
      E,
      C,
      S
    ));
  }, ie = (u, f, p, v, g, b, E, C, S) => {
    u = u || xt, f = f || xt;
    const y = u.length, V = f.length, T = Math.min(y, V);
    let R;
    for (R = 0; R < T; R++) {
      const D = f[R] = S ? tt(f[R]) : Ne(f[R]);
      A(
        u[R],
        D,
        p,
        null,
        g,
        b,
        E,
        C,
        S
      );
    }
    y > V ? $t(
      u,
      g,
      b,
      !0,
      !1,
      T
    ) : me(
      f,
      p,
      v,
      g,
      b,
      E,
      C,
      S,
      T
    );
  }, Ie = (u, f, p, v, g, b, E, C, S) => {
    let y = 0;
    const V = f.length;
    let T = u.length - 1, R = V - 1;
    for (; y <= T && y <= R; ) {
      const D = u[y], B = f[y] = S ? tt(f[y]) : Ne(f[y]);
      if (Vt(D, B))
        A(
          D,
          B,
          p,
          null,
          g,
          b,
          E,
          C,
          S
        );
      else
        break;
      y++;
    }
    for (; y <= T && y <= R; ) {
      const D = u[T], B = f[R] = S ? tt(f[R]) : Ne(f[R]);
      if (Vt(D, B))
        A(
          D,
          B,
          p,
          null,
          g,
          b,
          E,
          C,
          S
        );
      else
        break;
      T--, R--;
    }
    if (y > T) {
      if (y <= R) {
        const D = R + 1, B = D < V ? f[D].el : v;
        for (; y <= R; )
          A(
            null,
            f[y] = S ? tt(f[y]) : Ne(f[y]),
            p,
            B,
            g,
            b,
            E,
            C,
            S
          ), y++;
      }
    } else if (y > R)
      for (; y <= T; )
        Re(u[y], g, b, !0), y++;
    else {
      const D = y, B = y, Y = /* @__PURE__ */ new Map();
      for (y = B; y <= R; y++) {
        const we = f[y] = S ? tt(f[y]) : Ne(f[y]);
        we.key != null && Y.set(we.key, y);
      }
      let z, be = 0;
      const ve = R - B + 1;
      let ke = !1, Ve = 0;
      const Rt = new Array(ve);
      for (y = 0; y < ve; y++) Rt[y] = 0;
      for (y = D; y <= T; y++) {
        const we = u[y];
        if (be >= ve) {
          Re(we, g, b, !0);
          continue;
        }
        let Fe;
        if (we.key != null)
          Fe = Y.get(we.key);
        else
          for (z = B; z <= R; z++)
            if (Rt[z - B] === 0 && Vt(we, f[z])) {
              Fe = z;
              break;
            }
        Fe === void 0 ? Re(we, g, b, !0) : (Rt[Fe - B] = y + 1, Fe >= Ve ? Ve = Fe : ke = !0, A(
          we,
          f[Fe],
          p,
          null,
          g,
          b,
          E,
          C,
          S
        ), be++);
      }
      const Is = ke ? eo(Rt) : xt;
      for (z = Is.length - 1, y = ve - 1; y >= 0; y--) {
        const we = B + y, Fe = f[we], Rs = f[we + 1], ks = we + 1 < V ? (
          // #13559, fallback to el placeholder for unresolved async component
          Rs.el || Rs.placeholder
        ) : v;
        Rt[y] === 0 ? A(
          null,
          Fe,
          p,
          ks,
          g,
          b,
          E,
          C,
          S
        ) : ke && (z < 0 || y !== Is[z] ? ot(Fe, p, ks, 2) : z--);
      }
    }
  }, ot = (u, f, p, v, g = null) => {
    const { el: b, type: E, transition: C, children: S, shapeFlag: y } = u;
    if (y & 6) {
      ot(u.component.subTree, f, p, v);
      return;
    }
    if (y & 128) {
      u.suspense.move(f, p, v);
      return;
    }
    if (y & 64) {
      E.move(u, f, p, It);
      return;
    }
    if (E === oe) {
      s(b, f, p);
      for (let T = 0; T < S.length; T++)
        ot(S[T], f, p, v);
      s(u.anchor, f, p);
      return;
    }
    if (E === zn) {
      H(u, f, p);
      return;
    }
    if (v !== 2 && y & 1 && C)
      if (v === 0)
        C.beforeEnter(b), s(b, f, p), Se(() => C.enter(b), g);
      else {
        const { leave: T, delayLeave: R, afterLeave: D } = C, B = () => {
          u.ctx.isUnmounted ? i(b) : s(b, f, p);
        }, Y = () => {
          b._isLeaving && b[Cl](
            !0
            /* cancelled */
          ), T(b, () => {
            B(), D && D();
          });
        };
        R ? R(b, B, Y) : Y();
      }
    else
      s(b, f, p);
  }, Re = (u, f, p, v = !1, g = !1) => {
    const {
      type: b,
      props: E,
      ref: C,
      children: S,
      dynamicChildren: y,
      shapeFlag: V,
      patchFlag: T,
      dirs: R,
      cacheIndex: D
    } = u;
    if (T === -2 && (g = !1), C != null && (Xe(), Bt(C, null, p, u, !0), Ze()), D != null && (f.renderCache[D] = void 0), V & 256) {
      f.ctx.deactivate(u);
      return;
    }
    const B = V & 1 && R, Y = !Et(u);
    let z;
    if (Y && (z = E && E.onVnodeBeforeUnmount) && De(z, f, u), V & 6)
      Ar(u.component, p, v);
    else {
      if (V & 128) {
        u.suspense.unmount(p, v);
        return;
      }
      B && at(u, null, f, "beforeUnmount"), V & 64 ? u.type.remove(
        u,
        f,
        p,
        It,
        v
      ) : y && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !y.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (b !== oe || T > 0 && T & 64) ? $t(
        y,
        f,
        p,
        !1,
        !0
      ) : (b === oe && T & 384 || !g && V & 16) && $t(S, f, p), v && Ps(u);
    }
    (Y && (z = E && E.onVnodeUnmounted) || B) && Se(() => {
      z && De(z, f, u), B && at(u, null, f, "unmounted");
    }, p);
  }, Ps = (u) => {
    const { type: f, el: p, anchor: v, transition: g } = u;
    if (f === oe) {
      Mr(p, v);
      return;
    }
    if (f === zn) {
      $(u);
      return;
    }
    const b = () => {
      i(p), g && !g.persisted && g.afterLeave && g.afterLeave();
    };
    if (u.shapeFlag & 1 && g && !g.persisted) {
      const { leave: E, delayLeave: C } = g, S = () => E(p, b);
      C ? C(u.el, b, S) : S();
    } else
      b();
  }, Mr = (u, f) => {
    let p;
    for (; u !== f; )
      p = _(u), i(u), u = p;
    i(f);
  }, Ar = (u, f, p) => {
    const { bum: v, scope: g, job: b, subTree: E, um: C, m: S, a: y } = u;
    Ks(S), Ks(y), v && an(v), g.stop(), b && (b.flags |= 8, Re(E, u, f, p)), C && Se(C, f), Se(() => {
      u.isUnmounted = !0;
    }, f);
  }, $t = (u, f, p, v = !1, g = !1, b = 0) => {
    for (let E = b; E < u.length; E++)
      Re(u[E], f, p, v, g);
  }, nn = (u) => {
    if (u.shapeFlag & 6)
      return nn(u.component.subTree);
    if (u.shapeFlag & 128)
      return u.suspense.next();
    const f = _(u.anchor || u.el), p = f && f[wl];
    return p ? _(p) : f;
  };
  let Nn = !1;
  const $s = (u, f, p) => {
    u == null ? f._vnode && Re(f._vnode, null, null, !0) : A(
      f._vnode || null,
      u,
      f,
      null,
      null,
      null,
      p
    ), f._vnode = u, Nn || (Nn = !0, Ns(), Li(), Nn = !1);
  }, It = {
    p: A,
    um: Re,
    m: ot,
    r: Ps,
    mt: vt,
    mc: me,
    pc: F,
    pbc: ue,
    n: nn,
    o: e
  };
  return {
    render: $s,
    hydrate: void 0,
    createApp: Bl($s)
  };
}
function Wn({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ut({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ql(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function lr(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (k(s) && k(i))
    for (let r = 0; r < s.length; r++) {
      const l = s[r];
      let o = i[r];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = i[r] = tt(i[r]), o.el = l.el), !n && o.patchFlag !== -2 && lr(l, o)), o.type === Dn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = l.el), o.type === Ue && !o.el && (o.el = l.el);
    }
}
function eo(e) {
  const t = e.slice(), n = [0];
  let s, i, r, l, o;
  const a = e.length;
  for (s = 0; s < a; s++) {
    const d = e[s];
    if (d !== 0) {
      if (i = n[n.length - 1], e[i] < d) {
        t[s] = i, n.push(s);
        continue;
      }
      for (r = 0, l = n.length - 1; r < l; )
        o = r + l >> 1, e[n[o]] < d ? r = o + 1 : l = o;
      d < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, l = n[r - 1]; r-- > 0; )
    n[r] = l, l = t[l];
  return n;
}
function or(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : or(t);
}
function Ks(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const to = Symbol.for("v-scx"), no = () => cn(to);
function so(e, t) {
  return Vn(e, null, t);
}
function io(e, t) {
  return Vn(
    e,
    null,
    { flush: "sync" }
  );
}
function nt(e, t, n) {
  return Vn(e, t, n);
}
function Vn(e, t, n = K) {
  const { immediate: s, deep: i, flush: r, once: l } = n, o = ae({}, n), a = t && s || !t && r !== "post";
  let d;
  if (Xt) {
    if (r === "sync") {
      const x = no();
      d = x.__watcherHandles || (x.__watcherHandles = []);
    } else if (!a) {
      const x = () => {
      };
      return x.stop = Le, x.resume = Le, x.pause = Le, x;
    }
  }
  const c = ge;
  o.call = (x, m, A) => He(x, c, m, A);
  let h = !1;
  r === "post" ? o.scheduler = (x) => {
    Se(x, c && c.suspense);
  } : r !== "sync" && (h = !0, o.scheduler = (x, m) => {
    m ? x() : ws(x);
  }), o.augmentJob = (x) => {
    t && (x.flags |= 4), h && (x.flags |= 2, c && (x.id = c.uid, x.i = c));
  };
  const _ = vl(e, t, o);
  return Xt && (d ? d.push(_) : a && _()), _;
}
function ro(e, t, n) {
  const s = this.proxy, i = se(e) ? e.includes(".") ? ar(s, e) : () => s[e] : e.bind(s, s);
  let r;
  L(t) ? r = t : (r = t.handler, n = t);
  const l = tn(this), o = Vn(i, r.bind(s), n);
  return l(), o;
}
function ar(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
function As(e, t, n = K) {
  const s = en(), i = Ye(t), r = rt(t), l = ur(e, i), o = pl((a, d) => {
    let c, h = K, _;
    return io(() => {
      const x = e[i];
      _e(c, x) && (c = x, d());
    }), {
      get() {
        return a(), n.get ? n.get(c) : c;
      },
      set(x) {
        const m = n.set ? n.set(x) : x;
        if (!_e(m, c) && !(h !== K && _e(x, h)))
          return;
        const A = s.vnode.props;
        A && // check if parent has passed v-model
        (t in A || i in A || r in A) && (`onUpdate:${t}` in A || `onUpdate:${i}` in A || `onUpdate:${r}` in A) || (c = x, d()), s.emit(`update:${t}`, m), _e(x, m) && _e(x, h) && !_e(m, _) && d(), h = x, _ = m;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? l || K : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const ur = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ye(t)}Modifiers`] || e[`${rt(t)}Modifiers`];
function lo(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || K;
  let i = n;
  const r = t.startsWith("update:"), l = r && ur(s, t.slice(7));
  l && (l.trim && (i = n.map((c) => se(c) ? c.trim() : c)), l.number && (i = n.map(hn)));
  let o, a = s[o = Ln(t)] || // also try camelCase event handler (#2249)
  s[o = Ln(Ye(t))];
  !a && r && (a = s[o = Ln(rt(t))]), a && He(
    a,
    e,
    6,
    i
  );
  const d = s[o + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, He(
      d,
      e,
      6,
      i
    );
  }
}
const oo = /* @__PURE__ */ new WeakMap();
function cr(e, t, n = !1) {
  const s = n ? oo : t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let l = {}, o = !1;
  if (!L(e)) {
    const a = (d) => {
      const c = cr(d, t, !0);
      c && (o = !0, ae(l, c));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !r && !o ? (G(e) && s.set(e, null), null) : (k(r) ? r.forEach((a) => l[a] = null) : ae(l, r), G(e) && s.set(e, l), l);
}
function Fn(e, t) {
  return !e || !Mn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), W(e, t[0].toLowerCase() + t.slice(1)) || W(e, rt(t)) || W(e, t));
}
function Ws(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [r],
    slots: l,
    attrs: o,
    emit: a,
    render: d,
    renderCache: c,
    props: h,
    data: _,
    setupState: x,
    ctx: m,
    inheritAttrs: A
  } = e, N = bn(e);
  let M, O;
  try {
    if (n.shapeFlag & 4) {
      const $ = i || s, J = $;
      M = Ne(
        d.call(
          J,
          $,
          c,
          h,
          x,
          _,
          m
        )
      ), O = o;
    } else {
      const $ = t;
      M = Ne(
        $.length > 1 ? $(
          h,
          { attrs: o, slots: l, emit: a }
        ) : $(
          h,
          null
        )
      ), O = t.props ? o : ao(o);
    }
  } catch ($) {
    Kt.length = 0, In($, e, 1), M = te(Ue);
  }
  let H = M;
  if (O && A !== !1) {
    const $ = Object.keys(O), { shapeFlag: J } = H;
    $.length && J & 7 && (r && $.some(cs) && (O = uo(
      O,
      r
    )), H = mt(H, O, !1, !0));
  }
  return n.dirs && (H = mt(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(n.dirs) : n.dirs), n.transition && Ss(H, n.transition), M = H, bn(N), M;
}
const ao = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Mn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, uo = (e, t) => {
  const n = {};
  for (const s in e)
    (!cs(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function co(e, t, n) {
  const { props: s, children: i, component: r } = e, { props: l, children: o, patchFlag: a } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return s ? zs(s, l, d) : !!l;
    if (a & 8) {
      const c = t.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        const _ = c[h];
        if (l[_] !== s[_] && !Fn(d, _))
          return !0;
      }
    }
  } else
    return (i || o) && (!o || !o.$stable) ? !0 : s === l ? !1 : s ? l ? zs(s, l, d) : !0 : !!l;
  return !1;
}
function zs(e, t, n) {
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
function fo({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const fr = (e) => e.__isSuspense;
function ho(e, t) {
  t && t.pendingBranch ? k(e) ? t.effects.push(...e) : t.effects.push(e) : xl(e);
}
const oe = Symbol.for("v-fgt"), Dn = Symbol.for("v-txt"), Ue = Symbol.for("v-cmt"), zn = Symbol.for("v-stc"), Kt = [];
let Ee = null;
function j(e = !1) {
  Kt.push(Ee = e ? null : []);
}
function po() {
  Kt.pop(), Ee = Kt[Kt.length - 1] || null;
}
let Jt = 1;
function Sn(e, t = !1) {
  Jt += e, e < 0 && Ee && t && (Ee.hasOnce = !0);
}
function dr(e) {
  return e.dynamicChildren = Jt > 0 ? Ee || xt : null, po(), Jt > 0 && Ee && Ee.push(e), e;
}
function U(e, t, n, s, i, r) {
  return dr(
    ne(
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
function Be(e, t, n, s, i) {
  return dr(
    te(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function Yt(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Vt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const hr = ({ key: e }) => e ?? null, fn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? se(e) || de(e) || L(e) ? { i: fe, r: e, k: t, f: !!n } : e : null);
function ne(e, t = null, n = null, s = 0, i = null, r = e === oe ? 0 : 1, l = !1, o = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && hr(t),
    ref: t && fn(t),
    scopeId: Ui,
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
    ctx: fe
  };
  return o ? (Os(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= se(n) ? 8 : 16), Jt > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  Ee && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Ee.push(a), a;
}
const te = go;
function go(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === Vl) && (e = Ue), Yt(e)) {
    const o = mt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Os(o, n), Jt > 0 && !r && Ee && (o.shapeFlag & 6 ? Ee[Ee.indexOf(e)] = o : Ee.push(o)), o.patchFlag = -2, o;
  }
  if (Co(e) && (e = e.__vccOpts), t) {
    t = mo(t);
    let { class: o, style: a } = t;
    o && !se(o) && (t.class = ht(o)), G(a) && (xs(a) && !k(a) && (a = ae({}, a)), t.style = hs(a));
  }
  const l = se(e) ? 1 : fr(e) ? 128 : Sl(e) ? 64 : G(e) ? 4 : L(e) ? 2 : 0;
  return ne(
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
function mo(e) {
  return e ? xs(e) || er(e) ? ae({}, e) : e : null;
}
function mt(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: l, children: o, transition: a } = e, d = t ? dt(i || {}, t) : i, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && hr(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? k(r) ? r.concat(fn(t)) : [r, fn(t)] : fn(t)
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
    patchFlag: t && e.type !== oe ? l === -1 ? 16 : l | 16 : l,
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
    ssContent: e.ssContent && mt(e.ssContent),
    ssFallback: e.ssFallback && mt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && s && Ss(
    c,
    a.clone(c)
  ), c;
}
function At(e = " ", t = 0) {
  return te(Dn, null, e, t);
}
function Ce(e = "", t = !1) {
  return t ? (j(), Be(Ue, null, e)) : te(Ue, null, e);
}
function Ne(e) {
  return e == null || typeof e == "boolean" ? te(Ue) : k(e) ? te(
    oe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Yt(e) ? tt(e) : te(Dn, null, String(e));
}
function tt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : mt(e);
}
function Os(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (k(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Os(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !er(t) ? t._ctx = fe : i === 3 && fe && (fe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else L(t) ? (t = { default: t, _ctx: fe }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [At(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function dt(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = ht([t.class, s.class]));
      else if (i === "style")
        t.style = hs([t.style, s.style]);
      else if (Mn(i)) {
        const r = t[i], l = s[i];
        l && r !== l && !(k(r) && r.includes(l)) && (t[i] = r ? [].concat(r, l) : l);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function De(e, t, n, s = null) {
  He(e, t, 7, [
    n,
    s
  ]);
}
const bo = Xi();
let vo = 0;
function yo(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || bo, r = {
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
    scope: new Lr(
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
    propsOptions: nr(s, i),
    emitsOptions: cr(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: K,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: K,
    data: K,
    props: K,
    attrs: K,
    slots: K,
    refs: K,
    setupState: K,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = lo.bind(null, r), e.ce && e.ce(r), r;
}
let ge = null;
const en = () => ge || fe;
let Cn, rs;
{
  const e = On(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((l) => l(r)) : i[0](r);
    };
  };
  Cn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => ge = n
  ), rs = t(
    "__VUE_SSR_SETTERS__",
    (n) => Xt = n
  );
}
const tn = (e) => {
  const t = ge;
  return Cn(e), e.scope.on(), () => {
    e.scope.off(), Cn(t);
  };
}, Gs = () => {
  ge && ge.scope.off(), Cn(null);
};
function pr(e) {
  return e.vnode.shapeFlag & 4;
}
let Xt = !1;
function _o(e, t = !1, n = !1) {
  t && rs(t);
  const { props: s, children: i } = e.vnode, r = pr(e);
  Kl(e, s, r, t), Jl(e, i, n || t);
  const l = r ? xo(e, t) : void 0;
  return t && rs(!1), l;
}
function xo(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Fl);
  const { setup: s } = n;
  if (s) {
    Xe();
    const i = e.setupContext = s.length > 1 ? So(e) : null, r = tn(e), l = Qt(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), o = pi(l);
    if (Ze(), r(), (o || e.sp) && !Et(e) && Ki(e), o) {
      if (l.then(Gs, Gs), t)
        return l.then((a) => {
          Js(e, a);
        }).catch((a) => {
          In(a, e, 0);
        });
      e.asyncDep = l;
    } else
      Js(e, l);
  } else
    gr(e);
}
function Js(e, t, n) {
  L(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : G(t) && (e.setupState = Di(t)), gr(e);
}
function gr(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Le);
  {
    const i = tn(e);
    Xe();
    try {
      Dl(e);
    } finally {
      Ze(), i();
    }
  }
}
const wo = {
  get(e, t) {
    return ce(e, "get", ""), e[t];
  }
};
function So(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, wo),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function jn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Di(ol(e.exposed)), {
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
function Co(e) {
  return L(e) && "__vccOpts" in e;
}
const Ae = (e, t) => ml(e, t, Xt);
function Ys(e, t, n) {
  try {
    Sn(-1);
    const s = arguments.length;
    return s === 2 ? G(t) && !k(t) ? Yt(t) ? te(e, null, [t]) : te(e, t) : te(e, null, t) : (s > 3 ? n = Array.prototype.slice.call(arguments, 2) : s === 3 && Yt(n) && (n = [n]), te(e, t, n));
  } finally {
    Sn(1);
  }
}
const Eo = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ls;
const Xs = typeof window < "u" && window.trustedTypes;
if (Xs)
  try {
    ls = /* @__PURE__ */ Xs.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const mr = ls ? (e) => ls.createHTML(e) : (e) => e, To = "http://www.w3.org/2000/svg", Mo = "http://www.w3.org/1998/Math/MathML", We = typeof document < "u" ? document : null, Zs = We && /* @__PURE__ */ We.createElement("template"), Ao = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? We.createElementNS(To, e) : t === "mathml" ? We.createElementNS(Mo, e) : n ? We.createElement(e, { is: n }) : We.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => We.createTextNode(e),
  createComment: (e) => We.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => We.querySelector(e),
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
      Zs.innerHTML = mr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Zs.content;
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
      l ? l.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Oo = Symbol("_vtc");
function Po(e, t, n) {
  const s = e[Oo];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const En = Symbol("_vod"), br = Symbol("_vsh"), vr = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[En] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ft(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), Ft(e, !0), s.enter(e)) : s.leave(e, () => {
      Ft(e, !1);
    }) : Ft(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Ft(e, t);
  }
};
function Ft(e, t) {
  e.style.display = t ? e[En] : "none", e[br] = !t;
}
const $o = Symbol(""), Io = /(?:^|;)\s*display\s*:/;
function Ro(e, t, n) {
  const s = e.style, i = se(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (se(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          n[o] == null && dn(s, o, "");
        }
      else
        for (const l in t)
          n[l] == null && dn(s, l, "");
    for (const l in n)
      l === "display" && (r = !0), dn(s, l, n[l]);
  } else if (i) {
    if (t !== n) {
      const l = s[$o];
      l && (n += ";" + l), s.cssText = n, r = Io.test(n);
    }
  } else t && e.removeAttribute("style");
  En in e && (e[En] = r ? s.display : "", e[br] && (s.display = "none"));
}
const Qs = /\s*!important$/;
function dn(e, t, n) {
  if (k(n))
    n.forEach((s) => dn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = ko(e, t);
    Qs.test(n) ? e.setProperty(
      rt(s),
      n.replace(Qs, ""),
      "important"
    ) : e[s] = n;
  }
}
const ei = ["Webkit", "Moz", "ms"], Gn = {};
function ko(e, t) {
  const n = Gn[t];
  if (n)
    return n;
  let s = Ye(t);
  if (s !== "filter" && s in e)
    return Gn[t] = s;
  s = bi(s);
  for (let i = 0; i < ei.length; i++) {
    const r = ei[i] + s;
    if (r in e)
      return Gn[t] = r;
  }
  return t;
}
const ti = "http://www.w3.org/1999/xlink";
function ni(e, t, n, s, i, r = jr(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ti, t.slice(6, t.length)) : e.setAttributeNS(ti, t, n) : n == null || r && !yi(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Pe(n) ? String(n) : n
  );
}
function si(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? mr(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const o = r === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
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
    o === "boolean" ? n = yi(n) : n == null && o === "string" ? (n = "", l = !0) : o === "number" && (n = 0, l = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  l && e.removeAttribute(i || t);
}
function Je(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Vo(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const ii = Symbol("_vei");
function Fo(e, t, n, s, i = null) {
  const r = e[ii] || (e[ii] = {}), l = r[t];
  if (s && l)
    l.value = s;
  else {
    const [o, a] = Do(t);
    if (s) {
      const d = r[t] = Lo(
        s,
        i
      );
      Je(e, o, d, a);
    } else l && (Vo(e, o, l, a), r[t] = void 0);
  }
}
const ri = /(?:Once|Passive|Capture)$/;
function Do(e) {
  let t;
  if (ri.test(e)) {
    t = {};
    let s;
    for (; s = e.match(ri); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : rt(e.slice(2)), t];
}
let Jn = 0;
const jo = /* @__PURE__ */ Promise.resolve(), No = () => Jn || (jo.then(() => Jn = 0), Jn = Date.now());
function Lo(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    He(
      Ho(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = No(), n;
}
function Ho(e, t) {
  if (k(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (i) => !i._stopped && s && s(i)
    );
  } else
    return t;
}
const li = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Uo = (e, t, n, s, i, r) => {
  const l = i === "svg";
  t === "class" ? Po(e, s, l) : t === "style" ? Ro(e, n, s) : Mn(t) ? cs(t) || Fo(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Bo(e, t, s, l)) ? (si(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ni(e, t, s, l, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !se(s)) ? si(e, Ye(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), ni(e, t, s, l));
};
function Bo(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && li(t) && L(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return li(t) && se(n) ? !1 : t in e;
}
const it = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return k(t) ? (n) => an(t, n) : t;
};
function qo(e) {
  e.target.composing = !0;
}
function oi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Me = Symbol("_assign"), os = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e[Me] = it(i);
    const r = s || i.props && i.props.type === "number";
    Je(e, t ? "change" : "input", (l) => {
      if (l.target.composing) return;
      let o = e.value;
      n && (o = o.trim()), r && (o = hn(o)), e[Me](o);
    }), n && Je(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Je(e, "compositionstart", qo), Je(e, "compositionend", oi), Je(e, "change", oi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: r } }, l) {
    if (e[Me] = it(l), e.composing) return;
    const o = (r || e.type === "number") && !/^0\d/.test(e.value) ? hn(e.value) : e.value, a = t ?? "";
    o !== a && (document.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === a) || (e.value = a));
  }
}, Ko = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Me] = it(n), Je(e, "change", () => {
      const s = e._modelValue, i = Ot(e), r = e.checked, l = e[Me];
      if (k(s)) {
        const o = ps(s, i), a = o !== -1;
        if (r && !a)
          l(s.concat(i));
        else if (!r && a) {
          const d = [...s];
          d.splice(o, 1), l(d);
        }
      } else if (Pt(s)) {
        const o = new Set(s);
        r ? o.add(i) : o.delete(i), l(o);
      } else
        l(_r(e, r));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ai,
  beforeUpdate(e, t, n) {
    e[Me] = it(n), ai(e, t, n);
  }
};
function ai(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let i;
  if (k(t))
    i = ps(t, s.props.value) > -1;
  else if (Pt(t))
    i = t.has(s.props.value);
  else {
    if (t === n) return;
    i = pt(t, _r(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const Wo = {
  created(e, { value: t }, n) {
    e.checked = pt(t, n.props.value), e[Me] = it(n), Je(e, "change", () => {
      e[Me](Ot(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, s) {
    e[Me] = it(s), t !== n && (e.checked = pt(t, s.props.value));
  }
}, yr = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, s) {
    const i = Pt(t);
    Je(e, "change", () => {
      const r = Array.prototype.filter.call(e.options, (l) => l.selected).map(
        (l) => n ? hn(Ot(l)) : Ot(l)
      );
      e[Me](
        e.multiple ? i ? new Set(r) : r : r[0]
      ), e._assigning = !0, Rn(() => {
        e._assigning = !1;
      });
    }), e[Me] = it(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    ui(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Me] = it(n);
  },
  updated(e, { value: t }) {
    e._assigning || ui(e, t);
  }
};
function ui(e, t) {
  const n = e.multiple, s = k(t);
  if (!(n && !s && !Pt(t))) {
    for (let i = 0, r = e.options.length; i < r; i++) {
      const l = e.options[i], o = Ot(l);
      if (n)
        if (s) {
          const a = typeof o;
          a === "string" || a === "number" ? l.selected = t.some((d) => String(d) === String(o)) : l.selected = ps(t, o) > -1;
        } else
          l.selected = t.has(o);
      else if (pt(Ot(l), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Ot(e) {
  return "_value" in e ? e._value : e.value;
}
function _r(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const zo = {
  created(e, t, n) {
    on(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    on(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, s) {
    on(e, t, n, s, "beforeUpdate");
  },
  updated(e, t, n, s) {
    on(e, t, n, s, "updated");
  }
};
function Go(e, t) {
  switch (e) {
    case "SELECT":
      return yr;
    case "TEXTAREA":
      return os;
    default:
      switch (t) {
        case "checkbox":
          return Ko;
        case "radio":
          return Wo;
        default:
          return os;
      }
  }
}
function on(e, t, n, s, i) {
  const l = Go(
    e.tagName,
    n.props && n.props.type
  )[i];
  l && l(e, t, n, s);
}
const Jo = ["ctrl", "shift", "alt", "meta"], Yo = {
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
  exact: (e, t) => Jo.some((n) => e[`${n}Key`] && !t.includes(n))
}, Tn = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = ((i, ...r) => {
    for (let l = 0; l < t.length; l++) {
      const o = Yo[t[l]];
      if (o && o(i, t)) return;
    }
    return e(i, ...r);
  }));
}, Xo = /* @__PURE__ */ ae({ patchProp: Uo }, Ao);
let ci;
function Zo() {
  return ci || (ci = Xl(Xo));
}
const Qo = ((...e) => {
  const t = Zo().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = ta(s);
    if (!i) return;
    const r = t._component;
    !L(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const l = n(i, !1, ea(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), l;
  }, t;
});
function ea(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ta(e) {
  return se(e) ? document.querySelector(e) : e;
}
function xr(e) {
  return typeof e == "string" && !e.includes("-");
}
const na = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function wr(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && xr(e) && e !== "template" && !na.includes(e) ? "true" : void 0;
}
const sa = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
function ia(e) {
  var t;
  const n = fl(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function Sr(e) {
  return e ? e.flatMap((t) => t.type === oe ? Sr(t.children) : [t]) : [];
}
function ra(e, t) {
  if (!t.default) return null;
  const n = Sr(t.default()), s = n.findIndex((a) => a.type !== Ue);
  if (s === -1) return n;
  const i = n[s], r = i.props ? dt(e, i.props) : e;
  r !== e && delete r.ref;
  const l = mt({
    ...i,
    props: {}
  }, r);
  l.props.disabled === !1 && xr(l.type) && (l.props.disabled = void 0);
  const o = wr(l.type, l.props);
  return o && (l.props["aria-disabled"] = o), n.length === 1 ? l : (n[s] = l, n);
}
const la = [
  "area",
  "img",
  "input"
];
function as(e) {
  return !!e && typeof e == "object" && (!!e.template || as(e.extends) || Array.isArray(e.mixins) && e.mixins.some(as));
}
function oa(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : as(t);
}
const aa = /^[a-z][\w.-]*$/i, ua = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, ca = /[_.]/;
function fa(e) {
  return !aa.test(e) || ua.test(e) ? !1 : e.includes("-") || !ca.test(e);
}
function da(e) {
  return typeof e == "string" ? !fa(e) : oa(e);
}
const Cr = /* @__PURE__ */ Bi({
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
    const { attrs: t, slots: n } = en(), s = q(e);
    return () => {
      const i = s.as;
      if (s.asChild || i === "template") return ra(t, n);
      if (typeof i == "string" && la.includes(i)) return Ys(i, t);
      const l = da(i) ? "div" : i, o = wr(l, t);
      return Ys(l, o ? {
        ...t,
        "aria-disabled": o
      } : t, { default: n.default });
    };
  }
});
function ha(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const s = e.$el.nextElementSibling;
    return n.anchor && s && s.compareDocumentPosition(n.anchor) & 4 ? s : void 0;
  }
  return ia(e);
}
function pa() {
  const e = en(), t = Z(), n = Ae(() => l());
  function s() {
    var m;
    r((m = t.value) == null ? void 0 : m.$), n.value !== l() && cl(t);
  }
  yn(s);
  let i;
  function r(m) {
    var A;
    for (; m; m = (A = m.subTree) == null ? void 0 : A.component)
      m.type === Cr && !m.props.asChild && m.props.as !== "template" || (i ?? (i = /* @__PURE__ */ new WeakSet()), i.has(m) || (i.add(m), yn(s, m)));
  }
  function l() {
    return ha(t.value);
  }
  if (!sa) return {
    forwardRef: (m) => {
      t.value = m;
    },
    currentRef: t,
    currentElement: n
  };
  const o = Object.assign({}, e.exposed), a = {};
  for (const m in e.props) Object.defineProperty(a, m, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[m]
  });
  if (Object.keys(o).length > 0) for (const m in o) Object.defineProperty(a, m, {
    enumerable: !0,
    configurable: !0,
    get: () => o[m]
  });
  Object.defineProperty(a, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const m = t.value;
      return m ? m instanceof Element ? m : m.$el : e.vnode.el;
    }
  }), e.exposed = a;
  let d, c, h = [];
  function _(m) {
    let A = 0;
    for (const N in m) if (h[A++] !== N) return !1;
    return A === h.length;
  }
  function x(m) {
    if (m && m === d && m.$.exposed === c && m.$.vnode.el && _(c)) {
      t.value = m;
      return;
    }
    const A = !m || "$el" in m && !(m.$ ? m.$.vnode.el : m.$el);
    if (t.value = A ? null : m, d = void 0, c = void 0, h = [], A) {
      e.exposed = a, n.value;
      return;
    }
    if (r(m.$), !(m instanceof Element) && !Object.hasOwn(m, "$el")) {
      const N = m.$.exposed;
      let M = a;
      for (const O in N) {
        h.push(O), M === a && (M = Object.defineProperties({}, Object.getOwnPropertyDescriptors(a)));
        const H = Object.getOwnPropertyDescriptor(a, O);
        Object.defineProperty(M, O, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var xe, re;
            const $ = t.value, J = $ instanceof Element || (xe = $ == null ? void 0 : $.$) == null ? void 0 : xe.exposed;
            return J && O in J ? J[O] : (re = H == null ? void 0 : H.get) == null ? void 0 : re.call(H);
          }
        });
      }
      e.exposed = M, d = m, c = N;
    }
  }
  return {
    forwardRef: x,
    currentRef: t,
    currentElement: n
  };
}
var ga = /* @__PURE__ */ Bi({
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
    return pa(), (n, s) => (j(), Be(Q(Cr), dt(t, { onMousedown: s[0] || (s[0] = (i) => {
      !i.defaultPrevented && i.detail > 1 && i.preventDefault();
    }) }), {
      default: gt(() => [Mt(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), ma = ga;
function fi(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const ba = ["for"], va = { class: "ck-entry" }, ya = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], _a = ["disabled"], xa = ["aria-label", "disabled"], wa = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Sa = ["role", "aria-label"], Ca = { key: 0 }, Ea = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], Ta = { "aria-hidden": "true" }, Ma = {
  key: 0,
  role: "status"
}, Aa = {
  key: 0,
  class: "ck-chips"
}, Oa = ["disabled", "aria-label", "onClick"], Pa = {
  key: 1,
  "aria-live": "polite"
}, $a = {
  __name: "ComboBox",
  props: /* @__PURE__ */ xn({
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
  emits: /* @__PURE__ */ xn(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, s = As(e, "modelValue"), i = t, r = qi(), l = Z(), o = Z(), a = Z(!1), d = Z(""), c = Z(-1), h = Ae(
      () => n.multiple ? s.value ?? [] : s.value == null ? [] : [s.value]
    ), _ = Ae(
      () => n.options.map(
        (w) => typeof w == "string" ? { value: w, label: w } : w
      )
    ), x = Ae(
      () => new Map(_.value.map((w) => [w.value, w.label]))
    ), m = Ae(
      () => _.value.map((w) => {
        const I = n.grouped ? w.group || "سایر" : "";
        return {
          item: w,
          key: I,
          term: fi(w.label + " " + I + " " + (w.keywords || ""))
        };
      })
    ), A = Ae(() => {
      const w = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const I = fi(d.value);
      for (const { item: F, key: ie, term: Ie } of m.value)
        Ie.includes(I) && (w.has(ie) || w.set(ie, []), w.get(ie).push(F));
      let P = 0;
      return Array.from(w, ([F, ie]) => ({
        name: F,
        rows: ie.map((Ie) => ({ ...Ie, index: P++ }))
      }));
    }), N = Ae(() => A.value.flatMap((w) => w.rows)), M = (w) => h.value.includes(w.value), O = (w) => w.disabled || !M(w) && n.multiple && n.max != null && h.value.length >= n.max, H = Ae(() => N.value.filter((w) => !O(w)));
    function $(w) {
      c.value = w, Rn(
        () => {
          var I, P;
          return (P = (I = l.value) == null ? void 0 : I.querySelector('[data-active="true"]')) == null ? void 0 : P.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function J() {
      var w;
      $(((w = H.value.find(M) || H.value[0]) == null ? void 0 : w.index) ?? -1);
    }
    nt(H, () => {
      a.value && J();
    }), nt(d, (w) => i("search", w)), nt(
      () => n.disabled,
      (w) => {
        w && ue();
      }
    );
    function xe() {
      o.value.focus(), a.value ? ue() : $e();
    }
    const re = Z();
    function me() {
      if (!a.value || !re.value) return;
      const w = l.value.getBoundingClientRect(), I = re.value, P = Math.max(w.width, 184), F = getComputedStyle(l.value).direction === "rtl" ? w.right - P : w.left, ie = innerHeight - w.bottom < 190 && w.top > innerHeight - w.bottom;
      Object.assign(I.style, {
        width: P + "px",
        left: Math.max(8, Math.min(F, innerWidth - P - 8)) + "px",
        top: ie ? "auto" : w.bottom + 5 + "px",
        bottom: ie ? innerHeight - w.top + 5 + "px" : "auto"
      });
    }
    nt(a, (w, I, P) => {
      !n.navigation || !w || (me(), window.addEventListener("scroll", me, !0), window.addEventListener("resize", me), P(() => {
        window.removeEventListener("scroll", me, !0), window.removeEventListener("resize", me);
      }));
    }, { flush: "post" });
    function $e() {
      n.disabled || a.value || (a.value = !0, J());
    }
    function ue() {
      a.value = !1, d.value = "", c.value = -1;
    }
    function qe(w) {
      s.value = h.value.filter((I) => I !== w), o.value.focus();
    }
    function lt(w) {
      !w || O(w) || (n.multiple ? (M(w) ? qe(w.value) : s.value = [...h.value, w.value], d.value = "") : (n.navigation ? i("navigate", w.value) : s.value = w.value, ue()), o.value.focus());
    }
    function bt(w) {
      if (w.isComposing) return;
      if (w.key === "Backspace" && n.multiple && !d.value && h.value.length) {
        w.preventDefault(), qe(h.value.at(-1));
        return;
      }
      if (w.key === "Escape" && a.value) {
        w.preventDefault(), w.stopPropagation(), ue();
        return;
      }
      if (w.key === "Tab") {
        ue();
        return;
      }
      if (w.key === "Enter" || !n.searchable && w.key === " ") {
        w.preventDefault(), a.value ? lt(N.value[c.value]) : $e();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(w.key) || n.searchable && ["Home", "End"].includes(w.key) && d.value)
        return;
      w.preventDefault();
      const I = H.value, P = a.value;
      if ($e(), !I.length) return;
      const F = I.findIndex((Ie) => Ie.index === c.value), ie = w.key === "Home" ? 0 : w.key === "End" ? I.length - 1 : P ? (F + (w.key === "ArrowDown" ? 1 : -1) + I.length) % I.length : w.key === "ArrowUp" ? I.length - 1 : Math.max(F, 0);
      $(I[ie].index);
    }
    function vt(w) {
      var I;
      !l.value.contains(w.target) && !((I = l.value.closest("dialog")) != null && I.contains(w.target)) && ue();
    }
    return Cs(() => document.addEventListener("pointerdown", vt)), Es(() => document.removeEventListener("pointerdown", vt)), (w, I) => (j(), U("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: l,
      onFocusout: I[4] || (I[4] = (P) => {
        l.value.contains(P.relatedTarget) || ue();
      })
    }, [
      ne("label", { for: Q(r) }, ee(e.label), 9, ba),
      ne("div", va, [
        ne("input", {
          ref_key: "input",
          ref: o,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((P) => P != null && P !== ""),
          id: Q(r),
          "aria-expanded": a.value,
          "aria-controls": Q(r) + "-list",
          "aria-activedescendant": a.value && c.value >= 0 ? Q(r) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: a.value && e.searchable ? d.value : e.multiple ? "" : x.value.get(s.value) ?? s.value ?? "",
          placeholder: a.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: bt,
          onClick: $e,
          onInput: I[0] || (I[0] = (P) => {
            $e(), d.value = P.target.value;
          })
        }, null, 40, ya),
        e.clearable && h.value.length ? (j(), U("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: I[1] || (I[1] = (P) => {
            s.value = e.multiple ? [] : null, ue(), o.value.focus();
          })
        }, " × ", 8, _a)) : Ce("", !0),
        ne("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": a.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: I[2] || (I[2] = Tn(() => {
          }, ["prevent"])),
          onClick: xe
        }, [...I[5] || (I[5] = [
          ne("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            ne("path", {
              d: "M3 6l5 5 5-5",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1)
        ])], 40, xa)
      ]),
      Dt(ne("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: re,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: Q(r) + "-list",
        onMousedown: I[3] || (I[3] = Tn(() => {
        }, ["prevent"]))
      }, [
        (j(!0), U(oe, null, un(A.value, (P) => (j(), U("div", {
          key: P.name,
          role: P.name ? "group" : void 0,
          "aria-label": P.name || void 0
        }, [
          P.name ? (j(), U("strong", Ca, ee(P.name), 1)) : Ce("", !0),
          (j(!0), U(oe, null, un(P.rows, (F) => (j(), U("div", {
            key: F.value,
            "data-value": F.value,
            role: "option",
            id: Q(r) + "-opt" + F.index,
            "aria-selected": M(F),
            "aria-disabled": !!O(F),
            "data-active": c.value === F.index,
            onClick: (ie) => lt(F)
          }, [
            At(ee(F.label), 1),
            ne("span", Ta, ee(M(F) ? "✓" : ""), 1)
          ], 8, Ea))), 128))
        ], 8, Sa))), 128)),
        N.value.length ? Ce("", !0) : (j(), U("p", Ma, ee(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, wa), [
        [vr, a.value]
      ]),
      e.multiple && h.value.length ? (j(), U("div", Aa, [
        (j(!0), U(oe, null, un(h.value, (P) => (j(), U("span", {
          class: "pill",
          key: P
        }, [
          At(ee(x.value.get(P) ?? P), 1),
          ne("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (x.value.get(P) ?? P),
            onClick: (F) => qe(P)
          }, " × ", 8, Oa)
        ]))), 128))
      ])) : Ce("", !0),
      e.multiple && e.max != null ? (j(), U("small", Pa, ee(h.value.length) + " از " + ee(e.max) + " انتخاب شده", 1)) : Ce("", !0)
    ], 544));
  }
}, Ia = {
  __name: "SelectBox",
  setup(e) {
    const t = Z(), n = al([]), s = Z(), i = Z(""), r = Z(!1), l = Z(!1);
    let o = "";
    function a() {
      var m, A, N;
      const c = (m = t.value) == null ? void 0 : m.querySelector("select");
      if (!c) return;
      const h = Array.from(c.options, (M, O) => ({ label: M.label, value: O, disabled: M.disabled })), _ = JSON.stringify(h);
      _ !== o && (n.value = h, o = _), s.value = c.selectedIndex < 0 ? null : c.selectedIndex, r.value = c.disabled, l.value = c.required && !c.value;
      const x = c.closest("label");
      i.value = c.getAttribute("aria-label") || ((N = (A = x == null ? void 0 : x.firstChild) == null ? void 0 : A.textContent) == null ? void 0 : N.trim()) || c.name || "انتخاب";
    }
    function d(c) {
      const h = t.value.querySelector("select");
      h.selectedIndex = c, h.dispatchEvent(new Event("change", { bubbles: !0 })), Rn(a);
    }
    return Cs(a), yn(a), (c, h) => (j(), U("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      ne("span", {
        hidden: "",
        onChange: a,
        onInvalidCapture: h[0] || (h[0] = Tn((_) => {
          var x;
          return (x = t.value.querySelector("input")) == null ? void 0 : x.focus();
        }, ["prevent"]))
      }, [
        Mt(c.$slots, "default")
      ], 32),
      te($a, {
        label: i.value,
        options: n.value,
        disabled: r.value,
        required: l.value,
        searchable: n.value.length > 6,
        "model-value": s.value,
        "onUpdate:modelValue": d
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, Ra = { class: "ck-field" }, ka = ["aria-required", "id", "aria-describedby", "aria-invalid"], Va = ["value"], Fa = ["aria-required", "id", "aria-describedby", "aria-invalid"], Da = ["aria-required", "id", "aria-describedby", "aria-invalid"], ja = ["id"], Na = { key: 1 }, Nt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ xn({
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
    const t = As(e, "modelValue"), n = qi();
    return (s, i) => (j(), U("div", Ra, [
      te(Q(ma), { for: Q(n) }, {
        default: gt(() => [
          At(ee(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (j(), Be(Ia, { key: 0 }, {
        default: gt(() => [
          Dt(ne("select", dt(s.$attrs, {
            "aria-required": !!s.$attrs.required || s.$attrs.required === "",
            id: Q(n),
            "onUpdate:modelValue": i[0] || (i[0] = (r) => t.value = r),
            "aria-describedby": Q(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (j(!0), U(oe, null, un(e.options, (r) => (j(), U("option", {
              key: r,
              value: r
            }, ee(r), 9, Va))), 128))
          ], 16, ka), [
            [yr, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Dt((j(), U("textarea", dt({ key: 1 }, s.$attrs, {
        "aria-required": !!s.$attrs.required || s.$attrs.required === "",
        id: Q(n),
        "onUpdate:modelValue": i[1] || (i[1] = (r) => t.value = r),
        "aria-describedby": Q(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Fa)), [
        [os, t.value]
      ]) : Dt((j(), U("input", dt({ key: 2 }, s.$attrs, {
        "aria-required": !!s.$attrs.required || s.$attrs.required === "",
        id: Q(n),
        "onUpdate:modelValue": i[2] || (i[2] = (r) => t.value = r),
        "aria-describedby": Q(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Da)), [
        [zo, t.value]
      ]),
      Mt(s.$slots, "action", { id: Q(n) }),
      Dt(ne("small", {
        id: Q(n) + "-hint",
        class: ht({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        !e.error && e.help ? Mt(s.$slots, "hintIcon", { key: 0 }) : Ce("", !0),
        At(ee(e.error || e.help), 1),
        e.counter && !e.error && s.$attrs.maxlength ? (j(), U("span", Na, ee(String(t.value ?? "").length) + " از " + ee(s.$attrs.maxlength) + " نویسه", 1)) : Ce("", !0)
      ], 10, ja), [
        [vr, e.error || e.help || e.counter]
      ])
    ]));
  }
}), La = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Ha = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Er = {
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
    return (t, n) => (j(), U("button", {
      type: e.type,
      class: ht(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (j(), U("span", Ha)) : Mt(t.$slots, "icon", { key: 1 }),
      Mt(t.$slots, "default")
    ], 10, La));
  }
}, Ua = ["width", "height"], Ba = ["innerHTML"], qa = ["href"], Tr = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (n, s) => (j(), U("svg", {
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
      Q(t) ? (j(), U("g", {
        key: 0,
        innerHTML: Q(t)[e.name]
      }, null, 8, Ba)) : (j(), U("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, qa))
    ], 8, Ua));
  }
}, di = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ xn({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = As(e, "modelValue"), n = Z(!1);
    return nt(t, (s) => {
      s || (n.value = !1);
    }), (s, i) => (j(), Be(Nt, dt({
      modelValue: t.value,
      "onUpdate:modelValue": i[1] || (i[1] = (r) => t.value = r)
    }, s.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: gt(({ id: r }) => [
        te(Er, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": r,
          "aria-pressed": n.value,
          onClick: i[0] || (i[0] = (l) => n.value = !n.value)
        }, {
          default: gt(() => [
            te(Tr, {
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
}), Ka = ["autocomplete"], Wa = { key: 0 }, za = { key: 1 }, Ga = {
  key: 2,
  class: "account-name"
}, Ja = ["role"], Ya = ["href"], Xa = ["href"], Za = {
  __name: "AuthPages",
  props: {
    id: String,
    request: Function,
    en: Boolean
  },
  setup(e) {
    const t = e, n = (N, M) => t.en ? M : N, s = Z(!1), i = Z(!1), r = Z(""), l = Z(""), o = Z(""), a = Z(""), d = Z(!1), c = Z(""), h = Z(""), _ = Z(""), x = Ae(() => o.value.trim().replace(/[۰-۹٠-٩]/g, (N) => String(N.charCodeAt(0) & 15))), m = Ae(() => {
      if (t.id !== "signup") return {};
      const N = {}, M = (O) => new TextEncoder().encode(O).length;
      for (const [O, H] of Object.entries({
        firstName: r.value,
        lastName: l.value
      }))
        (!new RegExp("\\p{L}", "u").test(H) || new RegExp("\\p{Cc}", "u").test(H.trim())) && (N[O] = O === "firstName" ? n("نام را وارد کنید.", "Enter a first name.") : n("نام خانوادگی را وارد کنید.", "Enter a last name."));
      return M(r.value.trim() + " " + l.value.trim()) > 150 && (N.lastName = n(
        "نام و نام خانوادگی بیش از حد طولانی است.",
        "Full name is too long."
      )), /^09[0-9]{9}$/.test(x.value) || (N.phone = n("شماره همراه ۱۱ رقمی را با ۰۹ وارد کنید.", "Enter an 11-digit mobile number starting with 09.")), (Array.from(h.value).length < 12 || M(h.value) > 256) && (N.password = n(
        "حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت وارد کنید.",
        "Use at least 12 characters and at most 256 bytes."
      )), a.value ? a.value !== h.value && (N.confirmPassword = n(
        "تکرار رمز عبور با رمز عبور یکسان نیست.",
        "Passwords do not match."
      )) : N.confirmPassword = n(
        "رمز عبور را دوباره وارد کنید.",
        "Repeat your password."
      ), N;
    });
    async function A(N) {
      var O;
      if (s.value) return;
      i.value = !1, d.value = !0;
      const M = Object.keys(m.value)[0];
      if (M) {
        (O = N.target.elements.namedItem(M)) == null || O.focus();
        return;
      }
      {
        const H = N.target.querySelector("input:invalid");
        if (H) {
          _.value = H.type === "email" ? n("نشانی ایمیل معتبر وارد کنید.", "Enter a valid email address.") : n("رمز عبور را با طول مجاز وارد کنید.", "Enter a valid password."), H.focus();
          return;
        }
      }
      if (t.request) {
        s.value = !0;
        try {
          _.value = await t.request({
            firstName: r.value.trim(),
            lastName: l.value.trim(),
            phone: x.value,
            confirmPassword: a.value,
            email: c.value.trim(),
            password: h.value
          }), !_.value && t.id === "signup" && (r.value = l.value = o.value = c.value = h.value = a.value = "", d.value = !1, i.value = !0, _.value = n("درخواست بررسی شد. حساب جدید پس از تأیید مدیر فعال می‌شود.", "New accounts require administrator approval before sign-in."));
        } catch {
          _.value = n(
            "اتصال برقرار نشد. دوباره تلاش کنید.",
            "Connection failed. Try again."
          );
        } finally {
          s.value = !1;
        }
        return;
      }
      i.value = !0, _.value = "نمونه با موفقیت تأیید شد.", d.value = !1, a.value = h.value = "";
    }
    return (N, M) => (j(), U("form", {
      class: ht(["suite auth-preview", { "signup-form": e.id === "signup" }]),
      autocomplete: e.request ? "on" : "off",
      novalidate: "",
      onSubmit: Tn(A, ["prevent"]),
      onInput: M[6] || (M[6] = (O) => _.value = "")
    }, [
      ne("h2", null, ee(e.id === "login" ? n("ورود به کاروانک", "Sign in to Carvanak") : n("ایجاد حساب کاربری", "Create account")), 1),
      e.request && e.id === "signup" ? (j(), U("small", Wa, ee(n("ورود پس از تأیید مدیر امکان‌پذیر است.", "Sign-in requires administrator approval.")), 1)) : e.request ? Ce("", !0) : (j(), U("small", za, "نمونهٔ محلی · از اطلاعات آزمایشی استفاده کنید.")),
      e.id === "signup" ? (j(), U("div", Ga, [
        te(Nt, {
          label: n("نام", "First name"),
          autocomplete: "given-name",
          name: "firstName",
          required: "",
          modelValue: r.value,
          "onUpdate:modelValue": M[0] || (M[0] = (O) => r.value = O),
          error: d.value ? m.value.firstName : ""
        }, null, 8, ["label", "modelValue", "error"]),
        te(Nt, {
          label: n("نام خانوادگی", "Last name"),
          autocomplete: "family-name",
          name: "lastName",
          required: "",
          modelValue: l.value,
          "onUpdate:modelValue": M[1] || (M[1] = (O) => l.value = O),
          error: d.value ? m.value.lastName : ""
        }, null, 8, ["label", "modelValue", "error"])
      ])) : Ce("", !0),
      te(Nt, {
        label: n("ایمیل", "Email"),
        autocomplete: "username",
        name: "email",
        type: "email",
        placeholder: "name@example.com",
        dir: "ltr",
        required: "",
        modelValue: c.value,
        "onUpdate:modelValue": M[2] || (M[2] = (O) => c.value = O)
      }, null, 8, ["label", "modelValue"]),
      e.id === "signup" ? (j(), Be(Nt, {
        key: 3,
        label: n("شماره همراه", "Mobile number"),
        name: "phone",
        type: "tel",
        autocomplete: "tel-national",
        dir: "ltr",
        placeholder: "09xxxxxxxxx",
        required: "",
        modelValue: o.value,
        "onUpdate:modelValue": M[3] || (M[3] = (O) => o.value = O),
        error: d.value ? m.value.phone : ""
      }, null, 8, ["label", "modelValue", "error"])) : Ce("", !0),
      te(di, {
        label: n("رمز عبور", "Password"),
        name: "password",
        "show-label": n("نمایش رمز عبور", "Show password"),
        autocomplete: e.id === "signup" ? "new-password" : "current-password",
        required: "",
        minlength: e.id === "signup" ? 12 : 1,
        help: e.id === "signup" ? n("حداقل ۱۲ نویسه", "At least 12 characters") : "",
        error: d.value ? m.value.password : "",
        modelValue: h.value,
        "onUpdate:modelValue": M[4] || (M[4] = (O) => h.value = O)
      }, null, 8, ["label", "show-label", "autocomplete", "minlength", "help", "error", "modelValue"]),
      e.id === "signup" ? (j(), Be(di, {
        key: 4,
        name: "confirmPassword",
        label: n("تکرار رمز عبور", "Repeat password"),
        "show-label": n("نمایش تکرار رمز عبور", "Show repeated password"),
        autocomplete: "new-password",
        required: "",
        error: d.value || a.value ? m.value.confirmPassword : "",
        modelValue: a.value,
        "onUpdate:modelValue": M[5] || (M[5] = (O) => a.value = O)
      }, null, 8, ["label", "show-label", "error", "modelValue"])) : Ce("", !0),
      te(Er, {
        class: ht({ "signup-submit": e.id === "signup" }),
        type: "submit",
        busy: s.value
      }, {
        default: gt(() => [
          At(ee(e.id === "login" ? n("ورود", "Sign in") : n("ایجاد حساب کاربری", "Create account")), 1)
        ]),
        _: 1
      }, 8, ["class", "busy"]),
      _.value ? (j(), U("output", {
        key: 5,
        role: i.value ? "status" : "alert"
      }, ee(_.value), 9, Ja)) : Ce("", !0),
      e.request ? (j(), U("a", {
        key: 6,
        href: e.id === "signup" ? "/admin" : "/admin/signup"
      }, ee(e.id === "signup" ? n("ورود به حساب کاربری", "Sign in") : n("ایجاد حساب کاربری", "Create account")), 9, Ya)) : (j(), U("a", {
        key: 7,
        href: e.id === "login" ? "#signup" : "#login"
      }, ee(e.id === "login" ? "ایجاد حساب کاربری" : "بازگشت به ورود"), 9, Xa))
    ], 42, Ka));
  }
}, Qa = { class: "status-art" }, eu = {
  viewBox: "0 0 180 104",
  width: "216",
  "aria-hidden": "true"
}, tu = {
  transform: "translate(40 4)",
  "stroke-width": "4",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, nu = ["d"], su = { key: 0 }, iu = ["href"], ru = {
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
    return (s, i) => (j(), U("div", Qa, [
      (j(), U("svg", eu, [
        i[1] || (i[1] = ne("circle", {
          cx: "90",
          cy: "52",
          r: "51",
          fill: "var(--primary-soft)"
        }, null, -1)),
        ne("g", tu, [
          ne("path", {
            d: n[e.id][2],
            stroke: "var(--primary-text)"
          }, null, 8, nu),
          i[0] || (i[0] = ne("path", {
            d: "M-17 36h14m-7-7v14M93 70h12m-6-6v12",
            stroke: "var(--accent)"
          }, null, -1))
        ])
      ])),
      e.id !== "development" ? (j(), U("strong", su, ee(e.id), 1)) : Ce("", !0),
      ne("h2", null, ee((e.en ? t : n)[e.id][0]), 1),
      ne("p", null, ee((e.en ? t : n)[e.id][1]), 1),
      ne("a", {
        href: e.home || (e.id === "403" ? "#login" : "#table")
      }, ee(e.home ? e.en ? "Back to administration" : "بازگشت به پنل مدیریت" : e.id === "403" ? "ورود با حساب دیگر" : "بازگشت به فهرست"), 9, iu)
    ]));
  }
}, lu = { class: "access" }, ou = ["aria-pressed", "aria-label"], au = {
  __name: "Access",
  setup(e) {
    const t = document.body.dataset.mode, n = t === "signup", s = document.documentElement.lang === "en", i = (o, a) => s ? a : o, r = Z(localStorage.getItem("admin-theme") === "dark");
    so(() => {
      document.body.classList.toggle("dark", r.value), localStorage.setItem("admin-theme", r.value ? "dark" : "light");
    });
    async function l({ firstName: o, lastName: a, phone: d, email: c, password: h, confirmPassword: _ }) {
      const x = await fetch(n ? "/admin/signup" : "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
        body: JSON.stringify(
          n ? { firstName: o, lastName: a, phone: d, email: c, password: h, confirmPassword: _ } : { Email: c, Password: h }
        )
      });
      return x.status === 204 ? (n || location.replace("/admin"), "") : x.status === 429 ? i(
        "کمی صبر کنید و دوباره تلاش کنید.",
        "Please wait before trying again."
      ) : x.status >= 500 ? i(
        "سرویس در دسترس نیست. دوباره تلاش کنید.",
        "Service unavailable. Try again."
      ) : n ? i(
        "ایجاد حساب کاربری ممکن نشد. اطلاعات فرم را بررسی کنید.",
        "Check the account details."
      ) : i("ایمیل یا رمز عبور درست نیست.", "Incorrect email or password.");
    }
    return (o, a) => (j(), U("main", lu, [
      ne("button", {
        class: "icon outline",
        "aria-pressed": r.value,
        "aria-label": i("تغییر روشنایی", "Toggle theme"),
        onClick: a[0] || (a[0] = (d) => r.value = !r.value)
      }, [
        te(Tr, {
          name: r.value ? "sun" : "moon"
        }, null, 8, ["name"])
      ], 8, ou),
      n || Q(t) === "login" ? (j(), Be(Za, {
        key: 0,
        id: Q(t),
        request: l,
        en: s
      }, null, 8, ["id"])) : (j(), Be(ru, {
        key: 1,
        id: Q(t),
        en: s,
        home: "/admin"
      }, null, 8, ["id"]))
    ]));
  }
};
Qo(au).mount("#lab");
