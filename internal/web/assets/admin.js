function Vo() {
  const e = document.createElement("div");
  e.className = "admin-hint", e.setAttribute("aria-hidden", "true"), e.hidden = !0, document.body.append(e);
  let t = null, l;
  function n() {
    clearTimeout(l), e.hidden = !0, t != null && t.dataset.hintTitle && (t.title = t.dataset.hintTitle, delete t.dataset.hintTitle), t = null;
  }
  function a(i) {
    var u;
    const s = (u = i.target) == null ? void 0 : u.closest("button[aria-label],a[aria-label],summary[aria-label],.workbar a[title]");
    if (!s || t === s || !s.querySelector("svg") || s.closest("dialog")) return;
    const o = s.getAttribute("aria-label") || s.title, d = s.closest(".nav-small .workbar");
    !o || !d && (s.closest(".workbar") || s.innerText.trim()) || (n(), t = s, s.title && (s.dataset.hintTitle = s.title, s.removeAttribute("title")), l = window.setTimeout(() => {
      if (!s.isConnected) return n();
      e.textContent = o, e.hidden = !1;
      const c = s.getBoundingClientRect(), h = e.offsetWidth, p = e.offsetHeight;
      let y = c.left + (c.width - h) / 2, g = c.top - p - 8;
      s.closest(".workbar") ? (y = c.left > h + 8 ? c.left - h - 8 : c.right + 8, g = c.top + (c.height - p) / 2) : g < 6 && (g = c.bottom + 8), e.style.left = Math.max(6, Math.min(y, innerWidth - h - 6)) + "px", e.style.top = Math.max(6, Math.min(g, innerHeight - p - 6)) + "px";
    }, 280));
  }
  document.addEventListener("pointerover", (i) => {
    i.pointerType === "mouse" && a(i);
  }), document.addEventListener("focusin", a);
  for (const i of ["pointerout", "focusout"]) document.addEventListener(i, (s) => {
    t && !t.contains(s.relatedTarget) && n();
  });
  document.addEventListener("keydown", (i) => {
    i.key === "Escape" && n();
  }), document.addEventListener("scroll", n, !0), document.addEventListener("click", n, !0), window.addEventListener("resize", n);
}
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Aa(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const qe = {}, gl = [], Ut = () => {
}, es = () => !1, qn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ea = (e) => e.startsWith("onUpdate:"), it = Object.assign, Oa = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, Io = Object.prototype.hasOwnProperty, Be = (e, t) => Io.call(e, t), Te = Array.isArray, bl = (e) => Zl(e) === "[object Map]", Pl = (e) => Zl(e) === "[object Set]", ai = (e) => Zl(e) === "[object Date]", Ae = (e) => typeof e == "function", Ze = (e) => typeof e == "string", Vt = (e) => typeof e == "symbol", We = (e) => e !== null && typeof e == "object", ts = (e) => (We(e) || Ae(e)) && Ae(e.then) && Ae(e.catch), ls = Object.prototype.toString, Zl = (e) => ls.call(e), Po = (e) => Zl(e).slice(8, -1), ns = (e) => Zl(e) === "[object Object]", Ma = (e) => Ze(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, jl = /* @__PURE__ */ Aa(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Dn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, To = /-\w/g, Ct = Dn(
  (e) => e.replace(To, (t) => t.slice(1).toUpperCase())
), Uo = /\B([A-Z])/g, Kt = Dn(
  (e) => e.replace(Uo, "-$1").toLowerCase()
), Ln = Dn((e) => e.charAt(0).toUpperCase() + e.slice(1)), Qn = Dn(
  (e) => e ? `on${Ln(e)}` : ""
), ht = (e, t) => !Object.is(e, t), cn = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, as = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, gn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let ii;
const Fn = () => ii || (ii = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Yt(e) {
  if (Te(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = Ze(n) ? Mo(n) : Yt(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (Ze(e) || We(e))
    return e;
}
const Ao = /;(?![^(]*\))/g, Eo = /:([^]+)/, Oo = /\/\*[^]*?\*\//g;
function Mo(e) {
  const t = {};
  return e.replace(Oo, "").split(Ao).forEach((l) => {
    if (l) {
      const n = l.split(Eo);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Ye(e) {
  let t = "";
  if (Ze(e))
    t = e;
  else if (Te(e))
    for (let l = 0; l < e.length; l++) {
      const n = Ye(e[l]);
      n && (t += n + " ");
    }
  else if (We(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const Ro = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", No = /* @__PURE__ */ Aa(Ro);
function is(e) {
  return !!e || e === "";
}
function jo(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = cl(e[n], t[n]);
  return l;
}
function cl(e, t) {
  if (e === t) return !0;
  let l = ai(e), n = ai(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = Vt(e), n = Vt(t), l || n)
    return e === t;
  if (l = Te(e), n = Te(t), l || n)
    return l && n ? jo(e, t) : !1;
  if (l = We(e), n = We(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), d = t.hasOwnProperty(s);
      if (o && !d || !o && d || !cl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Ra(e, t) {
  return e.findIndex((l) => cl(l, t));
}
const ss = (e) => !!(e && e.__v_isRef === !0), v = (e) => Ze(e) ? e : e == null ? "" : Te(e) || We(e) && (e.toString === ls || !Ae(e.toString)) ? ss(e) ? v(e.value) : JSON.stringify(e, os, 2) : String(e), os = (e, t) => ss(t) ? os(e, t.value) : bl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[Zn(n, i) + " =>"] = a, l),
    {}
  )
} : Pl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => Zn(l))
} : Vt(t) ? Zn(t) : We(t) && !Te(t) && !ns(t) ? String(t) : t, Zn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Vt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let mt;
class qo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = mt, !t && mt && (this.index = (mt.scopes || (mt.scopes = [])).push(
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
      const l = mt;
      try {
        return mt = this, t();
      } finally {
        mt = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = mt, mt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (mt = this.prevScope, this.prevScope = void 0);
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
function Do() {
  return mt;
}
let Ke;
const _n = /* @__PURE__ */ new WeakSet();
class us {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, mt && mt.active && mt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, _n.has(this) && (_n.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ds(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, si(this), cs(this);
    const t = Ke, l = xt;
    Ke = this, xt = !0;
    try {
      return this.fn();
    } finally {
      fs(this), Ke = t, xt = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        qa(t);
      this.deps = this.depsTail = void 0, si(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? _n.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    ca(this) && this.run();
  }
  get dirty() {
    return ca(this);
  }
}
let rs = 0, ql, Dl;
function ds(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Dl, Dl = e;
    return;
  }
  e.next = ql, ql = e;
}
function Na() {
  rs++;
}
function ja() {
  if (--rs > 0)
    return;
  if (Dl) {
    let t = Dl;
    for (Dl = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; ql; ) {
    let t = ql;
    for (ql = void 0; t; ) {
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
function cs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function fs(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), qa(n), Lo(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function ca(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (vs(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function vs(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Wl) || (e.globalVersion = Wl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ca(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = Ke, n = xt;
  Ke = e, xt = !0;
  try {
    cs(e);
    const a = e.fn(e._value);
    (t.version === 0 || ht(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    Ke = l, xt = n, fs(e), e.flags &= -3;
  }
}
function qa(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      qa(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function Lo(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let xt = !0;
const ms = [];
function Ft() {
  ms.push(xt), xt = !1;
}
function Bt() {
  const e = ms.pop();
  xt = e === void 0 ? !0 : e;
}
function si(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = Ke;
    Ke = void 0;
    try {
      t();
    } finally {
      Ke = l;
    }
  }
}
let Wl = 0;
class Fo {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Bn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ke || !xt || Ke === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== Ke)
      l = this.activeLink = new Fo(Ke, this), Ke.deps ? (l.prevDep = Ke.depsTail, Ke.depsTail.nextDep = l, Ke.depsTail = l) : Ke.deps = Ke.depsTail = l, hs(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = Ke.depsTail, l.nextDep = void 0, Ke.depsTail.nextDep = l, Ke.depsTail = l, Ke.deps === l && (Ke.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, Wl++, this.notify(t);
  }
  notify(t) {
    Na();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      ja();
    }
  }
}
function hs(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        hs(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const fa = /* @__PURE__ */ new WeakMap(), rl = Symbol(
  ""
), va = Symbol(
  ""
), Kl = Symbol(
  ""
);
function ot(e, t, l) {
  if (xt && Ke) {
    let n = fa.get(e);
    n || fa.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new Bn()), a.map = n, a.key = l), a.track();
  }
}
function qt(e, t, l, n, a, i) {
  const s = fa.get(e);
  if (!s) {
    Wl++;
    return;
  }
  const o = (d) => {
    d && d.trigger();
  };
  if (Na(), t === "clear")
    s.forEach(o);
  else {
    const d = Te(e), u = d && Ma(l);
    if (d && l === "length") {
      const c = Number(n);
      s.forEach((h, p) => {
        (p === "length" || p === Kl || !Vt(p) && p >= c) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), u && o(s.get(Kl)), t) {
        case "add":
          d ? u && o(s.get("length")) : (o(s.get(rl)), bl(e) && o(s.get(va)));
          break;
        case "delete":
          d || (o(s.get(rl)), bl(e) && o(s.get(va)));
          break;
        case "set":
          bl(e) && o(s.get(rl));
          break;
      }
  }
  ja();
}
function vl(e) {
  const t = Fe(e);
  return t === e ? t : (ot(t, "iterate", Kl), $t(e) ? t : t.map(lt));
}
function zn(e) {
  return ot(e = Fe(e), "iterate", Kl), e;
}
const Bo = {
  __proto__: null,
  [Symbol.iterator]() {
    return ea(this, Symbol.iterator, lt);
  },
  concat(...e) {
    return vl(this).concat(
      ...e.map((t) => Te(t) ? vl(t) : t)
    );
  },
  entries() {
    return ea(this, "entries", (e) => (e[1] = lt(e[1]), e));
  },
  every(e, t) {
    return Rt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Rt(this, "filter", e, t, (l) => l.map(lt), arguments);
  },
  find(e, t) {
    return Rt(this, "find", e, t, lt, arguments);
  },
  findIndex(e, t) {
    return Rt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Rt(this, "findLast", e, t, lt, arguments);
  },
  findLastIndex(e, t) {
    return Rt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Rt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ta(this, "includes", e);
  },
  indexOf(...e) {
    return ta(this, "indexOf", e);
  },
  join(e) {
    return vl(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ta(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Rt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ol(this, "pop");
  },
  push(...e) {
    return Ol(this, "push", e);
  },
  reduce(e, ...t) {
    return oi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return oi(this, "reduceRight", e, t);
  },
  shift() {
    return Ol(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Rt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ol(this, "splice", e);
  },
  toReversed() {
    return vl(this).toReversed();
  },
  toSorted(e) {
    return vl(this).toSorted(e);
  },
  toSpliced(...e) {
    return vl(this).toSpliced(...e);
  },
  unshift(...e) {
    return Ol(this, "unshift", e);
  },
  values() {
    return ea(this, "values", lt);
  }
};
function ea(e, t, l) {
  const n = zn(e), a = n[t]();
  return n !== e && !$t(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const zo = Array.prototype;
function Rt(e, t, l, n, a, i) {
  const s = zn(e), o = s !== e && !$t(e), d = s[t];
  if (d !== zo[t]) {
    const h = d.apply(e, i);
    return o ? lt(h) : h;
  }
  let u = l;
  s !== e && (o ? u = function(h, p) {
    return l.call(this, lt(h), p, e);
  } : l.length > 2 && (u = function(h, p) {
    return l.call(this, h, p, e);
  }));
  const c = d.call(s, u, n);
  return o && a ? a(c) : c;
}
function oi(e, t, l, n) {
  const a = zn(e);
  let i = l;
  return a !== e && ($t(e) ? l.length > 3 && (i = function(s, o, d) {
    return l.call(this, s, o, d, e);
  }) : i = function(s, o, d) {
    return l.call(this, s, lt(o), d, e);
  }), a[t](i, ...n);
}
function ta(e, t, l) {
  const n = Fe(e);
  ot(n, "iterate", Kl);
  const a = n[t](...l);
  return (a === -1 || a === !1) && Ba(l[0]) ? (l[0] = Fe(l[0]), n[t](...l)) : a;
}
function Ol(e, t, l = []) {
  Ft(), Na();
  const n = Fe(e)[t].apply(e, l);
  return ja(), Bt(), n;
}
const Ho = /* @__PURE__ */ Aa("__proto__,__v_isRef,__isVue"), ps = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Vt)
);
function Wo(e) {
  Vt(e) || (e = String(e));
  const t = Fe(this);
  return ot(t, "has", e), t.hasOwnProperty(e);
}
class ys {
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
      return n === (a ? i ? tu : ws : i ? ks : bs).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = Te(t);
    if (!a) {
      let d;
      if (s && (d = Bo[l]))
        return d;
      if (l === "hasOwnProperty")
        return Wo;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      at(t) ? t : n
    );
    if ((Vt(l) ? ps.has(l) : Ho(l)) || (a || ot(t, "get", l), i))
      return o;
    if (at(o)) {
      const d = s && Ma(l) ? o : o.value;
      return a && We(d) ? ha(d) : d;
    }
    return We(o) ? a ? ha(o) : La(o) : o;
  }
}
class gs extends ys {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const d = el(i);
      if (!$t(n) && !el(n) && (i = Fe(i), n = Fe(n)), !Te(t) && at(i) && !at(n))
        return d || (i.value = n), !0;
    }
    const s = Te(t) && Ma(l) ? Number(l) < t.length : Be(t, l), o = Reflect.set(
      t,
      l,
      n,
      at(t) ? t : a
    );
    return t === Fe(a) && (s ? ht(n, i) && qt(t, "set", l, n) : qt(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Be(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && qt(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!Vt(l) || !ps.has(l)) && ot(t, "has", l), n;
  }
  ownKeys(t) {
    return ot(
      t,
      "iterate",
      Te(t) ? "length" : rl
    ), Reflect.ownKeys(t);
  }
}
class Ko extends ys {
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
const Jo = /* @__PURE__ */ new gs(), Go = /* @__PURE__ */ new Ko(), Xo = /* @__PURE__ */ new gs(!0);
const ma = (e) => e, nn = (e) => Reflect.getPrototypeOf(e);
function Yo(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Fe(a), s = bl(i), o = e === "entries" || e === Symbol.iterator && s, d = e === "keys" && s, u = a[e](...n), c = l ? ma : t ? bn : lt;
    return !t && ot(
      i,
      "iterate",
      d ? va : rl
    ), {
      // iterator protocol
      next() {
        const { value: h, done: p } = u.next();
        return p ? { value: h, done: p } : {
          value: o ? [c(h[0]), c(h[1])] : c(h),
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
function an(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Qo(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Fe(i), o = Fe(a);
      e || (ht(a, o) && ot(s, "get", a), ot(s, "get", o));
      const { has: d } = nn(s), u = t ? ma : e ? bn : lt;
      if (d.call(s, a))
        return u(i.get(a));
      if (d.call(s, o))
        return u(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && ot(Fe(a), "iterate", rl), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Fe(i), o = Fe(a);
      return e || (ht(a, o) && ot(s, "has", a), ot(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, d = Fe(o), u = t ? ma : e ? bn : lt;
      return !e && ot(d, "iterate", rl), o.forEach((c, h) => a.call(i, u(c), u(h), s));
    }
  };
  return it(
    l,
    e ? {
      add: an("add"),
      set: an("set"),
      delete: an("delete"),
      clear: an("clear")
    } : {
      add(a) {
        !t && !$t(a) && !el(a) && (a = Fe(a));
        const i = Fe(this);
        return nn(i).has.call(i, a) || (i.add(a), qt(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !$t(i) && !el(i) && (i = Fe(i));
        const s = Fe(this), { has: o, get: d } = nn(s);
        let u = o.call(s, a);
        u || (a = Fe(a), u = o.call(s, a));
        const c = d.call(s, a);
        return s.set(a, i), u ? ht(i, c) && qt(s, "set", a, i) : qt(s, "add", a, i), this;
      },
      delete(a) {
        const i = Fe(this), { has: s, get: o } = nn(i);
        let d = s.call(i, a);
        d || (a = Fe(a), d = s.call(i, a)), o && o.call(i, a);
        const u = i.delete(a);
        return d && qt(i, "delete", a, void 0), u;
      },
      clear() {
        const a = Fe(this), i = a.size !== 0, s = a.clear();
        return i && qt(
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
    l[a] = Yo(a, e, t);
  }), l;
}
function Da(e, t) {
  const l = Qo(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Be(l, a) && a in n ? l : n,
    a,
    i
  );
}
const Zo = {
  get: /* @__PURE__ */ Da(!1, !1)
}, _o = {
  get: /* @__PURE__ */ Da(!1, !0)
}, eu = {
  get: /* @__PURE__ */ Da(!0, !1)
};
const bs = /* @__PURE__ */ new WeakMap(), ks = /* @__PURE__ */ new WeakMap(), ws = /* @__PURE__ */ new WeakMap(), tu = /* @__PURE__ */ new WeakMap();
function lu(e) {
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
function nu(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : lu(Po(e));
}
function La(e) {
  return el(e) ? e : Fa(
    e,
    !1,
    Jo,
    Zo,
    bs
  );
}
function au(e) {
  return Fa(
    e,
    !1,
    Xo,
    _o,
    ks
  );
}
function ha(e) {
  return Fa(
    e,
    !0,
    Go,
    eu,
    ws
  );
}
function Fa(e, t, l, n, a) {
  if (!We(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = nu(e);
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
function kl(e) {
  return el(e) ? kl(e.__v_raw) : !!(e && e.__v_isReactive);
}
function el(e) {
  return !!(e && e.__v_isReadonly);
}
function $t(e) {
  return !!(e && e.__v_isShallow);
}
function Ba(e) {
  return e ? !!e.__v_raw : !1;
}
function Fe(e) {
  const t = e && e.__v_raw;
  return t ? Fe(t) : e;
}
function iu(e) {
  return !Be(e, "__v_skip") && Object.isExtensible(e) && as(e, "__v_skip", !0), e;
}
const lt = (e) => We(e) ? La(e) : e, bn = (e) => We(e) ? ha(e) : e;
function at(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function V(e) {
  return Cs(e, !1);
}
function pl(e) {
  return Cs(e, !0);
}
function Cs(e, t) {
  return at(e) ? e : new su(e, t);
}
class su {
  constructor(t, l) {
    this.dep = new Bn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Fe(t), this._value = l ? t : lt(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || $t(t) || el(t);
    t = n ? t : Fe(t), ht(t, l) && (this._rawValue = t, this._value = n ? t : lt(t), this.dep.trigger());
  }
}
function X(e) {
  return at(e) ? e.value : e;
}
const ou = {
  get: (e, t, l) => t === "__v_raw" ? e : X(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return at(a) && !at(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function $s(e) {
  return kl(e) ? e : new Proxy(e, ou);
}
class uu {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new Bn(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function ru(e) {
  return new uu(e);
}
class du {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new Bn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Wl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ke !== this)
      return ds(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return vs(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function cu(e, t, l = !1) {
  let n, a;
  return Ae(e) ? n = e : (n = e.get, a = e.set), new du(n, a, l);
}
const sn = {}, kn = /* @__PURE__ */ new WeakMap();
let il;
function fu(e, t = !1, l = il) {
  if (l) {
    let n = kn.get(l);
    n || kn.set(l, n = []), n.push(e);
  }
}
function vu(e, t, l = qe) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: d } = l, u = (S) => a ? S : $t(S) || a === !1 || a === 0 ? Dt(S, 1) : Dt(S);
  let c, h, p, y, g = !1, k = !1;
  if (at(e) ? (h = () => e.value, g = $t(e)) : kl(e) ? (h = () => u(e), g = !0) : Te(e) ? (k = !0, g = e.some((S) => kl(S) || $t(S)), h = () => e.map((S) => {
    if (at(S))
      return S.value;
    if (kl(S))
      return u(S);
    if (Ae(S))
      return d ? d(S, 2) : S();
  })) : Ae(e) ? t ? h = d ? () => d(e, 2) : e : h = () => {
    if (p) {
      Ft();
      try {
        p();
      } finally {
        Bt();
      }
    }
    const S = il;
    il = c;
    try {
      return d ? d(e, 3, [y]) : e(y);
    } finally {
      il = S;
    }
  } : h = Ut, t && a) {
    const S = h, N = a === !0 ? 1 / 0 : a;
    h = () => Dt(S(), N);
  }
  const $ = Do(), b = () => {
    c.stop(), $ && $.active && Oa($.effects, c);
  };
  if (i && t) {
    const S = t;
    t = (...N) => {
      S(...N), b();
    };
  }
  let U = k ? new Array(e.length).fill(sn) : sn;
  const R = (S) => {
    if (!(!(c.flags & 1) || !c.dirty && !S))
      if (t) {
        const N = c.run();
        if (a || g || (k ? N.some((q, K) => ht(q, U[K])) : ht(N, U))) {
          p && p();
          const q = il;
          il = c;
          try {
            const K = [
              N,
              // pass undefined as the old value when it's changed for the first time
              U === sn ? void 0 : k && U[0] === sn ? [] : U,
              y
            ];
            U = N, d ? d(t, 3, K) : (
              // @ts-expect-error
              t(...K)
            );
          } finally {
            il = q;
          }
        }
      } else
        c.run();
  };
  return o && o(R), c = new us(h), c.scheduler = s ? () => s(R, !1) : R, y = (S) => fu(S, !1, c), p = c.onStop = () => {
    const S = kn.get(c);
    if (S) {
      if (d)
        d(S, 4);
      else
        for (const N of S) N();
      kn.delete(c);
    }
  }, t ? n ? R(!0) : U = c.run() : s ? s(R.bind(null, !0), !0) : c.run(), b.pause = c.pause.bind(c), b.resume = c.resume.bind(c), b.stop = b, b;
}
function Dt(e, t = 1 / 0, l) {
  if (t <= 0 || !We(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, at(e))
    Dt(e.value, t, l);
  else if (Te(e))
    for (let n = 0; n < e.length; n++)
      Dt(e[n], t, l);
  else if (Pl(e) || bl(e))
    e.forEach((n) => {
      Dt(n, t, l);
    });
  else if (ns(e)) {
    for (const n in e)
      Dt(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Dt(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function _l(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    Hn(a, t, l);
  }
}
function Et(e, t, l, n) {
  if (Ae(e)) {
    const a = _l(e, t, l, n);
    return a && ts(a) && a.catch((i) => {
      Hn(i, t, l);
    }), a;
  }
  if (Te(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(Et(e[i], t, l, n));
    return a;
  }
}
function Hn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || qe;
  if (t) {
    let o = t.parent;
    const d = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let h = 0; h < c.length; h++)
          if (c[h](e, d, u) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      Ft(), _l(i, null, 10, [
        e,
        d,
        u
      ]), Bt();
      return;
    }
  }
  mu(e, l, a, n, s);
}
function mu(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const ft = [];
let Pt = -1;
const wl = [];
let Gt = null, hl = 0;
const Ss = /* @__PURE__ */ Promise.resolve();
let wn = null;
function Tl(e) {
  const t = wn || Ss;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function hu(e) {
  let t = Pt + 1, l = ft.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = ft[n], i = Jl(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function za(e) {
  if (!(e.flags & 1)) {
    const t = Jl(e), l = ft[ft.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Jl(l) ? ft.push(e) : ft.splice(hu(t), 0, e), e.flags |= 1, xs();
  }
}
function xs() {
  wn || (wn = Ss.then(Is));
}
function pu(e) {
  Te(e) ? wl.push(...e) : Gt && e.id === -1 ? Gt.splice(hl + 1, 0, e) : e.flags & 1 || (wl.push(e), e.flags |= 1), xs();
}
function ui(e, t, l = Pt + 1) {
  for (; l < ft.length; l++) {
    const n = ft[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      ft.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function Vs(e) {
  if (wl.length) {
    const t = [...new Set(wl)].sort(
      (l, n) => Jl(l) - Jl(n)
    );
    if (wl.length = 0, Gt) {
      Gt.push(...t);
      return;
    }
    for (Gt = t, hl = 0; hl < Gt.length; hl++) {
      const l = Gt[hl];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    Gt = null, hl = 0;
  }
}
const Jl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Is(e) {
  try {
    for (Pt = 0; Pt < ft.length; Pt++) {
      const t = ft[Pt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), _l(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Pt < ft.length; Pt++) {
      const t = ft[Pt];
      t && (t.flags &= -2);
    }
    Pt = -1, ft.length = 0, Vs(), wn = null, (ft.length || wl.length) && Is();
  }
}
let nt = null, Ps = null;
function Cn(e) {
  const t = nt;
  return nt = e, Ps = e && e.type.__scopeId || null, t;
}
function ve(e, t = nt, l) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && Vn(-1);
    const i = Cn(t);
    let s;
    try {
      s = e(...a);
    } finally {
      Cn(i), n._d && Vn(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function $e(e, t) {
  if (nt === null)
    return e;
  const l = Gn(nt), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, d = qe] = t[a];
    i && (Ae(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Dt(s), n.push({
      dir: i,
      instance: l,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: d
    }));
  }
  return e;
}
function nl(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let d = o.dir[n];
    d && (Ft(), Et(d, l, 8, [
      e.el,
      o,
      e,
      t
    ]), Bt());
  }
}
const Ts = Symbol("_vte"), yu = (e) => e.__isTeleport, Ll = (e) => e && (e.disabled || e.disabled === ""), ri = (e) => e && (e.defer || e.defer === ""), di = (e) => typeof SVGElement < "u" && e instanceof SVGElement, ci = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, pa = (e, t) => {
  const l = e && e.to;
  return Ze(l) ? t ? t(l) : null : l;
}, Us = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, d, u) {
    const {
      mc: c,
      pc: h,
      pbc: p,
      o: { insert: y, querySelector: g, createText: k, createComment: $ }
    } = u, b = Ll(t.props);
    let { shapeFlag: U, children: R, dynamicChildren: S } = t;
    if (e == null) {
      const N = t.el = k(""), q = t.anchor = k("");
      y(N, l, n), y(q, l, n);
      const K = (se, pe) => {
        U & 16 && c(
          R,
          se,
          pe,
          a,
          i,
          s,
          o,
          d
        );
      }, W = () => {
        const se = t.target = pa(t.props, g), pe = As(se, t, k, y);
        se && (s !== "svg" && di(se) ? s = "svg" : s !== "mathml" && ci(se) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(se), b || (K(se, pe), fn(t, !1)));
      };
      b && (K(l, q), fn(t, !0)), ri(t.props) ? (t.el.__isMounted = !1, dt(() => {
        W(), delete t.el.__isMounted;
      }, i)) : W();
    } else {
      if (ri(t.props) && e.el.__isMounted === !1) {
        dt(() => {
          Us.process(
            e,
            t,
            l,
            n,
            a,
            i,
            s,
            o,
            d,
            u
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const N = t.anchor = e.anchor, q = t.target = e.target, K = t.targetAnchor = e.targetAnchor, W = Ll(e.props), se = W ? l : q, pe = W ? N : K;
      if (s === "svg" || di(q) ? s = "svg" : (s === "mathml" || ci(q)) && (s = "mathml"), S ? (p(
        e.dynamicChildren,
        S,
        se,
        a,
        i,
        s,
        o
      ), Ga(e, t, !0)) : d || h(
        e,
        t,
        se,
        pe,
        a,
        i,
        s,
        o,
        !1
      ), b)
        W ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : on(
          t,
          l,
          N,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ye = t.target = pa(
          t.props,
          g
        );
        ye && on(
          t,
          ye,
          null,
          u,
          0
        );
      } else W && on(
        t,
        q,
        K,
        u,
        1
      );
      fn(t, b);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: d,
      targetStart: u,
      targetAnchor: c,
      target: h,
      props: p
    } = e;
    if (h && (a(u), a(c)), i && a(d), s & 16) {
      const y = i || !Ll(p);
      for (let g = 0; g < o.length; g++) {
        const k = o[g];
        n(
          k,
          t,
          l,
          y,
          !!k.dynamicChildren
        );
      }
    }
  },
  move: on,
  hydrate: gu
};
function on(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: d, children: u, props: c } = e, h = i === 2;
  if (h && n(s, t, l), (!h || Ll(c)) && d & 16)
    for (let p = 0; p < u.length; p++)
      a(
        u[p],
        t,
        l,
        2
      );
  h && n(o, t, l);
}
function gu(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: d, insert: u, createText: c }
}, h) {
  function p(k, $, b, U) {
    $.anchor = h(
      s(k),
      $,
      o(k),
      l,
      n,
      a,
      i
    ), $.targetStart = b, $.targetAnchor = U;
  }
  const y = t.target = pa(
    t.props,
    d
  ), g = Ll(t.props);
  if (y) {
    const k = y._lpa || y.firstChild;
    if (t.shapeFlag & 16)
      if (g)
        p(
          e,
          t,
          k,
          k && s(k)
        );
      else {
        t.anchor = s(e);
        let $ = k;
        for (; $; ) {
          if ($ && $.nodeType === 8) {
            if ($.data === "teleport start anchor")
              t.targetStart = $;
            else if ($.data === "teleport anchor") {
              t.targetAnchor = $, y._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          $ = s($);
        }
        t.targetAnchor || As(y, t, c, u), h(
          k && s(k),
          t,
          y,
          l,
          n,
          a,
          i
        );
      }
    fn(t, g);
  } else g && t.shapeFlag & 16 && p(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const bu = Us;
function fn(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function As(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[Ts] = i, e && (n(a, e), n(i, e)), i;
}
const ku = Symbol("_leaveCb");
function Ha(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ha(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Ul(e, t) {
  return Ae(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    it({ name: e.name }, t, { setup: e })
  ) : e;
}
function en() {
  const e = Qa();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Es(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const $n = /* @__PURE__ */ new WeakMap();
function Fl(e, t, l, n, a = !1) {
  if (Te(e)) {
    e.forEach(
      (g, k) => Fl(
        g,
        t && (Te(t) ? t[k] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (Cl(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Fl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? Gn(n.component) : n.el, s = a ? null : i, { i: o, r: d } = e, u = t && t.r, c = o.refs === qe ? o.refs = {} : o.refs, h = o.setupState, p = Fe(h), y = h === qe ? es : (g) => Be(p, g);
  if (u != null && u !== d) {
    if (fi(t), Ze(u))
      c[u] = null, y(u) && (h[u] = null);
    else if (at(u)) {
      u.value = null;
      const g = t;
      g.k && (c[g.k] = null);
    }
  }
  if (Ae(d))
    _l(d, o, 12, [s, c]);
  else {
    const g = Ze(d), k = at(d);
    if (g || k) {
      const $ = () => {
        if (e.f) {
          const b = g ? y(d) ? h[d] : c[d] : d.value;
          if (a)
            Te(b) && Oa(b, i);
          else if (Te(b))
            b.includes(i) || b.push(i);
          else if (g)
            c[d] = [i], y(d) && (h[d] = c[d]);
          else {
            const U = [i];
            d.value = U, e.k && (c[e.k] = U);
          }
        } else g ? (c[d] = s, y(d) && (h[d] = s)) : k && (d.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const b = () => {
          $(), $n.delete(e);
        };
        b.id = -1, $n.set(e, b), dt(b, l);
      } else
        fi(e), $();
    }
  }
}
function fi(e) {
  const t = $n.get(e);
  t && (t.flags |= 8, $n.delete(e));
}
Fn().requestIdleCallback;
Fn().cancelIdleCallback;
const Cl = (e) => !!e.type.__asyncLoader, Os = (e) => e.type.__isKeepAlive;
function wu(e, t) {
  Ms(e, "a", t);
}
function Cu(e, t) {
  Ms(e, "da", t);
}
function Ms(e, t, l = ut) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (Wn(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      Os(a.parent.vnode) && $u(n, t, l, a), a = a.parent;
  }
}
function $u(e, t, l, n) {
  const a = Wn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Mt(() => {
    Oa(n[t], a);
  }, l);
}
function Wn(e, t, l = ut, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      Ft();
      const o = tn(l), d = Et(t, l, e, s);
      return o(), Bt(), d;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const Jt = (e) => (t, l = ut) => {
  (!Yl || e === "sp") && Wn(e, (...n) => t(...n), l);
}, Su = Jt("bm"), yt = Jt("m"), xu = Jt(
  "bu"
), Rs = Jt("u"), Wa = Jt(
  "bum"
), Mt = Jt("um"), Vu = Jt(
  "sp"
), Iu = Jt("rtg"), Pu = Jt("rtc");
function Tu(e, t = ut) {
  Wn("ec", e, t);
}
const Ns = "components";
function js(e, t) {
  return Ls(Ns, e, !0, t) || e;
}
const qs = Symbol.for("v-ndc");
function Ds(e) {
  return Ze(e) ? Ls(Ns, e, !1) || e : e || qs;
}
function Ls(e, t, l = !0, n = !1) {
  const a = nt || ut;
  if (a) {
    const i = a.type;
    {
      const o = yr(
        i,
        !1
      );
      if (o && (o === t || o === Ct(t) || o === Ln(Ct(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      vi(a[e] || i[e], t) || // global registration
      vi(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function vi(e, t) {
  return e && (e[t] || e[Ct(t)] || e[Ln(Ct(t))]);
}
function de(e, t, l, n) {
  let a;
  const i = l, s = Te(e);
  if (s || Ze(e)) {
    const o = s && kl(e);
    let d = !1, u = !1;
    o && (d = !$t(e), u = el(e), e = zn(e)), a = new Array(e.length);
    for (let c = 0, h = e.length; c < h; c++)
      a[c] = t(
        d ? u ? bn(lt(e[c])) : lt(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let o = 0; o < e; o++)
      a[o] = t(o + 1, o, void 0, i);
  } else if (We(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (o, d) => t(o, d, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let d = 0, u = o.length; d < u; d++) {
        const c = o[d];
        a[d] = t(e[c], c, d, i);
      }
    }
  else
    a = [];
  return a;
}
function ct(e, t, l = {}, n, a) {
  if (nt.ce || nt.parent && Cl(nt.parent) && nt.parent.ce) {
    const u = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), r(), he(
      F,
      null,
      [j("slot", l, n && n())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), r();
  const s = i && Fs(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, d = he(
    F,
    {
      key: (o && !Vt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return d.scopeId && (d.slotScopeIds = [d.scopeId + "-s"]), i && i._c && (i._d = !0), d;
}
function Fs(e) {
  return e.some((t) => Xl(t) ? !(t.type === zt || t.type === F && !Fs(t.children)) : !0) ? e : null;
}
const ya = (e) => e ? so(e) ? Gn(e) : ya(e.parent) : null, Bl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ it(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ya(e.parent),
    $root: (e) => ya(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => zs(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      za(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Tl.bind(e.proxy)),
    $watch: (e) => Zu.bind(e)
  })
), la = (e, t) => e !== qe && !e.__isScriptSetup && Be(e, t), Uu = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: d } = e;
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
        if (la(n, t))
          return s[t] = 1, n[t];
        if (a !== qe && Be(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && Be(u, t)
        )
          return s[t] = 3, i[t];
        if (l !== qe && Be(l, t))
          return s[t] = 4, l[t];
        ga && (s[t] = 0);
      }
    }
    const c = Bl[t];
    let h, p;
    if (c)
      return t === "$attrs" && ot(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== qe && Be(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      p = d.config.globalProperties, Be(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return la(a, t) ? (a[t] = l, !0) : n !== qe && Be(n, t) ? (n[t] = l, !0) : Be(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let d, u;
    return !!(l[o] || e !== qe && o[0] !== "$" && Be(e, o) || la(t, o) || (d = i[0]) && Be(d, o) || Be(n, o) || Be(Bl, o) || Be(a.config.globalProperties, o) || (u = s.__cssModules) && u[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Be(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function Sn(e) {
  return Te(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function tt(e, t) {
  return !e || !t ? e || t : Te(e) && Te(t) ? e.concat(t) : it({}, Sn(e), Sn(t));
}
let ga = !0;
function Au(e) {
  const t = zs(e), l = e.proxy, n = e.ctx;
  ga = !1, t.beforeCreate && mi(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: s,
    watch: o,
    provide: d,
    inject: u,
    // lifecycle
    created: c,
    beforeMount: h,
    mounted: p,
    beforeUpdate: y,
    updated: g,
    activated: k,
    deactivated: $,
    beforeDestroy: b,
    beforeUnmount: U,
    destroyed: R,
    unmounted: S,
    render: N,
    renderTracked: q,
    renderTriggered: K,
    errorCaptured: W,
    serverPrefetch: se,
    // public API
    expose: pe,
    inheritAttrs: ye,
    // assets
    components: J,
    directives: M,
    filters: z
  } = t;
  if (u && Eu(u, n, null), s)
    for (const me in s) {
      const w = s[me];
      Ae(w) && (n[me] = w.bind(l));
    }
  if (a) {
    const me = a.call(l, l);
    We(me) && (e.data = La(me));
  }
  if (ga = !0, i)
    for (const me in i) {
      const w = i[me], A = Ae(w) ? w.bind(l, l) : Ae(w.get) ? w.get.bind(l, l) : Ut, x = !Ae(w) && Ae(w.set) ? w.set.bind(l) : Ut, te = ie({
        get: A,
        set: x
      });
      Object.defineProperty(n, me, {
        enumerable: !0,
        configurable: !0,
        get: () => te.value,
        set: (Ce) => te.value = Ce
      });
    }
  if (o)
    for (const me in o)
      Bs(o[me], n, l, me);
  if (d) {
    const me = Ae(d) ? d.call(l) : d;
    Reflect.ownKeys(me).forEach((w) => {
      qu(w, me[w]);
    });
  }
  c && mi(c, e, "c");
  function B(me, w) {
    Te(w) ? w.forEach((A) => me(A.bind(l))) : w && me(w.bind(l));
  }
  if (B(Su, h), B(yt, p), B(xu, y), B(Rs, g), B(wu, k), B(Cu, $), B(Tu, W), B(Pu, q), B(Iu, K), B(Wa, U), B(Mt, S), B(Vu, se), Te(pe))
    if (pe.length) {
      const me = e.exposed || (e.exposed = {});
      pe.forEach((w) => {
        Object.defineProperty(me, w, {
          get: () => l[w],
          set: (A) => l[w] = A,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  N && e.render === Ut && (e.render = N), ye != null && (e.inheritAttrs = ye), J && (e.components = J), M && (e.directives = M), se && Es(e);
}
function Eu(e, t, l = Ut) {
  Te(e) && (e = ba(e));
  for (const n in e) {
    const a = e[n];
    let i;
    We(a) ? "default" in a ? i = vn(
      a.from || n,
      a.default,
      !0
    ) : i = vn(a.from || n) : i = vn(a), at(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function mi(e, t, l) {
  Et(
    Te(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function Bs(e, t, l, n) {
  let a = n.includes(".") ? eo(l, n) : () => l[n];
  if (Ze(e)) {
    const i = t[e];
    Ae(i) && Ne(a, i);
  } else if (Ae(e))
    Ne(a, e.bind(l));
  else if (We(e))
    if (Te(e))
      e.forEach((i) => Bs(i, t, l, n));
    else {
      const i = Ae(e.handler) ? e.handler.bind(l) : t[e.handler];
      Ae(i) && Ne(a, i, e);
    }
}
function zs(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let d;
  return o ? d = o : !a.length && !l && !n ? d = t : (d = {}, a.length && a.forEach(
    (u) => xn(d, u, s, !0)
  ), xn(d, t, s)), We(t) && i.set(t, d), d;
}
function xn(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && xn(e, i, l, !0), a && a.forEach(
    (s) => xn(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = Ou[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const Ou = {
  data: hi,
  props: pi,
  emits: pi,
  // objects
  methods: Nl,
  computed: Nl,
  // lifecycle
  beforeCreate: rt,
  created: rt,
  beforeMount: rt,
  mounted: rt,
  beforeUpdate: rt,
  updated: rt,
  beforeDestroy: rt,
  beforeUnmount: rt,
  destroyed: rt,
  unmounted: rt,
  activated: rt,
  deactivated: rt,
  errorCaptured: rt,
  serverPrefetch: rt,
  // assets
  components: Nl,
  directives: Nl,
  // watch
  watch: Ru,
  // provide / inject
  provide: hi,
  inject: Mu
};
function hi(e, t) {
  return t ? e ? function() {
    return it(
      Ae(e) ? e.call(this, this) : e,
      Ae(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Mu(e, t) {
  return Nl(ba(e), ba(t));
}
function ba(e) {
  if (Te(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function rt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Nl(e, t) {
  return e ? it(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function pi(e, t) {
  return e ? Te(e) && Te(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : it(
    /* @__PURE__ */ Object.create(null),
    Sn(e),
    Sn(t ?? {})
  ) : t;
}
function Ru(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = it(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = rt(e[n], t[n]);
  return l;
}
function Hs() {
  return {
    app: null,
    config: {
      isNativeTag: es,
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
let Nu = 0;
function ju(e, t) {
  return function(n, a = null) {
    Ae(n) || (n = it({}, n)), a != null && !We(a) && (a = null);
    const i = Hs(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let d = !1;
    const u = i.app = {
      _uid: Nu++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: br,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...h) {
        return s.has(c) || (c && Ae(c.install) ? (s.add(c), c.install(u, ...h)) : Ae(c) && (s.add(c), c(u, ...h))), u;
      },
      mixin(c) {
        return i.mixins.includes(c) || i.mixins.push(c), u;
      },
      component(c, h) {
        return h ? (i.components[c] = h, u) : i.components[c];
      },
      directive(c, h) {
        return h ? (i.directives[c] = h, u) : i.directives[c];
      },
      mount(c, h, p) {
        if (!d) {
          const y = u._ceVNode || j(n, a);
          return y.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(y, c, p), d = !0, u._container = c, c.__vue_app__ = u, Gn(y.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        d && (Et(
          o,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, h) {
        return i.provides[c] = h, u;
      },
      runWithContext(c) {
        const h = $l;
        $l = u;
        try {
          return c();
        } finally {
          $l = h;
        }
      }
    };
    return u;
  };
}
let $l = null;
function qu(e, t) {
  if (ut) {
    let l = ut.provides;
    const n = ut.parent && ut.parent.provides;
    n === l && (l = ut.provides = Object.create(n)), l[e] = t;
  }
}
function vn(e, t, l = !1) {
  const n = Qa();
  if (n || $l) {
    let a = $l ? $l._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && Ae(t) ? t.call(n && n.proxy) : t;
  }
}
const Ws = {}, Ks = () => Object.create(Ws), Js = (e) => Object.getPrototypeOf(e) === Ws;
function Du(e, t, l, n = !1) {
  const a = {}, i = Ks();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Gs(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : au(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function Lu(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Fe(a), [d] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const c = e.vnode.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        let p = c[h];
        if (Kn(e.emitsOptions, p))
          continue;
        const y = t[p];
        if (d)
          if (Be(i, p))
            y !== i[p] && (i[p] = y, u = !0);
          else {
            const g = Ct(p);
            a[g] = ka(
              d,
              o,
              g,
              y,
              e,
              !1
            );
          }
        else
          y !== i[p] && (i[p] = y, u = !0);
      }
    }
  } else {
    Gs(e, t, a, i) && (u = !0);
    let c;
    for (const h in o)
      (!t || // for camelCase
      !Be(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = Kt(h)) === h || !Be(t, c))) && (d ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[c] !== void 0) && (a[h] = ka(
        d,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete a[h]);
    if (i !== o)
      for (const h in i)
        (!t || !Be(t, h)) && (delete i[h], u = !0);
  }
  u && qt(e.attrs, "set", "");
}
function Gs(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let d in t) {
      if (jl(d))
        continue;
      const u = t[d];
      let c;
      a && Be(a, c = Ct(d)) ? !i || !i.includes(c) ? l[c] = u : (o || (o = {}))[c] = u : Kn(e.emitsOptions, d) || (!(d in n) || u !== n[d]) && (n[d] = u, s = !0);
    }
  if (i) {
    const d = Fe(l), u = o || qe;
    for (let c = 0; c < i.length; c++) {
      const h = i[c];
      l[h] = ka(
        a,
        d,
        h,
        u[h],
        e,
        !Be(u, h)
      );
    }
  }
  return s;
}
function ka(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Be(s, "default");
    if (o && n === void 0) {
      const d = s.default;
      if (s.type !== Function && !s.skipFactory && Ae(d)) {
        const { propsDefaults: u } = a;
        if (l in u)
          n = u[l];
        else {
          const c = tn(a);
          n = u[l] = d.call(
            null,
            t
          ), c();
        }
      } else
        n = d;
      a.ce && a.ce._setProp(l, n);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !o ? n = !1 : s[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Kt(l)) && (n = !0));
  }
  return n;
}
const Fu = /* @__PURE__ */ new WeakMap();
function Xs(e, t, l = !1) {
  const n = l ? Fu : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let d = !1;
  if (!Ae(e)) {
    const c = (h) => {
      d = !0;
      const [p, y] = Xs(h, t, !0);
      it(s, p), y && o.push(...y);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !d)
    return We(e) && n.set(e, gl), gl;
  if (Te(i))
    for (let c = 0; c < i.length; c++) {
      const h = Ct(i[c]);
      yi(h) && (s[h] = qe);
    }
  else if (i)
    for (const c in i) {
      const h = Ct(c);
      if (yi(h)) {
        const p = i[c], y = s[h] = Te(p) || Ae(p) ? { type: p } : it({}, p), g = y.type;
        let k = !1, $ = !0;
        if (Te(g))
          for (let b = 0; b < g.length; ++b) {
            const U = g[b], R = Ae(U) && U.name;
            if (R === "Boolean") {
              k = !0;
              break;
            } else R === "String" && ($ = !1);
          }
        else
          k = Ae(g) && g.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = k, y[
          1
          /* shouldCastTrue */
        ] = $, (k || Be(y, "default")) && o.push(h);
      }
    }
  const u = [s, o];
  return We(e) && n.set(e, u), u;
}
function yi(e) {
  return e[0] !== "$" && !jl(e);
}
const Ka = (e) => e === "_" || e === "_ctx" || e === "$stable", Ja = (e) => Te(e) ? e.map(Tt) : [Tt(e)], Bu = (e, t, l) => {
  if (t._n)
    return t;
  const n = ve((...a) => Ja(t(...a)), l);
  return n._c = !1, n;
}, Ys = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (Ka(a)) continue;
    const i = e[a];
    if (Ae(i))
      t[a] = Bu(a, i, n);
    else if (i != null) {
      const s = Ja(i);
      t[a] = () => s;
    }
  }
}, Qs = (e, t) => {
  const l = Ja(t);
  e.slots.default = () => l;
}, Zs = (e, t, l) => {
  for (const n in t)
    (l || !Ka(n)) && (e[n] = t[n]);
}, zu = (e, t, l) => {
  const n = e.slots = Ks();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (Zs(n, t, l), l && as(n, "_", a, !0)) : Ys(t, n);
  } else t && Qs(e, t);
}, Hu = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = qe;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : Zs(a, t, l) : (i = !t.$stable, Ys(t, a)), s = t;
  } else t && (Qs(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !Ka(o) && s[o] == null && delete a[o];
}, dt = ir;
function Wu(e) {
  return Ku(e);
}
function Ku(e, t) {
  const l = Fn();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: d,
    setText: u,
    setElementText: c,
    parentNode: h,
    nextSibling: p,
    setScopeId: y = Ut,
    insertStaticContent: g
  } = e, k = (C, P, L, ne = null, Y = null, ee = null, ce = void 0, oe = null, fe = !!P.dynamicChildren) => {
    if (C === P)
      return;
    C && !Ml(C, P) && (ne = Me(C), Ce(C, Y, ee, !0), C = null), P.patchFlag === -2 && (fe = !1, P.dynamicChildren = null);
    const { type: ae, ref: Pe, shapeFlag: ue } = P;
    switch (ae) {
      case Jn:
        $(C, P, L, ne);
        break;
      case zt:
        b(C, P, L, ne);
        break;
      case mn:
        C == null && U(P, L, ne, ce);
        break;
      case F:
        J(
          C,
          P,
          L,
          ne,
          Y,
          ee,
          ce,
          oe,
          fe
        );
        break;
      default:
        ue & 1 ? N(
          C,
          P,
          L,
          ne,
          Y,
          ee,
          ce,
          oe,
          fe
        ) : ue & 6 ? M(
          C,
          P,
          L,
          ne,
          Y,
          ee,
          ce,
          oe,
          fe
        ) : (ue & 64 || ue & 128) && ae.process(
          C,
          P,
          L,
          ne,
          Y,
          ee,
          ce,
          oe,
          fe,
          le
        );
    }
    Pe != null && Y ? Fl(Pe, C && C.ref, ee, P || C, !P) : Pe == null && C && C.ref != null && Fl(C.ref, null, ee, C, !0);
  }, $ = (C, P, L, ne) => {
    if (C == null)
      n(
        P.el = o(P.children),
        L,
        ne
      );
    else {
      const Y = P.el = C.el;
      P.children !== C.children && u(Y, P.children);
    }
  }, b = (C, P, L, ne) => {
    C == null ? n(
      P.el = d(P.children || ""),
      L,
      ne
    ) : P.el = C.el;
  }, U = (C, P, L, ne) => {
    [C.el, C.anchor] = g(
      C.children,
      P,
      L,
      ne,
      C.el,
      C.anchor
    );
  }, R = ({ el: C, anchor: P }, L, ne) => {
    let Y;
    for (; C && C !== P; )
      Y = p(C), n(C, L, ne), C = Y;
    n(P, L, ne);
  }, S = ({ el: C, anchor: P }) => {
    let L;
    for (; C && C !== P; )
      L = p(C), a(C), C = L;
    a(P);
  }, N = (C, P, L, ne, Y, ee, ce, oe, fe) => {
    P.type === "svg" ? ce = "svg" : P.type === "math" && (ce = "mathml"), C == null ? q(
      P,
      L,
      ne,
      Y,
      ee,
      ce,
      oe,
      fe
    ) : se(
      C,
      P,
      Y,
      ee,
      ce,
      oe,
      fe
    );
  }, q = (C, P, L, ne, Y, ee, ce, oe) => {
    let fe, ae;
    const { props: Pe, shapeFlag: ue, transition: Se, dirs: E } = C;
    if (fe = C.el = s(
      C.type,
      ee,
      Pe && Pe.is,
      Pe
    ), ue & 8 ? c(fe, C.children) : ue & 16 && W(
      C.children,
      fe,
      null,
      ne,
      Y,
      na(C, ee),
      ce,
      oe
    ), E && nl(C, null, ne, "created"), K(fe, C, C.scopeId, ce, ne), Pe) {
      for (const Z in Pe)
        Z !== "value" && !jl(Z) && i(fe, Z, null, Pe[Z], ee, ne);
      "value" in Pe && i(fe, "value", null, Pe.value, ee), (ae = Pe.onVnodeBeforeMount) && It(ae, ne, C);
    }
    E && nl(C, null, ne, "beforeMount");
    const D = Ju(Y, Se);
    D && Se.beforeEnter(fe), n(fe, P, L), ((ae = Pe && Pe.onVnodeMounted) || D || E) && dt(() => {
      ae && It(ae, ne, C), D && Se.enter(fe), E && nl(C, null, ne, "mounted");
    }, Y);
  }, K = (C, P, L, ne, Y) => {
    if (L && y(C, L), ne)
      for (let ee = 0; ee < ne.length; ee++)
        y(C, ne[ee]);
    if (Y) {
      let ee = Y.subTree;
      if (P === ee || no(ee.type) && (ee.ssContent === P || ee.ssFallback === P)) {
        const ce = Y.vnode;
        K(
          C,
          ce,
          ce.scopeId,
          ce.slotScopeIds,
          Y.parent
        );
      }
    }
  }, W = (C, P, L, ne, Y, ee, ce, oe, fe = 0) => {
    for (let ae = fe; ae < C.length; ae++) {
      const Pe = C[ae] = oe ? Xt(C[ae]) : Tt(C[ae]);
      k(
        null,
        Pe,
        P,
        L,
        ne,
        Y,
        ee,
        ce,
        oe
      );
    }
  }, se = (C, P, L, ne, Y, ee, ce) => {
    const oe = P.el = C.el;
    let { patchFlag: fe, dynamicChildren: ae, dirs: Pe } = P;
    fe |= C.patchFlag & 16;
    const ue = C.props || qe, Se = P.props || qe;
    let E;
    if (L && al(L, !1), (E = Se.onVnodeBeforeUpdate) && It(E, L, P, C), Pe && nl(P, C, L, "beforeUpdate"), L && al(L, !0), (ue.innerHTML && Se.innerHTML == null || ue.textContent && Se.textContent == null) && c(oe, ""), ae ? pe(
      C.dynamicChildren,
      ae,
      oe,
      L,
      ne,
      na(P, Y),
      ee
    ) : ce || w(
      C,
      P,
      oe,
      null,
      L,
      ne,
      na(P, Y),
      ee,
      !1
    ), fe > 0) {
      if (fe & 16)
        ye(oe, ue, Se, L, Y);
      else if (fe & 2 && ue.class !== Se.class && i(oe, "class", null, Se.class, Y), fe & 4 && i(oe, "style", ue.style, Se.style, Y), fe & 8) {
        const D = P.dynamicProps;
        for (let Z = 0; Z < D.length; Z++) {
          const ke = D[Z], re = ue[ke], G = Se[ke];
          (G !== re || ke === "value") && i(oe, ke, re, G, Y, L);
        }
      }
      fe & 1 && C.children !== P.children && c(oe, P.children);
    } else !ce && ae == null && ye(oe, ue, Se, L, Y);
    ((E = Se.onVnodeUpdated) || Pe) && dt(() => {
      E && It(E, L, P, C), Pe && nl(P, C, L, "updated");
    }, ne);
  }, pe = (C, P, L, ne, Y, ee, ce) => {
    for (let oe = 0; oe < P.length; oe++) {
      const fe = C[oe], ae = P[oe], Pe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        fe.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (fe.type === F || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ml(fe, ae) || // - In the case of a component, it could contain anything.
        fe.shapeFlag & 198) ? h(fe.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          L
        )
      );
      k(
        fe,
        ae,
        Pe,
        null,
        ne,
        Y,
        ee,
        ce,
        !0
      );
    }
  }, ye = (C, P, L, ne, Y) => {
    if (P !== L) {
      if (P !== qe)
        for (const ee in P)
          !jl(ee) && !(ee in L) && i(
            C,
            ee,
            P[ee],
            null,
            Y,
            ne
          );
      for (const ee in L) {
        if (jl(ee)) continue;
        const ce = L[ee], oe = P[ee];
        ce !== oe && ee !== "value" && i(C, ee, oe, ce, Y, ne);
      }
      "value" in L && i(C, "value", P.value, L.value, Y);
    }
  }, J = (C, P, L, ne, Y, ee, ce, oe, fe) => {
    const ae = P.el = C ? C.el : o(""), Pe = P.anchor = C ? C.anchor : o("");
    let { patchFlag: ue, dynamicChildren: Se, slotScopeIds: E } = P;
    E && (oe = oe ? oe.concat(E) : E), C == null ? (n(ae, L, ne), n(Pe, L, ne), W(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      P.children || [],
      L,
      Pe,
      Y,
      ee,
      ce,
      oe,
      fe
    )) : ue > 0 && ue & 64 && Se && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    C.dynamicChildren ? (pe(
      C.dynamicChildren,
      Se,
      L,
      Y,
      ee,
      ce,
      oe
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (P.key != null || Y && P === Y.subTree) && Ga(
      C,
      P,
      !0
      /* shallow */
    )) : w(
      C,
      P,
      L,
      Pe,
      Y,
      ee,
      ce,
      oe,
      fe
    );
  }, M = (C, P, L, ne, Y, ee, ce, oe, fe) => {
    P.slotScopeIds = oe, C == null ? P.shapeFlag & 512 ? Y.ctx.activate(
      P,
      L,
      ne,
      ce,
      fe
    ) : z(
      P,
      L,
      ne,
      Y,
      ee,
      ce,
      fe
    ) : O(C, P, fe);
  }, z = (C, P, L, ne, Y, ee, ce) => {
    const oe = C.component = fr(
      C,
      ne,
      Y
    );
    if (Os(C) && (oe.ctx.renderer = le), vr(oe, !1, ce), oe.asyncDep) {
      if (Y && Y.registerDep(oe, B, ce), !C.el) {
        const fe = oe.subTree = j(zt);
        b(null, fe, P, L), C.placeholder = fe.el;
      }
    } else
      B(
        oe,
        C,
        P,
        L,
        Y,
        ee,
        ce
      );
  }, O = (C, P, L) => {
    const ne = P.component = C.component;
    if (nr(C, P, L))
      if (ne.asyncDep && !ne.asyncResolved) {
        me(ne, P, L);
        return;
      } else
        ne.next = P, ne.update();
    else
      P.el = C.el, ne.vnode = P;
  }, B = (C, P, L, ne, Y, ee, ce) => {
    const oe = () => {
      if (C.isMounted) {
        let { next: ue, bu: Se, u: E, parent: D, vnode: Z } = C;
        {
          const T = _s(C);
          if (T) {
            ue && (ue.el = Z.el, me(C, ue, ce)), T.asyncDep.then(() => {
              C.isUnmounted || oe();
            });
            return;
          }
        }
        let ke = ue, re;
        al(C, !1), ue ? (ue.el = Z.el, me(C, ue, ce)) : ue = Z, Se && cn(Se), (re = ue.props && ue.props.onVnodeBeforeUpdate) && It(re, D, ue, Z), al(C, !0);
        const G = bi(C), H = C.subTree;
        C.subTree = G, k(
          H,
          G,
          // parent may have changed if it's in a teleport
          h(H.el),
          // anchor may have changed if it's in a fragment
          Me(H),
          C,
          Y,
          ee
        ), ue.el = G.el, ke === null && ar(C, G.el), E && dt(E, Y), (re = ue.props && ue.props.onVnodeUpdated) && dt(
          () => It(re, D, ue, Z),
          Y
        );
      } else {
        let ue;
        const { el: Se, props: E } = P, { bm: D, m: Z, parent: ke, root: re, type: G } = C, H = Cl(P);
        al(C, !1), D && cn(D), !H && (ue = E && E.onVnodeBeforeMount) && It(ue, ke, P), al(C, !0);
        {
          re.ce && // @ts-expect-error _def is private
          re.ce._def.shadowRoot !== !1 && re.ce._injectChildStyle(G);
          const T = C.subTree = bi(C);
          k(
            null,
            T,
            L,
            ne,
            C,
            Y,
            ee
          ), P.el = T.el;
        }
        if (Z && dt(Z, Y), !H && (ue = E && E.onVnodeMounted)) {
          const T = P;
          dt(
            () => It(ue, ke, T),
            Y
          );
        }
        (P.shapeFlag & 256 || ke && Cl(ke.vnode) && ke.vnode.shapeFlag & 256) && C.a && dt(C.a, Y), C.isMounted = !0, P = L = ne = null;
      }
    };
    C.scope.on();
    const fe = C.effect = new us(oe);
    C.scope.off();
    const ae = C.update = fe.run.bind(fe), Pe = C.job = fe.runIfDirty.bind(fe);
    Pe.i = C, Pe.id = C.uid, fe.scheduler = () => za(Pe), al(C, !0), ae();
  }, me = (C, P, L) => {
    P.component = C;
    const ne = C.vnode.props;
    C.vnode = P, C.next = null, Lu(C, P.props, ne, L), Hu(C, P.children, L), Ft(), ui(C), Bt();
  }, w = (C, P, L, ne, Y, ee, ce, oe, fe = !1) => {
    const ae = C && C.children, Pe = C ? C.shapeFlag : 0, ue = P.children, { patchFlag: Se, shapeFlag: E } = P;
    if (Se > 0) {
      if (Se & 128) {
        x(
          ae,
          ue,
          L,
          ne,
          Y,
          ee,
          ce,
          oe,
          fe
        );
        return;
      } else if (Se & 256) {
        A(
          ae,
          ue,
          L,
          ne,
          Y,
          ee,
          ce,
          oe,
          fe
        );
        return;
      }
    }
    E & 8 ? (Pe & 16 && Ue(ae, Y, ee), ue !== ae && c(L, ue)) : Pe & 16 ? E & 16 ? x(
      ae,
      ue,
      L,
      ne,
      Y,
      ee,
      ce,
      oe,
      fe
    ) : Ue(ae, Y, ee, !0) : (Pe & 8 && c(L, ""), E & 16 && W(
      ue,
      L,
      ne,
      Y,
      ee,
      ce,
      oe,
      fe
    ));
  }, A = (C, P, L, ne, Y, ee, ce, oe, fe) => {
    C = C || gl, P = P || gl;
    const ae = C.length, Pe = P.length, ue = Math.min(ae, Pe);
    let Se;
    for (Se = 0; Se < ue; Se++) {
      const E = P[Se] = fe ? Xt(P[Se]) : Tt(P[Se]);
      k(
        C[Se],
        E,
        L,
        null,
        Y,
        ee,
        ce,
        oe,
        fe
      );
    }
    ae > Pe ? Ue(
      C,
      Y,
      ee,
      !0,
      !1,
      ue
    ) : W(
      P,
      L,
      ne,
      Y,
      ee,
      ce,
      oe,
      fe,
      ue
    );
  }, x = (C, P, L, ne, Y, ee, ce, oe, fe) => {
    let ae = 0;
    const Pe = P.length;
    let ue = C.length - 1, Se = Pe - 1;
    for (; ae <= ue && ae <= Se; ) {
      const E = C[ae], D = P[ae] = fe ? Xt(P[ae]) : Tt(P[ae]);
      if (Ml(E, D))
        k(
          E,
          D,
          L,
          null,
          Y,
          ee,
          ce,
          oe,
          fe
        );
      else
        break;
      ae++;
    }
    for (; ae <= ue && ae <= Se; ) {
      const E = C[ue], D = P[Se] = fe ? Xt(P[Se]) : Tt(P[Se]);
      if (Ml(E, D))
        k(
          E,
          D,
          L,
          null,
          Y,
          ee,
          ce,
          oe,
          fe
        );
      else
        break;
      ue--, Se--;
    }
    if (ae > ue) {
      if (ae <= Se) {
        const E = Se + 1, D = E < Pe ? P[E].el : ne;
        for (; ae <= Se; )
          k(
            null,
            P[ae] = fe ? Xt(P[ae]) : Tt(P[ae]),
            L,
            D,
            Y,
            ee,
            ce,
            oe,
            fe
          ), ae++;
      }
    } else if (ae > Se)
      for (; ae <= ue; )
        Ce(C[ae], Y, ee, !0), ae++;
    else {
      const E = ae, D = ae, Z = /* @__PURE__ */ new Map();
      for (ae = D; ae <= Se; ae++) {
        const we = P[ae] = fe ? Xt(P[ae]) : Tt(P[ae]);
        we.key != null && Z.set(we.key, ae);
      }
      let ke, re = 0;
      const G = Se - D + 1;
      let H = !1, T = 0;
      const xe = new Array(G);
      for (ae = 0; ae < G; ae++) xe[ae] = 0;
      for (ae = E; ae <= ue; ae++) {
        const we = C[ae];
        if (re >= G) {
          Ce(we, Y, ee, !0);
          continue;
        }
        let Ve;
        if (we.key != null)
          Ve = Z.get(we.key);
        else
          for (ke = D; ke <= Se; ke++)
            if (xe[ke - D] === 0 && Ml(we, P[ke])) {
              Ve = ke;
              break;
            }
        Ve === void 0 ? Ce(we, Y, ee, !0) : (xe[Ve - D] = ae + 1, Ve >= T ? T = Ve : H = !0, k(
          we,
          P[Ve],
          L,
          null,
          Y,
          ee,
          ce,
          oe,
          fe
        ), re++);
      }
      const et = H ? Gu(xe) : gl;
      for (ke = et.length - 1, ae = G - 1; ae >= 0; ae--) {
        const we = D + ae, Ve = P[we], Je = P[we + 1], El = we + 1 < Pe ? (
          // #13559, fallback to el placeholder for unresolved async component
          Je.el || Je.placeholder
        ) : ne;
        xe[ae] === 0 ? k(
          null,
          Ve,
          L,
          El,
          Y,
          ee,
          ce,
          oe,
          fe
        ) : H && (ke < 0 || ae !== et[ke] ? te(Ve, L, El, 2) : ke--);
      }
    }
  }, te = (C, P, L, ne, Y = null) => {
    const { el: ee, type: ce, transition: oe, children: fe, shapeFlag: ae } = C;
    if (ae & 6) {
      te(C.component.subTree, P, L, ne);
      return;
    }
    if (ae & 128) {
      C.suspense.move(P, L, ne);
      return;
    }
    if (ae & 64) {
      ce.move(C, P, L, le);
      return;
    }
    if (ce === F) {
      n(ee, P, L);
      for (let ue = 0; ue < fe.length; ue++)
        te(fe[ue], P, L, ne);
      n(C.anchor, P, L);
      return;
    }
    if (ce === mn) {
      R(C, P, L);
      return;
    }
    if (ne !== 2 && ae & 1 && oe)
      if (ne === 0)
        oe.beforeEnter(ee), n(ee, P, L), dt(() => oe.enter(ee), Y);
      else {
        const { leave: ue, delayLeave: Se, afterLeave: E } = oe, D = () => {
          C.ctx.isUnmounted ? a(ee) : n(ee, P, L);
        }, Z = () => {
          ee._isLeaving && ee[ku](
            !0
            /* cancelled */
          ), ue(ee, () => {
            D(), E && E();
          });
        };
        Se ? Se(ee, D, Z) : Z();
      }
    else
      n(ee, P, L);
  }, Ce = (C, P, L, ne = !1, Y = !1) => {
    const {
      type: ee,
      props: ce,
      ref: oe,
      children: fe,
      dynamicChildren: ae,
      shapeFlag: Pe,
      patchFlag: ue,
      dirs: Se,
      cacheIndex: E
    } = C;
    if (ue === -2 && (Y = !1), oe != null && (Ft(), Fl(oe, null, L, C, !0), Bt()), E != null && (P.renderCache[E] = void 0), Pe & 256) {
      P.ctx.deactivate(C);
      return;
    }
    const D = Pe & 1 && Se, Z = !Cl(C);
    let ke;
    if (Z && (ke = ce && ce.onVnodeBeforeUnmount) && It(ke, P, C), Pe & 6)
      Le(C.component, L, ne);
    else {
      if (Pe & 128) {
        C.suspense.unmount(L, ne);
        return;
      }
      D && nl(C, null, P, "beforeUnmount"), Pe & 64 ? C.type.remove(
        C,
        P,
        L,
        le,
        ne
      ) : ae && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !ae.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (ee !== F || ue > 0 && ue & 64) ? Ue(
        ae,
        P,
        L,
        !1,
        !0
      ) : (ee === F && ue & 384 || !Y && Pe & 16) && Ue(fe, P, L), ne && Oe(C);
    }
    (Z && (ke = ce && ce.onVnodeUnmounted) || D) && dt(() => {
      ke && It(ke, P, C), D && nl(C, null, P, "unmounted");
    }, L);
  }, Oe = (C) => {
    const { type: P, el: L, anchor: ne, transition: Y } = C;
    if (P === F) {
      De(L, ne);
      return;
    }
    if (P === mn) {
      S(C);
      return;
    }
    const ee = () => {
      a(L), Y && !Y.persisted && Y.afterLeave && Y.afterLeave();
    };
    if (C.shapeFlag & 1 && Y && !Y.persisted) {
      const { leave: ce, delayLeave: oe } = Y, fe = () => ce(L, ee);
      oe ? oe(C.el, ee, fe) : fe();
    } else
      ee();
  }, De = (C, P) => {
    let L;
    for (; C !== P; )
      L = p(C), a(C), C = L;
    a(P);
  }, Le = (C, P, L) => {
    const { bum: ne, scope: Y, job: ee, subTree: ce, um: oe, m: fe, a: ae } = C;
    gi(fe), gi(ae), ne && cn(ne), Y.stop(), ee && (ee.flags |= 8, Ce(ce, C, P, L)), oe && dt(oe, P), dt(() => {
      C.isUnmounted = !0;
    }, P);
  }, Ue = (C, P, L, ne = !1, Y = !1, ee = 0) => {
    for (let ce = ee; ce < C.length; ce++)
      Ce(C[ce], P, L, ne, Y);
  }, Me = (C) => {
    if (C.shapeFlag & 6)
      return Me(C.component.subTree);
    if (C.shapeFlag & 128)
      return C.suspense.next();
    const P = p(C.anchor || C.el), L = P && P[Ts];
    return L ? p(L) : P;
  };
  let Qe = !1;
  const ge = (C, P, L) => {
    C == null ? P._vnode && Ce(P._vnode, null, null, !0) : k(
      P._vnode || null,
      C,
      P,
      null,
      null,
      null,
      L
    ), P._vnode = C, Qe || (Qe = !0, ui(), Vs(), Qe = !1);
  }, le = {
    p: k,
    um: Ce,
    m: te,
    r: Oe,
    mt: z,
    mc: W,
    pc: w,
    pbc: pe,
    n: Me,
    o: e
  };
  return {
    render: ge,
    hydrate: void 0,
    createApp: ju(ge)
  };
}
function na({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function al({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ju(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ga(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (Te(n) && Te(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = Xt(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && Ga(s, o)), o.type === Jn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === zt && !o.el && (o.el = s.el);
    }
}
function Gu(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const d = e.length;
  for (n = 0; n < d; n++) {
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
function _s(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : _s(t);
}
function gi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Xu = Symbol.for("v-scx"), Yu = () => vn(Xu);
function Qu(e, t) {
  return Xa(
    e,
    null,
    { flush: "sync" }
  );
}
function Ne(e, t, l) {
  return Xa(e, t, l);
}
function Xa(e, t, l = qe) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = it({}, l), d = t && n || !t && i !== "post";
  let u;
  if (Yl) {
    if (i === "sync") {
      const y = Yu();
      u = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!d) {
      const y = () => {
      };
      return y.stop = Ut, y.resume = Ut, y.pause = Ut, y;
    }
  }
  const c = ut;
  o.call = (y, g, k) => Et(y, c, g, k);
  let h = !1;
  i === "post" ? o.scheduler = (y) => {
    dt(y, c && c.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (y, g) => {
    g ? y() : za(y);
  }), o.augmentJob = (y) => {
    t && (y.flags |= 4), h && (y.flags |= 2, c && (y.id = c.uid, y.i = c));
  };
  const p = vu(e, t, o);
  return Yl && (u ? u.push(p) : d && p()), p;
}
function Zu(e, t, l) {
  const n = this.proxy, a = Ze(e) ? e.includes(".") ? eo(n, e) : () => n[e] : e.bind(n, n);
  let i;
  Ae(t) ? i = t : (i = t.handler, l = t);
  const s = tn(this), o = Xa(a, i.bind(n), l);
  return s(), o;
}
function eo(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function st(e, t, l = qe) {
  const n = Qa(), a = Ct(t), i = Kt(t), s = to(e, a), o = ru((d, u) => {
    let c, h = qe, p;
    return Qu(() => {
      const y = e[a];
      ht(c, y) && (c = y, u());
    }), {
      get() {
        return d(), l.get ? l.get(c) : c;
      },
      set(y) {
        const g = l.set ? l.set(y) : y;
        if (!ht(g, c) && !(h !== qe && ht(y, h)))
          return;
        const k = n.vnode.props;
        k && // check if parent has passed v-model
        (t in k || a in k || i in k) && (`onUpdate:${t}` in k || `onUpdate:${a}` in k || `onUpdate:${i}` in k) || (c = y, u()), n.emit(`update:${t}`, g), ht(y, g) && ht(y, h) && !ht(g, p) && u(), h = y, p = g;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let d = 0;
    return {
      next() {
        return d < 2 ? { value: d++ ? s || qe : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const to = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ct(t)}Modifiers`] || e[`${Kt(t)}Modifiers`];
function _u(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || qe;
  let a = l;
  const i = t.startsWith("update:"), s = i && to(n, t.slice(7));
  s && (s.trim && (a = l.map((c) => Ze(c) ? c.trim() : c)), s.number && (a = l.map(gn)));
  let o, d = n[o = Qn(t)] || // also try camelCase event handler (#2249)
  n[o = Qn(Ct(t))];
  !d && i && (d = n[o = Qn(Kt(t))]), d && Et(
    d,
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
    e.emitted[o] = !0, Et(
      u,
      e,
      6,
      a
    );
  }
}
const er = /* @__PURE__ */ new WeakMap();
function lo(e, t, l = !1) {
  const n = l ? er : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!Ae(e)) {
    const d = (u) => {
      const c = lo(u, t, !0);
      c && (o = !0, it(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  return !i && !o ? (We(e) && n.set(e, null), null) : (Te(i) ? i.forEach((d) => s[d] = null) : it(s, i), We(e) && n.set(e, s), s);
}
function Kn(e, t) {
  return !e || !qn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Be(e, t[0].toLowerCase() + t.slice(1)) || Be(e, Kt(t)) || Be(e, t));
}
function bi(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: d,
    render: u,
    renderCache: c,
    props: h,
    data: p,
    setupState: y,
    ctx: g,
    inheritAttrs: k
  } = e, $ = Cn(e);
  let b, U;
  try {
    if (l.shapeFlag & 4) {
      const S = a || n, N = S;
      b = Tt(
        u.call(
          N,
          S,
          c,
          h,
          y,
          p,
          g
        )
      ), U = o;
    } else {
      const S = t;
      b = Tt(
        S.length > 1 ? S(
          h,
          { attrs: o, slots: s, emit: d }
        ) : S(
          h,
          null
        )
      ), U = t.props ? o : tr(o);
    }
  } catch (S) {
    zl.length = 0, Hn(S, e, 1), b = j(zt);
  }
  let R = b;
  if (U && k !== !1) {
    const S = Object.keys(U), { shapeFlag: N } = R;
    S.length && N & 7 && (i && S.some(Ea) && (U = lr(
      U,
      i
    )), R = xl(R, U, !1, !0));
  }
  return l.dirs && (R = xl(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(l.dirs) : l.dirs), l.transition && Ha(R, l.transition), b = R, Cn($), b;
}
const tr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || qn(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, lr = (e, t) => {
  const l = {};
  for (const n in e)
    (!Ea(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function nr(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: d } = t, u = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && d >= 0) {
    if (d & 1024)
      return !0;
    if (d & 16)
      return n ? ki(n, s, u) : !!s;
    if (d & 8) {
      const c = t.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        const p = c[h];
        if (s[p] !== n[p] && !Kn(u, p))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? ki(n, s, u) : !0 : !!s;
  return !1;
}
function ki(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (t[i] !== e[i] && !Kn(l, i))
      return !0;
  }
  return !1;
}
function ar({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const no = (e) => e.__isSuspense;
function ir(e, t) {
  t && t.pendingBranch ? Te(e) ? t.effects.push(...e) : t.effects.push(e) : pu(e);
}
const F = Symbol.for("v-fgt"), Jn = Symbol.for("v-txt"), zt = Symbol.for("v-cmt"), mn = Symbol.for("v-stc"), zl = [];
let kt = null;
function r(e = !1) {
  zl.push(kt = e ? null : []);
}
function sr() {
  zl.pop(), kt = zl[zl.length - 1] || null;
}
let Gl = 1;
function Vn(e, t = !1) {
  Gl += e, e < 0 && kt && t && (kt.hasOnce = !0);
}
function ao(e) {
  return e.dynamicChildren = Gl > 0 ? kt || gl : null, sr(), Gl > 0 && kt && kt.push(e), e;
}
function m(e, t, l, n, a, i) {
  return ao(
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
function he(e, t, l, n, a) {
  return ao(
    j(
      e,
      t,
      l,
      n,
      a,
      !0
    )
  );
}
function Xl(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Ml(e, t) {
  return e.type === t.type && e.key === t.key;
}
const io = ({ key: e }) => e ?? null, hn = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? Ze(e) || at(e) || Ae(e) ? { i: nt, r: e, k: t, f: !!l } : e : null);
function f(e, t = null, l = null, n = 0, a = null, i = e === F ? 0 : 1, s = !1, o = !1) {
  const d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && io(t),
    ref: t && hn(t),
    scopeId: Ps,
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
    ctx: nt
  };
  return o ? (Ya(d, l), i & 128 && e.normalize(d)) : l && (d.shapeFlag |= Ze(l) ? 8 : 16), Gl > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  kt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (d.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  d.patchFlag !== 32 && kt.push(d), d;
}
const j = or;
function or(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === qs) && (e = zt), Xl(e)) {
    const o = xl(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && Ya(o, l), Gl > 0 && !i && kt && (o.shapeFlag & 6 ? kt[kt.indexOf(e)] = o : kt.push(o)), o.patchFlag = -2, o;
  }
  if (gr(e) && (e = e.__vccOpts), t) {
    t = ur(t);
    let { class: o, style: d } = t;
    o && !Ze(o) && (t.class = Ye(o)), We(d) && (Ba(d) && !Te(d) && (d = it({}, d)), t.style = Yt(d));
  }
  const s = Ze(e) ? 1 : no(e) ? 128 : yu(e) ? 64 : We(e) ? 4 : Ae(e) ? 2 : 0;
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
function ur(e) {
  return e ? Ba(e) || Js(e) ? it({}, e) : e : null;
}
function xl(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: d } = e, u = t ? Qt(a || {}, t) : a, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && io(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? Te(i) ? i.concat(hn(t)) : [i, hn(t)] : hn(t)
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
    transition: d,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && xl(e.ssContent),
    ssFallback: e.ssFallback && xl(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return d && n && Ha(
    c,
    d.clone(c)
  ), c;
}
function Q(e = " ", t = 0) {
  return j(Jn, null, e, t);
}
function rr(e, t) {
  const l = j(mn, null, e);
  return l.staticCount = t, l;
}
function I(e = "", t = !1) {
  return t ? (r(), he(zt, null, e)) : j(zt, null, e);
}
function Tt(e) {
  return e == null || typeof e == "boolean" ? j(zt) : Te(e) ? j(
    F,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Xl(e) ? Xt(e) : j(Jn, null, String(e));
}
function Xt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : xl(e);
}
function Ya(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (Te(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Ya(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !Js(t) ? t._ctx = nt : a === 3 && nt && (nt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ae(t) ? (t = { default: t, _ctx: nt }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [Q(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function Qt(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = Ye([t.class, n.class]));
      else if (a === "style")
        t.style = Yt([t.style, n.style]);
      else if (qn(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !(Te(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
      } else a !== "" && (t[a] = n[a]);
  }
  return t;
}
function It(e, t, l, n = null) {
  Et(e, t, 7, [
    l,
    n
  ]);
}
const dr = Hs();
let cr = 0;
function fr(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || dr, i = {
    uid: cr++,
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
    scope: new qo(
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
    propsOptions: Xs(n, a),
    emitsOptions: lo(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: qe,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: qe,
    data: qe,
    props: qe,
    attrs: qe,
    slots: qe,
    refs: qe,
    setupState: qe,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = _u.bind(null, i), e.ce && e.ce(i), i;
}
let ut = null;
const Qa = () => ut || nt;
let In, wa;
{
  const e = Fn(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  In = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => ut = l
  ), wa = t(
    "__VUE_SSR_SETTERS__",
    (l) => Yl = l
  );
}
const tn = (e) => {
  const t = ut;
  return In(e), e.scope.on(), () => {
    e.scope.off(), In(t);
  };
}, wi = () => {
  ut && ut.scope.off(), In(null);
};
function so(e) {
  return e.vnode.shapeFlag & 4;
}
let Yl = !1;
function vr(e, t = !1, l = !1) {
  t && wa(t);
  const { props: n, children: a } = e.vnode, i = so(e);
  Du(e, n, i, t), zu(e, a, l || t);
  const s = i ? mr(e, t) : void 0;
  return t && wa(!1), s;
}
function mr(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Uu);
  const { setup: n } = l;
  if (n) {
    Ft();
    const a = e.setupContext = n.length > 1 ? pr(e) : null, i = tn(e), s = _l(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = ts(s);
    if (Bt(), i(), (o || e.sp) && !Cl(e) && Es(e), o) {
      if (s.then(wi, wi), t)
        return s.then((d) => {
          Ci(e, d);
        }).catch((d) => {
          Hn(d, e, 0);
        });
      e.asyncDep = s;
    } else
      Ci(e, s);
  } else
    oo(e);
}
function Ci(e, t, l) {
  Ae(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : We(t) && (e.setupState = $s(t)), oo(e);
}
function oo(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || Ut);
  {
    const a = tn(e);
    Ft();
    try {
      Au(e);
    } finally {
      Bt(), a();
    }
  }
}
const hr = {
  get(e, t) {
    return ot(e, "get", ""), e[t];
  }
};
function pr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, hr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Gn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy($s(iu(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in Bl)
        return Bl[l](e);
    },
    has(t, l) {
      return l in t || l in Bl;
    }
  })) : e.proxy;
}
function yr(e, t = !0) {
  return Ae(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function gr(e) {
  return Ae(e) && "__vccOpts" in e;
}
const ie = (e, t) => cu(e, t, Yl);
function be(e, t, l) {
  try {
    Vn(-1);
    const n = arguments.length;
    return n === 2 ? We(t) && !Te(t) ? Xl(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && Xl(l) && (l = [l]), j(e, t, l));
  } finally {
    Vn(1);
  }
}
const br = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ca;
const $i = typeof window < "u" && window.trustedTypes;
if ($i)
  try {
    Ca = /* @__PURE__ */ $i.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const uo = Ca ? (e) => Ca.createHTML(e) : (e) => e, kr = "http://www.w3.org/2000/svg", wr = "http://www.w3.org/1998/Math/MathML", jt = typeof document < "u" ? document : null, Si = jt && /* @__PURE__ */ jt.createElement("template"), Cr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? jt.createElementNS(kr, e) : t === "mathml" ? jt.createElementNS(wr, e) : l ? jt.createElement(e, { is: l }) : jt.createElement(e);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => jt.createTextNode(e),
  createComment: (e) => jt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => jt.querySelector(e),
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
      Si.innerHTML = uo(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Si.content;
      if (n === "svg" || n === "mathml") {
        const d = o.firstChild;
        for (; d.firstChild; )
          o.appendChild(d.firstChild);
        o.removeChild(d);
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
}, $r = Symbol("_vtc");
function Sr(e, t, l) {
  const n = e[$r];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const Pn = Symbol("_vod"), ro = Symbol("_vsh"), dl = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[Pn] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : Rl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), Rl(e, !0), n.enter(e)) : n.leave(e, () => {
      Rl(e, !1);
    }) : Rl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Rl(e, t);
  }
};
function Rl(e, t) {
  e.style.display = t ? e[Pn] : "none", e[ro] = !t;
}
const xr = Symbol(""), Vr = /(?:^|;)\s*display\s*:/;
function Ir(e, t, l) {
  const n = e.style, a = Ze(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (Ze(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && pn(n, o, "");
        }
      else
        for (const s in t)
          l[s] == null && pn(n, s, "");
    for (const s in l)
      s === "display" && (i = !0), pn(n, s, l[s]);
  } else if (a) {
    if (t !== l) {
      const s = n[xr];
      s && (l += ";" + s), n.cssText = l, i = Vr.test(l);
    }
  } else t && e.removeAttribute("style");
  Pn in e && (e[Pn] = i ? n.display : "", e[ro] && (n.display = "none"));
}
const xi = /\s*!important$/;
function pn(e, t, l) {
  if (Te(l))
    l.forEach((n) => pn(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = Pr(e, t);
    xi.test(l) ? e.setProperty(
      Kt(n),
      l.replace(xi, ""),
      "important"
    ) : e[n] = l;
  }
}
const Vi = ["Webkit", "Moz", "ms"], aa = {};
function Pr(e, t) {
  const l = aa[t];
  if (l)
    return l;
  let n = Ct(t);
  if (n !== "filter" && n in e)
    return aa[t] = n;
  n = Ln(n);
  for (let a = 0; a < Vi.length; a++) {
    const i = Vi[a] + n;
    if (i in e)
      return aa[t] = i;
  }
  return t;
}
const Ii = "http://www.w3.org/1999/xlink";
function Pi(e, t, l, n, a, i = No(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(Ii, t.slice(6, t.length)) : e.setAttributeNS(Ii, t, l) : l == null || i && !is(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Vt(l) ? String(l) : l
  );
}
function Ti(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? uo(l) : l);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, d = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (o !== d || !("_value" in e)) && (e.value = d), l == null && e.removeAttribute(t), e._value = l;
    return;
  }
  let s = !1;
  if (l === "" || l == null) {
    const o = typeof e[t];
    o === "boolean" ? l = is(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(a || t);
}
function Lt(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function Tr(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const Ui = Symbol("_vei");
function Ur(e, t, l, n, a = null) {
  const i = e[Ui] || (e[Ui] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, d] = Ar(t);
    if (n) {
      const u = i[t] = Mr(
        n,
        a
      );
      Lt(e, o, u, d);
    } else s && (Tr(e, o, s, d), i[t] = void 0);
  }
}
const Ai = /(?:Once|Passive|Capture)$/;
function Ar(e) {
  let t;
  if (Ai.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Ai); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Kt(e.slice(2)), t];
}
let ia = 0;
const Er = /* @__PURE__ */ Promise.resolve(), Or = () => ia || (Er.then(() => ia = 0), ia = Date.now());
function Mr(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    Et(
      Rr(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = Or(), l;
}
function Rr(e, t) {
  if (Te(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (a) => !a._stopped && n && n(a)
    );
  } else
    return t;
}
const Ei = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Nr = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? Sr(e, n, s) : t === "style" ? Ir(e, l, n) : qn(t) ? Ea(t) || Ur(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : jr(e, t, n, s)) ? (Ti(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Pi(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ze(n)) ? Ti(e, Ct(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Pi(e, t, n, s));
};
function jr(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ei(t) && Ae(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Ei(t) && Ze(l) ? !1 : t in e;
}
const tl = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Te(t) ? (l) => cn(t, l) : t;
};
function qr(e) {
  e.target.composing = !0;
}
function Oi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const St = Symbol("_assign"), Re = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[St] = tl(a);
    const i = n || a.props && a.props.type === "number";
    Lt(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = gn(o)), e[St](o);
    }), l && Lt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Lt(e, "compositionstart", qr), Lt(e, "compositionend", Oi), Lt(e, "change", Oi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[St] = tl(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? gn(e.value) : e.value, d = t ?? "";
    o !== d && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === d) || (e.value = d));
  }
}, Tn = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[St] = tl(l), Lt(e, "change", () => {
      const n = e._modelValue, a = Vl(e), i = e.checked, s = e[St];
      if (Te(n)) {
        const o = Ra(n, a), d = o !== -1;
        if (i && !d)
          s(n.concat(a));
        else if (!i && d) {
          const u = [...n];
          u.splice(o, 1), s(u);
        }
      } else if (Pl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(fo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Mi,
  beforeUpdate(e, t, l) {
    e[St] = tl(l), Mi(e, t, l);
  }
};
function Mi(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (Te(t))
    a = Ra(t, n.props.value) > -1;
  else if (Pl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = cl(t, fo(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const co = {
  created(e, { value: t }, l) {
    e.checked = cl(t, l.props.value), e[St] = tl(l), Lt(e, "change", () => {
      e[St](Vl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[St] = tl(n), t !== l && (e.checked = cl(t, n.props.value));
  }
}, _e = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = Pl(t);
    Lt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? gn(Vl(s)) : Vl(s)
      );
      e[St](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, Tl(() => {
        e._assigning = !1;
      });
    }), e[St] = tl(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Ri(e, t);
  },
  beforeUpdate(e, t, l) {
    e[St] = tl(l);
  },
  updated(e, { value: t }) {
    e._assigning || Ri(e, t);
  }
};
function Ri(e, t) {
  const l = e.multiple, n = Te(t);
  if (!(l && !n && !Pl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = Vl(s);
      if (l)
        if (n) {
          const d = typeof o;
          d === "string" || d === "number" ? s.selected = t.some((u) => String(u) === String(o)) : s.selected = Ra(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (cl(Vl(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Vl(e) {
  return "_value" in e ? e._value : e.value;
}
function fo(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const vo = {
  created(e, t, l) {
    un(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    un(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    un(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    un(e, t, l, n, "updated");
  }
};
function Dr(e, t) {
  switch (e) {
    case "SELECT":
      return _e;
    case "TEXTAREA":
      return Re;
    default:
      switch (t) {
        case "checkbox":
          return Tn;
        case "radio":
          return co;
        default:
          return Re;
      }
  }
}
function un(e, t, l, n, a) {
  const s = Dr(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const Lr = ["ctrl", "shift", "alt", "meta"], Fr = {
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
  exact: (e, t) => Lr.some((l) => e[`${l}Key`] && !t.includes(l))
}, Ee = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = Fr[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, Br = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Ht = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((a) => {
    if (!("key" in a))
      return;
    const i = Kt(a.key);
    if (t.some(
      (s) => s === i || Br[s] === i
    ))
      return e(a);
  }));
}, zr = /* @__PURE__ */ it({ patchProp: Nr }, Cr);
let Ni;
function Hr() {
  return Ni || (Ni = Wu(zr));
}
const Ql = ((...e) => {
  const t = Hr().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = Kr(n);
    if (!a) return;
    const i = t._component;
    !Ae(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, Wr(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function Wr(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Kr(e) {
  return Ze(e) ? document.querySelector(e) : e;
}
const Jr = ["aria-labelledby"], Gr = { class: "between" }, Xr = ["id"], Wt = {
  __name: "Overlay",
  props: /* @__PURE__ */ tt({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = st(e, "modelValue"), l = V(), n = en();
    let a;
    return Wa(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Ne(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (r(), m("dialog", {
      ref_key: "el",
      ref: l,
      class: Ye(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": X(n),
      onClose: s[2] || (s[2] = (o) => {
        var d;
        t.value = !1, (d = X(a)) == null || d.focus();
      }),
      onClick: s[3] || (s[3] = Ee((o) => l.value.close(), ["self"]))
    }, [
      f("div", null, [
        f("div", Gr, [
          f("h2", { id: X(n) }, v(e.title), 9, Xr),
          f("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = Ee((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = Ee(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        ct(i.$slots, "default")
      ])
    ], 42, Jr));
  }
}, Yr = {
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
}, mo = {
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
}, ji = {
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
}, bt = (e, t) => t(Yr[e] || mo[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), Qr = {
  "/v1/api/Order/WalletTopUps": "ثبت سفارش شارژ کیف پول",
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها"
};
function Zr(e, t, l, n, a, i) {
  var o, d;
  const s = [];
  for (const [u, c] of Object.entries(e.paths))
    if (!(u.includes("/Me/") || u.startsWith("/my-") || u.includes("WalletTopUps") && t !== "order" || u.includes("/Debug/") || u.includes("/Callback/") || u.startsWith("/callback/")) && !(t === "wishlist" && u !== "/admin/api/popular-wishes") && !(t === "identity" && !u.startsWith("/admin/api/sessions")) && !(t === "catalog" && !u.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && u !== "/checkout/api/moderation" || t === "ratings" && u !== "/checkout/api/ratings/pending") && !(t === "notification" && u !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(u)) && !(t === "integration" && !u.startsWith("/integration/")) && !(t === "payment" && u === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(u) || !a && u.startsWith("/signing-keys/"))))
      for (const [h, p] of Object.entries(c)) {
        if (!n && h !== "get") continue;
        const y = u.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((N) => !N.startsWith("{")), g = y[0], k = y.at(-1), $ = {
          get: u.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], b = l(
          Qr[u] || (ji[k] ? (["keys", "Preferences"].includes(k) ? $ + " " : "") + ji[k] : y.length > 1 ? $ + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[k] || k) : $) + " " + (mo[g] || { api: "فروشگاه", media: "رسانه" }[g] || g),
          h.toUpperCase() + " · " + y.join(" / ")
        ), U = ((o = p.requestBody) == null ? void 0 : o.content) || {}, R = $a(e, ((d = U["application/json"]) == null ? void 0 : d.schema) || {}), S = (p.parameters || []).filter(
          (N) => ["path", "query"].includes(N.in) && !(u === "/tickets/search" && N.name === "preview")
        );
        s.push({
          title: b,
          method: h,
          path: u,
          resource: g,
          params: S,
          schema: R,
          binary: !!p.requestBody && !U["application/json"],
          key: h + " " + u
        });
      }
  return s;
}
function $a(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function Un(e) {
  return Array.isArray(e) ? e.map(Un) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, Un(l)])
  ) : e;
}
async function ze(e, t = "get", l) {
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
const _r = ["title", "disabled"], ed = ["src"], td = { key: 0 }, ld = { class: "portrait-editor" }, nd = ["src"], ad = ["disabled"], id = ["disabled"], sd = {
  key: 0,
  role: "alert"
}, od = ["disabled"], sa = "/admin/api/me", ud = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = V(), l = V({}), n = V(!1), a = V(!1), i = V("");
    yt(async () => {
      try {
        t.value = await ze(sa);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    });
    async function s(d) {
      const u = d.target.files[0];
      if (d.target.value = "", !u) return;
      a.value = !0, i.value = "";
      let c;
      try {
        if (u.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(u.type)) throw Error();
        c = await createImageBitmap(u);
        const h = document.createElement("canvas"), p = Math.min(c.width, c.height);
        h.width = h.height = 256;
        const y = h.getContext("2d");
        y.fillStyle = "#fff", y.fillRect(0, 0, 256, 256), y.drawImage(c, (c.width - p) / 2, (c.height - p) / 2, p, p, 0, 0, 256, 256), l.value.portrait = h.toDataURL("image/jpeg", 0.88).split(",")[1];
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
          const d = { name: l.value.name.trim(), phone: l.value.phone.replace(/[۰-۹٠-٩]/g, (u) => u.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (d.portrait = l.value.portrait), await ze(sa, "put", d), t.value = await ze(sa), n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (d, u) => {
      var c, h, p;
      return r(), m(F, null, [
        f("button", {
          class: "profile-button",
          title: i.value || e.t("نمایهٔ من", "My profile"),
          disabled: !t.value,
          onClick: u[0] || (u[0] = (y) => {
            l.value = { ...t.value }, i.value = "", n.value = !0;
          })
        }, [
          (c = t.value) != null && c.portrait ? (r(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, ed)) : I("", !0),
          f("span", null, [
            f("b", null, v(e.t("کاروانک", "Carvanak")), 1),
            f("small", null, v((h = t.value) == null ? void 0 : h.name), 1),
            (p = t.value) != null && p.phone ? (r(), m("bdi", td, v(t.value.phone), 1)) : I("", !0)
          ])
        ], 8, _r),
        j(Wt, {
          modelValue: n.value,
          "onUpdate:modelValue": u[5] || (u[5] = (y) => n.value = y),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: ve(() => [
            f("form", {
              class: "staff-card-form",
              onSubmit: Ee(o, ["prevent"])
            }, [
              f("div", ld, [
                l.value.portrait ? (r(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, nd)) : I("", !0),
                f("input", {
                  hidden: "",
                  ref: "photoInput",
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp",
                  onChange: s
                }, null, 544),
                f("button", {
                  type: "button",
                  disabled: a.value,
                  onClick: u[1] || (u[1] = (y) => d.$refs.photoInput.click())
                }, v(e.t("انتخاب عکس", "Choose photo")), 9, ad),
                l.value.portrait ? (r(), m("button", {
                  key: 1,
                  type: "button",
                  disabled: a.value,
                  onClick: u[2] || (u[2] = (y) => l.value.portrait = "")
                }, v(e.t("حذف عکس", "Remove photo")), 9, id)) : I("", !0)
              ]),
              f("label", null, [
                Q(v(e.t("نام و نام خانوادگی", "Full name")), 1),
                $e(f("input", {
                  "onUpdate:modelValue": u[3] || (u[3] = (y) => l.value.name = y),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [Re, l.value.name]
                ])
              ]),
              f("label", null, [
                Q(v(e.t("شماره تماس", "Phone")), 1),
                $e(f("input", {
                  "onUpdate:modelValue": u[4] || (u[4] = (y) => l.value.phone = y),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [Re, l.value.phone]
                ])
              ]),
              i.value ? (r(), m("p", sd, v(i.value), 1)) : I("", !0),
              f("button", { disabled: a.value }, v(e.t("ذخیره", "Save")), 9, od)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function pt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const rd = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function dd(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((p) => p.hash !== "#overview"));
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem(n) || "{}") || {};
  } catch {
  }
  function d() {
    try {
      localStorage.setItem(n, JSON.stringify(o));
    } catch {
    }
  }
  const u = () => {
    var y, g;
    const p = pt(t.value);
    for (const k of a) k.hidden = !pt(k.textContent + " " + k.hash + (k.hash === "#support" ? " تیکت" : "") + " " + (((g = (y = k.closest("details")) == null ? void 0 : y.querySelector("summary")) == null ? void 0 : g.textContent) || "")).includes(p);
    for (const k of i)
      k.hidden = !k.querySelector("a:not([hidden])"), k.open = p ? !k.hidden : !!o[k.dataset.group] || !!k.querySelector("[aria-current]");
    c.textContent = a.some((k) => !k.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [p, y, g] of [...rd, ["سایر", "Other", ""]]) {
    const k = [...s].filter((N) => !g || g.split(" ").includes(N.hash.slice(1)));
    if (!k.length) continue;
    const $ = document.createElement("details"), b = document.createElement("summary");
    $.dataset.group = y, b.textContent = l(p, y);
    const U = document.createElement("small");
    U.className = "nav-count", U.textContent = k.length.toLocaleString(document.documentElement.lang), b.append(U), $.append(b);
    const R = /* @__PURE__ */ new Map(), S = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const N of k) {
      const q = N.dataset.module || "";
      if (y === "Locations" || !S[q] || k.filter((K) => K.dataset.module === q).length < 2) {
        $.append(N);
        continue;
      }
      if (!R.has(q)) {
        const K = document.createElement("details"), W = document.createElement("summary");
        K.dataset.group = y + "-" + q;
        const se = document.createElement("span");
        se.textContent = S[q], se.className = "branch-title", W.append(se), K.append(W), $.append(K), R.set(q, K), i.push(K), K.open = o[K.dataset.group] ?? !0, o[K.dataset.group] = K.open, W.addEventListener("click", () => {
          t.value || (o[K.dataset.group] = !K.open, d());
        });
      }
      R.get(q).append(N);
    }
    for (const N of k) s.delete(N);
    $.open = o[y] ?? i.length === 0, o[y] = $.open, b.addEventListener("click", () => {
      pt(t.value) || (o[y] = !$.open, d());
    }), i.push($), e.append($);
  }
  const c = document.createElement("span");
  c.className = "search-empty", c.setAttribute("role", "status"), e.append(c);
  const h = () => {
    t.value = "", u();
  };
  t.addEventListener("input", u), t.addEventListener("keydown", (p) => {
    var y;
    p.isComposing || (p.key === "Escape" && h(), p.key === "Enter" && ((y = e.querySelector("a:not([hidden])")) == null || y.click()));
  });
  for (const p of a) p.addEventListener("click", h);
  return function(y) {
    var g;
    for (const k of a)
      if (k.hash === y) {
        k.setAttribute("aria-current", "page");
        const $ = k.closest("details");
        if ($) {
          $.open = !0;
          const b = (g = $.parentElement) == null ? void 0 : g.closest("details");
          b && (b.open = !0);
        }
        e.clientHeight && (e.scrollTop += k.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else k.removeAttribute("aria-current");
  };
}
const cd = ["for"], fd = { class: "ck-entry" }, vd = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], md = ["disabled"], hd = ["aria-label", "disabled"], pd = ["aria-label", "aria-multiselectable", "aria-busy", "id"], yd = ["role", "aria-label"], gd = { key: 0 }, bd = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], kd = { "aria-hidden": "true" }, wd = {
  key: 0,
  role: "status"
}, Cd = {
  key: 0,
  class: "ck-chips"
}, $d = ["disabled", "aria-label", "onClick"], Sd = {
  key: 1,
  "aria-live": "polite"
}, At = {
  __name: "ComboBox",
  props: /* @__PURE__ */ tt({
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
  emits: /* @__PURE__ */ tt(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = st(e, "modelValue"), a = t, i = en(), s = V(), o = V(), d = V(!1), u = V(""), c = V(-1), h = ie(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), p = ie(
      () => l.options.map(
        (J) => typeof J == "string" ? { value: J, label: J } : J
      )
    ), y = ie(
      () => new Map(p.value.map((J) => [J.value, J.label]))
    ), g = ie(
      () => p.value.map((J) => {
        const M = l.grouped ? J.group || "سایر" : "";
        return {
          item: J,
          key: M,
          term: pt(J.label + " " + M + " " + (J.keywords || ""))
        };
      })
    ), k = ie(() => {
      const J = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const M = pt(u.value);
      for (const { item: O, key: B, term: me } of g.value)
        me.includes(M) && (J.has(B) || J.set(B, []), J.get(B).push(O));
      let z = 0;
      return Array.from(J, ([O, B]) => ({
        name: O,
        rows: B.map((me) => ({ ...me, index: z++ }))
      }));
    }), $ = ie(() => k.value.flatMap((J) => J.rows)), b = (J) => h.value.includes(J.value), U = (J) => J.disabled || !b(J) && l.multiple && l.max != null && h.value.length >= l.max, R = ie(() => $.value.filter((J) => !U(J)));
    function S(J) {
      c.value = J, Tl(
        () => {
          var M, z;
          return (z = (M = s.value) == null ? void 0 : M.querySelector('[data-active="true"]')) == null ? void 0 : z.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function N() {
      var J;
      S(((J = R.value.find(b) || R.value[0]) == null ? void 0 : J.index) ?? -1);
    }
    Ne(R, () => {
      d.value && N();
    }), Ne(u, (J) => a("search", J)), Ne(
      () => l.disabled,
      (J) => {
        J && K();
      }
    );
    function q() {
      l.disabled || d.value || (d.value = !0, N());
    }
    function K() {
      d.value = !1, u.value = "", c.value = -1;
    }
    function W(J) {
      n.value = h.value.filter((M) => M !== J), o.value.focus();
    }
    function se(J) {
      !J || U(J) || (l.multiple ? (b(J) ? W(J.value) : n.value = [...h.value, J.value], u.value = "") : (n.value = J.value, K()), o.value.focus());
    }
    function pe(J) {
      if (J.isComposing) return;
      if (J.key === "Backspace" && l.multiple && !u.value && h.value.length) {
        J.preventDefault(), W(h.value.at(-1));
        return;
      }
      if (J.key === "Escape" && d.value) {
        J.preventDefault(), J.stopPropagation(), K();
        return;
      }
      if (J.key === "Tab") {
        K();
        return;
      }
      if (J.key === "Enter" || !l.searchable && J.key === " ") {
        J.preventDefault(), d.value ? se($.value[c.value]) : q();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(J.key) || l.searchable && ["Home", "End"].includes(J.key) && u.value)
        return;
      J.preventDefault();
      const M = R.value, z = d.value;
      if (q(), !M.length) return;
      const O = M.findIndex((me) => me.index === c.value), B = J.key === "Home" ? 0 : J.key === "End" ? M.length - 1 : z ? (O + (J.key === "ArrowDown" ? 1 : -1) + M.length) % M.length : J.key === "ArrowUp" ? M.length - 1 : Math.max(O, 0);
      S(M[B].index);
    }
    function ye(J) {
      var M;
      !s.value.contains(J.target) && !((M = s.value.closest("dialog")) != null && M.contains(J.target)) && K();
    }
    return yt(() => document.addEventListener("pointerdown", ye)), Mt(() => document.removeEventListener("pointerdown", ye)), (J, M) => (r(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: M[5] || (M[5] = (z) => {
        s.value.contains(z.relatedTarget) || K();
      })
    }, [
      f("label", { for: X(i) }, v(e.label), 9, cd),
      f("div", fd, [
        f("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((z) => z != null && z !== ""),
          id: X(i),
          "aria-expanded": d.value,
          "aria-controls": X(i) + "-list",
          "aria-activedescendant": d.value && c.value >= 0 ? X(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: d.value && e.searchable ? u.value : e.multiple ? "" : y.value.get(n.value) ?? n.value ?? "",
          placeholder: d.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: pe,
          onClick: q,
          onInput: M[0] || (M[0] = (z) => {
            q(), u.value = z.target.value;
          })
        }, null, 40, vd),
        e.clearable && h.value.length ? (r(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: M[1] || (M[1] = (z) => {
            n.value = e.multiple ? [] : null, K(), o.value.focus();
          })
        }, " × ", 8, md)) : I("", !0),
        f("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": d.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: M[2] || (M[2] = Ee(() => {
          }, ["prevent"])),
          onClick: M[3] || (M[3] = (z) => {
            o.value.focus(), d.value ? K() : q();
          })
        }, [...M[6] || (M[6] = [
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
        ])], 40, hd)
      ]),
      $e(f("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: X(i) + "-list",
        onMousedown: M[4] || (M[4] = Ee(() => {
        }, ["prevent"]))
      }, [
        (r(!0), m(F, null, de(k.value, (z) => (r(), m("div", {
          key: z.name,
          role: z.name ? "group" : void 0,
          "aria-label": z.name || void 0
        }, [
          z.name ? (r(), m("strong", gd, v(z.name), 1)) : I("", !0),
          (r(!0), m(F, null, de(z.rows, (O) => (r(), m("div", {
            key: O.value,
            role: "option",
            id: X(i) + "-opt" + O.index,
            "aria-selected": b(O),
            "aria-disabled": !!U(O),
            "data-active": c.value === O.index,
            onClick: (B) => se(O)
          }, [
            Q(v(O.label), 1),
            f("span", kd, v(b(O) ? "✓" : ""), 1)
          ], 8, bd))), 128))
        ], 8, yd))), 128)),
        $.value.length ? I("", !0) : (r(), m("p", wd, v(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, pd), [
        [dl, d.value]
      ]),
      e.multiple && h.value.length ? (r(), m("div", Cd, [
        (r(!0), m(F, null, de(h.value, (z) => (r(), m("span", {
          class: "pill",
          key: z
        }, [
          Q(v(y.value.get(z) ?? z), 1),
          f("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (y.value.get(z) ?? z),
            onClick: (O) => W(z)
          }, " × ", 8, $d)
        ]))), 128))
      ])) : I("", !0),
      e.multiple && e.max != null ? (r(), m("small", Sd, v(h.value.length) + " از " + v(e.max) + " انتخاب شده", 1)) : I("", !0)
    ], 544));
  }
}, Ge = {
  __name: "SelectBox",
  setup(e) {
    const t = V(), l = pl([]), n = V(), a = V(""), i = V(!1), s = V(!1);
    let o = "";
    function d() {
      var g, k, $;
      const c = (g = t.value) == null ? void 0 : g.querySelector("select");
      if (!c) return;
      const h = Array.from(c.options, (b, U) => ({ label: b.label, value: U, disabled: b.disabled })), p = JSON.stringify(h);
      p !== o && (l.value = h, o = p), n.value = c.selectedIndex < 0 ? null : c.selectedIndex, i.value = c.disabled, s.value = c.required && !c.value;
      const y = c.closest("label");
      a.value = c.getAttribute("aria-label") || (($ = (k = y == null ? void 0 : y.firstChild) == null ? void 0 : k.textContent) == null ? void 0 : $.trim()) || c.name || "انتخاب";
    }
    function u(c) {
      const h = t.value.querySelector("select");
      h.selectedIndex = c, h.dispatchEvent(new Event("change", { bubbles: !0 })), Tl(d);
    }
    return yt(d), Rs(d), (c, h) => (r(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      f("span", {
        hidden: "",
        onChange: d,
        onInvalidCapture: h[0] || (h[0] = Ee((p) => {
          var y;
          return (y = t.value.querySelector("input")) == null ? void 0 : y.focus();
        }, ["prevent"]))
      }, [
        ct(c.$slots, "default")
      ], 32),
      j(At, {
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
}, xd = ["width", "height"], Vd = ["innerHTML"], Id = ["href"], je = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (l, n) => (r(), m("svg", {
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
      X(t) ? (r(), m("g", {
        key: 0,
        innerHTML: X(t)[e.name]
      }, null, 8, Vd)) : (r(), m("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Id))
    ], 8, xd));
  }
}, Pd = { class: "dt-photo" }, Td = ["src", "alt"], qi = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = V(!1);
    return Ne(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (r(), m("span", Pd, [
      e.src && !l.value ? (r(), m("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, Td)) : (r(), he(je, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function Ud(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = pt(l), o = t.filter((h) => h.searchable !== !1), d = [];
  for (const { key: h, type: p } of t) {
    const y = n[h];
    if (y != null) {
      if (p === "number" || p === "date") {
        const g = p === "number" ? (k) => Number(
          String(k).replace(/[۰-۹٠-٩]/g, ($) => $.charCodeAt(0) & 15)
        ) : String;
        for (const k of ["min", "max"]) {
          if (y[k] == null || y[k] === "") continue;
          const $ = g(y[k]);
          d.push(
            (b) => b[h] != null && b[h] !== "" && (k === "min" ? g(b[h]) >= $ : g(b[h]) <= $)
          );
        }
      } else if (Array.isArray(y)) {
        if (y.length) {
          const g = new Set(y);
          d.push((k) => g.has(k[h]));
        }
      } else if (pt(y)) {
        const g = pt(y);
        d.push((k) => pt(k[h]).includes(g));
      }
    }
  }
  const u = s || d.length ? e.filter(
    (h) => d.every((p) => p(h)) && (!s || o.some((p) => pt(h[p.key]).includes(s)))
  ) : e;
  if (!a.length) return u;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return u.slice().sort((h, p) => {
    for (const { key: y, desc: g } of a) {
      const k = h[y], $ = p[y];
      if (k == null && $ == null) continue;
      if (k == null || $ == null) return k == null ? 1 : -1;
      const b = typeof k == "number" && typeof $ == "number" ? k - $ : c(k, $);
      if (b) return g ? -b : b;
    }
    return 0;
  });
}
function Ad(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function Ed(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function Od(e, t) {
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
function rn(e, t = {}) {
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
const fl = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
  var a;
  return be(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && be(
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
fl.props = { tone: String, toast: Boolean };
fl.emits = ["dismiss"];
const Sa = ({ skeleton: e, label: t = "در حال بارگذاری" }) => be("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  be("span", { class: e ? "ck-hidden" : "ck-spin" }),
  be("span", { class: e ? "ck-hidden" : "" }, t)
]);
Sa.props = { skeleton: Boolean, label: String };
const Za = ({ title: e }, { slots: t }) => {
  var l, n;
  return be("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    be("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
Za.props = ["title"];
const ln = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (d, u) => be(
    "button",
    {
      type: "button",
      "aria-label": u || (a === "fa" ? "صفحهٔ " : "Page ") + d.toLocaleString(a),
      disabled: d < 1 || d > t || l && !!u && d === e,
      "aria-current": !u && e === d ? "page" : void 0,
      onClick: () => i("update:modelValue", d)
    },
    u ? be("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(u) === (a === "fa") ? "rotate(180deg)" : "none" } }, [be("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(u) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : d.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return be("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (d, u) => s(o + u)),
    s(e + 1, a === "fa" ? "بعدی" : "Next"),
    l && s(t, a === "fa" ? "آخر" : "Last")
  ]);
};
ln.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
ln.emits = ["update:modelValue"];
const Md = { class: "ck-search" }, Rd = ["aria-label", "placeholder", "onKeydown"], ho = {
  __name: "SearchBox",
  props: /* @__PURE__ */ tt({
    label: { default: "جست‌وجو" },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = st(e, "modelValue"), n = V(l.value);
    let a;
    Ne(l, (d) => {
      clearTimeout(a), n.value = d;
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
    return Mt(() => clearTimeout(a)), (d, u) => (r(), m("label", Md, [
      ct(d.$slots, "default"),
      $e(f("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (c) => n.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Ht(Ee(i, ["prevent"]), ["enter"]),
          Ht(Ee(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Rd), [
        [Re, n.value]
      ])
    ]));
  }
}, Nd = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], jd = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Xe = {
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
    return (t, l) => (r(), m("button", {
      type: e.type,
      class: Ye(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (r(), m("span", jd)) : ct(t.$slots, "icon", { key: 1 }),
      ct(t.$slots, "default")
    ], 10, Nd));
  }
}, Zt = 864e5, qd = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), Dd = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), yl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function Xn(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    qd.formatToParts(e * Zt).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const xa = (e) => new Date(e * Zt).toISOString().slice(0, 10), dn = (e) => Date.parse(e + "T00:00:00Z") / Zt;
function oa() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Zt;
}
function Ld(e) {
  const { year: t, month: l, date: n } = Xn(e);
  return yl(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function Yn(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Zt;
  return l - Xn(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Di = Yn(1200), Li = Yn(1600) - 1, ua = (e) => (e % 7 + 12) % 7;
function po(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Fd(e) {
  const t = po(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = Yn(l, n) + a - 1;
  return Xn(i).month === n ? i : null;
}
const Bd = { months: Dd, parts: Xn, start: Yn, display: Ld, parse: Fd }, yo = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Zt);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Zt;
  },
  display(e) {
    return yl(xa(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = po(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / Zt;
    return yo.parts(i).month === n ? i : null;
  }
}, zd = { class: "ck-field" }, Hd = ["for"], Wd = { class: "ck-date" }, Kd = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Jd = ["aria-label", "disabled"], Gd = ["id"], Xd = ["aria-label"], Yd = { class: "between" }, Qd = { class: "ck-month" }, Zd = ["disabled"], _d = ["value"], ec = ["value", "disabled"], tc = ["value"], lc = ["value"], nc = ["disabled"], ac = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], ic = { class: "ck-actions" }, sc = ["disabled"], An = {
  __name: "DatePicker",
  props: /* @__PURE__ */ tt({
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
    const t = e, l = ie(
      () => t.calendar === "gregory" ? yo : Bd
    ), n = (w) => l.value.parts(w), a = (w, A) => l.value.start(w, A), i = (w) => l.value.display(w), s = (w) => l.value.parse(w), o = ie(() => l.value.months), d = st(e, "modelValue"), u = en(), c = V(), h = V(), p = V(""), y = V(""), g = V(oa()), k = V(oa()), $ = ie(
      () => t.min ? Math.max(Di, dn(t.min)) : Di
    ), b = ie(
      () => t.max ? Math.min(Li, dn(t.max)) : Li
    ), U = ie(() => d.value ? dn(d.value) : null), R = ie(() => n(g.value)), S = ie(() => a(R.value.year, R.value.month)), N = ie(
      () => R.value.month === 12 ? a(R.value.year + 1) : a(R.value.year, R.value.month + 1)
    ), q = ie(
      () => Array.from(
        { length: Math.max(0, n(b.value).year - n($.value).year + 1) },
        (w, A) => n($.value).year + A
      )
    );
    function K(w) {
      return w >= $.value && w <= b.value;
    }
    function W(w = "") {
      var A;
      y.value = w, (A = h.value) == null || A.setCustomValidity(w);
    }
    function se(w) {
      W(
        w == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : K(w) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Ne(
      [d, h, l],
      ([w]) => {
        const A = w ? dn(w) : null;
        p.value = A === null ? "" : Number.isFinite(A) ? i(A) : w, w ? se(A) : W();
      },
      { immediate: !0 }
    ), Ne([$, b], () => se(s(p.value)));
    function pe() {
      const w = s(p.value);
      se(w), y.value || (d.value = w === null ? "" : xa(w), w !== null && (p.value = i(w)));
    }
    function ye(w) {
      K(w) && (d.value = xa(w), p.value = i(w), W(), c.value.close());
    }
    function J() {
      p.value = "", d.value = "", W(), c.value.close(), h.value.focus();
    }
    function M(w, A = !0) {
      g.value = Math.max($.value, Math.min(b.value, w)), A && Tl(() => {
        var x;
        return (x = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : x.focus();
      });
    }
    function z() {
      k.value = oa(), c.value.showModal(), M(Number.isFinite(U.value) ? U.value : k.value);
    }
    function O(w, A, x = !1) {
      const te = A === 12 ? a(w + 1) : a(w, A + 1);
      M(Math.min(a(w, A) + R.value.date - 1, te - 1), x);
    }
    function B(w, A = !1) {
      const { year: x, month: te } = n(w > 0 ? N.value : S.value - 1);
      O(x, te, A);
    }
    function me(w) {
      const A = g.value, x = getComputedStyle(c.value).direction === "rtl", te = {
        ArrowLeft: x ? 1 : -1,
        ArrowRight: x ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -ua(A),
        End: 6 - ua(A)
      }[w.key];
      if (te !== void 0) M(A + te);
      else if (["PageUp", "PageDown"].includes(w.key)) {
        const Ce = w.key === "PageUp" ? -1 : 1;
        w.shiftKey ? O(R.value.year + Ce, R.value.month, !0) : B(Ce, !0);
      } else return;
      w.preventDefault();
    }
    return (w, A) => (r(), m("div", zd, [
      f("label", { for: X(u) }, v(e.label), 9, Hd),
      f("div", Wd, [
        $e(f("input", {
          ref_key: "input",
          ref: h,
          id: X(u),
          "onUpdate:modelValue": A[0] || (A[0] = (x) => p.value = x),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!y.value,
          "aria-describedby": X(u) + "hint",
          onInput: A[1] || (A[1] = (x) => W()),
          onInvalid: A[2] || (A[2] = (x) => se(s(p.value))),
          onBlur: pe,
          onKeydown: [
            Ht(Ee(pe, ["prevent"]), ["enter"]),
            Ht(Ee(z, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Kd), [
          [Re, p.value]
        ]),
        f("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || $.value > b.value,
          onClick: z
        }, [...A[10] || (A[10] = [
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
        ])], 8, Jd)
      ]),
      f("small", {
        id: X(u) + "hint",
        "aria-live": "polite",
        class: Ye({ "ck-error": y.value })
      }, v(y.value || "سال / ماه / روز"), 11, Gd),
      f("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: A[9] || (A[9] = Ee((x) => c.value.close(), ["self"]))
      }, [
        f("div", null, [
          f("div", Yd, [
            f("strong", null, v(e.label), 1),
            f("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: A[3] || (A[3] = (x) => c.value.close())
            }, " × ")
          ]),
          f("div", Qd, [
            f("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: S.value <= $.value,
              onClick: A[4] || (A[4] = (x) => B(-1))
            }, " ‹ ", 8, Zd),
            j(Ge, null, {
              default: ve(() => [
                f("select", {
                  "aria-label": "ماه",
                  value: R.value.month,
                  onChange: A[5] || (A[5] = (x) => O(R.value.year, +x.target.value))
                }, [
                  (r(!0), m(F, null, de(o.value, (x, te) => (r(), m("option", {
                    key: x,
                    value: te + 1,
                    disabled: te + 1 < (R.value.year === n($.value).year ? n($.value).month : 1) || te + 1 > (R.value.year === n(b.value).year ? n(b.value).month : 12)
                  }, v(x), 9, ec))), 128))
                ], 40, _d)
              ]),
              _: 1
            }),
            j(Ge, null, {
              default: ve(() => [
                f("select", {
                  "aria-label": "سال",
                  value: R.value.year,
                  onChange: A[6] || (A[6] = (x) => O(+x.target.value, R.value.month))
                }, [
                  (r(!0), m(F, null, de(q.value, (x) => (r(), m("option", {
                    key: x,
                    value: x
                  }, v(X(yl)(x)), 9, lc))), 128))
                ], 40, tc)
              ]),
              _: 1
            }),
            f("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: N.value > b.value,
              onClick: A[7] || (A[7] = (x) => B(1))
            }, " › ", 8, nc)
          ]),
          f("div", {
            class: "ck-grid",
            onKeydown: me
          }, [
            (r(), m(F, null, de(["ش", "ی", "د", "س", "چ", "پ", "ج"], (x) => f("small", { key: x }, v(x), 1)), 64)),
            (r(!0), m(F, null, de(X(ua)(S.value), (x) => (r(), m("span", {
              key: "pad" + x
            }))), 128)),
            (r(!0), m(F, null, de(N.value - S.value, (x) => (r(), m("button", {
              type: "button",
              key: x,
              "aria-label": X(yl)(x) + " " + o.value[R.value.month - 1] + " " + X(yl)(R.value.year),
              tabindex: S.value + x - 1 === g.value ? 0 : -1,
              disabled: !K(S.value + x - 1),
              "aria-current": S.value + x - 1 === k.value ? "date" : void 0,
              "aria-pressed": S.value + x - 1 === U.value,
              onClick: (te) => ye(S.value + x - 1)
            }, v(X(yl)(x)), 9, ac))), 128))
          ], 32),
          f("div", ic, [
            f("button", {
              type: "button",
              disabled: !K(k.value),
              onClick: A[8] || (A[8] = (x) => ye(k.value))
            }, " امروز", 8, sc),
            e.required ? I("", !0) : (r(), m("button", {
              key: 0,
              type: "button",
              onClick: J
            }, " پاک کردن "))
          ])
        ])
      ], 8, Xd)
    ]));
  }
}, oc = { class: "ck-field" }, uc = ["for"], rc = ["aria-required", "id", "aria-describedby", "aria-invalid"], dc = ["value"], cc = ["aria-required", "id", "aria-describedby", "aria-invalid"], fc = ["aria-required", "id", "aria-describedby", "aria-invalid"], vc = ["id"], mc = { key: 0 }, He = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ tt({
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
    const t = st(e, "modelValue"), l = en();
    return (n, a) => (r(), m("div", oc, [
      f("label", { for: X(l) }, v(e.label), 9, uc),
      e.options ? (r(), he(Ge, { key: 0 }, {
        default: ve(() => [
          $e(f("select", Qt(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: X(l),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": X(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (r(!0), m(F, null, de(e.options, (i) => (r(), m("option", {
              key: i,
              value: i
            }, v(i), 9, dc))), 128))
          ], 16, rc), [
            [_e, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? $e((r(), m("textarea", Qt({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: X(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": X(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, cc)), [
        [Re, t.value]
      ]) : $e((r(), m("input", Qt({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: X(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": X(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, fc)), [
        [vo, t.value]
      ]),
      f("small", {
        id: X(l) + "-hint",
        class: Ye({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        Q(v(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (r(), m("span", mc, v(String(t.value ?? "").length) + " از " + v(n.$attrs.maxlength) + " نویسه", 1)) : I("", !0)
      ], 10, vc)
    ]));
  }
}), hc = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, pc = { key: 1 }, yc = { class: "row" }, gc = {
  __name: "TableFilters",
  props: /* @__PURE__ */ tt({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = st(e, "modelValue"), a = t, i = V({});
    Ne(n, (o) => {
      o && (i.value = Object.fromEntries(
        l.columns.map((d) => [
          d.key,
          JSON.parse(
            JSON.stringify(
              l.filters[d.key] ?? (d.options ? [] : ["number", "date"].includes(d.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const o = {};
      for (const [d, u] of Object.entries(i.value))
        u != null && (typeof u == "object" ? Object.values(u).some((c) => c != null && c !== "") : String(u).trim()) && (o[d] = u);
      a("apply", o), n.value = !1;
    }
    return (o, d) => n.value ? (r(), m("div", hc, [
      n.value ? (r(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Ee(s, ["prevent"])
      }, [
        (r(!0), m(F, null, de(e.columns, (u) => (r(), m(F, {
          key: u.key
        }, [
          u.options ? (r(), he(At, {
            key: 0,
            modelValue: i.value[u.key],
            "onUpdate:modelValue": (c) => i.value[u.key] = c,
            label: u.label,
            options: u.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : u.type === "date" || u.type === "number" ? (r(), m("fieldset", pc, [
            f("legend", null, v(u.label), 1),
            u.type === "date" ? (r(), m(F, { key: 0 }, [
              j(An, {
                label: "از تاریخ",
                modelValue: i.value[u.key].min,
                "onUpdate:modelValue": (c) => i.value[u.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(An, {
                label: "تا تاریخ",
                min: i.value[u.key].min,
                modelValue: i.value[u.key].max,
                "onUpdate:modelValue": (c) => i.value[u.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (r(), m(F, { key: 1 }, [
              j(He, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[u.key].min,
                "onUpdate:modelValue": (c) => i.value[u.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(He, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[u.key].min,
                modelValue: i.value[u.key].max,
                "onUpdate:modelValue": (c) => i.value[u.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (r(), he(He, {
            key: 2,
            label: u.label,
            modelValue: i.value[u.key],
            "onUpdate:modelValue": (c) => i.value[u.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        f("div", yc, [
          j(Xe, { type: "submit" }, {
            default: ve(() => [...d[1] || (d[1] = [
              Q("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          j(Xe, {
            variant: "ghost",
            onClick: d[0] || (d[0] = (u) => {
              a("apply", {}), n.value = !1;
            })
          }, {
            default: ve(() => [...d[2] || (d[2] = [
              Q("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : I("", !0)
    ])) : I("", !0);
  }
}, bc = ["data-view", "data-density"], kc = { class: "dt-head" }, wc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Cc = ["title", "aria-label", "aria-pressed", "onClick"], $c = {
  key: 0,
  class: "dt-tools dt-primary"
}, Sc = { key: 0 }, xc = ["aria-expanded"], Vc = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, Ic = { class: "dt-form" }, Pc = { key: 0 }, Tc = { key: 1 }, Uc = ["checked", "disabled", "onChange"], Ac = ["aria-pressed", "aria-label", "onClick"], Ec = ["disabled", "aria-label", "onClick"], Oc = ["disabled", "aria-label", "onClick"], Mc = { key: 2 }, Rc = {
  key: 3,
  class: "dt-tools"
}, Nc = ["onClick"], jc = {
  key: 4,
  class: "dt-tools dt-selection"
}, qc = {
  key: 5,
  class: "dt-cardtools"
}, Dc = { key: 0 }, Lc = ["disabled", "checked", "indeterminate"], Fc = ["value"], Bc = ["onClick"], zc = {
  key: 6,
  class: "dt-records"
}, Hc = ["onClick"], Wc = { class: "dt-record-top" }, Kc = ["type", "name", "aria-label", "checked", "onChange"], Jc = { class: "dt-record-title" }, Gc = ["aria-expanded", "onClick"], Xc = {
  key: 1,
  class: "dt-description"
}, Yc = ["aria-label", "aria-busy"], Qc = ["aria-label"], Zc = {
  key: 0,
  style: { width: "48px" }
}, _c = {
  key: 1,
  style: { width: "48px" }
}, ef = {
  key: 0,
  scope: "col"
}, tf = ["disabled", "checked", "indeterminate"], lf = {
  key: 1,
  class: "ck-hidden"
}, nf = {
  key: 1,
  scope: "col"
}, af = ["aria-sort"], sf = ["onClick", "title"], of = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], uf = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, rf = { key: 0 }, df = ["onClick"], cf = { key: 0 }, ff = ["type", "name", "aria-label", "checked", "onChange"], vf = { key: 1 }, mf = ["aria-label", "aria-expanded", "onClick"], hf = {
  key: 2,
  class: "dt-actions"
}, pf = { class: "record-actions" }, yf = { key: 0 }, gf = ["colspan"], bf = {
  key: 8,
  class: "dt-message"
}, kf = {
  key: 9,
  class: "dt-message"
}, wf = {
  key: 10,
  class: "dt-message"
}, Cf = {
  key: 11,
  class: "dt-foot"
}, $f = {
  key: 0,
  class: "page-size"
}, Sf = ["value"], xf = { "aria-live": "polite" }, Al = {
  __name: "DataTable",
  props: /* @__PURE__ */ tt({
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
  emits: /* @__PURE__ */ tt(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t;
    function a(G, H) {
      var T;
      !G.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((T = window.getSelection()) != null && T.toString()) && n("open", H);
    }
    const i = st(e, "selected"), s = ie(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = V(!1), d = en(), u = V(1), c = V(l.sizes[0]), h = V(""), p = V({}), y = V([]), g = V(/* @__PURE__ */ new Set()), k = V(!1), $ = V(!1), b = pl({ rows: [], total: 0 }), U = V(!1), R = V(!1), S = V(0), N = ie(() => l.loading || U.value), q = ie(
      () => l.error || (R.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), K = (G) => G.toLocaleString(l.locale), W = (G) => G[l.rowKey], se = ie(
      () => l.columns.filter((G) => G.filterable !== !1)
    ), pe = ie((G) => {
      const H = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? y.value : [],
        filters: s.value.filters ? { ...p.value } : {}
      };
      return G && G.search === H.search && G.locale === H.locale && JSON.stringify(G.sort) === JSON.stringify(H.sort) && JSON.stringify(G.filters) === JSON.stringify(H.filters) ? G : H;
    }), ye = ie(() => s.value.pagination ? c.value : 0);
    Ne(
      [pe, ye],
      () => {
        u.value = 1, g.value.clear();
      },
      { flush: "sync" }
    ), Ne(
      () => l.sizes,
      (G) => {
        G.includes(c.value) || (c.value = G[0]);
      }
    ), Ne(
      () => s.value.selection,
      () => i.value = []
    ), Ne(
      () => s.value.multiSort,
      (G) => {
        G || (y.value = y.value.slice(0, 1));
      }
    );
    const J = ie(
      () => l.loadPage ? b.value.rows : Ud(l.rows, l.columns, pe.value)
    ), M = ie(
      () => l.loadPage ? b.value.total : J.value.length
    ), z = ie(
      () => ye.value ? Math.max(1, Math.ceil(M.value / ye.value)) : 1
    );
    Ne([u], () => g.value.clear()), Ne(z, (G) => {
      u.value > G && (u.value = G);
    });
    const O = ie(
      () => l.loadPage ? J.value : Ad(J.value, u.value, ye.value)
    );
    Ne(O, (G) => n("visible", G), { immediate: !0 }), Ne(
      [() => l.loadPage, pe, u, ye, S],
      async ([G, H, T, xe], et, we) => {
        if (U.value = !1, R.value = !1, !G) return;
        const Ve = new AbortController();
        we(() => Ve.abort()), U.value = !0;
        try {
          const Je = await G(
            {
              ...H,
              sort: JSON.parse(JSON.stringify(H.sort)),
              filters: JSON.parse(JSON.stringify(H.filters)),
              page: T,
              size: xe
            },
            Ve.signal
          );
          if (Ve.signal.aborted) return;
          if (!Array.isArray(Je.rows) || !Number.isSafeInteger(Je.total) || Je.total < 0)
            throw Error("Invalid page");
          b.value = Je, n("loaded", Je.total);
        } catch (Je) {
          Ve.signal.aborted || (R.value = !0, n("load-error", Je));
        } finally {
          Ve.signal.aborted || (U.value = !1);
        }
      },
      { immediate: !0 }
    );
    function B() {
      S.value++, n("retry");
    }
    const me = ie(() => new Set(i.value)), w = ie(
      () => O.value.filter((G) => me.value.has(W(G))).length
    );
    function A(G) {
      const H = new Set(i.value);
      for (const T of O.value)
        G ? H.add(W(T)) : H.delete(W(T));
      i.value = [...H];
    }
    function x(G, H) {
      const T = W(G);
      i.value = s.value.selection === "single" ? [T] : H ? [...i.value, T] : i.value.filter((xe) => xe !== T);
    }
    function te(G) {
      g.value.has(G) ? g.value.delete(G) : g.value.add(G);
    }
    const Ce = ie(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Oe = V(!0);
    function De() {
      try {
        return Ce.value ? JSON.parse(localStorage.getItem(Ce.value)) : null;
      } catch {
        return Oe.value = !1, null;
      }
    }
    const Le = De();
    l.sizes.includes(Le == null ? void 0 : Le.size) && (c.value = Le.size);
    const Ue = V(rn(l.columns, Le));
    Ne(Ce, () => {
      Oe.value = !0;
      const G = De();
      Ue.value = rn(l.columns, G), c.value = l.sizes.includes(G == null ? void 0 : G.size) ? G.size : l.sizes[0];
    }), Ne(
      () => l.columns,
      (G) => Ue.value = rn(G, Ue.value)
    );
    const Me = V(!1);
    Ne(
      [Ue, c, Me],
      ([G, H, T]) => {
        if (Ce.value && !T)
          try {
            localStorage.setItem(Ce.value, JSON.stringify({ ...G, size: H })), Oe.value = !0;
          } catch {
            Oe.value = !1;
          }
      },
      { deep: !0 }
    );
    const Qe = ie(
      () => ["density", "hide", "reorder", "pin"].some((G) => s.value[G])
    ), ge = ie(() => new Map(l.columns.map((G) => [G.key, G]))), le = ie(() => s.value.pin ? Ue.value.pin : null), _ = ie(() => (s.value.reorder ? Ue.value.order : [...ge.value.keys()]).filter((H) => !s.value.hide || !Ue.value.hidden.includes(H)).map((H) => ge.value.get(H)).sort((H, T) => +(T.key === le.value) - +(H.key === le.value))), C = ie(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function P(G, H) {
      const T = Ue.value.order;
      T.splice(G + H, 0, ...T.splice(G, 1));
    }
    function L(G) {
      return s.value.resize ? Ue.value.widths[G.key] : G.width || 150;
    }
    function ne(G, H) {
      Ue.value.widths[G.key] = Math.max(100, Math.min(600, H));
    }
    function Y(G) {
      return getComputedStyle(G).direction === "rtl";
    }
    function ee(G, H) {
      const T = G.currentTarget, xe = Y(T) ? -1 : 1, et = L(H), we = G.clientX;
      T.setPointerCapture(G.pointerId), Me.value = !0, T.onpointermove = (Ve) => ne(H, et + xe * (Ve.clientX - we)), T.onlostpointercapture = () => {
        T.onpointermove = null, Me.value = !1;
      };
    }
    function ce(G) {
      return pe.value.sort.find((H) => H.key === G.key);
    }
    function oe(G, H) {
      y.value = Ed(
        y.value,
        G.key,
        s.value.multiSort && (H.shiftKey || o.value)
      );
    }
    function fe() {
      const G = Od(
        l.loadPage ? O.value : J.value,
        _.value.filter((T) => T.exportable !== !1)
      ), H = document.createElement("a");
      H.href = URL.createObjectURL(
        new Blob([G], { type: "text/csv;charset=utf-8" })
      ), H.download = l.title + ".csv", H.click(), setTimeout(() => URL.revokeObjectURL(H.href), 1e3);
    }
    const ae = V(), Pe = V(!1), ue = V(""), Se = V(!1), E = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, D = ie(
      () => l.views.includes(ue.value) ? ue.value : Pe.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Z;
    yt(() => {
      l.views.length > 1 && (Z = new ResizeObserver(
        ([G]) => Pe.value = G.contentRect.width < 580
      ), Z.observe(ae.value));
    }), Mt(() => Z == null ? void 0 : Z.disconnect());
    const ke = ie(() => l.imageKey && s.value.images !== !1), re = V("");
    return (G, H) => (r(), m("section", {
      ref_key: "host",
      ref: ae,
      class: Ye(["dt", { "dt-more": Se.value }]),
      "data-view": D.value,
      "data-density": s.value.density ? Ue.value.density : "normal"
    }, [
      f("div", kc, [
        f("h2", null, [
          Q(v(e.title) + " ", 1),
          f("small", null, v(K(M.value)), 1)
        ]),
        e.views.length > 1 ? (r(), m("div", wc, [
          (r(!0), m(F, null, de(e.views, (T) => (r(), m("button", {
            type: "button",
            key: T,
            title: E[T][0],
            "aria-label": E[T][0],
            "aria-pressed": D.value === T,
            onClick: (xe) => ue.value = T
          }, [
            j(je, {
              name: E[T][1],
              size: 17
            }, null, 8, ["name"]),
            f("span", null, v(E[T][0]), 1)
          ], 8, Cc))), 128))
        ])) : I("", !0),
        ct(G.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || Qe.value || s.value.csv || s.value.multiSort && s.value.sort ? (r(), m("div", $c, [
        s.value.search ? (r(), he(ho, {
          key: 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": H[0] || (H[0] = (T) => h.value = T),
          label: "جست‌وجو در " + e.title
        }, {
          default: ve(() => [
            j(je, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : I("", !0),
        s.value.filters ? (r(), he(Xe, {
          key: 1,
          size: "sm",
          variant: "outline",
          "aria-expanded": $.value,
          onClick: H[1] || (H[1] = (T) => {
            $.value = !$.value, k.value = !1, Se.value = !1;
          })
        }, {
          default: ve(() => [
            j(je, {
              name: "funnel",
              size: 16
            }),
            H[19] || (H[19] = Q("فیلتر ", -1)),
            Object.keys(p.value).length ? (r(), m("span", Sc, v(K(Object.keys(p.value).length)), 1)) : I("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : I("", !0),
        Qe.value || s.value.csv || s.value.sort && s.value.multiSort ? (r(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Se.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: H[2] || (H[2] = (T) => {
            Se.value = !Se.value, k.value = !1, $.value = !1;
          })
        }, [
          j(je, { name: "ellipsis" })
        ], 8, xc)) : I("", !0),
        s.value.sort && s.value.multiSort ? $e((r(), he(Xe, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: H[3] || (H[3] = (T) => o.value = !o.value)
        }, {
          default: ve(() => [
            j(je, {
              name: "list-filter",
              size: 16
            }),
            H[20] || (H[20] = Q("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [dl, Se.value]
        ]) : I("", !0),
        Qe.value ? $e((r(), he(Xe, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": k.value,
          onClick: H[4] || (H[4] = (T) => {
            k.value = !k.value, $.value = !1;
          })
        }, {
          default: ve(() => [
            j(je, {
              name: "sliders-horizontal",
              size: 16
            }),
            H[21] || (H[21] = Q("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [dl, Se.value]
        ]) : I("", !0),
        s.value.csv ? $e((r(), he(Xe, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: N.value || !!q.value || !O.value.length,
          onClick: fe
        }, {
          default: ve(() => [
            j(je, {
              name: "download",
              size: 16
            }),
            Q(v(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [dl, Se.value]
        ]) : I("", !0)
      ])) : I("", !0),
      s.value.filters ? (r(), he(gc, {
        key: 1,
        modelValue: $.value,
        "onUpdate:modelValue": H[5] || (H[5] = (T) => $.value = T),
        columns: se.value,
        filters: p.value,
        onApply: H[6] || (H[6] = (T) => p.value = T)
      }, null, 8, ["modelValue", "columns", "filters"])) : I("", !0),
      k.value ? (r(), m("div", Vc, [
        f("div", Ic, [
          s.value.density ? (r(), m("label", Pc, [
            H[23] || (H[23] = Q("تراکم ردیف‌ها ", -1)),
            j(Ge, null, {
              default: ve(() => [
                $e(f("select", {
                  "onUpdate:modelValue": H[7] || (H[7] = (T) => Ue.value.density = T)
                }, [...H[22] || (H[22] = [
                  f("option", { value: "compact" }, "فشرده", -1),
                  f("option", { value: "normal" }, "معمولی", -1),
                  f("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [_e, Ue.value.density]
                ])
              ]),
              _: 1
            })
          ])) : I("", !0),
          s.value.pin ? (r(), m("p", Tc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : I("", !0),
          (r(!0), m(F, null, de(Ue.value.order, (T, xe) => {
            var et, we;
            return r(), m("div", {
              class: "dt-config",
              key: T
            }, [
              f("label", null, [
                s.value.hide ? (r(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !Ue.value.hidden.includes(T),
                  disabled: _.value.length === 1 && _.value[0].key === T,
                  onChange: (Ve) => Ue.value.hidden = Ve.target.checked ? Ue.value.hidden.filter((Je) => Je !== T) : [...Ue.value.hidden, T]
                }, null, 40, Uc)) : I("", !0),
                Q(v((et = ge.value.get(T)) == null ? void 0 : et.label), 1)
              ]),
              s.value.pin ? (r(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": Ue.value.pin === T,
                "aria-label": "ثابت کردن " + ((we = ge.value.get(T)) == null ? void 0 : we.label),
                onClick: (Ve) => Ue.value.pin = Ue.value.pin === T ? null : T
              }, v(Ue.value.pin === T ? "آزاد" : "ثابت"), 9, Ac)) : I("", !0),
              s.value.reorder ? (r(), m(F, { key: 1 }, [
                f("button", {
                  type: "button",
                  disabled: xe === 0,
                  "aria-label": "بالا " + T,
                  onClick: (Ve) => P(xe, -1)
                }, " ↑", 8, Ec),
                f("button", {
                  type: "button",
                  disabled: xe === Ue.value.order.length - 1,
                  "aria-label": "پایین " + T,
                  onClick: (Ve) => P(xe, 1)
                }, " ↓ ", 8, Oc)
              ], 64)) : I("", !0)
            ]);
          }), 128)),
          Oe.value ? I("", !0) : (r(), m("p", Mc, "ذخیرهٔ محلی در دسترس نیست.")),
          j(Xe, {
            variant: "outline",
            onClick: H[8] || (H[8] = (T) => {
              Ue.value = X(rn)(l.columns), c.value = e.sizes[0];
            })
          }, {
            default: ve(() => [...H[24] || (H[24] = [
              Q("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          j(Xe, {
            onClick: H[9] || (H[9] = (T) => k.value = !1)
          }, {
            default: ve(() => [...H[25] || (H[25] = [
              Q("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : I("", !0),
      Object.keys(pe.value.filters).length ? (r(), m("div", Rc, [
        (r(!0), m(F, null, de(Object.keys(pe.value.filters), (T) => {
          var xe;
          return r(), m("button", {
            type: "button",
            class: "pill",
            key: T,
            onClick: (et) => delete p.value[T]
          }, v((xe = ge.value.get(T)) == null ? void 0 : xe.label) + " × ", 9, Nc);
        }), 128))
      ])) : I("", !0),
      i.value.length && s.value.selection ? (r(), m("div", jc, [
        f("strong", null, v(K(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !N.value && !q.value ? ct(G.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : I("", !0),
        f("button", {
          type: "button",
          onClick: H[10] || (H[10] = (T) => i.value = [])
        }, "لغو انتخاب")
      ])) : I("", !0),
      D.value !== "table" ? (r(), m("div", qc, [
        s.value.selection === "multiple" ? (r(), m("label", Dc, [
          f("input", {
            type: "checkbox",
            disabled: N.value || !!q.value || !O.value.length,
            checked: !!O.value.length && w.value === O.value.length,
            indeterminate: w.value > 0 && w.value < O.value.length,
            onChange: H[11] || (H[11] = (T) => A(T.target.checked))
          }, null, 40, Lc),
          H[26] || (H[26] = Q(" انتخاب صفحه", -1))
        ])) : I("", !0),
        s.value.sort ? (r(), he(Ge, { key: 1 }, {
          default: ve(() => [
            $e(f("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": H[12] || (H[12] = (T) => re.value = T),
              onChange: H[13] || (H[13] = (T) => {
                re.value ? oe(ge.value.get(re.value), T) : y.value = [], re.value = "";
              })
            }, [
              H[27] || (H[27] = f("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (r(!0), m(F, null, de(_.value.filter((T) => T.sortable !== !1), (T) => (r(), m("option", {
                key: T.key,
                value: T.key
              }, v(T.label) + " " + v(ce(T) ? ce(T).desc ? "↓" : "↑" : ""), 9, Fc))), 128))
            ], 544), [
              [_e, re.value]
            ])
          ]),
          _: 1
        })) : I("", !0),
        (r(!0), m(F, null, de(pe.value.sort, (T) => (r(), m("button", {
          key: T.key,
          type: "button",
          class: "pill",
          onClick: (xe) => oe(ge.value.get(T.key), xe)
        }, v(ge.value.get(T.key).label) + " " + v(T.desc ? "↓" : "↑"), 9, Bc))), 128)),
        pe.value.sort.length ? (r(), m("button", {
          key: 2,
          type: "button",
          onClick: H[14] || (H[14] = (T) => y.value = [])
        }, " پاک کردن ترتیب ")) : I("", !0)
      ])) : I("", !0),
      D.value !== "table" && !N.value && !q.value && O.value.length ? (r(), m("div", zc, [
        (r(!0), m(F, null, de(O.value, (T) => (r(), m("article", {
          onClick: (xe) => a(xe, T),
          key: W(T),
          class: Ye({ "dt-chosen": me.value.has(W(T)) })
        }, [
          f("div", Wc, [
            s.value.selection ? (r(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: X(d),
              "aria-label": "انتخاب " + W(T),
              checked: me.value.has(W(T)),
              onChange: (xe) => x(T, xe.target.checked)
            }, null, 40, Kc)) : I("", !0),
            ke.value ? (r(), he(qi, {
              key: 1,
              src: T[e.imageKey],
              alt: T[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : I("", !0),
            f("div", Jc, [
              ct(G.$slots, "heading", { row: T }, () => [
                f("bdi", null, v(T[_.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? ct(G.$slots, "actions", {
              key: 2,
              row: T
            }) : I("", !0)
          ]),
          f("dl", null, [
            (r(!0), m(F, null, de(_.value.slice(1), (xe) => (r(), m("div", {
              key: xe.key
            }, [
              f("dt", null, v(xe.label), 1),
              f("dd", null, [
                ct(G.$slots, "cell-" + xe.key, {
                  row: T,
                  value: T[xe.key]
                }, () => [
                  f("bdi", null, v(xe.format ? xe.format(T[xe.key]) : T[xe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (r(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": g.value.has(W(T)),
            onClick: (xe) => te(W(T))
          }, [
            Q(v(g.value.has(W(T)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(je, {
              name: "chevron-down",
              size: 15
            })
          ], 8, Gc)) : I("", !0),
          s.value.details && g.value.has(W(T)) ? (r(), m("div", Xc, [
            ct(G.$slots, "details", { row: T })
          ])) : I("", !0)
        ], 10, Hc))), 128))
      ])) : I("", !0),
      D.value === "table" ? (r(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": N.value
      }, [
        f("table", {
          "aria-label": e.title,
          class: Ye({ "dt-sticky": s.value.sticky }),
          style: Yt({
            width: _.value.reduce((T, xe) => T + L(xe), C.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          f("colgroup", null, [
            s.value.selection ? (r(), m("col", Zc)) : I("", !0),
            s.value.details ? (r(), m("col", _c)) : I("", !0),
            (r(!0), m(F, null, de(_.value, (T) => (r(), m("col", {
              key: T.key,
              style: Yt({ width: L(T) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (r(), m("col", {
              key: 2,
              style: Yt({ width: e.actionWidth + "px" })
            }, null, 4)) : I("", !0)
          ]),
          f("thead", null, [
            f("tr", null, [
              s.value.selection ? (r(), m("th", ef, [
                s.value.selection === "multiple" ? (r(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: N.value || !!q.value || !O.value.length,
                  checked: !!O.value.length && w.value === O.value.length,
                  indeterminate: w.value > 0 && w.value < O.value.length,
                  onChange: H[15] || (H[15] = (T) => A(T.target.checked))
                }, null, 40, tf)) : (r(), m("span", lf, "انتخاب"))
              ])) : I("", !0),
              s.value.details ? (r(), m("th", nf, [...H[28] || (H[28] = [
                f("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : I("", !0),
              (r(!0), m(F, null, de(_.value, (T) => {
                var xe;
                return r(), m("th", {
                  key: T.key,
                  scope: "col",
                  class: Ye({ "dt-pin": le.value === T.key }),
                  "aria-sort": ce(T) && ((xe = pe.value.sort[0]) == null ? void 0 : xe.key) === T.key ? ce(T).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && T.sortable !== !1 ? (r(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (et) => oe(T, et),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : T.label
                  }, [
                    Q(v(T.label) + " ", 1),
                    f("span", null, v(ce(T) ? ce(T).desc ? "↓" : "↑" : "") + v(ce(T) && y.value.length > 1 ? K(y.value.indexOf(ce(T)) + 1) : ""), 1)
                  ], 8, sf)) : (r(), m(F, { key: 1 }, [
                    Q(v(T.label), 1)
                  ], 64)),
                  s.value.resize && T.resizable !== !1 ? (r(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + T.label,
                    "aria-valuenow": L(T),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ee((et) => ee(et, T), ["prevent"]),
                    onKeydown: [
                      Ht(Ee((et) => ne(T, L(T) + (Y(et.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Ht(Ee((et) => ne(T, L(T) + (Y(et.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, of)) : I("", !0)
                ], 10, af);
              }), 128)),
              s.value.actions ? (r(), m("th", uf, [...H[29] || (H[29] = [
                f("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : I("", !0)
            ])
          ]),
          !N.value && !q.value ? (r(), m("tbody", rf, [
            (r(!0), m(F, null, de(O.value, (T) => (r(), m(F, {
              key: W(T)
            }, [
              f("tr", {
                onClick: (xe) => a(xe, T),
                class: Ye({ "dt-chosen": me.value.has(W(T)) })
              }, [
                s.value.selection ? (r(), m("td", cf, [
                  f("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: X(d),
                    "aria-label": "انتخاب " + W(T),
                    checked: me.value.has(W(T)),
                    onChange: (xe) => x(T, xe.target.checked)
                  }, null, 40, ff)
                ])) : I("", !0),
                s.value.details ? (r(), m("td", vf, [
                  f("button", {
                    type: "button",
                    "aria-label": "جزئیات " + W(T),
                    "aria-expanded": g.value.has(W(T)),
                    onClick: (xe) => te(W(T))
                  }, [
                    j(je, {
                      name: g.value.has(W(T)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, mf)
                ])) : I("", !0),
                (r(!0), m(F, null, de(_.value, (xe) => (r(), m("td", {
                  key: xe.key,
                  class: Ye({ "dt-pin": le.value === xe.key })
                }, [
                  ke.value && xe.key === _.value[0].key ? (r(), he(qi, {
                    key: 0,
                    src: T[e.imageKey],
                    alt: T[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : I("", !0),
                  ct(G.$slots, "cell-" + xe.key, {
                    row: T,
                    value: T[xe.key]
                  }, () => [
                    f("bdi", null, v(xe.format ? xe.format(T[xe.key]) : T[xe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (r(), m("td", hf, [
                  f("div", pf, [
                    ct(G.$slots, "actions", { row: T })
                  ])
                ])) : I("", !0)
              ], 10, df),
              s.value.details && g.value.has(W(T)) ? (r(), m("tr", yf, [
                f("td", {
                  colspan: _.value.length + C.value
                }, [
                  ct(G.$slots, "details", { row: T })
                ], 8, gf)
              ])) : I("", !0)
            ], 64))), 128))
          ])) : I("", !0)
        ], 14, Qc)
      ], 8, Yc)) : I("", !0),
      N.value ? (r(), m("div", bf, [
        j(X(Sa), { skeleton: "" }),
        j(X(Sa))
      ])) : q.value ? (r(), m("div", kf, [
        j(X(fl), { tone: "danger" }, {
          default: ve(() => [
            Q(v(q.value), 1)
          ]),
          _: 1
        }),
        j(Xe, {
          size: "sm",
          onClick: B
        }, {
          default: ve(() => [...H[30] || (H[30] = [
            Q("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : O.value.length ? I("", !0) : (r(), m("div", wf, [
        j(X(Za), { title: "نتیجه‌ای پیدا نشد" }, {
          default: ve(() => [
            h.value || Object.keys(pe.value.filters).length ? (r(), he(Xe, {
              key: 0,
              variant: "soft",
              onClick: H[16] || (H[16] = (T) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: ve(() => [...H[31] || (H[31] = [
                Q("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : I("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (r(), m("div", Cf, [
        s.value.size ? (r(), m("label", $f, [
          H[32] || (H[32] = Q("ردیف ", -1)),
          j(Ge, null, {
            default: ve(() => [
              $e(f("select", {
                "onUpdate:modelValue": H[17] || (H[17] = (T) => c.value = T),
                "aria-label": "تعداد ردیف"
              }, [
                (r(!0), m(F, null, de(e.sizes, (T) => (r(), m("option", {
                  key: T,
                  value: T
                }, v(K(T)), 9, Sf))), 128))
              ], 512), [
                [_e, c.value]
              ])
            ]),
            _: 1
          })
        ])) : I("", !0),
        f("span", xf, v(K(M.value ? (u.value - 1) * c.value + 1 : 0)) + " تا " + v(K(Math.min(u.value * c.value, M.value))) + " از " + v(K(M.value)), 1),
        z.value > 1 ? (r(), he(X(ln), {
          key: 1,
          total: z.value,
          modelValue: u.value,
          "onUpdate:modelValue": H[18] || (H[18] = (T) => u.value = T),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : I("", !0)
      ])) : I("", !0)
    ], 10, bc));
  }
}, Vf = ["id", "data-module-id"], If = ["data-module-id", "id"], Pf = ["href"], Tf = { key: 2 }, Uf = ["href"], Af = {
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
    return (a, i) => (r(), he(Al, {
      title: e.t("ماژول‌های فعال", "Active modules"),
      rows: e.rows,
      columns: n,
      "row-key": "id",
      locale: e.t("fa", "en"),
      sizes: [25, 10, 50],
      views: ["table", "cards"],
      features: { filters: !0, hide: !0, reorder: !0, density: !0, persist: !0 },
      "storage-key": "modules"
    }, {
      heading: ve(({ row: s }) => [
        f("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, v(s.name), 9, Vf)
      ]),
      "cell-name": ve(({ row: s }) => [
        f("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, v(s.name), 9, If)
      ]),
      "cell-pages": ve(({ row: s }) => [
        s.controls.length > 1 ? (r(), he(At, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (r(!0), m(F, { key: 1 }, de(s.controls, (o) => (r(), m("a", {
          key: o.href,
          href: o.href
        }, v(o.text), 9, Pf))), 128)),
        s.controls.length ? I("", !0) : (r(), m("span", Tf, "—"))
      ]),
      "cell-docs": ve(({ row: s }) => [
        (r(!0), m(F, null, de(s.references, (o) => (r(), m("a", {
          key: o.href,
          href: o.href
        }, v(o.text), 9, Uf))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function En(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (l) {
      const n = (l == null ? void 0 : l.status) ?? l;
      if (t >= 2 || !(l instanceof TypeError) && ![408, 502, 503, 504].includes(n)) throw l;
      await new Promise((a) => setTimeout(a, 500 * 2 ** t));
    }
}
async function ll(e, t) {
  const l = await new Promise((n, a) => {
    const i = indexedDB.open("carvanak-admin-transfers", 1);
    i.onupgradeneeded = () => i.result.createObjectStore("pending"), i.onsuccess = () => n(i.result), i.onerror = () => a(i.error);
  });
  try {
    return await new Promise((n, a) => {
      const i = l.transaction("pending", t === void 0 ? "readonly" : "readwrite"), s = i.objectStore("pending"), o = t === void 0 ? s.get(e) : t === null ? s.delete(e) : s.put(t, e);
      i.oncomplete = () => n(o.result), i.onabort = () => a(i.error);
    });
  } finally {
    l.close();
  }
}
async function _a(e, t) {
  const l = await fetch("/admin/api/me", { cache: "no-store" }), n = l.headers.get("X-Admin-Scope");
  if (!l.ok || !n) throw Error();
  const a = n + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await ll(a);
  return i && Date.now() - i.at > 864e5 ? (await ll(a, null), { key: a }) : { key: a, pending: i };
}
async function Ef(e, t, l) {
  const n = { file: t, params: l, at: Date.now(), id: crypto.randomUUID() };
  return await ll(e, n), n;
}
async function On(e, t, l, n, a = !1) {
  const { file: i, params: s, id: o } = t, d = (h, p = 0, y) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(p) }), "POST", y);
  if (a) {
    await d("cancel"), e && await ll(e, null);
    return;
  }
  let { offset: u } = await En(() => d("status"));
  for (n(u); u < i.size; ) {
    const h = i.slice(u, u + 1048576), p = await En(() => d("append", u, h));
    if (p.offset !== u + h.size) throw Error();
    u = p.offset, n(u);
  }
  const c = await d("finish");
  return e && await ll(e, null), c;
}
const Fi = /* @__PURE__ */ new WeakMap();
async function Of(e, t, l) {
  const n = [];
  for (const a of l) {
    const i = Fi.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      n.push(i.key);
      continue;
    }
    const s = new URLSearchParams({ id: t, name: a.name }), d = "media:" + (await En(() => ze(e + "/tickets/upload?" + s, "post", a))).id;
    Fi.set(a, { ticket: t, key: d }), n.push(d);
  }
  return n;
}
function go(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const Va = /* @__PURE__ */ new WeakMap(), bo = (e) => (t, l, n) => ze(e + "/tickets/upload" + t, l, n ? new File([n], "chunk") : void 0);
async function Mf(e) {
  const { key: t, pending: l } = await _a(!1, e);
  if (l) {
    for (const n of l.jobs) Va.set(n.file, n);
    return { key: t, ...l };
  }
}
async function Bi(e, t) {
  await ll(t.key, null), await Promise.allSettled(t.jobs.filter((l) => !l.asset).map((l) => On(null, l, bo(e), () => {
  }, !0)));
}
async function Rf(e, t, l, n, a) {
  const { key: i } = await _a(!1, t), s = l.map((c) => {
    const h = Va.get(c);
    if ((h == null ? void 0 : h.params.id) === t) return h;
    const p = { file: c, params: { id: t, name: c.name }, id: crypto.randomUUID() };
    return Va.set(c, p), p;
  }), o = () => ll(i, { at: Date.now(), jobs: s, text: n });
  await o();
  const d = s.reduce((c, h) => c + h.file.size, 0);
  let u = 0;
  for (const c of s) {
    if (!c.asset) {
      const h = await On(null, c, bo(e), (p) => a(u + p, d));
      c.asset = "media:" + h.id, await o();
    }
    u += c.file.size;
  }
  return { attachments: s.map((c) => c.asset), clear: () => ll(i, null) };
}
const Nf = { class: "wide wallet-order" }, jf = { class: "op-fields" }, qf = { key: 0 }, Df = {
  key: 1,
  role: "alert"
}, Lf = {
  __name: "WalletOrder",
  props: /* @__PURE__ */ tt(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = st(e, "modelValue"), l = V(""), n = V(""), a = V("");
    return Ne([l, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const s = i.trim().replace(/[۰-۹٠-٩]/g, (o) => o.charCodeAt(0) & 15);
      t.value.phoneNumber !== s && (t.value.phoneNumber = s, t.value.userId = "", n.value = a.value = "");
    }), Ne(l, (i, s, o) => {
      const d = t.value.phoneNumber;
      let u = !1;
      const c = setTimeout(async () => {
        if (/^09\d{9}$/.test(d))
          try {
            const h = await ze("/v1/api/Customer/ByPhone/" + d);
            if (u) return;
            if (!(h != null && h.id)) throw Error();
            t.value.userId = h.id, n.value = [h.companyName, h.firstName, h.lastName].filter(Boolean).join(" ") || d;
          } catch {
            u || (a.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      o(() => {
        u = !0, clearTimeout(c);
      });
    }), (i, s) => (r(), m("div", Nf, [
      f("p", null, v(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      f("div", jf, [
        j(He, {
          modelValue: l.value,
          "onUpdate:modelValue": s[0] || (s[0] = (o) => l.value = o),
          name: "phoneNumber",
          type: "tel",
          inputmode: "tel",
          required: "",
          maxlength: "11",
          dir: "ltr",
          label: e.t("شماره همراه مشتری", "Customer mobile"),
          placeholder: "09xxxxxxxxx"
        }, null, 8, ["modelValue", "label"]),
        j(He, {
          modelValue: t.value.amount,
          "onUpdate:modelValue": s[1] || (s[1] = (o) => t.value.amount = o),
          name: "amount",
          type: "number",
          min: "1000",
          max: "500000000000",
          step: "1",
          required: "",
          label: e.t("مبلغ شارژ (ریال)", "Amount (IRR)")
        }, null, 8, ["modelValue", "label"])
      ]),
      n.value ? (r(), m("strong", qf, v(n.value) + " · " + v(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + v(e.t("ریال", "IRR")), 1)) : I("", !0),
      a.value ? (r(), m("small", Df, v(a.value), 1)) : I("", !0)
    ]));
  }
}, Ff = ["data-relation"], Bf = { key: 1 }, zf = ["required"], yn = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ tt(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = st(e, "modelValue"), n = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = V([]), o = V(!1), d = V(!1), u = V(1), c = V(1), h = V("");
    let p, y = 0;
    function g(b) {
      var R, S, N, q, K;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const W = t.kind === "Address" ? [b.title, (R = b.city) == null ? void 0 : R.name, b.address] : t.kind === "Phone" ? [b.title, b.number] : [(S = b.item) == null ? void 0 : S.title, (N = b.item) == null ? void 0 : N.code, (q = b.saleType) == null ? void 0 : q.title, b.fee, (K = b.currency) == null ? void 0 : K.title];
        return { value: b.id, label: W.filter((se) => se != null && se !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const W = new Date(b.date || b.createdAt), se = Number.isNaN(W.valueOf()) ? "" : W.toLocaleDateString(t.t("fa-IR", "en")), pe = Number(b.amount ?? b.netPrice), ye = b.number || b.providerTrackingCode || b.providerPaymentId || String(b.id).slice(-8);
        return { value: b.id, label: [ye, b.provider, se, Number.isFinite(pe) ? pe.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const U = i ? b.displayName || b.name : n ? [b.firstName, b.lastName, b.companyName].filter(Boolean).join(" ") : b.title || b.name;
      return { value: b.id, label: [U, b.code, n && (b.phoneNumber || b.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: b.barcode || "" };
    }
    function k(b = "", U = 1) {
      h.value = b, b = b.trim().replace(/[۰-۹٠-٩]/g, (N) => N.charCodeAt(0) & 15), clearTimeout(p);
      const R = ++y, S = l.value;
      p = setTimeout(async () => {
        d.value = !0;
        try {
          const N = !b || !n && t.kind !== "Item" ? [""] : n ? /^\d/.test(b) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], q = await Promise.all(N.map((se) => ze(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + U + (se ? "&" + se + "=" + encodeURIComponent(b) : "")))), K = new Map(q.flatMap((se) => se.items || []).map((se) => [se.id, g(se)])), W = Math.max(1, ...q.map((se) => Math.ceil(se.totalCount / (se.pageSize || 100)) || 1));
          if (S && !K.has(S)) {
            const se = s.value.find((pe) => pe.value === S);
            K.set(S, se || (i ? { value: S, label: t.t("انتخاب قبلی", "Previous selection") } : g(await ze(a + "/" + encodeURIComponent(S)))));
          }
          R === y && (u.value = U, c.value = W, s.value = [...K.values()], o.value = !1);
        } catch {
          R === y && (o.value = !0);
        } finally {
          R === y && (d.value = !1);
        }
      }, b ? 260 : 0);
    }
    function $(b) {
      (n || t.kind === "Item") && k(b);
    }
    return Ne(l, () => {
      (!s.value.length || l.value && !s.value.some((b) => b.value === l.value)) && k();
    }, { immediate: !0 }), Mt(() => {
      clearTimeout(p), y++;
    }), (b, U) => o.value ? (r(), m("label", Bf, [
      Q(v(e.label), 1),
      $e(f("input", {
        "onUpdate:modelValue": U[2] || (U[2] = (R) => l.value = R),
        required: e.required,
        dir: "ltr"
      }, null, 8, zf), [
        [Re, l.value]
      ]),
      f("small", null, v(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (r(), m("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      j(At, {
        modelValue: l.value,
        "onUpdate:modelValue": U[0] || (U[0] = (R) => l.value = R),
        label: e.label,
        options: s.value,
        loading: d.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: X(n) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: $
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      c.value > 1 ? (r(), he(X(ln), {
        key: 0,
        "model-value": u.value,
        total: c.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": U[1] || (U[1] = (R) => k(h.value, R))
      }, null, 8, ["model-value", "total", "label", "locale"])) : I("", !0)
    ], 8, Ff));
  }
}, Hf = {
  key: 0,
  role: "alert"
}, ko = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ tt(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = st(e, "modelValue"), n = V([]), a = V(!1), i = V(!1);
    return Ne(() => t.customer, async (s, o, d) => {
      let u = !1;
      if (d(() => {
        u = !0;
      }), o && o !== s && (l.value = ""), n.value = [], i.value = a.value = !1, !!s) {
        a.value = !0;
        try {
          const c = await ze("/v1/api/Customer/" + encodeURIComponent(s));
          if (u) return;
          n.value = (c.addresses || []).map((h) => {
            var p;
            return { value: h.id, label: [h.title, (p = h.city) == null ? void 0 : p.name, h.address].filter(Boolean).join(" · ") };
          }), l.value && !n.value.some((h) => h.value === l.value) && n.value.push({ value: l.value, label: t.t("نشانی ثبت‌شدهٔ قبلی", "Previous address") });
        } catch {
          u || (i.value = !0);
        } finally {
          u || (a.value = !1);
        }
      }
    }, { immediate: !0 }), (s, o) => (r(), m("div", null, [
      j(At, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => l.value = d),
        label: e.t("نشانی مشتری", "Customer address"),
        options: n.value,
        required: e.required,
        loading: a.value,
        searchable: "",
        clearable: "",
        disabled: !e.customer || a.value,
        placeholder: e.t("انتخاب نشانی", "Select address")
      }, null, 8, ["modelValue", "label", "options", "required", "loading", "disabled", "placeholder"]),
      i.value ? (r(), m("small", Hf, v(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : I("", !0)
    ]));
  }
}, Wf = { class: "invoice-editor wide" }, Kf = { class: "op-fields" }, Jf = ["min", "required", "name", "onUpdate:modelValue"], Gf = { class: "wide" }, Xf = { class: "op-fields" }, Yf = ["onUpdate:modelValue"], Qf = ["onUpdate:modelValue"], Zf = ["onClick"], _f = { class: "invoice-totals" }, ev = {
  key: 0,
  role: "alert"
}, tv = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ tt(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var d;
    const t = st(e, "modelValue"), l = () => ({ quantity: 1, fee: 0, discount: 0 });
    (d = t.value.items) != null && d.length || (t.value.items = [l()]);
    const n = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (u) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(u), s = (u) => Number(u.toFixed(6)), o = ie(() => t.value.items.some((u) => u.netPrice < 0 || !Number.isSafeInteger(Math.trunc(u.price)) || !Number.isSafeInteger(Math.trunc(u.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return Ne(() => t.value.items, (u) => {
      for (const c of u)
        c.price = s((c.quantity || 0) * (c.fee || 0)), c.netPrice = s(c.price - (c.discount || 0) + (c.tax || 0) + (c.duty || 0) + (c.addition || 0));
      for (const c of a) t.value[c] = s(u.reduce((h, p) => h + (p[c] || 0), 0));
    }, { deep: !0, immediate: !0 }), (u, c) => (r(), m("div", Wf, [
      f("div", Kf, [
        (r(), m(F, null, de([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, p]) => j(yn, {
          key: h,
          kind: p,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : X(bt)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (y) => t.value[h] = y
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        j(ko, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => t.value.addressId = h),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (r(!0), m(F, null, de(t.value.items, (h, p) => (r(), m("fieldset", {
        key: p,
        class: "op-fields nested-row"
      }, [
        f("legend", null, v(e.t("قلم", "Line")) + " " + v(i(p + 1)), 1),
        j(yn, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: h.itemId,
          "onUpdate:modelValue": (y) => h.itemId = y
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (r(), m(F, null, de(n, (y) => f("label", { key: y }, [
          Q(v(X(bt)(y, e.t)), 1),
          $e(f("input", {
            type: "number",
            step: "0.000001",
            min: y === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(y),
            name: y,
            "onUpdate:modelValue": (g) => h[y] = g
          }, null, 8, Jf), [
            [
              Re,
              h[y],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        f("details", Gf, [
          f("summary", null, v(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          f("div", Xf, [
            j(yn, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: h.stockId,
              "onUpdate:modelValue": (y) => h.stockId = y
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            f("label", null, [
              Q(v(X(bt)("tracingId", e.t)), 1),
              $e(f("input", {
                "onUpdate:modelValue": (y) => h.tracingId = y
              }, null, 8, Yf), [
                [Re, h.tracingId]
              ])
            ]),
            f("label", null, [
              Q(v(X(bt)("secondaryQuantity", e.t)), 1),
              $e(f("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (y) => h.secondaryQuantity = y
              }, null, 8, Qf), [
                [
                  Re,
                  h.secondaryQuantity,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ])
        ]),
        f("output", null, v(e.t("خالص", "Net")) + " · " + v(i(h.netPrice)), 1),
        t.value.items.length > 1 ? (r(), m("button", {
          key: 0,
          type: "button",
          class: "link",
          onClick: (y) => t.value.items.splice(p, 1)
        }, v(e.t("حذف ردیف", "Remove line")), 9, Zf)) : I("", !0)
      ]))), 128)),
      f("button", {
        type: "button",
        class: "link",
        onClick: c[1] || (c[1] = (h) => t.value.items.push(l()))
      }, v(e.t("افزودن ردیف", "Add line")), 1),
      f("div", _f, [
        (r(), m(F, null, de(a, (h) => f("span", { key: h }, v(X(bt)(h, e.t)) + " · " + v(i(t.value[h])), 1)), 64))
      ]),
      o.value ? (r(), m("p", ev, v(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : I("", !0)
    ]));
  }
}, lv = { class: "commerce-doc" }, nv = { class: "paper-title" }, av = { key: 0 }, iv = ["disabled"], sv = {
  key: 0,
  role: "alert"
}, ov = { class: "paper-meta" }, uv = { key: 0 }, rv = { key: 0 }, dv = { scope: "row" }, cv = { key: 0 }, fv = { key: 1 }, vv = ["data-label"], mv = { key: 0 }, hv = { key: 1 }, pv = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, l = t.t("fa-IR", "en"), n = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), a = (N) => N == null ? "—" : n.format(N), i = (N) => N && !isNaN(Date.parse(N)) ? new Date(N).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = V(), d = V(), u = V(!1), c = V({}), h = ie(() => t.module === "payment"), p = ie(() => t.module === "invoice"), y = ie(() => h.value ? t.t("گزارش پرداخت", "Payment report") : p.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), g = ie(() => {
      var N, q;
      return (q = (N = o.value) == null ? void 0 : N.addresses) == null ? void 0 : q.find((K) => K.id === t.record.addressId);
    }), k = ie(() => {
      var N, q, K;
      return [(N = o.value) == null ? void 0 : N.companyName, (q = o.value) == null ? void 0 : q.firstName, (K = o.value) == null ? void 0 : K.lastName].filter(Boolean).join(" ");
    }), $ = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], b = ie(() => $.slice(2).filter(([N]) => t.record[N] != null)), U = ie(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : p.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    Ne(() => t.record, async (N, q, K) => {
      let W = !1;
      K(() => W = !0), u.value = !0, o.value = d.value = null, c.value = {};
      const se = (M, z, O) => O && s.has(M) ? ze("/v1/api/" + z + "/" + encodeURIComponent(O)).catch(() => null) : null, [pe, ye] = await Promise.all([se("customers", "Customer", N.customerId), se("inventory", "Currency", N.currencyId)]);
      if (W) return;
      o.value = pe, d.value = ye;
      const J = [...new Set((N.items || []).filter((M) => !M.itemTitle && M.itemId).map((M) => M.itemId))];
      for (; J.length && !W; )
        await Promise.all(J.splice(0, 4).map(async (M) => {
          const z = await se("inventory", "Item", M);
          W || (c.value[M] = z);
        }));
      W || (u.value = !1);
    }, { immediate: !0 });
    function R(N) {
      var K;
      const q = N.productCode || ((K = c.value[N.itemId]) == null ? void 0 : K.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(q) ? "" : q;
    }
    function S() {
      window.print();
    }
    return (N, q) => {
      var K, W, se, pe;
      return r(), m("div", lv, [
        f("div", nv, [
          f("strong", null, [
            Q(v(y.value) + " ", 1),
            e.record.number != null ? (r(), m("bdi", av, "#" + v(a(e.record.number)), 1)) : I("", !0)
          ]),
          f("span", null, v(i(e.record.date || e.record.createdAt)), 1),
          f("b", null, v(U.value), 1),
          f("button", {
            type: "button",
            disabled: u.value,
            onClick: S
          }, v(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, iv)
        ]),
        h.value ? (r(), m(F, { key: 0 }, [
          f("p", null, v(e.t("درگاه", "Provider")) + " · " + v(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          f("p", null, [
            Q(v(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            f("bdi", null, v(e.record.providerTrackingCode || "—"), 1)
          ]),
          f("strong", null, v(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + v(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (r(), m("p", sv, v(e.record.lastOrchestrationError), 1)) : I("", !0)
        ], 64)) : (r(), m(F, { key: 1 }, [
          f("div", ov, [
            f("p", null, [
              Q(v(e.t("خریدار", "Buyer")) + " · " + v(k.value || "—") + " ", 1),
              f("bdi", null, v((K = o.value) == null ? void 0 : K.phone), 1)
            ]),
            g.value ? (r(), m("p", uv, [
              Q(v((W = g.value.city) == null ? void 0 : W.name) + " " + v(g.value.address) + " ", 1),
              f("bdi", null, v(g.value.postalCode), 1)
            ])) : I("", !0),
            f("p", null, [
              Q(v(e.t("واحد پول", "Currency")) + " · " + v(((se = d.value) == null ? void 0 : se.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (r(), m("span", rv, " · " + v(e.t("نرخ", "Rate")) + " " + v(a(e.record.rate)), 1)) : I("", !0)
            ])
          ]),
          f("table", null, [
            f("thead", null, [
              f("tr", null, [
                f("th", null, v(e.t("شرح کالا", "Item")), 1),
                (r(), m(F, null, de($, ([ye, J, M]) => f("th", { key: ye }, v(e.t(J, M)), 1)), 64))
              ])
            ]),
            f("tbody", null, [
              (r(!0), m(F, null, de(e.record.items, (ye, J) => {
                var M;
                return r(), m("tr", { key: J }, [
                  f("th", dv, [
                    Q(v(a(J + 1)) + " · " + v(ye.itemTitle || ((M = c.value[ye.itemId]) == null ? void 0 : M.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    R(ye) ? (r(), m("small", cv, v(R(ye)), 1)) : I("", !0),
                    ye.secondaryQuantity != null ? (r(), m("small", fv, v(e.t("تعداد دوم", "Secondary quantity")) + " " + v(a(ye.secondaryQuantity)), 1)) : I("", !0)
                  ]),
                  (r(), m(F, null, de($, ([z, O, B]) => f("td", {
                    key: z,
                    "data-label": e.t(O, B)
                  }, v(a(ye[z])), 9, vv)), 64))
                ]);
              }), 128))
            ])
          ]),
          (pe = e.record.items) != null && pe.length ? I("", !0) : (r(), m("p", mv, v(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          f("dl", null, [
            (r(!0), m(F, null, de(b.value, ([ye, J, M]) => (r(), m("div", { key: ye }, [
              f("dt", null, v(e.t(J, M)), 1),
              f("dd", null, v(a(e.record[ye])), 1)
            ]))), 128))
          ]),
          e.record.description ? (r(), m("p", hv, v(e.record.description), 1)) : I("", !0)
        ], 64))
      ]);
    };
  }
}, yv = { key: 0 }, gv = { key: 1 }, bv = {
  key: 0,
  class: "record-group"
}, kv = { key: 2 }, wv = { key: 3 }, Ia = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = js("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (r(), m("span", yv, v("—"))) : Array.isArray(e.value) ? (r(), m("ol", gv, [
        (r(!0), m(F, null, de(e.value, (a, i) => (r(), m("li", { key: i }, [
          a && typeof a == "object" ? (r(), m("details", bv, [
            f("summary", null, v(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            j(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (r(), he(n, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (r(), m("dl", kv, [
        (r(!0), m(F, null, de(e.value, (a, i) => (r(), m(F, { key: i }, [
          f("dt", null, v(X(bt)(i, e.t)), 1),
          f("dd", null, [
            j(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (r(), m("bdi", wv, v(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, Cv = { class: "record-details" }, $v = ["open"], Sv = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, l = ie(() => {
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
    return (n, a) => (r(), m("div", Cv, [
      (r(!0), m(F, null, de(l.value, (i) => (r(), m("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        f("summary", null, v(i.name), 1),
        j(Ia, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, $v))), 128))
    ]));
  }
};
function Ot(e, t = !0) {
  const l = document.documentElement.lang === "fa", n = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let s = !1;
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", d), u.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(c));
    }
    const d = () => o(!1), u = Ql({ render: () => be(Wt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": d,
      class: "confirm-action"
    }, () => [be("p", { dir: "auto" }, e), be("div", { class: "confirm-buttons" }, [
      be(Xe, { variant: "outline", onClick: d }, () => l ? "انصراف" : "Cancel"),
      be(Xe, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", d), u.mount(a);
  });
}
const xv = {
  key: 0,
  role: "alert"
}, Vv = {
  key: 1,
  class: "queued-files"
}, Iv = ["disabled", "aria-label", "onClick"], Pv = { class: "write-bar" }, Tv = ["disabled", "aria-label"], Uv = ["disabled", "aria-label", "placeholder"], Av = ["disabled"], Ev = ["disabled", "aria-label"], Ov = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ tt(["busy", "t"], {
    modelValue: {},
    modelModifiers: {},
    files: {},
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const l = e, n = st(e, "modelValue"), a = st(e, "files"), i = t, s = V(), o = V("");
    function d() {
      const u = [...a.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", u.length > 5 || u.some((c) => !c.size || c.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      a.value = u;
    }
    return (u, c) => {
      var h;
      return r(), m("form", {
        class: "composer",
        onSubmit: c[3] || (c[3] = Ee((p) => i("send"), ["prevent"]))
      }, [
        o.value ? (r(), m("p", xv, v(o.value), 1)) : I("", !0),
        (h = a.value) != null && h.length ? (r(), m("div", Vv, [
          (r(!0), m(F, null, de(a.value, (p, y) => (r(), m("button", {
            type: "button",
            disabled: e.busy,
            key: y,
            "aria-label": e.t("حذف ", "Remove ") + p.name,
            onClick: (g) => {
              a.value = a.value.filter((k, $) => y !== $), o.value = "";
            }
          }, [
            f("bdi", null, v(p.name), 1),
            j(je, {
              name: "x",
              size: 15
            })
          ], 8, Iv))), 128))
        ])) : I("", !0),
        f("div", Pv, [
          f("button", {
            class: "send-message",
            disabled: e.busy || !n.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            j(je, { name: "send" })
          ], 8, Tv),
          $e(f("textarea", {
            "onUpdate:modelValue": c[0] || (c[0] = (p) => n.value = p),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: c[1] || (c[1] = Ht(Ee((p) => !e.busy && n.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, Uv), [
            [Re, n.value]
          ]),
          f("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: d
          }, null, 40, Av),
          f("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: c[2] || (c[2] = (p) => s.value.click())
          }, [
            j(je, { name: "paperclip" })
          ], 8, Ev)
        ])
      ], 32);
    };
  }
}, Mv = {
  key: 0,
  role: "alert"
}, Rv = ["disabled", "onClick", "aria-pressed"], Nv = { class: "avatar" }, jv = ["title"], qv = ["disabled"], Dv = { key: 0 }, Lv = { key: 0 }, Fv = { class: "chat-head" }, Bv = ["aria-label", "disabled"], zv = { class: "avatar" }, Hv = ["disabled"], Wv = { dir: "auto" }, Kv = ["href"], Jv = ["datetime"], Gv = { key: 0 }, Xv = ["value", "max", "aria-label"], Yv = {
  key: 1,
  class: "resume-media"
}, Qv = ["disabled"], Zv = ["disabled"], _v = { key: 1 }, em = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = V([]), n = V(), a = V(""), i = V(), s = V(""), o = V(!1), d = V(!1), u = V(!1), c = V(), h = V();
    let p;
    const y = V(), g = V();
    function k() {
      p = y.value, a.value = y.value.text, i.value = y.value.jobs.map((M) => M.file), y.value = void 0;
    }
    async function $() {
      o.value = !0;
      try {
        await Bi(t.base, y.value), y.value = void 0;
      } catch (M) {
        N(M);
      } finally {
        o.value = !1;
      }
    }
    const b = document.documentElement.lang === "fa", U = (M) => b && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[M] || M, R = (M) => new Date(M).toLocaleString(b ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), S = (M, z) => t.base + "/tickets/" + M + (z ? "?id=" + encodeURIComponent(z) : ""), N = (M) => s.value = M.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let q = 1, K, W = 0, se;
    Ne(() => t.initial, (M) => {
      l.value = [...(M == null ? void 0 : M.items) || []], q = 1, u.value = l.value.length < ((M == null ? void 0 : M.totalCount) || 0);
    }, { immediate: !0 });
    async function pe() {
      if (!(!u.value || d.value)) {
        d.value = !0;
        try {
          const M = await ze(S("search") + "?preview=1&pageNumber=" + (q + 1) + "&pageSize=20"), z = new Set(l.value.map((O) => O.id));
          l.value.push(...M.items.filter((O) => !z.has(O.id))), u.value = ++q * 20 < M.totalCount;
        } catch (M) {
          N(M);
        } finally {
          d.value = !1;
        }
      }
    }
    async function ye(M, z = !1) {
      var B, me, w, A, x, te, Ce, Oe;
      if (!z && ((B = n.value) == null ? void 0 : B.ticket.id) === M.id || !z && (a.value || (me = i.value) != null && me.length) && !await Ot(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const O = ++W;
      try {
        const De = await ze(S("find", M.id) + "&view=chat");
        if (O !== W) return;
        const Le = !z || ((A = (w = n.value) == null ? void 0 : w.messages) == null ? void 0 : A.length) !== ((x = De.messages) == null ? void 0 : x.length);
        if (n.value = De, Object.assign(M, De.ticket, { lastText: (Ce = (te = De.messages) == null ? void 0 : te.at(-1)) == null ? void 0 : Ce.text }), M.unread = 0, !z && (a.value = "", i.value = null, s.value = "", y.value = void 0, t.write)) {
          const Ue = await Mf(M.id).catch(() => null);
          if (O !== W) return;
          Ue && !a.value && !((Oe = i.value) != null && Oe.length) && (y.value = Ue);
        }
        await Tl(), Le && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (De) {
        O === W && N(De);
      }
    }
    async function J(M) {
      var O, B;
      if (o.value) return;
      const z = n.value.ticket.id;
      if (!(M !== "reply" && !await Ot(M === "close" ? t.t("تیکت بسته شود؟", "Close ticket?") : t.t("تیکت باز شود؟", "Reopen ticket?")))) {
        o.value = !0, s.value = "";
        try {
          const me = { id: z };
          let w;
          M === "reply" && (me.text = a.value.trim(), (O = i.value) != null && O.length && (w = await Rf(t.base, z, i.value, me.text, (A, x) => g.value = { n: A, total: x }), me.attachments = w.attachments)), await ze(S(M), "post", me), M === "reply" && (a.value = "", i.value = null, w ? await w.clear().catch(() => {
          }) : ((B = p == null ? void 0 : p.jobs[0]) == null ? void 0 : B.params.id) === z && await Bi(t.base, p).catch(() => {
          }), p = void 0), await ye(l.value.find((A) => A.id === z), !0);
        } catch (me) {
          N(me);
        } finally {
          o.value = !1, g.value = void 0;
        }
      }
    }
    return yt(() => {
      K = new IntersectionObserver((M) => {
        M[0].isIntersecting && pe();
      }), K.observe(c.value), se = setInterval(() => {
        var z;
        const M = l.value.find((O) => {
          var B;
          return O.id === ((B = n.value) == null ? void 0 : B.ticket.id);
        });
        (z = h.value) != null && z.getClientRects().length && M && !o.value && !document.hidden && ye(M, !0);
      }, 3e4);
    }), Mt(() => {
      W++, K.disconnect(), clearInterval(se);
    }), (M, z) => (r(), m(F, null, [
      s.value ? (r(), m("p", Mv, v(s.value), 1)) : I("", !0),
      f("div", {
        class: Ye(["inbox", { reading: n.value }])
      }, [
        f("aside", null, [
          (r(!0), m(F, null, de(l.value, (O) => {
            var B;
            return r(), m("button", {
              type: "button",
              key: O.id,
              disabled: o.value,
              onClick: (me) => ye(O),
              "aria-pressed": ((B = n.value) == null ? void 0 : B.ticket.id) === O.id
            }, [
              f("span", Nv, v((O.ownerName || "؟").slice(0, 1)), 1),
              f("span", null, [
                f("b", null, v(O.ownerName || O.subject), 1),
                f("small", null, v(O.lastText || O.subject), 1)
              ]),
              f("span", {
                class: Ye(["priority", O.priority])
              }, [
                Q(v(U(O.priority)), 1),
                O.unread ? (r(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + v(O.unread.toLocaleString(e.t("fa", "en"))), 9, jv)) : I("", !0)
              ], 2)
            ], 8, Rv);
          }), 128)),
          f("div", {
            ref_key: "sentinel",
            ref: c
          }, [
            u.value ? (r(), m("button", {
              key: 0,
              disabled: d.value,
              onClick: pe
            }, v(e.t("بیشتر", "More")), 9, qv)) : I("", !0)
          ], 512),
          l.value.length ? I("", !0) : (r(), m("p", Dv, v(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        n.value ? (r(), m("section", Lv, [
          f("div", Fv, [
            f("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: z[0] || (z[0] = (O) => {
                n.value = null, at(W) ? W.value++ : W++;
              })
            }, [
              j(je, { name: "chevron-left" })
            ], 8, Bv),
            f("span", zv, v((n.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            f("strong", null, [
              Q(v(n.value.ticket.ownerName), 1),
              f("small", null, v(n.value.ticket.subject), 1)
            ]),
            f("span", {
              class: Ye(["priority", n.value.ticket.priority])
            }, v(U(n.value.ticket.priority)), 3),
            e.write ? (r(), m("button", {
              key: 0,
              disabled: o.value,
              onClick: z[1] || (z[1] = (O) => J(n.value.ticket.status === "Closed" ? "reopen" : "close"))
            }, v(n.value.ticket.status === "Closed" ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, Hv)) : I("", !0)
          ]),
          f("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (r(!0), m(F, null, de(n.value.messages, (O) => (r(), m("article", {
              key: O.id,
              class: Ye({ out: O.author === "Support", note: O.isInternal })
            }, [
              f("b", null, v(O.authorName) + " " + v(O.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              f("p", Wv, v(O.text), 1),
              (r(!0), m(F, null, de(X(go)(O), (B, me) => (r(), m("a", {
                key: B,
                href: S("download", n.value.ticket.id) + "&file=" + encodeURIComponent(B.slice(6)),
                download: ""
              }, v(e.t("دریافت پیوست", "Download")) + " " + v((me + 1).toLocaleString(e.t("fa", "en"))), 9, Kv))), 128)),
              f("time", {
                datetime: O.postedAtUtc
              }, [
                Q(v(R(O.postedAtUtc)), 1),
                O.author === "Support" && !O.isInternal ? (r(), m("span", Gv, " · " + v(O.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : I("", !0)
              ], 8, Jv)
            ], 2))), 128))
          ], 512),
          g.value ? (r(), m("progress", {
            key: 0,
            value: g.value.n,
            max: g.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, Xv)) : I("", !0),
          y.value ? (r(), m("div", Yv, [
            f("span", null, v(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + v(y.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + v(e.t("پیوست", "files")), 1),
            f("button", {
              disabled: o.value,
              onClick: k
            }, v(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, Qv),
            f("button", {
              disabled: o.value,
              onClick: $
            }, v(e.t("حذف پیش‌نویس", "Discard draft")), 9, Zv)
          ])) : e.write && n.value.ticket.status !== "Closed" ? (r(), he(Ov, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": z[2] || (z[2] = (O) => a.value = O),
            files: i.value,
            "onUpdate:files": z[3] || (z[3] = (O) => i.value = O),
            busy: o.value,
            t: e.t,
            onSend: z[4] || (z[4] = (O) => J("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : I("", !0)
        ])) : (r(), m("p", _v, v(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, tm = ["title", "aria-label"], wt = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (r(), m("button", {
      type: "button",
      class: Ye(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      j(je, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, tm));
  }
}, lm = { class: "ck-choice" }, nm = ["value"], am = ["aria-checked", "indeterminate", "role"], _t = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ tt({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = st(e, "modelValue");
    return (l, n) => (r(), m("label", lm, [
      e.kind === "radio" ? $e((r(), m("input", Qt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, nm)), [
        [co, t.value]
      ]) : $e((r(), m("input", Qt({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, am)), [
        [Tn, t.value]
      ]),
      ct(l.$slots, "default")
    ]));
  }
}), Il = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = V(!1), i = V(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return Ne(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), Wa(() => clearTimeout(s)), (d, u) => e.message ? (r(), he(X(fl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: u[0] || (u[0] = (c) => a.value = !0),
      onMouseleave: u[1] || (u[1] = (c) => a.value = !1),
      onFocusin: u[2] || (u[2] = (c) => i.value = !0),
      onFocusout: u[3] || (u[3] = (c) => i.value = !1),
      onKeydown: Ht(o, ["esc"])
    }, {
      default: ve(() => [
        Q(v(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : I("", !0);
  }
};
async function Pa(e, t) {
  const l = [];
  for (let n = 1; ; n++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + n, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function zi(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const im = { class: "contacts" }, sm = { class: "op-actions" }, om = { class: "place-actions" }, um = { class: "op-fields" }, rm = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = V(""), a = V(null), i = V([]), s = V(!1), o = V(""), d = V(""), u = ie(() => n.value === "Phone"), c = ie(() => u.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = ie(() => u.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), p = ie(() => h.value.map(($) => ({ key: $, label: bt($, e.t), width: $ === "address" ? 280 : 155, format: (b) => typeof b == "boolean" ? b ? e.t("بله", "Yes") : e.t("خیر", "No") : b })));
    function y($) {
      n.value = $, a.value = null, o.value = d.value = "";
    }
    async function g($ = {}) {
      var b, U;
      if (o.value = d.value = "", a.value = { ...$, cityId: (b = $.city) == null ? void 0 : b.id }, !u.value) {
        s.value = !0;
        try {
          i.value = (await Pa("City")).map((R) => {
            var S, N, q;
            return { value: R.id, label: [R.name, (S = R.province) == null ? void 0 : S.name, (q = (N = R.province) == null ? void 0 : N.country) == null ? void 0 : q.name].filter(Boolean).join(" · ") };
          }), (U = $.city) != null && U.id && !i.value.some((R) => R.value === $.city.id) && i.value.push({ value: $.city.id, label: $.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function k($, b = !1) {
      if (!e.write || s.value || !$ || b && !await Ot(e.t("حذف شود؟ ", "Delete? ") + ($.number || $.title || $.address))) return;
      const U = { customerId: e.customer.id };
      for (const R of h.value) U[R] = $[R];
      u.value || (U.cityId = $.cityId), s.value = !0;
      try {
        await ze("/v1/api/" + n.value + ($.id ? "/" + $.id : ""), b ? "delete" : $.id ? "put" : "post", b ? void 0 : Un(U)), a.value = null, o.value = "", d.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (R) {
        o.value = R.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return ($, b) => (r(), m("div", im, [
      f("div", sm, [
        j(Xe, {
          disabled: s.value,
          variant: "outline",
          onClick: b[0] || (b[0] = (U) => y("Phone"))
        }, {
          default: ve(() => {
            var U;
            return [
              Q(v(e.t("تلفن‌ها", "Phones")) + " (" + v(((U = e.customer.phones) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        j(Xe, {
          disabled: s.value,
          variant: "outline",
          onClick: b[1] || (b[1] = (U) => y("Address"))
        }, {
          default: ve(() => {
            var U;
            return [
              Q(v(e.t("نشانی‌ها", "Addresses")) + " (" + v(((U = e.customer.addresses) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? I("", !0) : (r(), he(Il, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: b[2] || (b[2] = (U) => o.value = "")
      }, null, 8, ["message"])),
      j(Il, {
        message: d.value,
        tone: "success",
        duration: 5e3,
        onDismiss: b[3] || (b[3] = (U) => d.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || u.value) ? (r(), he(Al, {
        key: n.value,
        title: c.value,
        columns: p.value,
        rows: (u.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: ve(() => [
          e.write ? (r(), he(Xe, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: b[4] || (b[4] = (U) => g())
          }, {
            default: ve(() => [
              Q(v(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : I("", !0)
        ]),
        actions: ve(({ row: U }) => [
          f("div", om, [
            j(wt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (R) => g(U)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(wt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (R) => k(U, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : I("", !0),
      a.value ? (r(), he(Ds(u.value ? Wt : "div"), Qt({ key: 2 }, u.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": b[18] || (b[18] = (U) => {
          a.value = null, o.value = "";
        })
      }), {
        default: ve(() => [
          f("form", {
            onSubmit: b[17] || (b[17] = Ee((U) => k(a.value), ["prevent"]))
          }, [
            o.value ? (r(), he(X(fl), {
              key: 0,
              tone: "danger"
            }, {
              default: ve(() => [
                Q(v(o.value), 1)
              ]),
              _: 1
            })) : I("", !0),
            f("div", um, [
              u.value ? (r(), m(F, { key: 0 }, [
                j(He, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": b[5] || (b[5] = (U) => a.value.number = U),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                j(He, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": b[6] || (b[6] = (U) => a.value.type = U),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                j(_t, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": b[7] || (b[7] = (U) => a.value.isPrimary = U)
                }, {
                  default: ve(() => [
                    Q(v(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (r(), m(F, { key: 1 }, [
                j(He, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": b[8] || (b[8] = (U) => a.value.title = U),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                j(At, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": b[9] || (b[9] = (U) => a.value.cityId = U),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                j(He, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": b[10] || (b[10] = (U) => a.value.address = U),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                j(He, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": b[11] || (b[11] = (U) => a.value.postalCode = U),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                j(He, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": b[12] || (b[12] = (U) => a.value.latitude = U),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                j(He, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": b[13] || (b[13] = (U) => a.value.longitude = U),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                j(_t, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": b[14] || (b[14] = (U) => a.value.isMain = U)
                }, {
                  default: ve(() => [
                    Q(v(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              j(He, {
                modelValue: a.value.description,
                "onUpdate:modelValue": b[15] || (b[15] = (U) => a.value.description = U),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            j(Xe, {
              type: "submit",
              busy: s.value
            }, {
              default: ve(() => [
                Q(v(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            j(Xe, {
              variant: "outline",
              disabled: s.value,
              onClick: b[16] || (b[16] = (U) => {
                a.value = null, o.value = "";
              })
            }, {
              default: ve(() => [
                Q(v(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : I("", !0)
    ]));
  }
}, dm = ["multiple", "accept", "disabled"], cm = ["disabled"], fm = {
  key: 0,
  class: "queued-files"
}, vm = ["disabled", "onClick", "aria-label"], mm = ["aria-label", "disabled"], hm = {
  key: 2,
  role: "alert"
}, ei = {
  __name: "DropFile",
  props: /* @__PURE__ */ tt({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = st(e, "modelValue"), n = V(), a = V(!1), i = V(""), s = document.documentElement.lang === "fa";
    function o(d) {
      if (i.value = "", t.max === 1 && (l.value = null), !(d != null && d.length)) return;
      if (t.max > 1) {
        const c = [...l.value || [], ...d];
        c.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : c.some((h) => !h.size || h.size > (t.limit || (h.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = c, n.value.value = "";
        return;
      }
      const u = d[0];
      d.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((c) => c.startsWith(".") ? u.name.toLowerCase().endsWith(c) : c === u.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : u.size > (t.limit || (u.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = u, n.value.value = "";
    }
    return (d, u) => {
      var c;
      return r(), m("div", {
        class: Ye(["drop-file", { over: a.value }]),
        onDragover: u[3] || (u[3] = Ee((h) => a.value = !e.disabled, ["prevent"])),
        onDragleave: u[4] || (u[4] = (h) => a.value = !1),
        onDrop: u[5] || (u[5] = Ee((h) => {
          a.value = !1, e.disabled || o(h.dataTransfer.files);
        }, ["prevent"]))
      }, [
        f("input", {
          hidden: "",
          ref_key: "input",
          ref: n,
          type: "file",
          multiple: e.max > 1,
          accept: e.accept,
          disabled: e.disabled,
          onChange: u[0] || (u[0] = (h) => o(h.target.files))
        }, null, 40, dm),
        f("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: u[1] || (u[1] = (h) => n.value.click())
        }, [
          u[6] || (u[6] = rr('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          f("span", null, [
            f("strong", null, v(e.max === 1 && l.value ? l.value.name : e.label), 1),
            f("small", null, v(e.max === 1 && l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, cm),
        e.max > 1 && ((c = l.value) != null && c.length) ? (r(), m("div", fm, [
          (r(!0), m(F, null, de(l.value, (h, p) => (r(), m("button", {
            key: p,
            type: "button",
            disabled: e.disabled,
            onClick: (y) => l.value = l.value.filter((g, k) => k !== p),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            f("bdi", null, v(h.name), 1),
            j(je, { name: "trash" })
          ], 8, vm))), 128))
        ])) : I("", !0),
        e.max === 1 && l.value ? (r(), m("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: u[2] || (u[2] = (h) => l.value = null)
        }, [
          j(je, { name: "trash" })
        ], 8, mm)) : I("", !0),
        i.value ? (r(), m("small", hm, v(i.value), 1)) : I("", !0)
      ], 34);
    };
  }
}, pm = { class: "operation-date" }, ym = ["aria-label", "value", "disabled", "required"], gm = ["name", "value"], bm = {
  __name: "OperationDate",
  props: /* @__PURE__ */ tt([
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
    const t = e, l = st(e, "modelValue"), n = V(""), a = V("");
    Ne(
      l,
      (s) => {
        if (!s || !t.withTime) {
          n.value = s || "", a.value = "";
          return;
        }
        const o = new Date(s);
        if (!Number.isFinite(o.getTime())) return;
        const d = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        n.value = d.slice(0, 10), a.value = d.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(s, o) {
      n.value = s, a.value = s ? o : "", l.value = t.withTime && s ? (/* @__PURE__ */ new Date(s + "T" + (o || "00:00"))).toISOString() : s;
    }
    return (s, o) => (r(), m("div", pm, [
      j(An, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": n.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => i(d, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (r(), m("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (d) => i(n.value, d.target.value))
      }, null, 40, ym)) : I("", !0),
      f("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, gm)
    ]));
  }
}, km = {
  key: 0,
  class: "wide"
}, wm = ["checked", "onChange"], Cm = ["disabled", "onClick"], $m = ["disabled"], Sm = {
  key: 1,
  class: "wide"
}, xm = {
  key: 1,
  class: "op-fields"
}, Vm = { key: 5 }, Im = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, Pm = ["name", "required"], Tm = ["value"], Um = ["name", "required"], Am = { value: !0 }, Em = { value: !1 }, Om = ["name", "minlength", "maxlength", "required"], Mm = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], ra = {
  __name: "OpField",
  props: /* @__PURE__ */ tt(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var u, c;
    const t = e, l = new Set((c = (u = document.querySelector("#app")) == null ? void 0 : u.dataset.pages) == null ? void 0 : c.split(/\s+/)), n = ie(() => {
      var k;
      if (i.value.type !== "string") return;
      const h = (k = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : k[1], p = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), y = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : p && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : p && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], g = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[y] || "inventory";
      return l.has(g) ? y : void 0;
    }), a = st(e, "modelValue"), i = ie(() => $a(t.doc, t.schema) || {}), s = ie(
      () => i.value.enum || {
        market: t.path.startsWith("/v1/api/SaleType") ? [1, 2] : null,
        kind: ["percent", "fixed"],
        priority: ["Low", "Normal", "High", "Urgent"],
        category: t.path.startsWith("/tickets/") ? ["Technical", "Billing", "Training", "Feature", "Other"] : null,
        status: t.path.startsWith("/tickets/") ? ["Open", "AwaitingSupport", "AwaitingCustomer", "Resolved", "Closed"] : t.path.startsWith("/v1/api/Order/") ? [1, 2, 3, 4, 5] : null
      }[t.field]
    ), o = {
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
    function d() {
      var h;
      a.value = [
        ...a.value || [],
        ((h = $a(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, p) => {
      var g, k;
      const y = js("OpField", !0);
      return i.value.type === "array" ? (r(), m("fieldset", km, [
        f("legend", null, v(X(bt)(e.field, e.t)), 1),
        (g = i.value.items) != null && g.enum ? (r(!0), m(F, { key: 0 }, de(i.value.items.enum, ($) => {
          var b;
          return r(), m("label", {
            key: $,
            class: "check"
          }, [
            f("input", {
              type: "checkbox",
              checked: (b = a.value) == null ? void 0 : b.includes($),
              onChange: (U) => a.value = U.target.checked ? [...a.value || [], $] : a.value.filter((R) => R !== $)
            }, null, 40, wm),
            Q(v($), 1)
          ]);
        }), 128)) : (r(), m(F, { key: 1 }, [
          (r(!0), m(F, null, de(a.value, ($, b) => (r(), m("fieldset", {
            class: "nested-row",
            key: b
          }, [
            f("legend", null, v(e.t("ردیف", "Row")) + " " + v((b + 1).toLocaleString(e.t("fa", "en"))), 1),
            j(y, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[b],
              "onUpdate:modelValue": (U) => a.value[b] = U,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            f("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: (U) => a.value.splice(b, 1)
            }, v(e.t("حذف ردیف", "Remove row")), 9, Cm)
          ]))), 128)),
          f("button", {
            type: "button",
            class: "link",
            disabled: ((k = a.value) == null ? void 0 : k.length) >= i.value.maxItems,
            onClick: d
          }, v(e.t("افزودن ردیف", "Add row")), 9, $m)
        ], 64))
      ])) : i.value.properties ? (r(), m("fieldset", Sm, [
        f("legend", null, v(X(bt)(e.field, e.t)), 1),
        a.value ? (r(), m("div", xm, [
          (r(!0), m(F, null, de(i.value.properties, ($, b) => {
            var U;
            return r(), he(y, {
              key: b,
              field: b,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: $,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (U = i.value.required) == null ? void 0 : U.includes(b),
              modelValue: a.value[b],
              "onUpdate:modelValue": (R) => a.value[b] = R
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (r(), m("button", {
          key: 0,
          type: "button",
          onClick: p[0] || (p[0] = ($) => a.value = {})
        }, v(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && X(l).has("customers") && e.customer !== void 0 ? (r(), he(ko, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": p[1] || (p[1] = ($) => a.value = $),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : n.value ? (r(), he(yn, {
        field: e.field,
        key: n.value,
        kind: n.value,
        label: X(bt)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": p[2] || (p[2] = ($) => a.value = $)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : ["date", "date-time"].includes(i.value.format) && !s.value ? (r(), he(bm, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": p[3] || (p[3] = ($) => a.value = $),
        field: e.field,
        label: X(bt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (r(), m("label", Vm, [
        f("span", null, [
          Q(v(X(bt)(e.field, e.t)), 1),
          e.required ? (r(), m("b", Im, " *")) : I("", !0)
        ]),
        s.value ? (r(), he(Ge, { key: 0 }, {
          default: ve(() => [
            $e(f("select", {
              name: e.field,
              "onUpdate:modelValue": p[4] || (p[4] = ($) => a.value = $),
              required: e.required
            }, [
              p[8] || (p[8] = f("option", { value: "" }, "—", -1)),
              (r(!0), m(F, null, de(s.value, ($) => (r(), m("option", { value: $ }, v(e.t(o[$] || $, $)), 9, Tm))), 256))
            ], 8, Pm), [
              [_e, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (r(), he(Ge, { key: 1 }, {
          default: ve(() => [
            $e(f("select", {
              name: e.field,
              "onUpdate:modelValue": p[5] || (p[5] = ($) => a.value = $),
              required: e.required
            }, [
              p[9] || (p[9] = f("option", { value: "" }, "—", -1)),
              f("option", Am, v(e.t("بله", "Yes")), 1),
              f("option", Em, v(e.t("خیر", "No")), 1)
            ], 8, Um), [
              [_e, a.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? $e((r(), m("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": p[6] || (p[6] = ($) => a.value = $),
          required: e.required
        }, null, 8, Om)), [
          [Re, a.value]
        ]) : $e((r(), m("input", {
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
          "onUpdate:modelValue": p[7] || (p[7] = ($) => a.value = $)
        }, null, 8, Mm)), [
          [vo, a.value]
        ])
      ]));
    };
  }
}, Rm = {
  key: 0,
  role: "alert"
}, Nm = {
  key: 1,
  class: "team"
}, jm = { class: "op-actions" }, qm = ["disabled"], Dm = { class: "op-fields" }, Lm = ["disabled"], Fm = ["required"], Bm = ["value"], zm = ["disabled"], Hm = { key: 2 }, Wm = { key: 3 }, Km = ["onClick"], Jm = ["disabled", "onClick"], Gm = { key: 4 }, Xm = { class: "op-actions" }, Ym = ["onClick"], Qm = { key: 5 }, Zm = { class: "op-actions" }, Hi = "/admin/api/team", _m = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = V(), l = V(), n = V(), a = V(""), i = V(""), s = V(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await ze(Hi, "post", h), l.value = n.value = null, a.value = "", t.value = await ze(Hi);
        } catch (p) {
          i.value = p.status === 409 ? e.t(
            "نام یا ایمیل تکراری است یا نقش هنوز عضو دارد.",
            "Duplicate name, email or assigned role."
          ) : e.t("اطلاعات و مجوزها را بررسی کنید.", "Check input and permissions.");
        } finally {
          s.value = !1;
        }
      }
    }
    function d(h) {
      n.value = { ...h }, a.value = "", l.value = null;
    }
    async function u(h) {
      await Ot(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: h, remove: !0 });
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
    return yt(() => o()), (h, p) => {
      var y;
      return r(), m(F, null, [
        i.value ? (r(), m("p", Rm, v(i.value), 1)) : I("", !0),
        t.value ? (r(), m("div", Nm, [
          f("p", null, v(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          f("div", jm, [
            f("button", {
              onClick: p[0] || (p[0] = (g) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, [
              j(je, {
                name: "plus",
                size: 16
              }),
              Q(v(e.t("نقش جدید", "New role")), 1)
            ]),
            f("button", {
              disabled: !t.value.roles.length,
              onClick: p[1] || (p[1] = (g) => d({ email: "", roleId: "", active: !0 }))
            }, [
              j(je, {
                name: "plus",
                size: 16
              }),
              Q(v(e.t("همکار جدید", "Add staff")), 1)
            ], 8, qm)
          ]),
          l.value ? (r(), m("form", {
            key: 0,
            onSubmit: p[5] || (p[5] = Ee((g) => o({ role: l.value }), ["prevent"]))
          }, [
            f("label", null, [
              Q(v(e.t("نام نقش", "Role name")), 1),
              $e(f("input", {
                required: "",
                "onUpdate:modelValue": p[2] || (p[2] = (g) => l.value.name = g),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  Re,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            f("div", Dm, [
              (r(!0), m(F, null, de(t.value.available, (g) => (r(), he(_t, {
                class: "check",
                key: g,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": p[3] || (p[3] = (k) => l.value.scopes = k),
                value: g
              }, {
                default: ve(() => [
                  Q(v(e.t(
                    (g.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[g.split(".")[0]] || g),
                    g
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (r(!0), m(F, null, de(l.value.scopes.filter((g) => !t.value.available.includes(g)), (g) => (r(), m("small", null, v(g) + " · " + v(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            f("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              j(je, {
                name: "badge-check",
                size: 16
              }),
              Q(v(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, Lm),
            f("button", {
              type: "button",
              class: "link",
              onClick: p[4] || (p[4] = (g) => l.value = null)
            }, v(e.t("لغو", "Cancel")), 1)
          ], 32)) : I("", !0),
          n.value ? (r(), m("form", {
            key: 1,
            onSubmit: p[11] || (p[11] = Ee((g) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            f("label", null, [
              Q(v(e.t("ایمیل همکار", "Staff email")), 1),
              $e(f("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": p[6] || (p[6] = (g) => n.value.email = g)
              }, null, 512), [
                [
                  Re,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            f("label", null, [
              Q(v(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              $e(f("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": p[7] || (p[7] = (g) => a.value = g)
              }, null, 8, Fm), [
                [Re, a.value]
              ])
            ]),
            f("label", null, [
              Q(v(e.t("نقش", "Role")), 1),
              j(Ge, null, {
                default: ve(() => [
                  $e(f("select", {
                    name: "roleId",
                    "onUpdate:modelValue": p[8] || (p[8] = (g) => n.value.roleId = g),
                    required: ""
                  }, [
                    p[12] || (p[12] = f("option", { value: "" }, "—", -1)),
                    (r(!0), m(F, null, de(t.value.roles, (g) => (r(), m("option", {
                      value: g.id
                    }, v(g.name), 9, Bm))), 256))
                  ], 512), [
                    [_e, n.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            j(_t, {
              kind: "switch",
              modelValue: n.value.active,
              "onUpdate:modelValue": p[9] || (p[9] = (g) => n.value.active = g)
            }, {
              default: ve(() => [
                Q(v(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            f("button", { disabled: s.value }, [
              j(je, {
                name: "badge-check",
                size: 16
              }),
              Q(v(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, zm),
            f("button", {
              type: "button",
              class: "link",
              onClick: p[10] || (p[10] = (g) => {
                n.value = null, a.value = "";
              })
            }, v(e.t("لغو", "Cancel")), 1)
          ], 32)) : I("", !0),
          !t.value.roles.length && !l.value ? (r(), m("p", Hm, v(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : I("", !0),
          t.value.roles.length ? (r(), m("h3", Wm, v(e.t("نقش‌ها", "Roles")), 1)) : I("", !0),
          (r(!0), m(F, null, de(t.value.roles, (g) => (r(), m("div", {
            key: g.id,
            class: "op-actions"
          }, [
            f("strong", null, v(g.name), 1),
            f("button", {
              class: "link",
              onClick: (k) => {
                l.value = { ...g, scopes: [...g.scopes] }, n.value = null, a.value = "";
              }
            }, [
              j(je, {
                name: "pencil",
                size: 16
              }),
              Q(v(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, Km),
            f("button", {
              class: "link",
              disabled: s.value || t.value.members.some((k) => k.roleId === g.id),
              onClick: (k) => u(g)
            }, [
              j(je, {
                name: "trash",
                size: 16
              }),
              Q(v(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Jm)
          ]))), 128)),
          t.value.members.length ? (r(), m("h3", Gm, v(e.t("همکاران", "Staff")), 1)) : I("", !0),
          (r(!0), m(F, null, de(t.value.members, (g) => {
            var k;
            return r(), m("div", Xm, [
              f("bdi", null, v(g.email), 1),
              Q(v((k = t.value.roles.find(($) => $.id === g.roleId)) == null ? void 0 : k.name) + " · " + v(g.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              f("button", {
                class: "link",
                onClick: ($) => d(g)
              }, [
                j(je, {
                  name: "pencil",
                  size: 16
                }),
                Q(v(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, Ym)
            ]);
          }), 256)),
          (y = t.value.events) != null && y.length ? (r(), m("details", Qm, [
            f("summary", null, v(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (r(!0), m(F, null, de(t.value.events, (g) => {
              var k;
              return r(), m("div", Zm, [
                f("time", null, v(new Date(g.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                f("bdi", null, v(g.actor === "owner" ? e.t("مالک", "Owner") : ((k = t.value.members.find(($) => $.id === g.actor)) == null ? void 0 : k.email) || g.actor), 1),
                f("bdi", null, v(g.operation), 1),
                f("strong", null, v(g.status), 1)
              ]);
            }), 256))
          ])) : I("", !0)
        ])) : I("", !0)
      ], 64);
    };
  }
}, eh = ["id"], th = { key: 0 }, lh = {
  key: 1,
  class: "session-bar"
}, nh = {
  key: 0,
  class: "resource-bar"
}, ah = ["disabled", "aria-label"], ih = { value: "" }, sh = { value: "wallet" }, oh = { value: "checkout" }, uh = {
  key: 1,
  class: "resource-bar"
}, rh = ["value", "disabled", "aria-label"], dh = ["value"], ch = { class: "op-actions" }, fh = ["aria-expanded"], vh = ["data-method"], mh = { class: "action-heading" }, hh = ["value", "disabled"], ph = ["value"], yh = ["disabled"], gh = { key: 0 }, bh = { key: 0 }, kh = {
  key: 4,
  class: "dt server-footer"
}, wh = { class: "dt-foot" }, Ch = {
  key: 0,
  class: "page-size"
}, $h = ["disabled"], Sh = ["value"], xh = { "aria-live": "polite" }, Vh = {
  key: 4,
  class: "op-actions"
}, Ih = ["onClick"], Ph = {
  key: 5,
  role: "status"
}, Th = ["href"], Uh = {
  key: 11,
  class: "op-actions"
}, Ah = ["disabled", "onClick"], Eh = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var Se;
    const t = e, l = t.t, n = pl(), a = pl([]), i = V(""), s = V({}), o = V({}), d = pl(), u = pl(), c = V(!1), h = V(""), p = V(""), y = V(!1), g = V(), k = V(), $ = V(), b = document.querySelector("#app").dataset.grants.split(" "), U = b.includes("owner"), R = U || b.includes(t.module + ".write"), S = ie(() => a.value.find((E) => E.key === i.value)), N = new Set((Se = document.querySelector("#app").dataset.pages) == null ? void 0 : Se.split(/\s+/)), q = ie(() => {
      var E;
      return ((E = S.value) == null ? void 0 : E.path) === "/v1/api/Order/WalletTopUps";
    }), K = ie(() => {
      var E;
      return ((E = S.value) == null ? void 0 : E.key) === "post /v1/api/Invoice" && N.has("customers") && N.has("inventory");
    }), W = V(!1), se = V(!1), pe = ie(() => a.value.find((E) => E.path === t.home && E.method === "get") || a.value.find((E) => E.method === "get")), ye = ie(() => a.value.filter((E) => E.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|issue|Send)$/.test(E.path))), J = ie(() => a.value.filter((E) => E.method === "get" && E.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(E.resource))), M = ie(() => J.value.includes(S.value)), z = ie(() => M.value && a.value.find((E) => E.method === "put" && E.path === S.value.path.replace("/Paged", "/{id}"))), O = ie(() => M.value && a.value.find((E) => E.method === "post" && E.path === S.value.path.replace("/Paged", "")));
    function B(E) {
      const D = J.value.find((Z) => Z.key === E);
      !D || c.value || (W.value = !1, w.value = void 0, Y(D), oe());
    }
    function me(E, D) {
      A();
      const Z = Object.values(E.schema.properties || {});
      se.value = E.method !== "get" && !E.binary && E.schema.type !== "array" && Z.length + E.params.length <= 5 && !Z.some((ke) => ke.$ref || ["object", "array"].includes(ke.type)), Y(E, D);
    }
    const w = V();
    function A() {
      var E;
      Me.value && ((E = S.value) == null ? void 0 : E.method) === "get" && (w.value = { key: i.value, params: { ...s.value } });
    }
    async function x() {
      const E = ue.value;
      try {
        const D = await ze("/v1/api/Customer/" + encodeURIComponent(E.id));
        if (ue.value !== E) return;
        u.value ? u.value = D : d.value = D;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function te() {
      if (c.value) return;
      se.value = W.value = !1;
      const E = w.value;
      w.value = void 0, E ? (Y(a.value.find((D) => D.key === E.key)), s.value = E.params, oe()) : pe.value && (Y(pe.value), oe());
    }
    const Ce = ie(() => {
      var re, G;
      const E = ue.value;
      if (!E) return [];
      const D = E.orderId || (t.module === "order" ? E.id : null), Z = E.invoiceId || (t.module === "invoice" ? E.id : null), ke = E.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          D,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          ke,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          Z,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          D,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((G = (re = S.value) == null ? void 0 : re.resource) != null && G.endsWith("Customer")) ? E.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([H, , , T]) => T && H !== t.anchor && document.getElementById(H));
    });
    let Oe;
    function De([E, D, Z, ke]) {
      const re = document.getElementById(E);
      re && (location.hash && (location.hash = E), re.dispatchEvent(
        new CustomEvent("record", { detail: { path: D, key: Z, value: ke } })
      ), re.scrollIntoView({ block: "start" }));
    }
    function Le() {
      if (!Oe || c.value) return;
      const { path: E, key: D, value: Z } = Oe;
      Oe = null;
      const ke = a.value.find((re) => re.method === "get" && re.path === E);
      ke && (Y(ke), s.value[D] = Z, oe());
    }
    function Ue(E) {
      c.value || (Oe = E.detail, $.value.open ? Le() : $.value.open = !0);
    }
    yt(() => $.value.addEventListener("record", Ue)), Mt(() => {
      Oe = null;
    });
    const Me = ie(() => {
      const E = d.value;
      return Array.isArray(E) ? E : Array.isArray(E == null ? void 0 : E.items) && !E.id && !E.ticket ? E.items : Array.isArray(E == null ? void 0 : E.keys) ? E.keys : null;
    }), Qe = V({}), ge = ie(
      () => {
        var E;
        return ((E = Me.value) == null ? void 0 : E.map((D, Z) => ({
          ...D,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((ke) => {
            var re, G;
            return ((re = D[ke]) == null ? void 0 : re.title) || ((G = D[ke]) == null ? void 0 : G.name);
          }).map((ke) => [ke, D[ke].title || D[ke].name])),
          ...t.module === "referral" && D.typeId ? { referralType: Qe.value[D.typeId] || "—" } : {},
          _idx: Z
        }))) || [];
      }
    ), le = ie(() => {
      const E = Array.from(new Set(ge.value.flatMap((Z) => Object.keys(Z)))).filter(
        (Z) => Z !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog"].includes(t.module) && (/Id$/.test(Z) || Z === "id")) && ge.value.some((ke) => ke[Z] != null && typeof ke[Z] != "object")
      ), D = [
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
      return [...new Set(D.concat(E))].filter((Z) => E.includes(Z)).map((Z) => {
        var ke;
        return {
          key: Z,
          label: bt(Z, l),
          width: 150,
          type: typeof ((ke = ge.value.find((re) => re[Z] != null)) == null ? void 0 : ke[Z]) == "number" ? "number" : "text",
          format: (re) => re == null || re === "" ? "—" : t.module === "payment" && Z === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[re] || re : t.module === "payment" && Z === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][re] || re : Z === "customerType" && [1, 2].includes(Number(re)) ? Number(re) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof re == "boolean" ? re ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(Z) && typeof re == "string" && Number.isFinite(Date.parse(re)) ? new Date(re).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && Z === "status" && [1, 2].includes(re) ? re === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : re
        };
      });
    }), _ = ie(() => {
      var E, D, Z;
      return ((Z = (D = (E = n.value) == null ? void 0 : E.servers) == null ? void 0 : D[0]) == null ? void 0 : Z.url) || "";
    }), C = ie(
      () => a.value.filter(
        (E) => {
          var D, Z, ke;
          return E.resource === ((D = S.value) == null ? void 0 : D.resource) && E !== S.value && (E.path.includes("{") || E.params.some((re) => re.name === "id") || ((Z = E.schema.properties) == null ? void 0 : Z.id) || ((ke = E.schema.properties) == null ? void 0 : ke.paymentId)) && !E.path.endsWith("/upload") && !E.path.endsWith("/download");
        }
      )
    ), P = ie(() => Number(s.value.pageNumber) || 1), L = ie(
      () => {
        var E;
        return (E = S.value) == null ? void 0 : E.params.some((D) => D.name === "pageNumber");
      }
    ), ne = ie(
      () => {
        var E, D, Z;
        return ((E = d.value) == null ? void 0 : E.hasNext) ?? (((D = d.value) == null ? void 0 : D.totalCount) != null ? P.value * (d.value.pageSize || s.value.pageSize || 20) < d.value.totalCount : ((Z = Me.value) == null ? void 0 : Z.length) >= (s.value.pageSize || 20));
      }
    );
    function Y(E, D) {
      var Z, ke, re, G, H;
      if (E) {
        i.value = E.key, s.value = t.module === "payment" && E === pe.value ? { purpose: "" } : {}, o.value = E.schema.type === "array" ? [] : {}, d.value = u.value = k.value = g.value = void 0, h.value = p.value = "";
        for (const T of E.params) {
          const xe = (D == null ? void 0 : D[T.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[T.name];
          xe != null && (s.value[T.name] = xe);
        }
        if ((Z = E.schema.properties) != null && Z.tenantId && (o.value.tenantId = "local"), D) {
          if (E.method === "put" && !E.path.endsWith("/Status"))
            for (const T in E.schema.properties)
              D[T] != null && (o.value[T] = JSON.parse(JSON.stringify(D[T])));
          if (E.method === "put") for (const T of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (ke = E.schema.properties) != null && ke[T + "Id"] && ((re = D[T]) != null && re.id) && (o.value[T + "Id"] = D[T].id);
          (G = E.schema.properties) != null && G.id && (o.value.id = D.id), (H = E.schema.properties) != null && H.paymentId && (o.value.paymentId = D.id), E.path === "/tickets/reply" && (k.value = D.id), E.method === "get" && E.params.every((T) => !T.required || s.value[T.name]) && oe(), $.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function ee(E) {
      if (y.value = E.target.open, !y.value) {
        w.value = void 0, se.value = W.value = !1, u.value = d.value = void 0, g.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!n.value)
        try {
          n.value = await ze("/admin/docs/" + t.module + "/openapi.json"), a.value = Zr(n.value, t.module, l, R, U, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (Oe) {
        Le();
        return;
      }
      const D = a.value.find((Z) => Z.path === t.home && Z.method === "get") || a.value.find((Z) => Z.method === "get");
      Y(D), D && await oe();
    }
    function ce(E) {
      let D = E.path;
      const Z = new URLSearchParams();
      for (const ke of E.params) {
        const re = s.value[ke.name];
        if (ke.in === "path") {
          if (!re || [".", ".."].includes(re) || /[/?#\\]/.test(re))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          D = D.replace("{" + ke.name + "}", encodeURIComponent(re));
        } else re != null && re !== "" && Z.set(ke.name, re);
      }
      return E.path === "/tickets/search" && Z.set("preview", "1"), _.value + D + (Z.size ? "?" + Z : "");
    }
    async function oe() {
      var D;
      if (c.value) return;
      const E = S.value;
      if (E.binary && !g.value) {
        h.value = l("فایل را انتخاب کنید.", "Choose a file.");
        return;
      }
      if (!(E.method !== "get" && !await Ot(
        [
          E.title,
          q.value ? o.value.phoneNumber : s.value.id || o.value.id || o.value.paymentId || o.value.code,
          o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
          l("تغییر ثبت شود؟", "Apply this change?")
        ].filter(Boolean).join(" · "),
        E.method === "delete"
      ))) {
        c.value = !0, h.value = p.value = "", d.value = u.value = void 0;
        try {
          let Z = Un(o.value);
          E.binary && (Z = g.value), E.path === "/tickets/reply" && ((D = g.value) != null && D.length) && (Z.attachments = await Of(_.value, Z.id, g.value));
          const ke = await ze(
            ce(E),
            E.method,
            E.method === "get" ? void 0 : Z
          );
          if (!y.value) return;
          if (d.value = ke, t.module === "referral" && E.path === "/referrers/search" && ze(_.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((re) => {
            Qe.value = Object.fromEntries(((re == null ? void 0 : re.items) || []).map((G) => [G.id, G.name]));
          }).catch(() => {
          }), E.method !== "get")
            if (se.value = !1, p.value = l("عملیات انجام شد.", "Saved."), w.value && J.value.some((re) => re.key === w.value.key && re.resource === E.resource) && ["put", "post"].includes(E.method)) {
              const re = w.value;
              w.value = void 0, W.value = !1, Y(J.value.find((G) => G.key === re.key)), s.value = re.params, d.value = await ze(ce(S.value)), p.value = l("تغییر ثبت شد.", "Saved.");
            } else if ((E.path === "/v1/api/Invoice" || q.value) && (ke != null && ke.id)) {
              const re = a.value.find((G) => G.method === "get" && G.path === (q.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
              if (re) {
                Y(re), s.value.id = ke.id;
                try {
                  d.value = await ze(ce(re));
                } catch {
                  h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                }
              }
            } else E.path === "/tickets/reply" ? (Y(a.value.find((re) => re.path === "/tickets/find")), s.value.id = Z.id, d.value = await ze(ce(S.value))) : ke || (Y(
              a.value.find((re) => re.path === t.home && re.method === "get") || a.value.find((re) => re.method === "get")
            ), d.value = await ze(ce(S.value)), p.value = l("تغییر ثبت شد.", "Saved."));
        } catch (Z) {
          h.value = {
            401: l("دوباره وارد شوید.", "Please sign in again."),
            403: l("اجازه این عملیات را ندارید.", "Access denied."),
            404: l("موردی پیدا نشد.", "Not found."),
            409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
          }[Z.status] || Z.message || l("درخواست انجام نشد.", "Request failed.");
        } finally {
          c.value = !1;
        }
      }
    }
    function fe(E) {
      s.value.pageNumber = P.value + E, oe();
    }
    function ae(E) {
      A(), u.value = Me.value[E._idx];
      const D = C.value.find(
        (Z) => Z.method === "get" && (Z.path.endsWith("/{id}") || Z.path.endsWith("/find"))
      );
      D && u.value.id && Y(D, u.value);
    }
    const Pe = ie(() => S.value && (S.value !== pe.value && !M.value || !!u.value)), ue = ie(
      () => {
        var E, D, Z;
        return u.value || ((E = d.value) == null ? void 0 : E.ticket) || ((D = d.value) != null && D.id || (Z = d.value) != null && Z.code ? d.value : null);
      }
    );
    return (E, D) => {
      var Z, ke, re, G, H, T, xe, et;
      return r(), m("details", {
        ref_key: "root",
        ref: $,
        class: "op",
        id: e.anchor,
        onToggle: Ee(ee, ["self"])
      }, [
        f("summary", null, [
          Q(v(e.title) + " ", 1),
          X(R) ? I("", !0) : (r(), m("small", th, v(X(l)("فقط خواندن", "Read only")), 1)),
          Pe.value ? (r(), he(Xe, {
            key: 1,
            class: "return-list",
            "icon-label": X(l)("بازگشت به فهرست", "Back to list"),
            disabled: c.value,
            onClick: Ee(te, ["stop", "prevent"])
          }, {
            default: ve(() => [
              j(je, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : I("", !0)
        ]),
        y.value ? (r(), m(F, { key: 0 }, [
          e.module === "identity" ? (r(), he(_m, {
            key: 0,
            t: X(l)
          }, null, 8, ["t"])) : I("", !0),
          j(Il, {
            message: h.value,
            tone: "danger",
            onDismiss: D[0] || (D[0] = (we) => h.value = "")
          }, null, 8, ["message"]),
          j(Il, {
            message: p.value,
            tone: "success",
            duration: 5e3,
            onDismiss: D[1] || (D[1] = (we) => p.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && S.value === pe.value && !W.value ? (r(), m("div", lh, [
            f("span", null, v(X(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + v(((Z = d.value) == null ? void 0 : Z.activeSessions) ?? "–"), 1),
            X(R) && ((ke = d.value) == null ? void 0 : ke.activeSessions) > 1 ? (r(), m("button", {
              key: 0,
              onClick: D[2] || (D[2] = (we) => me(a.value.find((Ve) => Ve.path === "/admin/api/sessions/others")))
            }, [
              j(je, { name: "log-out" }),
              Q(v(X(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : I("", !0)
          ])) : I("", !0),
          S.value ? (r(), m(F, { key: 2 }, [
            e.module === "payment" && S.value === pe.value && !u.value ? (r(), m("div", nh, [
              j(Ge, null, {
                default: ve(() => [
                  $e(f("select", {
                    "onUpdate:modelValue": D[3] || (D[3] = (we) => s.value.purpose = we),
                    disabled: c.value,
                    "aria-label": X(l)("نوع پرداخت", "Payment purpose"),
                    onChange: D[4] || (D[4] = (we) => fe(1 - P.value))
                  }, [
                    f("option", ih, v(X(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                    f("option", sh, v(X(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                    f("option", oh, v(X(l)("خرید", "Checkout")), 1)
                  ], 40, ah), [
                    [_e, s.value.purpose]
                  ])
                ]),
                _: 1
              })
            ])) : I("", !0),
            M.value && !u.value ? (r(), m("div", uh, [
              j(Ge, null, {
                default: ve(() => [
                  f("select", {
                    class: "resource-list",
                    value: i.value,
                    disabled: c.value,
                    "aria-label": X(l)("نوع فهرست", "List type"),
                    onChange: D[5] || (D[5] = (we) => B(we.target.value))
                  }, [
                    (r(!0), m(F, null, de(J.value, (we) => (r(), m("option", {
                      key: we.key,
                      value: we.key
                    }, v(we.title), 9, dh))), 128))
                  ], 40, rh)
                ]),
                _: 1
              }),
              O.value && !ye.value.includes(O.value) ? (r(), he(Xe, {
                key: 0,
                class: "add-action",
                disabled: c.value,
                onClick: D[6] || (D[6] = (we) => me(O.value))
              }, {
                default: ve(() => [
                  j(je, { name: "plus" }),
                  Q(v(O.value.title), 1)
                ]),
                _: 1
              }, 8, ["disabled"])) : I("", !0)
            ])) : I("", !0),
            f("div", ch, [
              Pe.value ? I("", !0) : (r(), m(F, { key: 0 }, [
                (r(!0), m(F, null, de(M.value && S.value !== pe.value ? ye.value.filter((we) => we === O.value) : ye.value, (we) => (r(), he(Xe, {
                  class: "add-action",
                  key: we.key,
                  disabled: c.value,
                  onClick: (Ve) => me(we)
                }, {
                  default: ve(() => [
                    j(je, {
                      name: "plus",
                      size: 16
                    }),
                    Q(v(we.title), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"]))), 128)),
                f("button", {
                  type: "button",
                  class: "link advanced",
                  "aria-expanded": W.value,
                  onClick: D[7] || (D[7] = (we) => W.value = !W.value)
                }, v(X(l)("فیلترها و عملیات دیگر", "Filters and more actions")), 9, fh)
              ], 64))
            ]),
            (r(), he(Ds(se.value ? Wt : "div"), Qt(se.value ? { modelValue: !0, title: S.value.title } : {}, {
              "onUpdate:modelValue": D[13] || (D[13] = (we) => {
                we || te();
              })
            }), {
              default: ve(() => {
                var we;
                return [
                  se.value && h.value ? (r(), he(X(fl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: ve(() => [
                      Q(v(h.value), 1)
                    ]),
                    _: 1
                  })) : I("", !0),
                  $e(f("form", {
                    class: "action-form",
                    "data-method": S.value.method,
                    onSubmit: Ee(oe, ["prevent"])
                  }, [
                    f("div", mh, [
                      f("strong", null, v(S.value.title), 1),
                      f("span", null, v(S.value.method === "get" ? X(l)("مشاهده", "Read") : S.value.method === "delete" ? X(l)("حذف", "Delete") : S.value.method === "post" ? X(l)("ثبت یا اجرا", "Submit") : X(l)("ویرایش", "Edit")), 1)
                    ]),
                    $e(f("label", null, [
                      Q(v(X(l)("عملیات", "Action")), 1),
                      j(Ge, null, {
                        default: ve(() => [
                          f("select", {
                            value: i.value,
                            disabled: c.value,
                            onChange: D[8] || (D[8] = (Ve) => Y(a.value.find((Je) => Je.key === Ve.target.value)))
                          }, [
                            (r(!0), m(F, null, de(a.value, (Ve) => (r(), m("option", {
                              key: Ve.key,
                              value: Ve.key
                            }, v(Ve.title), 9, ph))), 128))
                          ], 40, hh)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [dl, W.value || !se.value && !Me.value && S.value === pe.value]
                    ]),
                    (r(), m("fieldset", {
                      key: i.value,
                      disabled: c.value,
                      class: "op-fields"
                    }, [
                      (r(!0), m(F, null, de(S.value.params.filter((Ve) => !L.value || !["pageNumber", "pageSize"].includes(Ve.name)), (Ve) => (r(), he(ra, {
                        key: Ve.name,
                        schema: Ve.schema,
                        doc: n.value,
                        field: Ve.name,
                        modelValue: s.value[Ve.name],
                        "onUpdate:modelValue": (Je) => s.value[Ve.name] = Je,
                        required: Ve.required,
                        path: S.value.path,
                        t: X(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      q.value ? (r(), he(Lf, {
                        key: 0,
                        modelValue: o.value,
                        "onUpdate:modelValue": D[9] || (D[9] = (Ve) => o.value = Ve),
                        t: X(l)
                      }, null, 8, ["modelValue", "t"])) : I("", !0),
                      K.value ? (r(), he(tv, {
                        key: 1,
                        modelValue: o.value,
                        "onUpdate:modelValue": D[10] || (D[10] = (Ve) => o.value = Ve),
                        t: X(l)
                      }, null, 8, ["modelValue", "t"])) : I("", !0),
                      (r(!0), m(F, null, de(K.value || q.value ? {} : S.value.schema.properties, (Ve, Je) => {
                        var El;
                        return $e((r(), he(ra, {
                          key: "b" + Je,
                          schema: Ve,
                          doc: n.value,
                          field: Je,
                          customer: S.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[Je],
                          "onUpdate:modelValue": (xo) => o.value[Je] = xo,
                          required: (El = S.value.schema.required) == null ? void 0 : El.includes(Je),
                          path: S.value.path,
                          t: X(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [dl, S.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(Je)]
                        ]);
                      }), 128)),
                      S.value.schema.type === "array" ? (r(), he(ra, {
                        key: 2,
                        schema: S.value.schema,
                        doc: n.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": D[11] || (D[11] = (Ve) => o.value = Ve),
                        path: S.value.path,
                        t: X(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : I("", !0),
                      S.value.binary || S.value.path === "/tickets/reply" ? (r(), he(ei, {
                        key: 3,
                        modelValue: g.value,
                        "onUpdate:modelValue": D[12] || (D[12] = (Ve) => g.value = Ve),
                        max: S.value.path === "/tickets/reply" ? 5 : 1,
                        limit: S.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: X(l)("پیوست خصوصی", "Private attachment"),
                        disabled: c.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : I("", !0)
                    ], 8, yh)),
                    S.value.method !== "get" ? (r(), m("small", gh, v(X(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : I("", !0),
                    j(Xe, {
                      disabled: q.value ? !o.value.userId : K.value && (!((we = o.value.items) != null && we.length) || o.value.items.some((Ve) => Ve.netPrice < 0 || !Ve.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice))),
                      class: "execute",
                      type: "submit",
                      tone: S.value.method === "delete" ? "danger" : "primary",
                      busy: c.value
                    }, {
                      default: ve(() => [
                        Q(v(c.value ? X(l)("در حال اجرا…", "Working…") : S.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, vh), [
                    [dl, W.value || e.module !== "identity" && (S.value.method !== "get" || !ue.value) && (S.value !== pe.value || !Me.value && !c.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && S.value === pe.value && Me.value && !W.value ? (r(), he(em, {
              key: 2,
              initial: d.value,
              base: _.value,
              t: X(l),
              write: X(R)
            }, null, 8, ["initial", "base", "t", "write"])) : Me.value && !u.value ? (r(), m(F, { key: 3 }, [
              L.value && Me.value.length ? (r(), m("small", bh, v(X(l)("جست‌وجو، فیلتر و مرتب‌سازی جدول روی همین صفحه انجام می‌شود.", "Table search, filters and sorting apply to this page.")), 1)) : I("", !0),
              le.value.length ? (r(), he(Al, {
                key: i.value + P.value,
                title: e.title,
                columns: le.value,
                rows: ge.value,
                "row-key": "_idx",
                onOpen: ae,
                views: ["table", "cards"],
                features: { actions: !0, filters: !0, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !L.value, size: !L.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: X(l)("fa", "en")
              }, {
                actions: ve(({ row: we }) => [
                  z.value ? (r(), he(wt, {
                    key: 0,
                    icon: "pencil",
                    label: X(l)("ویرایش", "Edit"),
                    disabled: c.value,
                    onClick: (Ve) => me(z.value, Me.value[we._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : I("", !0),
                  j(wt, {
                    icon: "eye",
                    label: X(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (Ve) => ae(we)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : Me.value.length ? (r(), he(Ia, {
                key: 2,
                value: Me.value,
                t: X(l)
              }, null, 8, ["value", "t"])) : (r(), he(X(Za), {
                key: 3,
                title: X(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              L.value ? (r(), m("div", kh, [
                f("div", wh, [
                  S.value.params.some((we) => we.name === "pageSize") ? (r(), m("label", Ch, [
                    Q(v(X(l)("ردیف", "Rows")) + " ", 1),
                    j(Ge, null, {
                      default: ve(() => [
                        $e(f("select", {
                          "onUpdate:modelValue": D[14] || (D[14] = (we) => s.value.pageSize = we),
                          disabled: c.value,
                          onChange: D[15] || (D[15] = (we) => fe(1 - P.value))
                        }, [
                          (r(), m(F, null, de([10, 20, 50, 100], (we) => f("option", {
                            key: we,
                            value: we
                          }, v(we.toLocaleString(X(l)("fa", "en"))), 9, Sh)), 64))
                        ], 40, $h), [
                          [
                            _e,
                            s.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : I("", !0),
                  f("span", xh, v(X(l)("صفحهٔ ", "Page ")) + v(P.value.toLocaleString(X(l)("fa", "en"))), 1),
                  P.value > 1 || ne.value ? (r(), he(X(ln), {
                    key: 1,
                    "model-value": P.value,
                    locale: X(l)("fa", "en"),
                    total: Math.max(P.value + +!!ne.value, Math.ceil((((re = d.value) == null ? void 0 : re.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": D[16] || (D[16] = (we) => !c.value && fe(we - P.value))
                  }, null, 8, ["model-value", "locale", "total"])) : I("", !0)
                ])
              ])) : I("", !0)
            ], 64)) : I("", !0),
            Ce.value.length ? (r(), m("div", Vh, [
              (r(!0), m(F, null, de(Ce.value, (we) => (r(), m("button", {
                class: "link",
                onClick: (Ve) => De(we)
              }, v(we[4]), 9, Ih))), 256))
            ])) : I("", !0),
            (G = d.value) != null && G.token || (H = d.value) != null && H.activationKey ? (r(), m("p", Ph, v(X(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : I("", !0),
            e.module === "customer" && ((T = ue.value) != null && T.id) && ((xe = S.value.resource) != null && xe.endsWith("Customer")) && S.value.method === "get" ? (r(), he(rm, {
              key: ue.value.id,
              customer: ue.value,
              write: X(R),
              t: X(l),
              onReload: x
            }, null, 8, ["customer", "write", "t"])) : I("", !0),
            ue.value && S.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(ue.value.items) || e.module === "payment" && ue.value.amount != null) ? (r(), he(pv, {
              key: 7,
              record: ue.value,
              module: e.module,
              t: X(l)
            }, null, 8, ["record", "module", "t"])) : ue.value && ["customer", "referral", "discount"].includes(e.module) ? (r(), he(Sv, {
              key: 8,
              record: ue.value,
              types: Qe.value,
              module: e.module,
              t: X(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || W.value) && (u.value != null || !Me.value && d.value != null) ? (r(), he(Ia, {
              key: 9,
              value: u.value ?? d.value,
              t: X(l)
            }, null, 8, ["value", "t"])) : I("", !0),
            (et = d.value) != null && et.ticket ? (r(!0), m(F, { key: 10 }, de(d.value.messages, (we) => (r(), m(F, null, [
              (r(!0), m(F, null, de(X(go)(we), (Ve, Je) => (r(), m("a", {
                key: Ve,
                href: _.value + "/tickets/download?id=" + encodeURIComponent(d.value.ticket.id) + "&file=" + encodeURIComponent(Ve.slice(6)),
                download: ""
              }, v(X(l)("دریافت پیوست", "Download attachment")) + " · " + v(we.authorName) + " · " + v(Je + 1), 9, Th))), 128))
            ], 64))), 256)) : I("", !0),
            ue.value ? (r(), m("div", Uh, [
              (r(!0), m(F, null, de(C.value, (we) => (r(), m("button", {
                key: we.key,
                disabled: c.value,
                onClick: (Ve) => me(we, ue.value)
              }, v(we.title), 9, Ah))), 128))
            ])) : I("", !0)
          ], 64)) : I("", !0)
        ], 64)) : I("", !0)
      ], 40, eh);
    };
  }
};
function vt(e, t, l, n, a) {
  return (i) => () => be(Eh, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const Oh = vt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), Mh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Oh
}, Symbol.toStringTag, { value: "Module" })), Rh = ["id"], Nh = { class: "place-actions" }, jh = { key: 1 }, qh = { key: 1 }, ti = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = V([]), n = V([]), a = V(!1), i = V(""), s = V(""), o = V({}), d = V(!1), u = V(!1), c = ie(() => l.value.map(zi)), h = ie(() => t[e.depth]), p = ie(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function y(U, R = "GET", S) {
      const N = await fetch("/v1/api/" + U, { method: R, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: S && JSON.stringify(S) });
      if (!N.ok) throw Error(N.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return R === "GET" ? N.json() : null;
    }
    let g;
    async function k() {
      g == null || g.abort();
      const U = g = new AbortController(), R = e.depth;
      a.value = !0, i.value = "";
      try {
        const [S, N] = await Promise.all([Pa(t[R].api, U.signal), R ? Pa(t[R - 1].api, U.signal) : []]);
        if (U.signal.aborted) return;
        n.value = S.map((q) => ({ ...q, parent: zi(q.province || q.country || {}).label })), l.value = N;
      } catch {
        U.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        U === g && (a.value = !1);
      }
    }
    function $(U = {}, R = !1) {
      var S, N;
      i.value = s.value = "", o.value = { ...U, parentId: ((S = U.province) == null ? void 0 : S.id) || ((N = U.country) == null ? void 0 : N.id) }, u.value = R, d.value = !0;
    }
    async function b() {
      var W, se;
      if (a.value) return;
      const { id: U, name: R } = o.value;
      if (!(R != null && R.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: S, code: N } = h.value, q = l.value.find((pe) => pe.id === o.value.parentId);
      if (e.depth && !q && !u.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const K = { name: R.trim(), countryId: e.depth === 1 ? q == null ? void 0 : q.id : (W = q == null ? void 0 : q.country) == null ? void 0 : W.id, provinceId: e.depth === 2 ? q == null ? void 0 : q.id : void 0 };
      N && (K[N] = ((se = o.value[N]) == null ? void 0 : se.trim()) || null), a.value = !0;
      try {
        await y(S + (U ? "/" + U : ""), u.value ? "DELETE" : U ? "PUT" : "POST", u.value ? void 0 : K), d.value = !1, s.value = u.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (pe) {
        i.value = pe.message;
        return;
      } finally {
        a.value = !1;
      }
      await k();
    }
    return (U, R) => (r(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: R[8] || (R[8] = Ee((S) => S.target.open && k(), ["self"]))
    }, [
      f("summary", null, v(h.value.title), 1),
      d.value ? I("", !0) : (r(), he(Il, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: R[0] || (R[0] = (S) => i.value = "")
      }, null, 8, ["message"])),
      j(Il, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: R[1] || (R[1] = (S) => s.value = "")
      }, null, 8, ["message"]),
      (r(), he(Al, {
        "action-width": 170,
        key: e.depth,
        title: h.value.title,
        rows: n.value,
        columns: p.value,
        "row-key": "id",
        locale: e.t("fa", "en"),
        views: ["table", "cards"],
        features: { actions: !0, filters: !0, density: !0, persist: !0 },
        "storage-key": "places-" + e.depth,
        "aria-busy": a.value
      }, {
        toolbar: ve(() => [
          j(Xe, {
            class: "add-action",
            disabled: a.value,
            onClick: R[2] || (R[2] = (S) => $())
          }, {
            default: ve(() => [
              Q(v(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: ve(({ row: S }) => [
          f("div", Nh, [
            j(wt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (N) => $(S)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(wt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (N) => $(S, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      j(Wt, {
        modelValue: d.value,
        "onUpdate:modelValue": [
          R[6] || (R[6] = (S) => d.value = S),
          R[7] || (R[7] = (S) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: ve(() => [
          f("form", {
            onSubmit: Ee(b, ["prevent"])
          }, [
            i.value ? (r(), he(X(fl), {
              key: 0,
              tone: "danger"
            }, {
              default: ve(() => [
                Q(v(i.value), 1)
              ]),
              _: 1
            })) : I("", !0),
            u.value ? (r(), m("p", jh, v(o.value.name) + " · " + v(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (r(), m(F, { key: 2 }, [
              j(He, {
                modelValue: o.value.name,
                "onUpdate:modelValue": R[3] || (R[3] = (S) => o.value.name = S),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (r(), he(At, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": R[4] || (R[4] = (S) => o.value.parentId = S),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : I("", !0),
              e.depth && o.value.id ? (r(), m("small", qh, v(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : I("", !0),
              h.value.code ? (r(), he(He, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": R[5] || (R[5] = (S) => o.value[h.value.code] = S),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : I("", !0)
            ], 64)),
            j(Xe, {
              type: "submit",
              tone: u.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: ve(() => [
                Q(v(u.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, Rh));
  }
}, Dh = (e) => () => be(ti, { t: e, depth: 2, anchor: "cities" }), Lh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dh
}, Symbol.toStringTag, { value: "Module" })), Fh = vt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Bh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Fh
}, Symbol.toStringTag, { value: "Module" })), zh = { class: "library" }, Hh = ["data-bytes"], Wh = { dir: "ltr" }, Kh = ["max", "value", "aria-label"], Jh = {
  key: 0,
  class: "resume-media"
}, Gh = ["max", "value", "aria-label"], Xh = ["disabled"], Yh = ["disabled"], Qh = ["disabled"], Zh = {
  key: 2,
  class: "file-actions"
}, _h = ["disabled"], ep = ["disabled"], tp = ["disabled"], lp = ["disabled", "aria-pressed"], np = ["disabled"], ap = { key: 0 }, ip = { key: 1 }, sp = { value: "" }, op = {
  key: 3,
  role: "alert"
}, up = ["disabled"], rp = ["aria-label"], dp = ["aria-pressed", "disabled", "onClick"], cp = { value: "" }, fp = ["disabled"], vp = {
  key: 4,
  role: "alert"
}, mp = { role: "status" }, hp = { class: "media-cards" }, pp = ["aria-pressed", "onClick"], yp = { key: 0 }, gp = ["src", "alt"], bp = { key: 2 }, kp = { key: 5 }, wp = {
  key: 6,
  class: "pair"
}, Cp = ["disabled"], $p = ["disabled"], Sp = ["src", "alt"], xp = ["href"], Vp = {
  key: 1,
  role: "alert"
}, Ip = ["disabled"], Pp = ["disabled"], wo = /* @__PURE__ */ Ul({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = V([]), a = V([]), i = V(0), s = V(0), o = V(0), d = V(0), u = V(""), c = V(""), h = V(!1), p = V(!1), y = V(""), g = V(""), k = V(!1), $ = V(), b = V(), U = V(""), R = V(!!e.picker), S = (ge) => "/media/library/" + ge;
    function N(ge) {
      return ge < 1024 ? ge.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        ge >= 1073741824 ? ge / 1073741824 : ge >= 1048576 ? ge / 1048576 : ge / 1024
      ) + (ge >= 1073741824 ? " GiB" : ge >= 1048576 ? " MiB" : " KiB");
    }
    async function q(ge, le = "GET", _) {
      const C = await fetch("/api/v1/media" + ge, {
        method: le,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": _ instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: _,
        cache: "no-store"
      });
      if (!C.ok) throw C.status;
      if (C.status !== 204) return C.json();
    }
    async function K(ge) {
      if (!p.value) {
        p.value = !0, y.value = "", g.value = "";
        try {
          await ge();
        } catch (le) {
          const _ = {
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
          y.value = _[Number(le)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    const W = V([]), se = V(!1), pe = V(""), ye = V(""), J = V(!1), M = ie(() => Array.from(new Set(a.value.flatMap((ge) => ge.split("/").map((le, _, C) => C.slice(0, _ + 1).join("/")))))), z = ie(() => M.value.filter((ge) => ge.split("/").slice(0, -1).join("/") === c.value)), O = ie(() => c.value ? c.value.split("/").map((ge, le, _) => _.slice(0, le + 1).join("/")) : []);
    function B(ge) {
      c.value = U.value = ge, u.value = "", h.value = !1, K(() => x());
    }
    function me(ge) {
      if (e.picker) return l("pick", ge.id);
      if (!se.value) return Me(ge);
      W.value = W.value.includes(ge) ? W.value.filter((le) => le !== ge) : [...W.value, ge];
    }
    function w(ge) {
      y.value = "", pe.value = ge, ye.value = ge === "rename" ? c.value : ge === "create" && c.value ? c.value + "/" : "", J.value = !0;
    }
    function A() {
      K(async () => {
        const ge = pe.value === "move";
        await q("?organize=1", "POST", JSON.stringify({
          action: pe.value,
          source: ge || pe.value === "create" ? "" : c.value,
          destination: ye.value.trim(),
          files: ge ? W.value.map(({ id: le, revision: _ }) => ({ id: le, revision: _ })) : []
        })), c.value = U.value = pe.value === "remove" ? O.value.at(-2) || "" : ye.value.trim(), J.value = se.value = !1, u.value = "", h.value = !1, await x(), g.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function x(ge = 0) {
      const le = await q(
        "?" + new URLSearchParams({
          q: u.value,
          folder: c.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(ge)
        })
      );
      W.value = [], n.value = le.files, a.value = le.folders, i.value = le.used, s.value = le.quota, o.value = le.total, d.value = ge;
    }
    const te = V(), Ce = V(0);
    let Oe = "";
    function De() {
      location.hash === "#library" && !e.picker && K(() => x());
    }
    yt(() => window.addEventListener("hashchange", De)), Mt(() => window.removeEventListener("hashchange", De)), yt(() => K(async () => {
      await x();
      try {
        const ge = await _a(e.picker);
        Oe = ge.key, te.value = ge.pending;
      } catch {
        Oe = "";
      }
    }));
    function Le() {
      K(async () => {
        await On(Oe, te.value, q, () => {
        }, !0), te.value = void 0, b.value = void 0;
      });
    }
    function Ue() {
      var le;
      const ge = ((le = te.value) == null ? void 0 : le.file) || b.value;
      ge && K(async () => {
        var P;
        const _ = ((P = te.value) == null ? void 0 : P.params) || { name: ge.name, imageOnly: String(!!e.picker), public: String(R.value), folder: U.value };
        if (!te.value && Oe && ge.size > 0 && ge.size <= 67108864 && crypto.randomUUID)
          try {
            te.value = await Ef(Oe, ge, _);
          } catch {
            Oe = "";
          }
        const C = te.value ? await On(Oe, te.value, q, (L) => Ce.value = L) : await En(() => q("?" + new URLSearchParams(_), "POST", ge));
        te.value = void 0, U.value = _.folder, u.value = "", c.value = U.value, h.value = !1, b.value = void 0, await x(), g.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + C.name, e.picker && C.thumbnail && l("pick", C.id);
      });
    }
    function Me(ge) {
      y.value = "", $.value = { ...ge }, k.value = !0;
    }
    async function Qe(ge = !1) {
      const le = $.value;
      ge && !await Ot(e.t("فایل حذف شود؟ ", "Delete file? ") + le.name) || K(async () => {
        await q(
          "/" + le.id,
          ge ? "DELETE" : "PUT",
          JSON.stringify({
            name: le.name,
            folder: le.folder,
            public: le.public,
            alt: le.alt,
            revision: le.revision
          })
        ), k.value = !1, await x(), g.value = e.t("انجام شد.", "Done.");
      });
    }
    return (ge, le) => (r(), m("div", zh, [
      f("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        f("strong", null, v(e.t("فضای مصرف‌شده", "Storage used")), 1),
        f("span", null, v((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        f("bdi", Wh, v(N(i.value)) + " / " + v(N(s.value)), 1),
        f("small", null, v(i.value.toLocaleString(e.t("fa", "en"))) + " " + v(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        f("progress", {
          class: Ye({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, Kh)
      ], 8, Hh),
      te.value ? (r(), m("div", Jh, [
        f("bdi", null, v(te.value.file.name), 1),
        f("span", null, v(te.value.params.folder || e.t("ریشه", "Root")) + " · " + v(te.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        f("progress", {
          max: te.value.file.size,
          value: Ce.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, Gh),
        f("button", {
          disabled: p.value,
          onClick: Ue
        }, v(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, Xh),
        f("button", {
          disabled: p.value,
          onClick: Le
        }, v(e.t("لغو", "Cancel")), 9, Yh)
      ])) : (r(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Ee(Ue, ["prevent"])
      }, [
        j(ei, {
          modelValue: b.value,
          "onUpdate:modelValue": le[0] || (le[0] = (_) => b.value = _),
          disabled: p.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        j(He, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: U.value,
          "onUpdate:modelValue": le[1] || (le[1] = (_) => U.value = _),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? I("", !0) : (r(), he(_t, {
          key: 0,
          kind: "switch",
          modelValue: R.value,
          "onUpdate:modelValue": le[2] || (le[2] = (_) => R.value = _)
        }, {
          default: ve(() => [
            Q(v(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        f("button", {
          class: "add-action",
          disabled: p.value || !b.value
        }, v(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Qh)
      ], 32)),
      f("small", null, v(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? I("", !0) : (r(), m("div", Zh, [
        f("button", {
          class: "add-action",
          disabled: p.value,
          onClick: le[3] || (le[3] = (_) => w("create"))
        }, v(e.t("پوشهٔ جدید", "New folder")), 9, _h),
        c.value ? (r(), m("button", {
          key: 0,
          disabled: p.value,
          onClick: le[4] || (le[4] = (_) => w("rename"))
        }, v(e.t("تغییر مسیر پوشه", "Rename folder")), 9, ep)) : I("", !0),
        c.value && !z.value.length && !o.value ? (r(), m("button", {
          key: 1,
          disabled: p.value,
          onClick: le[5] || (le[5] = (_) => w("remove"))
        }, v(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, tp)) : I("", !0),
        f("button", {
          disabled: p.value,
          "aria-pressed": se.value,
          onClick: le[6] || (le[6] = (_) => {
            se.value = !se.value, W.value = [];
          })
        }, v(se.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, lp),
        W.value.length ? (r(), m("button", {
          key: 2,
          disabled: p.value,
          onClick: le[7] || (le[7] = (_) => w("move"))
        }, v(e.t("انتقال", "Move")) + " · " + v(W.value.length.toLocaleString(e.t("fa", "en"))), 9, np)) : I("", !0)
      ])),
      j(Wt, {
        modelValue: J.value,
        "onUpdate:modelValue": le[10] || (le[10] = (_) => J.value = _),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: ve(() => [
          f("form", {
            class: "staff-card-form",
            onSubmit: Ee(A, ["prevent"])
          }, [
            pe.value === "remove" ? (r(), m("p", ap, [
              Q(v(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              f("bdi", null, v(c.value), 1)
            ])) : pe.value === "move" ? (r(), m("label", ip, [
              Q(v(e.t("مقصد", "Destination")), 1),
              j(Ge, null, {
                default: ve(() => [
                  $e(f("select", {
                    "onUpdate:modelValue": le[8] || (le[8] = (_) => ye.value = _),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    f("option", sp, v(e.t("ریشه", "Root")), 1),
                    (r(!0), m(F, null, de(M.value, (_) => (r(), m("option", { key: _ }, v(_), 1))), 128))
                  ], 512), [
                    [_e, ye.value]
                  ])
                ]),
                _: 1
              })
            ])) : (r(), he(He, {
              key: 2,
              modelValue: ye.value,
              "onUpdate:modelValue": le[9] || (le[9] = (_) => ye.value = _),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            y.value ? (r(), m("p", op, v(y.value), 1)) : I("", !0),
            f("button", { disabled: p.value }, v(pe.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, up)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (r(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (r(!0), m(F, null, de(["", ...O.value, ...z.value], (_) => (r(), m("button", {
          type: "button",
          "aria-pressed": c.value === _,
          disabled: p.value,
          onClick: (C) => B(_)
        }, [
          j(je, {
            name: "folder-open",
            size: 17
          }),
          Q(v(_.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, dp))), 256))
      ], 8, rp)) : I("", !0),
      f("form", {
        class: "media-tools media-search",
        onSubmit: le[15] || (le[15] = Ee((_) => K(() => x()), ["prevent"]))
      }, [
        j(He, {
          modelValue: u.value,
          "onUpdate:modelValue": le[11] || (le[11] = (_) => u.value = _),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        f("label", null, [
          Q(v(e.t("پوشه", "Folder")), 1),
          j(Ge, null, {
            default: ve(() => [
              $e(f("select", {
                "onUpdate:modelValue": le[12] || (le[12] = (_) => c.value = _),
                onChange: le[13] || (le[13] = (_) => B(c.value))
              }, [
                f("option", cp, v(e.t("همه", "All")), 1),
                (r(!0), m(F, null, de(M.value, (_) => (r(), m("option", { key: _ }, v(_), 1))), 128))
              ], 544), [
                [_e, c.value]
              ])
            ]),
            _: 1
          })
        ]),
        j(_t, {
          modelValue: h.value,
          "onUpdate:modelValue": le[14] || (le[14] = (_) => h.value = _)
        }, {
          default: ve(() => [
            Q(v(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        f("button", { disabled: p.value }, v(e.t("جست‌وجو در رسانه", "Find media")), 9, fp)
      ], 32),
      y.value && !k.value && !J.value ? (r(), m("p", vp, v(y.value), 1)) : I("", !0),
      f("p", mp, v(p.value ? e.t("در حال پردازش…", "Working…") : g.value), 1),
      f("div", hp, [
        (r(!0), m(F, null, de(n.value, (_) => (r(), m("button", {
          key: _.id,
          type: "button",
          class: "asset",
          "aria-pressed": se.value ? W.value.includes(_) : void 0,
          onClick: (C) => me(_)
        }, [
          se.value ? (r(), m("span", yp, v(W.value.includes(_) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : I("", !0),
          _.thumbnail ? (r(), m("img", {
            key: 1,
            src: S(_.id) + "?thumb=1",
            alt: _.alt,
            loading: "lazy"
          }, null, 8, gp)) : (r(), m("bdi", bp, v(_.mime), 1)),
          le[25] || (le[25] = Q()),
          f("bdi", null, v(_.name), 1),
          f("small", null, v(_.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + v(N(_.size + _.thumbnail)) + " · " + v(_.references) + " " + v(e.t("ارجاع", "links")), 1)
        ], 8, pp))), 128))
      ]),
      !o.value && !p.value ? (r(), m("p", kp, v(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : I("", !0),
      o.value > 30 ? (r(), m("div", wp, [
        f("button", {
          type: "button",
          disabled: !d.value,
          onClick: le[16] || (le[16] = (_) => K(() => x(d.value - 30)))
        }, v(e.t("قبلی", "Previous")), 9, Cp),
        f("button", {
          type: "button",
          disabled: d.value + 30 >= o.value,
          onClick: le[17] || (le[17] = (_) => K(() => x(d.value + 30)))
        }, v(e.t("بعدی", "Next")), 9, $p)
      ])) : I("", !0),
      j(Wt, {
        modelValue: k.value,
        "onUpdate:modelValue": le[24] || (le[24] = (_) => k.value = _),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: ve(() => [
          $.value ? (r(), m("form", {
            key: 0,
            onSubmit: le[23] || (le[23] = Ee((_) => Qe(), ["prevent"]))
          }, [
            f("bdi", null, v($.value.id), 1),
            $.value.thumbnail ? (r(), m("img", {
              key: 0,
              src: S($.value.id) + "?thumb=1",
              alt: $.value.alt
            }, null, 8, Sp)) : I("", !0),
            j(He, {
              required: "",
              modelValue: $.value.name,
              "onUpdate:modelValue": le[18] || (le[18] = (_) => $.value.name = _),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            j(He, {
              modelValue: $.value.folder,
              "onUpdate:modelValue": le[19] || (le[19] = (_) => $.value.folder = _),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            j(He, {
              modelValue: $.value.alt,
              "onUpdate:modelValue": le[20] || (le[20] = (_) => $.value.alt = _),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            j(_t, {
              modelValue: $.value.public,
              "onUpdate:modelValue": le[21] || (le[21] = (_) => $.value.public = _),
              disabled: !!$.value.references
            }, {
              default: ve(() => [
                Q(v(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            f("a", {
              href: S($.value.id) + "?download=1"
            }, v(e.t("دریافت فایل", "Download")), 9, xp),
            y.value ? (r(), m("p", Vp, v(y.value), 1)) : I("", !0),
            f("button", { disabled: p.value }, v(e.t("ذخیرهٔ فایل", "Save file")), 9, Ip),
            f("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!$.value.references,
              onClick: le[22] || (le[22] = (_) => Qe(!0))
            }, v(e.t("حذف فایل", "Delete file")), 9, Pp)
          ], 32)) : I("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Mn = /* @__PURE__ */ Ul({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = V(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (r(), m(F, { key: 0 }, [
      f("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, v(e.label), 1),
      (r(), he(bu, { to: "body" }, [
        j(Wt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: ve(() => [
            l.value ? (r(), he(wo, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                n("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : I("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : I("", !0);
  }
}), Tp = ["id"], Up = ["aria-pressed", "onClick"], Ap = { class: "pub-grid" }, Ep = ["placeholder", "aria-label"], Op = { class: "pub-line" }, Mp = { key: 0 }, Rp = ["onClick", "aria-pressed"], Np = ["title"], jp = {
  key: 0,
  "aria-hidden": "true"
}, qp = ["value"], Dp = { key: 0 }, Lp = { key: 0 }, Fp = { class: "pub-line" }, Bp = ["aria-label"], zp = {
  key: 0,
  class: "pub-check"
}, Hp = ["onUpdate:modelValue"], Wp = ["value"], Kp = { class: "pub-line" }, Jp = ["src"], Gp = ["onClick"], Xp = { key: 6 }, Yp = { class: "pub-line" }, Qp = ["onUpdate:modelValue", "aria-label"], Zp = { class: "pub-check" }, _p = ["disabled"], ey = ["href"], ty = ["disabled"], ly = {
  role: "status",
  "aria-live": "polite"
}, Co = /* @__PURE__ */ Ul({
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
    }, i = V([]), s = V([]), o = V([]), d = V([]), u = V({}), c = V("page"), h = V("header"), p = V(!1), y = V(""), g = V(""), k = V(""), $ = V(""), b = V({}), U = V({}), R = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function S(w) {
      const A = w ? { ...i.value.find((x) => x.id === w.id) || w } : t ? {
        location: h.value,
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
        ...A
      }, $.value = (A.tags || []).join("، ");
      for (const x of Object.keys(R)) {
        const te = A[x] ? new Date(A[x]) : null, Ce = te ? new Date(te.getTime() - te.getTimezoneOffset() * 6e4).toISOString() : "";
        b.value[x] = Ce.slice(0, 10), U.value[x] = Ce.slice(11, 16) || "00:00";
      }
    }
    S();
    async function N(w, A = "GET", x) {
      const te = await fetch(w, {
        method: A,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: x ? JSON.stringify(x) : void 0
      });
      if (!te.ok)
        throw new Error(
          te.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : te.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return te.status === 204 ? null : te.json();
    }
    async function q(w) {
      if (!p.value) {
        p.value = !0, y.value = "";
        try {
          await w();
        } catch (A) {
          y.value = A.message;
        } finally {
          p.value = !1;
        }
      }
    }
    async function K() {
      const [w, A, x] = await Promise.all([
        N(l),
        N("/api/v1/catalog/taxonomy"),
        t ? N("/api/v1/content") : null
      ]);
      i.value = w, o.value = A.terms, s.value = x || w, await W();
    }
    async function W() {
      const w = await N(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(k.value)
      ), A = d.value.filter(
        (x) => {
          var te;
          return u.value.target === x.id || ((te = u.value.products) == null ? void 0 : te.includes(x.id));
        }
      );
      d.value = [
        ...new Map([...A, ...w].map((x) => [x.id, x])).values()
      ];
    }
    function se(w) {
      t ? h.value = w : c.value = w, g.value = "", y.value = "", S();
    }
    const pe = ie(
      () => i.value.filter(
        (w) => t ? w.location === h.value : w.kind === c.value
      )
    );
    function ye(w, A) {
      const x = [w.title || w.name];
      let te = w.parent;
      for (; te && x.length < 10; ) {
        const Ce = A.find((Oe) => Oe.id === te);
        if (!Ce) break;
        x.unshift(Ce.title || Ce.name), te = Ce.parent;
      }
      return x.join(" / ");
    }
    const J = ie(() => {
      const w = t ? pe.value : i.value.filter((De) => De.kind === "category"), A = /* @__PURE__ */ new Map(), x = new Set(w.map((De) => De.id));
      for (const De of w) {
        const Le = x.has(De.parent) ? De.parent : "";
        A.has(Le) || A.set(Le, []), A.get(Le).push(De);
      }
      const te = [], Ce = /* @__PURE__ */ new Set();
      function Oe(De, Le, Ue) {
        for (const Me of (A.get(De) || []).sort((Qe, ge) => Qe.position - ge.position || Qe.title.localeCompare(ge.title, "fa"))) {
          if (Ce.has(Me.id)) continue;
          Ce.add(Me.id);
          const Qe = Ue || Me.id === u.value.id;
          te.push({ ...Me, depth: Le, omit: Qe, label: ye(Me, w), branch: A.has(Me.id) }), Oe(Me.id, Le + 1, Qe);
        }
      }
      return Oe("", 0, !1), te;
    }), M = ie(() => J.value.filter((w) => !w.omit)), z = ie(() => (t || c.value === "category" ? J.value : pe.value.map((A) => ({ ...A, label: ye(A, i.value), depth: 0 }))).filter((A) => pt(A.label).includes(pt(g.value))));
    function O(w) {
      const A = w === "product" ? d.value : w === "brand" || w === "category" ? o.value.filter((te) => te.kind === w) : s.value.filter(
        (te) => te.kind === (w === "topic" ? "category" : w)
      ), x = A.map((te) => ({ value: te.id, label: ye(te, A) }));
      if (w === "product")
        for (const te of t ? [u.value.target] : u.value.products || [])
          te && !x.some((Ce) => Ce.value === te) && x.push({
            value: te,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + te.slice(0, 8)
          });
      return x;
    }
    async function B(w = !1) {
      if (!w && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        y.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const A = { ...u.value };
      delete A.label, !(w && !await Ot(e.t("این مورد حذف شود؟", "Delete this entry?"))) && q(async () => {
        if (!t) {
          A.tags = $.value.split(/[,،]/).map((x) => x.trim()).filter(Boolean);
          for (const x of Object.keys(R))
            A[x] = b.value[x] ? (/* @__PURE__ */ new Date(
              b.value[x] + "T" + (U.value[x] || "00:00")
            )).toISOString() : null;
        }
        await N(
          l + (A.id ? "/" + A.id : ""),
          w ? "DELETE" : A.id ? "PUT" : "POST",
          w ? { revision: A.revision } : A
        ), S(), await K(), y.value = w ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function me(w) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[w.kind] + "/" + encodeURIComponent(w.slug);
    }
    return (w, A) => (r(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: A[25] || (A[25] = Ee((x) => x.target.open && q(K), ["self"]))
    }, [
      f("summary", null, v(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      f("nav", null, [
        (r(!0), m(F, null, de(t ? a : n, (x, te) => (r(), m("button", {
          "aria-pressed": te === (t ? h.value : c.value),
          onClick: (Ce) => se(String(te))
        }, v(x), 9, Up))), 256))
      ]),
      f("div", Ap, [
        f("div", null, [
          $e(f("input", {
            type: "search",
            "onUpdate:modelValue": A[0] || (A[0] = (x) => g.value = x),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, Ep), [
            [Re, g.value]
          ]),
          f("div", Op, [
            f("button", {
              class: "link",
              onClick: A[1] || (A[1] = (x) => S())
            }, v(e.t("＋ مورد جدید", "New entry")), 1),
            f("button", {
              class: "link",
              onClick: A[2] || (A[2] = (x) => q(K))
            }, v(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !z.value.length && !p.value ? (r(), m("p", Mp, v(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : I("", !0),
          f("ul", null, [
            (r(!0), m(F, null, de(z.value, (x) => (r(), m("li", {
              key: x.id,
              class: Ye({ child: x.depth }),
              style: Yt({ paddingInlineStart: Math.min(x.depth, 5) * 14 + "px" })
            }, [
              f("button", {
                type: "button",
                class: "link",
                onClick: (te) => S(x),
                "aria-pressed": u.value.id === x.id
              }, [
                f("bdi", {
                  title: x.label
                }, [
                  x.depth ? (r(), m("span", jp, "↳ ")) : I("", !0),
                  Q(v(x.depth && !g.value ? x.title : x.label), 1)
                ], 8, Np),
                f("small", null, v(x.published ? x.start && Date.parse(x.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : x.end && Date.parse(x.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, Rp)
            ], 6))), 128))
          ])
        ]),
        (r(), m("form", {
          onSubmit: A[24] || (A[24] = Ee((x) => B(), ["prevent"])),
          key: u.value.id || c.value + h.value
        }, [
          f("label", null, [
            Q(v(e.t("عنوان", "Title")), 1),
            $e(f("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": A[3] || (A[3] = (x) => u.value.title = x),
              dir: "auto"
            }, null, 512), [
              [Re, u.value.title]
            ])
          ]),
          t ? (r(), m(F, { key: 0 }, [
            f("label", null, [
              Q(v(e.t("نوع مقصد", "Destination type")), 1),
              j(Ge, null, {
                default: ve(() => [
                  $e(f("select", {
                    name: "destination",
                    "onUpdate:modelValue": A[4] || (A[4] = (x) => u.value.kind = x),
                    onChange: A[5] || (A[5] = (x) => {
                      u.value.target = "", u.value.auto = !1;
                    })
                  }, [
                    (r(), m(F, null, de(n, (x, te) => f("option", { value: te }, v(x), 9, qp)), 64))
                  ], 544), [
                    [_e, u.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            u.value.kind === "link" ? (r(), m("label", Dp, [
              Q(v(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              $e(f("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": A[6] || (A[6] = (x) => u.value.target = x),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Re, u.value.target]
              ])
            ])) : I("", !0)
          ], 64)) : (r(), m(F, { key: 1 }, [
            f("label", null, [
              Q(v(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              $e(f("input", {
                name: "slug",
                "onUpdate:modelValue": A[7] || (A[7] = (x) => u.value.slug = x),
                dir: "auto"
              }, null, 512), [
                [Re, u.value.slug]
              ])
            ]),
            c.value === "banner" ? (r(), m("label", Lp, [
              Q(v(e.t("پیوند بنر", "Banner URL")), 1),
              $e(f("input", {
                dir: "ltr",
                "onUpdate:modelValue": A[8] || (A[8] = (x) => u.value.link = x)
              }, null, 512), [
                [Re, u.value.link]
              ])
            ])) : (r(), m(F, { key: 1 }, [
              f("label", null, [
                Q(v(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                $e(f("textarea", {
                  "onUpdate:modelValue": A[9] || (A[9] = (x) => u.value.summary = x),
                  rows: "2"
                }, null, 512), [
                  [Re, u.value.summary]
                ])
              ]),
              f("label", null, [
                Q(v(e.t("متن", "Body")), 1),
                $e(f("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": A[10] || (A[10] = (x) => u.value.body = x),
                  rows: "6"
                }, null, 512), [
                  [Re, u.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (r(), m(F, { key: 2 }, [
              f("label", null, [
                Q(v(e.t("نویسنده", "Author")), 1),
                $e(f("input", {
                  "onUpdate:modelValue": A[11] || (A[11] = (x) => u.value.author = x)
                }, null, 512), [
                  [Re, u.value.author]
                ])
              ]),
              f("label", null, [
                Q(v(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                $e(f("input", {
                  "onUpdate:modelValue": A[12] || (A[12] = (x) => $.value = x)
                }, null, 512), [
                  [Re, $.value]
                ])
              ])
            ], 64)) : I("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (r(), he(At, {
            key: 2,
            searchable: "",
            modelValue: u.value.parent,
            "onUpdate:modelValue": A[13] || (A[13] = (x) => u.value.parent = x),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...M.value.map((x) => ({ label: x.label, value: x.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : I("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (r(), m(F, { key: 3 }, [
            f("div", Fp, [
              $e(f("input", {
                "onUpdate:modelValue": A[14] || (A[14] = (x) => k.value = x),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: A[15] || (A[15] = Ht(Ee((x) => q(W), ["prevent"]), ["enter"]))
              }, null, 40, Bp), [
                [Re, k.value]
              ]),
              f("button", {
                type: "button",
                class: "link",
                onClick: A[16] || (A[16] = (x) => q(W))
              }, v(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? I("", !0) : (r(), he(At, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": A[17] || (A[17] = (x) => u.value.products = x),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: O("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : I("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (r(), m(F, { key: 4 }, [
            j(At, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: u.value.target,
              "onUpdate:modelValue": A[18] || (A[18] = (x) => u.value.target = x),
              options: O(u.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(u.value.kind) ? (r(), m("label", zp, [
              $e(f("input", {
                type: "checkbox",
                "onUpdate:modelValue": A[19] || (A[19] = (x) => u.value.auto = x)
              }, null, 512), [
                [Tn, u.value.auto]
              ]),
              Q(v(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : I("", !0)
          ], 64)) : I("", !0),
          !t && c.value === "collection" ? (r(), m(F, { key: 5 }, [
            (r(), m(F, null, de(["category", "brand"], (x) => f("label", null, [
              Q(v(x === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              j(Ge, null, {
                default: ve(() => [
                  $e(f("select", {
                    "onUpdate:modelValue": (te) => u.value[x] = te
                  }, [
                    A[26] || (A[26] = f("option", { value: "" }, "—", -1)),
                    (r(!0), m(F, null, de(O(x), (te) => (r(), m("option", {
                      value: te.value
                    }, v(te.label), 9, Wp))), 256))
                  ], 8, Hp), [
                    [_e, u.value[x]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            f("label", null, [
              Q(v(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              $e(f("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": A[20] || (A[20] = (x) => u.value.maxPrice = x)
              }, null, 512), [
                [
                  Re,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : I("", !0),
          (r(!0), m(F, null, de(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (x) => (r(), m("div", Kp, [
            u.value[x] ? (r(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[x] + "?thumb=1",
              alt: ""
            }, null, 8, Jp)) : I("", !0),
            j(Mn, {
              t: e.t,
              label: x === "icon" ? e.t("انتخاب آیکون", "Pick icon") : x === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (te) => u.value[x] = te
            }, null, 8, ["t", "label", "onPick"]),
            u.value[x] ? (r(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (te) => u.value[x] = ""
            }, v(e.t("برداشتن", "Remove")), 9, Gp)) : I("", !0)
          ]))), 256)),
          f("label", null, [
            Q(v(e.t("ترتیب", "Position")), 1),
            $e(f("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": A[21] || (A[21] = (x) => u.value.position = x),
              required: ""
            }, null, 512), [
              [
                Re,
                u.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? I("", !0) : (r(), m("details", Xp, [
            f("summary", null, v(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (r(), m(F, null, de(R, (x, te) => f("div", Yp, [
              j(An, {
                modelValue: b.value[te],
                "onUpdate:modelValue": (Ce) => b.value[te] = Ce,
                label: x,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              $e(f("input", {
                type: "time",
                "onUpdate:modelValue": (Ce) => U.value[te] = Ce,
                "aria-label": x
              }, null, 8, Qp), [
                [Re, U.value[te]]
              ])
            ])), 64))
          ])),
          f("label", Zp, [
            $e(f("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": A[22] || (A[22] = (x) => u.value.published = x)
            }, null, 512), [
              [Tn, u.value.published]
            ]),
            Q(v(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          f("button", { disabled: p.value }, v(e.t("ذخیره تغییرها", "Save entry")), 9, _p),
          !t && u.value.id && u.value.published && c.value !== "banner" ? (r(), m("a", {
            key: 7,
            href: me(u.value),
            target: "_blank",
            rel: "noopener"
          }, v(e.t("مشاهده در فروشگاه", "Open storefront")), 9, ey)) : I("", !0),
          u.value.id ? (r(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: p.value,
            onClick: A[23] || (A[23] = (x) => B(!0))
          }, v(e.t("حذف مورد", "Delete entry")), 9, ty)) : I("", !0),
          f("p", ly, v(p.value ? e.t("در حال دریافت…", "Loading…") : y.value), 1)
        ], 32))
      ])
    ], 40, Tp));
  }
}), ny = (e) => () => be(Co, { t: e, module: "content" }), ay = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ny
}, Symbol.toStringTag, { value: "Module" })), iy = vt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), sy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: iy
}, Symbol.toStringTag, { value: "Module" })), oy = vt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), uy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: oy
}, Symbol.toStringTag, { value: "Module" })), ry = vt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), dy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ry
}, Symbol.toStringTag, { value: "Module" })), cy = vt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), fy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: cy
}, Symbol.toStringTag, { value: "Module" })), vy = (e) => {
  const t = V(!1);
  return () => be("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    be("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? be(wo, { t: e }) : null
  ]);
}, my = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: vy
}, Symbol.toStringTag, { value: "Module" })), hy = vt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), py = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hy
}, Symbol.toStringTag, { value: "Module" })), yy = (e) => () => be(ti, { t: e, depth: 0, anchor: "locations" }), gy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yy
}, Symbol.toStringTag, { value: "Module" })), by = vt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), ky = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: by
}, Symbol.toStringTag, { value: "Module" })), wy = (e) => () => be(Co, { t: e, module: "navigation" }), Cy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wy
}, Symbol.toStringTag, { value: "Module" })), $y = vt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Sy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $y
}, Symbol.toStringTag, { value: "Module" })), xy = vt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), Vy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xy
}, Symbol.toStringTag, { value: "Module" })), Iy = vt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Py = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Iy
}, Symbol.toStringTag, { value: "Module" })), Ty = { class: "place-actions" }, Uy = {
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
    ], o = new Set((g = (y = document.querySelector("#app")) == null ? void 0 : y.dataset.pages) == null ? void 0 : g.split(/\s+/)), d = V({}), u = V({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function c(k, $) {
      location.hash = $ + "?item=" + encodeURIComponent(k.id);
    }
    async function h(k) {
      var U, R;
      const $ = k.filter((S) => !(S.id in d.value)).map((S) => S.id);
      if (o.has("popular") && $.length) {
        for (const S of $) d.value[S] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams($.map((S) => ["item", S]))).then((S) => S.ok ? S.json() : null).then((S) => {
          if (S != null && S.counts) for (const N of $) d.value[N] = S.counts[N] ?? 0;
        }).catch(() => {
        });
      }
      const b = new URLSearchParams();
      for (const S of k) !S.photo && !(S.id in u.value) && (u.value[S.id] = null, b.append("preview", S.id));
      if (b.size)
        try {
          const S = await fetch("/api/v1/catalog/variants?" + b);
          if (!S.ok) throw Error();
          for (const N of (await S.json()).rows) u.value[N.item.id] = ((R = (U = N.images) == null ? void 0 : U[0]) == null ? void 0 : R.url) || null;
        } catch {
        }
    }
    const p = ie(() => t.rows.map((k) => {
      var $, b;
      return {
        likes: d.value[k.item.id] ?? "—",
        id: k.item.id,
        title: k.item.title,
        code: k.item.code,
        price: k.price / (i ? 10 : 1),
        stock: k.item.totalInventory,
        barcode: k.item.barcode,
        photo: ((b = ($ = k.images) == null ? void 0 : $[0]) == null ? void 0 : b.url) || u.value[k.item.id],
        state: k.item.isActive ? k.item.isSellable ? k.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: k
      };
    }));
    return (k, $) => (r(), he(Al, {
      "action-width": 198,
      onVisible: h,
      rows: p.value,
      columns: s,
      locale: X(n),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: ve(() => [
        j(Xe, {
          class: "add-action",
          onClick: $[0] || ($[0] = (b) => l())
        }, {
          default: ve(() => [
            Q(v(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": ve(({ row: b }) => [
        f("span", {
          class: Ye(["state-chip", b.source.item.isActive && b.source.item.isSellable && b.stock > 0 ? "success" : "warning"])
        }, v(b.state), 3)
      ]),
      "cell-price": ve(({ value: b }) => [
        Q(v(X(a).format(b)), 1)
      ]),
      "cell-stock": ve(({ value: b }) => [
        Q(v(X(a).format(b)), 1)
      ]),
      actions: ve(({ row: b }) => [
        f("div", Ty, [
          X(o).has("ratings") ? (r(), he(wt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (U) => c(b, "ratings")
          }, null, 8, ["label", "onClick"])) : I("", !0),
          X(o).has("reviews") ? (r(), he(wt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (U) => c(b, "reviews")
          }, null, 8, ["label", "onClick"])) : I("", !0),
          j(wt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + b.title,
            onClick: (U) => k.$emit("edit", b.source)
          }, null, 8, ["label", "onClick"]),
          j(wt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + b.title,
            onClick: (U) => k.$emit("remove", b.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function Ay(e) {
  const t = V(""), l = V(), n = V([]), a = V([]), i = V(), s = V(""), o = V(!1);
  async function d(y) {
    if (!(o.value || !await Ot(e("این قلم حذف شود؟ ", "Delete this item? ") + y.item.title + " · " + y.item.code))) {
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
      i.value = n.value.find(($) => $.item.id === y.slice(14)), l.value = void 0, t.value = "";
      const k = i.value;
      k && !((g = k.images) != null && g.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(k.item.id)).then(($) => $.json()).then(($) => {
        var b, U, R;
        i.value === k && (t.value = ((R = (U = (b = $.rows[0]) == null ? void 0 : b.images) == null ? void 0 : U[0]) == null ? void 0 : R.url) || "");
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
  async function h(y) {
    y.preventDefault();
    const g = i.value;
    if (!g || o.value) return;
    const k = new FormData(y.target), $ = (U) => k.get(U) === "" ? null : Number(k.get(U)), b = {
      Media: l.value,
      Revision: g.revision,
      Code: k.get("code"),
      Barcode: k.get("barcode") || null,
      IsActive: k.has("active"),
      IsSellable: k.has("sellable"),
      Price: $("price"),
      Stock: $("stock"),
      TaxRate: $("tax"),
      DutyRate: $("duty"),
      PrimaryUnitId: k.get("primary") || null,
      SecondaryUnitId: k.get("secondary") || null,
      UnitsRatio: $("ratio"),
      ConsumerFee: $("consumerFee"),
      Weight: $("weight"),
      Volume: $("volume")
    };
    o.value = !0;
    try {
      const U = await fetch("/api/v1/catalog/variants/" + g.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(b) });
      if (U.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!U.ok) throw Error();
      await u(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function p(y) {
    var U, R;
    const g = y.item, k = (S, N, q, K = "number", W = {}) => be("label", [S, be("input", { type: K, name: N, value: q, dir: "ltr", min: 0, step: "any", ...W })]), $ = (S, N, q) => be("label", [S, be(Ge, {}, () => be("select", { name: N, value: (q == null ? void 0 : q.id) || "" }, [be("option", { value: "" }, "—"), ...a.value.map((K) => be("option", { value: K.id }, K.title))]))]), b = (S, N, q) => be("label", { class: "check" }, [be("input", { type: "checkbox", name: S, checked: q }), N]);
    return be("form", { key: g.id, onSubmit: h }, [
      be("h2", g.title),
      t.value && !((U = l.value) != null && U.length) ? be("img", { src: t.value, alt: g.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : be("div", { class: "gallery" }, (l.value ?? ((R = y.images) == null ? void 0 : R.map((S) => S.url)) ?? []).map((S, N, q) => be("div", { key: S }, [
        be("img", { src: S, alt: g.title, width: 72, height: 72 }),
        be("button", { type: "button", class: "link", disabled: N === 0, onClick: () => l.value = [S, ...q.filter((K) => K !== S)] }, e("تصویر اصلی", "Cover")),
        be("button", { type: "button", class: "link", onClick: () => l.value = q.filter((K) => K !== S) }, e("برداشتن", "Remove"))
      ]))),
      be(Mn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (S) => {
        var q;
        const N = l.value ?? ((q = y.images) == null ? void 0 : q.map((K) => K.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...N, "/media/library/" + S]));
      } }),
      be("div", { class: "pair" }, [k(e("کد کالا", "SKU"), "code", g.code, "text", { required: !0 }), k(e("بارکد", "Barcode"), "barcode", g.barcode, "text")]),
      be("div", { class: "pair" }, [k(e("قیمت به ریال", "Price in IRR"), "price", y.price, "number", { required: !0, min: 1, step: 1 }), k(e("موجودی", "Stock"), "stock", g.totalInventory, "number", { required: !0, step: 1 })]),
      be("div", { class: "pair" }, [$(e("واحد اصلی", "Primary unit"), "primary", g.primaryUnit), $(e("واحد دوم", "Secondary unit"), "secondary", g.secondaryUnit)]),
      be("div", { class: "pair" }, [k(e("وزن", "Weight"), "weight", g.weight), k(e("حجم", "Volume"), "volume", g.volume)]),
      k(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", g.consumerFee),
      k(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", g.unitsRatio),
      be("div", { class: "pair" }, [k(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", g.taxRate), k(e("نرخ عوارض", "Duty rate"), "duty", g.dutyRate)]),
      be("div", { class: "pair" }, [b("active", e("فعال", "Active"), g.isActive), b("sellable", e("قابل فروش", "Sellable"), g.isSellable)]),
      be("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      be("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => be("section", { id: "products" }, [
    s.value ? be("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : be(Uy, { rows: n.value, t: e, onRemove: d, onEdit: (y) => {
      s.value = "", location.hash = "products-edit-" + y.item.id;
    } })
  ]);
}
const Ey = "after", Oy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ay,
  placement: Ey
}, Symbol.toStringTag, { value: "Module" })), My = (e) => () => be(ti, { t: e, depth: 1, anchor: "provinces" }), Ry = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: My
}, Symbol.toStringTag, { value: "Module" })), Ny = ["id"], jy = {
  key: 0,
  class: "subject-heading"
}, qy = ["src"], Dy = ["href"], Ly = { href: "#products" }, Fy = {
  key: 1,
  role: "alert"
}, By = {
  key: 2,
  role: "status"
}, zy = { class: "place-actions" }, Hy = { key: 4 }, Wy = {
  key: 0,
  role: "alert"
}, Ky = ["disabled"], $o = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), n = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = V([]), i = V(!1), s = V(""), o = V(""), d = V(), u = V(""), c = V(!1), h = V(), p = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let y = 0;
    async function g() {
      var S, N;
      const [$, b] = location.hash.slice(1).split("?"), U = ++y;
      if ($ !== e.kind) return;
      const R = o.value = new URLSearchParams(b).get("item") || "";
      i.value = !0, s.value = "", a.value = [], d.value = null;
      try {
        const q = await ze(l + "?authors=1&item=" + encodeURIComponent(R)), K = t ? q.reviews : q, W = new Set(K.map((ye) => t ? ye.item : ye.kind === "product" ? ye.key : null).filter(Boolean));
        R && W.add(R);
        const se = new URLSearchParams();
        for (const ye of W) se.append("preview", ye);
        const pe = /* @__PURE__ */ new Map();
        if (se.size) {
          const ye = await ze("/api/v1/catalog/variants?" + se).catch(() => null);
          for (const J of (ye == null ? void 0 : ye.rows) || []) pe.set(J.item.id, { title: J.item.title, code: J.item.code, photo: (N = (S = J.images) == null ? void 0 : S[0]) == null ? void 0 : N.url });
        }
        if (U !== y) return;
        d.value = pe.get(R), a.value = K.map((ye, J) => {
          var M, z, O, B;
          return { ...ye, ...pe.get(ye.item || ye.key) || { title: ((z = (M = q.items) == null ? void 0 : M[J]) == null ? void 0 : z.name) || (ye.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((B = (O = q.items) == null ? void 0 : O[J]) == null ? void 0 : B.code) || "–" }, author: ye.author || e.t("مشتری", "Customer"), score: "★".repeat(ye.stars || 0) };
        }), R || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: K.length }));
      } catch {
        U === y && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        U === y && (i.value = !1);
      }
    }
    async function k($, b) {
      if (!(i.value || b === !1 && !await Ot(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await ze(l + "/" + $.id, "put", b === void 0 ? { reply: u.value.trim() } : { approve: b }), c.value = !1, await g();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return yt(() => {
      window.addEventListener("hashchange", g), g();
    }), Mt(() => {
      y++, window.removeEventListener("hashchange", g);
    }), ($, b) => {
      var U, R, S;
      return r(), m("section", { id: e.kind }, [
        f("h2", null, v(X(n)), 1),
        o.value ? (r(), m("div", jy, [
          (U = d.value) != null && U.photo ? (r(), m("img", {
            key: 0,
            src: d.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, qy)) : I("", !0),
          f("strong", null, v((R = d.value) == null ? void 0 : R.title) + " · " + v((S = d.value) == null ? void 0 : S.code), 1),
          f("a", {
            href: "#" + e.kind
          }, v(e.t("همه", "All")), 9, Dy),
          f("a", Ly, v(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : I("", !0),
        s.value && !c.value ? (r(), m("p", Fy, v(s.value), 1)) : i.value ? (r(), m("p", By, v(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (r(), he(Al, {
          key: 3,
          columns: p,
          rows: a.value,
          title: X(n),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: ve(({ row: N }) => [
            f("div", zy, [
              t ? (r(), he(wt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (q) => {
                  h.value = N, u.value = N.reply || "", c.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : I("", !0),
              j(wt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (q) => k(N, !0)
              }, null, 8, ["label", "onClick"]),
              j(wt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (q) => k(N, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (r(), m("p", Hy, v(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (r(), he(Wt, {
          key: 5,
          modelValue: c.value,
          "onUpdate:modelValue": b[2] || (b[2] = (N) => c.value = N),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: ve(() => {
            var N;
            return [
              f("form", {
                class: "reply-editor",
                onSubmit: b[1] || (b[1] = Ee((q) => k(h.value), ["prevent"]))
              }, [
                f("blockquote", null, v((N = h.value) == null ? void 0 : N.text), 1),
                f("label", null, [
                  Q(v(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  $e(f("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": b[0] || (b[0] = (q) => u.value = q)
                  }, null, 512), [
                    [Re, u.value]
                  ])
                ]),
                s.value ? (r(), m("p", Wy, v(s.value), 1)) : I("", !0),
                f("button", {
                  class: "add-action",
                  disabled: i.value || !u.value.trim()
                }, v(e.t("ثبت پاسخ", "Save reply")), 9, Ky)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : I("", !0)
      ], 8, Ny);
    };
  }
}, Jy = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, l) => (r(), he($o, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, Gy = (e) => () => be(Jy, { t: e }), Xy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gy
}, Symbol.toStringTag, { value: "Module" })), Yy = vt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Qy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yy
}, Symbol.toStringTag, { value: "Module" })), Zy = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (r(), he($o, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, _y = (e) => () => be(Zy, { t: e }), eg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _y
}, Symbol.toStringTag, { value: "Module" })), tg = vt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), lg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: tg
}, Symbol.toStringTag, { value: "Module" })), ng = { class: "term-tree" }, ag = ["aria-expanded", "disabled", "aria-label", "onClick"], ig = ["aria-pressed", "onClick"], sg = { key: 0 }, og = { key: 0 }, ug = {
  __name: "TermTree",
  props: ["nodes", "selected", "t"],
  emits: ["pick"],
  setup(e) {
    const t = e, l = V(""), n = V(/* @__PURE__ */ new Set()), a = ie(() => {
      const s = pt(l.value);
      function o(d, u) {
        return d.flatMap((c) => {
          const h = c.children || [], p = !!s || !n.value.has(c.id), y = p ? o(h, u + 1) : [];
          return s && !pt(c.name).includes(s) && !y.length ? [] : [{ ...c, depth: u, open: p, count: h.length }, ...y];
        });
      }
      return o(t.nodes, 0);
    });
    function i(s) {
      n.value.delete(s) || n.value.add(s);
    }
    return (s, o) => (r(), m("div", ng, [
      j(ho, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => l.value = d),
        label: e.t("جست‌وجوی عنوان", "Search by name")
      }, {
        default: ve(() => [
          j(je, { name: "search" })
        ]),
        _: 1
      }, 8, ["modelValue", "label"]),
      f("ul", null, [
        (r(!0), m(F, null, de(a.value, (d) => (r(), m("li", {
          key: d.id,
          style: Yt({ paddingInlineStart: Math.min(d.depth, 8) * 14 + "px" })
        }, [
          d.count ? (r(), m("button", {
            key: 0,
            type: "button",
            "aria-expanded": d.open,
            disabled: !!l.value,
            "aria-label": e.t("زیرشاخه‌های ", "Children of ") + d.name,
            onClick: (u) => i(d.id)
          }, [
            j(je, {
              name: d.open ? "chevron-down" : "chevron-left"
            }, null, 8, ["name"])
          ], 8, ag)) : (r(), he(je, {
            key: 1,
            name: "tags",
            size: 15
          })),
          f("button", {
            type: "button",
            class: "tax-entry",
            "aria-pressed": d.id === e.selected,
            onClick: (u) => s.$emit("pick", d.id)
          }, [
            Q(v(d.name), 1),
            d.count ? (r(), m("small", sg, v(d.count.toLocaleString("fa")), 1)) : I("", !0)
          ], 8, ig)
        ], 4))), 128))
      ]),
      a.value.length ? I("", !0) : (r(), m("p", og, v(e.t("موردی پیدا نشد.", "No matches.")), 1))
    ]));
  }
}, rg = ["disabled", "aria-pressed", "onClick"], dg = {
  key: 0,
  role: "alert"
}, cg = {
  key: 1,
  role: "status"
}, fg = ["inert"], vg = { key: 0 }, mg = { value: "" }, hg = ["disabled", "value"], pg = {
  key: 1,
  class: "pair"
}, yg = {
  key: 0,
  class: "tax-asset"
}, gg = {
  key: 1,
  class: "tax-asset"
}, bg = ["value"], kg = { key: 0 }, wg = { key: 1 }, Cg = ["aria-pressed", "onClick"], $g = { key: 0 }, Sg = ["value"], xg = { key: 0 }, Vg = { key: 1 }, Ig = ["value"], Pg = ["onUpdate:modelValue"], Tg = ["value"], Ug = ["onUpdate:modelValue", "inputmode"], Ag = /* @__PURE__ */ Ul({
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
    ], n = V("category"), a = V([]), i = V([]), s = V(), o = V(""), d = V(!1), u = V(""), c = V(""), h = V(!1), p = V([]), y = V(), g = V(), k = V(""), $ = V(""), b = ie(() => {
      const O = [];
      function B(me, w) {
        for (const A of me) {
          const x = w + A.name;
          O.push({ id: A.id, name: x }), B(A.children || [], x + " / ");
        }
      }
      return B(i.value, ""), O;
    }), U = ie(() => a.value.filter((O) => O.kind === "brand")), R = ie(() => a.value.filter((O) => O.kind === "attribute")), S = ie(
      () => n.value === "category" ? b.value : n.value === "brand" ? U.value : R.value
    );
    async function N(O, B = "GET", me) {
      const w = await fetch("/api/v1/catalog/" + O, {
        method: B,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(me),
        cache: "no-store"
      });
      if (!w.ok) throw w.status;
      if (w.status !== 204) return w.json();
    }
    async function q(O) {
      if (!d.value) {
        d.value = !0, u.value = "", c.value = "";
        try {
          await O();
        } catch (B) {
          c.value = B === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : B === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : B === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          d.value = !1;
        }
      }
    }
    async function K() {
      const O = await N("taxonomy");
      a.value = O.terms, i.value = O.tree, h.value = !0;
    }
    function W(O = "") {
      var me;
      const B = a.value.find((w) => w.id === O);
      s.value = B ? { ...B, parent: B.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((me = B == null ? void 0 : B.options) == null ? void 0 : me.join(`
`)) || "";
    }
    function se(O) {
      q(async () => {
        n.value = O, s.value = void 0, y.value = void 0, g.value = void 0, await K(), O === "group" && await J("");
      });
    }
    function pe() {
      q(async () => {
        const O = { ...s.value };
        O.kind === "attribute" && (O.options = O.type === "choice" ? o.value.split(/\r?\n/).map((B) => B.trim()).filter(Boolean) : []), await N(O.id ? "terms/" + O.id : "terms", O.id ? "PUT" : "POST", O), s.value = void 0, await K(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function ye() {
      const O = s.value;
      await Ot(e.t("حذف شود؟ ", "Delete? ") + O.name) && q(async () => {
        await N("terms/" + O.id, "DELETE", { revision: O.revision }), s.value = void 0, await K(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function J(O) {
      const B = await N(
        "groups?" + (O ? "after=" + O + "&" : "") + "q=" + encodeURIComponent(k.value)
      );
      p.value = B, $.value = O, y.value = void 0, g.value = void 0;
    }
    function M(O) {
      q(async () => {
        const B = await N("groups/" + O.id);
        y.value = O, g.value = B;
      });
    }
    function z() {
      q(async () => {
        const O = g.value, B = Object.fromEntries(
          Object.entries(O.values).filter(([, me]) => me == null ? void 0 : me.trim())
        );
        await N("groups/" + y.value.id, "PUT", {
          ...O,
          values: B,
          primary: O.categories.length === 1 ? O.categories[0] : O.categories.length ? O.primary : ""
        }), O.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (O, B) => {
      var me;
      return r(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: B[18] || (B[18] = (w) => {
          w.target.open && !h.value && se("category");
        })
      }, [
        f("summary", null, v(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        f("nav", null, [
          (r(), m(F, null, de(t, ([w, A]) => f("button", {
            key: w,
            type: "button",
            disabled: d.value,
            "aria-pressed": n.value === w,
            onClick: (x) => se(w)
          }, v(A), 9, rg)), 64))
        ]),
        c.value ? (r(), m("p", dg, v(c.value), 1)) : I("", !0),
        u.value ? (r(), m("p", cg, v(u.value), 1)) : I("", !0),
        h.value ? (r(), m("div", {
          key: 2,
          class: "tax-grid",
          inert: d.value
        }, [
          n.value !== "group" ? (r(), m(F, { key: 0 }, [
            f("div", null, [
              f("button", {
                type: "button",
                class: "add-action",
                onClick: B[0] || (B[0] = (w) => W())
              }, v(e.t("افزودن", "Add")), 1),
              (r(), he(ug, {
                key: n.value,
                nodes: n.value === "category" ? i.value : S.value,
                selected: (me = s.value) == null ? void 0 : me.id,
                t: e.t,
                onPick: W
              }, null, 8, ["nodes", "selected", "t"]))
            ]),
            s.value ? (r(), m("form", {
              key: s.value.id,
              onSubmit: Ee(pe, ["prevent"])
            }, [
              j(He, {
                modelValue: s.value.name,
                "onUpdate:modelValue": B[1] || (B[1] = (w) => s.value.name = w),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              j(He, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": B[2] || (B[2] = (w) => s.value.slug = w),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              j(He, {
                modelValue: s.value.position,
                "onUpdate:modelValue": B[3] || (B[3] = (w) => s.value.position = w),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (r(), m("label", vg, [
                Q(v(e.t("والد", "Parent")), 1),
                j(Ge, null, {
                  default: ve(() => [
                    $e(f("select", {
                      "onUpdate:modelValue": B[4] || (B[4] = (w) => s.value.parent = w)
                    }, [
                      f("option", mg, v(e.t("ریشه", "Root")), 1),
                      (r(!0), m(F, null, de(b.value, (w) => (r(), m("option", {
                        key: w.id,
                        disabled: w.id === s.value.id,
                        value: w.id
                      }, v(w.name), 9, hg))), 128))
                    ], 512), [
                      [_e, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : I("", !0),
              n.value !== "attribute" ? (r(), m("div", pg, [
                j(He, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": B[5] || (B[5] = (w) => s.value.image = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                j(He, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": B[6] || (B[6] = (w) => s.value.icon = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                j(Mn, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: B[7] || (B[7] = (w) => {
                    s.value && (s.value.image = w);
                  })
                }, null, 8, ["t", "label"]),
                j(Mn, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: B[8] || (B[8] = (w) => {
                    s.value && (s.value.icon = w);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (r(), m("small", yg, "media/taxonomy/" + v(s.value.image) + ".webp", 1)) : I("", !0),
                s.value.icon ? (r(), m("small", gg, "media/icons/" + v(s.value.icon) + ".webp", 1)) : I("", !0)
              ])) : (r(), m(F, { key: 2 }, [
                f("label", null, [
                  Q(v(e.t("نوع مقدار", "Value type")), 1),
                  j(Ge, null, {
                    default: ve(() => [
                      $e(f("select", {
                        "onUpdate:modelValue": B[9] || (B[9] = (w) => s.value.type = w)
                      }, [
                        (r(), m(F, null, de(l, ([w, A]) => f("option", {
                          key: w,
                          value: w
                        }, v(A), 9, bg)), 64))
                      ], 512), [
                        [_e, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (r(), m("label", kg, [
                  Q(v(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  $e(f("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": B[10] || (B[10] = (w) => o.value = w)
                  }, null, 512), [
                    [Re, o.value]
                  ])
                ])) : I("", !0)
              ], 64)),
              f("button", null, v(e.t("ذخیره", "Save")), 1),
              s.value.id ? (r(), m("button", {
                key: 3,
                type: "button",
                class: "link",
                onClick: ye
              }, v(e.t("حذف", "Delete")), 1)) : I("", !0)
            ], 32)) : (r(), m("p", wg, v(e.t(
              "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
              "Select an entry or create one."
            )), 1))
          ], 64)) : (r(), m(F, { key: 1 }, [
            f("div", null, [
              f("form", {
                class: "tax-search",
                onSubmit: B[12] || (B[12] = Ee((w) => q(() => J("")), ["prevent"]))
              }, [
                j(He, {
                  modelValue: k.value,
                  "onUpdate:modelValue": B[11] || (B[11] = (w) => k.value = w),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                f("button", null, v(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              f("ul", null, [
                (r(!0), m(F, null, de(p.value, (w) => {
                  var A;
                  return r(), m("li", {
                    key: w.id
                  }, [
                    f("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": w.id === ((A = y.value) == null ? void 0 : A.id),
                      onClick: (x) => M(w)
                    }, v(w.name) + " · " + v(w.id), 9, Cg)
                  ]);
                }), 128))
              ]),
              p.value.length ? I("", !0) : (r(), m("p", $g, v(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              $.value ? (r(), m("button", {
                key: 1,
                class: "link",
                onClick: B[13] || (B[13] = (w) => q(() => J("")))
              }, v(e.t("از ابتدا", "First page")), 1)) : I("", !0),
              p.value.length === 50 ? (r(), m("button", {
                key: 2,
                onClick: B[14] || (B[14] = (w) => q(() => J(p.value.at(-1).id)))
              }, v(e.t("ادامه", "More")), 1)) : I("", !0)
            ]),
            g.value && y.value ? (r(), m("form", {
              key: 0,
              onSubmit: Ee(z, ["prevent"])
            }, [
              f("h2", null, v(y.value.name), 1),
              f("label", null, [
                Q(v(e.t("برند", "Brand")), 1),
                j(Ge, null, {
                  default: ve(() => [
                    $e(f("select", {
                      "onUpdate:modelValue": B[15] || (B[15] = (w) => g.value.brand = w)
                    }, [
                      B[19] || (B[19] = f("option", { value: "" }, "—", -1)),
                      (r(!0), m(F, null, de(U.value, (w) => (r(), m("option", {
                        key: w.id,
                        value: w.id
                      }, v(w.name), 9, Sg))), 128))
                    ], 512), [
                      [_e, g.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              b.value.length ? (r(), m("fieldset", xg, [
                f("legend", null, v(e.t("دسته‌ها", "Categories")), 1),
                (r(!0), m(F, null, de(b.value, (w) => (r(), he(_t, {
                  key: w.id,
                  value: w.id,
                  modelValue: g.value.categories,
                  "onUpdate:modelValue": B[16] || (B[16] = (A) => g.value.categories = A)
                }, {
                  default: ve(() => [
                    Q(v(w.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : I("", !0),
              g.value.categories.length > 1 ? (r(), m("label", Vg, [
                Q(v(e.t("دستهٔ اصلی", "Primary category")), 1),
                j(Ge, null, {
                  default: ve(() => [
                    $e(f("select", {
                      required: "",
                      "onUpdate:modelValue": B[17] || (B[17] = (w) => g.value.primary = w)
                    }, [
                      (r(!0), m(F, null, de(b.value.filter(
                        (w) => g.value.categories.includes(w.id)
                      ), (w) => (r(), m("option", {
                        key: w.id,
                        value: w.id
                      }, v(w.name), 9, Ig))), 128))
                    ], 512), [
                      [_e, g.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : I("", !0),
              (r(!0), m(F, null, de(R.value, (w) => (r(), m("label", {
                key: w.id
              }, [
                Q(v(w.name) + " ", 1),
                w.type === "choice" || w.type === "boolean" ? (r(), he(Ge, { key: 0 }, {
                  default: ve(() => [
                    $e(f("select", {
                      "onUpdate:modelValue": (A) => g.value.values[w.id] = A
                    }, [
                      B[20] || (B[20] = f("option", { value: "" }, "—", -1)),
                      (r(!0), m(F, null, de(w.type === "choice" ? w.options : ["true", "false"], (A) => (r(), m("option", {
                        key: A,
                        value: A
                      }, v(w.type === "boolean" ? A === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : A), 9, Tg))), 128))
                    ], 8, Pg), [
                      [_e, g.value.values[w.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : $e((r(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (A) => g.value.values[w.id] = A,
                  inputmode: w.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, Ug)), [
                  [Re, g.value.values[w.id]]
                ])
              ]))), 128)),
              f("button", null, v(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : I("", !0)
          ], 64))
        ], 8, fg)) : I("", !0)
      ], 32);
    };
  }
}), Eg = (e) => () => be(Ag, { t: e }), Og = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Eg
}, Symbol.toStringTag, { value: "Module" })), Mg = vt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), Rg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mg
}, Symbol.toStringTag, { value: "Module" })), Ng = { class: "home-editor" }, jg = ["disabled"], qg = ["onUpdate:modelValue"], Dg = ["onUpdate:modelValue"], Lg = { key: 0 }, Fg = ["onUpdate:modelValue", "required"], Bg = { value: "" }, zg = ["value"], Hg = ["value"], Wg = ["disabled", "onClick"], Kg = ["disabled", "onClick"], Jg = ["onClick"], Gg = ["disabled", "onClick"], Xg = ["onClick"], Yg = ["value"], Qg = ["disabled"], Zg = { role: "status" }, _g = ["disabled"], Wi = "/api/v1/themes/home", eb = /* @__PURE__ */ Ul({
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
    }, l = V(), n = V([]), a = V("banner"), i = V(""), s = V(!1);
    async function o() {
      s.value = !0;
      try {
        const [c, h] = await Promise.all([
          fetch(Wi),
          fetch("/api/v1/content")
        ]);
        if (!c.ok || !h.ok) throw Error();
        l.value = await c.json(), n.value = await h.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function d() {
      s.value = !0;
      try {
        const c = await fetch(Wi, {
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
    function u(c, h) {
      const p = l.value.sections;
      p.splice(c + h, 0, p.splice(c, 1)[0]);
    }
    return yt(o), (c, h) => (r(), m("details", Ng, [
      f("summary", null, v(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      f("p", null, v(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (r(), m("form", {
        key: 0,
        onSubmit: Ee(d, ["prevent"])
      }, [
        f("fieldset", { disabled: s.value }, [
          (r(!0), m(F, null, de(l.value.sections, (p, y) => (r(), m("div", {
            key: y,
            class: "section-row"
          }, [
            f("strong", null, v(y + 1) + " · " + v(t[p.kind]), 1),
            f("label", null, [
              Q(v(e.t("عنوان دلخواه", "Heading")), 1),
              $e(f("input", {
                "onUpdate:modelValue": (g) => p.heading = g,
                maxlength: "90"
              }, null, 8, qg), [
                [Re, p.heading]
              ])
            ]),
            f("label", null, [
              Q(v(p.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              $e(f("input", {
                type: "number",
                "onUpdate:modelValue": (g) => p.limit = g,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Dg), [
                [
                  Re,
                  p.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(p.kind) ? (r(), m("label", Lg, [
              Q(v(e.t("منبع", "Source")) + " ", 1),
              j(Ge, null, {
                default: ve(() => [
                  $e(f("select", {
                    "onUpdate:modelValue": (g) => p.target = g,
                    required: p.kind === "showcase"
                  }, [
                    f("option", Bg, v(p.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (r(!0), m(F, null, de(n.value.filter(
                      (g) => g.kind === (p.kind === "showcase" ? "collection" : p.kind)
                    ), (g) => (r(), m("option", {
                      key: g.id,
                      value: g.id
                    }, v(g.title), 9, zg))), 128)),
                    p.target && !n.value.some((g) => g.id === p.target) ? (r(), m("option", {
                      key: 0,
                      value: p.target,
                      disabled: ""
                    }, v(e.t("حذف شده", "Deleted")), 9, Hg)) : I("", !0)
                  ], 8, Fg), [
                    [_e, p.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : I("", !0),
            f("nav", null, [
              f("button", {
                class: "link",
                type: "button",
                disabled: !y,
                onClick: (g) => u(y, -1)
              }, v(e.t("بالاتر", "Up")), 9, Wg),
              f("button", {
                class: "link",
                type: "button",
                disabled: y === l.value.sections.length - 1,
                onClick: (g) => u(y, 1)
              }, v(e.t("پایین‌تر", "Down")), 9, Kg),
              p.kind !== "products" ? (r(), m(F, { key: 0 }, [
                f("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => p.hidden = !p.hidden
                }, v(p.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Jg),
                f("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (g) => l.value.sections.splice(y + 1, 0, { ...p })
                }, v(e.t("تکثیر", "Duplicate")), 9, Gg),
                f("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => l.value.sections.splice(y, 1)
                }, v(e.t("حذف", "Delete")), 9, Xg)
              ], 64)) : I("", !0)
            ])
          ]))), 128)),
          f("label", null, [
            Q(v(e.t("بخش جدید", "New section")), 1),
            j(Ge, null, {
              default: ve(() => [
                $e(f("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (p) => a.value = p)
                }, [
                  (r(!0), m(F, null, de(Object.keys(t).filter((p) => p !== "products"), (p) => (r(), m("option", {
                    key: p,
                    value: p
                  }, v(t[p]), 9, Yg))), 128))
                ], 512), [
                  [_e, a.value]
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
              onClick: h[1] || (h[1] = (p) => l.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, v(e.t("افزودن بخش", "Add section")), 9, Qg),
            f("button", null, v(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, jg)
      ], 32)) : I("", !0),
      f("p", Zg, v(i.value), 1),
      f("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, v(e.t("بازخوانی", "Reload")), 9, _g)
    ]));
  }
}), tb = { class: "theme-panel" }, lb = ["disabled"], nb = { role: "status" }, ab = { key: 0 }, ib = ["href"], sb = ["disabled"], ob = ["disabled", "onClick"], Ki = "/api/v1/themes", ub = /* @__PURE__ */ Ul({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = V(), l = V(!1), n = V(""), a = V(), i = ie(() => {
      var u;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((u = t.value) == null ? void 0 : u.themes) ?? []
      ];
    });
    async function s() {
      const u = await fetch(Ki);
      if (!u.ok) throw Error();
      t.value = await u.json();
    }
    async function o(u, c) {
      var h;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (u !== void 0) {
            const p = await fetch(Ki + u, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": c ? "application/zip" : "application/json"
              },
              body: c ?? JSON.stringify({ revision: (h = t.value) == null ? void 0 : h.revision })
            });
            if (p.status === 409)
              n.value = c ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (p.status === 400 || p.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (p.ok) n.value = c ? e.t(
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
    function d() {
      const u = a.value;
      u && o("", u);
    }
    return yt(() => o()), (u, c) => (r(), m("div", tb, [
      j(eb, { t: e.t }, null, 8, ["t"]),
      f("form", {
        onSubmit: Ee(d, ["prevent"])
      }, [
        j(ei, {
          modelValue: a.value,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => a.value = h),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        f("button", {
          class: "add-action",
          disabled: l.value || !a.value
        }, v(e.t("نصب قالب", "Install theme")), 9, lb)
      ], 32),
      f("p", nb, v(n.value), 1),
      t.value ? (r(!0), m(F, { key: 0 }, de(i.value, (h) => (r(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        f("strong", null, [
          f("bdi", null, v(h.name), 1),
          c[3] || (c[3] = Q()),
          f("bdi", null, v(h.version), 1)
        ]),
        t.value.active === h.id ? (r(), m("small", ab, v(e.t("فعال", "Active")), 1)) : I("", !0),
        f("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, v(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, ib),
        t.value.previous === h.id ? (r(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[1] || (c[1] = (p) => o("/rollback"))
        }, v(e.t("بازگشت به این نسخه", "Restore this version")), 9, sb)) : t.value.active !== h.id ? (r(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (p) => o("/" + h.id + "/activate")
        }, v(e.t("فعال‌سازی", "Activate")), 9, ob)) : I("", !0)
      ]))), 128)) : l.value ? I("", !0) : (r(), m("button", {
        key: 1,
        onClick: c[2] || (c[2] = (h) => o())
      }, v(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), rb = (e) => {
  const t = V(!1);
  return () => be("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    be("summary", e("قالب فروشگاه", "Themes")),
    t.value ? be(ub, { t: e }) : null
  ]);
}, db = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rb
}, Symbol.toStringTag, { value: "Module" })), cb = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": Mh, "./pages/cities.ts": Lh, "./pages/connections.ts": Bh, "./pages/content.ts": ay, "./pages/coupons.ts": sy, "./pages/customers.ts": uy, "./pages/inventory.ts": dy, "./pages/invoices.ts": fy, "./pages/library.ts": my, "./pages/licenses.ts": py, "./pages/locations.ts": gy, "./pages/messages.ts": ky, "./pages/navigation.ts": Cy, "./pages/orders.ts": Sy, "./pages/payments.ts": Vy, "./pages/popular.ts": Py, "./pages/products.ts": Oy, "./pages/provinces.ts": Ry, "./pages/ratings.ts": Xy, "./pages/referrals.ts": Qy, "./pages/reviews.ts": eg, "./pages/support.ts": lg, "./pages/taxonomy.ts": Og, "./pages/team.ts": Rg, "./pages/themes.ts": db });
function fb(e, t) {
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
  for (const d of e) {
    const u = cb["./pages/" + d + ".ts"];
    if (!u) continue;
    const c = u.placement === "after" ? i : a, h = n[d];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? c.push(vt(h[0], d, h[1], h[2], h[3])(t)) : c.push(u.default(t));
  }
  return { before: a, after: i };
}
const vb = { class: "dash-title" }, mb = {
  key: 0,
  href: "#orders"
}, hb = { key: 0 }, pb = { class: "metrics" }, yb = ["href"], gb = { class: "plots" }, bb = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, kb = ["points"], wb = ["cx", "cy"], Cb = { class: "ring" }, $b = { viewBox: "0 0 100 100" }, Sb = ["stroke-dasharray"], xb = { class: "key" }, Vb = { class: "latest" }, Ib = { href: "#orders" }, Pb = { key: 1 }, Tb = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = V(), n = V(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (y) => a.format(y / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), d = ie(() => {
      var y;
      return ((y = l.value) == null ? void 0 : y.items) || [];
    }), u = ie(() => d.value.filter((y) => y.closed).length), c = ie(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        e.t("مبلغ این صفحه", "Page total"),
        s(d.value.reduce((y, g) => y + (g.netPrice ?? g.price), 0))
      ],
      [
        "package",
        e.t("باز در این صفحه", "Open on page"),
        a.format(d.value.length - u.value)
      ],
      [
        "badge-check",
        e.t("بسته در این صفحه", "Closed on page"),
        a.format(u.value)
      ]
    ]), h = ie(() => {
      const y = d.value.slice().reverse().map((k) => k.netPrice ?? k.price), g = Math.max(1, ...y);
      return y.map((k, $) => [
        y.length === 1 ? 300 : 10 + 580 * $ / (y.length - 1),
        140 - 125 * k / g
      ]);
    });
    async function p() {
      n.value = !1;
      try {
        l.value = await ze("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return yt(() => {
      e.pages.has("orders") && p();
    }), (y, g) => (r(), m(F, null, [
      f("div", vb, [
        f("div", null, [
          f("h1", null, v(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          f("small", null, v(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + v(X(t)), 1)
        ]),
        e.pages.has("orders") ? (r(), m("a", mb, v(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : I("", !0)
      ]),
      n.value ? (r(), m("p", hb, [
        Q(v(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        f("button", { onClick: p }, v(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (r(), m(F, { key: 1 }, [
        f("div", pb, [
          (r(!0), m(F, null, de(c.value, ([k, $, b]) => (r(), m("article", { key: k }, [
            (r(), m("svg", null, [
              f("use", {
                href: "/assets/navigation.svg#" + k
              }, null, 8, yb)
            ])),
            Q(v($), 1),
            f("strong", null, v(b), 1)
          ]))), 128))
        ]),
        d.value.length ? (r(), m(F, { key: 0 }, [
          f("div", gb, [
            f("article", null, [
              f("h2", null, v(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              f("small", null, v(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (r(), m("svg", bb, [
                g[0] || (g[0] = f("path", {
                  d: "M0 15H600M0 77H600M0 140H600",
                  stroke: "var(--line)",
                  "stroke-dasharray": "4 4"
                }, null, -1)),
                f("polyline", {
                  points: h.value.join(" "),
                  fill: "none",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "3"
                }, null, 8, kb),
                (r(!0), m(F, null, de(h.value, ([k, $]) => (r(), m("circle", {
                  key: k,
                  cx: k,
                  cy: $,
                  r: "5",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, wb))), 128))
              ]))
            ]),
            f("article", null, [
              f("h2", null, v(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              f("div", Cb, [
                (r(), m("svg", $b, [
                  g[1] || (g[1] = f("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--secondary,#cb6484)"
                  }, null, -1)),
                  f("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": u.value * 100 / d.value.length + " 100",
                    stroke: "var(--accent)"
                  }, null, 8, Sb)
                ])),
                f("b", null, v(X(a).format(d.value.length)), 1)
              ]),
              f("div", xb, v(e.t("باز", "Open")) + " " + v(X(a).format(d.value.length - u.value)) + " · " + v(e.t("بسته", "Closed")) + " " + v(X(a).format(u.value)), 1)
            ])
          ]),
          f("article", Vb, [
            f("h2", null, v(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            f("table", null, [
              f("thead", null, [
                f("tr", null, [
                  (r(!0), m(F, null, de([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (k) => (r(), m("th", { key: k }, v(k), 1))), 128))
                ])
              ]),
              f("tbody", null, [
                (r(!0), m(F, null, de(d.value.slice(0, 6), (k) => (r(), m("tr", {
                  key: k.id
                }, [
                  f("td", null, [
                    f("a", Ib, [
                      f("bdi", null, v(k.number || k.id.slice(0, 8)), 1)
                    ])
                  ]),
                  f("td", null, v(X(o).format(new Date(k.date))), 1),
                  f("td", null, v(s(k.netPrice ?? k.price)), 1),
                  f("td", null, [
                    f("span", {
                      class: Ye({ closed: k.closed })
                    }, v(k.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (r(), m("article", Pb, v(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : I("", !0)
    ], 64));
  }
}, { mode: li, unit: Ub, name: Ab } = document.body.dataset, sl = li === "setup", gt = li === "admin", Sl = V(document.documentElement.lang), Ie = (e, t) => Sl.value === "fa" ? e : t, Hl = V(""), Rn = V(!1), ni = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), ol = V([ni()]), Nn = V(Ub || "IRT");
function Nt(e, t, l = "text", n = {}) {
  return be("label", [e, be("input", { name: t, type: l, required: !0, ...n })]);
}
async function Ta(e, t) {
  var l;
  Rn.value = !0, Hl.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (ol.value = [ni()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (gt && n.status === 401) {
      location.reload();
      return;
    }
    Hl.value = n.status === 429 ? Ie("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : gt ? Ie("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : Ie("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Hl.value = Ie("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Rn.value = !1;
  }
}
function Eb(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (gt) {
    const l = ol.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (Nn.value === "IRT" ? 10 : 1) }));
    return Ta("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  Ta(sl ? "/setup" : "/login", Object.fromEntries(t));
}
function da(e, t, l, n, a) {
  return be("label", [e, be("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => be("option", { value: i }, s)))]);
}
const Ob = () => Nn.value === "IRT" ? Ie("تومان", "Toman") : Ie("ریال", "Rial"), ml = document.querySelector("#workspace-search");
var Ji, Gi;
const ul = new Set((Gi = (Ji = document.getElementById("app")) == null ? void 0 : Ji.dataset.pages) == null ? void 0 : Gi.trim().split(/\s+/));
var Xi, Yi;
const jn = ((Yi = (Xi = document.getElementById("app")) == null ? void 0 : Xi.dataset.grants) == null ? void 0 : Yi.split(" ")) || [], Mb = jn.includes("owner") || jn.includes("catalog.write");
function So(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), a = l.map((i) => {
    var u;
    const s = [...i.querySelectorAll("a")].map((c) => ({ href: c.getAttribute("href"), text: c.textContent })), o = s.filter((c) => c.href.startsWith("/admin#")), d = s.filter((c) => !o.includes(c));
    return {
      id: i.id,
      name: n.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((u = i.dataset.requires) == null ? void 0 : u.trim().split(/\s+/).filter(Boolean).map((c) => n.get(c) || c).join("، ")) || "—",
      pages: o.map((c) => c.text).join(" "),
      docs: d.map((c) => c.text).join(" "),
      controls: o,
      references: d
    };
  });
  Ql(Af, { rows: a, t: Ie }).mount(e);
}
li === "guides" ? So(document.querySelector(".module-index")) : Ql({ setup() {
  const e = fb(ul, Ie);
  return () => [...e.before.map((t) => t()), gt && (!ul.has("products") || !Mb) ? null : be("form", { id: gt ? "products-new" : void 0, class: gt ? "create-product" : "access-form", onSubmit: Eb }, [
    be("small", sl ? "CARVANAK   /   01" : Ab),
    be("h1", gt ? Ie("افزودن کالا", "New product") : sl ? Ie("فروشگاه‌تان را بسازید", "Create your store") : Ie("ورود مدیر", "Admin sign in")),
    ...sl ? [
      da(Ie("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Sl.value, (t) => {
        Sl.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Nt(Ie("نام فروشگاه", "Store name"), "Name"),
      be("div", { class: "pair" }, [da(Ie("نوع فروشگاه", "Store type"), "Kind", [["physical", Ie("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), da(Ie("واحد نمایش", "Display currency"), "Unit", [["IRT", Ie("تومان", "Toman")], ["IRR", Ie("ریال", "Rial")]], Nn.value, (t) => Nn.value = t)]),
      Nt(Ie("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...gt ? [
      be("a", { href: "#products" }, Ie("بازگشت به کالاها", "Back to products")),
      Nt(Ie("نام کالا", "Product name"), "Name"),
      ...ol.value.map((t, l) => be("fieldset", { key: l }, [
        be("legend", Ie("قلم ", "Item ") + (l + 1)),
        be("div", { class: "pair" }, [Nt(Ie("رنگ", "Color"), "color" + l, "text", { required: !1 }), Nt(Ie("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        be("div", { class: "pair" }, [Nt(Ie("قیمت", "Price") + " (" + Ob() + ")", "price" + l, "number", { min: 1 }), Nt(Ie("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      be("button", { type: "button", class: "link", disabled: ol.value.length >= 100, onClick: () => ol.value.push(ni()) }, Ie("+ افزودن تنوع", "+ Add variant")),
      ol.value.length > 1 ? be("button", { type: "button", class: "link", onClick: () => ol.value.pop() }, Ie("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Nt(Ie("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Nt(sl ? Ie("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Ie("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: sl ? "new-password" : "current-password" })],
    Hl.value ? be("span", { role: "alert" }, Hl.value) : null,
    be("button", { disabled: Rn.value }, Rn.value ? "…" : gt ? Ie("انتشار کالا", "Publish product") : sl ? Ie("ساخت فروشگاه", "Create store") : Ie("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function Ua() {
  const e = location.hash.slice(1);
  if (!gt || !ul.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
gt && (Ua(), window.addEventListener("hashchange", Ua));
var Qi, Zi;
if (gt) {
  let e = function() {
    y.close(), k.matches ? (s.prepend(g), y.append(i), p.prepend($)) : ($.remove(), b.after(i), p.prepend(g)), g.setAttribute("aria-expanded", String(!k.matches && !document.body.classList.contains("nav-small")));
  }, t = function(M, z, O) {
    M.title = O, M.setAttribute("aria-label", O), M.classList.add("head-icon"), M.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + z + '"/></svg>';
  }, l = function(M) {
    document.body.classList.toggle("dark", M), q.setAttribute("aria-pressed", String(M)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((z) => {
      const O = new URL(z.src);
      O.searchParams.set("mode", M ? "dark" : "light"), z.src = O.href;
    }), q.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (M ? "sun" : "moon") + '"/></svg>';
  }, n = function(M, z) {
    const O = document.createElement("a");
    O.href = z, O.textContent = M, pe.append(O);
  }, a = function() {
    const M = location.hash.slice(1), z = ye && /^reference-[a-z]+$/.test(M) ? M.slice(10) : "", O = z ? "reference" : ["ratings", "reviews"].includes(M.split("?")[0]) ? M.split("?")[0] : M.startsWith("products-edit-") ? "products" : M, B = [...K.children].find((x) => x.id === O && O);
    for (const x of K.children) x.classList.toggle("current-page", x === B);
    document.body.classList.toggle("focused", !!B), pe.replaceChildren(), se.replaceChildren();
    const me = O === "products-new" ? "products" : O, w = [...i.querySelectorAll("a")].find((x) => x.hash === "#" + me), A = w == null ? void 0 : w.dataset.module;
    if (B && (n(Ie("پیشخوان", "Overview"), "#overview"), w && n(w.textContent || "", w.hash), ye && A && (n("Scalar", "#reference-" + A), n("OpenAPI", "/admin/docs/" + A + "/openapi.json")), O === "registry" && J(), z)) {
      n(Ie("ماژول‌ها", "Modules"), "#registry"), n("OpenAPI", "/admin/docs/" + z + "/openapi.json");
      const x = document.createElement("iframe");
      x.title = "Scalar · " + z, x.src = "/admin/docs/" + z + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), se.append(x);
    }
    window.scrollTo(0, 0), h(B ? "#" + me : "#overview");
  };
  const i = document.querySelector(".workbar"), s = document.querySelector("body>header"), o = document.createElement("a");
  o.href = "#overview", o.textContent = Ie("پیشخوان", "Overview"), i.prepend(o);
  const d = s.querySelector('a[href="#registry"]'), u = s.querySelector('a[href="#reference-integration"]');
  d && i.append(d), u && i.append(u), (Qi = s.querySelector(".brand svg")) == null || Qi.remove();
  const c = i.querySelector('a[href="#popular"]');
  c && ul.has("products") && c.remove(), Vo();
  const h = dd(i, ml, Ie, "carvanak.nav.v1"), p = document.createElement("div");
  p.className = "staff-card", i.prepend(p), Ql(ud, { t: Ie, owner: jn.includes("owner") }).mount(p);
  const y = document.createElement("dialog");
  y.className = "nav-drawer", y.setAttribute("aria-label", Ie("منوی مدیریت", "Management menu"));
  const g = document.createElement("button");
  g.type = "button", g.className = "nav-toggle", g.setAttribute("aria-label", Ie("منوی مدیریت", "Management menu")), g.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const k = matchMedia("(max-width:1050px)"), $ = document.createElement("button");
  $.innerHTML = g.innerHTML, $.setAttribute("aria-label", Ie("بستن منو", "Close menu")), $.onclick = () => y.close(), y.append($);
  const b = document.createComment("workspace");
  i.before(b), document.body.append(y), s.querySelector(".brand").replaceWith(g), e(), k.addEventListener("change", e), g.onclick = () => {
    k.matches ? (y.showModal(), g.setAttribute("aria-expanded", "true")) : g.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, y.onclose = () => {
    k.matches && g.setAttribute("aria-expanded", "false");
  }, y.onclick = (M) => {
    M.target === y && y.close();
  }, ml.addEventListener("input", () => {
    k.matches && ml.value && !y.open && (y.showModal(), g.setAttribute("aria-expanded", "true"), y.prepend(ml.closest(".admin-search")), ml.focus());
  }), y.addEventListener("close", () => {
    y.querySelector(".admin-search") && s.prepend(ml.closest(".admin-search"));
  });
  for (const M of i.querySelectorAll("a"))
    M.setAttribute("aria-label", ((Zi = M.textContent) == null ? void 0 : Zi.trim()) || ""), M.addEventListener("click", () => {
      y.close(), location.hash === M.hash && Ua();
    });
  const U = document.createElement("button");
  U.className = "sign-out", U.textContent = Ie("خروج", "Sign out"), U.onclick = async () => {
    U.disabled = !0, await Ta("/logout", {}), U.disabled = !1;
  }, t(U, "log-out", U.textContent);
  const R = s.querySelector('a[href="/"]:not(.brand)');
  if (R && t(R, "globe", R.textContent), ul.has("messages")) {
    const M = document.createElement("a");
    M.href = "#messages", t(M, "bell", Ie("اعلان‌ها", "Notifications")), s.append(M);
    const z = document.createElement("details");
    z.className = "head-queue";
    const O = document.createElement("summary");
    t(O, "bell", Ie("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const B = document.createElement("div");
    B.append(M), M.textContent = Ie("مدیریت اعلان‌ها", "Manage notifications"), M.className = "", z.append(O, B), s.append(z);
    const me = document.createElement("small");
    O.append(me);
    const w = "/admin/api/me/notices", A = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Map(), te = () => {
      let Ce = 0;
      for (const { link: Oe, title: De, keys: Le } of x.values()) {
        const Ue = Le.filter((Me) => !A.has(Me)).length;
        Ce += Ue, Oe.classList.toggle("pending", Ue > 0), Oe.textContent = De + " · " + Le.length.toLocaleString(Sl.value) + (Ue ? " · " + Ue.toLocaleString(Sl.value) + Ie(" جدید", " new") : Le.length ? Ie(" · خوانده شده", " · Read") : "");
      }
      me.hidden = !Ce, me.textContent = Ce.toLocaleString(Sl.value), O.setAttribute("aria-label", Ie("اعلان‌های خوانده‌نشده ", "Unread notifications ") + me.textContent);
    };
    te(), fetch(w, { cache: "no-store" }).then((Ce) => Ce.ok ? Ce.json() : []).then((Ce) => {
      for (const Oe of Ce) A.add(Oe);
      te();
    }).catch(() => {
    });
    for (const [Ce, Oe, De] of [["reviews", "/checkout/api/moderation", Ie("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", Ie("امتیازها", "Ratings")]]) {
      if (!ul.has(Ce)) continue;
      const Le = document.createElement("a");
      Le.href = "#" + Ce, B.append(Le);
      const Ue = { link: Le, title: De, keys: [] };
      x.set(Ce, Ue);
      let Me = 0;
      async function Qe() {
        const le = ++Me, _ = await fetch(Oe, { cache: "no-store" });
        if (!_.ok) return;
        const C = await _.json();
        le === Me && (Ue.keys = (C.reviews || C).map((P) => Ce + "/" + P.id), te());
      }
      Le.onclick = async () => {
        const le = Ue.keys.filter((_) => !A.has(_));
        if (le.length)
          try {
            (await fetch(w, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: le }) })).ok && (le.forEach((C) => A.add(C)), te());
          } catch {
          }
      };
      const ge = () => Qe().catch(() => {
      });
      ge(), z.addEventListener("toggle", () => {
        z.open && ge();
      }), window.addEventListener(Ce + "-count", ge);
    }
    B.onclick = () => z.open = !1, document.addEventListener("pointerdown", (Ce) => {
      z.contains(Ce.target) || (z.open = !1);
    }), z.onkeydown = (Ce) => {
      Ce.key === "Escape" && (z.open = !1, O.focus());
    };
  }
  U.append(document.createTextNode(Ie("خروج", "Sign out"))), i.append(U);
  const S = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const M of i.querySelectorAll("a")) {
    const z = M.hash.slice(1);
    M.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (S[z] || "layers") + '"/></svg>');
  }
  const N = document.querySelector(".admin-search");
  N.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), k.matches ? g.after(N) : s.prepend(N);
  const q = document.createElement("button");
  q.type = "button", q.setAttribute("aria-label", Ie("تغییر روشنایی", "Toggle theme")), q.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(q), Ql(Tb, { pages: ul, t: Ie }).mount("#overview"), document.addEventListener("click", async (M) => {
    const z = M.target.closest('a[href$="/openapi.json"]');
    if (!(!z || !z.href.startsWith(location.origin + "/admin/docs/"))) {
      M.preventDefault();
      try {
        await navigator.clipboard.writeText(z.href), z.dataset.copied = "true", setTimeout(() => delete z.dataset.copied, 2e3);
      } catch {
        window.prompt(Ie("کپی نشانی", "Copy address"), z.href);
      }
    }
  });
  const K = document.getElementById("app"), W = document.createElement("section");
  W.className = "module-index", W.id = "registry";
  const se = document.createElement("section");
  se.id = "reference";
  const pe = document.createElement("nav");
  pe.className = "page-tools";
  const ye = jn.includes("owner");
  ye && K.append(W, se), K.before(pe), W.addEventListener("click", (M) => {
    const z = M.target.closest("a");
    z && /^[/]admin[/]docs[/][a-z]+$/.test(z.pathname) && !M.ctrlKey && !M.metaKey && (M.preventDefault(), location.hash = "reference-" + z.pathname.split("/").pop());
  });
  async function J() {
    if (!W.hasChildNodes()) {
      W.textContent = Ie("در حال دریافت…", "Loading…");
      try {
        const M = await fetch("/admin/modules");
        if (!M.ok) throw Error();
        const z = new DOMParser().parseFromString(await M.text(), "text/html").querySelector(".module-index");
        if (!z) throw Error();
        So(W, z);
      } catch {
        W.textContent = Ie("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  a(), window.addEventListener("hashchange", a);
}
var _i;
gt && ((_i = document.getElementById("app")) == null || _i.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
