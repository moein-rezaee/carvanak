function Mo() {
  const e = document.createElement("div");
  e.className = "admin-hint", e.setAttribute("aria-hidden", "true"), e.hidden = !0, document.body.append(e);
  let t = null, l;
  function a() {
    clearTimeout(l), e.hidden = !0, t != null && t.dataset.hintTitle && (t.title = t.dataset.hintTitle, delete t.dataset.hintTitle), t = null;
  }
  function n(i) {
    var r;
    const s = (r = i.target) == null ? void 0 : r.closest("button[aria-label],a[aria-label],summary[aria-label],.workbar a[title]");
    if (!s || t === s || !s.querySelector("svg") || s.closest("dialog") || i.type === "focusin" && !s.matches(":focus-visible")) return;
    const o = s.getAttribute("aria-label") || s.title, d = s.closest(".nav-small .workbar");
    !o || !d && (s.closest(".workbar") || s.innerText.trim()) || (a(), t = s, s.title && (s.dataset.hintTitle = s.title, s.removeAttribute("title")), l = window.setTimeout(() => {
      if (!s.isConnected) return a();
      e.textContent = o, e.hidden = !1;
      const c = s.getBoundingClientRect(), h = e.offsetWidth, p = e.offsetHeight;
      let g = c.left + (c.width - h) / 2, b = c.top - p - 8;
      s.closest(".workbar") ? (g = c.left > h + 8 ? c.left - h - 8 : c.right + 8, b = c.top + (c.height - p) / 2) : b < 6 && (b = c.bottom + 8), e.style.left = Math.max(6, Math.min(g, innerWidth - h - 6)) + "px", e.style.top = Math.max(6, Math.min(b, innerHeight - p - 6)) + "px";
    }, 280));
  }
  document.addEventListener("pointerover", (i) => {
    i.pointerType === "mouse" && n(i);
  }), document.addEventListener("focusin", n);
  for (const i of ["pointerout", "focusout"]) document.addEventListener(i, (s) => {
    t && !t.contains(s.relatedTarget) && a();
  });
  document.addEventListener("keydown", (i) => {
    i.key === "Escape" && a();
  }), document.addEventListener("scroll", a, !0), document.addEventListener("click", a, !0), window.addEventListener("resize", a);
}
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Dn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Ke = {}, Vl = [], qt = () => {
}, rs = () => !1, Ha = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ln = (e) => e.startsWith("onUpdate:"), ct = Object.assign, Fn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, No = Object.prototype.hasOwnProperty, Ge = (e, t) => No.call(e, t), Ie = Array.isArray, Il = (e) => ia(e) === "[object Map]", Nl = (e) => ia(e) === "[object Set]", vi = (e) => ia(e) === "[object Date]", Ae = (e) => typeof e == "function", it = (e) => typeof e == "string", Rt = (e) => typeof e == "symbol", Qe = (e) => e !== null && typeof e == "object", ds = (e) => (Qe(e) || Ae(e)) && Ae(e.then) && Ae(e.catch), cs = Object.prototype.toString, ia = (e) => cs.call(e), jo = (e) => ia(e).slice(8, -1), fs = (e) => ia(e) === "[object Object]", Bn = (e) => it(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Hl = /* @__PURE__ */ Dn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Wa = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, qo = /-\w/g, Tt = Wa(
  (e) => e.replace(qo, (t) => t.slice(1).toUpperCase())
), Do = /\B([A-Z])/g, el = Wa(
  (e) => e.replace(Do, "-$1").toLowerCase()
), Ka = Wa((e) => e.charAt(0).toUpperCase() + e.slice(1)), an = Wa(
  (e) => e ? `on${Ka(e)}` : ""
), Ct = (e, t) => !Object.is(e, t), ya = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, vs = (e, t, l, a = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: a,
    value: l
  });
}, Sa = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let mi;
const Ja = () => mi || (mi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function nl(e) {
  if (Ie(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const a = e[l], n = it(a) ? zo(a) : nl(a);
      if (n)
        for (const i in n)
          t[i] = n[i];
    }
    return t;
  } else if (it(e) || Qe(e))
    return e;
}
const Lo = /;(?![^(]*\))/g, Fo = /:([^]+)/, Bo = /\/\*[^]*?\*\//g;
function zo(e) {
  const t = {};
  return e.replace(Bo, "").split(Lo).forEach((l) => {
    if (l) {
      const a = l.split(Fo);
      a.length > 1 && (t[a[0].trim()] = a[1].trim());
    }
  }), t;
}
function nt(e) {
  let t = "";
  if (it(e))
    t = e;
  else if (Ie(e))
    for (let l = 0; l < e.length; l++) {
      const a = nt(e[l]);
      a && (t += a + " ");
    }
  else if (Qe(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const Ho = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Wo = /* @__PURE__ */ Dn(Ho);
function ms(e) {
  return !!e || e === "";
}
function Ko(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let a = 0; l && a < e.length; a++)
    l = bl(e[a], t[a]);
  return l;
}
function bl(e, t) {
  if (e === t) return !0;
  let l = vi(e), a = vi(t);
  if (l || a)
    return l && a ? e.getTime() === t.getTime() : !1;
  if (l = Rt(e), a = Rt(t), l || a)
    return e === t;
  if (l = Ie(e), a = Ie(t), l || a)
    return l && a ? Ko(e, t) : !1;
  if (l = Qe(e), a = Qe(t), l || a) {
    if (!l || !a)
      return !1;
    const n = Object.keys(e).length, i = Object.keys(t).length;
    if (n !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), d = t.hasOwnProperty(s);
      if (o && !d || !o && d || !bl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function zn(e, t) {
  return e.findIndex((l) => bl(l, t));
}
const hs = (e) => !!(e && e.__v_isRef === !0), f = (e) => it(e) ? e : e == null ? "" : Ie(e) || Qe(e) && (e.toString === cs || !Ae(e.toString)) ? hs(e) ? f(e.value) : JSON.stringify(e, ps, 2) : String(e), ps = (e, t) => hs(t) ? ps(e, t.value) : Il(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [a, n], i) => (l[nn(a, i) + " =>"] = n, l),
    {}
  )
} : Nl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => nn(l))
} : Rt(t) ? nn(t) : Qe(t) && !Ie(t) && !fs(t) ? String(t) : t, nn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Rt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let wt;
class Jo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = wt, !t && wt && (this.index = (wt.scopes || (wt.scopes = [])).push(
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
      const l = wt;
      try {
        return wt = this, t();
      } finally {
        wt = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = wt, wt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (wt = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let l, a;
      for (l = 0, a = this.effects.length; l < a; l++)
        this.effects[l].stop();
      for (this.effects.length = 0, l = 0, a = this.cleanups.length; l < a; l++)
        this.cleanups[l]();
      if (this.cleanups.length = 0, this.scopes) {
        for (l = 0, a = this.scopes.length; l < a; l++)
          this.scopes[l].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const n = this.parent.scopes.pop();
        n && n !== this && (this.parent.scopes[this.index] = n, n.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Go() {
  return wt;
}
let _e;
const sn = /* @__PURE__ */ new WeakSet();
class ys {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, wt && wt.active && wt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, sn.has(this) && (sn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || bs(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, hi(this), ks(this);
    const t = _e, l = Ot;
    _e = this, Ot = !0;
    try {
      return this.fn();
    } finally {
      ws(this), _e = t, Ot = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Kn(t);
      this.deps = this.depsTail = void 0, hi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? sn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    bn(this) && this.run();
  }
  get dirty() {
    return bn(this);
  }
}
let gs = 0, Wl, Kl;
function bs(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Kl, Kl = e;
    return;
  }
  e.next = Wl, Wl = e;
}
function Hn() {
  gs++;
}
function Wn() {
  if (--gs > 0)
    return;
  if (Kl) {
    let t = Kl;
    for (Kl = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; Wl; ) {
    let t = Wl;
    for (Wl = void 0; t; ) {
      const l = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (a) {
          e || (e = a);
        }
      t = l;
    }
  }
  if (e) throw e;
}
function ks(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ws(e) {
  let t, l = e.depsTail, a = l;
  for (; a; ) {
    const n = a.prevDep;
    a.version === -1 ? (a === l && (l = n), Kn(a), Xo(a)) : t = a, a.dep.activeLink = a.prevActiveLink, a.prevActiveLink = void 0, a = n;
  }
  e.deps = t, e.depsTail = l;
}
function bn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Cs(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Cs(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Zl) || (e.globalVersion = Zl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !bn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = _e, a = Ot;
  _e = e, Ot = !0;
  try {
    ks(e);
    const n = e.fn(e._value);
    (t.version === 0 || Ct(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
  } catch (n) {
    throw t.version++, n;
  } finally {
    _e = l, Ot = a, ws(e), e.flags &= -3;
  }
}
function Kn(e, t = !1) {
  const { dep: l, prevSub: a, nextSub: n } = e;
  if (a && (a.nextSub = n, e.prevSub = void 0), n && (n.prevSub = a, e.nextSub = void 0), l.subs === e && (l.subs = a, !a && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Kn(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function Xo(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let Ot = !0;
const $s = [];
function Xt() {
  $s.push(Ot), Ot = !1;
}
function Yt() {
  const e = $s.pop();
  Ot = e === void 0 ? !0 : e;
}
function hi(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = _e;
    _e = void 0;
    try {
      t();
    } finally {
      _e = l;
    }
  }
}
let Zl = 0;
class Yo {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Ga {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!_e || !Ot || _e === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== _e)
      l = this.activeLink = new Yo(_e, this), _e.deps ? (l.prevDep = _e.depsTail, _e.depsTail.nextDep = l, _e.depsTail = l) : _e.deps = _e.depsTail = l, Ss(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const a = l.nextDep;
      a.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = a), l.prevDep = _e.depsTail, l.nextDep = void 0, _e.depsTail.nextDep = l, _e.depsTail = l, _e.deps === l && (_e.deps = a);
    }
    return l;
  }
  trigger(t) {
    this.version++, Zl++, this.notify(t);
  }
  notify(t) {
    Hn();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Wn();
    }
  }
}
function Ss(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let a = t.deps; a; a = a.nextDep)
        Ss(a);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const kn = /* @__PURE__ */ new WeakMap(), yl = Symbol(
  ""
), wn = Symbol(
  ""
), _l = Symbol(
  ""
);
function mt(e, t, l) {
  if (Ot && _e) {
    let a = kn.get(e);
    a || kn.set(e, a = /* @__PURE__ */ new Map());
    let n = a.get(l);
    n || (a.set(l, n = new Ga()), n.map = a, n.key = l), n.track();
  }
}
function Kt(e, t, l, a, n, i) {
  const s = kn.get(e);
  if (!s) {
    Zl++;
    return;
  }
  const o = (d) => {
    d && d.trigger();
  };
  if (Hn(), t === "clear")
    s.forEach(o);
  else {
    const d = Ie(e), r = d && Bn(l);
    if (d && l === "length") {
      const c = Number(a);
      s.forEach((h, p) => {
        (p === "length" || p === _l || !Rt(p) && p >= c) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), r && o(s.get(_l)), t) {
        case "add":
          d ? r && o(s.get("length")) : (o(s.get(yl)), Il(e) && o(s.get(wn)));
          break;
        case "delete":
          d || (o(s.get(yl)), Il(e) && o(s.get(wn)));
          break;
        case "set":
          Il(e) && o(s.get(yl));
          break;
      }
  }
  Wn();
}
function wl(e) {
  const t = Je(e);
  return t === e ? t : (mt(t, "iterate", _l), Ut(e) ? t : t.map(ut));
}
function Xa(e) {
  return mt(e = Je(e), "iterate", _l), e;
}
const Qo = {
  __proto__: null,
  [Symbol.iterator]() {
    return on(this, Symbol.iterator, ut);
  },
  concat(...e) {
    return wl(this).concat(
      ...e.map((t) => Ie(t) ? wl(t) : t)
    );
  },
  entries() {
    return on(this, "entries", (e) => (e[1] = ut(e[1]), e));
  },
  every(e, t) {
    return zt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return zt(this, "filter", e, t, (l) => l.map(ut), arguments);
  },
  find(e, t) {
    return zt(this, "find", e, t, ut, arguments);
  },
  findIndex(e, t) {
    return zt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return zt(this, "findLast", e, t, ut, arguments);
  },
  findLastIndex(e, t) {
    return zt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return zt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return un(this, "includes", e);
  },
  indexOf(...e) {
    return un(this, "indexOf", e);
  },
  join(e) {
    return wl(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return un(this, "lastIndexOf", e);
  },
  map(e, t) {
    return zt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ll(this, "pop");
  },
  push(...e) {
    return Ll(this, "push", e);
  },
  reduce(e, ...t) {
    return pi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return pi(this, "reduceRight", e, t);
  },
  shift() {
    return Ll(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return zt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ll(this, "splice", e);
  },
  toReversed() {
    return wl(this).toReversed();
  },
  toSorted(e) {
    return wl(this).toSorted(e);
  },
  toSpliced(...e) {
    return wl(this).toSpliced(...e);
  },
  unshift(...e) {
    return Ll(this, "unshift", e);
  },
  values() {
    return on(this, "values", ut);
  }
};
function on(e, t, l) {
  const a = Xa(e), n = a[t]();
  return a !== e && !Ut(e) && (n._next = n.next, n.next = () => {
    const i = n._next();
    return i.done || (i.value = l(i.value)), i;
  }), n;
}
const Zo = Array.prototype;
function zt(e, t, l, a, n, i) {
  const s = Xa(e), o = s !== e && !Ut(e), d = s[t];
  if (d !== Zo[t]) {
    const h = d.apply(e, i);
    return o ? ut(h) : h;
  }
  let r = l;
  s !== e && (o ? r = function(h, p) {
    return l.call(this, ut(h), p, e);
  } : l.length > 2 && (r = function(h, p) {
    return l.call(this, h, p, e);
  }));
  const c = d.call(s, r, a);
  return o && n ? n(c) : c;
}
function pi(e, t, l, a) {
  const n = Xa(e);
  let i = l;
  return n !== e && (Ut(e) ? l.length > 3 && (i = function(s, o, d) {
    return l.call(this, s, o, d, e);
  }) : i = function(s, o, d) {
    return l.call(this, s, ut(o), d, e);
  }), n[t](i, ...a);
}
function un(e, t, l) {
  const a = Je(e);
  mt(a, "iterate", _l);
  const n = a[t](...l);
  return (n === -1 || n === !1) && Yn(l[0]) ? (l[0] = Je(l[0]), a[t](...l)) : n;
}
function Ll(e, t, l = []) {
  Xt(), Hn();
  const a = Je(e)[t].apply(e, l);
  return Wn(), Yt(), a;
}
const _o = /* @__PURE__ */ Dn("__proto__,__v_isRef,__isVue"), xs = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Rt)
);
function eu(e) {
  Rt(e) || (e = String(e));
  const t = Je(this);
  return mt(t, "has", e), t.hasOwnProperty(e);
}
class Vs {
  constructor(t = !1, l = !1) {
    this._isReadonly = t, this._isShallow = l;
  }
  get(t, l, a) {
    if (l === "__v_skip") return t.__v_skip;
    const n = this._isReadonly, i = this._isShallow;
    if (l === "__v_isReactive")
      return !n;
    if (l === "__v_isReadonly")
      return n;
    if (l === "__v_isShallow")
      return i;
    if (l === "__v_raw")
      return a === (n ? i ? du : Us : i ? Ts : Ps).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(a) ? t : void 0;
    const s = Ie(t);
    if (!n) {
      let d;
      if (s && (d = Qo[l]))
        return d;
      if (l === "hasOwnProperty")
        return eu;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      dt(t) ? t : a
    );
    if ((Rt(l) ? xs.has(l) : _o(l)) || (n || mt(t, "get", l), i))
      return o;
    if (dt(o)) {
      const d = s && Bn(l) ? o : o.value;
      return n && Qe(d) ? $n(d) : d;
    }
    return Qe(o) ? n ? $n(o) : Gn(o) : o;
  }
}
class Is extends Vs {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, a, n) {
    let i = t[l];
    if (!this._isShallow) {
      const d = ul(i);
      if (!Ut(a) && !ul(a) && (i = Je(i), a = Je(a)), !Ie(t) && dt(i) && !dt(a))
        return d || (i.value = a), !0;
    }
    const s = Ie(t) && Bn(l) ? Number(l) < t.length : Ge(t, l), o = Reflect.set(
      t,
      l,
      a,
      dt(t) ? t : n
    );
    return t === Je(n) && (s ? Ct(a, i) && Kt(t, "set", l, a) : Kt(t, "add", l, a)), o;
  }
  deleteProperty(t, l) {
    const a = Ge(t, l);
    t[l];
    const n = Reflect.deleteProperty(t, l);
    return n && a && Kt(t, "delete", l, void 0), n;
  }
  has(t, l) {
    const a = Reflect.has(t, l);
    return (!Rt(l) || !xs.has(l)) && mt(t, "has", l), a;
  }
  ownKeys(t) {
    return mt(
      t,
      "iterate",
      Ie(t) ? "length" : yl
    ), Reflect.ownKeys(t);
  }
}
class tu extends Vs {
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
const lu = /* @__PURE__ */ new Is(), au = /* @__PURE__ */ new tu(), nu = /* @__PURE__ */ new Is(!0);
const Cn = (e) => e, da = (e) => Reflect.getPrototypeOf(e);
function iu(e, t, l) {
  return function(...a) {
    const n = this.__v_raw, i = Je(n), s = Il(i), o = e === "entries" || e === Symbol.iterator && s, d = e === "keys" && s, r = n[e](...a), c = l ? Cn : t ? xa : ut;
    return !t && mt(
      i,
      "iterate",
      d ? wn : yl
    ), {
      // iterator protocol
      next() {
        const { value: h, done: p } = r.next();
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
function ca(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function su(e, t) {
  const l = {
    get(n) {
      const i = this.__v_raw, s = Je(i), o = Je(n);
      e || (Ct(n, o) && mt(s, "get", n), mt(s, "get", o));
      const { has: d } = da(s), r = t ? Cn : e ? xa : ut;
      if (d.call(s, n))
        return r(i.get(n));
      if (d.call(s, o))
        return r(i.get(o));
      i !== s && i.get(n);
    },
    get size() {
      const n = this.__v_raw;
      return !e && mt(Je(n), "iterate", yl), n.size;
    },
    has(n) {
      const i = this.__v_raw, s = Je(i), o = Je(n);
      return e || (Ct(n, o) && mt(s, "has", n), mt(s, "has", o)), n === o ? i.has(n) : i.has(n) || i.has(o);
    },
    forEach(n, i) {
      const s = this, o = s.__v_raw, d = Je(o), r = t ? Cn : e ? xa : ut;
      return !e && mt(d, "iterate", yl), o.forEach((c, h) => n.call(i, r(c), r(h), s));
    }
  };
  return ct(
    l,
    e ? {
      add: ca("add"),
      set: ca("set"),
      delete: ca("delete"),
      clear: ca("clear")
    } : {
      add(n) {
        !t && !Ut(n) && !ul(n) && (n = Je(n));
        const i = Je(this);
        return da(i).has.call(i, n) || (i.add(n), Kt(i, "add", n, n)), this;
      },
      set(n, i) {
        !t && !Ut(i) && !ul(i) && (i = Je(i));
        const s = Je(this), { has: o, get: d } = da(s);
        let r = o.call(s, n);
        r || (n = Je(n), r = o.call(s, n));
        const c = d.call(s, n);
        return s.set(n, i), r ? Ct(i, c) && Kt(s, "set", n, i) : Kt(s, "add", n, i), this;
      },
      delete(n) {
        const i = Je(this), { has: s, get: o } = da(i);
        let d = s.call(i, n);
        d || (n = Je(n), d = s.call(i, n)), o && o.call(i, n);
        const r = i.delete(n);
        return d && Kt(i, "delete", n, void 0), r;
      },
      clear() {
        const n = Je(this), i = n.size !== 0, s = n.clear();
        return i && Kt(
          n,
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
  ].forEach((n) => {
    l[n] = iu(n, e, t);
  }), l;
}
function Jn(e, t) {
  const l = su(e, t);
  return (a, n, i) => n === "__v_isReactive" ? !e : n === "__v_isReadonly" ? e : n === "__v_raw" ? a : Reflect.get(
    Ge(l, n) && n in a ? l : a,
    n,
    i
  );
}
const ou = {
  get: /* @__PURE__ */ Jn(!1, !1)
}, uu = {
  get: /* @__PURE__ */ Jn(!1, !0)
}, ru = {
  get: /* @__PURE__ */ Jn(!0, !1)
};
const Ps = /* @__PURE__ */ new WeakMap(), Ts = /* @__PURE__ */ new WeakMap(), Us = /* @__PURE__ */ new WeakMap(), du = /* @__PURE__ */ new WeakMap();
function cu(e) {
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
function fu(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : cu(jo(e));
}
function Gn(e) {
  return ul(e) ? e : Xn(
    e,
    !1,
    lu,
    ou,
    Ps
  );
}
function vu(e) {
  return Xn(
    e,
    !1,
    nu,
    uu,
    Ts
  );
}
function $n(e) {
  return Xn(
    e,
    !0,
    au,
    ru,
    Us
  );
}
function Xn(e, t, l, a, n) {
  if (!Qe(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = fu(e);
  if (i === 0)
    return e;
  const s = n.get(e);
  if (s)
    return s;
  const o = new Proxy(
    e,
    i === 2 ? a : l
  );
  return n.set(e, o), o;
}
function Pl(e) {
  return ul(e) ? Pl(e.__v_raw) : !!(e && e.__v_isReactive);
}
function ul(e) {
  return !!(e && e.__v_isReadonly);
}
function Ut(e) {
  return !!(e && e.__v_isShallow);
}
function Yn(e) {
  return e ? !!e.__v_raw : !1;
}
function Je(e) {
  const t = e && e.__v_raw;
  return t ? Je(t) : e;
}
function mu(e) {
  return !Ge(e, "__v_skip") && Object.isExtensible(e) && vs(e, "__v_skip", !0), e;
}
const ut = (e) => Qe(e) ? Gn(e) : e, xa = (e) => Qe(e) ? $n(e) : e;
function dt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function T(e) {
  return As(e, !1);
}
function Sl(e) {
  return As(e, !0);
}
function As(e, t) {
  return dt(e) ? e : new hu(e, t);
}
class hu {
  constructor(t, l) {
    this.dep = new Ga(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Je(t), this._value = l ? t : ut(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, a = this.__v_isShallow || Ut(t) || ul(t);
    t = a ? t : Je(t), Ct(t, l) && (this._rawValue = t, this._value = a ? t : ut(t), this.dep.trigger());
  }
}
function K(e) {
  return dt(e) ? e.value : e;
}
const pu = {
  get: (e, t, l) => t === "__v_raw" ? e : K(Reflect.get(e, t, l)),
  set: (e, t, l, a) => {
    const n = e[t];
    return dt(n) && !dt(l) ? (n.value = l, !0) : Reflect.set(e, t, l, a);
  }
};
function Es(e) {
  return Pl(e) ? e : new Proxy(e, pu);
}
class yu {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new Ga(), { get: a, set: n } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = a, this._set = n;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function gu(e) {
  return new yu(e);
}
class bu {
  constructor(t, l, a) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new Ga(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Zl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = a;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    _e !== this)
      return bs(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Cs(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function ku(e, t, l = !1) {
  let a, n;
  return Ae(e) ? a = e : (a = e.get, n = e.set), new bu(a, n, l);
}
const fa = {}, Va = /* @__PURE__ */ new WeakMap();
let vl;
function wu(e, t = !1, l = vl) {
  if (l) {
    let a = Va.get(l);
    a || Va.set(l, a = []), a.push(e);
  }
}
function Cu(e, t, l = Ke) {
  const { immediate: a, deep: n, once: i, scheduler: s, augmentJob: o, call: d } = l, r = (I) => n ? I : Ut(I) || n === !1 || n === 0 ? Jt(I, 1) : Jt(I);
  let c, h, p, g, b = !1, w = !1;
  if (dt(e) ? (h = () => e.value, b = Ut(e)) : Pl(e) ? (h = () => r(e), b = !0) : Ie(e) ? (w = !0, b = e.some((I) => Pl(I) || Ut(I)), h = () => e.map((I) => {
    if (dt(I))
      return I.value;
    if (Pl(I))
      return r(I);
    if (Ae(I))
      return d ? d(I, 2) : I();
  })) : Ae(e) ? t ? h = d ? () => d(e, 2) : e : h = () => {
    if (p) {
      Xt();
      try {
        p();
      } finally {
        Yt();
      }
    }
    const I = vl;
    vl = c;
    try {
      return d ? d(e, 3, [g]) : e(g);
    } finally {
      vl = I;
    }
  } : h = qt, t && n) {
    const I = h, M = n === !0 ? 1 / 0 : n;
    h = () => Jt(I(), M);
  }
  const x = Go(), k = () => {
    c.stop(), x && x.active && Fn(x.effects, c);
  };
  if (i && t) {
    const I = t;
    t = (...M) => {
      I(...M), k();
    };
  }
  let U = w ? new Array(e.length).fill(fa) : fa;
  const R = (I) => {
    if (!(!(c.flags & 1) || !c.dirty && !I))
      if (t) {
        const M = c.run();
        if (n || b || (w ? M.some((q, G) => Ct(q, U[G])) : Ct(M, U))) {
          p && p();
          const q = vl;
          vl = c;
          try {
            const G = [
              M,
              // pass undefined as the old value when it's changed for the first time
              U === fa ? void 0 : w && U[0] === fa ? [] : U,
              g
            ];
            U = M, d ? d(t, 3, G) : (
              // @ts-expect-error
              t(...G)
            );
          } finally {
            vl = q;
          }
        }
      } else
        c.run();
  };
  return o && o(R), c = new ys(h), c.scheduler = s ? () => s(R, !1) : R, g = (I) => wu(I, !1, c), p = c.onStop = () => {
    const I = Va.get(c);
    if (I) {
      if (d)
        d(I, 4);
      else
        for (const M of I) M();
      Va.delete(c);
    }
  }, t ? a ? R(!0) : U = c.run() : s ? s(R.bind(null, !0), !0) : c.run(), k.pause = c.pause.bind(c), k.resume = c.resume.bind(c), k.stop = k, k;
}
function Jt(e, t = 1 / 0, l) {
  if (t <= 0 || !Qe(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, dt(e))
    Jt(e.value, t, l);
  else if (Ie(e))
    for (let a = 0; a < e.length; a++)
      Jt(e[a], t, l);
  else if (Nl(e) || Il(e))
    e.forEach((a) => {
      Jt(a, t, l);
    });
  else if (fs(e)) {
    for (const a in e)
      Jt(e[a], t, l);
    for (const a of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, a) && Jt(e[a], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function sa(e, t, l, a) {
  try {
    return a ? e(...a) : e();
  } catch (n) {
    Ya(n, t, l);
  }
}
function Lt(e, t, l, a) {
  if (Ae(e)) {
    const n = sa(e, t, l, a);
    return n && ds(n) && n.catch((i) => {
      Ya(i, t, l);
    }), n;
  }
  if (Ie(e)) {
    const n = [];
    for (let i = 0; i < e.length; i++)
      n.push(Lt(e[i], t, l, a));
    return n;
  }
}
function Ya(e, t, l, a = !0) {
  const n = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ke;
  if (t) {
    let o = t.parent;
    const d = t.proxy, r = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let h = 0; h < c.length; h++)
          if (c[h](e, d, r) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      Xt(), sa(i, null, 10, [
        e,
        d,
        r
      ]), Yt();
      return;
    }
  }
  $u(e, l, n, a, s);
}
function $u(e, t, l, a = !0, n = !1) {
  if (n)
    throw e;
  console.error(e);
}
const bt = [];
let Nt = -1;
const Tl = [];
let ll = null, $l = 0;
const Os = /* @__PURE__ */ Promise.resolve();
let Ia = null;
function jl(e) {
  const t = Ia || Os;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Su(e) {
  let t = Nt + 1, l = bt.length;
  for (; t < l; ) {
    const a = t + l >>> 1, n = bt[a], i = ea(n);
    i < e || i === e && n.flags & 2 ? t = a + 1 : l = a;
  }
  return t;
}
function Qn(e) {
  if (!(e.flags & 1)) {
    const t = ea(e), l = bt[bt.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ea(l) ? bt.push(e) : bt.splice(Su(t), 0, e), e.flags |= 1, Rs();
  }
}
function Rs() {
  Ia || (Ia = Os.then(Ns));
}
function xu(e) {
  Ie(e) ? Tl.push(...e) : ll && e.id === -1 ? ll.splice($l + 1, 0, e) : e.flags & 1 || (Tl.push(e), e.flags |= 1), Rs();
}
function yi(e, t, l = Nt + 1) {
  for (; l < bt.length; l++) {
    const a = bt[l];
    if (a && a.flags & 2) {
      if (e && a.id !== e.uid)
        continue;
      bt.splice(l, 1), l--, a.flags & 4 && (a.flags &= -2), a(), a.flags & 4 || (a.flags &= -2);
    }
  }
}
function Ms(e) {
  if (Tl.length) {
    const t = [...new Set(Tl)].sort(
      (l, a) => ea(l) - ea(a)
    );
    if (Tl.length = 0, ll) {
      ll.push(...t);
      return;
    }
    for (ll = t, $l = 0; $l < ll.length; $l++) {
      const l = ll[$l];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    ll = null, $l = 0;
  }
}
const ea = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ns(e) {
  try {
    for (Nt = 0; Nt < bt.length; Nt++) {
      const t = bt[Nt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), sa(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Nt < bt.length; Nt++) {
      const t = bt[Nt];
      t && (t.flags &= -2);
    }
    Nt = -1, bt.length = 0, Ms(), Ia = null, (bt.length || Tl.length) && Ns();
  }
}
let rt = null, js = null;
function Pa(e) {
  const t = rt;
  return rt = e, js = e && e.type.__scopeId || null, t;
}
function re(e, t = rt, l) {
  if (!t || e._n)
    return e;
  const a = (...n) => {
    a._d && Ea(-1);
    const i = Pa(t);
    let s;
    try {
      s = e(...n);
    } finally {
      Pa(i), a._d && Ea(1);
    }
    return s;
  };
  return a._n = !0, a._c = !0, a._d = !0, a;
}
function we(e, t) {
  if (rt === null)
    return e;
  const l = en(rt), a = e.dirs || (e.dirs = []);
  for (let n = 0; n < t.length; n++) {
    let [i, s, o, d = Ke] = t[n];
    i && (Ae(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Jt(s), a.push({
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
function cl(e, t, l, a) {
  const n = e.dirs, i = t && t.dirs;
  for (let s = 0; s < n.length; s++) {
    const o = n[s];
    i && (o.oldValue = i[s].value);
    let d = o.dir[a];
    d && (Xt(), Lt(d, l, 8, [
      e.el,
      o,
      e,
      t
    ]), Yt());
  }
}
const qs = Symbol("_vte"), Vu = (e) => e.__isTeleport, Jl = (e) => e && (e.disabled || e.disabled === ""), gi = (e) => e && (e.defer || e.defer === ""), bi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, ki = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Sn = (e, t) => {
  const l = e && e.to;
  return it(l) ? t ? t(l) : null : l;
}, Ds = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, a, n, i, s, o, d, r) {
    const {
      mc: c,
      pc: h,
      pbc: p,
      o: { insert: g, querySelector: b, createText: w, createComment: x }
    } = r, k = Jl(t.props);
    let { shapeFlag: U, children: R, dynamicChildren: I } = t;
    if (e == null) {
      const M = t.el = w(""), q = t.anchor = w("");
      g(M, l, a), g(q, l, a);
      const G = (se, me) => {
        U & 16 && c(
          R,
          se,
          me,
          n,
          i,
          s,
          o,
          d
        );
      }, H = () => {
        const se = t.target = Sn(t.props, b), me = Ls(se, t, w, g);
        se && (s !== "svg" && bi(se) ? s = "svg" : s !== "mathml" && ki(se) && (s = "mathml"), n && n.isCE && (n.ce._teleportTargets || (n.ce._teleportTargets = /* @__PURE__ */ new Set())).add(se), k || (G(se, me), ga(t, !1)));
      };
      k && (G(l, q), ga(t, !0)), gi(t.props) ? (t.el.__isMounted = !1, yt(() => {
        H(), delete t.el.__isMounted;
      }, i)) : H();
    } else {
      if (gi(t.props) && e.el.__isMounted === !1) {
        yt(() => {
          Ds.process(
            e,
            t,
            l,
            a,
            n,
            i,
            s,
            o,
            d,
            r
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const M = t.anchor = e.anchor, q = t.target = e.target, G = t.targetAnchor = e.targetAnchor, H = Jl(e.props), se = H ? l : q, me = H ? M : G;
      if (s === "svg" || bi(q) ? s = "svg" : (s === "mathml" || ki(q)) && (s = "mathml"), I ? (p(
        e.dynamicChildren,
        I,
        se,
        n,
        i,
        s,
        o
      ), li(e, t, !0)) : d || h(
        e,
        t,
        se,
        me,
        n,
        i,
        s,
        o,
        !1
      ), k)
        H ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : va(
          t,
          l,
          M,
          r,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const pe = t.target = Sn(
          t.props,
          b
        );
        pe && va(
          t,
          pe,
          null,
          r,
          0
        );
      } else H && va(
        t,
        q,
        G,
        r,
        1
      );
      ga(t, k);
    }
  },
  remove(e, t, l, { um: a, o: { remove: n } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: d,
      targetStart: r,
      targetAnchor: c,
      target: h,
      props: p
    } = e;
    if (h && (n(r), n(c)), i && n(d), s & 16) {
      const g = i || !Jl(p);
      for (let b = 0; b < o.length; b++) {
        const w = o[b];
        a(
          w,
          t,
          l,
          g,
          !!w.dynamicChildren
        );
      }
    }
  },
  move: va,
  hydrate: Iu
};
function va(e, t, l, { o: { insert: a }, m: n }, i = 2) {
  i === 0 && a(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: d, children: r, props: c } = e, h = i === 2;
  if (h && a(s, t, l), (!h || Jl(c)) && d & 16)
    for (let p = 0; p < r.length; p++)
      n(
        r[p],
        t,
        l,
        2
      );
  h && a(o, t, l);
}
function Iu(e, t, l, a, n, i, {
  o: { nextSibling: s, parentNode: o, querySelector: d, insert: r, createText: c }
}, h) {
  function p(w, x, k, U) {
    x.anchor = h(
      s(w),
      x,
      o(w),
      l,
      a,
      n,
      i
    ), x.targetStart = k, x.targetAnchor = U;
  }
  const g = t.target = Sn(
    t.props,
    d
  ), b = Jl(t.props);
  if (g) {
    const w = g._lpa || g.firstChild;
    if (t.shapeFlag & 16)
      if (b)
        p(
          e,
          t,
          w,
          w && s(w)
        );
      else {
        t.anchor = s(e);
        let x = w;
        for (; x; ) {
          if (x && x.nodeType === 8) {
            if (x.data === "teleport start anchor")
              t.targetStart = x;
            else if (x.data === "teleport anchor") {
              t.targetAnchor = x, g._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          x = s(x);
        }
        t.targetAnchor || Ls(g, t, c, r), h(
          w && s(w),
          t,
          g,
          l,
          a,
          n,
          i
        );
      }
    ga(t, b);
  } else b && t.shapeFlag & 16 && p(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Pu = Ds;
function ga(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let a, n;
    for (t ? (a = e.el, n = e.anchor) : (a = e.targetStart, n = e.targetAnchor); a && a !== n; )
      a.nodeType === 1 && a.setAttribute("data-v-owner", l.uid), a = a.nextSibling;
    l.ut();
  }
}
function Ls(e, t, l, a) {
  const n = t.targetStart = l(""), i = t.targetAnchor = l("");
  return n[qs] = i, e && (a(n, e), a(i, e)), i;
}
const Tu = Symbol("_leaveCb");
function Zn(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Zn(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function ql(e, t) {
  return Ae(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ct({ name: e.name }, t, { setup: e })
  ) : e;
}
function oa() {
  const e = ii();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Fs(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Ta = /* @__PURE__ */ new WeakMap();
function Gl(e, t, l, a, n = !1) {
  if (Ie(e)) {
    e.forEach(
      (b, w) => Gl(
        b,
        t && (Ie(t) ? t[w] : t),
        l,
        a,
        n
      )
    );
    return;
  }
  if (Ul(a) && !n) {
    a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && Gl(e, t, l, a.component.subTree);
    return;
  }
  const i = a.shapeFlag & 4 ? en(a.component) : a.el, s = n ? null : i, { i: o, r: d } = e, r = t && t.r, c = o.refs === Ke ? o.refs = {} : o.refs, h = o.setupState, p = Je(h), g = h === Ke ? rs : (b) => Ge(p, b);
  if (r != null && r !== d) {
    if (wi(t), it(r))
      c[r] = null, g(r) && (h[r] = null);
    else if (dt(r)) {
      r.value = null;
      const b = t;
      b.k && (c[b.k] = null);
    }
  }
  if (Ae(d))
    sa(d, o, 12, [s, c]);
  else {
    const b = it(d), w = dt(d);
    if (b || w) {
      const x = () => {
        if (e.f) {
          const k = b ? g(d) ? h[d] : c[d] : d.value;
          if (n)
            Ie(k) && Fn(k, i);
          else if (Ie(k))
            k.includes(i) || k.push(i);
          else if (b)
            c[d] = [i], g(d) && (h[d] = c[d]);
          else {
            const U = [i];
            d.value = U, e.k && (c[e.k] = U);
          }
        } else b ? (c[d] = s, g(d) && (h[d] = s)) : w && (d.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const k = () => {
          x(), Ta.delete(e);
        };
        k.id = -1, Ta.set(e, k), yt(k, l);
      } else
        wi(e), x();
    }
  }
}
function wi(e) {
  const t = Ta.get(e);
  t && (t.flags |= 8, Ta.delete(e));
}
Ja().requestIdleCallback;
Ja().cancelIdleCallback;
const Ul = (e) => !!e.type.__asyncLoader, Bs = (e) => e.type.__isKeepAlive;
function Uu(e, t) {
  zs(e, "a", t);
}
function Au(e, t) {
  zs(e, "da", t);
}
function zs(e, t, l = ht) {
  const a = e.__wdc || (e.__wdc = () => {
    let n = l;
    for (; n; ) {
      if (n.isDeactivated)
        return;
      n = n.parent;
    }
    return e();
  });
  if (Qa(t, a, l), l) {
    let n = l.parent;
    for (; n && n.parent; )
      Bs(n.parent.vnode) && Eu(a, t, l, n), n = n.parent;
  }
}
function Eu(e, t, l, a) {
  const n = Qa(
    t,
    e,
    a,
    !0
    /* prepend */
  );
  Bt(() => {
    Fn(a[t], n);
  }, l);
}
function Qa(e, t, l = ht, a = !1) {
  if (l) {
    const n = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      Xt();
      const o = ua(l), d = Lt(t, l, e, s);
      return o(), Yt(), d;
    });
    return a ? n.unshift(i) : n.push(i), i;
  }
}
const tl = (e) => (t, l = ht) => {
  (!aa || e === "sp") && Qa(e, (...a) => t(...a), l);
}, Ou = tl("bm"), St = tl("m"), Ru = tl(
  "bu"
), Hs = tl("u"), _n = tl(
  "bum"
), Bt = tl("um"), Mu = tl(
  "sp"
), Nu = tl("rtg"), ju = tl("rtc");
function qu(e, t = ht) {
  Qa("ec", e, t);
}
const Ws = "components";
function Ks(e, t) {
  return Xs(Ws, e, !0, t) || e;
}
const Js = Symbol.for("v-ndc");
function Gs(e) {
  return it(e) ? Xs(Ws, e, !1) || e : e || Js;
}
function Xs(e, t, l = !0, a = !1) {
  const n = rt || ht;
  if (n) {
    const i = n.type;
    {
      const o = Vr(
        i,
        !1
      );
      if (o && (o === t || o === Tt(t) || o === Ka(Tt(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ci(n[e] || i[e], t) || // global registration
      Ci(n.appContext[e], t)
    );
    return !s && a ? i : s;
  }
}
function Ci(e, t) {
  return e && (e[t] || e[Tt(t)] || e[Ka(Tt(t))]);
}
function oe(e, t, l, a) {
  let n;
  const i = l, s = Ie(e);
  if (s || it(e)) {
    const o = s && Pl(e);
    let d = !1, r = !1;
    o && (d = !Ut(e), r = ul(e), e = Xa(e)), n = new Array(e.length);
    for (let c = 0, h = e.length; c < h; c++)
      n[c] = t(
        d ? r ? xa(ut(e[c])) : ut(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    n = new Array(e);
    for (let o = 0; o < e; o++)
      n[o] = t(o + 1, o, void 0, i);
  } else if (Qe(e))
    if (e[Symbol.iterator])
      n = Array.from(
        e,
        (o, d) => t(o, d, void 0, i)
      );
    else {
      const o = Object.keys(e);
      n = new Array(o.length);
      for (let d = 0, r = o.length; d < r; d++) {
        const c = o[d];
        n[d] = t(e[c], c, d, i);
      }
    }
  else
    n = [];
  return n;
}
function gt(e, t, l = {}, a, n) {
  if (rt.ce || rt.parent && Ul(rt.parent) && rt.parent.ce) {
    const r = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), u(), he(
      D,
      null,
      [N("slot", l, a && a())],
      r ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), u();
  const s = i && Ys(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, d = he(
    D,
    {
      key: (o && !Rt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && a ? "_fb" : "")
    },
    s || (a ? a() : []),
    s && e._ === 1 ? 64 : -2
  );
  return d.scopeId && (d.slotScopeIds = [d.scopeId + "-s"]), i && i._c && (i._d = !0), d;
}
function Ys(e) {
  return e.some((t) => la(t) ? !(t.type === Qt || t.type === D && !Ys(t.children)) : !0) ? e : null;
}
const xn = (e) => e ? po(e) ? en(e) : xn(e.parent) : null, Xl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ct(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => xn(e.parent),
    $root: (e) => xn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Zs(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Qn(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = jl.bind(e.proxy)),
    $watch: (e) => or.bind(e)
  })
), rn = (e, t) => e !== Ke && !e.__isScriptSetup && Ge(e, t), Du = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: a, data: n, props: i, accessCache: s, type: o, appContext: d } = e;
    let r;
    if (t[0] !== "$") {
      const g = s[t];
      if (g !== void 0)
        switch (g) {
          case 1:
            return a[t];
          case 2:
            return n[t];
          case 4:
            return l[t];
          case 3:
            return i[t];
        }
      else {
        if (rn(a, t))
          return s[t] = 1, a[t];
        if (n !== Ke && Ge(n, t))
          return s[t] = 2, n[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (r = e.propsOptions[0]) && Ge(r, t)
        )
          return s[t] = 3, i[t];
        if (l !== Ke && Ge(l, t))
          return s[t] = 4, l[t];
        Vn && (s[t] = 0);
      }
    }
    const c = Xl[t];
    let h, p;
    if (c)
      return t === "$attrs" && mt(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Ke && Ge(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      p = d.config.globalProperties, Ge(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, l) {
    const { data: a, setupState: n, ctx: i } = e;
    return rn(n, t) ? (n[t] = l, !0) : a !== Ke && Ge(a, t) ? (a[t] = l, !0) : Ge(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: a, appContext: n, propsOptions: i, type: s }
  }, o) {
    let d, r;
    return !!(l[o] || e !== Ke && o[0] !== "$" && Ge(e, o) || rn(t, o) || (d = i[0]) && Ge(d, o) || Ge(a, o) || Ge(Xl, o) || Ge(n.config.globalProperties, o) || (r = s.__cssModules) && r[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Ge(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function Ua(e) {
  return Ie(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ot(e, t) {
  return !e || !t ? e || t : Ie(e) && Ie(t) ? e.concat(t) : ct({}, Ua(e), Ua(t));
}
let Vn = !0;
function Lu(e) {
  const t = Zs(e), l = e.proxy, a = e.ctx;
  Vn = !1, t.beforeCreate && $i(t.beforeCreate, e, "bc");
  const {
    // state
    data: n,
    computed: i,
    methods: s,
    watch: o,
    provide: d,
    inject: r,
    // lifecycle
    created: c,
    beforeMount: h,
    mounted: p,
    beforeUpdate: g,
    updated: b,
    activated: w,
    deactivated: x,
    beforeDestroy: k,
    beforeUnmount: U,
    destroyed: R,
    unmounted: I,
    render: M,
    renderTracked: q,
    renderTriggered: G,
    errorCaptured: H,
    serverPrefetch: se,
    // public API
    expose: me,
    inheritAttrs: pe,
    // assets
    components: B,
    directives: L,
    filters: W
  } = t;
  if (r && Fu(r, a, null), s)
    for (const be in s) {
      const S = s[be];
      Ae(S) && (a[be] = S.bind(l));
    }
  if (n) {
    const be = n.call(l, l);
    Qe(be) && (e.data = Gn(be));
  }
  if (Vn = !0, i)
    for (const be in i) {
      const S = i[be], V = Ae(S) ? S.bind(l, l) : Ae(S.get) ? S.get.bind(l, l) : qt, C = !Ae(S) && Ae(S.set) ? S.set.bind(l) : qt, O = ae({
        get: V,
        set: C
      });
      Object.defineProperty(a, be, {
        enumerable: !0,
        configurable: !0,
        get: () => O.value,
        set: (ce) => O.value = ce
      });
    }
  if (o)
    for (const be in o)
      Qs(o[be], a, l, be);
  if (d) {
    const be = Ae(d) ? d.call(l) : d;
    Reflect.ownKeys(be).forEach((S) => {
      Ju(S, be[S]);
    });
  }
  c && $i(c, e, "c");
  function z(be, S) {
    Ie(S) ? S.forEach((V) => be(V.bind(l))) : S && be(S.bind(l));
  }
  if (z(Ou, h), z(St, p), z(Ru, g), z(Hs, b), z(Uu, w), z(Au, x), z(qu, H), z(ju, q), z(Nu, G), z(_n, U), z(Bt, I), z(Mu, se), Ie(me))
    if (me.length) {
      const be = e.exposed || (e.exposed = {});
      me.forEach((S) => {
        Object.defineProperty(be, S, {
          get: () => l[S],
          set: (V) => l[S] = V,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  M && e.render === qt && (e.render = M), pe != null && (e.inheritAttrs = pe), B && (e.components = B), L && (e.directives = L), se && Fs(e);
}
function Fu(e, t, l = qt) {
  Ie(e) && (e = In(e));
  for (const a in e) {
    const n = e[a];
    let i;
    Qe(n) ? "default" in n ? i = ba(
      n.from || a,
      n.default,
      !0
    ) : i = ba(n.from || a) : i = ba(n), dt(i) ? Object.defineProperty(t, a, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[a] = i;
  }
}
function $i(e, t, l) {
  Lt(
    Ie(e) ? e.map((a) => a.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function Qs(e, t, l, a) {
  let n = a.includes(".") ? ro(l, a) : () => l[a];
  if (it(e)) {
    const i = t[e];
    Ae(i) && ze(n, i);
  } else if (Ae(e))
    ze(n, e.bind(l));
  else if (Qe(e))
    if (Ie(e))
      e.forEach((i) => Qs(i, t, l, a));
    else {
      const i = Ae(e.handler) ? e.handler.bind(l) : t[e.handler];
      Ae(i) && ze(n, i, e);
    }
}
function Zs(e) {
  const t = e.type, { mixins: l, extends: a } = t, {
    mixins: n,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let d;
  return o ? d = o : !n.length && !l && !a ? d = t : (d = {}, n.length && n.forEach(
    (r) => Aa(d, r, s, !0)
  ), Aa(d, t, s)), Qe(t) && i.set(t, d), d;
}
function Aa(e, t, l, a = !1) {
  const { mixins: n, extends: i } = t;
  i && Aa(e, i, l, !0), n && n.forEach(
    (s) => Aa(e, s, l, !0)
  );
  for (const s in t)
    if (!(a && s === "expose")) {
      const o = Bu[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const Bu = {
  data: Si,
  props: xi,
  emits: xi,
  // objects
  methods: zl,
  computed: zl,
  // lifecycle
  beforeCreate: pt,
  created: pt,
  beforeMount: pt,
  mounted: pt,
  beforeUpdate: pt,
  updated: pt,
  beforeDestroy: pt,
  beforeUnmount: pt,
  destroyed: pt,
  unmounted: pt,
  activated: pt,
  deactivated: pt,
  errorCaptured: pt,
  serverPrefetch: pt,
  // assets
  components: zl,
  directives: zl,
  // watch
  watch: Hu,
  // provide / inject
  provide: Si,
  inject: zu
};
function Si(e, t) {
  return t ? e ? function() {
    return ct(
      Ae(e) ? e.call(this, this) : e,
      Ae(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function zu(e, t) {
  return zl(In(e), In(t));
}
function In(e) {
  if (Ie(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function pt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function zl(e, t) {
  return e ? ct(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function xi(e, t) {
  return e ? Ie(e) && Ie(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ct(
    /* @__PURE__ */ Object.create(null),
    Ua(e),
    Ua(t ?? {})
  ) : t;
}
function Hu(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = ct(/* @__PURE__ */ Object.create(null), e);
  for (const a in t)
    l[a] = pt(e[a], t[a]);
  return l;
}
function _s() {
  return {
    app: null,
    config: {
      isNativeTag: rs,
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
let Wu = 0;
function Ku(e, t) {
  return function(a, n = null) {
    Ae(a) || (a = ct({}, a)), n != null && !Qe(n) && (n = null);
    const i = _s(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let d = !1;
    const r = i.app = {
      _uid: Wu++,
      _component: a,
      _props: n,
      _container: null,
      _context: i,
      _instance: null,
      version: Pr,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...h) {
        return s.has(c) || (c && Ae(c.install) ? (s.add(c), c.install(r, ...h)) : Ae(c) && (s.add(c), c(r, ...h))), r;
      },
      mixin(c) {
        return i.mixins.includes(c) || i.mixins.push(c), r;
      },
      component(c, h) {
        return h ? (i.components[c] = h, r) : i.components[c];
      },
      directive(c, h) {
        return h ? (i.directives[c] = h, r) : i.directives[c];
      },
      mount(c, h, p) {
        if (!d) {
          const g = r._ceVNode || N(a, n);
          return g.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(g, c, p), d = !0, r._container = c, c.__vue_app__ = r, en(g.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        d && (Lt(
          o,
          r._instance,
          16
        ), e(null, r._container), delete r._container.__vue_app__);
      },
      provide(c, h) {
        return i.provides[c] = h, r;
      },
      runWithContext(c) {
        const h = Al;
        Al = r;
        try {
          return c();
        } finally {
          Al = h;
        }
      }
    };
    return r;
  };
}
let Al = null;
function Ju(e, t) {
  if (ht) {
    let l = ht.provides;
    const a = ht.parent && ht.parent.provides;
    a === l && (l = ht.provides = Object.create(a)), l[e] = t;
  }
}
function ba(e, t, l = !1) {
  const a = ii();
  if (a || Al) {
    let n = Al ? Al._context.provides : a ? a.parent == null || a.ce ? a.vnode.appContext && a.vnode.appContext.provides : a.parent.provides : void 0;
    if (n && e in n)
      return n[e];
    if (arguments.length > 1)
      return l && Ae(t) ? t.call(a && a.proxy) : t;
  }
}
const eo = {}, to = () => Object.create(eo), lo = (e) => Object.getPrototypeOf(e) === eo;
function Gu(e, t, l, a = !1) {
  const n = {}, i = to();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), ao(e, t, n, i);
  for (const s in e.propsOptions[0])
    s in n || (n[s] = void 0);
  l ? e.props = a ? n : vu(n) : e.type.props ? e.props = n : e.props = i, e.attrs = i;
}
function Xu(e, t, l, a) {
  const {
    props: n,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Je(n), [d] = e.propsOptions;
  let r = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (a || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const c = e.vnode.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        let p = c[h];
        if (Za(e.emitsOptions, p))
          continue;
        const g = t[p];
        if (d)
          if (Ge(i, p))
            g !== i[p] && (i[p] = g, r = !0);
          else {
            const b = Tt(p);
            n[b] = Pn(
              d,
              o,
              b,
              g,
              e,
              !1
            );
          }
        else
          g !== i[p] && (i[p] = g, r = !0);
      }
    }
  } else {
    ao(e, t, n, i) && (r = !0);
    let c;
    for (const h in o)
      (!t || // for camelCase
      !Ge(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = el(h)) === h || !Ge(t, c))) && (d ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[c] !== void 0) && (n[h] = Pn(
        d,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete n[h]);
    if (i !== o)
      for (const h in i)
        (!t || !Ge(t, h)) && (delete i[h], r = !0);
  }
  r && Kt(e.attrs, "set", "");
}
function ao(e, t, l, a) {
  const [n, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let d in t) {
      if (Hl(d))
        continue;
      const r = t[d];
      let c;
      n && Ge(n, c = Tt(d)) ? !i || !i.includes(c) ? l[c] = r : (o || (o = {}))[c] = r : Za(e.emitsOptions, d) || (!(d in a) || r !== a[d]) && (a[d] = r, s = !0);
    }
  if (i) {
    const d = Je(l), r = o || Ke;
    for (let c = 0; c < i.length; c++) {
      const h = i[c];
      l[h] = Pn(
        n,
        d,
        h,
        r[h],
        e,
        !Ge(r, h)
      );
    }
  }
  return s;
}
function Pn(e, t, l, a, n, i) {
  const s = e[l];
  if (s != null) {
    const o = Ge(s, "default");
    if (o && a === void 0) {
      const d = s.default;
      if (s.type !== Function && !s.skipFactory && Ae(d)) {
        const { propsDefaults: r } = n;
        if (l in r)
          a = r[l];
        else {
          const c = ua(n);
          a = r[l] = d.call(
            null,
            t
          ), c();
        }
      } else
        a = d;
      n.ce && n.ce._setProp(l, a);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !o ? a = !1 : s[
      1
      /* shouldCastTrue */
    ] && (a === "" || a === el(l)) && (a = !0));
  }
  return a;
}
const Yu = /* @__PURE__ */ new WeakMap();
function no(e, t, l = !1) {
  const a = l ? Yu : t.propsCache, n = a.get(e);
  if (n)
    return n;
  const i = e.props, s = {}, o = [];
  let d = !1;
  if (!Ae(e)) {
    const c = (h) => {
      d = !0;
      const [p, g] = no(h, t, !0);
      ct(s, p), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !d)
    return Qe(e) && a.set(e, Vl), Vl;
  if (Ie(i))
    for (let c = 0; c < i.length; c++) {
      const h = Tt(i[c]);
      Vi(h) && (s[h] = Ke);
    }
  else if (i)
    for (const c in i) {
      const h = Tt(c);
      if (Vi(h)) {
        const p = i[c], g = s[h] = Ie(p) || Ae(p) ? { type: p } : ct({}, p), b = g.type;
        let w = !1, x = !0;
        if (Ie(b))
          for (let k = 0; k < b.length; ++k) {
            const U = b[k], R = Ae(U) && U.name;
            if (R === "Boolean") {
              w = !0;
              break;
            } else R === "String" && (x = !1);
          }
        else
          w = Ae(b) && b.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = w, g[
          1
          /* shouldCastTrue */
        ] = x, (w || Ge(g, "default")) && o.push(h);
      }
    }
  const r = [s, o];
  return Qe(e) && a.set(e, r), r;
}
function Vi(e) {
  return e[0] !== "$" && !Hl(e);
}
const ei = (e) => e === "_" || e === "_ctx" || e === "$stable", ti = (e) => Ie(e) ? e.map(jt) : [jt(e)], Qu = (e, t, l) => {
  if (t._n)
    return t;
  const a = re((...n) => ti(t(...n)), l);
  return a._c = !1, a;
}, io = (e, t, l) => {
  const a = e._ctx;
  for (const n in e) {
    if (ei(n)) continue;
    const i = e[n];
    if (Ae(i))
      t[n] = Qu(n, i, a);
    else if (i != null) {
      const s = ti(i);
      t[n] = () => s;
    }
  }
}, so = (e, t) => {
  const l = ti(t);
  e.slots.default = () => l;
}, oo = (e, t, l) => {
  for (const a in t)
    (l || !ei(a)) && (e[a] = t[a]);
}, Zu = (e, t, l) => {
  const a = e.slots = to();
  if (e.vnode.shapeFlag & 32) {
    const n = t._;
    n ? (oo(a, t, l), l && vs(a, "_", n, !0)) : io(t, a);
  } else t && so(e, t);
}, _u = (e, t, l) => {
  const { vnode: a, slots: n } = e;
  let i = !0, s = Ke;
  if (a.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : oo(n, t, l) : (i = !t.$stable, io(t, n)), s = t;
  } else t && (so(e, t), s = { default: 1 });
  if (i)
    for (const o in n)
      !ei(o) && s[o] == null && delete n[o];
}, yt = mr;
function er(e) {
  return tr(e);
}
function tr(e, t) {
  const l = Ja();
  l.__VUE__ = !0;
  const {
    insert: a,
    remove: n,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: d,
    setText: r,
    setElementText: c,
    parentNode: h,
    nextSibling: p,
    setScopeId: g = qt,
    insertStaticContent: b
  } = e, w = ($, A, j, le = null, Z = null, _ = null, de = void 0, fe = null, ne = !!A.dynamicChildren) => {
    if ($ === A)
      return;
    $ && !Fl($, A) && (le = Be($), ce($, Z, _, !0), $ = null), A.patchFlag === -2 && (ne = !1, A.dynamicChildren = null);
    const { type: te, ref: xe, shapeFlag: ue } = A;
    switch (te) {
      case _a:
        x($, A, j, le);
        break;
      case Qt:
        k($, A, j, le);
        break;
      case ka:
        $ == null && U(A, j, le, de);
        break;
      case D:
        B(
          $,
          A,
          j,
          le,
          Z,
          _,
          de,
          fe,
          ne
        );
        break;
      default:
        ue & 1 ? M(
          $,
          A,
          j,
          le,
          Z,
          _,
          de,
          fe,
          ne
        ) : ue & 6 ? L(
          $,
          A,
          j,
          le,
          Z,
          _,
          de,
          fe,
          ne
        ) : (ue & 64 || ue & 128) && te.process(
          $,
          A,
          j,
          le,
          Z,
          _,
          de,
          fe,
          ne,
          Q
        );
    }
    xe != null && Z ? Gl(xe, $ && $.ref, _, A || $, !A) : xe == null && $ && $.ref != null && Gl($.ref, null, _, $, !0);
  }, x = ($, A, j, le) => {
    if ($ == null)
      a(
        A.el = o(A.children),
        j,
        le
      );
    else {
      const Z = A.el = $.el;
      A.children !== $.children && r(Z, A.children);
    }
  }, k = ($, A, j, le) => {
    $ == null ? a(
      A.el = d(A.children || ""),
      j,
      le
    ) : A.el = $.el;
  }, U = ($, A, j, le) => {
    [$.el, $.anchor] = b(
      $.children,
      A,
      j,
      le,
      $.el,
      $.anchor
    );
  }, R = ({ el: $, anchor: A }, j, le) => {
    let Z;
    for (; $ && $ !== A; )
      Z = p($), a($, j, le), $ = Z;
    a(A, j, le);
  }, I = ({ el: $, anchor: A }) => {
    let j;
    for (; $ && $ !== A; )
      j = p($), n($), $ = j;
    n(A);
  }, M = ($, A, j, le, Z, _, de, fe, ne) => {
    A.type === "svg" ? de = "svg" : A.type === "math" && (de = "mathml"), $ == null ? q(
      A,
      j,
      le,
      Z,
      _,
      de,
      fe,
      ne
    ) : se(
      $,
      A,
      Z,
      _,
      de,
      fe,
      ne
    );
  }, q = ($, A, j, le, Z, _, de, fe) => {
    let ne, te;
    const { props: xe, shapeFlag: ue, transition: Ce, dirs: $e } = $;
    if (ne = $.el = s(
      $.type,
      _,
      xe && xe.is,
      xe
    ), ue & 8 ? c(ne, $.children) : ue & 16 && H(
      $.children,
      ne,
      null,
      le,
      Z,
      dn($, _),
      de,
      fe
    ), $e && cl($, null, le, "created"), G(ne, $, $.scopeId, de, le), xe) {
      for (const Ne in xe)
        Ne !== "value" && !Hl(Ne) && i(ne, Ne, null, xe[Ne], _, le);
      "value" in xe && i(ne, "value", null, xe.value, _), (te = xe.onVnodeBeforeMount) && Mt(te, le, $);
    }
    $e && cl($, null, le, "beforeMount");
    const Ue = lr(Z, Ce);
    Ue && Ce.beforeEnter(ne), a(ne, A, j), ((te = xe && xe.onVnodeMounted) || Ue || $e) && yt(() => {
      te && Mt(te, le, $), Ue && Ce.enter(ne), $e && cl($, null, le, "mounted");
    }, Z);
  }, G = ($, A, j, le, Z) => {
    if (j && g($, j), le)
      for (let _ = 0; _ < le.length; _++)
        g($, le[_]);
    if (Z) {
      let _ = Z.subTree;
      if (A === _ || vo(_.type) && (_.ssContent === A || _.ssFallback === A)) {
        const de = Z.vnode;
        G(
          $,
          de,
          de.scopeId,
          de.slotScopeIds,
          Z.parent
        );
      }
    }
  }, H = ($, A, j, le, Z, _, de, fe, ne = 0) => {
    for (let te = ne; te < $.length; te++) {
      const xe = $[te] = fe ? al($[te]) : jt($[te]);
      w(
        null,
        xe,
        A,
        j,
        le,
        Z,
        _,
        de,
        fe
      );
    }
  }, se = ($, A, j, le, Z, _, de) => {
    const fe = A.el = $.el;
    let { patchFlag: ne, dynamicChildren: te, dirs: xe } = A;
    ne |= $.patchFlag & 16;
    const ue = $.props || Ke, Ce = A.props || Ke;
    let $e;
    if (j && fl(j, !1), ($e = Ce.onVnodeBeforeUpdate) && Mt($e, j, A, $), xe && cl(A, $, j, "beforeUpdate"), j && fl(j, !0), (ue.innerHTML && Ce.innerHTML == null || ue.textContent && Ce.textContent == null) && c(fe, ""), te ? me(
      $.dynamicChildren,
      te,
      fe,
      j,
      le,
      dn(A, Z),
      _
    ) : de || S(
      $,
      A,
      fe,
      null,
      j,
      le,
      dn(A, Z),
      _,
      !1
    ), ne > 0) {
      if (ne & 16)
        pe(fe, ue, Ce, j, Z);
      else if (ne & 2 && ue.class !== Ce.class && i(fe, "class", null, Ce.class, Z), ne & 4 && i(fe, "style", ue.style, Ce.style, Z), ne & 8) {
        const Ue = A.dynamicProps;
        for (let Ne = 0; Ne < Ue.length; Ne++) {
          const qe = Ue[Ne], lt = ue[qe], J = Ce[qe];
          (J !== lt || qe === "value") && i(fe, qe, lt, J, Z, j);
        }
      }
      ne & 1 && $.children !== A.children && c(fe, A.children);
    } else !de && te == null && pe(fe, ue, Ce, j, Z);
    (($e = Ce.onVnodeUpdated) || xe) && yt(() => {
      $e && Mt($e, j, A, $), xe && cl(A, $, j, "updated");
    }, le);
  }, me = ($, A, j, le, Z, _, de) => {
    for (let fe = 0; fe < A.length; fe++) {
      const ne = $[fe], te = A[fe], xe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ne.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ne.type === D || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Fl(ne, te) || // - In the case of a component, it could contain anything.
        ne.shapeFlag & 198) ? h(ne.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          j
        )
      );
      w(
        ne,
        te,
        xe,
        null,
        le,
        Z,
        _,
        de,
        !0
      );
    }
  }, pe = ($, A, j, le, Z) => {
    if (A !== j) {
      if (A !== Ke)
        for (const _ in A)
          !Hl(_) && !(_ in j) && i(
            $,
            _,
            A[_],
            null,
            Z,
            le
          );
      for (const _ in j) {
        if (Hl(_)) continue;
        const de = j[_], fe = A[_];
        de !== fe && _ !== "value" && i($, _, fe, de, Z, le);
      }
      "value" in j && i($, "value", A.value, j.value, Z);
    }
  }, B = ($, A, j, le, Z, _, de, fe, ne) => {
    const te = A.el = $ ? $.el : o(""), xe = A.anchor = $ ? $.anchor : o("");
    let { patchFlag: ue, dynamicChildren: Ce, slotScopeIds: $e } = A;
    $e && (fe = fe ? fe.concat($e) : $e), $ == null ? (a(te, j, le), a(xe, j, le), H(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      A.children || [],
      j,
      xe,
      Z,
      _,
      de,
      fe,
      ne
    )) : ue > 0 && ue & 64 && Ce && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    $.dynamicChildren ? (me(
      $.dynamicChildren,
      Ce,
      j,
      Z,
      _,
      de,
      fe
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (A.key != null || Z && A === Z.subTree) && li(
      $,
      A,
      !0
      /* shallow */
    )) : S(
      $,
      A,
      j,
      xe,
      Z,
      _,
      de,
      fe,
      ne
    );
  }, L = ($, A, j, le, Z, _, de, fe, ne) => {
    A.slotScopeIds = fe, $ == null ? A.shapeFlag & 512 ? Z.ctx.activate(
      A,
      j,
      le,
      de,
      ne
    ) : W(
      A,
      j,
      le,
      Z,
      _,
      de,
      ne
    ) : F($, A, ne);
  }, W = ($, A, j, le, Z, _, de) => {
    const fe = $.component = wr(
      $,
      le,
      Z
    );
    if (Bs($) && (fe.ctx.renderer = Q), Cr(fe, !1, de), fe.asyncDep) {
      if (Z && Z.registerDep(fe, z, de), !$.el) {
        const ne = fe.subTree = N(Qt);
        k(null, ne, A, j), $.placeholder = ne.el;
      }
    } else
      z(
        fe,
        $,
        A,
        j,
        Z,
        _,
        de
      );
  }, F = ($, A, j) => {
    const le = A.component = $.component;
    if (fr($, A, j))
      if (le.asyncDep && !le.asyncResolved) {
        be(le, A, j);
        return;
      } else
        le.next = A, le.update();
    else
      A.el = $.el, le.vnode = A;
  }, z = ($, A, j, le, Z, _, de) => {
    const fe = () => {
      if ($.isMounted) {
        let { next: ue, bu: Ce, u: $e, parent: Ue, vnode: Ne } = $;
        {
          const y = uo($);
          if (y) {
            ue && (ue.el = Ne.el, be($, ue, de)), y.asyncDep.then(() => {
              $.isUnmounted || fe();
            });
            return;
          }
        }
        let qe = ue, lt;
        fl($, !1), ue ? (ue.el = Ne.el, be($, ue, de)) : ue = Ne, Ce && ya(Ce), (lt = ue.props && ue.props.onVnodeBeforeUpdate) && Mt(lt, Ue, ue, Ne), fl($, !0);
        const J = Pi($), X = $.subTree;
        $.subTree = J, w(
          X,
          J,
          // parent may have changed if it's in a teleport
          h(X.el),
          // anchor may have changed if it's in a fragment
          Be(X),
          $,
          Z,
          _
        ), ue.el = J.el, qe === null && vr($, J.el), $e && yt($e, Z), (lt = ue.props && ue.props.onVnodeUpdated) && yt(
          () => Mt(lt, Ue, ue, Ne),
          Z
        );
      } else {
        let ue;
        const { el: Ce, props: $e } = A, { bm: Ue, m: Ne, parent: qe, root: lt, type: J } = $, X = Ul(A);
        fl($, !1), Ue && ya(Ue), !X && (ue = $e && $e.onVnodeBeforeMount) && Mt(ue, qe, A), fl($, !0);
        {
          lt.ce && // @ts-expect-error _def is private
          lt.ce._def.shadowRoot !== !1 && lt.ce._injectChildStyle(J);
          const y = $.subTree = Pi($);
          w(
            null,
            y,
            j,
            le,
            $,
            Z,
            _
          ), A.el = y.el;
        }
        if (Ne && yt(Ne, Z), !X && (ue = $e && $e.onVnodeMounted)) {
          const y = A;
          yt(
            () => Mt(ue, qe, y),
            Z
          );
        }
        (A.shapeFlag & 256 || qe && Ul(qe.vnode) && qe.vnode.shapeFlag & 256) && $.a && yt($.a, Z), $.isMounted = !0, A = j = le = null;
      }
    };
    $.scope.on();
    const ne = $.effect = new ys(fe);
    $.scope.off();
    const te = $.update = ne.run.bind(ne), xe = $.job = ne.runIfDirty.bind(ne);
    xe.i = $, xe.id = $.uid, ne.scheduler = () => Qn(xe), fl($, !0), te();
  }, be = ($, A, j) => {
    A.component = $;
    const le = $.vnode.props;
    $.vnode = A, $.next = null, Xu($, A.props, le, j), _u($, A.children, j), Xt(), yi($), Yt();
  }, S = ($, A, j, le, Z, _, de, fe, ne = !1) => {
    const te = $ && $.children, xe = $ ? $.shapeFlag : 0, ue = A.children, { patchFlag: Ce, shapeFlag: $e } = A;
    if (Ce > 0) {
      if (Ce & 128) {
        C(
          te,
          ue,
          j,
          le,
          Z,
          _,
          de,
          fe,
          ne
        );
        return;
      } else if (Ce & 256) {
        V(
          te,
          ue,
          j,
          le,
          Z,
          _,
          de,
          fe,
          ne
        );
        return;
      }
    }
    $e & 8 ? (xe & 16 && Ve(te, Z, _), ue !== te && c(j, ue)) : xe & 16 ? $e & 16 ? C(
      te,
      ue,
      j,
      le,
      Z,
      _,
      de,
      fe,
      ne
    ) : Ve(te, Z, _, !0) : (xe & 8 && c(j, ""), $e & 16 && H(
      ue,
      j,
      le,
      Z,
      _,
      de,
      fe,
      ne
    ));
  }, V = ($, A, j, le, Z, _, de, fe, ne) => {
    $ = $ || Vl, A = A || Vl;
    const te = $.length, xe = A.length, ue = Math.min(te, xe);
    let Ce;
    for (Ce = 0; Ce < ue; Ce++) {
      const $e = A[Ce] = ne ? al(A[Ce]) : jt(A[Ce]);
      w(
        $[Ce],
        $e,
        j,
        null,
        Z,
        _,
        de,
        fe,
        ne
      );
    }
    te > xe ? Ve(
      $,
      Z,
      _,
      !0,
      !1,
      ue
    ) : H(
      A,
      j,
      le,
      Z,
      _,
      de,
      fe,
      ne,
      ue
    );
  }, C = ($, A, j, le, Z, _, de, fe, ne) => {
    let te = 0;
    const xe = A.length;
    let ue = $.length - 1, Ce = xe - 1;
    for (; te <= ue && te <= Ce; ) {
      const $e = $[te], Ue = A[te] = ne ? al(A[te]) : jt(A[te]);
      if (Fl($e, Ue))
        w(
          $e,
          Ue,
          j,
          null,
          Z,
          _,
          de,
          fe,
          ne
        );
      else
        break;
      te++;
    }
    for (; te <= ue && te <= Ce; ) {
      const $e = $[ue], Ue = A[Ce] = ne ? al(A[Ce]) : jt(A[Ce]);
      if (Fl($e, Ue))
        w(
          $e,
          Ue,
          j,
          null,
          Z,
          _,
          de,
          fe,
          ne
        );
      else
        break;
      ue--, Ce--;
    }
    if (te > ue) {
      if (te <= Ce) {
        const $e = Ce + 1, Ue = $e < xe ? A[$e].el : le;
        for (; te <= Ce; )
          w(
            null,
            A[te] = ne ? al(A[te]) : jt(A[te]),
            j,
            Ue,
            Z,
            _,
            de,
            fe,
            ne
          ), te++;
      }
    } else if (te > Ce)
      for (; te <= ue; )
        ce($[te], Z, _, !0), te++;
    else {
      const $e = te, Ue = te, Ne = /* @__PURE__ */ new Map();
      for (te = Ue; te <= Ce; te++) {
        const ke = A[te] = ne ? al(A[te]) : jt(A[te]);
        ke.key != null && Ne.set(ke.key, te);
      }
      let qe, lt = 0;
      const J = Ce - Ue + 1;
      let X = !1, y = 0;
      const E = new Array(J);
      for (te = 0; te < J; te++) E[te] = 0;
      for (te = $e; te <= ue; te++) {
        const ke = $[te];
        if (lt >= J) {
          ce(ke, Z, _, !0);
          continue;
        }
        let ve;
        if (ke.key != null)
          ve = Ne.get(ke.key);
        else
          for (qe = Ue; qe <= Ce; qe++)
            if (E[qe - Ue] === 0 && Fl(ke, A[qe])) {
              ve = qe;
              break;
            }
        ve === void 0 ? ce(ke, Z, _, !0) : (E[ve - Ue] = te + 1, ve >= y ? y = ve : X = !0, w(
          ke,
          A[ve],
          j,
          null,
          Z,
          _,
          de,
          fe,
          ne
        ), lt++);
      }
      const ie = X ? ar(E) : Vl;
      for (qe = ie.length - 1, te = J - 1; te >= 0; te--) {
        const ke = Ue + te, ve = A[ke], Fe = A[ke + 1], at = ke + 1 < xe ? (
          // #13559, fallback to el placeholder for unresolved async component
          Fe.el || Fe.placeholder
        ) : le;
        E[te] === 0 ? w(
          null,
          ve,
          j,
          at,
          Z,
          _,
          de,
          fe,
          ne
        ) : X && (qe < 0 || te !== ie[qe] ? O(ve, j, at, 2) : qe--);
      }
    }
  }, O = ($, A, j, le, Z = null) => {
    const { el: _, type: de, transition: fe, children: ne, shapeFlag: te } = $;
    if (te & 6) {
      O($.component.subTree, A, j, le);
      return;
    }
    if (te & 128) {
      $.suspense.move(A, j, le);
      return;
    }
    if (te & 64) {
      de.move($, A, j, Q);
      return;
    }
    if (de === D) {
      a(_, A, j);
      for (let ue = 0; ue < ne.length; ue++)
        O(ne[ue], A, j, le);
      a($.anchor, A, j);
      return;
    }
    if (de === ka) {
      R($, A, j);
      return;
    }
    if (le !== 2 && te & 1 && fe)
      if (le === 0)
        fe.beforeEnter(_), a(_, A, j), yt(() => fe.enter(_), Z);
      else {
        const { leave: ue, delayLeave: Ce, afterLeave: $e } = fe, Ue = () => {
          $.ctx.isUnmounted ? n(_) : a(_, A, j);
        }, Ne = () => {
          _._isLeaving && _[Tu](
            !0
            /* cancelled */
          ), ue(_, () => {
            Ue(), $e && $e();
          });
        };
        Ce ? Ce(_, Ue, Ne) : Ne();
      }
    else
      a(_, A, j);
  }, ce = ($, A, j, le = !1, Z = !1) => {
    const {
      type: _,
      props: de,
      ref: fe,
      children: ne,
      dynamicChildren: te,
      shapeFlag: xe,
      patchFlag: ue,
      dirs: Ce,
      cacheIndex: $e
    } = $;
    if (ue === -2 && (Z = !1), fe != null && (Xt(), Gl(fe, null, j, $, !0), Yt()), $e != null && (A.renderCache[$e] = void 0), xe & 256) {
      A.ctx.deactivate($);
      return;
    }
    const Ue = xe & 1 && Ce, Ne = !Ul($);
    let qe;
    if (Ne && (qe = de && de.onVnodeBeforeUnmount) && Mt(qe, A, $), xe & 6)
      Te($.component, j, le);
    else {
      if (xe & 128) {
        $.suspense.unmount(j, le);
        return;
      }
      Ue && cl($, null, A, "beforeUnmount"), xe & 64 ? $.type.remove(
        $,
        A,
        j,
        Q,
        le
      ) : te && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !te.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (_ !== D || ue > 0 && ue & 64) ? Ve(
        te,
        A,
        j,
        !1,
        !0
      ) : (_ === D && ue & 384 || !Z && xe & 16) && Ve(ne, A, j), le && Me($);
    }
    (Ne && (qe = de && de.onVnodeUnmounted) || Ue) && yt(() => {
      qe && Mt(qe, A, $), Ue && cl($, null, A, "unmounted");
    }, j);
  }, Me = ($) => {
    const { type: A, el: j, anchor: le, transition: Z } = $;
    if (A === D) {
      Le(j, le);
      return;
    }
    if (A === ka) {
      I($);
      return;
    }
    const _ = () => {
      n(j), Z && !Z.persisted && Z.afterLeave && Z.afterLeave();
    };
    if ($.shapeFlag & 1 && Z && !Z.persisted) {
      const { leave: de, delayLeave: fe } = Z, ne = () => de(j, _);
      fe ? fe($.el, _, ne) : ne();
    } else
      _();
  }, Le = ($, A) => {
    let j;
    for (; $ !== A; )
      j = p($), n($), $ = j;
    n(A);
  }, Te = ($, A, j) => {
    const { bum: le, scope: Z, job: _, subTree: de, um: fe, m: ne, a: te } = $;
    Ii(ne), Ii(te), le && ya(le), Z.stop(), _ && (_.flags |= 8, ce(de, $, A, j)), fe && yt(fe, A), yt(() => {
      $.isUnmounted = !0;
    }, A);
  }, Ve = ($, A, j, le = !1, Z = !1, _ = 0) => {
    for (let de = _; de < $.length; de++)
      ce($[de], A, j, le, Z);
  }, Be = ($) => {
    if ($.shapeFlag & 6)
      return Be($.component.subTree);
    if ($.shapeFlag & 128)
      return $.suspense.next();
    const A = p($.anchor || $.el), j = A && A[qs];
    return j ? p(j) : A;
  };
  let Ze = !1;
  const ye = ($, A, j) => {
    $ == null ? A._vnode && ce(A._vnode, null, null, !0) : w(
      A._vnode || null,
      $,
      A,
      null,
      null,
      null,
      j
    ), A._vnode = $, Ze || (Ze = !0, yi(), Ms(), Ze = !1);
  }, Q = {
    p: w,
    um: ce,
    m: O,
    r: Me,
    mt: W,
    mc: H,
    pc: S,
    pbc: me,
    n: Be,
    o: e
  };
  return {
    render: ye,
    hydrate: void 0,
    createApp: Ku(ye)
  };
}
function dn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function fl({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function lr(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function li(e, t, l = !1) {
  const a = e.children, n = t.children;
  if (Ie(a) && Ie(n))
    for (let i = 0; i < a.length; i++) {
      const s = a[i];
      let o = n[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = n[i] = al(n[i]), o.el = s.el), !l && o.patchFlag !== -2 && li(s, o)), o.type === _a && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === Qt && !o.el && (o.el = s.el);
    }
}
function ar(e) {
  const t = e.slice(), l = [0];
  let a, n, i, s, o;
  const d = e.length;
  for (a = 0; a < d; a++) {
    const r = e[a];
    if (r !== 0) {
      if (n = l[l.length - 1], e[n] < r) {
        t[a] = n, l.push(a);
        continue;
      }
      for (i = 0, s = l.length - 1; i < s; )
        o = i + s >> 1, e[l[o]] < r ? i = o + 1 : s = o;
      r < e[l[i]] && (i > 0 && (t[a] = l[i - 1]), l[i] = a);
    }
  }
  for (i = l.length, s = l[i - 1]; i-- > 0; )
    l[i] = s, s = t[s];
  return l;
}
function uo(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : uo(t);
}
function Ii(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const nr = Symbol.for("v-scx"), ir = () => ba(nr);
function sr(e, t) {
  return ai(
    e,
    null,
    { flush: "sync" }
  );
}
function ze(e, t, l) {
  return ai(e, t, l);
}
function ai(e, t, l = Ke) {
  const { immediate: a, deep: n, flush: i, once: s } = l, o = ct({}, l), d = t && a || !t && i !== "post";
  let r;
  if (aa) {
    if (i === "sync") {
      const g = ir();
      r = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!d) {
      const g = () => {
      };
      return g.stop = qt, g.resume = qt, g.pause = qt, g;
    }
  }
  const c = ht;
  o.call = (g, b, w) => Lt(g, c, b, w);
  let h = !1;
  i === "post" ? o.scheduler = (g) => {
    yt(g, c && c.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (g, b) => {
    b ? g() : Qn(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, c && (g.id = c.uid, g.i = c));
  };
  const p = Cu(e, t, o);
  return aa && (r ? r.push(p) : d && p()), p;
}
function or(e, t, l) {
  const a = this.proxy, n = it(e) ? e.includes(".") ? ro(a, e) : () => a[e] : e.bind(a, a);
  let i;
  Ae(t) ? i = t : (i = t.handler, l = t);
  const s = ua(this), o = ai(n, i.bind(a), l);
  return s(), o;
}
function ro(e, t) {
  const l = t.split(".");
  return () => {
    let a = e;
    for (let n = 0; n < l.length && a; n++)
      a = a[l[n]];
    return a;
  };
}
function ft(e, t, l = Ke) {
  const a = ii(), n = Tt(t), i = el(t), s = co(e, n), o = gu((d, r) => {
    let c, h = Ke, p;
    return sr(() => {
      const g = e[n];
      Ct(c, g) && (c = g, r());
    }), {
      get() {
        return d(), l.get ? l.get(c) : c;
      },
      set(g) {
        const b = l.set ? l.set(g) : g;
        if (!Ct(b, c) && !(h !== Ke && Ct(g, h)))
          return;
        const w = a.vnode.props;
        w && // check if parent has passed v-model
        (t in w || n in w || i in w) && (`onUpdate:${t}` in w || `onUpdate:${n}` in w || `onUpdate:${i}` in w) || (c = g, r()), a.emit(`update:${t}`, b), Ct(g, b) && Ct(g, h) && !Ct(b, p) && r(), h = g, p = b;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let d = 0;
    return {
      next() {
        return d < 2 ? { value: d++ ? s || Ke : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const co = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Tt(t)}Modifiers`] || e[`${el(t)}Modifiers`];
function ur(e, t, ...l) {
  if (e.isUnmounted) return;
  const a = e.vnode.props || Ke;
  let n = l;
  const i = t.startsWith("update:"), s = i && co(a, t.slice(7));
  s && (s.trim && (n = l.map((c) => it(c) ? c.trim() : c)), s.number && (n = l.map(Sa)));
  let o, d = a[o = an(t)] || // also try camelCase event handler (#2249)
  a[o = an(Tt(t))];
  !d && i && (d = a[o = an(el(t))]), d && Lt(
    d,
    e,
    6,
    n
  );
  const r = a[o + "Once"];
  if (r) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, Lt(
      r,
      e,
      6,
      n
    );
  }
}
const rr = /* @__PURE__ */ new WeakMap();
function fo(e, t, l = !1) {
  const a = l ? rr : t.emitsCache, n = a.get(e);
  if (n !== void 0)
    return n;
  const i = e.emits;
  let s = {}, o = !1;
  if (!Ae(e)) {
    const d = (r) => {
      const c = fo(r, t, !0);
      c && (o = !0, ct(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  return !i && !o ? (Qe(e) && a.set(e, null), null) : (Ie(i) ? i.forEach((d) => s[d] = null) : ct(s, i), Qe(e) && a.set(e, s), s);
}
function Za(e, t) {
  return !e || !Ha(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ge(e, t[0].toLowerCase() + t.slice(1)) || Ge(e, el(t)) || Ge(e, t));
}
function Pi(e) {
  const {
    type: t,
    vnode: l,
    proxy: a,
    withProxy: n,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: d,
    render: r,
    renderCache: c,
    props: h,
    data: p,
    setupState: g,
    ctx: b,
    inheritAttrs: w
  } = e, x = Pa(e);
  let k, U;
  try {
    if (l.shapeFlag & 4) {
      const I = n || a, M = I;
      k = jt(
        r.call(
          M,
          I,
          c,
          h,
          g,
          p,
          b
        )
      ), U = o;
    } else {
      const I = t;
      k = jt(
        I.length > 1 ? I(
          h,
          { attrs: o, slots: s, emit: d }
        ) : I(
          h,
          null
        )
      ), U = t.props ? o : dr(o);
    }
  } catch (I) {
    Yl.length = 0, Ya(I, e, 1), k = N(Qt);
  }
  let R = k;
  if (U && w !== !1) {
    const I = Object.keys(U), { shapeFlag: M } = R;
    I.length && M & 7 && (i && I.some(Ln) && (U = cr(
      U,
      i
    )), R = Ol(R, U, !1, !0));
  }
  return l.dirs && (R = Ol(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(l.dirs) : l.dirs), l.transition && Zn(R, l.transition), k = R, Pa(x), k;
}
const dr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Ha(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, cr = (e, t) => {
  const l = {};
  for (const a in e)
    (!Ln(a) || !(a.slice(9) in t)) && (l[a] = e[a]);
  return l;
};
function fr(e, t, l) {
  const { props: a, children: n, component: i } = e, { props: s, children: o, patchFlag: d } = t, r = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && d >= 0) {
    if (d & 1024)
      return !0;
    if (d & 16)
      return a ? Ti(a, s, r) : !!s;
    if (d & 8) {
      const c = t.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        const p = c[h];
        if (s[p] !== a[p] && !Za(r, p))
          return !0;
      }
    }
  } else
    return (n || o) && (!o || !o.$stable) ? !0 : a === s ? !1 : a ? s ? Ti(a, s, r) : !0 : !!s;
  return !1;
}
function Ti(e, t, l) {
  const a = Object.keys(t);
  if (a.length !== Object.keys(e).length)
    return !0;
  for (let n = 0; n < a.length; n++) {
    const i = a[n];
    if (t[i] !== e[i] && !Za(l, i))
      return !0;
  }
  return !1;
}
function vr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const a = t.subTree;
    if (a.suspense && a.suspense.activeBranch === e && (a.el = e.el), a === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const vo = (e) => e.__isSuspense;
function mr(e, t) {
  t && t.pendingBranch ? Ie(e) ? t.effects.push(...e) : t.effects.push(e) : xu(e);
}
const D = Symbol.for("v-fgt"), _a = Symbol.for("v-txt"), Qt = Symbol.for("v-cmt"), ka = Symbol.for("v-stc"), Yl = [];
let It = null;
function u(e = !1) {
  Yl.push(It = e ? null : []);
}
function hr() {
  Yl.pop(), It = Yl[Yl.length - 1] || null;
}
let ta = 1;
function Ea(e, t = !1) {
  ta += e, e < 0 && It && t && (It.hasOnce = !0);
}
function mo(e) {
  return e.dynamicChildren = ta > 0 ? It || Vl : null, hr(), ta > 0 && It && It.push(e), e;
}
function m(e, t, l, a, n, i) {
  return mo(
    v(
      e,
      t,
      l,
      a,
      n,
      i,
      !0
    )
  );
}
function he(e, t, l, a, n) {
  return mo(
    N(
      e,
      t,
      l,
      a,
      n,
      !0
    )
  );
}
function la(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Fl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const ho = ({ key: e }) => e ?? null, wa = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? it(e) || dt(e) || Ae(e) ? { i: rt, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, a = 0, n = null, i = e === D ? 0 : 1, s = !1, o = !1) {
  const d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && ho(t),
    ref: t && wa(t),
    scopeId: js,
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
    patchFlag: a,
    dynamicProps: n,
    dynamicChildren: null,
    appContext: null,
    ctx: rt
  };
  return o ? (ni(d, l), i & 128 && e.normalize(d)) : l && (d.shapeFlag |= it(l) ? 8 : 16), ta > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  It && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (d.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  d.patchFlag !== 32 && It.push(d), d;
}
const N = pr;
function pr(e, t = null, l = null, a = 0, n = null, i = !1) {
  if ((!e || e === Js) && (e = Qt), la(e)) {
    const o = Ol(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && ni(o, l), ta > 0 && !i && It && (o.shapeFlag & 6 ? It[It.indexOf(e)] = o : It.push(o)), o.patchFlag = -2, o;
  }
  if (Ir(e) && (e = e.__vccOpts), t) {
    t = yr(t);
    let { class: o, style: d } = t;
    o && !it(o) && (t.class = nt(o)), Qe(d) && (Yn(d) && !Ie(d) && (d = ct({}, d)), t.style = nl(d));
  }
  const s = it(e) ? 1 : vo(e) ? 128 : Vu(e) ? 64 : Qe(e) ? 4 : Ae(e) ? 2 : 0;
  return v(
    e,
    t,
    l,
    a,
    n,
    s,
    i,
    !0
  );
}
function yr(e) {
  return e ? Yn(e) || lo(e) ? ct({}, e) : e : null;
}
function Ol(e, t, l = !1, a = !1) {
  const { props: n, ref: i, patchFlag: s, children: o, transition: d } = e, r = t ? il(n || {}, t) : n, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: r,
    key: r && ho(r),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? Ie(i) ? i.concat(wa(t)) : [i, wa(t)] : wa(t)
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
    patchFlag: t && e.type !== D ? s === -1 ? 16 : s | 16 : s,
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
    ssContent: e.ssContent && Ol(e.ssContent),
    ssFallback: e.ssFallback && Ol(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return d && a && Zn(
    c,
    d.clone(c)
  ), c;
}
function Y(e = " ", t = 0) {
  return N(_a, null, e, t);
}
function gr(e, t) {
  const l = N(ka, null, e);
  return l.staticCount = t, l;
}
function P(e = "", t = !1) {
  return t ? (u(), he(Qt, null, e)) : N(Qt, null, e);
}
function jt(e) {
  return e == null || typeof e == "boolean" ? N(Qt) : Ie(e) ? N(
    D,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : la(e) ? al(e) : N(_a, null, String(e));
}
function al(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Ol(e);
}
function ni(e, t) {
  let l = 0;
  const { shapeFlag: a } = e;
  if (t == null)
    t = null;
  else if (Ie(t))
    l = 16;
  else if (typeof t == "object")
    if (a & 65) {
      const n = t.default;
      n && (n._c && (n._d = !1), ni(e, n()), n._c && (n._d = !0));
      return;
    } else {
      l = 32;
      const n = t._;
      !n && !lo(t) ? t._ctx = rt : n === 3 && rt && (rt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ae(t) ? (t = { default: t, _ctx: rt }, l = 32) : (t = String(t), a & 64 ? (l = 16, t = [Y(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function il(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const a = e[l];
    for (const n in a)
      if (n === "class")
        t.class !== a.class && (t.class = nt([t.class, a.class]));
      else if (n === "style")
        t.style = nl([t.style, a.style]);
      else if (Ha(n)) {
        const i = t[n], s = a[n];
        s && i !== s && !(Ie(i) && i.includes(s)) && (t[n] = i ? [].concat(i, s) : s);
      } else n !== "" && (t[n] = a[n]);
  }
  return t;
}
function Mt(e, t, l, a = null) {
  Lt(e, t, 7, [
    l,
    a
  ]);
}
const br = _s();
let kr = 0;
function wr(e, t, l) {
  const a = e.type, n = (t ? t.appContext : e.appContext) || br, i = {
    uid: kr++,
    vnode: e,
    type: a,
    parent: t,
    appContext: n,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Jo(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(n.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: no(a, n),
    emitsOptions: fo(a, n),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ke,
    // inheritAttrs
    inheritAttrs: a.inheritAttrs,
    // state
    ctx: Ke,
    data: Ke,
    props: Ke,
    attrs: Ke,
    slots: Ke,
    refs: Ke,
    setupState: Ke,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = ur.bind(null, i), e.ce && e.ce(i), i;
}
let ht = null;
const ii = () => ht || rt;
let Oa, Tn;
{
  const e = Ja(), t = (l, a) => {
    let n;
    return (n = e[l]) || (n = e[l] = []), n.push(a), (i) => {
      n.length > 1 ? n.forEach((s) => s(i)) : n[0](i);
    };
  };
  Oa = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => ht = l
  ), Tn = t(
    "__VUE_SSR_SETTERS__",
    (l) => aa = l
  );
}
const ua = (e) => {
  const t = ht;
  return Oa(e), e.scope.on(), () => {
    e.scope.off(), Oa(t);
  };
}, Ui = () => {
  ht && ht.scope.off(), Oa(null);
};
function po(e) {
  return e.vnode.shapeFlag & 4;
}
let aa = !1;
function Cr(e, t = !1, l = !1) {
  t && Tn(t);
  const { props: a, children: n } = e.vnode, i = po(e);
  Gu(e, a, i, t), Zu(e, n, l || t);
  const s = i ? $r(e, t) : void 0;
  return t && Tn(!1), s;
}
function $r(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Du);
  const { setup: a } = l;
  if (a) {
    Xt();
    const n = e.setupContext = a.length > 1 ? xr(e) : null, i = ua(e), s = sa(
      a,
      e,
      0,
      [
        e.props,
        n
      ]
    ), o = ds(s);
    if (Yt(), i(), (o || e.sp) && !Ul(e) && Fs(e), o) {
      if (s.then(Ui, Ui), t)
        return s.then((d) => {
          Ai(e, d);
        }).catch((d) => {
          Ya(d, e, 0);
        });
      e.asyncDep = s;
    } else
      Ai(e, s);
  } else
    yo(e);
}
function Ai(e, t, l) {
  Ae(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Qe(t) && (e.setupState = Es(t)), yo(e);
}
function yo(e, t, l) {
  const a = e.type;
  e.render || (e.render = a.render || qt);
  {
    const n = ua(e);
    Xt();
    try {
      Lu(e);
    } finally {
      Yt(), n();
    }
  }
}
const Sr = {
  get(e, t) {
    return mt(e, "get", ""), e[t];
  }
};
function xr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, Sr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function en(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Es(mu(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in Xl)
        return Xl[l](e);
    },
    has(t, l) {
      return l in t || l in Xl;
    }
  })) : e.proxy;
}
function Vr(e, t = !0) {
  return Ae(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ir(e) {
  return Ae(e) && "__vccOpts" in e;
}
const ae = (e, t) => ku(e, t, aa);
function ge(e, t, l) {
  try {
    Ea(-1);
    const a = arguments.length;
    return a === 2 ? Qe(t) && !Ie(t) ? la(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (a > 3 ? l = Array.prototype.slice.call(arguments, 2) : a === 3 && la(l) && (l = [l]), N(e, t, l));
  } finally {
    Ea(1);
  }
}
const Pr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Un;
const Ei = typeof window < "u" && window.trustedTypes;
if (Ei)
  try {
    Un = /* @__PURE__ */ Ei.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const go = Un ? (e) => Un.createHTML(e) : (e) => e, Tr = "http://www.w3.org/2000/svg", Ur = "http://www.w3.org/1998/Math/MathML", Wt = typeof document < "u" ? document : null, Oi = Wt && /* @__PURE__ */ Wt.createElement("template"), Ar = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, a) => {
    const n = t === "svg" ? Wt.createElementNS(Tr, e) : t === "mathml" ? Wt.createElementNS(Ur, e) : l ? Wt.createElement(e, { is: l }) : Wt.createElement(e);
    return e === "select" && a && a.multiple != null && n.setAttribute("multiple", a.multiple), n;
  },
  createText: (e) => Wt.createTextNode(e),
  createComment: (e) => Wt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Wt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, l, a, n, i) {
    const s = l ? l.previousSibling : t.lastChild;
    if (n && (n === i || n.nextSibling))
      for (; t.insertBefore(n.cloneNode(!0), l), !(n === i || !(n = n.nextSibling)); )
        ;
    else {
      Oi.innerHTML = go(
        a === "svg" ? `<svg>${e}</svg>` : a === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Oi.content;
      if (a === "svg" || a === "mathml") {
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
}, Er = Symbol("_vtc");
function Or(e, t, l) {
  const a = e[Er];
  a && (t = (t ? [t, ...a] : [...a]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const Ra = Symbol("_vod"), bo = Symbol("_vsh"), gl = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[Ra] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : Bl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: a }) {
    !t != !l && (a ? t ? (a.beforeEnter(e), Bl(e, !0), a.enter(e)) : a.leave(e, () => {
      Bl(e, !1);
    }) : Bl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Bl(e, t);
  }
};
function Bl(e, t) {
  e.style.display = t ? e[Ra] : "none", e[bo] = !t;
}
const Rr = Symbol(""), Mr = /(?:^|;)\s*display\s*:/;
function Nr(e, t, l) {
  const a = e.style, n = it(l);
  let i = !1;
  if (l && !n) {
    if (t)
      if (it(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && Ca(a, o, "");
        }
      else
        for (const s in t)
          l[s] == null && Ca(a, s, "");
    for (const s in l)
      s === "display" && (i = !0), Ca(a, s, l[s]);
  } else if (n) {
    if (t !== l) {
      const s = a[Rr];
      s && (l += ";" + s), a.cssText = l, i = Mr.test(l);
    }
  } else t && e.removeAttribute("style");
  Ra in e && (e[Ra] = i ? a.display : "", e[bo] && (a.display = "none"));
}
const Ri = /\s*!important$/;
function Ca(e, t, l) {
  if (Ie(l))
    l.forEach((a) => Ca(e, t, a));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const a = jr(e, t);
    Ri.test(l) ? e.setProperty(
      el(a),
      l.replace(Ri, ""),
      "important"
    ) : e[a] = l;
  }
}
const Mi = ["Webkit", "Moz", "ms"], cn = {};
function jr(e, t) {
  const l = cn[t];
  if (l)
    return l;
  let a = Tt(t);
  if (a !== "filter" && a in e)
    return cn[t] = a;
  a = Ka(a);
  for (let n = 0; n < Mi.length; n++) {
    const i = Mi[n] + a;
    if (i in e)
      return cn[t] = i;
  }
  return t;
}
const Ni = "http://www.w3.org/1999/xlink";
function ji(e, t, l, a, n, i = Wo(t)) {
  a && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(Ni, t.slice(6, t.length)) : e.setAttributeNS(Ni, t, l) : l == null || i && !ms(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Rt(l) ? String(l) : l
  );
}
function qi(e, t, l, a, n) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? go(l) : l);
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
    o === "boolean" ? l = ms(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(n || t);
}
function Gt(e, t, l, a) {
  e.addEventListener(t, l, a);
}
function qr(e, t, l, a) {
  e.removeEventListener(t, l, a);
}
const Di = Symbol("_vei");
function Dr(e, t, l, a, n = null) {
  const i = e[Di] || (e[Di] = {}), s = i[t];
  if (a && s)
    s.value = a;
  else {
    const [o, d] = Lr(t);
    if (a) {
      const r = i[t] = zr(
        a,
        n
      );
      Gt(e, o, r, d);
    } else s && (qr(e, o, s, d), i[t] = void 0);
  }
}
const Li = /(?:Once|Passive|Capture)$/;
function Lr(e) {
  let t;
  if (Li.test(e)) {
    t = {};
    let a;
    for (; a = e.match(Li); )
      e = e.slice(0, e.length - a[0].length), t[a[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : el(e.slice(2)), t];
}
let fn = 0;
const Fr = /* @__PURE__ */ Promise.resolve(), Br = () => fn || (Fr.then(() => fn = 0), fn = Date.now());
function zr(e, t) {
  const l = (a) => {
    if (!a._vts)
      a._vts = Date.now();
    else if (a._vts <= l.attached)
      return;
    Lt(
      Hr(a, l.value),
      t,
      5,
      [a]
    );
  };
  return l.value = e, l.attached = Br(), l;
}
function Hr(e, t) {
  if (Ie(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (a) => (n) => !n._stopped && a && a(n)
    );
  } else
    return t;
}
const Fi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Wr = (e, t, l, a, n, i) => {
  const s = n === "svg";
  t === "class" ? Or(e, a, s) : t === "style" ? Nr(e, l, a) : Ha(t) ? Ln(t) || Dr(e, t, l, a, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Kr(e, t, a, s)) ? (qi(e, t, a), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ji(e, t, a, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !it(a)) ? qi(e, Tt(t), a, i, t) : (t === "true-value" ? e._trueValue = a : t === "false-value" && (e._falseValue = a), ji(e, t, a, s));
};
function Kr(e, t, l, a) {
  if (a)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Fi(t) && Ae(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const n = e.tagName;
    if (n === "IMG" || n === "VIDEO" || n === "CANVAS" || n === "SOURCE")
      return !1;
  }
  return Fi(t) && it(l) ? !1 : t in e;
}
const rl = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ie(t) ? (l) => ya(t, l) : t;
};
function Jr(e) {
  e.target.composing = !0;
}
function Bi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const At = Symbol("_assign"), De = {
  created(e, { modifiers: { lazy: t, trim: l, number: a } }, n) {
    e[At] = rl(n);
    const i = a || n.props && n.props.type === "number";
    Gt(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = Sa(o)), e[At](o);
    }), l && Gt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Gt(e, "compositionstart", Jr), Gt(e, "compositionend", Bi), Gt(e, "change", Bi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: a, trim: n, number: i } }, s) {
    if (e[At] = rl(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Sa(e.value) : e.value, d = t ?? "";
    o !== d && (document.activeElement === e && e.type !== "range" && (a && t === l || n && e.value.trim() === d) || (e.value = d));
  }
}, Ma = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[At] = rl(l), Gt(e, "change", () => {
      const a = e._modelValue, n = Rl(e), i = e.checked, s = e[At];
      if (Ie(a)) {
        const o = zn(a, n), d = o !== -1;
        if (i && !d)
          s(a.concat(n));
        else if (!i && d) {
          const r = [...a];
          r.splice(o, 1), s(r);
        }
      } else if (Nl(a)) {
        const o = new Set(a);
        i ? o.add(n) : o.delete(n), s(o);
      } else
        s(wo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: zi,
  beforeUpdate(e, t, l) {
    e[At] = rl(l), zi(e, t, l);
  }
};
function zi(e, { value: t, oldValue: l }, a) {
  e._modelValue = t;
  let n;
  if (Ie(t))
    n = zn(t, a.props.value) > -1;
  else if (Nl(t))
    n = t.has(a.props.value);
  else {
    if (t === l) return;
    n = bl(t, wo(e, !0));
  }
  e.checked !== n && (e.checked = n);
}
const ko = {
  created(e, { value: t }, l) {
    e.checked = bl(t, l.props.value), e[At] = rl(l), Gt(e, "change", () => {
      e[At](Rl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, a) {
    e[At] = rl(a), t !== l && (e.checked = bl(t, a.props.value));
  }
}, tt = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, a) {
    const n = Nl(t);
    Gt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? Sa(Rl(s)) : Rl(s)
      );
      e[At](
        e.multiple ? n ? new Set(i) : i : i[0]
      ), e._assigning = !0, jl(() => {
        e._assigning = !1;
      });
    }), e[At] = rl(a);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Hi(e, t);
  },
  beforeUpdate(e, t, l) {
    e[At] = rl(l);
  },
  updated(e, { value: t }) {
    e._assigning || Hi(e, t);
  }
};
function Hi(e, t) {
  const l = e.multiple, a = Ie(t);
  if (!(l && !a && !Nl(t))) {
    for (let n = 0, i = e.options.length; n < i; n++) {
      const s = e.options[n], o = Rl(s);
      if (l)
        if (a) {
          const d = typeof o;
          d === "string" || d === "number" ? s.selected = t.some((r) => String(r) === String(o)) : s.selected = zn(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (bl(Rl(s), t)) {
        e.selectedIndex !== n && (e.selectedIndex = n);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Rl(e) {
  return "_value" in e ? e._value : e.value;
}
function wo(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const Co = {
  created(e, t, l) {
    ma(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    ma(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, a) {
    ma(e, t, l, a, "beforeUpdate");
  },
  updated(e, t, l, a) {
    ma(e, t, l, a, "updated");
  }
};
function Gr(e, t) {
  switch (e) {
    case "SELECT":
      return tt;
    case "TEXTAREA":
      return De;
    default:
      switch (t) {
        case "checkbox":
          return Ma;
        case "radio":
          return ko;
        default:
          return De;
      }
  }
}
function ma(e, t, l, a, n) {
  const s = Gr(
    e.tagName,
    l.props && l.props.type
  )[n];
  s && s(e, t, l, a);
}
const Xr = ["ctrl", "shift", "alt", "meta"], Yr = {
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
  exact: (e, t) => Xr.some((l) => e[`${l}Key`] && !t.includes(l))
}, Oe = (e, t) => {
  const l = e._withMods || (e._withMods = {}), a = t.join(".");
  return l[a] || (l[a] = ((n, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = Yr[t[s]];
      if (o && o(n, t)) return;
    }
    return e(n, ...i);
  }));
}, Qr = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Zt = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), a = t.join(".");
  return l[a] || (l[a] = ((n) => {
    if (!("key" in n))
      return;
    const i = el(n.key);
    if (t.some(
      (s) => s === i || Qr[s] === i
    ))
      return e(n);
  }));
}, Zr = /* @__PURE__ */ ct({ patchProp: Wr }, Ar);
let Wi;
function _r() {
  return Wi || (Wi = er(Zr));
}
const na = ((...e) => {
  const t = _r().createApp(...e), { mount: l } = t;
  return t.mount = (a) => {
    const n = td(a);
    if (!n) return;
    const i = t._component;
    !Ae(i) && !i.render && !i.template && (i.template = n.innerHTML), n.nodeType === 1 && (n.textContent = "");
    const s = l(n, !1, ed(n));
    return n instanceof Element && (n.removeAttribute("v-cloak"), n.setAttribute("data-v-app", "")), s;
  }, t;
});
function ed(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function td(e) {
  return it(e) ? document.querySelector(e) : e;
}
const ld = ["aria-labelledby"], ad = { class: "between" }, nd = ["id"], _t = {
  __name: "Overlay",
  props: /* @__PURE__ */ ot({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ft(e, "modelValue"), l = T(), a = oa();
    let n;
    return _n(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), ze(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (n = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (u(), m("dialog", {
      ref_key: "el",
      ref: l,
      class: nt(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": K(a),
      onClose: s[2] || (s[2] = (o) => {
        var d;
        t.value = !1, (d = K(n)) == null || d.focus();
      }),
      onClick: s[3] || (s[3] = Oe((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", ad, [
          v("h2", { id: K(a) }, f(e.title), 9, nd),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = Oe((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = Oe(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        gt(i.$slots, "default")
      ])
    ], 42, ld));
  }
}, id = {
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
}, $o = {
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
}, Ki = {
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
}, Vt = (e, t) => t(id[e] || $o[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), sd = {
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
function od(e, t, l, a, n, i) {
  var o, d;
  const s = [];
  for (const [r, c] of Object.entries(e.paths))
    if (!(r === "/admin/api/ticket-assignees" || r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") && t !== "order" || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(r)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !n && r.startsWith("/signing-keys/"))))
      for (const [h, p] of Object.entries(c)) {
        if (!a && h !== "get") continue;
        const g = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((M) => !M.startsWith("{")), b = g[0], w = g.at(-1), x = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], k = l(
          sd[r] || (Ki[w] ? (["keys", "Preferences"].includes(w) ? x + " " : "") + Ki[w] : g.length > 1 ? x + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[w] || w) : x) + " " + ($o[b] || { api: "فروشگاه", media: "رسانه" }[b] || b),
          h.toUpperCase() + " · " + g.join(" / ")
        ), U = ((o = p.requestBody) == null ? void 0 : o.content) || {}, R = An(e, ((d = U["application/json"]) == null ? void 0 : d.schema) || {}), I = (p.parameters || []).filter(
          (M) => ["path", "query"].includes(M.in) && !(r === "/tickets/search" && M.name === "preview")
        );
        s.push({
          title: k,
          method: h,
          path: r,
          resource: b,
          params: I,
          schema: R,
          binary: !!p.requestBody && !U["application/json"],
          key: h + " " + r
        });
      }
  return s;
}
function An(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function Na(e) {
  return Array.isArray(e) ? e.map(Na) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, Na(l)])
  ) : e;
}
async function He(e, t = "get", l) {
  var s;
  const a = l instanceof File, n = await fetch(e, {
    method: t.toUpperCase(),
    cache: "no-store",
    redirect: "error",
    headers: {
      "X-Carvanak": "1",
      "Content-Type": a ? "application/octet-stream" : "application/json"
    },
    body: a ? l : l === void 0 ? void 0 : JSON.stringify(l)
  });
  if (!n.ok) {
    const o = await n.json().catch(() => ({}));
    throw Object.assign(
      new Error(o.detail || o.message || o.code || ""),
      { status: n.status }
    );
  }
  if (n.status === 204) return null;
  if (n.headers.get("content-disposition") || (s = n.headers.get("content-type")) != null && s.includes("spreadsheet")) {
    const o = document.createElement("a");
    return o.href = URL.createObjectURL(await n.blob()), o.download = "download", o.click(), setTimeout(() => URL.revokeObjectURL(o.href), 3e4), null;
  }
  const i = await n.text();
  if (!i) return null;
  try {
    return JSON.parse(i);
  } catch {
    return i;
  }
}
const ud = ["title", "disabled"], rd = ["src"], dd = { key: 0 }, cd = { class: "portrait-editor" }, fd = ["src"], vd = ["disabled"], md = ["disabled"], hd = {
  key: 0,
  role: "alert"
}, pd = ["disabled"], vn = "/admin/api/me", yd = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = T(), l = T({}), a = T(!1), n = T(!1), i = T("");
    St(async () => {
      try {
        t.value = await He(vn);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    });
    async function s(d) {
      const r = d.target.files[0];
      if (d.target.value = "", !r) return;
      n.value = !0, i.value = "";
      let c;
      try {
        if (r.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(r.type)) throw Error();
        c = await createImageBitmap(r);
        const h = document.createElement("canvas"), p = Math.min(c.width, c.height);
        h.width = h.height = 256;
        const g = h.getContext("2d");
        g.fillStyle = "#fff", g.fillRect(0, 0, 256, 256), g.drawImage(c, (c.width - p) / 2, (c.height - p) / 2, p, p, 0, 0, 256, 256), l.value.portrait = h.toDataURL("image/jpeg", 0.88).split(",")[1];
      } catch {
        i.value = e.t("تصویر معتبر تا ۸ مگابایت انتخاب کنید.", "Choose an image up to 8 MiB.");
      } finally {
        c == null || c.close(), n.value = !1;
      }
    }
    async function o() {
      if (!n.value) {
        n.value = !0;
        try {
          const d = { name: l.value.name.trim(), phone: l.value.phone.replace(/[۰-۹٠-٩]/g, (r) => r.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (d.portrait = l.value.portrait), await He(vn, "put", d), t.value = await He(vn), a.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          n.value = !1;
        }
      }
    }
    return (d, r) => {
      var c, h, p;
      return u(), m(D, null, [
        v("button", {
          class: "profile-button",
          title: i.value || e.t("نمایهٔ من", "My profile"),
          disabled: !t.value,
          onClick: r[0] || (r[0] = (g) => {
            l.value = { ...t.value }, i.value = "", a.value = !0;
          })
        }, [
          (c = t.value) != null && c.portrait ? (u(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, rd)) : P("", !0),
          v("span", null, [
            v("b", null, f(e.t("کاروانک", "Carvanak")), 1),
            v("small", null, f((h = t.value) == null ? void 0 : h.name), 1),
            (p = t.value) != null && p.phone ? (u(), m("bdi", dd, f(t.value.phone), 1)) : P("", !0)
          ])
        ], 8, ud),
        N(_t, {
          modelValue: a.value,
          "onUpdate:modelValue": r[5] || (r[5] = (g) => a.value = g),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: re(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: Oe(o, ["prevent"])
            }, [
              v("div", cd, [
                l.value.portrait ? (u(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, fd)) : P("", !0),
                v("input", {
                  hidden: "",
                  ref: "photoInput",
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp",
                  onChange: s
                }, null, 544),
                v("button", {
                  type: "button",
                  disabled: n.value,
                  onClick: r[1] || (r[1] = (g) => d.$refs.photoInput.click())
                }, f(e.t("انتخاب عکس", "Choose photo")), 9, vd),
                l.value.portrait ? (u(), m("button", {
                  key: 1,
                  type: "button",
                  disabled: n.value,
                  onClick: r[2] || (r[2] = (g) => l.value.portrait = "")
                }, f(e.t("حذف عکس", "Remove photo")), 9, md)) : P("", !0)
              ]),
              v("label", null, [
                Y(f(e.t("نام و نام خانوادگی", "Full name")), 1),
                we(v("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (g) => l.value.name = g),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [De, l.value.name]
                ])
              ]),
              v("label", null, [
                Y(f(e.t("شماره تماس", "Phone")), 1),
                we(v("input", {
                  "onUpdate:modelValue": r[4] || (r[4] = (g) => l.value.phone = g),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [De, l.value.phone]
                ])
              ]),
              i.value ? (u(), m("p", hd, f(i.value), 1)) : P("", !0),
              v("button", { disabled: n.value }, f(e.t("ذخیره", "Save")), 9, pd)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function $t(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const gd = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function bd(e, t, l, a) {
  const n = [...e.querySelectorAll("a")], i = [], s = new Set(n.filter((p) => p.hash !== "#overview"));
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem(a) || "{}") || {};
  } catch {
  }
  function d() {
    try {
      localStorage.setItem(a, JSON.stringify(o));
    } catch {
    }
  }
  const r = () => {
    var g, b;
    const p = $t(t.value);
    for (const w of n) w.hidden = !$t(w.textContent + " " + w.hash + (w.hash === "#support" ? " تیکت" : "") + " " + (((b = (g = w.closest("details")) == null ? void 0 : g.querySelector("summary")) == null ? void 0 : b.textContent) || "")).includes(p);
    for (const w of i)
      w.hidden = !w.querySelector("a:not([hidden])"), w.open = p ? !w.hidden : !!o[w.dataset.group] || !!w.querySelector("[aria-current]");
    c.textContent = n.some((w) => !w.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [p, g, b] of [...gd, ["سایر", "Other", ""]]) {
    const w = [...s].filter((M) => !b || b.split(" ").includes(M.hash.slice(1)));
    if (!w.length) continue;
    const x = document.createElement("details"), k = document.createElement("summary");
    x.dataset.group = g, k.textContent = l(p, g);
    const U = document.createElement("small");
    U.className = "nav-count", U.textContent = w.length.toLocaleString(document.documentElement.lang), k.append(U), x.append(k);
    const R = /* @__PURE__ */ new Map(), I = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const M of w) {
      const q = M.dataset.module || "";
      if (g === "Locations" || !I[q] || w.filter((G) => G.dataset.module === q).length < 2) {
        x.append(M);
        continue;
      }
      if (!R.has(q)) {
        const G = document.createElement("details"), H = document.createElement("summary");
        G.dataset.group = g + "-" + q;
        const se = document.createElement("span");
        se.textContent = I[q], se.className = "branch-title", H.append(se), G.append(H), x.append(G), R.set(q, G), i.push(G), G.open = o[G.dataset.group] ?? !0, o[G.dataset.group] = G.open, H.addEventListener("click", () => {
          t.value || (o[G.dataset.group] = !G.open, d());
        });
      }
      R.get(q).append(M);
    }
    for (const M of w) s.delete(M);
    x.open = o[g] ?? i.length === 0, o[g] = x.open, k.addEventListener("click", () => {
      $t(t.value) || (o[g] = !x.open, d());
    }), i.push(x), e.append(x);
  }
  const c = document.createElement("span");
  c.className = "search-empty", c.setAttribute("role", "status"), e.append(c);
  const h = () => {
    t.value = "", r();
  };
  t.addEventListener("input", r), t.addEventListener("keydown", (p) => {
    var g;
    p.isComposing || (p.key === "Escape" && h(), p.key === "Enter" && ((g = e.querySelector("a:not([hidden])")) == null || g.click()));
  });
  for (const p of n) p.addEventListener("click", h);
  return function(g) {
    var b;
    for (const w of n)
      if (w.hash === g) {
        w.setAttribute("aria-current", "page");
        const x = w.closest("details");
        if (x) {
          x.open = !0;
          const k = (b = x.parentElement) == null ? void 0 : b.closest("details");
          k && (k.open = !0);
        }
        e.clientHeight && (e.scrollTop += w.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else w.removeAttribute("aria-current");
  };
}
const kd = ["for"], wd = { class: "ck-entry" }, Cd = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], $d = ["disabled"], Sd = ["aria-label", "disabled"], xd = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Vd = ["role", "aria-label"], Id = { key: 0 }, Pd = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], Td = { "aria-hidden": "true" }, Ud = {
  key: 0,
  role: "status"
}, Ad = {
  key: 0,
  class: "ck-chips"
}, Ed = ["disabled", "aria-label", "onClick"], Od = {
  key: 1,
  "aria-live": "polite"
}, Dt = {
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
    const l = e, a = ft(e, "modelValue"), n = t, i = oa(), s = T(), o = T(), d = T(!1), r = T(""), c = T(-1), h = ae(
      () => l.multiple ? a.value ?? [] : a.value == null ? [] : [a.value]
    ), p = ae(
      () => l.options.map(
        (B) => typeof B == "string" ? { value: B, label: B } : B
      )
    ), g = ae(
      () => new Map(p.value.map((B) => [B.value, B.label]))
    ), b = ae(
      () => p.value.map((B) => {
        const L = l.grouped ? B.group || "سایر" : "";
        return {
          item: B,
          key: L,
          term: $t(B.label + " " + L + " " + (B.keywords || ""))
        };
      })
    ), w = ae(() => {
      const B = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const L = $t(r.value);
      for (const { item: F, key: z, term: be } of b.value)
        be.includes(L) && (B.has(z) || B.set(z, []), B.get(z).push(F));
      let W = 0;
      return Array.from(B, ([F, z]) => ({
        name: F,
        rows: z.map((be) => ({ ...be, index: W++ }))
      }));
    }), x = ae(() => w.value.flatMap((B) => B.rows)), k = (B) => h.value.includes(B.value), U = (B) => B.disabled || !k(B) && l.multiple && l.max != null && h.value.length >= l.max, R = ae(() => x.value.filter((B) => !U(B)));
    function I(B) {
      c.value = B, jl(
        () => {
          var L, W;
          return (W = (L = s.value) == null ? void 0 : L.querySelector('[data-active="true"]')) == null ? void 0 : W.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function M() {
      var B;
      I(((B = R.value.find(k) || R.value[0]) == null ? void 0 : B.index) ?? -1);
    }
    ze(R, () => {
      d.value && M();
    }), ze(r, (B) => n("search", B)), ze(
      () => l.disabled,
      (B) => {
        B && G();
      }
    );
    function q() {
      l.disabled || d.value || (d.value = !0, M());
    }
    function G() {
      d.value = !1, r.value = "", c.value = -1;
    }
    function H(B) {
      a.value = h.value.filter((L) => L !== B), o.value.focus();
    }
    function se(B) {
      !B || U(B) || (l.multiple ? (k(B) ? H(B.value) : a.value = [...h.value, B.value], r.value = "") : (a.value = B.value, G()), o.value.focus());
    }
    function me(B) {
      if (B.isComposing) return;
      if (B.key === "Backspace" && l.multiple && !r.value && h.value.length) {
        B.preventDefault(), H(h.value.at(-1));
        return;
      }
      if (B.key === "Escape" && d.value) {
        B.preventDefault(), B.stopPropagation(), G();
        return;
      }
      if (B.key === "Tab") {
        G();
        return;
      }
      if (B.key === "Enter" || !l.searchable && B.key === " ") {
        B.preventDefault(), d.value ? se(x.value[c.value]) : q();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(B.key) || l.searchable && ["Home", "End"].includes(B.key) && r.value)
        return;
      B.preventDefault();
      const L = R.value, W = d.value;
      if (q(), !L.length) return;
      const F = L.findIndex((be) => be.index === c.value), z = B.key === "Home" ? 0 : B.key === "End" ? L.length - 1 : W ? (F + (B.key === "ArrowDown" ? 1 : -1) + L.length) % L.length : B.key === "ArrowUp" ? L.length - 1 : Math.max(F, 0);
      I(L[z].index);
    }
    function pe(B) {
      var L;
      !s.value.contains(B.target) && !((L = s.value.closest("dialog")) != null && L.contains(B.target)) && G();
    }
    return St(() => document.addEventListener("pointerdown", pe)), Bt(() => document.removeEventListener("pointerdown", pe)), (B, L) => (u(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: L[5] || (L[5] = (W) => {
        s.value.contains(W.relatedTarget) || G();
      })
    }, [
      v("label", { for: K(i) }, f(e.label), 9, kd),
      v("div", wd, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((W) => W != null && W !== ""),
          id: K(i),
          "aria-expanded": d.value,
          "aria-controls": K(i) + "-list",
          "aria-activedescendant": d.value && c.value >= 0 ? K(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: d.value && e.searchable ? r.value : e.multiple ? "" : g.value.get(a.value) ?? a.value ?? "",
          placeholder: d.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: me,
          onClick: q,
          onInput: L[0] || (L[0] = (W) => {
            q(), r.value = W.target.value;
          })
        }, null, 40, Cd),
        e.clearable && h.value.length ? (u(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: L[1] || (L[1] = (W) => {
            a.value = e.multiple ? [] : null, G(), o.value.focus();
          })
        }, " × ", 8, $d)) : P("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": d.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: L[2] || (L[2] = Oe(() => {
          }, ["prevent"])),
          onClick: L[3] || (L[3] = (W) => {
            o.value.focus(), d.value ? G() : q();
          })
        }, [...L[6] || (L[6] = [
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
        ])], 40, Sd)
      ]),
      we(v("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: K(i) + "-list",
        onMousedown: L[4] || (L[4] = Oe(() => {
        }, ["prevent"]))
      }, [
        (u(!0), m(D, null, oe(w.value, (W) => (u(), m("div", {
          key: W.name,
          role: W.name ? "group" : void 0,
          "aria-label": W.name || void 0
        }, [
          W.name ? (u(), m("strong", Id, f(W.name), 1)) : P("", !0),
          (u(!0), m(D, null, oe(W.rows, (F) => (u(), m("div", {
            key: F.value,
            role: "option",
            id: K(i) + "-opt" + F.index,
            "aria-selected": k(F),
            "aria-disabled": !!U(F),
            "data-active": c.value === F.index,
            onClick: (z) => se(F)
          }, [
            Y(f(F.label), 1),
            v("span", Td, f(k(F) ? "✓" : ""), 1)
          ], 8, Pd))), 128))
        ], 8, Vd))), 128)),
        x.value.length ? P("", !0) : (u(), m("p", Ud, f(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, xd), [
        [gl, d.value]
      ]),
      e.multiple && h.value.length ? (u(), m("div", Ad, [
        (u(!0), m(D, null, oe(h.value, (W) => (u(), m("span", {
          class: "pill",
          key: W
        }, [
          Y(f(g.value.get(W) ?? W), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(W) ?? W),
            onClick: (F) => H(W)
          }, " × ", 8, Ed)
        ]))), 128))
      ])) : P("", !0),
      e.multiple && e.max != null ? (u(), m("small", Od, f(h.value.length) + " از " + f(e.max) + " انتخاب شده", 1)) : P("", !0)
    ], 544));
  }
}, Xe = {
  __name: "SelectBox",
  setup(e) {
    const t = T(), l = Sl([]), a = T(), n = T(""), i = T(!1), s = T(!1);
    let o = "";
    function d() {
      var b, w, x;
      const c = (b = t.value) == null ? void 0 : b.querySelector("select");
      if (!c) return;
      const h = Array.from(c.options, (k, U) => ({ label: k.label, value: U, disabled: k.disabled })), p = JSON.stringify(h);
      p !== o && (l.value = h, o = p), a.value = c.selectedIndex < 0 ? null : c.selectedIndex, i.value = c.disabled, s.value = c.required && !c.value;
      const g = c.closest("label");
      n.value = c.getAttribute("aria-label") || ((x = (w = g == null ? void 0 : g.firstChild) == null ? void 0 : w.textContent) == null ? void 0 : x.trim()) || c.name || "انتخاب";
    }
    function r(c) {
      const h = t.value.querySelector("select");
      h.selectedIndex = c, h.dispatchEvent(new Event("change", { bubbles: !0 })), jl(d);
    }
    return St(d), Hs(d), (c, h) => (u(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      v("span", {
        hidden: "",
        onChange: d,
        onInvalidCapture: h[0] || (h[0] = Oe((p) => {
          var g;
          return (g = t.value.querySelector("input")) == null ? void 0 : g.focus();
        }, ["prevent"]))
      }, [
        gt(c.$slots, "default")
      ], 32),
      N(Dt, {
        label: n.value,
        options: l.value,
        disabled: i.value,
        required: s.value,
        searchable: l.value.length > 6,
        "model-value": a.value,
        "onUpdate:modelValue": r
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, Rd = ["width", "height"], Md = ["innerHTML"], Nd = ["href"], We = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (l, a) => (u(), m("svg", {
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
      K(t) ? (u(), m("g", {
        key: 0,
        innerHTML: K(t)[e.name]
      }, null, 8, Md)) : (u(), m("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Nd))
    ], 8, Rd));
  }
}, jd = { class: "dt-photo" }, qd = ["src", "alt"], Ji = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = T(!1);
    return ze(
      () => t.src,
      () => l.value = !1
    ), (a, n) => (u(), m("span", jd, [
      e.src && !l.value ? (u(), m("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: n[0] || (n[0] = (i) => l.value = !0)
      }, null, 40, qd)) : (u(), he(We, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function Dd(e, t, { search: l = "", filters: a = {}, sort: n = [], locale: i = "fa" }) {
  const s = $t(l), o = t.filter((h) => h.searchable !== !1), d = [];
  for (const { key: h, type: p } of t) {
    const g = a[h];
    if (g != null) {
      if (p === "number" || p === "date") {
        const b = p === "number" ? (w) => Number(
          String(w).replace(/[۰-۹٠-٩]/g, (x) => x.charCodeAt(0) & 15)
        ) : String;
        for (const w of ["min", "max"]) {
          if (g[w] == null || g[w] === "") continue;
          const x = b(g[w]);
          d.push(
            (k) => k[h] != null && k[h] !== "" && (w === "min" ? b(k[h]) >= x : b(k[h]) <= x)
          );
        }
      } else if (Array.isArray(g)) {
        if (g.length) {
          const b = new Set(g);
          d.push((w) => b.has(w[h]));
        }
      } else if ($t(g)) {
        const b = $t(g);
        d.push((w) => $t(w[h]).includes(b));
      }
    }
  }
  const r = s || d.length ? e.filter(
    (h) => d.every((p) => p(h)) && (!s || o.some((p) => $t(h[p.key]).includes(s)))
  ) : e;
  if (!n.length) return r;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return r.slice().sort((h, p) => {
    for (const { key: g, desc: b } of n) {
      const w = h[g], x = p[g];
      if (w == null && x == null) continue;
      if (w == null || x == null) return w == null ? 1 : -1;
      const k = typeof w == "number" && typeof x == "number" ? w - x : c(w, x);
      if (k) return b ? -k : k;
    }
    return 0;
  });
}
function Ld(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function Fd(e, t, l) {
  const a = e.find((i) => i.key === t), n = l ? e.slice() : [];
  return a ? a.desc ? n.filter((i) => i.key !== t) : l ? n.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...n, { key: t, desc: !1 }];
}
function Bd(e, t) {
  const l = (n) => {
    let i = String(n ?? "");
    return typeof n != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(i) && (i = "'" + i), '"' + i.replaceAll('"', '""') + '"';
  }, a = (n) => n.map(l).join(",");
  return "\uFEFF" + [
    a(t.map((n) => n.label)),
    ...e.map((n) => a(t.map((i) => n[i.key])))
  ].join(`\r
`);
}
function ha(e, t = {}) {
  const l = e.map((i) => i.key), a = (i) => Array.isArray(i) ? [...new Set(i.filter((s) => l.includes(s)))] : [], n = a(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...a(t == null ? void 0 : t.order), ...l])],
    hidden: n.length === l.length ? [] : n,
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
const kl = ({ tone: e = "info", toast: t }, { slots: l, emit: a }) => {
  var n;
  return ge(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (n = l.default) == null ? void 0 : n.call(l),
      t && ge(
        "button",
        {
          type: "button",
          "aria-label": "بستن پیام",
          onClick: () => a("dismiss")
        },
        "×"
      )
    ]
  );
};
kl.props = { tone: String, toast: Boolean };
kl.emits = ["dismiss"];
const En = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ge("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ge("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ge("span", { class: e ? "ck-hidden" : "" }, t)
]);
En.props = { skeleton: Boolean, label: String };
const si = ({ title: e }, { slots: t }) => {
  var l, a;
  return ge("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    ge("h3", e),
    (a = t.default) == null ? void 0 : a.call(t)
  ]);
};
si.props = ["title"];
const ra = ({ modelValue: e, total: t, edges: l, label: a = "صفحه‌بندی", locale: n = "fa" }, { emit: i }) => {
  const s = (d, r) => ge(
    "button",
    {
      type: "button",
      "aria-label": r || (n === "fa" ? "صفحهٔ " : "Page ") + d.toLocaleString(n),
      disabled: d < 1 || d > t || l && !!r && d === e,
      "aria-current": !r && e === d ? "page" : void 0,
      onClick: () => i("update:modelValue", d)
    },
    r ? ge("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(r) === (n === "fa") ? "rotate(180deg)" : "none" } }, [ge("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(r) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : d.toLocaleString(n)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return ge("nav", { class: "ck-pages", "aria-label": a }, [
    l && s(1, n === "fa" ? "اول" : "First"),
    s(e - 1, n === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (d, r) => s(o + r)),
    s(e + 1, n === "fa" ? "بعدی" : "Next"),
    l && s(t, n === "fa" ? "آخر" : "Last")
  ]);
};
ra.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
ra.emits = ["update:modelValue"];
const zd = { class: "ck-search" }, Hd = ["aria-label", "placeholder", "onKeydown"], So = {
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
    const t = e, l = ft(e, "modelValue"), a = T(l.value);
    let n;
    ze(l, (d) => {
      clearTimeout(n), a.value = d;
    });
    function i() {
      clearTimeout(n), l.value = a.value;
    }
    function s() {
      a.value = "", i();
    }
    function o() {
      clearTimeout(n), n = setTimeout(i, t.delay);
    }
    return Bt(() => clearTimeout(n)), (d, r) => (u(), m("label", zd, [
      gt(d.$slots, "default"),
      we(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (c) => a.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Zt(Oe(i, ["prevent"]), ["enter"]),
          Zt(Oe(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Hd), [
        [De, a.value]
      ])
    ]));
  }
}, Wd = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Kd = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, et = {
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
    return (t, l) => (u(), m("button", {
      type: e.type,
      class: nt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (u(), m("span", Kd)) : gt(t.$slots, "icon", { key: 1 }),
      gt(t.$slots, "default")
    ], 10, Wd));
  }
}, sl = 864e5, Jd = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), Gd = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), xl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function tn(e) {
  const {
    month: t,
    day: l,
    year: a
  } = Object.fromEntries(
    Jd.formatToParts(e * sl).map((n) => [n.type, Number(n.value)])
  );
  return { year: a, month: t, date: l };
}
const On = (e) => new Date(e * sl).toISOString().slice(0, 10), pa = (e) => Date.parse(e + "T00:00:00Z") / sl;
function mn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / sl;
}
function Xd(e) {
  const { year: t, month: l, date: a } = tn(e);
  return xl(
    [t, String(l).padStart(2, "0"), String(a).padStart(2, "0")].join(
      "/"
    )
  );
}
function ln(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / sl;
  return l - tn(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Gi = ln(1200), Xi = ln(1600) - 1, hn = (e) => (e % 7 + 12) % 7;
function xo(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Yd(e) {
  const t = xo(e);
  if (!t) return null;
  const [l, a, n] = t;
  if (l < 1200 || l > 1599 || a < 1 || a > 12 || n < 1 || n > 31) return null;
  const i = ln(l, a) + n - 1;
  return tn(i).month === a ? i : null;
}
const Qd = { months: Gd, parts: tn, start: ln, display: Xd, parse: Yd }, Vo = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * sl);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / sl;
  },
  display(e) {
    return xl(On(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = xo(e);
    if (!t) return null;
    const [l, a, n] = t;
    if (l < 1e3 || a < 1 || a > 12 || n < 1 || n > 31) return null;
    const i = Date.UTC(l, a - 1, n) / sl;
    return Vo.parts(i).month === a ? i : null;
  }
}, Zd = { class: "ck-field" }, _d = ["for"], ec = { class: "ck-date" }, tc = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], lc = ["aria-label", "disabled"], ac = ["id"], nc = ["aria-label"], ic = { class: "between" }, sc = { class: "ck-month" }, oc = ["disabled"], uc = ["value"], rc = ["value", "disabled"], dc = ["value"], cc = ["value"], fc = ["disabled"], vc = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], mc = { class: "ck-actions" }, hc = ["disabled"], ja = {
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
    const t = e, l = ae(
      () => t.calendar === "gregory" ? Vo : Qd
    ), a = (S) => l.value.parts(S), n = (S, V) => l.value.start(S, V), i = (S) => l.value.display(S), s = (S) => l.value.parse(S), o = ae(() => l.value.months), d = ft(e, "modelValue"), r = oa(), c = T(), h = T(), p = T(""), g = T(""), b = T(mn()), w = T(mn()), x = ae(
      () => t.min ? Math.max(Gi, pa(t.min)) : Gi
    ), k = ae(
      () => t.max ? Math.min(Xi, pa(t.max)) : Xi
    ), U = ae(() => d.value ? pa(d.value) : null), R = ae(() => a(b.value)), I = ae(() => n(R.value.year, R.value.month)), M = ae(
      () => R.value.month === 12 ? n(R.value.year + 1) : n(R.value.year, R.value.month + 1)
    ), q = ae(
      () => Array.from(
        { length: Math.max(0, a(k.value).year - a(x.value).year + 1) },
        (S, V) => a(x.value).year + V
      )
    );
    function G(S) {
      return S >= x.value && S <= k.value;
    }
    function H(S = "") {
      var V;
      g.value = S, (V = h.value) == null || V.setCustomValidity(S);
    }
    function se(S) {
      H(
        S == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : G(S) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    ze(
      [d, h, l],
      ([S]) => {
        const V = S ? pa(S) : null;
        p.value = V === null ? "" : Number.isFinite(V) ? i(V) : S, S ? se(V) : H();
      },
      { immediate: !0 }
    ), ze([x, k], () => se(s(p.value)));
    function me() {
      const S = s(p.value);
      se(S), g.value || (d.value = S === null ? "" : On(S), S !== null && (p.value = i(S)));
    }
    function pe(S) {
      G(S) && (d.value = On(S), p.value = i(S), H(), c.value.close());
    }
    function B() {
      p.value = "", d.value = "", H(), c.value.close(), h.value.focus();
    }
    function L(S, V = !0) {
      b.value = Math.max(x.value, Math.min(k.value, S)), V && jl(() => {
        var C;
        return (C = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : C.focus();
      });
    }
    function W() {
      w.value = mn(), c.value.showModal(), L(Number.isFinite(U.value) ? U.value : w.value);
    }
    function F(S, V, C = !1) {
      const O = V === 12 ? n(S + 1) : n(S, V + 1);
      L(Math.min(n(S, V) + R.value.date - 1, O - 1), C);
    }
    function z(S, V = !1) {
      const { year: C, month: O } = a(S > 0 ? M.value : I.value - 1);
      F(C, O, V);
    }
    function be(S) {
      const V = b.value, C = getComputedStyle(c.value).direction === "rtl", O = {
        ArrowLeft: C ? 1 : -1,
        ArrowRight: C ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -hn(V),
        End: 6 - hn(V)
      }[S.key];
      if (O !== void 0) L(V + O);
      else if (["PageUp", "PageDown"].includes(S.key)) {
        const ce = S.key === "PageUp" ? -1 : 1;
        S.shiftKey ? F(R.value.year + ce, R.value.month, !0) : z(ce, !0);
      } else return;
      S.preventDefault();
    }
    return (S, V) => (u(), m("div", Zd, [
      v("label", { for: K(r) }, f(e.label), 9, _d),
      v("div", ec, [
        we(v("input", {
          ref_key: "input",
          ref: h,
          id: K(r),
          "onUpdate:modelValue": V[0] || (V[0] = (C) => p.value = C),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": K(r) + "hint",
          onInput: V[1] || (V[1] = (C) => H()),
          onInvalid: V[2] || (V[2] = (C) => se(s(p.value))),
          onBlur: me,
          onKeydown: [
            Zt(Oe(me, ["prevent"]), ["enter"]),
            Zt(Oe(W, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, tc), [
          [De, p.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || x.value > k.value,
          onClick: W
        }, [...V[10] || (V[10] = [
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
        ])], 8, lc)
      ]),
      v("small", {
        id: K(r) + "hint",
        "aria-live": "polite",
        class: nt({ "ck-error": g.value })
      }, f(g.value || "سال / ماه / روز"), 11, ac),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: V[9] || (V[9] = Oe((C) => c.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", ic, [
            v("strong", null, f(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: V[3] || (V[3] = (C) => c.value.close())
            }, " × ")
          ]),
          v("div", sc, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: I.value <= x.value,
              onClick: V[4] || (V[4] = (C) => z(-1))
            }, " ‹ ", 8, oc),
            N(Xe, null, {
              default: re(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: R.value.month,
                  onChange: V[5] || (V[5] = (C) => F(R.value.year, +C.target.value))
                }, [
                  (u(!0), m(D, null, oe(o.value, (C, O) => (u(), m("option", {
                    key: C,
                    value: O + 1,
                    disabled: O + 1 < (R.value.year === a(x.value).year ? a(x.value).month : 1) || O + 1 > (R.value.year === a(k.value).year ? a(k.value).month : 12)
                  }, f(C), 9, rc))), 128))
                ], 40, uc)
              ]),
              _: 1
            }),
            N(Xe, null, {
              default: re(() => [
                v("select", {
                  "aria-label": "سال",
                  value: R.value.year,
                  onChange: V[6] || (V[6] = (C) => F(+C.target.value, R.value.month))
                }, [
                  (u(!0), m(D, null, oe(q.value, (C) => (u(), m("option", {
                    key: C,
                    value: C
                  }, f(K(xl)(C)), 9, cc))), 128))
                ], 40, dc)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: M.value > k.value,
              onClick: V[7] || (V[7] = (C) => z(1))
            }, " › ", 8, fc)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: be
          }, [
            (u(), m(D, null, oe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (C) => v("small", { key: C }, f(C), 1)), 64)),
            (u(!0), m(D, null, oe(K(hn)(I.value), (C) => (u(), m("span", {
              key: "pad" + C
            }))), 128)),
            (u(!0), m(D, null, oe(M.value - I.value, (C) => (u(), m("button", {
              type: "button",
              key: C,
              "aria-label": K(xl)(C) + " " + o.value[R.value.month - 1] + " " + K(xl)(R.value.year),
              tabindex: I.value + C - 1 === b.value ? 0 : -1,
              disabled: !G(I.value + C - 1),
              "aria-current": I.value + C - 1 === w.value ? "date" : void 0,
              "aria-pressed": I.value + C - 1 === U.value,
              onClick: (O) => pe(I.value + C - 1)
            }, f(K(xl)(C)), 9, vc))), 128))
          ], 32),
          v("div", mc, [
            v("button", {
              type: "button",
              disabled: !G(w.value),
              onClick: V[8] || (V[8] = (C) => pe(w.value))
            }, " امروز", 8, hc),
            e.required ? P("", !0) : (u(), m("button", {
              key: 0,
              type: "button",
              onClick: B
            }, " پاک کردن "))
          ])
        ])
      ], 8, nc)
    ]));
  }
}, pc = { class: "ck-field" }, yc = ["for"], gc = ["aria-required", "id", "aria-describedby", "aria-invalid"], bc = ["value"], kc = ["aria-required", "id", "aria-describedby", "aria-invalid"], wc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Cc = ["id"], $c = { key: 0 }, Ye = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = ft(e, "modelValue"), l = oa();
    return (a, n) => (u(), m("div", pc, [
      v("label", { for: K(l) }, f(e.label), 9, yc),
      e.options ? (u(), he(Xe, { key: 0 }, {
        default: re(() => [
          we(v("select", il(a.$attrs, {
            "aria-required": !!a.$attrs.required || a.$attrs.required === "",
            id: K(l),
            "onUpdate:modelValue": n[0] || (n[0] = (i) => t.value = i),
            "aria-describedby": K(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (u(!0), m(D, null, oe(e.options, (i) => (u(), m("option", {
              key: i,
              value: i
            }, f(i), 9, bc))), 128))
          ], 16, gc), [
            [tt, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? we((u(), m("textarea", il({ key: 1 }, a.$attrs, {
        "aria-required": !!a.$attrs.required || a.$attrs.required === "",
        id: K(l),
        "onUpdate:modelValue": n[1] || (n[1] = (i) => t.value = i),
        "aria-describedby": K(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, kc)), [
        [De, t.value]
      ]) : we((u(), m("input", il({ key: 2 }, a.$attrs, {
        "aria-required": !!a.$attrs.required || a.$attrs.required === "",
        id: K(l),
        "onUpdate:modelValue": n[2] || (n[2] = (i) => t.value = i),
        "aria-describedby": K(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, wc)), [
        [Co, t.value]
      ]),
      v("small", {
        id: K(l) + "-hint",
        class: nt({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        Y(f(e.error || e.help), 1),
        e.counter && !e.error && a.$attrs.maxlength ? (u(), m("span", $c, f(String(t.value ?? "").length) + " از " + f(a.$attrs.maxlength) + " نویسه", 1)) : P("", !0)
      ], 10, Cc)
    ]));
  }
}), Sc = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, xc = { key: 1 }, Vc = { class: "row" }, Ic = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ot({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ot(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, a = ft(e, "modelValue"), n = t, i = T({});
    ze(a, (o) => {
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
      for (const [d, r] of Object.entries(i.value))
        r != null && (typeof r == "object" ? Object.values(r).some((c) => c != null && c !== "") : String(r).trim()) && (o[d] = r);
      n("apply", o), a.value = !1;
    }
    return (o, d) => a.value ? (u(), m("div", Sc, [
      a.value ? (u(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Oe(s, ["prevent"])
      }, [
        (u(!0), m(D, null, oe(e.columns, (r) => (u(), m(D, {
          key: r.key
        }, [
          r.options ? (u(), he(Dt, {
            key: 0,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c,
            label: r.label,
            options: r.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : r.type === "date" || r.type === "number" ? (u(), m("fieldset", xc, [
            v("legend", null, f(r.label), 1),
            r.type === "date" ? (u(), m(D, { key: 0 }, [
              N(ja, {
                label: "از تاریخ",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              N(ja, {
                label: "تا تاریخ",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (u(), m(D, { key: 1 }, [
              N(Ye, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              N(Ye, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (u(), he(Ye, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", Vc, [
          N(et, { type: "submit" }, {
            default: re(() => [...d[1] || (d[1] = [
              Y("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          N(et, {
            variant: "ghost",
            onClick: d[0] || (d[0] = (r) => {
              n("apply", {}), a.value = !1;
            })
          }, {
            default: re(() => [...d[2] || (d[2] = [
              Y("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : P("", !0)
    ])) : P("", !0);
  }
}, Pc = ["data-view", "data-density"], Tc = { class: "dt-head" }, Uc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Ac = ["title", "aria-label", "aria-pressed", "onClick"], Ec = {
  key: 0,
  class: "dt-tools dt-primary"
}, Oc = { key: 0 }, Rc = ["aria-expanded"], Mc = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, Nc = { class: "dt-form" }, jc = { key: 0 }, qc = { key: 1 }, Dc = ["checked", "disabled", "onChange"], Lc = ["aria-pressed", "aria-label", "onClick"], Fc = ["disabled", "aria-label", "onClick"], Bc = ["disabled", "aria-label", "onClick"], zc = { key: 2 }, Hc = {
  key: 3,
  class: "dt-tools"
}, Wc = ["onClick"], Kc = {
  key: 4,
  class: "dt-tools dt-selection"
}, Jc = {
  key: 5,
  class: "dt-cardtools"
}, Gc = { key: 0 }, Xc = ["disabled", "checked", "indeterminate"], Yc = ["value"], Qc = ["onClick"], Zc = {
  key: 6,
  class: "dt-records"
}, _c = ["onClick"], ef = { class: "dt-record-top" }, tf = ["type", "name", "aria-label", "checked", "onChange"], lf = { class: "dt-record-title" }, af = ["aria-expanded", "onClick"], nf = {
  key: 1,
  class: "dt-description"
}, sf = ["aria-label", "aria-busy"], of = ["aria-label"], uf = {
  key: 0,
  style: { width: "48px" }
}, rf = {
  key: 1,
  style: { width: "48px" }
}, df = {
  key: 0,
  scope: "col"
}, cf = ["disabled", "checked", "indeterminate"], ff = {
  key: 1,
  class: "ck-hidden"
}, vf = {
  key: 1,
  scope: "col"
}, mf = ["aria-sort"], hf = ["onClick", "title"], pf = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], yf = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, gf = { key: 0 }, bf = ["onClick"], kf = { key: 0 }, wf = ["type", "name", "aria-label", "checked", "onChange"], Cf = { key: 1 }, $f = ["aria-label", "aria-expanded", "onClick"], Sf = {
  key: 2,
  class: "dt-actions"
}, xf = { class: "record-actions" }, Vf = { key: 0 }, If = ["colspan"], Pf = {
  key: 8,
  class: "dt-message"
}, Tf = {
  key: 9,
  class: "dt-message"
}, Uf = {
  key: 10,
  class: "dt-message"
}, Af = {
  key: 11,
  class: "dt-foot"
}, Ef = {
  key: 0,
  class: "page-size"
}, Of = ["value"], Rf = { "aria-live": "polite" }, Dl = {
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
  emits: /* @__PURE__ */ ot(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, a = t;
    function n(J, X) {
      var y;
      !J.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((y = window.getSelection()) != null && y.toString()) && a("open", X);
    }
    const i = ft(e, "selected"), s = ae(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = T(!1), d = oa(), r = T(1), c = T(l.sizes[0]), h = T(""), p = T({}), g = T([]), b = T(/* @__PURE__ */ new Set()), w = T(!1), x = T(!1), k = Sl({ rows: [], total: 0 }), U = T(!1), R = T(!1), I = T(0), M = ae(() => l.loading || U.value), q = ae(
      () => l.error || (R.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), G = (J) => J.toLocaleString(l.locale), H = (J) => J[l.rowKey], se = ae(
      () => l.columns.filter((J) => J.filterable !== !1)
    ), me = ae((J) => {
      const X = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? g.value : [],
        filters: s.value.filters ? { ...p.value } : {}
      };
      return J && J.search === X.search && J.locale === X.locale && JSON.stringify(J.sort) === JSON.stringify(X.sort) && JSON.stringify(J.filters) === JSON.stringify(X.filters) ? J : X;
    }), pe = ae(() => s.value.pagination ? c.value : 0);
    ze(
      [me, pe],
      () => {
        r.value = 1, b.value.clear();
      },
      { flush: "sync" }
    ), ze(
      () => l.sizes,
      (J) => {
        J.includes(c.value) || (c.value = J[0]);
      }
    ), ze(
      () => s.value.selection,
      () => i.value = []
    ), ze(
      () => s.value.multiSort,
      (J) => {
        J || (g.value = g.value.slice(0, 1));
      }
    );
    const B = ae(
      () => l.loadPage ? k.value.rows : Dd(l.rows, l.columns, me.value)
    ), L = ae(
      () => l.loadPage ? k.value.total : B.value.length
    ), W = ae(
      () => pe.value ? Math.max(1, Math.ceil(L.value / pe.value)) : 1
    );
    ze([r], () => b.value.clear()), ze(W, (J) => {
      r.value > J && (r.value = J);
    });
    const F = ae(
      () => l.loadPage ? B.value : Ld(B.value, r.value, pe.value)
    );
    ze(F, (J) => a("visible", J), { immediate: !0 }), ze(
      [() => l.loadPage, me, r, pe, I],
      async ([J, X, y, E], ie, ke) => {
        if (U.value = !1, R.value = !1, !J) return;
        const ve = new AbortController();
        ke(() => ve.abort()), U.value = !0;
        try {
          const Fe = await J(
            {
              ...X,
              sort: JSON.parse(JSON.stringify(X.sort)),
              filters: JSON.parse(JSON.stringify(X.filters)),
              page: y,
              size: E
            },
            ve.signal
          );
          if (ve.signal.aborted) return;
          if (!Array.isArray(Fe.rows) || !Number.isSafeInteger(Fe.total) || Fe.total < 0)
            throw Error("Invalid page");
          k.value = Fe, a("loaded", Fe.total);
        } catch (Fe) {
          ve.signal.aborted || (R.value = !0, a("load-error", Fe));
        } finally {
          ve.signal.aborted || (U.value = !1);
        }
      },
      { immediate: !0 }
    );
    function z() {
      I.value++, a("retry");
    }
    const be = ae(() => new Set(i.value)), S = ae(
      () => F.value.filter((J) => be.value.has(H(J))).length
    );
    function V(J) {
      const X = new Set(i.value);
      for (const y of F.value)
        J ? X.add(H(y)) : X.delete(H(y));
      i.value = [...X];
    }
    function C(J, X) {
      const y = H(J);
      i.value = s.value.selection === "single" ? [y] : X ? [...i.value, y] : i.value.filter((E) => E !== y);
    }
    function O(J) {
      b.value.has(J) ? b.value.delete(J) : b.value.add(J);
    }
    const ce = ae(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Me = T(!0);
    function Le() {
      try {
        return ce.value ? JSON.parse(localStorage.getItem(ce.value)) : null;
      } catch {
        return Me.value = !1, null;
      }
    }
    const Te = Le();
    l.sizes.includes(Te == null ? void 0 : Te.size) && (c.value = Te.size);
    const Ve = T(ha(l.columns, Te));
    ze(ce, () => {
      Me.value = !0;
      const J = Le();
      Ve.value = ha(l.columns, J), c.value = l.sizes.includes(J == null ? void 0 : J.size) ? J.size : l.sizes[0];
    }), ze(
      () => l.columns,
      (J) => Ve.value = ha(J, Ve.value)
    );
    const Be = T(!1);
    ze(
      [Ve, c, Be],
      ([J, X, y]) => {
        if (ce.value && !y)
          try {
            localStorage.setItem(ce.value, JSON.stringify({ ...J, size: X })), Me.value = !0;
          } catch {
            Me.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ze = ae(
      () => ["density", "hide", "reorder", "pin"].some((J) => s.value[J])
    ), ye = ae(() => new Map(l.columns.map((J) => [J.key, J]))), Q = ae(() => s.value.pin ? Ve.value.pin : null), ee = ae(() => (s.value.reorder ? Ve.value.order : [...ye.value.keys()]).filter((X) => !s.value.hide || !Ve.value.hidden.includes(X)).map((X) => ye.value.get(X)).sort((X, y) => +(y.key === Q.value) - +(X.key === Q.value))), $ = ae(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function A(J, X) {
      const y = Ve.value.order;
      y.splice(J + X, 0, ...y.splice(J, 1));
    }
    function j(J) {
      return s.value.resize ? Ve.value.widths[J.key] : J.width || 150;
    }
    function le(J, X) {
      Ve.value.widths[J.key] = Math.max(100, Math.min(600, X));
    }
    function Z(J) {
      return getComputedStyle(J).direction === "rtl";
    }
    function _(J, X) {
      const y = J.currentTarget, E = Z(y) ? -1 : 1, ie = j(X), ke = J.clientX;
      y.setPointerCapture(J.pointerId), Be.value = !0, y.onpointermove = (ve) => le(X, ie + E * (ve.clientX - ke)), y.onlostpointercapture = () => {
        y.onpointermove = null, Be.value = !1;
      };
    }
    function de(J) {
      return me.value.sort.find((X) => X.key === J.key);
    }
    function fe(J, X) {
      g.value = Fd(
        g.value,
        J.key,
        s.value.multiSort && (X.shiftKey || o.value)
      );
    }
    function ne() {
      const J = Bd(
        l.loadPage ? F.value : B.value,
        ee.value.filter((y) => y.exportable !== !1)
      ), X = document.createElement("a");
      X.href = URL.createObjectURL(
        new Blob([J], { type: "text/csv;charset=utf-8" })
      ), X.download = l.title + ".csv", X.click(), setTimeout(() => URL.revokeObjectURL(X.href), 1e3);
    }
    const te = T(), xe = T(!1), ue = T(""), Ce = T(!1), $e = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Ue = ae(
      () => l.views.includes(ue.value) ? ue.value : xe.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Ne;
    St(() => {
      l.views.length > 1 && (Ne = new ResizeObserver(
        ([J]) => xe.value = J.contentRect.width < 580
      ), Ne.observe(te.value));
    }), Bt(() => Ne == null ? void 0 : Ne.disconnect());
    const qe = ae(() => l.imageKey && s.value.images !== !1), lt = T("");
    return (J, X) => (u(), m("section", {
      ref_key: "host",
      ref: te,
      class: nt(["dt", { "dt-more": Ce.value }]),
      "data-view": Ue.value,
      "data-density": s.value.density ? Ve.value.density : "normal"
    }, [
      v("div", Tc, [
        v("h2", null, [
          Y(f(e.title) + " ", 1),
          v("small", null, f(G(L.value)), 1)
        ]),
        e.views.length > 1 ? (u(), m("div", Uc, [
          (u(!0), m(D, null, oe(e.views, (y) => (u(), m("button", {
            type: "button",
            key: y,
            title: $e[y][0],
            "aria-label": $e[y][0],
            "aria-pressed": Ue.value === y,
            onClick: (E) => ue.value = y
          }, [
            N(We, {
              name: $e[y][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, f($e[y][0]), 1)
          ], 8, Ac))), 128))
        ])) : P("", !0),
        gt(J.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || Ze.value || s.value.csv || s.value.multiSort && s.value.sort ? (u(), m("div", Ec, [
        s.value.search ? (u(), he(So, {
          key: 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": X[0] || (X[0] = (y) => h.value = y),
          label: "جست‌وجو در " + e.title
        }, {
          default: re(() => [
            N(We, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : P("", !0),
        s.value.filters ? (u(), he(et, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": x.value,
          onClick: X[1] || (X[1] = (y) => {
            x.value = !x.value, w.value = !1, Ce.value = !1;
          })
        }, {
          default: re(() => [
            N(We, {
              name: "funnel",
              size: 16
            }),
            X[19] || (X[19] = Y("فیلتر ", -1)),
            Object.keys(p.value).length ? (u(), m("span", Oc, f(G(Object.keys(p.value).length)), 1)) : P("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : P("", !0),
        Ze.value || s.value.csv || s.value.sort && s.value.multiSort ? (u(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Ce.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: X[2] || (X[2] = (y) => {
            Ce.value = !Ce.value, w.value = !1, x.value = !1;
          })
        }, [
          N(We, { name: "ellipsis" })
        ], 8, Rc)) : P("", !0),
        s.value.sort && s.value.multiSort ? we((u(), he(et, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: X[3] || (X[3] = (y) => o.value = !o.value)
        }, {
          default: re(() => [
            N(We, {
              name: "list-filter",
              size: 16
            }),
            X[20] || (X[20] = Y("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [gl, Ce.value]
        ]) : P("", !0),
        Ze.value ? we((u(), he(et, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": w.value,
          onClick: X[4] || (X[4] = (y) => {
            w.value = !w.value, x.value = !1;
          })
        }, {
          default: re(() => [
            N(We, {
              name: "sliders-horizontal",
              size: 16
            }),
            X[21] || (X[21] = Y("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [gl, Ce.value]
        ]) : P("", !0),
        s.value.csv ? we((u(), he(et, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: M.value || !!q.value || !F.value.length,
          onClick: ne
        }, {
          default: re(() => [
            N(We, {
              name: "download",
              size: 16
            }),
            Y(f(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [gl, Ce.value]
        ]) : P("", !0)
      ])) : P("", !0),
      s.value.filters ? (u(), he(Ic, {
        key: 1,
        modelValue: x.value,
        "onUpdate:modelValue": X[5] || (X[5] = (y) => x.value = y),
        columns: se.value,
        filters: p.value,
        onApply: X[6] || (X[6] = (y) => p.value = y)
      }, null, 8, ["modelValue", "columns", "filters"])) : P("", !0),
      w.value ? (u(), m("div", Mc, [
        v("div", Nc, [
          s.value.density ? (u(), m("label", jc, [
            X[23] || (X[23] = Y("تراکم ردیف‌ها ", -1)),
            N(Xe, null, {
              default: re(() => [
                we(v("select", {
                  "onUpdate:modelValue": X[7] || (X[7] = (y) => Ve.value.density = y)
                }, [...X[22] || (X[22] = [
                  v("option", { value: "compact" }, "فشرده", -1),
                  v("option", { value: "normal" }, "معمولی", -1),
                  v("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [tt, Ve.value.density]
                ])
              ]),
              _: 1
            })
          ])) : P("", !0),
          s.value.pin ? (u(), m("p", qc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : P("", !0),
          (u(!0), m(D, null, oe(Ve.value.order, (y, E) => {
            var ie, ke;
            return u(), m("div", {
              class: "dt-config",
              key: y
            }, [
              v("label", null, [
                s.value.hide ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !Ve.value.hidden.includes(y),
                  disabled: ee.value.length === 1 && ee.value[0].key === y,
                  onChange: (ve) => Ve.value.hidden = ve.target.checked ? Ve.value.hidden.filter((Fe) => Fe !== y) : [...Ve.value.hidden, y]
                }, null, 40, Dc)) : P("", !0),
                Y(f((ie = ye.value.get(y)) == null ? void 0 : ie.label), 1)
              ]),
              s.value.pin ? (u(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": Ve.value.pin === y,
                "aria-label": "ثابت کردن " + ((ke = ye.value.get(y)) == null ? void 0 : ke.label),
                onClick: (ve) => Ve.value.pin = Ve.value.pin === y ? null : y
              }, f(Ve.value.pin === y ? "آزاد" : "ثابت"), 9, Lc)) : P("", !0),
              s.value.reorder ? (u(), m(D, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: E === 0,
                  "aria-label": "بالا " + y,
                  onClick: (ve) => A(E, -1)
                }, " ↑", 8, Fc),
                v("button", {
                  type: "button",
                  disabled: E === Ve.value.order.length - 1,
                  "aria-label": "پایین " + y,
                  onClick: (ve) => A(E, 1)
                }, " ↓ ", 8, Bc)
              ], 64)) : P("", !0)
            ]);
          }), 128)),
          Me.value ? P("", !0) : (u(), m("p", zc, "ذخیرهٔ محلی در دسترس نیست.")),
          N(et, {
            variant: "outline",
            onClick: X[8] || (X[8] = (y) => {
              Ve.value = K(ha)(l.columns), c.value = e.sizes[0];
            })
          }, {
            default: re(() => [...X[24] || (X[24] = [
              Y("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          N(et, {
            onClick: X[9] || (X[9] = (y) => w.value = !1)
          }, {
            default: re(() => [...X[25] || (X[25] = [
              Y("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : P("", !0),
      Object.keys(me.value.filters).length ? (u(), m("div", Hc, [
        (u(!0), m(D, null, oe(Object.keys(me.value.filters), (y) => {
          var E;
          return u(), m("button", {
            type: "button",
            class: "pill",
            key: y,
            onClick: (ie) => delete p.value[y]
          }, f((E = ye.value.get(y)) == null ? void 0 : E.label) + " × ", 9, Wc);
        }), 128))
      ])) : P("", !0),
      i.value.length && s.value.selection ? (u(), m("div", Kc, [
        v("strong", null, f(G(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !M.value && !q.value ? gt(J.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : P("", !0),
        v("button", {
          type: "button",
          onClick: X[10] || (X[10] = (y) => i.value = [])
        }, "لغو انتخاب")
      ])) : P("", !0),
      Ue.value !== "table" ? (u(), m("div", Jc, [
        s.value.selection === "multiple" ? (u(), m("label", Gc, [
          v("input", {
            type: "checkbox",
            disabled: M.value || !!q.value || !F.value.length,
            checked: !!F.value.length && S.value === F.value.length,
            indeterminate: S.value > 0 && S.value < F.value.length,
            onChange: X[11] || (X[11] = (y) => V(y.target.checked))
          }, null, 40, Xc),
          X[26] || (X[26] = Y(" انتخاب صفحه", -1))
        ])) : P("", !0),
        s.value.sort ? (u(), he(Xe, { key: 1 }, {
          default: re(() => [
            we(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": X[12] || (X[12] = (y) => lt.value = y),
              onChange: X[13] || (X[13] = (y) => {
                lt.value ? fe(ye.value.get(lt.value), y) : g.value = [], lt.value = "";
              })
            }, [
              X[27] || (X[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (u(!0), m(D, null, oe(ee.value.filter((y) => y.sortable !== !1), (y) => (u(), m("option", {
                key: y.key,
                value: y.key
              }, f(y.label) + " " + f(de(y) ? de(y).desc ? "↓" : "↑" : ""), 9, Yc))), 128))
            ], 544), [
              [tt, lt.value]
            ])
          ]),
          _: 1
        })) : P("", !0),
        (u(!0), m(D, null, oe(me.value.sort, (y) => (u(), m("button", {
          key: y.key,
          type: "button",
          class: "pill",
          onClick: (E) => fe(ye.value.get(y.key), E)
        }, f(ye.value.get(y.key).label) + " " + f(y.desc ? "↓" : "↑"), 9, Qc))), 128)),
        me.value.sort.length ? (u(), m("button", {
          key: 2,
          type: "button",
          onClick: X[14] || (X[14] = (y) => g.value = [])
        }, " پاک کردن ترتیب ")) : P("", !0)
      ])) : P("", !0),
      Ue.value !== "table" && !M.value && !q.value && F.value.length ? (u(), m("div", Zc, [
        (u(!0), m(D, null, oe(F.value, (y) => (u(), m("article", {
          onClick: (E) => n(E, y),
          key: H(y),
          class: nt({ "dt-chosen": be.value.has(H(y)) })
        }, [
          v("div", ef, [
            s.value.selection ? (u(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: K(d),
              "aria-label": "انتخاب " + H(y),
              checked: be.value.has(H(y)),
              onChange: (E) => C(y, E.target.checked)
            }, null, 40, tf)) : P("", !0),
            qe.value ? (u(), he(Ji, {
              key: 1,
              src: y[e.imageKey],
              alt: y[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : P("", !0),
            v("div", lf, [
              gt(J.$slots, "heading", { row: y }, () => [
                v("bdi", null, f(y[ee.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? gt(J.$slots, "actions", {
              key: 2,
              row: y
            }) : P("", !0)
          ]),
          v("dl", null, [
            (u(!0), m(D, null, oe(ee.value.slice(1), (E) => (u(), m("div", {
              key: E.key
            }, [
              v("dt", null, f(E.label), 1),
              v("dd", null, [
                gt(J.$slots, "cell-" + E.key, {
                  row: y,
                  value: y[E.key]
                }, () => [
                  v("bdi", null, f(E.format ? E.format(y[E.key]) : y[E.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": b.value.has(H(y)),
            onClick: (E) => O(H(y))
          }, [
            Y(f(b.value.has(H(y)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(We, {
              name: "chevron-down",
              size: 15
            })
          ], 8, af)) : P("", !0),
          s.value.details && b.value.has(H(y)) ? (u(), m("div", nf, [
            gt(J.$slots, "details", { row: y })
          ])) : P("", !0)
        ], 10, _c))), 128))
      ])) : P("", !0),
      Ue.value === "table" ? (u(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": M.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: nt({ "dt-sticky": s.value.sticky }),
          style: nl({
            width: ee.value.reduce((y, E) => y + j(E), $.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            s.value.selection ? (u(), m("col", uf)) : P("", !0),
            s.value.details ? (u(), m("col", rf)) : P("", !0),
            (u(!0), m(D, null, oe(ee.value, (y) => (u(), m("col", {
              key: y.key,
              style: nl({ width: j(y) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (u(), m("col", {
              key: 2,
              style: nl({ width: e.actionWidth + "px" })
            }, null, 4)) : P("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              s.value.selection ? (u(), m("th", df, [
                s.value.selection === "multiple" ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: M.value || !!q.value || !F.value.length,
                  checked: !!F.value.length && S.value === F.value.length,
                  indeterminate: S.value > 0 && S.value < F.value.length,
                  onChange: X[15] || (X[15] = (y) => V(y.target.checked))
                }, null, 40, cf)) : (u(), m("span", ff, "انتخاب"))
              ])) : P("", !0),
              s.value.details ? (u(), m("th", vf, [...X[28] || (X[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : P("", !0),
              (u(!0), m(D, null, oe(ee.value, (y) => {
                var E;
                return u(), m("th", {
                  key: y.key,
                  scope: "col",
                  class: nt({ "dt-pin": Q.value === y.key }),
                  "aria-sort": de(y) && ((E = me.value.sort[0]) == null ? void 0 : E.key) === y.key ? de(y).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && y.sortable !== !1 ? (u(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (ie) => fe(y, ie),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : y.label
                  }, [
                    Y(f(y.label) + " ", 1),
                    v("span", null, f(de(y) ? de(y).desc ? "↓" : "↑" : "") + f(de(y) && g.value.length > 1 ? G(g.value.indexOf(de(y)) + 1) : ""), 1)
                  ], 8, hf)) : (u(), m(D, { key: 1 }, [
                    Y(f(y.label), 1)
                  ], 64)),
                  s.value.resize && y.resizable !== !1 ? (u(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + y.label,
                    "aria-valuenow": j(y),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Oe((ie) => _(ie, y), ["prevent"]),
                    onKeydown: [
                      Zt(Oe((ie) => le(y, j(y) + (Z(ie.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Zt(Oe((ie) => le(y, j(y) + (Z(ie.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, pf)) : P("", !0)
                ], 10, mf);
              }), 128)),
              s.value.actions ? (u(), m("th", yf, [...X[29] || (X[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : P("", !0)
            ])
          ]),
          !M.value && !q.value ? (u(), m("tbody", gf, [
            (u(!0), m(D, null, oe(F.value, (y) => (u(), m(D, {
              key: H(y)
            }, [
              v("tr", {
                onClick: (E) => n(E, y),
                class: nt({ "dt-chosen": be.value.has(H(y)) })
              }, [
                s.value.selection ? (u(), m("td", kf, [
                  v("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: K(d),
                    "aria-label": "انتخاب " + H(y),
                    checked: be.value.has(H(y)),
                    onChange: (E) => C(y, E.target.checked)
                  }, null, 40, wf)
                ])) : P("", !0),
                s.value.details ? (u(), m("td", Cf, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + H(y),
                    "aria-expanded": b.value.has(H(y)),
                    onClick: (E) => O(H(y))
                  }, [
                    N(We, {
                      name: b.value.has(H(y)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, $f)
                ])) : P("", !0),
                (u(!0), m(D, null, oe(ee.value, (E) => (u(), m("td", {
                  key: E.key,
                  class: nt({ "dt-pin": Q.value === E.key })
                }, [
                  qe.value && E.key === ee.value[0].key ? (u(), he(Ji, {
                    key: 0,
                    src: y[e.imageKey],
                    alt: y[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : P("", !0),
                  gt(J.$slots, "cell-" + E.key, {
                    row: y,
                    value: y[E.key]
                  }, () => [
                    v("bdi", null, f(E.format ? E.format(y[E.key]) : y[E.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (u(), m("td", Sf, [
                  v("div", xf, [
                    gt(J.$slots, "actions", { row: y })
                  ])
                ])) : P("", !0)
              ], 10, bf),
              s.value.details && b.value.has(H(y)) ? (u(), m("tr", Vf, [
                v("td", {
                  colspan: ee.value.length + $.value
                }, [
                  gt(J.$slots, "details", { row: y })
                ], 8, If)
              ])) : P("", !0)
            ], 64))), 128))
          ])) : P("", !0)
        ], 14, of)
      ], 8, sf)) : P("", !0),
      M.value ? (u(), m("div", Pf, [
        N(K(En), { skeleton: "" }),
        N(K(En))
      ])) : q.value ? (u(), m("div", Tf, [
        N(K(kl), { tone: "danger" }, {
          default: re(() => [
            Y(f(q.value), 1)
          ]),
          _: 1
        }),
        N(et, {
          size: "sm",
          onClick: z
        }, {
          default: re(() => [...X[30] || (X[30] = [
            Y("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : F.value.length ? P("", !0) : (u(), m("div", Uf, [
        N(K(si), { title: "نتیجه‌ای پیدا نشد" }, {
          default: re(() => [
            h.value || Object.keys(me.value.filters).length ? (u(), he(et, {
              key: 0,
              variant: "soft",
              onClick: X[16] || (X[16] = (y) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: re(() => [...X[31] || (X[31] = [
                Y("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : P("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (u(), m("div", Af, [
        s.value.size ? (u(), m("label", Ef, [
          X[32] || (X[32] = Y("ردیف ", -1)),
          N(Xe, null, {
            default: re(() => [
              we(v("select", {
                "onUpdate:modelValue": X[17] || (X[17] = (y) => c.value = y),
                "aria-label": "تعداد ردیف"
              }, [
                (u(!0), m(D, null, oe(e.sizes, (y) => (u(), m("option", {
                  key: y,
                  value: y
                }, f(G(y)), 9, Of))), 128))
              ], 512), [
                [tt, c.value]
              ])
            ]),
            _: 1
          })
        ])) : P("", !0),
        v("span", Rf, f(G(L.value ? (r.value - 1) * c.value + 1 : 0)) + " تا " + f(G(Math.min(r.value * c.value, L.value))) + " از " + f(G(L.value)), 1),
        W.value > 1 ? (u(), he(K(ra), {
          key: 1,
          total: W.value,
          modelValue: r.value,
          "onUpdate:modelValue": X[18] || (X[18] = (y) => r.value = y),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : P("", !0)
      ])) : P("", !0)
    ], 10, Pc));
  }
}, Mf = ["id", "data-module-id"], Nf = ["data-module-id", "id"], jf = ["href"], qf = { key: 2 }, Df = ["href"], Lf = {
  __name: "ModuleGrid",
  props: ["rows", "t"],
  setup(e) {
    function t(n) {
      n != null && n.startsWith("/admin#") && location.assign(n);
    }
    const l = document.body.dataset.mode === "admin", a = [
      { key: "name", label: e.t("ماژول", "Module"), width: 170 },
      { key: "guide", label: e.t("کاربرد", "Purpose"), width: 320 },
      { key: "requires", label: e.t("وابسته به", "Requires"), width: 180 },
      { key: "pages", label: e.t("مدیریت", "Manage"), width: 200 },
      { key: "docs", label: e.t("مستندات", "Documentation"), width: 165 }
    ];
    return (n, i) => (u(), he(Dl, {
      title: e.t("ماژول‌های فعال", "Active modules"),
      rows: e.rows,
      columns: a,
      "row-key": "id",
      locale: e.t("fa", "en"),
      sizes: [25, 10, 50],
      views: ["table", "cards"],
      features: { filters: !0, hide: !0, reorder: !0, density: !0, persist: !0 },
      "storage-key": "modules"
    }, {
      heading: re(({ row: s }) => [
        v("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, f(s.name), 9, Mf)
      ]),
      "cell-name": re(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, f(s.name), 9, Nf)
      ]),
      "cell-pages": re(({ row: s }) => [
        s.controls.length > 1 ? (u(), he(Dt, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (u(!0), m(D, { key: 1 }, oe(s.controls, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, jf))), 128)),
        s.controls.length ? P("", !0) : (u(), m("span", qf, "—"))
      ]),
      "cell-docs": re(({ row: s }) => [
        (u(!0), m(D, null, oe(s.references, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, Df))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function qa(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (l) {
      const a = (l == null ? void 0 : l.status) ?? l;
      if (t >= 2 || !(l instanceof TypeError) && ![408, 502, 503, 504].includes(a)) throw l;
      await new Promise((n) => setTimeout(n, 500 * 2 ** t));
    }
}
async function dl(e, t) {
  const l = await new Promise((a, n) => {
    const i = indexedDB.open("carvanak-admin-transfers", 1);
    i.onupgradeneeded = () => i.result.createObjectStore("pending"), i.onsuccess = () => a(i.result), i.onerror = () => n(i.error);
  });
  try {
    return await new Promise((a, n) => {
      const i = l.transaction("pending", t === void 0 ? "readonly" : "readwrite"), s = i.objectStore("pending"), o = t === void 0 ? s.get(e) : t === null ? s.delete(e) : s.put(t, e);
      i.oncomplete = () => a(o.result), i.onabort = () => n(i.error);
    });
  } finally {
    l.close();
  }
}
async function oi(e, t) {
  const l = await fetch("/admin/api/me", { cache: "no-store" }), a = l.headers.get("X-Admin-Scope");
  if (!l.ok || !a) throw Error();
  const n = a + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await dl(n);
  return i && Date.now() - i.at > 864e5 ? (await dl(n, null), { key: n }) : { key: n, pending: i };
}
async function Ff(e, t, l) {
  const a = { file: t, params: l, at: Date.now(), id: crypto.randomUUID() };
  return await dl(e, a), a;
}
async function Da(e, t, l, a, n = !1) {
  const { file: i, params: s, id: o } = t, d = (h, p = 0, g) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(p) }), "POST", g);
  if (n) {
    await d("cancel"), e && await dl(e, null);
    return;
  }
  let { offset: r } = await qa(() => d("status"));
  for (a(r); r < i.size; ) {
    const h = i.slice(r, r + 1048576), p = await qa(() => d("append", r, h));
    if (p.offset !== r + h.size) throw Error();
    r = p.offset, a(r);
  }
  const c = await d("finish");
  return e && await dl(e, null), c;
}
const Yi = /* @__PURE__ */ new WeakMap();
async function Bf(e, t, l) {
  const a = [];
  for (const n of l) {
    const i = Yi.get(n);
    if ((i == null ? void 0 : i.ticket) === t) {
      a.push(i.key);
      continue;
    }
    const s = new URLSearchParams({ id: t, name: n.name }), d = "media:" + (await qa(() => He(e + "/tickets/upload?" + s, "post", n))).id;
    Yi.set(n, { ticket: t, key: d }), a.push(d);
  }
  return a;
}
function Io(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const Rn = /* @__PURE__ */ new WeakMap(), Po = (e) => (t, l, a) => He(e + "/tickets/upload" + t, l, a ? new File([a], "chunk") : void 0);
async function zf(e) {
  const { key: t, pending: l } = await oi(!1, e);
  if (l) {
    for (const a of l.jobs) Rn.set(a.file, a);
    return { key: t, ...l };
  }
}
async function Qi(e, t) {
  await dl(t.key, null), await Promise.allSettled(t.jobs.filter((l) => !l.asset).map((l) => Da(null, l, Po(e), () => {
  }, !0)));
}
async function Hf(e, t, l, a, n) {
  const { key: i } = await oi(!1, t), s = l.map((c) => {
    const h = Rn.get(c);
    if ((h == null ? void 0 : h.params.id) === t) return h;
    const p = { file: c, params: { id: t, name: c.name }, id: crypto.randomUUID() };
    return Rn.set(c, p), p;
  }), o = () => dl(i, { at: Date.now(), jobs: s, text: a });
  await o();
  const d = s.reduce((c, h) => c + h.file.size, 0);
  let r = 0;
  for (const c of s) {
    if (!c.asset) {
      const h = await Da(null, c, Po(e), (p) => n(r + p, d));
      c.asset = "media:" + h.id, await o();
    }
    r += c.file.size;
  }
  return { attachments: s.map((c) => c.asset), clear: () => dl(i, null) };
}
const Wf = { class: "wide wallet-order" }, Kf = { class: "op-fields" }, Jf = { key: 0 }, Gf = {
  key: 1,
  role: "alert"
}, Xf = {
  __name: "WalletOrder",
  props: /* @__PURE__ */ ot(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ft(e, "modelValue"), l = T(""), a = T(""), n = T("");
    return ze([l, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const s = i.trim().replace(/[۰-۹٠-٩]/g, (o) => o.charCodeAt(0) & 15);
      t.value.phoneNumber !== s && (t.value.phoneNumber = s, t.value.userId = "", a.value = n.value = "");
    }), ze(l, (i, s, o) => {
      const d = t.value.phoneNumber;
      let r = !1;
      const c = setTimeout(async () => {
        if (/^09\d{9}$/.test(d))
          try {
            const h = await He("/v1/api/Customer/ByPhone/" + d);
            if (r) return;
            if (!(h != null && h.id)) throw Error();
            t.value.userId = h.id, a.value = [h.companyName, h.firstName, h.lastName].filter(Boolean).join(" ") || d;
          } catch {
            r || (n.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      o(() => {
        r = !0, clearTimeout(c);
      });
    }), (i, s) => (u(), m("div", Wf, [
      v("p", null, f(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      v("div", Kf, [
        N(Ye, {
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
        N(Ye, {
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
      a.value ? (u(), m("strong", Jf, f(a.value) + " · " + f(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + f(e.t("ریال", "IRR")), 1)) : P("", !0),
      n.value ? (u(), m("small", Gf, f(n.value), 1)) : P("", !0)
    ]));
  }
}, Yf = ["data-relation"], Qf = { key: 1 }, Zf = ["required"], $a = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ ot(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ft(e, "modelValue"), a = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), n = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = T([]), o = T(!1), d = T(!1), r = T(1), c = T(1), h = T("");
    let p, g = 0;
    function b(k) {
      var R, I, M, q, G;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const H = t.kind === "Address" ? [k.title, (R = k.city) == null ? void 0 : R.name, k.address] : t.kind === "Phone" ? [k.title, k.number] : [(I = k.item) == null ? void 0 : I.title, (M = k.item) == null ? void 0 : M.code, (q = k.saleType) == null ? void 0 : q.title, k.fee, (G = k.currency) == null ? void 0 : G.title];
        return { value: k.id, label: H.filter((se) => se != null && se !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const H = new Date(k.date || k.createdAt), se = Number.isNaN(H.valueOf()) ? "" : H.toLocaleDateString(t.t("fa-IR", "en")), me = Number(k.amount ?? k.netPrice ?? k.totalAmount), pe = k.number || k.providerTrackingCode || k.providerPaymentId || String(k.id).slice(-8);
        return { value: k.id, label: [pe, k.provider, se, Number.isFinite(me) ? me.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const U = i ? k.displayName || k.name : a ? [k.firstName, k.lastName, k.companyName].filter(Boolean).join(" ") : k.title || k.name;
      return { value: k.id, label: [U, k.code, a && (k.phoneNumber || k.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: k.barcode || "" };
    }
    function w(k = "", U = 1) {
      h.value = k, k = k.trim().replace(/[۰-۹٠-٩]/g, (M) => M.charCodeAt(0) & 15), clearTimeout(p);
      const R = ++g, I = l.value;
      p = setTimeout(async () => {
        d.value = !0;
        try {
          const M = !k || !a && t.kind !== "Item" ? [""] : a ? /^\d/.test(k) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], q = await Promise.all(M.map((se) => He(n + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + U + (se ? "&" + se + "=" + encodeURIComponent(k) : "")))), G = new Map(q.flatMap((se) => se.items || []).map((se) => [se.id, b(se)])), H = Math.max(1, ...q.map((se) => Math.ceil(se.totalCount / (se.pageSize || 100)) || 1));
          if (I && !G.has(I)) {
            const se = s.value.find((me) => me.value === I);
            G.set(I, se || (i ? { value: I, label: t.t("انتخاب قبلی", "Previous selection") } : b(await He(n + "/" + encodeURIComponent(I)))));
          }
          R === g && (r.value = U, c.value = H, s.value = [...G.values()], o.value = !1);
        } catch {
          R === g && (o.value = !0);
        } finally {
          R === g && (d.value = !1);
        }
      }, k ? 260 : 0);
    }
    function x(k) {
      (a || t.kind === "Item") && w(k);
    }
    return ze(l, () => {
      (!s.value.length || l.value && !s.value.some((k) => k.value === l.value)) && w();
    }, { immediate: !0 }), Bt(() => {
      clearTimeout(p), g++;
    }), (k, U) => o.value ? (u(), m("label", Qf, [
      Y(f(e.label), 1),
      we(v("input", {
        "onUpdate:modelValue": U[2] || (U[2] = (R) => l.value = R),
        required: e.required,
        dir: "ltr"
      }, null, 8, Zf), [
        [De, l.value]
      ]),
      v("small", null, f(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (u(), m("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      N(Dt, {
        modelValue: l.value,
        "onUpdate:modelValue": U[0] || (U[0] = (R) => l.value = R),
        label: e.label,
        options: s.value,
        loading: d.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: K(a) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: x
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      c.value > 1 ? (u(), he(K(ra), {
        key: 0,
        "model-value": r.value,
        total: c.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": U[1] || (U[1] = (R) => w(h.value, R))
      }, null, 8, ["model-value", "total", "label", "locale"])) : P("", !0)
    ], 8, Yf));
  }
}, _f = {
  key: 0,
  role: "alert"
}, To = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ ot(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ft(e, "modelValue"), a = T([]), n = T(!1), i = T(!1);
    return ze(() => t.customer, async (s, o, d) => {
      let r = !1;
      if (d(() => {
        r = !0;
      }), o && o !== s && (l.value = ""), a.value = [], i.value = n.value = !1, !!s) {
        n.value = !0;
        try {
          const c = await He("/v1/api/Customer/" + encodeURIComponent(s));
          if (r) return;
          a.value = (c.addresses || []).map((h) => {
            var p;
            return { value: h.id, label: [h.title, (p = h.city) == null ? void 0 : p.name, h.address].filter(Boolean).join(" · ") };
          }), l.value && !a.value.some((h) => h.value === l.value) && a.value.push({ value: l.value, label: t.t("نشانی ثبت‌شدهٔ قبلی", "Previous address") });
        } catch {
          r || (i.value = !0);
        } finally {
          r || (n.value = !1);
        }
      }
    }, { immediate: !0 }), (s, o) => (u(), m("div", null, [
      N(Dt, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => l.value = d),
        label: e.t("نشانی مشتری", "Customer address"),
        options: a.value,
        required: e.required,
        loading: n.value,
        searchable: "",
        clearable: "",
        disabled: !e.customer || n.value,
        placeholder: e.t("انتخاب نشانی", "Select address")
      }, null, 8, ["modelValue", "label", "options", "required", "loading", "disabled", "placeholder"]),
      i.value ? (u(), m("small", _f, f(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : P("", !0)
    ]));
  }
}, ev = { class: "invoice-editor wide" }, tv = { class: "op-fields" }, lv = ["min", "required", "name", "onUpdate:modelValue"], av = { class: "wide" }, nv = { class: "op-fields" }, iv = ["onUpdate:modelValue"], sv = ["onUpdate:modelValue"], ov = ["onClick"], uv = { class: "invoice-totals" }, rv = {
  key: 0,
  role: "alert"
}, dv = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ ot(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var d;
    const t = ft(e, "modelValue"), l = () => ({ quantity: 1, fee: 0, discount: 0 });
    (d = t.value.items) != null && d.length || (t.value.items = [l()]);
    const a = ["quantity", "fee", "discount", "tax", "duty", "addition"], n = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (r) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(r), s = (r) => Number(r.toFixed(6)), o = ae(() => t.value.items.some((r) => r.netPrice < 0 || !Number.isSafeInteger(Math.trunc(r.price)) || !Number.isSafeInteger(Math.trunc(r.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return ze(() => t.value.items, (r) => {
      for (const c of r)
        c.price = s((c.quantity || 0) * (c.fee || 0)), c.netPrice = s(c.price - (c.discount || 0) + (c.tax || 0) + (c.duty || 0) + (c.addition || 0));
      for (const c of n) t.value[c] = s(r.reduce((h, p) => h + (p[c] || 0), 0));
    }, { deep: !0, immediate: !0 }), (r, c) => (u(), m("div", ev, [
      v("div", tv, [
        (u(), m(D, null, oe([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, p]) => N($a, {
          key: h,
          kind: p,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : K(Vt)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (g) => t.value[h] = g
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        N(To, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => t.value.addressId = h),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (u(!0), m(D, null, oe(t.value.items, (h, p) => (u(), m("fieldset", {
        key: p,
        class: "op-fields nested-row"
      }, [
        v("legend", null, f(e.t("قلم", "Line")) + " " + f(i(p + 1)), 1),
        N($a, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: h.itemId,
          "onUpdate:modelValue": (g) => h.itemId = g
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (u(), m(D, null, oe(a, (g) => v("label", { key: g }, [
          Y(f(K(Vt)(g, e.t)), 1),
          we(v("input", {
            type: "number",
            step: "0.000001",
            min: g === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(g),
            name: g,
            "onUpdate:modelValue": (b) => h[g] = b
          }, null, 8, lv), [
            [
              De,
              h[g],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        v("details", av, [
          v("summary", null, f(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          v("div", nv, [
            N($a, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: h.stockId,
              "onUpdate:modelValue": (g) => h.stockId = g
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            v("label", null, [
              Y(f(K(Vt)("tracingId", e.t)), 1),
              we(v("input", {
                "onUpdate:modelValue": (g) => h.tracingId = g
              }, null, 8, iv), [
                [De, h.tracingId]
              ])
            ]),
            v("label", null, [
              Y(f(K(Vt)("secondaryQuantity", e.t)), 1),
              we(v("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (g) => h.secondaryQuantity = g
              }, null, 8, sv), [
                [
                  De,
                  h.secondaryQuantity,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ])
        ]),
        v("output", null, f(e.t("خالص", "Net")) + " · " + f(i(h.netPrice)), 1),
        t.value.items.length > 1 ? (u(), m("button", {
          key: 0,
          type: "button",
          class: "link",
          onClick: (g) => t.value.items.splice(p, 1)
        }, f(e.t("حذف ردیف", "Remove line")), 9, ov)) : P("", !0)
      ]))), 128)),
      v("button", {
        type: "button",
        class: "link",
        onClick: c[1] || (c[1] = (h) => t.value.items.push(l()))
      }, f(e.t("افزودن ردیف", "Add line")), 1),
      v("div", uv, [
        (u(), m(D, null, oe(n, (h) => v("span", { key: h }, f(K(Vt)(h, e.t)) + " · " + f(i(t.value[h])), 1)), 64))
      ]),
      o.value ? (u(), m("p", rv, f(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : P("", !0)
    ]));
  }
}, cv = { class: "commerce-doc" }, fv = { class: "paper-title" }, vv = { key: 0 }, mv = ["disabled"], hv = {
  key: 0,
  role: "alert"
}, pv = { class: "paper-meta" }, yv = { key: 0 }, gv = { key: 0 }, bv = { scope: "row" }, kv = { key: 0 }, wv = { key: 1 }, Cv = ["data-label"], $v = { key: 0 }, Sv = { key: 1 }, xv = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, l = t.t("fa-IR", "en"), a = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), n = (M) => M == null ? "—" : a.format(M), i = (M) => M && !isNaN(Date.parse(M)) ? new Date(M).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = T(), d = T(), r = T(!1), c = T({}), h = ae(() => t.module === "payment"), p = ae(() => t.module === "invoice"), g = ae(() => h.value ? t.t("گزارش پرداخت", "Payment report") : p.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), b = ae(() => {
      var M, q;
      return (q = (M = o.value) == null ? void 0 : M.addresses) == null ? void 0 : q.find((G) => G.id === t.record.addressId);
    }), w = ae(() => {
      var M, q, G;
      return [(M = o.value) == null ? void 0 : M.companyName, (q = o.value) == null ? void 0 : q.firstName, (G = o.value) == null ? void 0 : G.lastName].filter(Boolean).join(" ");
    }), x = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], k = ae(() => x.slice(2).filter(([M]) => t.record[M] != null)), U = ae(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : p.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    ze(() => t.record, async (M, q, G) => {
      let H = !1;
      G(() => H = !0), r.value = !0, o.value = d.value = null, c.value = {};
      const se = (L, W, F) => F && s.has(L) ? He("/v1/api/" + W + "/" + encodeURIComponent(F)).catch(() => null) : null, [me, pe] = await Promise.all([se("customers", "Customer", M.customerId), se("inventory", "Currency", M.currencyId)]);
      if (H) return;
      o.value = me, d.value = pe;
      const B = [...new Set((M.items || []).filter((L) => !L.itemTitle && L.itemId).map((L) => L.itemId))];
      for (; B.length && !H; )
        await Promise.all(B.splice(0, 4).map(async (L) => {
          const W = await se("inventory", "Item", L);
          H || (c.value[L] = W);
        }));
      H || (r.value = !1);
    }, { immediate: !0 });
    function R(M) {
      var G;
      const q = M.productCode || ((G = c.value[M.itemId]) == null ? void 0 : G.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(q) ? "" : q;
    }
    function I() {
      window.print();
    }
    return (M, q) => {
      var G, H, se, me;
      return u(), m("div", cv, [
        v("div", fv, [
          v("strong", null, [
            Y(f(g.value) + " ", 1),
            e.record.number != null ? (u(), m("bdi", vv, "#" + f(n(e.record.number)), 1)) : P("", !0)
          ]),
          v("span", null, f(i(e.record.date || e.record.createdAt)), 1),
          v("b", null, f(U.value), 1),
          v("button", {
            type: "button",
            disabled: r.value,
            onClick: I
          }, f(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, mv)
        ]),
        h.value ? (u(), m(D, { key: 0 }, [
          v("p", null, f(e.t("درگاه", "Provider")) + " · " + f(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          v("p", null, [
            Y(f(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            v("bdi", null, f(e.record.providerTrackingCode || "—"), 1)
          ]),
          v("strong", null, f(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + f(n(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (u(), m("p", hv, f(e.record.lastOrchestrationError), 1)) : P("", !0)
        ], 64)) : (u(), m(D, { key: 1 }, [
          v("div", pv, [
            v("p", null, [
              Y(f(e.t("خریدار", "Buyer")) + " · " + f(w.value || "—") + " ", 1),
              v("bdi", null, f((G = o.value) == null ? void 0 : G.phone), 1)
            ]),
            b.value ? (u(), m("p", yv, [
              Y(f((H = b.value.city) == null ? void 0 : H.name) + " " + f(b.value.address) + " ", 1),
              v("bdi", null, f(b.value.postalCode), 1)
            ])) : P("", !0),
            v("p", null, [
              Y(f(e.t("واحد پول", "Currency")) + " · " + f(((se = d.value) == null ? void 0 : se.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (u(), m("span", gv, " · " + f(e.t("نرخ", "Rate")) + " " + f(n(e.record.rate)), 1)) : P("", !0)
            ])
          ]),
          v("table", null, [
            v("thead", null, [
              v("tr", null, [
                v("th", null, f(e.t("شرح کالا", "Item")), 1),
                (u(), m(D, null, oe(x, ([pe, B, L]) => v("th", { key: pe }, f(e.t(B, L)), 1)), 64))
              ])
            ]),
            v("tbody", null, [
              (u(!0), m(D, null, oe(e.record.items, (pe, B) => {
                var L;
                return u(), m("tr", { key: B }, [
                  v("th", bv, [
                    Y(f(n(B + 1)) + " · " + f(pe.itemTitle || ((L = c.value[pe.itemId]) == null ? void 0 : L.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    R(pe) ? (u(), m("small", kv, f(R(pe)), 1)) : P("", !0),
                    pe.secondaryQuantity != null ? (u(), m("small", wv, f(e.t("تعداد دوم", "Secondary quantity")) + " " + f(n(pe.secondaryQuantity)), 1)) : P("", !0)
                  ]),
                  (u(), m(D, null, oe(x, ([W, F, z]) => v("td", {
                    key: W,
                    "data-label": e.t(F, z)
                  }, f(n(pe[W])), 9, Cv)), 64))
                ]);
              }), 128))
            ])
          ]),
          (me = e.record.items) != null && me.length ? P("", !0) : (u(), m("p", $v, f(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          v("dl", null, [
            (u(!0), m(D, null, oe(k.value, ([pe, B, L]) => (u(), m("div", { key: pe }, [
              v("dt", null, f(e.t(B, L)), 1),
              v("dd", null, f(n(e.record[pe])), 1)
            ]))), 128))
          ]),
          e.record.description ? (u(), m("p", Sv, f(e.record.description), 1)) : P("", !0)
        ], 64))
      ]);
    };
  }
}, Vv = { key: 0 }, Iv = { key: 1 }, Pv = {
  key: 0,
  class: "record-group"
}, Tv = { key: 2 }, Uv = { key: 3 }, Mn = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const a = Ks("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (u(), m("span", Vv, f("—"))) : Array.isArray(e.value) ? (u(), m("ol", Iv, [
        (u(!0), m(D, null, oe(e.value, (n, i) => (u(), m("li", { key: i }, [
          n && typeof n == "object" ? (u(), m("details", Pv, [
            v("summary", null, f(n.title || n.name || n.subject || n.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            N(a, {
              value: n,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (u(), he(a, {
            key: 1,
            value: n,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (u(), m("dl", Tv, [
        (u(!0), m(D, null, oe(e.value, (n, i) => (u(), m(D, { key: i }, [
          v("dt", null, f(K(Vt)(i, e.t)), 1),
          v("dd", null, [
            N(a, {
              value: n,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (u(), m("bdi", Uv, f(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, Av = { class: "record-details" }, Ev = ["open"], Ov = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, l = ae(() => {
      const a = [{ name: t.t("مشخصات", "Details"), fields: {} }, { name: t.t("اطلاعات تماس", "Contact information"), fields: {} }, { name: t.t("مبالغ و شرایط", "Amounts and terms"), fields: {} }, { name: t.t("سوابق و شناسه‌ها", "History and identifiers"), fields: {} }];
      for (const [n, i] of Object.entries(t.record)) {
        if (t.module === "customer" && ["phones", "addresses"].includes(n)) continue;
        if (n === "customerType" && [1, 2].includes(Number(i))) {
          a[0].fields[n] = Number(i) === 1 ? t.t("حقیقی", "Individual") : t.t("حقوقی", "Company");
          continue;
        }
        if (n === "typeId" && t.types[i]) {
          a[0].fields.referralType = t.types[i];
          continue;
        }
        const s = /^(id|tenantId)$|Id$|At(Utc)?$|revision/.test(n) ? 3 : /email|phone|address|postal/i.test(n) ? 1 : /amount|limit|price|minimum|maximum|discount|percent|reward|fee|commission|remainder|credit/i.test(n) ? 2 : 0;
        a[s].fields[n] = i;
      }
      return a.filter((n) => Object.keys(n.fields).length);
    });
    return (a, n) => (u(), m("div", Av, [
      (u(!0), m(D, null, oe(l.value, (i) => (u(), m("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        v("summary", null, f(i.name), 1),
        N(Mn, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, Ev))), 128))
    ]));
  }
};
function Ft(e, t = !0) {
  const l = document.documentElement.lang === "fa", a = document.activeElement, n = document.createElement("div");
  return document.body.append(n), new Promise((i) => {
    let s = !1;
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", d), r.unmount(), n.remove(), a instanceof HTMLElement && a.focus(), i(c));
    }
    const d = () => o(!1), r = na({ render: () => ge(_t, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": d,
      class: "confirm-action"
    }, () => [ge("p", { dir: "auto" }, e), ge("div", { class: "confirm-buttons" }, [
      ge(et, { variant: "outline", onClick: d }, () => l ? "انصراف" : "Cancel"),
      ge(et, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", d), r.mount(n);
  });
}
const Rv = {
  key: 0,
  role: "alert"
}, Mv = {
  key: 1,
  class: "queued-files"
}, Nv = ["disabled", "aria-label", "onClick"], jv = { class: "write-bar" }, qv = ["disabled", "aria-label"], Dv = ["disabled", "aria-label", "placeholder"], Lv = ["disabled"], Fv = ["disabled", "aria-label"], Bv = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ ot(["busy", "t"], {
    modelValue: {},
    modelModifiers: {},
    files: {},
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ ot(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const l = e, a = ft(e, "modelValue"), n = ft(e, "files"), i = t, s = T(), o = T("");
    function d() {
      const r = [...n.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", r.length > 5 || r.some((c) => !c.size || c.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      n.value = r;
    }
    return (r, c) => {
      var h;
      return u(), m("form", {
        class: "composer",
        onSubmit: c[3] || (c[3] = Oe((p) => i("send"), ["prevent"]))
      }, [
        o.value ? (u(), m("p", Rv, f(o.value), 1)) : P("", !0),
        (h = n.value) != null && h.length ? (u(), m("div", Mv, [
          (u(!0), m(D, null, oe(n.value, (p, g) => (u(), m("button", {
            type: "button",
            disabled: e.busy,
            key: g,
            "aria-label": e.t("حذف ", "Remove ") + p.name,
            onClick: (b) => {
              n.value = n.value.filter((w, x) => g !== x), o.value = "";
            }
          }, [
            v("bdi", null, f(p.name), 1),
            N(We, {
              name: "x",
              size: 15
            })
          ], 8, Nv))), 128))
        ])) : P("", !0),
        v("div", jv, [
          v("button", {
            class: "send-message",
            disabled: e.busy || !a.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            N(We, { name: "send" })
          ], 8, qv),
          we(v("textarea", {
            "onUpdate:modelValue": c[0] || (c[0] = (p) => a.value = p),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: c[1] || (c[1] = Zt(Oe((p) => !e.busy && a.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, Dv), [
            [De, a.value]
          ]),
          v("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: d
          }, null, 40, Lv),
          v("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: c[2] || (c[2] = (p) => s.value.click())
          }, [
            N(We, { name: "paperclip" })
          ], 8, Fv)
        ])
      ], 32);
    };
  }
}, zv = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [a, n] of t)
    l[a] = n;
  return l;
}, Hv = {
  key: 0,
  role: "alert"
}, Wv = ["disabled", "onClick", "aria-pressed"], Kv = { class: "avatar" }, Jv = ["title"], Gv = ["disabled"], Xv = { key: 0 }, Yv = { key: 0 }, Qv = { class: "chat-head" }, Zv = ["aria-label", "disabled"], _v = { class: "avatar" }, em = ["disabled", "aria-expanded"], tm = ["disabled"], lm = {
  key: 2,
  class: "ticket-routing"
}, am = {
  key: 0,
  class: "delegate"
}, nm = { value: "" }, im = ["value"], sm = ["disabled"], om = ["disabled"], um = ["disabled"], rm = ["value"], dm = ["value"], cm = ["disabled"], fm = { dir: "auto" }, vm = ["href"], mm = ["datetime"], hm = { key: 0 }, pm = ["value", "max", "aria-label"], ym = {
  key: 1,
  class: "resume-media"
}, gm = ["disabled"], bm = ["disabled"], km = { key: 1 }, wm = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = T([]), a = T(), n = T(""), i = T(), s = T(""), o = T(!1), d = T(!1), r = T(!1), c = T(), h = T();
    let p;
    const g = T(), b = T();
    function w() {
      p = g.value, n.value = g.value.text, i.value = g.value.jobs.map((V) => V.file), g.value = void 0;
    }
    async function x() {
      o.value = !0;
      try {
        await Qi(t.base, g.value), g.value = void 0;
      } catch (V) {
        M(V);
      } finally {
        o.value = !1;
      }
    }
    const k = document.documentElement.lang === "fa", U = (V) => k && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[V] || V, R = (V) => new Date(V).toLocaleString(k ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), I = (V, C) => t.base + "/tickets/" + V + (C ? "?id=" + encodeURIComponent(C) : ""), M = (V) => s.value = V.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let q = 1, G, H = 0, se;
    ze(() => t.initial, (V) => {
      l.value = [...(V == null ? void 0 : V.items) || []], q = 1, r.value = l.value.length < ((V == null ? void 0 : V.totalCount) || 0);
    }, { immediate: !0 });
    async function me() {
      if (!(!r.value || d.value)) {
        d.value = !0;
        try {
          const V = await He(I("search") + "?preview=1&pageNumber=" + (q + 1) + "&pageSize=20"), C = new Set(l.value.map((O) => O.id));
          l.value.push(...V.items.filter((O) => !C.has(O.id))), r.value = ++q * 20 < V.totalCount;
        } catch (V) {
          M(V);
        } finally {
          d.value = !1;
        }
      }
    }
    async function pe(V, C = !1) {
      var ce, Me, Le, Te, Ve, Be, Ze, ye;
      if (!C && ((ce = a.value) == null ? void 0 : ce.ticket.id) === V.id || !C && (n.value || (Me = i.value) != null && Me.length) && !await Ft(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const O = ++H;
      try {
        const Q = await He(I("find", V.id) + "&view=chat");
        if (O !== H) return;
        const ee = !C || ((Te = (Le = a.value) == null ? void 0 : Le.messages) == null ? void 0 : Te.length) !== ((Ve = Q.messages) == null ? void 0 : Ve.length);
        if (a.value = Q, Object.assign(V, Q.ticket, { lastText: (Ze = (Be = Q.messages) == null ? void 0 : Be.at(-1)) == null ? void 0 : Ze.text }), V.unread = 0, !C && (B.value = null, n.value = "", i.value = null, s.value = "", g.value = void 0, t.write)) {
          const $ = await zf(V.id).catch(() => null);
          if (O !== H) return;
          $ && !n.value && !((ye = i.value) != null && ye.length) && (g.value = $);
        }
        await jl(), ee && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (Q) {
        O === H && M(Q);
      }
    }
    const B = T(null), L = T([]), W = T("");
    async function F() {
      var C;
      if (B.value) {
        B.value = null;
        return;
      }
      const V = a.value.ticket;
      B.value = { category: V.category, priority: V.priority }, L.value = [], W.value = "";
      try {
        const O = await He("/admin/api/ticket-assignees");
        B.value && ((C = a.value) == null ? void 0 : C.ticket.id) === V.id && (L.value = O.filter((ce) => ce.id !== V.assigneeId));
      } catch (O) {
        B.value && M(O);
      }
    }
    const z = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, be = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function S(V, C = "") {
      var ce, Me, Le;
      if (o.value) return;
      const O = a.value.ticket.id;
      if (!(V !== "reply" && !await Ft(C ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((ce = L.value.find((Te) => Te.id === C)) == null ? void 0 : ce.label) + "؟" : t.t(...be[V])))) {
        o.value = !0, s.value = "";
        try {
          const Te = V === "triage" ? { id: O, ...B.value } : { id: O };
          C && (Te.assigneeId = C);
          let Ve;
          V === "reply" && (Te.text = n.value.trim(), (Me = i.value) != null && Me.length && (Ve = await Hf(t.base, O, i.value, Te.text, (Be, Ze) => b.value = { n: Be, total: Ze }), Te.attachments = Ve.attachments)), await He(I(V), "post", Te), B.value = null, V === "reply" && (n.value = "", i.value = null, Ve ? await Ve.clear().catch(() => {
          }) : ((Le = p == null ? void 0 : p.jobs[0]) == null ? void 0 : Le.params.id) === O && await Qi(t.base, p).catch(() => {
          }), p = void 0), await pe(l.value.find((Be) => Be.id === O), !0);
        } catch (Te) {
          M(Te);
        } finally {
          o.value = !1, b.value = void 0;
        }
      }
    }
    return St(() => {
      G = new IntersectionObserver((V) => {
        V[0].isIntersecting && me();
      }), G.observe(c.value), se = setInterval(() => {
        var C;
        const V = l.value.find((O) => {
          var ce;
          return O.id === ((ce = a.value) == null ? void 0 : ce.ticket.id);
        });
        (C = h.value) != null && C.getClientRects().length && V && !o.value && !document.hidden && pe(V, !0);
      }, 3e4);
    }), Bt(() => {
      H++, G.disconnect(), clearInterval(se);
    }), (V, C) => (u(), m(D, null, [
      s.value ? (u(), m("p", Hv, f(s.value), 1)) : P("", !0),
      v("div", {
        class: nt(["inbox", { reading: a.value }])
      }, [
        v("aside", null, [
          (u(!0), m(D, null, oe(l.value, (O) => {
            var ce;
            return u(), m("button", {
              type: "button",
              key: O.id,
              disabled: o.value,
              onClick: (Me) => pe(O),
              "aria-pressed": ((ce = a.value) == null ? void 0 : ce.ticket.id) === O.id
            }, [
              v("span", Kv, f((O.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, f(O.ownerName || O.subject), 1),
                v("small", null, f(O.lastText || O.subject), 1)
              ]),
              v("span", {
                class: nt(["priority", O.priority])
              }, [
                Y(f(U(O.priority)), 1),
                O.unread ? (u(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + f(O.unread.toLocaleString(e.t("fa", "en"))), 9, Jv)) : P("", !0)
              ], 2)
            ], 8, Wv);
          }), 128)),
          v("div", {
            ref_key: "sentinel",
            ref: c
          }, [
            r.value ? (u(), m("button", {
              key: 0,
              disabled: d.value,
              onClick: me
            }, f(e.t("بیشتر", "More")), 9, Gv)) : P("", !0)
          ], 512),
          l.value.length ? P("", !0) : (u(), m("p", Xv, f(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        a.value ? (u(), m("section", Yv, [
          v("div", Qv, [
            v("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: C[0] || (C[0] = (O) => {
                a.value = null, dt(H) ? H.value++ : H++;
              })
            }, [
              N(We, { name: "chevron-left" })
            ], 8, Zv),
            v("span", _v, f((a.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            v("strong", null, [
              Y(f(a.value.ticket.ownerName), 1),
              v("small", null, f(a.value.ticket.subject), 1)
            ]),
            v("span", {
              class: nt(["priority", a.value.ticket.priority])
            }, f(U(a.value.ticket.priority)), 3),
            e.write && a.value.ticket.status !== "Closed" ? (u(), m("button", {
              key: 0,
              disabled: o.value,
              "data-routing": "",
              "aria-expanded": !!B.value,
              onClick: F
            }, f(a.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, em)) : P("", !0),
            e.write ? (u(), m("button", {
              key: 1,
              disabled: o.value,
              onClick: C[1] || (C[1] = (O) => S(["Closed", "Resolved"].includes(a.value.ticket.status) ? "reopen" : "close"))
            }, f(["Closed", "Resolved"].includes(a.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, tm)) : P("", !0),
            B.value && e.write ? (u(), m("div", lm, [
              L.value.length ? (u(), m("div", am, [
                v("label", null, [
                  Y(f(e.t("مسئول جدید", "New assignee")), 1),
                  N(Xe, null, {
                    default: re(() => [
                      we(v("select", {
                        "onUpdate:modelValue": C[2] || (C[2] = (O) => W.value = O),
                        name: "assigneeId"
                      }, [
                        v("option", nm, f(e.t("انتخاب همکار", "Select staff")), 1),
                        (u(!0), m(D, null, oe(L.value, (O) => (u(), m("option", {
                          key: O.id,
                          value: O.id
                        }, f(O.label), 9, im))), 128))
                      ], 512), [
                        [tt, W.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                v("button", {
                  "data-delegate": "",
                  disabled: o.value || !W.value || W.value === a.value.ticket.assigneeId,
                  onClick: C[3] || (C[3] = (O) => S("assign", W.value))
                }, f(e.t("واگذاری", "Assign")), 9, sm)
              ])) : P("", !0),
              a.value.ticket.status !== "Resolved" ? (u(), m("button", {
                key: 1,
                disabled: o.value,
                "data-resolve": "",
                onClick: C[4] || (C[4] = (O) => S("resolve"))
              }, f(e.t("حل شد", "Resolve")), 9, om)) : P("", !0),
              v("button", {
                disabled: o.value,
                "data-assign": "",
                onClick: C[5] || (C[5] = (O) => S(a.value.ticket.assigneeId ? "release" : "assign"))
              }, f(a.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, um),
              v("label", null, [
                Y(f(e.t("دسته", "Category")), 1),
                N(Xe, null, {
                  default: re(() => [
                    we(v("select", {
                      name: "category",
                      "onUpdate:modelValue": C[6] || (C[6] = (O) => B.value.category = O)
                    }, [
                      (u(), m(D, null, oe(z, (O, ce) => v("option", { value: ce }, f(e.t(O, ce)), 9, rm)), 64))
                    ], 512), [
                      [tt, B.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("label", null, [
                Y(f(e.t("اولویت", "Priority")), 1),
                N(Xe, null, {
                  default: re(() => [
                    we(v("select", {
                      name: "priority",
                      "onUpdate:modelValue": C[7] || (C[7] = (O) => B.value.priority = O)
                    }, [
                      (u(), m(D, null, oe(["Low", "Normal", "High", "Urgent"], (O) => v("option", { value: O }, f(U(O)), 9, dm)), 64))
                    ], 512), [
                      [tt, B.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("button", {
                disabled: o.value,
                "data-triage": "",
                onClick: C[8] || (C[8] = (O) => S("triage"))
              }, f(e.t("ذخیره", "Save")), 9, cm)
            ])) : P("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (u(!0), m(D, null, oe(a.value.messages, (O) => (u(), m("article", {
              key: O.id,
              class: nt({ out: O.author === "Support", note: O.isInternal })
            }, [
              v("b", null, f(O.authorName) + " " + f(O.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", fm, f(O.text), 1),
              (u(!0), m(D, null, oe(K(Io)(O), (ce, Me) => (u(), m("a", {
                key: ce,
                href: I("download", a.value.ticket.id) + "&file=" + encodeURIComponent(ce.slice(6)),
                download: ""
              }, f(e.t("دریافت پیوست", "Download")) + " " + f((Me + 1).toLocaleString(e.t("fa", "en"))), 9, vm))), 128)),
              v("time", {
                datetime: O.postedAtUtc
              }, [
                Y(f(R(O.postedAtUtc)), 1),
                O.author === "Support" && !O.isInternal ? (u(), m("span", hm, " · " + f(O.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : P("", !0)
              ], 8, mm)
            ], 2))), 128))
          ], 512),
          b.value ? (u(), m("progress", {
            key: 0,
            value: b.value.n,
            max: b.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, pm)) : P("", !0),
          g.value ? (u(), m("div", ym, [
            v("span", null, f(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + f(g.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("پیوست", "files")), 1),
            v("button", {
              disabled: o.value,
              onClick: w
            }, f(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, gm),
            v("button", {
              disabled: o.value,
              onClick: x
            }, f(e.t("حذف پیش‌نویس", "Discard draft")), 9, bm)
          ])) : e.write && a.value.ticket.status !== "Closed" ? (u(), he(Bv, {
            key: 2,
            modelValue: n.value,
            "onUpdate:modelValue": C[9] || (C[9] = (O) => n.value = O),
            files: i.value,
            "onUpdate:files": C[10] || (C[10] = (O) => i.value = O),
            busy: o.value,
            t: e.t,
            onSend: C[11] || (C[11] = (O) => S("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : P("", !0)
        ])) : (u(), m("p", km, f(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, Cm = /* @__PURE__ */ zv(wm, [["__scopeId", "data-v-4c279c77"]]), $m = ["title", "aria-label"], Pt = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (u(), m("button", {
      type: "button",
      class: nt(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      N(We, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, $m));
  }
}, Sm = { class: "ck-choice" }, xm = ["value"], Vm = ["aria-checked", "indeterminate", "role"], ol = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = ft(e, "modelValue");
    return (l, a) => (u(), m("label", Sm, [
      e.kind === "radio" ? we((u(), m("input", il({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": a[0] || (a[0] = (n) => t.value = n),
        value: e.option
      }, l.$attrs), null, 16, xm)), [
        [ko, t.value]
      ]) : we((u(), m("input", il({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": a[1] || (a[1] = (n) => t.value = n),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Vm)), [
        [Ma, t.value]
      ]),
      gt(l.$slots, "default")
    ]));
  }
}), Ml = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, a = t, n = T(!1), i = T(!1);
    let s;
    function o() {
      clearTimeout(s), n.value = i.value = !1, a("dismiss");
    }
    return ze(() => [l.message, l.duration, l.tone, n.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !n.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), _n(() => clearTimeout(s)), (d, r) => e.message ? (u(), he(K(kl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: r[0] || (r[0] = (c) => n.value = !0),
      onMouseleave: r[1] || (r[1] = (c) => n.value = !1),
      onFocusin: r[2] || (r[2] = (c) => i.value = !0),
      onFocusout: r[3] || (r[3] = (c) => i.value = !1),
      onKeydown: Zt(o, ["esc"])
    }, {
      default: re(() => [
        Y(f(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : P("", !0);
  }
};
async function Nn(e, t) {
  const l = [];
  for (let a = 1; ; a++) {
    const n = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + a, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!n.ok) throw Error();
    const i = await n.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function Zi(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const Im = { class: "contacts" }, Pm = { class: "op-actions" }, Tm = { class: "place-actions" }, Um = { class: "op-fields" }, Am = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, a = T(""), n = T(null), i = T([]), s = T(!1), o = T(""), d = T(""), r = ae(() => a.value === "Phone"), c = ae(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = ae(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), p = ae(() => h.value.map((x) => ({ key: x, label: Vt(x, e.t), width: x === "address" ? 280 : 155, format: (k) => typeof k == "boolean" ? k ? e.t("بله", "Yes") : e.t("خیر", "No") : k })));
    function g(x) {
      a.value = x, n.value = null, o.value = d.value = "";
    }
    async function b(x = {}) {
      var k, U;
      if (o.value = d.value = "", n.value = { ...x, cityId: (k = x.city) == null ? void 0 : k.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await Nn("City")).map((R) => {
            var I, M, q;
            return { value: R.id, label: [R.name, (I = R.province) == null ? void 0 : I.name, (q = (M = R.province) == null ? void 0 : M.country) == null ? void 0 : q.name].filter(Boolean).join(" · ") };
          }), (U = x.city) != null && U.id && !i.value.some((R) => R.value === x.city.id) && i.value.push({ value: x.city.id, label: x.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function w(x, k = !1) {
      if (!e.write || s.value || !x || k && !await Ft(e.t("حذف شود؟ ", "Delete? ") + (x.number || x.title || x.address))) return;
      const U = { customerId: e.customer.id };
      for (const R of h.value) U[R] = x[R];
      r.value || (U.cityId = x.cityId), s.value = !0;
      try {
        await He("/v1/api/" + a.value + (x.id ? "/" + x.id : ""), k ? "delete" : x.id ? "put" : "post", k ? void 0 : Na(U)), n.value = null, o.value = "", d.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (R) {
        o.value = R.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (x, k) => (u(), m("div", Im, [
      v("div", Pm, [
        N(et, {
          disabled: s.value,
          variant: "outline",
          onClick: k[0] || (k[0] = (U) => g("Phone"))
        }, {
          default: re(() => {
            var U;
            return [
              Y(f(e.t("تلفن‌ها", "Phones")) + " (" + f(((U = e.customer.phones) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        N(et, {
          disabled: s.value,
          variant: "outline",
          onClick: k[1] || (k[1] = (U) => g("Address"))
        }, {
          default: re(() => {
            var U;
            return [
              Y(f(e.t("نشانی‌ها", "Addresses")) + " (" + f(((U = e.customer.addresses) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      n.value ? P("", !0) : (u(), he(Ml, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: k[2] || (k[2] = (U) => o.value = "")
      }, null, 8, ["message"])),
      N(Ml, {
        message: d.value,
        tone: "success",
        duration: 5e3,
        onDismiss: k[3] || (k[3] = (U) => d.value = "")
      }, null, 8, ["message"]),
      a.value && (!n.value || r.value) ? (u(), he(Dl, {
        key: a.value,
        title: c.value,
        columns: p.value,
        rows: (r.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: re(() => [
          e.write ? (u(), he(et, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: k[4] || (k[4] = (U) => b())
          }, {
            default: re(() => [
              Y(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : P("", !0)
        ]),
        actions: re(({ row: U }) => [
          v("div", Tm, [
            N(Pt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (R) => b(U)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(Pt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (R) => w(U, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : P("", !0),
      n.value ? (u(), he(Gs(r.value ? _t : "div"), il({ key: 2 }, r.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": k[18] || (k[18] = (U) => {
          n.value = null, o.value = "";
        })
      }), {
        default: re(() => [
          v("form", {
            onSubmit: k[17] || (k[17] = Oe((U) => w(n.value), ["prevent"]))
          }, [
            o.value ? (u(), he(K(kl), {
              key: 0,
              tone: "danger"
            }, {
              default: re(() => [
                Y(f(o.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            v("div", Um, [
              r.value ? (u(), m(D, { key: 0 }, [
                N(Ye, {
                  modelValue: n.value.number,
                  "onUpdate:modelValue": k[5] || (k[5] = (U) => n.value.number = U),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                N(Ye, {
                  modelValue: n.value.type,
                  "onUpdate:modelValue": k[6] || (k[6] = (U) => n.value.type = U),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                N(ol, {
                  modelValue: n.value.isPrimary,
                  "onUpdate:modelValue": k[7] || (k[7] = (U) => n.value.isPrimary = U)
                }, {
                  default: re(() => [
                    Y(f(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (u(), m(D, { key: 1 }, [
                N(Ye, {
                  modelValue: n.value.title,
                  "onUpdate:modelValue": k[8] || (k[8] = (U) => n.value.title = U),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                N(Dt, {
                  modelValue: n.value.cityId,
                  "onUpdate:modelValue": k[9] || (k[9] = (U) => n.value.cityId = U),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                N(Ye, {
                  modelValue: n.value.address,
                  "onUpdate:modelValue": k[10] || (k[10] = (U) => n.value.address = U),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                N(Ye, {
                  modelValue: n.value.postalCode,
                  "onUpdate:modelValue": k[11] || (k[11] = (U) => n.value.postalCode = U),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                N(Ye, {
                  modelValue: n.value.latitude,
                  "onUpdate:modelValue": k[12] || (k[12] = (U) => n.value.latitude = U),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                N(Ye, {
                  modelValue: n.value.longitude,
                  "onUpdate:modelValue": k[13] || (k[13] = (U) => n.value.longitude = U),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                N(ol, {
                  modelValue: n.value.isMain,
                  "onUpdate:modelValue": k[14] || (k[14] = (U) => n.value.isMain = U)
                }, {
                  default: re(() => [
                    Y(f(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              N(Ye, {
                modelValue: n.value.description,
                "onUpdate:modelValue": k[15] || (k[15] = (U) => n.value.description = U),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            N(et, {
              type: "submit",
              busy: s.value
            }, {
              default: re(() => [
                Y(f(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            N(et, {
              variant: "outline",
              disabled: s.value,
              onClick: k[16] || (k[16] = (U) => {
                n.value = null, o.value = "";
              })
            }, {
              default: re(() => [
                Y(f(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : P("", !0)
    ]));
  }
}, Em = ["multiple", "accept", "disabled"], Om = ["disabled"], Rm = {
  key: 0,
  class: "queued-files"
}, Mm = ["disabled", "onClick", "aria-label"], Nm = ["aria-label", "disabled"], jm = {
  key: 2,
  role: "alert"
}, ui = {
  __name: "DropFile",
  props: /* @__PURE__ */ ot({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ft(e, "modelValue"), a = T(), n = T(!1), i = T(""), s = document.documentElement.lang === "fa";
    function o(d) {
      if (i.value = "", t.max === 1 && (l.value = null), !(d != null && d.length)) return;
      if (t.max > 1) {
        const c = [...l.value || [], ...d];
        c.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : c.some((h) => !h.size || h.size > (t.limit || (h.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = c, a.value.value = "";
        return;
      }
      const r = d[0];
      d.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((c) => c.startsWith(".") ? r.name.toLowerCase().endsWith(c) : c === r.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : r.size > (t.limit || (r.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = r, a.value.value = "";
    }
    return (d, r) => {
      var c;
      return u(), m("div", {
        class: nt(["drop-file", { over: n.value }]),
        onDragover: r[3] || (r[3] = Oe((h) => n.value = !e.disabled, ["prevent"])),
        onDragleave: r[4] || (r[4] = (h) => n.value = !1),
        onDrop: r[5] || (r[5] = Oe((h) => {
          n.value = !1, e.disabled || o(h.dataTransfer.files);
        }, ["prevent"]))
      }, [
        v("input", {
          hidden: "",
          ref_key: "input",
          ref: a,
          type: "file",
          multiple: e.max > 1,
          accept: e.accept,
          disabled: e.disabled,
          onChange: r[0] || (r[0] = (h) => o(h.target.files))
        }, null, 40, Em),
        v("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: r[1] || (r[1] = (h) => a.value.click())
        }, [
          r[6] || (r[6] = gr('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          v("span", null, [
            v("strong", null, f(e.max === 1 && l.value ? l.value.name : e.label), 1),
            v("small", null, f(e.max === 1 && l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, Om),
        e.max > 1 && ((c = l.value) != null && c.length) ? (u(), m("div", Rm, [
          (u(!0), m(D, null, oe(l.value, (h, p) => (u(), m("button", {
            key: p,
            type: "button",
            disabled: e.disabled,
            onClick: (g) => l.value = l.value.filter((b, w) => w !== p),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, f(h.name), 1),
            N(We, { name: "trash" })
          ], 8, Mm))), 128))
        ])) : P("", !0),
        e.max === 1 && l.value ? (u(), m("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: r[2] || (r[2] = (h) => l.value = null)
        }, [
          N(We, { name: "trash" })
        ], 8, Nm)) : P("", !0),
        i.value ? (u(), m("small", jm, f(i.value), 1)) : P("", !0)
      ], 34);
    };
  }
}, qm = { class: "operation-date" }, Dm = ["aria-label", "value", "disabled", "required"], Lm = ["name", "value"], Fm = {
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
    const t = e, l = ft(e, "modelValue"), a = T(""), n = T("");
    ze(
      l,
      (s) => {
        if (!s || !t.withTime) {
          a.value = s || "", n.value = "";
          return;
        }
        const o = new Date(s);
        if (!Number.isFinite(o.getTime())) return;
        const d = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        a.value = d.slice(0, 10), n.value = d.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(s, o) {
      a.value = s, n.value = s ? o : "", l.value = t.withTime && s ? (/* @__PURE__ */ new Date(s + "T" + (o || "00:00"))).toISOString() : s;
    }
    return (s, o) => (u(), m("div", qm, [
      N(ja, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": a.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => i(d, n.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (u(), m("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: n.value,
        disabled: !a.value,
        required: !!a.value,
        onChange: o[1] || (o[1] = (d) => i(a.value, d.target.value))
      }, null, 40, Dm)) : P("", !0),
      v("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, Lm)
    ]));
  }
}, Bm = {
  key: 0,
  class: "wide"
}, zm = ["checked", "onChange"], Hm = ["disabled", "onClick"], Wm = ["disabled"], Km = {
  key: 1,
  class: "wide"
}, Jm = {
  key: 1,
  class: "op-fields"
}, Gm = { key: 5 }, Xm = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, Ym = ["name", "required"], Qm = ["value"], Zm = ["name", "required"], _m = { value: !0 }, eh = { value: !1 }, th = ["name", "minlength", "maxlength", "required"], lh = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], pn = {
  __name: "OpField",
  props: /* @__PURE__ */ ot(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var r, c;
    const t = e, l = new Set((c = (r = document.querySelector("#app")) == null ? void 0 : r.dataset.pages) == null ? void 0 : c.split(/\s+/)), a = ae(() => {
      var w;
      if (i.value.type !== "string") return;
      const h = (w = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : w[1], p = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), g = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : p && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : p && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], b = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[g] || "inventory";
      return l.has(b) ? g : void 0;
    }), n = ft(e, "modelValue"), i = ae(() => An(t.doc, t.schema) || {}), s = ae(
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
      n.value = [
        ...n.value || [],
        ((h = An(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, p) => {
      var b, w;
      const g = Ks("OpField", !0);
      return i.value.type === "array" ? (u(), m("fieldset", Bm, [
        v("legend", null, f(K(Vt)(e.field, e.t)), 1),
        (b = i.value.items) != null && b.enum ? (u(!0), m(D, { key: 0 }, oe(i.value.items.enum, (x) => {
          var k;
          return u(), m("label", {
            key: x,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (k = n.value) == null ? void 0 : k.includes(x),
              onChange: (U) => n.value = U.target.checked ? [...n.value || [], x] : n.value.filter((R) => R !== x)
            }, null, 40, zm),
            Y(f(x), 1)
          ]);
        }), 128)) : (u(), m(D, { key: 1 }, [
          (u(!0), m(D, null, oe(n.value, (x, k) => (u(), m("fieldset", {
            class: "nested-row",
            key: k
          }, [
            v("legend", null, f(e.t("ردیف", "Row")) + " " + f((k + 1).toLocaleString(e.t("fa", "en"))), 1),
            N(g, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: n.value[k],
              "onUpdate:modelValue": (U) => n.value[k] = U,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            v("button", {
              type: "button",
              class: "link",
              disabled: n.value.length <= (i.value.minItems || 0),
              onClick: (U) => n.value.splice(k, 1)
            }, f(e.t("حذف ردیف", "Remove row")), 9, Hm)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: ((w = n.value) == null ? void 0 : w.length) >= i.value.maxItems,
            onClick: d
          }, f(e.t("افزودن ردیف", "Add row")), 9, Wm)
        ], 64))
      ])) : i.value.properties ? (u(), m("fieldset", Km, [
        v("legend", null, f(K(Vt)(e.field, e.t)), 1),
        n.value ? (u(), m("div", Jm, [
          (u(!0), m(D, null, oe(i.value.properties, (x, k) => {
            var U;
            return u(), he(g, {
              key: k,
              field: k,
              customer: i.value.properties.customerId ? n.value.customerId || "" : void 0,
              schema: x,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (U = i.value.required) == null ? void 0 : U.includes(k),
              modelValue: n.value[k],
              "onUpdate:modelValue": (R) => n.value[k] = R
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (u(), m("button", {
          key: 0,
          type: "button",
          onClick: p[0] || (p[0] = (x) => n.value = {})
        }, f(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && K(l).has("customers") && e.customer !== void 0 ? (u(), he(To, {
        key: 2,
        modelValue: n.value,
        "onUpdate:modelValue": p[1] || (p[1] = (x) => n.value = x),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : a.value ? (u(), he($a, {
        field: e.field,
        key: a.value,
        kind: a.value,
        label: K(Vt)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: n.value,
        "onUpdate:modelValue": p[2] || (p[2] = (x) => n.value = x)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (u(), he(Fm, {
        key: 4,
        modelValue: n.value,
        "onUpdate:modelValue": p[3] || (p[3] = (x) => n.value = x),
        field: e.field,
        label: K(Vt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (u(), m("label", Gm, [
        v("span", null, [
          Y(f(K(Vt)(e.field, e.t)), 1),
          e.required ? (u(), m("b", Xm, " *")) : P("", !0)
        ]),
        s.value ? (u(), he(Xe, { key: 0 }, {
          default: re(() => [
            we(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[4] || (p[4] = (x) => n.value = x),
              required: e.required
            }, [
              p[8] || (p[8] = v("option", { value: "" }, "—", -1)),
              (u(!0), m(D, null, oe(s.value, (x) => (u(), m("option", { value: x }, f(e.t(o[x] || x, x)), 9, Qm))), 256))
            ], 8, Ym), [
              [tt, n.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (u(), he(Xe, { key: 1 }, {
          default: re(() => [
            we(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[5] || (p[5] = (x) => n.value = x),
              required: e.required
            }, [
              p[9] || (p[9] = v("option", { value: "" }, "—", -1)),
              v("option", _m, f(e.t("بله", "Yes")), 1),
              v("option", eh, f(e.t("خیر", "No")), 1)
            ], 8, Zm), [
              [tt, n.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? we((u(), m("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": p[6] || (p[6] = (x) => n.value = x),
          required: e.required
        }, null, 8, th)), [
          [De, n.value]
        ]) : we((u(), m("input", {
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
          "onUpdate:modelValue": p[7] || (p[7] = (x) => n.value = x)
        }, null, 8, lh)), [
          [Co, n.value]
        ])
      ]));
    };
  }
}, ah = {
  key: 0,
  role: "alert"
}, nh = {
  key: 1,
  class: "team"
}, ih = { class: "op-actions" }, sh = ["disabled"], oh = { class: "op-fields" }, uh = ["disabled"], rh = ["required"], dh = ["value"], ch = ["disabled"], fh = { key: 2 }, vh = { key: 3 }, mh = ["onClick"], hh = ["disabled", "onClick"], ph = { key: 4 }, yh = { class: "op-actions" }, gh = ["onClick"], bh = { key: 5 }, kh = { class: "op-actions" }, _i = "/admin/api/team", wh = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = T(), l = T(), a = T(), n = T(""), i = T(""), s = T(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await He(_i, "post", h), l.value = a.value = null, n.value = "", t.value = await He(_i);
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
      a.value = { ...h }, n.value = "", l.value = null;
    }
    async function r(h) {
      await Ft(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: h, remove: !0 });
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
    return St(() => o()), (h, p) => {
      var g;
      return u(), m(D, null, [
        i.value ? (u(), m("p", ah, f(i.value), 1)) : P("", !0),
        t.value ? (u(), m("div", nh, [
          v("p", null, f(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", ih, [
            v("button", {
              onClick: p[0] || (p[0] = (b) => {
                l.value = { name: "", scopes: [] }, a.value = null, n.value = "";
              })
            }, [
              N(We, {
                name: "plus",
                size: 16
              }),
              Y(f(e.t("نقش جدید", "New role")), 1)
            ]),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: p[1] || (p[1] = (b) => d({ email: "", roleId: "", active: !0 }))
            }, [
              N(We, {
                name: "plus",
                size: 16
              }),
              Y(f(e.t("همکار جدید", "Add staff")), 1)
            ], 8, sh)
          ]),
          l.value ? (u(), m("form", {
            key: 0,
            onSubmit: p[5] || (p[5] = Oe((b) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              Y(f(e.t("نام نقش", "Role name")), 1),
              we(v("input", {
                required: "",
                "onUpdate:modelValue": p[2] || (p[2] = (b) => l.value.name = b),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  De,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", oh, [
              (u(!0), m(D, null, oe(t.value.available, (b) => (u(), he(ol, {
                class: "check",
                key: b,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": p[3] || (p[3] = (w) => l.value.scopes = w),
                value: b
              }, {
                default: re(() => [
                  Y(f(e.t(
                    (b.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[b.split(".")[0]] || b),
                    b
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (u(!0), m(D, null, oe(l.value.scopes.filter((b) => !t.value.available.includes(b)), (b) => (u(), m("small", null, f(b) + " · " + f(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              N(We, {
                name: "badge-check",
                size: 16
              }),
              Y(f(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, uh),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[4] || (p[4] = (b) => l.value = null)
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          a.value ? (u(), m("form", {
            key: 1,
            onSubmit: p[11] || (p[11] = Oe((b) => o({ member: a.value, password: n.value }), ["prevent"]))
          }, [
            v("label", null, [
              Y(f(e.t("ایمیل همکار", "Staff email")), 1),
              we(v("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": p[6] || (p[6] = (b) => a.value.email = b)
              }, null, 512), [
                [
                  De,
                  a.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("label", null, [
              Y(f(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              we(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !a.value.id,
                "onUpdate:modelValue": p[7] || (p[7] = (b) => n.value = b)
              }, null, 8, rh), [
                [De, n.value]
              ])
            ]),
            v("label", null, [
              Y(f(e.t("نقش", "Role")), 1),
              N(Xe, null, {
                default: re(() => [
                  we(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": p[8] || (p[8] = (b) => a.value.roleId = b),
                    required: ""
                  }, [
                    p[12] || (p[12] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(D, null, oe(t.value.roles, (b) => (u(), m("option", {
                      value: b.id
                    }, f(b.name), 9, dh))), 256))
                  ], 512), [
                    [tt, a.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            N(ol, {
              kind: "switch",
              modelValue: a.value.active,
              "onUpdate:modelValue": p[9] || (p[9] = (b) => a.value.active = b)
            }, {
              default: re(() => [
                Y(f(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, [
              N(We, {
                name: "badge-check",
                size: 16
              }),
              Y(f(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, ch),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[10] || (p[10] = (b) => {
                a.value = null, n.value = "";
              })
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          !t.value.roles.length && !l.value ? (u(), m("p", fh, f(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : P("", !0),
          t.value.roles.length ? (u(), m("h3", vh, f(e.t("نقش‌ها", "Roles")), 1)) : P("", !0),
          (u(!0), m(D, null, oe(t.value.roles, (b) => (u(), m("div", {
            key: b.id,
            class: "op-actions"
          }, [
            v("strong", null, f(b.name), 1),
            v("button", {
              class: "link",
              onClick: (w) => {
                l.value = { ...b, scopes: [...b.scopes] }, a.value = null, n.value = "";
              }
            }, [
              N(We, {
                name: "pencil",
                size: 16
              }),
              Y(f(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, mh),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((w) => w.roleId === b.id),
              onClick: (w) => r(b)
            }, [
              N(We, {
                name: "trash",
                size: 16
              }),
              Y(f(e.t("حذف نقش", "Remove role")), 1)
            ], 8, hh)
          ]))), 128)),
          t.value.members.length ? (u(), m("h3", ph, f(e.t("همکاران", "Staff")), 1)) : P("", !0),
          (u(!0), m(D, null, oe(t.value.members, (b) => {
            var w;
            return u(), m("div", yh, [
              v("bdi", null, f(b.email), 1),
              Y(f((w = t.value.roles.find((x) => x.id === b.roleId)) == null ? void 0 : w.name) + " · " + f(b.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (x) => d(b)
              }, [
                N(We, {
                  name: "pencil",
                  size: 16
                }),
                Y(f(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, gh)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (u(), m("details", bh, [
            v("summary", null, f(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (u(!0), m(D, null, oe(t.value.events, (b) => {
              var w;
              return u(), m("div", kh, [
                v("time", null, f(new Date(b.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, f(b.actor === "owner" ? e.t("مالک", "Owner") : ((w = t.value.members.find((x) => x.id === b.actor)) == null ? void 0 : w.email) || b.actor), 1),
                v("bdi", null, f(b.operation), 1),
                v("strong", null, f(b.status), 1)
              ]);
            }), 256))
          ])) : P("", !0)
        ])) : P("", !0)
      ], 64);
    };
  }
}, Ch = ["id"], $h = { key: 0 }, Sh = {
  key: 1,
  class: "session-bar"
}, xh = {
  key: 0,
  class: "resource-bar"
}, Vh = ["disabled", "aria-label"], Ih = { value: "" }, Ph = { value: "wallet" }, Th = { value: "checkout" }, Uh = {
  key: 1,
  class: "resource-bar"
}, Ah = ["value", "disabled", "aria-label"], Eh = ["value"], Oh = { class: "op-actions" }, Rh = ["aria-expanded"], Mh = ["data-method"], Nh = { class: "action-heading" }, jh = { key: 0 }, qh = ["value", "disabled"], Dh = ["value"], Lh = ["disabled"], Fh = {
  key: 0,
  class: "wide"
}, Bh = {
  key: 1,
  class: "wide",
  role: "status"
}, zh = { key: 0 }, Hh = { key: 0 }, Wh = { key: 0 }, Kh = {
  key: 4,
  class: "dt server-footer"
}, Jh = { class: "dt-foot" }, Gh = {
  key: 0,
  class: "page-size"
}, Xh = ["disabled"], Yh = ["value"], Qh = { "aria-live": "polite" }, Zh = {
  key: 4,
  class: "op-actions"
}, _h = ["onClick"], ep = {
  key: 5,
  role: "status"
}, tp = ["href"], lp = {
  key: 11,
  role: "note"
}, ap = {
  key: 12,
  class: "op-actions"
}, np = ["data-action", "disabled", "onClick"], yn = "/v1/api/Receipt/BasedOnInvoice", ip = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var X;
    const t = e, l = t.t, a = Sl(), n = Sl([]), i = T(""), s = T({}), o = T({}), d = Sl(), r = Sl(), c = T(!1), h = T(""), p = T(""), g = T(!1), b = T(), w = T(), x = T(), k = document.querySelector("#app").dataset.grants.split(" "), U = k.includes("owner"), R = U || k.includes(t.module + ".write"), I = ae(() => n.value.find((y) => y.key === i.value)), M = new Set((X = document.querySelector("#app").dataset.pages) == null ? void 0 : X.split(/\s+/)), q = ae(() => {
      var y;
      return ((y = I.value) == null ? void 0 : y.path) === "/v1/api/Order/WalletTopUps";
    }), G = ae(() => {
      var y;
      return ((y = I.value) == null ? void 0 : y.key) === "post /v1/api/Invoice" && M.has("customers") && M.has("inventory");
    }), H = T(!1), se = T(!1), me = ae(() => n.value.find((y) => y.path === t.home && y.method === "get") || n.value.find((y) => y.method === "get")), pe = ae(() => n.value.filter((y) => y.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(y.path))), B = ae(() => n.value.filter((y) => y.method === "get" && (t.module === "referral" ? y.path.endsWith("/search") : y.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(y.resource)))), L = ae(() => B.value.includes(I.value)), W = T(), F = ae(() => {
      var y;
      return ((y = I.value) == null ? void 0 : y.path) === "/v1/api/Receipt" && I.value.method === "post";
    }), z = ae(() => {
      var y, E;
      return ((y = I.value) == null ? void 0 : y.path) === yn && ((E = W.value) == null ? void 0 : E.id);
    }), be = ae(() => {
      var y, E;
      return Number(((y = o.value) == null ? void 0 : y.discount) || 0) + (((E = o.value) == null ? void 0 : E.drafts) || []).reduce((ie, ke) => ie + Number(ke.amount || 0), 0);
    }), S = ae(() => {
      var y;
      return (z.value || F.value) && (!((y = o.value.drafts) != null && y.length) || o.value.drafts.some((E) => {
        var ie, ke;
        return !((ie = E.number) != null && ie.trim()) || !((ke = E.bankAccountId) != null && ke.trim()) || !E.date || !(E.amount > 0);
      }) || !o.value.date || z.value && be.value !== Number(W.value.netPrice) || F.value && !o.value.customerId && !o.value.phoneNumber);
    }), V = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function C(y) {
      var ke, ve;
      const E = (ke = I.value) == null ? void 0 : ke.path;
      if (!E || I.value.method !== "get") return;
      const ie = ((ve = V[E]) == null ? void 0 : ve[y]) || (L.value && E.endsWith("/Paged") ? E.replace("/Paged", y === "put" ? "/{id}" : "") : null);
      return n.value.find((Fe) => Fe.method === y && Fe.path === ie);
    }
    const O = ae(() => C("put")), ce = ae(() => C("post"));
    function Me(y) {
      const E = B.value.find((ie) => ie.key === y);
      !E || c.value || (H.value = !1, Te.value = void 0, ue(E), Ue());
    }
    function Le(y, E) {
      Ve();
      const ie = Object.values(y.schema.properties || {});
      se.value = y.method !== "get" && !y.binary && y.schema.type !== "array" && ie.length + y.params.length <= 5 && !ie.some((ke) => ke.$ref || ["object", "array"].includes(ke.type)), ue(y, E);
    }
    const Te = T();
    function Ve() {
      var y;
      j.value && ((y = I.value) == null ? void 0 : y.method) === "get" && (Te.value = { key: i.value, params: { ...s.value } });
    }
    async function Be() {
      const y = J.value;
      try {
        const E = await He("/v1/api/Customer/" + encodeURIComponent(y.id));
        if (J.value !== y) return;
        r.value ? r.value = E : d.value = E;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function Ze() {
      if (c.value) return;
      se.value = H.value = !1;
      const y = Te.value;
      Te.value = void 0, y ? (ue(n.value.find((E) => E.key === y.key)), s.value = y.params, Ue()) : me.value && (ue(me.value), Ue());
    }
    const ye = ae(() => {
      var ve, Fe;
      const y = J.value;
      if (!y) return [];
      const E = y.orderId || (t.module === "order" ? y.id : null), ie = y.invoiceId || (t.module === "invoice" ? y.id : null), ke = y.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          E,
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
          ie,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          E,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((Fe = (ve = I.value) == null ? void 0 : ve.resource) != null && Fe.endsWith("Customer")) ? y.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([at, , , je]) => je && at !== t.anchor && document.getElementById(at));
    });
    let Q;
    function ee([y, E, ie, ke]) {
      const ve = document.getElementById(y);
      ve && (location.hash && (location.hash = y), ve.dispatchEvent(
        new CustomEvent("record", { detail: { path: E, key: ie, value: ke } })
      ), ve.scrollIntoView({ block: "start" }));
    }
    function $() {
      if (!Q || c.value) return;
      const { path: y, key: E, value: ie } = Q;
      Q = null;
      const ke = n.value.find((ve) => ve.method === "get" && ve.path === y);
      ke && (ue(ke), s.value[E] = ie, Ue());
    }
    function A(y) {
      c.value || (Q = y.detail, x.value.open ? $() : x.value.open = !0);
    }
    St(() => x.value.addEventListener("record", A)), Bt(() => {
      Q = null;
    });
    const j = ae(() => {
      const y = d.value;
      return Array.isArray(y) ? y : Array.isArray(y == null ? void 0 : y.items) && !y.id && !y.ticket ? y.items : Array.isArray(y == null ? void 0 : y.keys) ? y.keys : null;
    }), le = T({}), Z = ae(
      () => {
        var y;
        return ((y = j.value) == null ? void 0 : y.map((E, ie) => ({
          ...E,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((ke) => {
            var ve, Fe;
            return ((ve = E[ke]) == null ? void 0 : ve.title) || ((Fe = E[ke]) == null ? void 0 : Fe.name);
          }).map((ke) => [ke, E[ke].title || E[ke].name])),
          ...t.module === "referral" && E.typeId ? { referralType: le.value[E.typeId] || "—" } : {},
          _idx: ie
        }))) || [];
      }
    ), _ = ae(() => {
      const y = Array.from(new Set(Z.value.flatMap((ie) => Object.keys(ie)))).filter(
        (ie) => ie !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(ie) || ie === "id")) && Z.value.some((ke) => ke[ie] != null && typeof ke[ie] != "object")
      ), E = [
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
      return [...new Set(E.concat(y))].filter((ie) => y.includes(ie)).map((ie) => {
        var ke;
        return {
          key: ie,
          label: Vt(ie, l),
          width: 150,
          type: typeof ((ke = Z.value.find((ve) => ve[ie] != null)) == null ? void 0 : ke[ie]) == "number" ? "number" : "text",
          format: (ve) => ve == null || ve === "" ? "—" : t.module === "licensing" && ie === "status" ? l({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[ve] || ve, ve) : t.module === "payment" && ie === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[ve] || ve : t.module === "payment" && ie === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][ve] || ve : ie === "customerType" && [1, 2].includes(Number(ve)) ? Number(ve) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof ve == "boolean" ? ve ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(ie) && typeof ve == "string" && Number.isFinite(Date.parse(ve)) ? new Date(ve).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && ie === "status" && ["settled", "accrued", "cancelled"].includes(ve) ? l({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[ve], ve) : t.module === "referral" && ie === "status" && [1, 2].includes(ve) ? ve === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : ve
        };
      });
    }), de = ae(() => {
      var y, E, ie;
      return ((ie = (E = (y = a.value) == null ? void 0 : y.servers) == null ? void 0 : E[0]) == null ? void 0 : ie.url) || "";
    }), fe = ae(
      () => n.value.filter(
        (y) => {
          var E, ie, ke, ve, Fe, at, je, Ee, st, Et;
          return y.path === yn && ((E = I.value) == null ? void 0 : E.resource) === "Invoice" && I.value.method === "get" && ((ie = J.value) == null ? void 0 : ie.id) && !J.value.isPaid && J.value.netPrice > 0 || y.resource === ((ke = I.value) == null ? void 0 : ke.resource) && y !== I.value && (y.path.includes("{") || y.params.some((Pe) => Pe.name === "id") || ((ve = y.schema.properties) == null ? void 0 : ve.id) || ((Fe = y.schema.properties) == null ? void 0 : Fe.paymentId)) && !(t.module === "order" && y.path.endsWith((at = J.value) != null && at.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((je = J.value) == null ? void 0 : je.status) === "Revoked" && y.method !== "get") && !(t.module === "licensing" && (y.path.endsWith("/resume") && ((Ee = J.value) == null ? void 0 : Ee.status) !== "Suspended" || y.path.endsWith("/suspend") && ((st = J.value) == null ? void 0 : st.status) !== "Active")) && !(y.path.startsWith("/attributions/") && ((Et = J.value) == null ? void 0 : Et.status) !== "accrued") && !y.path.endsWith("/upload") && !y.path.endsWith("/download");
        }
      )
    ), ne = ae(() => Number(s.value.pageNumber) || 1), te = ae(
      () => {
        var y;
        return (y = I.value) == null ? void 0 : y.params.some((E) => E.name === "pageNumber");
      }
    ), xe = ae(
      () => {
        var y, E, ie;
        return ((y = d.value) == null ? void 0 : y.hasNext) ?? (((E = d.value) == null ? void 0 : E.totalCount) != null ? ne.value * (d.value.pageSize || s.value.pageSize || 20) < d.value.totalCount : ((ie = j.value) == null ? void 0 : ie.length) >= (s.value.pageSize || 20));
      }
    );
    function ue(y, E) {
      var ie, ke, ve, Fe, at;
      if (y) {
        W.value = E, i.value = y.key, s.value = t.module === "payment" && y === me.value ? { purpose: "" } : {}, o.value = y.schema.type === "array" ? [] : {}, d.value = r.value = w.value = b.value = void 0, h.value = p.value = "";
        for (const je of y.params) {
          const Ee = (E == null ? void 0 : E[je.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[je.name];
          Ee != null && (s.value[je.name] = Ee);
        }
        if (F.value) {
          const je = /* @__PURE__ */ new Date(), Ee = new Date(je.getTime() - je.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: Ee, idempotencyKey: crypto.randomUUID(), drafts: [{ date: Ee }] };
        }
        if ((ie = y.schema.properties) != null && ie.tenantId && (o.value.tenantId = "local"), E) {
          if (y.method === "put" && !y.path.endsWith("/Status") || y.path === "/licenses/amend")
            for (const je in y.schema.properties)
              E[je] != null && (o.value[je] = JSON.parse(JSON.stringify(E[je])));
          if (y.method === "put") for (const je of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (ke = y.schema.properties) != null && ke[je + "Id"] && ((ve = E[je]) != null && ve.id) && (o.value[je + "Id"] = E[je].id);
          if ((Fe = y.schema.properties) != null && Fe.id && (o.value.id = E.id), y.path === yn) {
            const je = /* @__PURE__ */ new Date(), Ee = new Date(je.getTime() - je.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: E.id, date: Ee, discount: 0, drafts: [{ date: Ee, amount: E.netPrice }] };
          }
          (at = y.schema.properties) != null && at.paymentId && (o.value.paymentId = E.id), y.path === "/tickets/reply" && (w.value = E.id), y.method === "get" && y.params.every((je) => !je.required || s.value[je.name]) && Ue(), x.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function Ce(y) {
      if (g.value = y.target.open, !g.value) {
        Te.value = void 0, se.value = H.value = !1, r.value = d.value = void 0, b.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!a.value)
        try {
          a.value = await He("/admin/docs/" + t.module + "/openapi.json"), n.value = od(a.value, t.module, l, R, U, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (Q) {
        $();
        return;
      }
      const E = n.value.find((ie) => ie.path === t.home && ie.method === "get") || n.value.find((ie) => ie.method === "get");
      ue(E), E && await Ue();
    }
    function $e(y) {
      let E = y.path;
      const ie = new URLSearchParams();
      for (const ke of y.params) {
        const ve = s.value[ke.name];
        if (ke.in === "path") {
          if (!ve || [".", ".."].includes(ve) || /[/?#\\]/.test(ve))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          E = E.replace("{" + ke.name + "}", encodeURIComponent(ve));
        } else ve != null && ve !== "" && ie.set(ke.name, ve);
      }
      return y.path === "/tickets/search" && ie.set("preview", "1"), de.value + E + (ie.size ? "?" + ie : "");
    }
    async function Ue() {
      var E, ie, ke, ve, Fe;
      if (c.value) return;
      const y = I.value;
      if (!S.value) {
        if (y.binary && !b.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(y.method !== "get" && !await Ft(
          [
            y.title,
            q.value ? o.value.phoneNumber : ((E = W.value) == null ? void 0 : E.serialNumber) || ((ie = W.value) == null ? void 0 : ie.number) || ((ke = W.value) == null ? void 0 : ke.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            y.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            y.path.startsWith("/attributions/") && W.value ? l("کمیسیون", "Commission") + " " + Number(W.value.commission).toLocaleString(l("fa", "en")) + " " + (o.value.settlementRef || "") : "",
            F.value ? be.value.toLocaleString(l("fa", "en")) : "",
            z.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          y.method === "delete"
        ))) {
          c.value = !0, h.value = p.value = "", d.value = r.value = void 0;
          try {
            let at = Na(o.value);
            y.binary && (at = b.value), y.path === "/tickets/reply" && ((ve = b.value) != null && ve.length) && (at.attachments = await Bf(de.value, at.id, b.value));
            const je = await He(
              $e(y),
              y.method,
              y.method === "get" ? void 0 : at
            );
            if (!g.value) return;
            if (d.value = je, t.module === "referral" && y.path === "/referrers/search" && He(de.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((Ee) => {
              le.value = Object.fromEntries(((Ee == null ? void 0 : Ee.items) || []).map((st) => [st.id, st.name]));
            }).catch(() => {
            }), y.method !== "get")
              if (se.value = !1, p.value = l("عملیات انجام شد.", "Saved."), Te.value && n.value.some((Ee) => Ee.key === Te.value.key && (B.value.includes(Ee) || V[Ee.path]) && Ee.resource === y.resource) && ["put", "post"].includes(y.method)) {
                const Ee = Te.value;
                Te.value = void 0, H.value = !1, ue(n.value.find((st) => st.key === Ee.key)), s.value = Ee.params, d.value = await He($e(I.value)), p.value = l("تغییر ثبت شد.", "Saved.");
              } else if (F.value) {
                ue(me.value);
                try {
                  d.value = await He($e(me.value)), p.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (z.value) {
                const Ee = W.value.id, st = n.value.find((Et) => Et.method === "get" && Et.path === "/v1/api/Invoice/{id}");
                if (st) {
                  ue(st), s.value.id = Ee;
                  try {
                    d.value = await He($e(st)), p.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((Fe = W.value) != null && Fe.id && (t.module === "order" && y.path.startsWith("/v1/api/Order/{id}") && y.method !== "delete" || t.module === "licensing" && y.path.startsWith("/licenses/"))) {
                const Ee = W.value.id, st = n.value.find((Et) => Et.method === "get" && Et.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (st) {
                  ue(st), s.value.id = Ee;
                  try {
                    d.value = await He($e(st)), p.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(y.path) || q.value) && (je != null && je.id)) {
                const Ee = n.value.find((st) => st.method === "get" && st.path === (q.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (Ee) {
                  ue(Ee), s.value.id = je.id;
                  try {
                    d.value = await He($e(Ee));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else y.path === "/tickets/reply" ? (ue(n.value.find((Ee) => Ee.path === "/tickets/find")), s.value.id = at.id, d.value = await He($e(I.value))) : je || (ue(
                n.value.find((Ee) => Ee.path === t.home && Ee.method === "get") || n.value.find((Ee) => Ee.method === "get")
              ), d.value = await He($e(I.value)), p.value = l("تغییر ثبت شد.", "Saved."));
          } catch (at) {
            h.value = {
              401: l("دوباره وارد شوید.", "Please sign in again."),
              403: l("اجازه این عملیات را ندارید.", "Access denied."),
              404: l("موردی پیدا نشد.", "Not found."),
              409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[at.status] || at.message || l("درخواست انجام نشد.", "Request failed.");
          } finally {
            c.value = !1;
          }
        }
      }
    }
    function Ne(y) {
      s.value.pageNumber = ne.value + y, Ue();
    }
    function qe(y) {
      Ve(), r.value = j.value[y._idx];
      const E = fe.value.find(
        (ie) => ie.method === "get" && (ie.path.endsWith("/{id}") || ie.path.endsWith("/find"))
      );
      E && r.value.id && ue(E, r.value);
    }
    const lt = ae(() => I.value && (I.value !== me.value && !L.value || !!r.value)), J = ae(
      () => {
        var y, E, ie;
        return r.value || ((y = d.value) == null ? void 0 : y.ticket) || ((E = d.value) != null && E.id || (ie = d.value) != null && ie.code ? d.value : null);
      }
    );
    return (y, E) => {
      var ie, ke, ve, Fe, at, je, Ee, st, Et;
      return u(), m("details", {
        ref_key: "root",
        ref: x,
        class: "op",
        id: e.anchor,
        onToggle: Oe(Ce, ["self"])
      }, [
        v("summary", null, [
          Y(f(e.title) + " ", 1),
          K(R) ? P("", !0) : (u(), m("small", $h, f(K(l)("فقط خواندن", "Read only")), 1)),
          lt.value ? (u(), he(et, {
            key: 1,
            class: "return-list",
            "icon-label": K(l)("بازگشت به فهرست", "Back to list"),
            disabled: c.value,
            onClick: Oe(Ze, ["stop", "prevent"])
          }, {
            default: re(() => [
              N(We, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : P("", !0)
        ]),
        g.value ? (u(), m(D, { key: 0 }, [
          e.module === "identity" ? (u(), he(wh, {
            key: 0,
            t: K(l)
          }, null, 8, ["t"])) : P("", !0),
          N(Ml, {
            message: h.value,
            tone: "danger",
            onDismiss: E[0] || (E[0] = (Pe) => h.value = "")
          }, null, 8, ["message"]),
          N(Ml, {
            message: p.value,
            tone: "success",
            duration: 5e3,
            onDismiss: E[1] || (E[1] = (Pe) => p.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && I.value === me.value && !H.value ? (u(), m("div", Sh, [
            v("span", null, f(K(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + f(((ie = d.value) == null ? void 0 : ie.activeSessions) ?? "–"), 1),
            K(R) && ((ke = d.value) == null ? void 0 : ke.activeSessions) > 1 ? (u(), m("button", {
              key: 0,
              onClick: E[2] || (E[2] = (Pe) => Le(n.value.find((Re) => Re.path === "/admin/api/sessions/others")))
            }, [
              N(We, { name: "log-out" }),
              Y(f(K(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : P("", !0)
          ])) : P("", !0),
          I.value ? (u(), m(D, { key: 2 }, [
            e.module === "payment" && I.value === me.value && !r.value ? (u(), m("div", xh, [
              N(Xe, null, {
                default: re(() => [
                  we(v("select", {
                    "onUpdate:modelValue": E[3] || (E[3] = (Pe) => s.value.purpose = Pe),
                    disabled: c.value,
                    "aria-label": K(l)("نوع پرداخت", "Payment purpose"),
                    onChange: E[4] || (E[4] = (Pe) => Ne(1 - ne.value))
                  }, [
                    v("option", Ih, f(K(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                    v("option", Ph, f(K(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                    v("option", Th, f(K(l)("خرید", "Checkout")), 1)
                  ], 40, Vh), [
                    [tt, s.value.purpose]
                  ])
                ]),
                _: 1
              })
            ])) : P("", !0),
            L.value && !r.value ? (u(), m("div", Uh, [
              N(Xe, null, {
                default: re(() => [
                  v("select", {
                    class: "resource-list",
                    value: i.value,
                    disabled: c.value,
                    "aria-label": K(l)("نوع فهرست", "List type"),
                    onChange: E[5] || (E[5] = (Pe) => Me(Pe.target.value))
                  }, [
                    (u(!0), m(D, null, oe(B.value, (Pe) => (u(), m("option", {
                      key: Pe.key,
                      value: Pe.key
                    }, f(Pe.title), 9, Eh))), 128))
                  ], 40, Ah)
                ]),
                _: 1
              }),
              ce.value && !pe.value.includes(ce.value) ? (u(), he(et, {
                key: 0,
                class: "add-action",
                disabled: c.value,
                onClick: E[6] || (E[6] = (Pe) => Le(ce.value))
              }, {
                default: re(() => [
                  N(We, { name: "plus" }),
                  Y(f(ce.value.title), 1)
                ]),
                _: 1
              }, 8, ["disabled"])) : P("", !0)
            ])) : P("", !0),
            v("div", Oh, [
              lt.value ? P("", !0) : (u(), m(D, { key: 0 }, [
                (u(!0), m(D, null, oe(L.value && I.value !== me.value ? pe.value.filter((Pe) => Pe === ce.value) : pe.value, (Pe) => (u(), he(et, {
                  class: "add-action",
                  key: Pe.key,
                  disabled: c.value,
                  onClick: (Re) => Le(Pe)
                }, {
                  default: re(() => [
                    N(We, {
                      name: "plus",
                      size: 16
                    }),
                    Y(f(Pe.title), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"]))), 128)),
                v("button", {
                  type: "button",
                  class: "link advanced",
                  "aria-expanded": H.value,
                  onClick: E[7] || (E[7] = (Pe) => H.value = !H.value)
                }, f(K(l)("فیلترها و عملیات دیگر", "Filters and more actions")), 9, Rh)
              ], 64))
            ]),
            (u(), he(Gs(se.value ? _t : "div"), il(se.value ? { modelValue: !0, title: I.value.title } : {}, {
              "onUpdate:modelValue": E[13] || (E[13] = (Pe) => {
                Pe || Ze();
              })
            }), {
              default: re(() => {
                var Pe;
                return [
                  se.value && h.value ? (u(), he(K(kl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: re(() => [
                      Y(f(h.value), 1)
                    ]),
                    _: 1
                  })) : P("", !0),
                  we(v("form", {
                    class: "action-form",
                    "data-method": I.value.method,
                    onSubmit: Oe(Ue, ["prevent"])
                  }, [
                    v("div", Nh, [
                      v("strong", null, [
                        Y(f(I.value.title) + " ", 1),
                        W.value ? (u(), m("bdi", jh, f(W.value.serialNumber || W.value.number || W.value.code || W.value.title || W.value.name), 1)) : P("", !0)
                      ]),
                      v("span", null, f(I.value.method === "get" ? K(l)("مشاهده", "Read") : I.value.method === "delete" ? K(l)("حذف", "Delete") : I.value.method === "post" ? K(l)("ثبت یا اجرا", "Submit") : K(l)("ویرایش", "Edit")), 1)
                    ]),
                    we(v("label", null, [
                      Y(f(K(l)("عملیات", "Action")), 1),
                      N(Xe, null, {
                        default: re(() => [
                          v("select", {
                            value: i.value,
                            disabled: c.value,
                            onChange: E[8] || (E[8] = (Re) => ue(n.value.find((vt) => vt.key === Re.target.value)))
                          }, [
                            (u(!0), m(D, null, oe(n.value, (Re) => (u(), m("option", {
                              key: Re.key,
                              value: Re.key
                            }, f(Re.title), 9, Dh))), 128))
                          ], 40, qh)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [gl, H.value || !se.value && !j.value && I.value === me.value]
                    ]),
                    (u(), m("fieldset", {
                      key: i.value,
                      disabled: c.value,
                      class: "op-fields"
                    }, [
                      (u(!0), m(D, null, oe(I.value.params.filter((Re) => !(W.value && Re.in === "path") && (!te.value || !["pageNumber", "pageSize"].includes(Re.name))), (Re) => (u(), he(pn, {
                        key: Re.name,
                        schema: Re.schema,
                        doc: a.value,
                        field: Re.name,
                        modelValue: s.value[Re.name],
                        "onUpdate:modelValue": (vt) => s.value[Re.name] = vt,
                        required: Re.required,
                        path: I.value.path,
                        t: K(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      F.value ? (u(), m("p", Fh, f(K(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + f(be.value.toLocaleString(K(l)("fa", "en"))), 1)) : P("", !0),
                      z.value ? (u(), m("p", Bh, [
                        Y(f(K(l)("مبلغ فاکتور", "Invoice total")) + " " + f(Number(W.value.netPrice).toLocaleString(K(l)("fa", "en"))) + " · " + f(K(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + f(be.value.toLocaleString(K(l)("fa", "en"))) + " ", 1),
                        S.value ? (u(), m("span", zh, f(K(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : P("", !0)
                      ])) : P("", !0),
                      q.value ? (u(), he(Xf, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": E[9] || (E[9] = (Re) => o.value = Re),
                        t: K(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      G.value ? (u(), he(dv, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": E[10] || (E[10] = (Re) => o.value = Re),
                        t: K(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      (u(!0), m(D, null, oe(G.value || q.value ? {} : z.value ? Object.fromEntries(Object.entries(I.value.schema.properties).filter(([Re]) => ["drafts", "date", "description", "discount"].includes(Re))) : I.value.schema.properties, (Re, vt) => {
                        var fi;
                        return we((u(), he(pn, {
                          key: "b" + vt,
                          schema: Re,
                          doc: a.value,
                          field: vt,
                          customer: I.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[vt],
                          "onUpdate:modelValue": (Ro) => o.value[vt] = Ro,
                          required: (fi = I.value.schema.required) == null ? void 0 : fi.includes(vt),
                          path: I.value.path,
                          t: K(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [gl, !(F.value && ["idempotencyKey", "invoiceId"].includes(vt)) && !(W.value && vt === "id" && ["licensing", "referral"].includes(e.module)) && !(Te.value && I.value.method === "put" && (e.module === "referral" && vt === "id" || e.module === "discount" && vt === "code")) && (I.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(vt))]
                        ]);
                      }), 128)),
                      I.value.schema.type === "array" ? (u(), he(pn, {
                        key: 4,
                        schema: I.value.schema,
                        doc: a.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": E[11] || (E[11] = (Re) => o.value = Re),
                        path: I.value.path,
                        t: K(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : P("", !0),
                      I.value.binary || I.value.path === "/tickets/reply" ? (u(), he(ui, {
                        key: 5,
                        modelValue: b.value,
                        "onUpdate:modelValue": E[12] || (E[12] = (Re) => b.value = Re),
                        max: I.value.path === "/tickets/reply" ? 5 : 1,
                        limit: I.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: K(l)("پیوست خصوصی", "Private attachment"),
                        disabled: c.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : P("", !0)
                    ], 8, Lh)),
                    I.value.method !== "get" ? (u(), m("small", Hh, f(K(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : P("", !0),
                    N(et, {
                      disabled: S.value || (q.value ? !o.value.userId : G.value && (!((Pe = o.value.items) != null && Pe.length) || o.value.items.some((Re) => Re.netPrice < 0 || !Re.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: I.value.method === "delete" ? "danger" : "primary",
                      busy: c.value
                    }, {
                      default: re(() => [
                        Y(f(c.value ? K(l)("در حال اجرا…", "Working…") : I.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, Mh), [
                    [gl, H.value || e.module !== "identity" && (I.value.method !== "get" || !J.value) && (I.value !== me.value && !L.value || !j.value && !c.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && I.value === me.value && j.value && !H.value ? (u(), he(Cm, {
              key: 2,
              initial: d.value,
              base: de.value,
              t: K(l),
              write: K(R)
            }, null, 8, ["initial", "base", "t", "write"])) : j.value && !r.value ? (u(), m(D, { key: 3 }, [
              te.value && j.value.length ? (u(), m("small", Wh, f(K(l)("جست‌وجو، فیلتر و مرتب‌سازی جدول روی همین صفحه انجام می‌شود.", "Table search, filters and sorting apply to this page.")), 1)) : P("", !0),
              _.value.length ? (u(), he(Dl, {
                key: i.value + ne.value,
                title: e.title,
                columns: _.value,
                rows: Z.value,
                "row-key": "_idx",
                onOpen: qe,
                views: ["table", "cards"],
                features: { actions: !0, filters: !0, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !te.value, size: !te.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: K(l)("fa", "en")
              }, {
                actions: re(({ row: Pe }) => [
                  O.value ? (u(), he(Pt, {
                    key: 0,
                    icon: "pencil",
                    label: K(l)("ویرایش", "Edit"),
                    disabled: c.value,
                    onClick: (Re) => Le(O.value, j.value[Pe._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : P("", !0),
                  N(Pt, {
                    icon: "eye",
                    label: K(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (Re) => qe(Pe)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : j.value.length ? (u(), he(Mn, {
                key: 2,
                value: j.value,
                t: K(l)
              }, null, 8, ["value", "t"])) : (u(), he(K(si), {
                key: 3,
                title: K(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              te.value ? (u(), m("div", Kh, [
                v("div", Jh, [
                  I.value.params.some((Pe) => Pe.name === "pageSize") ? (u(), m("label", Gh, [
                    Y(f(K(l)("ردیف", "Rows")) + " ", 1),
                    N(Xe, null, {
                      default: re(() => [
                        we(v("select", {
                          "onUpdate:modelValue": E[14] || (E[14] = (Pe) => s.value.pageSize = Pe),
                          disabled: c.value,
                          onChange: E[15] || (E[15] = (Pe) => Ne(1 - ne.value))
                        }, [
                          (u(), m(D, null, oe([10, 20, 50, 100], (Pe) => v("option", {
                            key: Pe,
                            value: Pe
                          }, f(Pe.toLocaleString(K(l)("fa", "en"))), 9, Yh)), 64))
                        ], 40, Xh), [
                          [
                            tt,
                            s.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : P("", !0),
                  v("span", Qh, f(K(l)("صفحهٔ ", "Page ")) + f(ne.value.toLocaleString(K(l)("fa", "en"))), 1),
                  ne.value > 1 || xe.value ? (u(), he(K(ra), {
                    key: 1,
                    "model-value": ne.value,
                    locale: K(l)("fa", "en"),
                    total: Math.max(ne.value + +!!xe.value, Math.ceil((((ve = d.value) == null ? void 0 : ve.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": E[16] || (E[16] = (Pe) => !c.value && Ne(Pe - ne.value))
                  }, null, 8, ["model-value", "locale", "total"])) : P("", !0)
                ])
              ])) : P("", !0)
            ], 64)) : P("", !0),
            ye.value.length ? (u(), m("div", Zh, [
              (u(!0), m(D, null, oe(ye.value, (Pe) => (u(), m("button", {
                class: "link",
                onClick: (Re) => ee(Pe)
              }, f(Pe[4]), 9, _h))), 256))
            ])) : P("", !0),
            (Fe = d.value) != null && Fe.token || (at = d.value) != null && at.activationKey ? (u(), m("p", ep, f(K(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : P("", !0),
            e.module === "customer" && ((je = J.value) != null && je.id) && ((Ee = I.value.resource) != null && Ee.endsWith("Customer")) && I.value.method === "get" ? (u(), he(Am, {
              key: J.value.id,
              customer: J.value,
              write: K(R),
              t: K(l),
              onReload: Be
            }, null, 8, ["customer", "write", "t"])) : P("", !0),
            J.value && I.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(J.value.items) || e.module === "payment" && J.value.amount != null) ? (u(), he(xv, {
              key: 7,
              record: J.value,
              module: e.module,
              t: K(l)
            }, null, 8, ["record", "module", "t"])) : J.value && ["customer", "referral", "discount"].includes(e.module) ? (u(), he(Ov, {
              key: 8,
              record: J.value,
              types: le.value,
              module: e.module,
              t: K(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || H.value) && (r.value != null || !j.value && d.value != null) ? (u(), he(Mn, {
              key: 9,
              value: r.value ?? d.value,
              t: K(l)
            }, null, 8, ["value", "t"])) : P("", !0),
            (st = d.value) != null && st.ticket ? (u(!0), m(D, { key: 10 }, oe(d.value.messages, (Pe) => (u(), m(D, null, [
              (u(!0), m(D, null, oe(K(Io)(Pe), (Re, vt) => (u(), m("a", {
                key: Re,
                href: de.value + "/tickets/download?id=" + encodeURIComponent(d.value.ticket.id) + "&file=" + encodeURIComponent(Re.slice(6)),
                download: ""
              }, f(K(l)("دریافت پیوست", "Download attachment")) + " · " + f(Pe.authorName) + " · " + f(vt + 1), 9, tp))), 128))
            ], 64))), 256)) : P("", !0),
            e.module === "payment" && ((Et = J.value) == null ? void 0 : Et.status) === 3 && K(R) ? (u(), m("p", lp, f(K(l)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : P("", !0),
            J.value ? (u(), m("div", ap, [
              (u(!0), m(D, null, oe(fe.value, (Pe) => (u(), m("button", {
                "data-action": Pe.key,
                key: Pe.key,
                disabled: c.value,
                onClick: (Re) => Le(Pe, J.value)
              }, f(Pe.title), 9, np))), 128))
            ])) : P("", !0)
          ], 64)) : P("", !0)
        ], 64)) : P("", !0)
      ], 40, Ch);
    };
  }
};
function kt(e, t, l, a, n) {
  return (i) => () => ge(ip, { module: e, anchor: t, title: i(l, a), home: n, t: i });
}
const sp = kt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), op = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sp
}, Symbol.toStringTag, { value: "Module" })), up = ["id"], rp = { class: "place-actions" }, dp = { key: 1 }, cp = { key: 1 }, ri = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = T([]), a = T([]), n = T(!1), i = T(""), s = T(""), o = T({}), d = T(!1), r = T(!1), c = ae(() => l.value.map(Zi)), h = ae(() => t[e.depth]), p = ae(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function g(U, R = "GET", I) {
      const M = await fetch("/v1/api/" + U, { method: R, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: I && JSON.stringify(I) });
      if (!M.ok) throw Error(M.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return R === "GET" ? M.json() : null;
    }
    let b;
    async function w() {
      b == null || b.abort();
      const U = b = new AbortController(), R = e.depth;
      n.value = !0, i.value = "";
      try {
        const [I, M] = await Promise.all([Nn(t[R].api, U.signal), R ? Nn(t[R - 1].api, U.signal) : []]);
        if (U.signal.aborted) return;
        a.value = I.map((q) => ({ ...q, parent: Zi(q.province || q.country || {}).label })), l.value = M;
      } catch {
        U.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        U === b && (n.value = !1);
      }
    }
    function x(U = {}, R = !1) {
      var I, M;
      i.value = s.value = "", o.value = { ...U, parentId: ((I = U.province) == null ? void 0 : I.id) || ((M = U.country) == null ? void 0 : M.id) }, r.value = R, d.value = !0;
    }
    async function k() {
      var H, se;
      if (n.value) return;
      const { id: U, name: R } = o.value;
      if (!(R != null && R.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: I, code: M } = h.value, q = l.value.find((me) => me.id === o.value.parentId);
      if (e.depth && !q && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const G = { name: R.trim(), countryId: e.depth === 1 ? q == null ? void 0 : q.id : (H = q == null ? void 0 : q.country) == null ? void 0 : H.id, provinceId: e.depth === 2 ? q == null ? void 0 : q.id : void 0 };
      M && (G[M] = ((se = o.value[M]) == null ? void 0 : se.trim()) || null), n.value = !0;
      try {
        await g(I + (U ? "/" + U : ""), r.value ? "DELETE" : U ? "PUT" : "POST", r.value ? void 0 : G), d.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (me) {
        i.value = me.message;
        return;
      } finally {
        n.value = !1;
      }
      await w();
    }
    return (U, R) => (u(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: R[8] || (R[8] = Oe((I) => I.target.open && w(), ["self"]))
    }, [
      v("summary", null, f(h.value.title), 1),
      d.value ? P("", !0) : (u(), he(Ml, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: R[0] || (R[0] = (I) => i.value = "")
      }, null, 8, ["message"])),
      N(Ml, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: R[1] || (R[1] = (I) => s.value = "")
      }, null, 8, ["message"]),
      (u(), he(Dl, {
        "action-width": 170,
        key: e.depth,
        title: h.value.title,
        rows: a.value,
        columns: p.value,
        "row-key": "id",
        locale: e.t("fa", "en"),
        views: ["table", "cards"],
        features: { actions: !0, filters: !0, density: !0, persist: !0 },
        "storage-key": "places-" + e.depth,
        "aria-busy": n.value
      }, {
        toolbar: re(() => [
          N(et, {
            class: "add-action",
            disabled: n.value,
            onClick: R[2] || (R[2] = (I) => x())
          }, {
            default: re(() => [
              Y(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: re(({ row: I }) => [
          v("div", rp, [
            N(Pt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: n.value,
              onClick: (M) => x(I)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(Pt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: n.value,
              onClick: (M) => x(I, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      N(_t, {
        modelValue: d.value,
        "onUpdate:modelValue": [
          R[6] || (R[6] = (I) => d.value = I),
          R[7] || (R[7] = (I) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: re(() => [
          v("form", {
            onSubmit: Oe(k, ["prevent"])
          }, [
            i.value ? (u(), he(K(kl), {
              key: 0,
              tone: "danger"
            }, {
              default: re(() => [
                Y(f(i.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            r.value ? (u(), m("p", dp, f(o.value.name) + " · " + f(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (u(), m(D, { key: 2 }, [
              N(Ye, {
                modelValue: o.value.name,
                "onUpdate:modelValue": R[3] || (R[3] = (I) => o.value.name = I),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (u(), he(Dt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": R[4] || (R[4] = (I) => o.value.parentId = I),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : P("", !0),
              e.depth && o.value.id ? (u(), m("small", cp, f(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : P("", !0),
              h.value.code ? (u(), he(Ye, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": R[5] || (R[5] = (I) => o.value[h.value.code] = I),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : P("", !0)
            ], 64)),
            N(et, {
              type: "submit",
              tone: r.value ? "danger" : "primary",
              busy: n.value
            }, {
              default: re(() => [
                Y(f(r.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, up));
  }
}, fp = (e) => () => ge(ri, { t: e, depth: 2, anchor: "cities" }), vp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fp
}, Symbol.toStringTag, { value: "Module" })), mp = kt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), hp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mp
}, Symbol.toStringTag, { value: "Module" })), pp = { class: "library" }, yp = ["data-bytes"], gp = { dir: "ltr" }, bp = ["max", "value", "aria-label"], kp = {
  key: 0,
  class: "resume-media"
}, wp = ["max", "value", "aria-label"], Cp = ["disabled"], $p = ["disabled"], Sp = ["disabled"], xp = {
  key: 2,
  class: "file-actions"
}, Vp = ["disabled"], Ip = ["disabled"], Pp = ["disabled"], Tp = ["disabled", "aria-pressed"], Up = ["disabled"], Ap = { key: 0 }, Ep = { key: 1 }, Op = { value: "" }, Rp = {
  key: 3,
  role: "alert"
}, Mp = ["disabled"], Np = ["aria-label"], jp = ["aria-pressed", "disabled", "onClick"], qp = { value: "" }, Dp = ["disabled"], Lp = {
  key: 4,
  role: "alert"
}, Fp = { role: "status" }, Bp = { class: "media-cards" }, zp = ["aria-pressed", "onClick"], Hp = { key: 0 }, Wp = ["src", "alt"], Kp = { key: 2 }, Jp = { key: 5 }, Gp = {
  key: 6,
  class: "pair"
}, Xp = ["disabled"], Yp = ["disabled"], Qp = ["src", "alt"], Zp = ["href"], _p = {
  key: 1,
  role: "alert"
}, ey = ["disabled"], ty = ["disabled"], Uo = /* @__PURE__ */ ql({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, a = T([]), n = T([]), i = T(0), s = T(0), o = T(0), d = T(0), r = T(""), c = T(""), h = T(!1), p = T(!1), g = T(""), b = T(""), w = T(!1), x = T(), k = T(), U = T(""), R = T(!!e.picker), I = (ye) => "/media/library/" + ye;
    function M(ye) {
      return ye < 1024 ? ye.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        ye >= 1073741824 ? ye / 1073741824 : ye >= 1048576 ? ye / 1048576 : ye / 1024
      ) + (ye >= 1073741824 ? " GiB" : ye >= 1048576 ? " MiB" : " KiB");
    }
    async function q(ye, Q = "GET", ee) {
      const $ = await fetch("/api/v1/media" + ye, {
        method: Q,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": ee instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: ee,
        cache: "no-store"
      });
      if (!$.ok) throw $.status;
      if ($.status !== 204) return $.json();
    }
    async function G(ye) {
      if (!p.value) {
        p.value = !0, g.value = "", b.value = "";
        try {
          await ye();
        } catch (Q) {
          const ee = {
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
          g.value = ee[Number(Q)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    const H = T([]), se = T(!1), me = T(""), pe = T(""), B = T(!1), L = ae(() => Array.from(new Set(n.value.flatMap((ye) => ye.split("/").map((Q, ee, $) => $.slice(0, ee + 1).join("/")))))), W = ae(() => L.value.filter((ye) => ye.split("/").slice(0, -1).join("/") === c.value)), F = ae(() => c.value ? c.value.split("/").map((ye, Q, ee) => ee.slice(0, Q + 1).join("/")) : []);
    function z(ye) {
      c.value = U.value = ye, r.value = "", h.value = !1, G(() => C());
    }
    function be(ye) {
      if (e.picker) return l("pick", ye.id);
      if (!se.value) return Be(ye);
      H.value = H.value.includes(ye) ? H.value.filter((Q) => Q !== ye) : [...H.value, ye];
    }
    function S(ye) {
      g.value = "", me.value = ye, pe.value = ye === "rename" ? c.value : ye === "create" && c.value ? c.value + "/" : "", B.value = !0;
    }
    function V() {
      G(async () => {
        const ye = me.value === "move";
        await q("?organize=1", "POST", JSON.stringify({
          action: me.value,
          source: ye || me.value === "create" ? "" : c.value,
          destination: pe.value.trim(),
          files: ye ? H.value.map(({ id: Q, revision: ee }) => ({ id: Q, revision: ee })) : []
        })), c.value = U.value = me.value === "remove" ? F.value.at(-2) || "" : pe.value.trim(), B.value = se.value = !1, r.value = "", h.value = !1, await C(), b.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function C(ye = 0) {
      const Q = await q(
        "?" + new URLSearchParams({
          q: r.value,
          folder: c.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(ye)
        })
      );
      H.value = [], a.value = Q.files, n.value = Q.folders, i.value = Q.used, s.value = Q.quota, o.value = Q.total, d.value = ye;
    }
    const O = T(), ce = T(0);
    let Me = "";
    function Le() {
      location.hash === "#library" && !e.picker && G(() => C());
    }
    St(() => window.addEventListener("hashchange", Le)), Bt(() => window.removeEventListener("hashchange", Le)), St(() => G(async () => {
      await C();
      try {
        const ye = await oi(e.picker);
        Me = ye.key, O.value = ye.pending;
      } catch {
        Me = "";
      }
    }));
    function Te() {
      G(async () => {
        await Da(Me, O.value, q, () => {
        }, !0), O.value = void 0, k.value = void 0;
      });
    }
    function Ve() {
      var Q;
      const ye = ((Q = O.value) == null ? void 0 : Q.file) || k.value;
      ye && G(async () => {
        var A;
        const ee = ((A = O.value) == null ? void 0 : A.params) || { name: ye.name, imageOnly: String(!!e.picker), public: String(R.value), folder: U.value };
        if (!O.value && Me && ye.size > 0 && ye.size <= 67108864 && crypto.randomUUID)
          try {
            O.value = await Ff(Me, ye, ee);
          } catch {
            Me = "";
          }
        const $ = O.value ? await Da(Me, O.value, q, (j) => ce.value = j) : await qa(() => q("?" + new URLSearchParams(ee), "POST", ye));
        O.value = void 0, U.value = ee.folder, r.value = "", c.value = U.value, h.value = !1, k.value = void 0, await C(), b.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + $.name, e.picker && $.thumbnail && l("pick", $.id);
      });
    }
    function Be(ye) {
      g.value = "", x.value = { ...ye }, w.value = !0;
    }
    async function Ze(ye = !1) {
      const Q = x.value;
      ye && !await Ft(e.t("فایل حذف شود؟ ", "Delete file? ") + Q.name) || G(async () => {
        await q(
          "/" + Q.id,
          ye ? "DELETE" : "PUT",
          JSON.stringify({
            name: Q.name,
            folder: Q.folder,
            public: Q.public,
            alt: Q.alt,
            revision: Q.revision
          })
        ), w.value = !1, await C(), b.value = e.t("انجام شد.", "Done.");
      });
    }
    return (ye, Q) => (u(), m("div", pp, [
      v("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        v("strong", null, f(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("span", null, f((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        v("bdi", gp, f(M(i.value)) + " / " + f(M(s.value)), 1),
        v("small", null, f(i.value.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        v("progress", {
          class: nt({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, bp)
      ], 8, yp),
      O.value ? (u(), m("div", kp, [
        v("bdi", null, f(O.value.file.name), 1),
        v("span", null, f(O.value.params.folder || e.t("ریشه", "Root")) + " · " + f(O.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        v("progress", {
          max: O.value.file.size,
          value: ce.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, wp),
        v("button", {
          disabled: p.value,
          onClick: Ve
        }, f(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, Cp),
        v("button", {
          disabled: p.value,
          onClick: Te
        }, f(e.t("لغو", "Cancel")), 9, $p)
      ])) : (u(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Oe(Ve, ["prevent"])
      }, [
        N(ui, {
          modelValue: k.value,
          "onUpdate:modelValue": Q[0] || (Q[0] = (ee) => k.value = ee),
          disabled: p.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        N(Ye, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: U.value,
          "onUpdate:modelValue": Q[1] || (Q[1] = (ee) => U.value = ee),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? P("", !0) : (u(), he(ol, {
          key: 0,
          kind: "switch",
          modelValue: R.value,
          "onUpdate:modelValue": Q[2] || (Q[2] = (ee) => R.value = ee)
        }, {
          default: re(() => [
            Y(f(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", {
          class: "add-action",
          disabled: p.value || !k.value
        }, f(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Sp)
      ], 32)),
      v("small", null, f(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? P("", !0) : (u(), m("div", xp, [
        v("button", {
          class: "add-action",
          disabled: p.value,
          onClick: Q[3] || (Q[3] = (ee) => S("create"))
        }, f(e.t("پوشهٔ جدید", "New folder")), 9, Vp),
        c.value ? (u(), m("button", {
          key: 0,
          disabled: p.value,
          onClick: Q[4] || (Q[4] = (ee) => S("rename"))
        }, f(e.t("تغییر مسیر پوشه", "Rename folder")), 9, Ip)) : P("", !0),
        c.value && !W.value.length && !o.value ? (u(), m("button", {
          key: 1,
          disabled: p.value,
          onClick: Q[5] || (Q[5] = (ee) => S("remove"))
        }, f(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, Pp)) : P("", !0),
        v("button", {
          disabled: p.value,
          "aria-pressed": se.value,
          onClick: Q[6] || (Q[6] = (ee) => {
            se.value = !se.value, H.value = [];
          })
        }, f(se.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, Tp),
        H.value.length ? (u(), m("button", {
          key: 2,
          disabled: p.value,
          onClick: Q[7] || (Q[7] = (ee) => S("move"))
        }, f(e.t("انتقال", "Move")) + " · " + f(H.value.length.toLocaleString(e.t("fa", "en"))), 9, Up)) : P("", !0)
      ])),
      N(_t, {
        modelValue: B.value,
        "onUpdate:modelValue": Q[10] || (Q[10] = (ee) => B.value = ee),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: re(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: Oe(V, ["prevent"])
          }, [
            me.value === "remove" ? (u(), m("p", Ap, [
              Y(f(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, f(c.value), 1)
            ])) : me.value === "move" ? (u(), m("label", Ep, [
              Y(f(e.t("مقصد", "Destination")), 1),
              N(Xe, null, {
                default: re(() => [
                  we(v("select", {
                    "onUpdate:modelValue": Q[8] || (Q[8] = (ee) => pe.value = ee),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    v("option", Op, f(e.t("ریشه", "Root")), 1),
                    (u(!0), m(D, null, oe(L.value, (ee) => (u(), m("option", { key: ee }, f(ee), 1))), 128))
                  ], 512), [
                    [tt, pe.value]
                  ])
                ]),
                _: 1
              })
            ])) : (u(), he(Ye, {
              key: 2,
              modelValue: pe.value,
              "onUpdate:modelValue": Q[9] || (Q[9] = (ee) => pe.value = ee),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            g.value ? (u(), m("p", Rp, f(g.value), 1)) : P("", !0),
            v("button", { disabled: p.value }, f(me.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, Mp)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      n.value.length ? (u(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (u(!0), m(D, null, oe(["", ...F.value, ...W.value], (ee) => (u(), m("button", {
          type: "button",
          "aria-pressed": c.value === ee,
          disabled: p.value,
          onClick: ($) => z(ee)
        }, [
          N(We, {
            name: "folder-open",
            size: 17
          }),
          Y(f(ee.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, jp))), 256))
      ], 8, Np)) : P("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: Q[15] || (Q[15] = Oe((ee) => G(() => C()), ["prevent"]))
      }, [
        N(Ye, {
          modelValue: r.value,
          "onUpdate:modelValue": Q[11] || (Q[11] = (ee) => r.value = ee),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          Y(f(e.t("پوشه", "Folder")), 1),
          N(Xe, null, {
            default: re(() => [
              we(v("select", {
                "onUpdate:modelValue": Q[12] || (Q[12] = (ee) => c.value = ee),
                onChange: Q[13] || (Q[13] = (ee) => z(c.value))
              }, [
                v("option", qp, f(e.t("همه", "All")), 1),
                (u(!0), m(D, null, oe(L.value, (ee) => (u(), m("option", { key: ee }, f(ee), 1))), 128))
              ], 544), [
                [tt, c.value]
              ])
            ]),
            _: 1
          })
        ]),
        N(ol, {
          modelValue: h.value,
          "onUpdate:modelValue": Q[14] || (Q[14] = (ee) => h.value = ee)
        }, {
          default: re(() => [
            Y(f(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: p.value }, f(e.t("جست‌وجو در رسانه", "Find media")), 9, Dp)
      ], 32),
      g.value && !w.value && !B.value ? (u(), m("p", Lp, f(g.value), 1)) : P("", !0),
      v("p", Fp, f(p.value ? e.t("در حال پردازش…", "Working…") : b.value), 1),
      v("div", Bp, [
        (u(!0), m(D, null, oe(a.value, (ee) => (u(), m("button", {
          key: ee.id,
          type: "button",
          class: "asset",
          "aria-pressed": se.value ? H.value.includes(ee) : void 0,
          onClick: ($) => be(ee)
        }, [
          se.value ? (u(), m("span", Hp, f(H.value.includes(ee) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : P("", !0),
          ee.thumbnail ? (u(), m("img", {
            key: 1,
            src: I(ee.id) + "?thumb=1",
            alt: ee.alt,
            loading: "lazy"
          }, null, 8, Wp)) : (u(), m("bdi", Kp, f(ee.mime), 1)),
          Q[25] || (Q[25] = Y()),
          v("bdi", null, f(ee.name), 1),
          v("small", null, f(ee.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + f(M(ee.size + ee.thumbnail)) + " · " + f(ee.references) + " " + f(e.t("ارجاع", "links")), 1)
        ], 8, zp))), 128))
      ]),
      !o.value && !p.value ? (u(), m("p", Jp, f(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : P("", !0),
      o.value > 30 ? (u(), m("div", Gp, [
        v("button", {
          type: "button",
          disabled: !d.value,
          onClick: Q[16] || (Q[16] = (ee) => G(() => C(d.value - 30)))
        }, f(e.t("قبلی", "Previous")), 9, Xp),
        v("button", {
          type: "button",
          disabled: d.value + 30 >= o.value,
          onClick: Q[17] || (Q[17] = (ee) => G(() => C(d.value + 30)))
        }, f(e.t("بعدی", "Next")), 9, Yp)
      ])) : P("", !0),
      N(_t, {
        modelValue: w.value,
        "onUpdate:modelValue": Q[24] || (Q[24] = (ee) => w.value = ee),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: re(() => [
          x.value ? (u(), m("form", {
            key: 0,
            onSubmit: Q[23] || (Q[23] = Oe((ee) => Ze(), ["prevent"]))
          }, [
            v("bdi", null, f(x.value.id), 1),
            x.value.thumbnail ? (u(), m("img", {
              key: 0,
              src: I(x.value.id) + "?thumb=1",
              alt: x.value.alt
            }, null, 8, Qp)) : P("", !0),
            N(Ye, {
              required: "",
              modelValue: x.value.name,
              "onUpdate:modelValue": Q[18] || (Q[18] = (ee) => x.value.name = ee),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            N(Ye, {
              modelValue: x.value.folder,
              "onUpdate:modelValue": Q[19] || (Q[19] = (ee) => x.value.folder = ee),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            N(Ye, {
              modelValue: x.value.alt,
              "onUpdate:modelValue": Q[20] || (Q[20] = (ee) => x.value.alt = ee),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            N(ol, {
              modelValue: x.value.public,
              "onUpdate:modelValue": Q[21] || (Q[21] = (ee) => x.value.public = ee),
              disabled: !!x.value.references
            }, {
              default: re(() => [
                Y(f(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: I(x.value.id) + "?download=1"
            }, f(e.t("دریافت فایل", "Download")), 9, Zp),
            g.value ? (u(), m("p", _p, f(g.value), 1)) : P("", !0),
            v("button", { disabled: p.value }, f(e.t("ذخیرهٔ فایل", "Save file")), 9, ey),
            v("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!x.value.references,
              onClick: Q[22] || (Q[22] = (ee) => Ze(!0))
            }, f(e.t("حذف فایل", "Delete file")), 9, ty)
          ], 32)) : P("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), La = /* @__PURE__ */ ql({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = T(!1), a = t, n = document.body.dataset.media !== "false";
    return (i, s) => n ? (u(), m(D, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, f(e.label), 1),
      (u(), he(Pu, { to: "body" }, [
        N(_t, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: re(() => [
            l.value ? (u(), he(Uo, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                a("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : P("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : P("", !0);
  }
}), ly = ["id"], ay = ["aria-pressed", "onClick"], ny = { class: "pub-grid" }, iy = ["placeholder", "aria-label"], sy = { class: "pub-line" }, oy = { key: 0 }, uy = ["onClick", "aria-pressed"], ry = ["title"], dy = {
  key: 0,
  "aria-hidden": "true"
}, cy = ["value"], fy = { key: 0 }, vy = { key: 0 }, my = { class: "pub-line" }, hy = ["aria-label"], py = {
  key: 0,
  class: "pub-check"
}, yy = ["onUpdate:modelValue"], gy = ["value"], by = { class: "pub-line" }, ky = ["src"], wy = ["onClick"], Cy = { key: 6 }, $y = { class: "pub-line" }, Sy = ["onUpdate:modelValue", "aria-label"], xy = { class: "pub-check" }, Vy = ["disabled"], Iy = ["href"], Py = ["disabled"], Ty = {
  role: "status",
  "aria-live": "polite"
}, Ao = /* @__PURE__ */ ql({
  __name: "Publishing",
  props: {
    t: { type: Function },
    module: {}
  },
  setup(e) {
    const t = e.module === "navigation", l = "/api/v1/" + e.module, a = {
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
    }, n = {
      header: e.t("بالای سایت", "Header"),
      mobile: e.t("موبایل", "Mobile"),
      account: e.t("حساب", "Account"),
      footer: e.t("پایین سایت", "Footer")
    }, i = T([]), s = T([]), o = T([]), d = T([]), r = T({}), c = T("page"), h = T("header"), p = T(!1), g = T(""), b = T(""), w = T(""), x = T(""), k = T({}), U = T({}), R = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function I(S) {
      const V = S ? { ...i.value.find((C) => C.id === S.id) || S } : t ? {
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
      r.value = {
        title: "",
        parent: "",
        position: 0,
        image: "",
        published: !1,
        ...V
      }, x.value = (V.tags || []).join("، ");
      for (const C of Object.keys(R)) {
        const O = V[C] ? new Date(V[C]) : null, ce = O ? new Date(O.getTime() - O.getTimezoneOffset() * 6e4).toISOString() : "";
        k.value[C] = ce.slice(0, 10), U.value[C] = ce.slice(11, 16) || "00:00";
      }
    }
    I();
    async function M(S, V = "GET", C) {
      const O = await fetch(S, {
        method: V,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: C ? JSON.stringify(C) : void 0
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
    async function q(S) {
      if (!p.value) {
        p.value = !0, g.value = "";
        try {
          await S();
        } catch (V) {
          g.value = V.message;
        } finally {
          p.value = !1;
        }
      }
    }
    async function G() {
      const [S, V, C] = await Promise.all([
        M(l),
        M("/api/v1/catalog/taxonomy"),
        t ? M("/api/v1/content") : null
      ]);
      i.value = S, o.value = V.terms, s.value = C || S, await H();
    }
    async function H() {
      const S = await M(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(w.value)
      ), V = d.value.filter(
        (C) => {
          var O;
          return r.value.target === C.id || ((O = r.value.products) == null ? void 0 : O.includes(C.id));
        }
      );
      d.value = [
        ...new Map([...V, ...S].map((C) => [C.id, C])).values()
      ];
    }
    function se(S) {
      t ? h.value = S : c.value = S, b.value = "", g.value = "", I();
    }
    const me = ae(
      () => i.value.filter(
        (S) => t ? S.location === h.value : S.kind === c.value
      )
    );
    function pe(S, V) {
      const C = [S.title || S.name];
      let O = S.parent;
      for (; O && C.length < 10; ) {
        const ce = V.find((Me) => Me.id === O);
        if (!ce) break;
        C.unshift(ce.title || ce.name), O = ce.parent;
      }
      return C.join(" / ");
    }
    const B = ae(() => {
      const S = t ? me.value : i.value.filter((Le) => Le.kind === "category"), V = /* @__PURE__ */ new Map(), C = new Set(S.map((Le) => Le.id));
      for (const Le of S) {
        const Te = C.has(Le.parent) ? Le.parent : "";
        V.has(Te) || V.set(Te, []), V.get(Te).push(Le);
      }
      const O = [], ce = /* @__PURE__ */ new Set();
      function Me(Le, Te, Ve) {
        for (const Be of (V.get(Le) || []).sort((Ze, ye) => Ze.position - ye.position || Ze.title.localeCompare(ye.title, "fa"))) {
          if (ce.has(Be.id)) continue;
          ce.add(Be.id);
          const Ze = Ve || Be.id === r.value.id;
          O.push({ ...Be, depth: Te, omit: Ze, label: pe(Be, S), branch: V.has(Be.id) }), Me(Be.id, Te + 1, Ze);
        }
      }
      return Me("", 0, !1), O;
    }), L = ae(() => B.value.filter((S) => !S.omit)), W = ae(() => (t || c.value === "category" ? B.value : me.value.map((V) => ({ ...V, label: pe(V, i.value), depth: 0 }))).filter((V) => $t(V.label).includes($t(b.value))));
    function F(S) {
      const V = S === "product" ? d.value : S === "brand" || S === "category" ? o.value.filter((O) => O.kind === S) : s.value.filter(
        (O) => O.kind === (S === "topic" ? "category" : S)
      ), C = V.map((O) => ({ value: O.id, label: pe(O, V) }));
      if (S === "product")
        for (const O of t ? [r.value.target] : r.value.products || [])
          O && !C.some((ce) => ce.value === O) && C.push({
            value: O,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + O.slice(0, 8)
          });
      return C;
    }
    async function z(S = !1) {
      if (!S && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const V = { ...r.value };
      delete V.label, !(S && !await Ft(e.t("این مورد حذف شود؟", "Delete this entry?"))) && q(async () => {
        if (!t) {
          V.tags = x.value.split(/[,،]/).map((C) => C.trim()).filter(Boolean);
          for (const C of Object.keys(R))
            V[C] = k.value[C] ? (/* @__PURE__ */ new Date(
              k.value[C] + "T" + (U.value[C] || "00:00")
            )).toISOString() : null;
        }
        await M(
          l + (V.id ? "/" + V.id : ""),
          S ? "DELETE" : V.id ? "PUT" : "POST",
          S ? { revision: V.revision } : V
        ), I(), await G(), g.value = S ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function be(S) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[S.kind] + "/" + encodeURIComponent(S.slug);
    }
    return (S, V) => (u(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: V[25] || (V[25] = Oe((C) => C.target.open && q(G), ["self"]))
    }, [
      v("summary", null, f(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (u(!0), m(D, null, oe(t ? n : a, (C, O) => (u(), m("button", {
          "aria-pressed": O === (t ? h.value : c.value),
          onClick: (ce) => se(String(O))
        }, f(C), 9, ay))), 256))
      ]),
      v("div", ny, [
        v("div", null, [
          we(v("input", {
            type: "search",
            "onUpdate:modelValue": V[0] || (V[0] = (C) => b.value = C),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, iy), [
            [De, b.value]
          ]),
          v("div", sy, [
            v("button", {
              class: "link",
              onClick: V[1] || (V[1] = (C) => I())
            }, f(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: V[2] || (V[2] = (C) => q(G))
            }, f(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !W.value.length && !p.value ? (u(), m("p", oy, f(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : P("", !0),
          v("ul", null, [
            (u(!0), m(D, null, oe(W.value, (C) => (u(), m("li", {
              key: C.id,
              class: nt({ child: C.depth }),
              style: nl({ paddingInlineStart: Math.min(C.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (O) => I(C),
                "aria-pressed": r.value.id === C.id
              }, [
                v("bdi", {
                  title: C.label
                }, [
                  C.depth ? (u(), m("span", dy, "↳ ")) : P("", !0),
                  Y(f(C.depth && !b.value ? C.title : C.label), 1)
                ], 8, ry),
                v("small", null, f(C.published ? C.start && Date.parse(C.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : C.end && Date.parse(C.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, uy)
            ], 6))), 128))
          ])
        ]),
        (u(), m("form", {
          onSubmit: V[24] || (V[24] = Oe((C) => z(), ["prevent"])),
          key: r.value.id || c.value + h.value
        }, [
          v("label", null, [
            Y(f(e.t("عنوان", "Title")), 1),
            we(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": V[3] || (V[3] = (C) => r.value.title = C),
              dir: "auto"
            }, null, 512), [
              [De, r.value.title]
            ])
          ]),
          t ? (u(), m(D, { key: 0 }, [
            v("label", null, [
              Y(f(e.t("نوع مقصد", "Destination type")), 1),
              N(Xe, null, {
                default: re(() => [
                  we(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": V[4] || (V[4] = (C) => r.value.kind = C),
                    onChange: V[5] || (V[5] = (C) => {
                      r.value.target = "", r.value.auto = !1;
                    })
                  }, [
                    (u(), m(D, null, oe(a, (C, O) => v("option", { value: O }, f(C), 9, cy)), 64))
                  ], 544), [
                    [tt, r.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            r.value.kind === "link" ? (u(), m("label", fy, [
              Y(f(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              we(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": V[6] || (V[6] = (C) => r.value.target = C),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [De, r.value.target]
              ])
            ])) : P("", !0)
          ], 64)) : (u(), m(D, { key: 1 }, [
            v("label", null, [
              Y(f(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              we(v("input", {
                name: "slug",
                "onUpdate:modelValue": V[7] || (V[7] = (C) => r.value.slug = C),
                dir: "auto"
              }, null, 512), [
                [De, r.value.slug]
              ])
            ]),
            c.value === "banner" ? (u(), m("label", vy, [
              Y(f(e.t("پیوند بنر", "Banner URL")), 1),
              we(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": V[8] || (V[8] = (C) => r.value.link = C)
              }, null, 512), [
                [De, r.value.link]
              ])
            ])) : (u(), m(D, { key: 1 }, [
              v("label", null, [
                Y(f(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                we(v("textarea", {
                  "onUpdate:modelValue": V[9] || (V[9] = (C) => r.value.summary = C),
                  rows: "2"
                }, null, 512), [
                  [De, r.value.summary]
                ])
              ]),
              v("label", null, [
                Y(f(e.t("متن", "Body")), 1),
                we(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": V[10] || (V[10] = (C) => r.value.body = C),
                  rows: "6"
                }, null, 512), [
                  [De, r.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (u(), m(D, { key: 2 }, [
              v("label", null, [
                Y(f(e.t("نویسنده", "Author")), 1),
                we(v("input", {
                  "onUpdate:modelValue": V[11] || (V[11] = (C) => r.value.author = C)
                }, null, 512), [
                  [De, r.value.author]
                ])
              ]),
              v("label", null, [
                Y(f(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                we(v("input", {
                  "onUpdate:modelValue": V[12] || (V[12] = (C) => x.value = C)
                }, null, 512), [
                  [De, x.value]
                ])
              ])
            ], 64)) : P("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (u(), he(Dt, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": V[13] || (V[13] = (C) => r.value.parent = C),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...L.value.map((C) => ({ label: C.label, value: C.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : P("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (u(), m(D, { key: 3 }, [
            v("div", my, [
              we(v("input", {
                "onUpdate:modelValue": V[14] || (V[14] = (C) => w.value = C),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: V[15] || (V[15] = Zt(Oe((C) => q(H), ["prevent"]), ["enter"]))
              }, null, 40, hy), [
                [De, w.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: V[16] || (V[16] = (C) => q(H))
              }, f(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? P("", !0) : (u(), he(Dt, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": V[17] || (V[17] = (C) => r.value.products = C),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: F("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : P("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (u(), m(D, { key: 4 }, [
            N(Dt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": V[18] || (V[18] = (C) => r.value.target = C),
              options: F(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (u(), m("label", py, [
              we(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": V[19] || (V[19] = (C) => r.value.auto = C)
              }, null, 512), [
                [Ma, r.value.auto]
              ]),
              Y(f(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : P("", !0)
          ], 64)) : P("", !0),
          !t && c.value === "collection" ? (u(), m(D, { key: 5 }, [
            (u(), m(D, null, oe(["category", "brand"], (C) => v("label", null, [
              Y(f(C === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              N(Xe, null, {
                default: re(() => [
                  we(v("select", {
                    "onUpdate:modelValue": (O) => r.value[C] = O
                  }, [
                    V[26] || (V[26] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(D, null, oe(F(C), (O) => (u(), m("option", {
                      value: O.value
                    }, f(O.label), 9, gy))), 256))
                  ], 8, yy), [
                    [tt, r.value[C]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            v("label", null, [
              Y(f(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              we(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": V[20] || (V[20] = (C) => r.value.maxPrice = C)
              }, null, 512), [
                [
                  De,
                  r.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : P("", !0),
          (u(!0), m(D, null, oe(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (C) => (u(), m("div", by, [
            r.value[C] ? (u(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[C] + "?thumb=1",
              alt: ""
            }, null, 8, ky)) : P("", !0),
            N(La, {
              t: e.t,
              label: C === "icon" ? e.t("انتخاب آیکون", "Pick icon") : C === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (O) => r.value[C] = O
            }, null, 8, ["t", "label", "onPick"]),
            r.value[C] ? (u(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (O) => r.value[C] = ""
            }, f(e.t("برداشتن", "Remove")), 9, wy)) : P("", !0)
          ]))), 256)),
          v("label", null, [
            Y(f(e.t("ترتیب", "Position")), 1),
            we(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": V[21] || (V[21] = (C) => r.value.position = C),
              required: ""
            }, null, 512), [
              [
                De,
                r.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? P("", !0) : (u(), m("details", Cy, [
            v("summary", null, f(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (u(), m(D, null, oe(R, (C, O) => v("div", $y, [
              N(ja, {
                modelValue: k.value[O],
                "onUpdate:modelValue": (ce) => k.value[O] = ce,
                label: C,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              we(v("input", {
                type: "time",
                "onUpdate:modelValue": (ce) => U.value[O] = ce,
                "aria-label": C
              }, null, 8, Sy), [
                [De, U.value[O]]
              ])
            ])), 64))
          ])),
          v("label", xy, [
            we(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": V[22] || (V[22] = (C) => r.value.published = C)
            }, null, 512), [
              [Ma, r.value.published]
            ]),
            Y(f(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: p.value }, f(e.t("ذخیره تغییرها", "Save entry")), 9, Vy),
          !t && r.value.id && r.value.published && c.value !== "banner" ? (u(), m("a", {
            key: 7,
            href: be(r.value),
            target: "_blank",
            rel: "noopener"
          }, f(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Iy)) : P("", !0),
          r.value.id ? (u(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: p.value,
            onClick: V[23] || (V[23] = (C) => z(!0))
          }, f(e.t("حذف مورد", "Delete entry")), 9, Py)) : P("", !0),
          v("p", Ty, f(p.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, ly));
  }
}), Uy = (e) => () => ge(Ao, { t: e, module: "content" }), Ay = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Uy
}, Symbol.toStringTag, { value: "Module" })), Ey = kt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), Oy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ey
}, Symbol.toStringTag, { value: "Module" })), Ry = kt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), My = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ry
}, Symbol.toStringTag, { value: "Module" })), Ny = kt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), jy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ny
}, Symbol.toStringTag, { value: "Module" })), qy = kt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), Dy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: qy
}, Symbol.toStringTag, { value: "Module" })), Ly = (e) => {
  const t = T(!1);
  return () => ge("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ge("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ge(Uo, { t: e }) : null
  ]);
}, Fy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ly
}, Symbol.toStringTag, { value: "Module" })), By = kt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), zy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: By
}, Symbol.toStringTag, { value: "Module" })), Hy = (e) => () => ge(ri, { t: e, depth: 0, anchor: "locations" }), Wy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hy
}, Symbol.toStringTag, { value: "Module" })), Ky = kt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), Jy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ky
}, Symbol.toStringTag, { value: "Module" })), Gy = (e) => () => ge(Ao, { t: e, module: "navigation" }), Xy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gy
}, Symbol.toStringTag, { value: "Module" })), Yy = kt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Qy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yy
}, Symbol.toStringTag, { value: "Module" })), Zy = kt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), _y = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zy
}, Symbol.toStringTag, { value: "Module" })), eg = kt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), tg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eg
}, Symbol.toStringTag, { value: "Module" })), lg = { class: "place-actions" }, ag = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var g, b;
    const t = e;
    function l() {
      window.location.hash = "products-new";
    }
    const a = document.documentElement.lang, n = new Intl.NumberFormat(a), i = document.body.dataset.unit === "IRT", s = [
      { key: "title", label: t.t("نام کالا", "Product"), width: 240 },
      { key: "code", label: t.t("کد کالا", "SKU"), width: 126 },
      { key: "price", label: i ? t.t("قیمت (تومان)", "Price (IRT)") : t.t("قیمت (ریال)", "Price (IRR)"), width: 145 },
      { key: "stock", label: t.t("موجودی", "Stock"), width: 105 },
      { key: "state", label: t.t("وضعیت", "Status"), width: 115 },
      { key: "barcode", label: t.t("بارکد", "Barcode"), width: 130 }
    ], o = new Set((b = (g = document.querySelector("#app")) == null ? void 0 : g.dataset.pages) == null ? void 0 : b.split(/\s+/)), d = T({}), r = T({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function c(w, x) {
      location.hash = x + "?item=" + encodeURIComponent(w.id);
    }
    async function h(w) {
      var U, R;
      const x = w.filter((I) => !(I.id in d.value)).map((I) => I.id);
      if (o.has("popular") && x.length) {
        for (const I of x) d.value[I] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(x.map((I) => ["item", I]))).then((I) => I.ok ? I.json() : null).then((I) => {
          if (I != null && I.counts) for (const M of x) d.value[M] = I.counts[M] ?? 0;
        }).catch(() => {
        });
      }
      const k = new URLSearchParams();
      for (const I of w) !I.photo && !(I.id in r.value) && (r.value[I.id] = null, k.append("preview", I.id));
      if (k.size)
        try {
          const I = await fetch("/api/v1/catalog/variants?" + k);
          if (!I.ok) throw Error();
          for (const M of (await I.json()).rows) r.value[M.item.id] = ((R = (U = M.images) == null ? void 0 : U[0]) == null ? void 0 : R.url) || null;
        } catch {
        }
    }
    const p = ae(() => t.rows.map((w) => {
      var x, k;
      return {
        likes: d.value[w.item.id] ?? "—",
        id: w.item.id,
        title: w.item.title,
        code: w.item.code,
        price: w.price / (i ? 10 : 1),
        stock: w.item.totalInventory,
        barcode: w.item.barcode,
        photo: ((k = (x = w.images) == null ? void 0 : x[0]) == null ? void 0 : k.url) || r.value[w.item.id],
        state: w.item.isActive ? w.item.isSellable ? w.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: w
      };
    }));
    return (w, x) => (u(), he(Dl, {
      "action-width": 198,
      onVisible: h,
      rows: p.value,
      columns: s,
      locale: K(a),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: re(() => [
        N(et, {
          class: "add-action",
          onClick: x[0] || (x[0] = (k) => l())
        }, {
          default: re(() => [
            Y(f(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": re(({ row: k }) => [
        v("span", {
          class: nt(["state-chip", k.source.item.isActive && k.source.item.isSellable && k.stock > 0 ? "success" : "warning"])
        }, f(k.state), 3)
      ]),
      "cell-price": re(({ value: k }) => [
        Y(f(K(n).format(k)), 1)
      ]),
      "cell-stock": re(({ value: k }) => [
        Y(f(K(n).format(k)), 1)
      ]),
      actions: re(({ row: k }) => [
        v("div", lg, [
          K(o).has("ratings") ? (u(), he(Pt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (U) => c(k, "ratings")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          K(o).has("reviews") ? (u(), he(Pt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (U) => c(k, "reviews")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          N(Pt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + k.title,
            onClick: (U) => w.$emit("edit", k.source)
          }, null, 8, ["label", "onClick"]),
          N(Pt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + k.title,
            onClick: (U) => w.$emit("remove", k.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function ng(e) {
  const t = T(""), l = T(), a = T([]), n = T([]), i = T(), s = T(""), o = T(!1);
  async function d(g) {
    if (!(o.value || !await Ft(e("این قلم حذف شود؟ ", "Delete this item? ") + g.item.title + " · " + g.item.code))) {
      o.value = !0;
      try {
        const b = await fetch("/v1/api/Item/" + encodeURIComponent(g.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!b.ok) {
          s.value = b.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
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
    const g = await fetch("/api/v1/catalog/variants");
    if (!g.ok) throw Error();
    const b = await g.json();
    a.value = b.rows, n.value = b.units;
  }
  function c() {
    var b;
    const g = location.hash.slice(1);
    if (g === "products" && (i.value = void 0), g.startsWith("products-edit-")) {
      i.value = a.value.find((x) => x.item.id === g.slice(14)), l.value = void 0, t.value = "";
      const w = i.value;
      w && !((b = w.images) != null && b.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(w.item.id)).then((x) => x.json()).then((x) => {
        var k, U, R;
        i.value === w && (t.value = ((R = (U = (k = x.rows[0]) == null ? void 0 : k.images) == null ? void 0 : U[0]) == null ? void 0 : R.url) || "");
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
  async function h(g) {
    g.preventDefault();
    const b = i.value;
    if (!b || o.value) return;
    const w = new FormData(g.target), x = (U) => w.get(U) === "" ? null : Number(w.get(U)), k = {
      Media: l.value,
      Revision: b.revision,
      Code: w.get("code"),
      Barcode: w.get("barcode") || null,
      IsActive: w.has("active"),
      IsSellable: w.has("sellable"),
      Price: x("price"),
      Stock: x("stock"),
      TaxRate: x("tax"),
      DutyRate: x("duty"),
      PrimaryUnitId: w.get("primary") || null,
      SecondaryUnitId: w.get("secondary") || null,
      UnitsRatio: x("ratio"),
      ConsumerFee: x("consumerFee"),
      Weight: x("weight"),
      Volume: x("volume")
    };
    o.value = !0;
    try {
      const U = await fetch("/api/v1/catalog/variants/" + b.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(k) });
      if (U.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!U.ok) throw Error();
      await r(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function p(g) {
    var U, R;
    const b = g.item, w = (I, M, q, G = "number", H = {}) => ge("label", [I, ge("input", { type: G, name: M, value: q, dir: "ltr", min: 0, step: "any", ...H })]), x = (I, M, q) => ge("label", [I, ge(Xe, {}, () => ge("select", { name: M, value: (q == null ? void 0 : q.id) || "" }, [ge("option", { value: "" }, "—"), ...n.value.map((G) => ge("option", { value: G.id }, G.title))]))]), k = (I, M, q) => ge("label", { class: "check" }, [ge("input", { type: "checkbox", name: I, checked: q }), M]);
    return ge("form", { key: b.id, onSubmit: h }, [
      ge("h2", b.title),
      t.value && !((U = l.value) != null && U.length) ? ge("img", { src: t.value, alt: b.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ge("div", { class: "gallery" }, (l.value ?? ((R = g.images) == null ? void 0 : R.map((I) => I.url)) ?? []).map((I, M, q) => ge("div", { key: I }, [
        ge("img", { src: I, alt: b.title, width: 72, height: 72 }),
        ge("button", { type: "button", class: "link", disabled: M === 0, onClick: () => l.value = [I, ...q.filter((G) => G !== I)] }, e("تصویر اصلی", "Cover")),
        ge("button", { type: "button", class: "link", onClick: () => l.value = q.filter((G) => G !== I) }, e("برداشتن", "Remove"))
      ]))),
      ge(La, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (I) => {
        var q;
        const M = l.value ?? ((q = g.images) == null ? void 0 : q.map((G) => G.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...M, "/media/library/" + I]));
      } }),
      ge("div", { class: "pair" }, [w(e("کد کالا", "SKU"), "code", b.code, "text", { required: !0 }), w(e("بارکد", "Barcode"), "barcode", b.barcode, "text")]),
      ge("div", { class: "pair" }, [w(e("قیمت به ریال", "Price in IRR"), "price", g.price, "number", { required: !0, min: 1, step: 1 }), w(e("موجودی", "Stock"), "stock", b.totalInventory, "number", { required: !0, step: 1 })]),
      ge("div", { class: "pair" }, [x(e("واحد اصلی", "Primary unit"), "primary", b.primaryUnit), x(e("واحد دوم", "Secondary unit"), "secondary", b.secondaryUnit)]),
      ge("div", { class: "pair" }, [w(e("وزن", "Weight"), "weight", b.weight), w(e("حجم", "Volume"), "volume", b.volume)]),
      w(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", b.consumerFee),
      w(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", b.unitsRatio),
      ge("div", { class: "pair" }, [w(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", b.taxRate), w(e("نرخ عوارض", "Duty rate"), "duty", b.dutyRate)]),
      ge("div", { class: "pair" }, [k("active", e("فعال", "Active"), b.isActive), k("sellable", e("قابل فروش", "Sellable"), b.isSellable)]),
      ge("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ge("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ge("section", { id: "products" }, [
    s.value ? ge("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : ge(ag, { rows: a.value, t: e, onRemove: d, onEdit: (g) => {
      s.value = "", location.hash = "products-edit-" + g.item.id;
    } })
  ]);
}
const ig = "after", sg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ng,
  placement: ig
}, Symbol.toStringTag, { value: "Module" })), og = (e) => () => ge(ri, { t: e, depth: 1, anchor: "provinces" }), ug = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: og
}, Symbol.toStringTag, { value: "Module" })), rg = ["id"], dg = {
  key: 0,
  class: "subject-heading"
}, cg = ["src"], fg = ["href"], vg = { href: "#products" }, mg = {
  key: 1,
  role: "alert"
}, hg = {
  key: 2,
  role: "status"
}, pg = { class: "place-actions" }, yg = { key: 4 }, gg = {
  key: 0,
  role: "alert"
}, bg = ["disabled"], Eo = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), a = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), n = T([]), i = T(!1), s = T(""), o = T(""), d = T(), r = T(""), c = T(!1), h = T(), p = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let g = 0;
    async function b() {
      var I, M;
      const [x, k] = location.hash.slice(1).split("?"), U = ++g;
      if (x !== e.kind) return;
      const R = o.value = new URLSearchParams(k).get("item") || "";
      i.value = !0, s.value = "", n.value = [], d.value = null;
      try {
        const q = await He(l + "?authors=1&item=" + encodeURIComponent(R)), G = t ? q.reviews : q, H = new Set(G.map((pe) => t ? pe.item : pe.kind === "product" ? pe.key : null).filter(Boolean));
        R && H.add(R);
        const se = new URLSearchParams();
        for (const pe of H) se.append("preview", pe);
        const me = /* @__PURE__ */ new Map();
        if (se.size) {
          const pe = await He("/api/v1/catalog/variants?" + se).catch(() => null);
          for (const B of (pe == null ? void 0 : pe.rows) || []) me.set(B.item.id, { title: B.item.title, code: B.item.code, photo: (M = (I = B.images) == null ? void 0 : I[0]) == null ? void 0 : M.url });
        }
        if (U !== g) return;
        d.value = me.get(R), n.value = G.map((pe, B) => {
          var L, W, F, z;
          return { ...pe, ...me.get(pe.item || pe.key) || { title: ((W = (L = q.items) == null ? void 0 : L[B]) == null ? void 0 : W.name) || (pe.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((z = (F = q.items) == null ? void 0 : F[B]) == null ? void 0 : z.code) || "–" }, author: pe.author || e.t("مشتری", "Customer"), score: "★".repeat(pe.stars || 0) };
        }), R || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: G.length }));
      } catch {
        U === g && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        U === g && (i.value = !1);
      }
    }
    async function w(x, k) {
      if (!(i.value || k === !1 && !await Ft(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await He(l + "/" + x.id, "put", k === void 0 ? { reply: r.value.trim() } : { approve: k }), c.value = !1, await b();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return St(() => {
      window.addEventListener("hashchange", b), b();
    }), Bt(() => {
      g++, window.removeEventListener("hashchange", b);
    }), (x, k) => {
      var U, R, I;
      return u(), m("section", { id: e.kind }, [
        v("h2", null, f(K(a)), 1),
        o.value ? (u(), m("div", dg, [
          (U = d.value) != null && U.photo ? (u(), m("img", {
            key: 0,
            src: d.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, cg)) : P("", !0),
          v("strong", null, f((R = d.value) == null ? void 0 : R.title) + " · " + f((I = d.value) == null ? void 0 : I.code), 1),
          v("a", {
            href: "#" + e.kind
          }, f(e.t("همه", "All")), 9, fg),
          v("a", vg, f(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : P("", !0),
        s.value && !c.value ? (u(), m("p", mg, f(s.value), 1)) : i.value ? (u(), m("p", hg, f(e.t("در حال دریافت…", "Loading…")), 1)) : n.value.length ? (u(), he(Dl, {
          key: 3,
          columns: p,
          rows: n.value,
          title: K(a),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: re(({ row: M }) => [
            v("div", pg, [
              t ? (u(), he(Pt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (q) => {
                  h.value = M, r.value = M.reply || "", c.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : P("", !0),
              N(Pt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (q) => w(M, !0)
              }, null, 8, ["label", "onClick"]),
              N(Pt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (q) => w(M, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (u(), m("p", yg, f(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (u(), he(_t, {
          key: 5,
          modelValue: c.value,
          "onUpdate:modelValue": k[2] || (k[2] = (M) => c.value = M),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: re(() => {
            var M;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: k[1] || (k[1] = Oe((q) => w(h.value), ["prevent"]))
              }, [
                v("blockquote", null, f((M = h.value) == null ? void 0 : M.text), 1),
                v("label", null, [
                  Y(f(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  we(v("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": k[0] || (k[0] = (q) => r.value = q)
                  }, null, 512), [
                    [De, r.value]
                  ])
                ]),
                s.value ? (u(), m("p", gg, f(s.value), 1)) : P("", !0),
                v("button", {
                  class: "add-action",
                  disabled: i.value || !r.value.trim()
                }, f(e.t("ثبت پاسخ", "Save reply")), 9, bg)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : P("", !0)
      ], 8, rg);
    };
  }
}, kg = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), he(Eo, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, wg = (e) => () => ge(kg, { t: e }), Cg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wg
}, Symbol.toStringTag, { value: "Module" })), $g = kt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Sg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $g
}, Symbol.toStringTag, { value: "Module" })), xg = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), he(Eo, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, Vg = (e) => () => ge(xg, { t: e }), Ig = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vg
}, Symbol.toStringTag, { value: "Module" })), Pg = kt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), Tg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Pg
}, Symbol.toStringTag, { value: "Module" })), Ug = { class: "term-tree" }, Ag = ["aria-expanded", "disabled", "aria-label", "onClick"], Eg = ["aria-pressed", "onClick"], Og = { key: 0 }, Rg = { key: 0 }, Mg = {
  __name: "TermTree",
  props: ["nodes", "selected", "t"],
  emits: ["pick"],
  setup(e) {
    const t = e, l = T(""), a = T(/* @__PURE__ */ new Set()), n = ae(() => {
      const s = $t(l.value);
      function o(d, r) {
        return d.flatMap((c) => {
          const h = c.children || [], p = !!s || !a.value.has(c.id), g = p ? o(h, r + 1) : [];
          return s && !$t(c.name).includes(s) && !g.length ? [] : [{ ...c, depth: r, open: p, count: h.length }, ...g];
        });
      }
      return o(t.nodes, 0);
    });
    function i(s) {
      a.value.delete(s) || a.value.add(s);
    }
    return (s, o) => (u(), m("div", Ug, [
      N(So, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => l.value = d),
        label: e.t("جست‌وجوی عنوان", "Search by name")
      }, {
        default: re(() => [
          N(We, { name: "search" })
        ]),
        _: 1
      }, 8, ["modelValue", "label"]),
      v("ul", null, [
        (u(!0), m(D, null, oe(n.value, (d) => (u(), m("li", {
          key: d.id,
          style: nl({ paddingInlineStart: Math.min(d.depth, 8) * 14 + "px" })
        }, [
          d.count ? (u(), m("button", {
            key: 0,
            type: "button",
            "aria-expanded": d.open,
            disabled: !!l.value,
            "aria-label": e.t("زیرشاخه‌های ", "Children of ") + d.name,
            onClick: (r) => i(d.id)
          }, [
            N(We, {
              name: d.open ? "chevron-down" : "chevron-left"
            }, null, 8, ["name"])
          ], 8, Ag)) : (u(), he(We, {
            key: 1,
            name: "tags",
            size: 15
          })),
          v("button", {
            type: "button",
            class: "tax-entry",
            "aria-pressed": d.id === e.selected,
            onClick: (r) => s.$emit("pick", d.id)
          }, [
            Y(f(d.name), 1),
            d.count ? (u(), m("small", Og, f(d.count.toLocaleString("fa")), 1)) : P("", !0)
          ], 8, Eg)
        ], 4))), 128))
      ]),
      n.value.length ? P("", !0) : (u(), m("p", Rg, f(e.t("موردی پیدا نشد.", "No matches.")), 1))
    ]));
  }
}, Ng = ["disabled", "aria-pressed", "onClick"], jg = {
  key: 0,
  role: "alert"
}, qg = {
  key: 1,
  role: "status"
}, Dg = ["inert"], Lg = { key: 0 }, Fg = { value: "" }, Bg = ["disabled", "value"], zg = {
  key: 1,
  class: "pair"
}, Hg = {
  key: 0,
  class: "tax-asset"
}, Wg = {
  key: 1,
  class: "tax-asset"
}, Kg = ["value"], Jg = { key: 0 }, Gg = { key: 1 }, Xg = ["aria-pressed", "onClick"], Yg = { key: 0 }, Qg = ["value"], Zg = { key: 0 }, _g = { key: 1 }, eb = ["value"], tb = ["onUpdate:modelValue"], lb = ["value"], ab = ["onUpdate:modelValue", "inputmode"], nb = /* @__PURE__ */ ql({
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
    ], a = T("category"), n = T([]), i = T([]), s = T(), o = T(""), d = T(!1), r = T(""), c = T(""), h = T(!1), p = T([]), g = T(), b = T(), w = T(""), x = T(""), k = ae(() => {
      const F = [];
      function z(be, S) {
        for (const V of be) {
          const C = S + V.name;
          F.push({ id: V.id, name: C }), z(V.children || [], C + " / ");
        }
      }
      return z(i.value, ""), F;
    }), U = ae(() => n.value.filter((F) => F.kind === "brand")), R = ae(() => n.value.filter((F) => F.kind === "attribute")), I = ae(
      () => a.value === "category" ? k.value : a.value === "brand" ? U.value : R.value
    );
    async function M(F, z = "GET", be) {
      const S = await fetch("/api/v1/catalog/" + F, {
        method: z,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(be),
        cache: "no-store"
      });
      if (!S.ok) throw S.status;
      if (S.status !== 204) return S.json();
    }
    async function q(F) {
      if (!d.value) {
        d.value = !0, r.value = "", c.value = "";
        try {
          await F();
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
          d.value = !1;
        }
      }
    }
    async function G() {
      const F = await M("taxonomy");
      n.value = F.terms, i.value = F.tree, h.value = !0;
    }
    function H(F = "") {
      var be;
      const z = n.value.find((S) => S.id === F);
      s.value = z ? { ...z, parent: z.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: a.value,
        ...a.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((be = z == null ? void 0 : z.options) == null ? void 0 : be.join(`
`)) || "";
    }
    function se(F) {
      q(async () => {
        a.value = F, s.value = void 0, g.value = void 0, b.value = void 0, await G(), F === "group" && await B("");
      });
    }
    function me() {
      q(async () => {
        const F = { ...s.value };
        F.kind === "attribute" && (F.options = F.type === "choice" ? o.value.split(/\r?\n/).map((z) => z.trim()).filter(Boolean) : []), await M(F.id ? "terms/" + F.id : "terms", F.id ? "PUT" : "POST", F), s.value = void 0, await G(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function pe() {
      const F = s.value;
      await Ft(e.t("حذف شود؟ ", "Delete? ") + F.name) && q(async () => {
        await M("terms/" + F.id, "DELETE", { revision: F.revision }), s.value = void 0, await G(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function B(F) {
      const z = await M(
        "groups?" + (F ? "after=" + F + "&" : "") + "q=" + encodeURIComponent(w.value)
      );
      p.value = z, x.value = F, g.value = void 0, b.value = void 0;
    }
    function L(F) {
      q(async () => {
        const z = await M("groups/" + F.id);
        g.value = F, b.value = z;
      });
    }
    function W() {
      q(async () => {
        const F = b.value, z = Object.fromEntries(
          Object.entries(F.values).filter(([, be]) => be == null ? void 0 : be.trim())
        );
        await M("groups/" + g.value.id, "PUT", {
          ...F,
          values: z,
          primary: F.categories.length === 1 ? F.categories[0] : F.categories.length ? F.primary : ""
        }), F.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (F, z) => {
      var be;
      return u(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: z[18] || (z[18] = (S) => {
          S.target.open && !h.value && se("category");
        })
      }, [
        v("summary", null, f(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        v("nav", null, [
          (u(), m(D, null, oe(t, ([S, V]) => v("button", {
            key: S,
            type: "button",
            disabled: d.value,
            "aria-pressed": a.value === S,
            onClick: (C) => se(S)
          }, f(V), 9, Ng)), 64))
        ]),
        c.value ? (u(), m("p", jg, f(c.value), 1)) : P("", !0),
        r.value ? (u(), m("p", qg, f(r.value), 1)) : P("", !0),
        h.value ? (u(), m("div", {
          key: 2,
          class: "tax-grid",
          inert: d.value
        }, [
          a.value !== "group" ? (u(), m(D, { key: 0 }, [
            v("div", null, [
              v("button", {
                type: "button",
                class: "add-action",
                onClick: z[0] || (z[0] = (S) => H())
              }, f(e.t("افزودن", "Add")), 1),
              (u(), he(Mg, {
                key: a.value,
                nodes: a.value === "category" ? i.value : I.value,
                selected: (be = s.value) == null ? void 0 : be.id,
                t: e.t,
                onPick: H
              }, null, 8, ["nodes", "selected", "t"]))
            ]),
            s.value ? (u(), m("form", {
              key: s.value.id,
              onSubmit: Oe(me, ["prevent"])
            }, [
              N(Ye, {
                modelValue: s.value.name,
                "onUpdate:modelValue": z[1] || (z[1] = (S) => s.value.name = S),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              N(Ye, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": z[2] || (z[2] = (S) => s.value.slug = S),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              N(Ye, {
                modelValue: s.value.position,
                "onUpdate:modelValue": z[3] || (z[3] = (S) => s.value.position = S),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              a.value === "category" ? (u(), m("label", Lg, [
                Y(f(e.t("والد", "Parent")), 1),
                N(Xe, null, {
                  default: re(() => [
                    we(v("select", {
                      "onUpdate:modelValue": z[4] || (z[4] = (S) => s.value.parent = S)
                    }, [
                      v("option", Fg, f(e.t("ریشه", "Root")), 1),
                      (u(!0), m(D, null, oe(k.value, (S) => (u(), m("option", {
                        key: S.id,
                        disabled: S.id === s.value.id,
                        value: S.id
                      }, f(S.name), 9, Bg))), 128))
                    ], 512), [
                      [tt, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              a.value !== "attribute" ? (u(), m("div", zg, [
                N(Ye, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": z[5] || (z[5] = (S) => s.value.image = S),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                N(Ye, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": z[6] || (z[6] = (S) => s.value.icon = S),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                N(La, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: z[7] || (z[7] = (S) => {
                    s.value && (s.value.image = S);
                  })
                }, null, 8, ["t", "label"]),
                N(La, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: z[8] || (z[8] = (S) => {
                    s.value && (s.value.icon = S);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (u(), m("small", Hg, "media/taxonomy/" + f(s.value.image) + ".webp", 1)) : P("", !0),
                s.value.icon ? (u(), m("small", Wg, "media/icons/" + f(s.value.icon) + ".webp", 1)) : P("", !0)
              ])) : (u(), m(D, { key: 2 }, [
                v("label", null, [
                  Y(f(e.t("نوع مقدار", "Value type")), 1),
                  N(Xe, null, {
                    default: re(() => [
                      we(v("select", {
                        "onUpdate:modelValue": z[9] || (z[9] = (S) => s.value.type = S)
                      }, [
                        (u(), m(D, null, oe(l, ([S, V]) => v("option", {
                          key: S,
                          value: S
                        }, f(V), 9, Kg)), 64))
                      ], 512), [
                        [tt, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (u(), m("label", Jg, [
                  Y(f(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  we(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": z[10] || (z[10] = (S) => o.value = S)
                  }, null, 512), [
                    [De, o.value]
                  ])
                ])) : P("", !0)
              ], 64)),
              v("button", null, f(e.t("ذخیره", "Save")), 1),
              s.value.id ? (u(), m("button", {
                key: 3,
                type: "button",
                class: "link",
                onClick: pe
              }, f(e.t("حذف", "Delete")), 1)) : P("", !0)
            ], 32)) : (u(), m("p", Gg, f(e.t(
              "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
              "Select an entry or create one."
            )), 1))
          ], 64)) : (u(), m(D, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: z[12] || (z[12] = Oe((S) => q(() => B("")), ["prevent"]))
              }, [
                N(Ye, {
                  modelValue: w.value,
                  "onUpdate:modelValue": z[11] || (z[11] = (S) => w.value = S),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, f(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (u(!0), m(D, null, oe(p.value, (S) => {
                  var V;
                  return u(), m("li", {
                    key: S.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": S.id === ((V = g.value) == null ? void 0 : V.id),
                      onClick: (C) => L(S)
                    }, f(S.name) + " · " + f(S.id), 9, Xg)
                  ]);
                }), 128))
              ]),
              p.value.length ? P("", !0) : (u(), m("p", Yg, f(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              x.value ? (u(), m("button", {
                key: 1,
                class: "link",
                onClick: z[13] || (z[13] = (S) => q(() => B("")))
              }, f(e.t("از ابتدا", "First page")), 1)) : P("", !0),
              p.value.length === 50 ? (u(), m("button", {
                key: 2,
                onClick: z[14] || (z[14] = (S) => q(() => B(p.value.at(-1).id)))
              }, f(e.t("ادامه", "More")), 1)) : P("", !0)
            ]),
            b.value && g.value ? (u(), m("form", {
              key: 0,
              onSubmit: Oe(W, ["prevent"])
            }, [
              v("h2", null, f(g.value.name), 1),
              v("label", null, [
                Y(f(e.t("برند", "Brand")), 1),
                N(Xe, null, {
                  default: re(() => [
                    we(v("select", {
                      "onUpdate:modelValue": z[15] || (z[15] = (S) => b.value.brand = S)
                    }, [
                      z[19] || (z[19] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(D, null, oe(U.value, (S) => (u(), m("option", {
                        key: S.id,
                        value: S.id
                      }, f(S.name), 9, Qg))), 128))
                    ], 512), [
                      [tt, b.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              k.value.length ? (u(), m("fieldset", Zg, [
                v("legend", null, f(e.t("دسته‌ها", "Categories")), 1),
                (u(!0), m(D, null, oe(k.value, (S) => (u(), he(ol, {
                  key: S.id,
                  value: S.id,
                  modelValue: b.value.categories,
                  "onUpdate:modelValue": z[16] || (z[16] = (V) => b.value.categories = V)
                }, {
                  default: re(() => [
                    Y(f(S.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : P("", !0),
              b.value.categories.length > 1 ? (u(), m("label", _g, [
                Y(f(e.t("دستهٔ اصلی", "Primary category")), 1),
                N(Xe, null, {
                  default: re(() => [
                    we(v("select", {
                      required: "",
                      "onUpdate:modelValue": z[17] || (z[17] = (S) => b.value.primary = S)
                    }, [
                      (u(!0), m(D, null, oe(k.value.filter(
                        (S) => b.value.categories.includes(S.id)
                      ), (S) => (u(), m("option", {
                        key: S.id,
                        value: S.id
                      }, f(S.name), 9, eb))), 128))
                    ], 512), [
                      [tt, b.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              (u(!0), m(D, null, oe(R.value, (S) => (u(), m("label", {
                key: S.id
              }, [
                Y(f(S.name) + " ", 1),
                S.type === "choice" || S.type === "boolean" ? (u(), he(Xe, { key: 0 }, {
                  default: re(() => [
                    we(v("select", {
                      "onUpdate:modelValue": (V) => b.value.values[S.id] = V
                    }, [
                      z[20] || (z[20] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(D, null, oe(S.type === "choice" ? S.options : ["true", "false"], (V) => (u(), m("option", {
                        key: V,
                        value: V
                      }, f(S.type === "boolean" ? V === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : V), 9, lb))), 128))
                    ], 8, tb), [
                      [tt, b.value.values[S.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : we((u(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (V) => b.value.values[S.id] = V,
                  inputmode: S.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, ab)), [
                  [De, b.value.values[S.id]]
                ])
              ]))), 128)),
              v("button", null, f(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : P("", !0)
          ], 64))
        ], 8, Dg)) : P("", !0)
      ], 32);
    };
  }
}), ib = (e) => () => ge(nb, { t: e }), sb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ib
}, Symbol.toStringTag, { value: "Module" })), ob = kt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), ub = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ob
}, Symbol.toStringTag, { value: "Module" })), rb = { class: "home-editor" }, db = ["disabled"], cb = ["onUpdate:modelValue"], fb = ["onUpdate:modelValue"], vb = { key: 0 }, mb = ["onUpdate:modelValue", "required"], hb = { value: "" }, pb = ["value"], yb = ["value"], gb = ["disabled", "onClick"], bb = ["disabled", "onClick"], kb = ["onClick"], wb = ["disabled", "onClick"], Cb = ["onClick"], $b = ["value"], Sb = ["disabled"], xb = { role: "status" }, Vb = ["disabled"], es = "/api/v1/themes/home", Ib = /* @__PURE__ */ ql({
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
    }, l = T(), a = T([]), n = T("banner"), i = T(""), s = T(!1);
    async function o() {
      s.value = !0;
      try {
        const [c, h] = await Promise.all([
          fetch(es),
          fetch("/api/v1/content")
        ]);
        if (!c.ok || !h.ok) throw Error();
        l.value = await c.json(), a.value = await h.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function d() {
      s.value = !0;
      try {
        const c = await fetch(es, {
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
    function r(c, h) {
      const p = l.value.sections;
      p.splice(c + h, 0, p.splice(c, 1)[0]);
    }
    return St(o), (c, h) => (u(), m("details", rb, [
      v("summary", null, f(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, f(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (u(), m("form", {
        key: 0,
        onSubmit: Oe(d, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (u(!0), m(D, null, oe(l.value.sections, (p, g) => (u(), m("div", {
            key: g,
            class: "section-row"
          }, [
            v("strong", null, f(g + 1) + " · " + f(t[p.kind]), 1),
            v("label", null, [
              Y(f(e.t("عنوان دلخواه", "Heading")), 1),
              we(v("input", {
                "onUpdate:modelValue": (b) => p.heading = b,
                maxlength: "90"
              }, null, 8, cb), [
                [De, p.heading]
              ])
            ]),
            v("label", null, [
              Y(f(p.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              we(v("input", {
                type: "number",
                "onUpdate:modelValue": (b) => p.limit = b,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, fb), [
                [
                  De,
                  p.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(p.kind) ? (u(), m("label", vb, [
              Y(f(e.t("منبع", "Source")) + " ", 1),
              N(Xe, null, {
                default: re(() => [
                  we(v("select", {
                    "onUpdate:modelValue": (b) => p.target = b,
                    required: p.kind === "showcase"
                  }, [
                    v("option", hb, f(p.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (u(!0), m(D, null, oe(a.value.filter(
                      (b) => b.kind === (p.kind === "showcase" ? "collection" : p.kind)
                    ), (b) => (u(), m("option", {
                      key: b.id,
                      value: b.id
                    }, f(b.title), 9, pb))), 128)),
                    p.target && !a.value.some((b) => b.id === p.target) ? (u(), m("option", {
                      key: 0,
                      value: p.target,
                      disabled: ""
                    }, f(e.t("حذف شده", "Deleted")), 9, yb)) : P("", !0)
                  ], 8, mb), [
                    [tt, p.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : P("", !0),
            v("nav", null, [
              v("button", {
                class: "link",
                type: "button",
                disabled: !g,
                onClick: (b) => r(g, -1)
              }, f(e.t("بالاتر", "Up")), 9, gb),
              v("button", {
                class: "link",
                type: "button",
                disabled: g === l.value.sections.length - 1,
                onClick: (b) => r(g, 1)
              }, f(e.t("پایین‌تر", "Down")), 9, bb),
              p.kind !== "products" ? (u(), m(D, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (b) => p.hidden = !p.hidden
                }, f(p.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, kb),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (b) => l.value.sections.splice(g + 1, 0, { ...p })
                }, f(e.t("تکثیر", "Duplicate")), 9, wb),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (b) => l.value.sections.splice(g, 1)
                }, f(e.t("حذف", "Delete")), 9, Cb)
              ], 64)) : P("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            Y(f(e.t("بخش جدید", "New section")), 1),
            N(Xe, null, {
              default: re(() => [
                we(v("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (p) => n.value = p)
                }, [
                  (u(!0), m(D, null, oe(Object.keys(t).filter((p) => p !== "products"), (p) => (u(), m("option", {
                    key: p,
                    value: p
                  }, f(t[p]), 9, $b))), 128))
                ], 512), [
                  [tt, n.value]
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
              onClick: h[1] || (h[1] = (p) => l.value.sections.push({
                kind: n.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, f(e.t("افزودن بخش", "Add section")), 9, Sb),
            v("button", null, f(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, db)
      ], 32)) : P("", !0),
      v("p", xb, f(i.value), 1),
      v("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, f(e.t("بازخوانی", "Reload")), 9, Vb)
    ]));
  }
}), Pb = { class: "theme-panel" }, Tb = ["disabled"], Ub = { role: "status" }, Ab = { key: 0 }, Eb = ["href"], Ob = ["disabled"], Rb = ["disabled", "onClick"], ts = "/api/v1/themes", Mb = /* @__PURE__ */ ql({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T(), l = T(!1), a = T(""), n = T(), i = ae(() => {
      var r;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((r = t.value) == null ? void 0 : r.themes) ?? []
      ];
    });
    async function s() {
      const r = await fetch(ts);
      if (!r.ok) throw Error();
      t.value = await r.json();
    }
    async function o(r, c) {
      var h;
      if (!l.value) {
        l.value = !0, a.value = "";
        try {
          if (r !== void 0) {
            const p = await fetch(ts + r, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": c ? "application/zip" : "application/json"
              },
              body: c ?? JSON.stringify({ revision: (h = t.value) == null ? void 0 : h.revision })
            });
            if (p.status === 409)
              a.value = c ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (p.status === 400 || p.status === 413)
              a.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (p.ok) a.value = c ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), c && n.value && (n.value = void 0);
            else
              throw Error();
          }
          await s();
        } catch {
          a.value = e.t(
            "دریافت وضعیت یا انجام عملیات ممکن نشد.",
            "Could not load or update themes."
          );
        } finally {
          l.value = !1;
        }
      }
    }
    function d() {
      const r = n.value;
      r && o("", r);
    }
    return St(() => o()), (r, c) => (u(), m("div", Pb, [
      N(Ib, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: Oe(d, ["prevent"])
      }, [
        N(ui, {
          modelValue: n.value,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => n.value = h),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        v("button", {
          class: "add-action",
          disabled: l.value || !n.value
        }, f(e.t("نصب قالب", "Install theme")), 9, Tb)
      ], 32),
      v("p", Ub, f(a.value), 1),
      t.value ? (u(!0), m(D, { key: 0 }, oe(i.value, (h) => (u(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        v("strong", null, [
          v("bdi", null, f(h.name), 1),
          c[3] || (c[3] = Y()),
          v("bdi", null, f(h.version), 1)
        ]),
        t.value.active === h.id ? (u(), m("small", Ab, f(e.t("فعال", "Active")), 1)) : P("", !0),
        v("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, f(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, Eb),
        t.value.previous === h.id ? (u(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[1] || (c[1] = (p) => o("/rollback"))
        }, f(e.t("بازگشت به این نسخه", "Restore this version")), 9, Ob)) : t.value.active !== h.id ? (u(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (p) => o("/" + h.id + "/activate")
        }, f(e.t("فعال‌سازی", "Activate")), 9, Rb)) : P("", !0)
      ]))), 128)) : l.value ? P("", !0) : (u(), m("button", {
        key: 1,
        onClick: c[2] || (c[2] = (h) => o())
      }, f(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), Nb = (e) => {
  const t = T(!1);
  return () => ge("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ge("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ge(Mb, { t: e }) : null
  ]);
}, jb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Nb
}, Symbol.toStringTag, { value: "Module" })), qb = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": op, "./pages/cities.ts": vp, "./pages/connections.ts": hp, "./pages/content.ts": Ay, "./pages/coupons.ts": Oy, "./pages/customers.ts": My, "./pages/inventory.ts": jy, "./pages/invoices.ts": Dy, "./pages/library.ts": Fy, "./pages/licenses.ts": zy, "./pages/locations.ts": Wy, "./pages/messages.ts": Jy, "./pages/navigation.ts": Xy, "./pages/orders.ts": Qy, "./pages/payments.ts": _y, "./pages/popular.ts": tg, "./pages/products.ts": sg, "./pages/provinces.ts": ug, "./pages/ratings.ts": Cg, "./pages/referrals.ts": Sg, "./pages/reviews.ts": Ig, "./pages/support.ts": Tg, "./pages/taxonomy.ts": sb, "./pages/team.ts": ub, "./pages/themes.ts": jb });
function Db(e, t) {
  var s, o;
  const l = ((o = (s = document.getElementById("app")) == null ? void 0 : s.dataset.grants) == null ? void 0 : o.split(" ")) || [], a = {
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
  }, n = [], i = [];
  for (const d of e) {
    const r = qb["./pages/" + d + ".ts"];
    if (!r) continue;
    const c = r.placement === "after" ? i : n, h = a[d];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? c.push(kt(h[0], d, h[1], h[2], h[3])(t)) : c.push(r.default(t));
  }
  return { before: n, after: i };
}
const Lb = { class: "dash-title" }, Fb = {
  key: 0,
  href: "#orders"
}, Bb = { key: 0 }, zb = { class: "metrics" }, Hb = ["href"], Wb = { class: "plots" }, Kb = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, Jb = ["points"], Gb = ["cx", "cy"], Xb = { class: "ring" }, Yb = { viewBox: "0 0 100 100" }, Qb = ["stroke-dasharray"], Zb = { class: "key" }, _b = { class: "latest" }, e1 = { href: "#orders" }, t1 = { key: 1 }, l1 = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = T(), a = T(!1), n = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (g) => n.format(g / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), d = ae(() => {
      var g;
      return ((g = l.value) == null ? void 0 : g.items) || [];
    }), r = ae(() => d.value.filter((g) => g.closed).length), c = ae(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        n.format(l.value.totalCount)
      ],
      [
        "wallet",
        e.t("مبلغ این صفحه", "Page total"),
        s(d.value.reduce((g, b) => g + (b.netPrice ?? b.price), 0))
      ],
      [
        "package",
        e.t("باز در این صفحه", "Open on page"),
        n.format(d.value.length - r.value)
      ],
      [
        "badge-check",
        e.t("بسته در این صفحه", "Closed on page"),
        n.format(r.value)
      ]
    ]), h = ae(() => {
      const g = d.value.slice().reverse().map((w) => w.netPrice ?? w.price), b = Math.max(1, ...g);
      return g.map((w, x) => [
        g.length === 1 ? 300 : 10 + 580 * x / (g.length - 1),
        140 - 125 * w / b
      ]);
    });
    async function p() {
      a.value = !1;
      try {
        l.value = await He("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        a.value = !0;
      }
    }
    return St(() => {
      e.pages.has("orders") && p();
    }), (g, b) => (u(), m(D, null, [
      v("div", Lb, [
        v("div", null, [
          v("h1", null, f(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          v("small", null, f(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + f(K(t)), 1)
        ]),
        e.pages.has("orders") ? (u(), m("a", Fb, f(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : P("", !0)
      ]),
      a.value ? (u(), m("p", Bb, [
        Y(f(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        v("button", { onClick: p }, f(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (u(), m(D, { key: 1 }, [
        v("div", zb, [
          (u(!0), m(D, null, oe(c.value, ([w, x, k]) => (u(), m("article", { key: w }, [
            (u(), m("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + w
              }, null, 8, Hb)
            ])),
            Y(f(x), 1),
            v("strong", null, f(k), 1)
          ]))), 128))
        ]),
        d.value.length ? (u(), m(D, { key: 0 }, [
          v("div", Wb, [
            v("article", null, [
              v("h2", null, f(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              v("small", null, f(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (u(), m("svg", Kb, [
                b[0] || (b[0] = v("path", {
                  d: "M0 15H600M0 77H600M0 140H600",
                  stroke: "var(--line)",
                  "stroke-dasharray": "4 4"
                }, null, -1)),
                v("polyline", {
                  points: h.value.join(" "),
                  fill: "none",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "3"
                }, null, 8, Jb),
                (u(!0), m(D, null, oe(h.value, ([w, x]) => (u(), m("circle", {
                  key: w,
                  cx: w,
                  cy: x,
                  r: "5",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, Gb))), 128))
              ]))
            ]),
            v("article", null, [
              v("h2", null, f(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              v("div", Xb, [
                (u(), m("svg", Yb, [
                  b[1] || (b[1] = v("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--secondary,#cb6484)"
                  }, null, -1)),
                  v("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": r.value * 100 / d.value.length + " 100",
                    stroke: "var(--accent)"
                  }, null, 8, Qb)
                ])),
                v("b", null, f(K(n).format(d.value.length)), 1)
              ]),
              v("div", Zb, f(e.t("باز", "Open")) + " " + f(K(n).format(d.value.length - r.value)) + " · " + f(e.t("بسته", "Closed")) + " " + f(K(n).format(r.value)), 1)
            ])
          ]),
          v("article", _b, [
            v("h2", null, f(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (u(!0), m(D, null, oe([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (w) => (u(), m("th", { key: w }, f(w), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (u(!0), m(D, null, oe(d.value.slice(0, 6), (w) => (u(), m("tr", {
                  key: w.id
                }, [
                  v("td", null, [
                    v("a", e1, [
                      v("bdi", null, f(w.number || w.id.slice(0, 8)), 1)
                    ])
                  ]),
                  v("td", null, f(K(o).format(new Date(w.date))), 1),
                  v("td", null, f(s(w.netPrice ?? w.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: nt({ closed: w.closed })
                    }, f(w.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (u(), m("article", t1, f(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : P("", !0)
    ], 64));
  }
}, { mode: di, unit: a1, name: n1 } = document.body.dataset, ml = di === "setup", xt = di === "admin", El = T(document.documentElement.lang), Se = (e, t) => El.value === "fa" ? e : t, Ql = T(""), Fa = T(!1), ci = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), hl = T([ci()]), Ba = T(a1 || "IRT");
function Ht(e, t, l = "text", a = {}) {
  return ge("label", [e, ge("input", { name: t, type: l, required: !0, ...a })]);
}
async function jn(e, t) {
  var l;
  Fa.value = !0, Ql.value = "";
  try {
    const a = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (a.ok) {
      e.includes("products") ? (hl.value = [ci()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (xt && a.status === 401) {
      location.reload();
      return;
    }
    Ql.value = a.status === 429 ? Se("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : xt ? Se("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : Se("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Ql.value = Se("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Fa.value = !1;
  }
}
function i1(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (xt) {
    const l = hl.value.map((a, n) => ({ Color: t.get("color" + n), Size: t.get("size" + n), Stock: Number(t.get("stock" + n)), Price: Number(t.get("price" + n)) * (Ba.value === "IRT" ? 10 : 1) }));
    return jn("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  jn(ml ? "/setup" : "/login", Object.fromEntries(t));
}
function gn(e, t, l, a, n) {
  return ge("label", [e, ge("select", { name: t, value: a, onChange: (i) => n(i.target.value) }, l.map(([i, s]) => ge("option", { value: i }, s)))]);
}
const s1 = () => Ba.value === "IRT" ? Se("تومان", "Toman") : Se("ریال", "Rial"), Cl = document.querySelector("#workspace-search");
var ls, as;
const pl = new Set((as = (ls = document.getElementById("app")) == null ? void 0 : ls.dataset.pages) == null ? void 0 : as.trim().split(/\s+/));
var ns, is;
const za = ((is = (ns = document.getElementById("app")) == null ? void 0 : ns.dataset.grants) == null ? void 0 : is.split(" ")) || [], o1 = za.includes("owner") || za.includes("catalog.write");
function Oo(e, t = e) {
  const l = [...t.querySelectorAll("article")], a = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), n = l.map((i) => {
    var r;
    const s = [...i.querySelectorAll("a")].map((c) => ({ href: c.getAttribute("href"), text: c.textContent })), o = s.filter((c) => c.href.startsWith("/admin#")), d = s.filter((c) => !o.includes(c));
    return {
      id: i.id,
      name: a.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((r = i.dataset.requires) == null ? void 0 : r.trim().split(/\s+/).filter(Boolean).map((c) => a.get(c) || c).join("، ")) || "—",
      pages: o.map((c) => c.text).join(" "),
      docs: d.map((c) => c.text).join(" "),
      controls: o,
      references: d
    };
  });
  na(Lf, { rows: n, t: Se }).mount(e);
}
di === "guides" ? Oo(document.querySelector(".module-index")) : na({ setup() {
  const e = Db(pl, Se);
  return () => [...e.before.map((t) => t()), xt && (!pl.has("products") || !o1) ? null : ge("form", { id: xt ? "products-new" : void 0, class: xt ? "create-product" : "access-form", onSubmit: i1 }, [
    ge("small", ml ? "CARVANAK   /   01" : n1),
    ge("h1", xt ? Se("افزودن کالا", "New product") : ml ? Se("فروشگاه‌تان را بسازید", "Create your store") : Se("ورود مدیر", "Admin sign in")),
    ...ml ? [
      gn(Se("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], El.value, (t) => {
        El.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Ht(Se("نام فروشگاه", "Store name"), "Name"),
      ge("div", { class: "pair" }, [gn(Se("نوع فروشگاه", "Store type"), "Kind", [["physical", Se("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), gn(Se("واحد نمایش", "Display currency"), "Unit", [["IRT", Se("تومان", "Toman")], ["IRR", Se("ریال", "Rial")]], Ba.value, (t) => Ba.value = t)]),
      Ht(Se("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...xt ? [
      ge("a", { href: "#products" }, Se("بازگشت به کالاها", "Back to products")),
      Ht(Se("نام کالا", "Product name"), "Name"),
      ...hl.value.map((t, l) => ge("fieldset", { key: l }, [
        ge("legend", Se("قلم ", "Item ") + (l + 1)),
        ge("div", { class: "pair" }, [Ht(Se("رنگ", "Color"), "color" + l, "text", { required: !1 }), Ht(Se("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        ge("div", { class: "pair" }, [Ht(Se("قیمت", "Price") + " (" + s1() + ")", "price" + l, "number", { min: 1 }), Ht(Se("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      ge("button", { type: "button", class: "link", disabled: hl.value.length >= 100, onClick: () => hl.value.push(ci()) }, Se("+ افزودن تنوع", "+ Add variant")),
      hl.value.length > 1 ? ge("button", { type: "button", class: "link", onClick: () => hl.value.pop() }, Se("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Ht(Se("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Ht(ml ? Se("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Se("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: ml ? "new-password" : "current-password" })],
    Ql.value ? ge("span", { role: "alert" }, Ql.value) : null,
    ge("button", { disabled: Fa.value }, Fa.value ? "…" : xt ? Se("انتشار کالا", "Publish product") : ml ? Se("ساخت فروشگاه", "Create store") : Se("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function qn() {
  const e = location.hash.slice(1);
  if (!xt || !pl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
xt && (qn(), window.addEventListener("hashchange", qn));
var ss, os;
if (xt) {
  let e = function() {
    g.close(), w.matches ? (s.prepend(b), g.append(i), p.prepend(x)) : (x.remove(), k.after(i), p.prepend(b)), b.setAttribute("aria-expanded", String(!w.matches && !document.body.classList.contains("nav-small")));
  }, t = function(L, W, F) {
    L.title = F, L.setAttribute("aria-label", F), L.classList.add("head-icon"), L.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + W + '"/></svg>';
  }, l = function(L) {
    document.body.classList.toggle("dark", L), q.setAttribute("aria-pressed", String(L)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((W) => {
      const F = new URL(W.src);
      F.searchParams.set("mode", L ? "dark" : "light"), W.src = F.href;
    }), q.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (L ? "sun" : "moon") + '"/></svg>';
  }, a = function(L, W) {
    const F = document.createElement("a");
    F.href = W, F.textContent = L, me.append(F);
  }, n = function() {
    const L = location.hash.slice(1), W = pe && /^reference-[a-z]+$/.test(L) ? L.slice(10) : "", F = W ? "reference" : ["ratings", "reviews"].includes(L.split("?")[0]) ? L.split("?")[0] : L.startsWith("products-edit-") ? "products" : L, z = [...G.children].find((C) => C.id === F && F);
    for (const C of G.children) C.classList.toggle("current-page", C === z);
    document.body.classList.toggle("focused", !!z), me.replaceChildren(), se.replaceChildren();
    const be = F === "products-new" ? "products" : F, S = [...i.querySelectorAll("a")].find((C) => C.hash === "#" + be), V = S == null ? void 0 : S.dataset.module;
    if (z && (a(Se("پیشخوان", "Overview"), "#overview"), S && a(S.textContent || "", S.hash), pe && V && (a("Scalar", "#reference-" + V), a("OpenAPI", "/admin/docs/" + V + "/openapi.json")), F === "registry" && B(), W)) {
      a(Se("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + W + "/openapi.json");
      const C = document.createElement("iframe");
      C.title = "Scalar · " + W, C.src = "/admin/docs/" + W + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), se.append(C);
    }
    window.scrollTo(0, 0), h(z ? "#" + be : "#overview");
  };
  const i = document.querySelector(".workbar"), s = document.querySelector("body>header"), o = document.createElement("a");
  o.href = "#overview", o.textContent = Se("پیشخوان", "Overview"), i.prepend(o);
  const d = s.querySelector('a[href="#registry"]'), r = s.querySelector('a[href="#reference-integration"]');
  d && i.append(d), r && i.append(r), (ss = s.querySelector(".brand svg")) == null || ss.remove();
  const c = i.querySelector('a[href="#popular"]');
  c && pl.has("products") && c.remove(), Mo();
  const h = bd(i, Cl, Se, "carvanak.nav.v1"), p = document.createElement("div");
  p.className = "staff-card", i.prepend(p), na(yd, { t: Se, owner: za.includes("owner") }).mount(p);
  const g = document.createElement("dialog");
  g.className = "nav-drawer", g.setAttribute("aria-label", Se("منوی مدیریت", "Management menu"));
  const b = document.createElement("button");
  b.type = "button", b.className = "nav-toggle", b.setAttribute("aria-label", Se("منوی مدیریت", "Management menu")), b.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const w = matchMedia("(max-width:1050px)"), x = document.createElement("button");
  x.innerHTML = b.innerHTML, x.setAttribute("aria-label", Se("بستن منو", "Close menu")), x.onclick = () => g.close(), g.append(x);
  const k = document.createComment("workspace");
  i.before(k), document.body.append(g), s.querySelector(".brand").replaceWith(b), e(), w.addEventListener("change", e), b.onclick = () => {
    w.matches ? (g.showModal(), b.setAttribute("aria-expanded", "true")) : b.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, g.onclose = () => {
    w.matches && b.setAttribute("aria-expanded", "false");
  }, g.onclick = (L) => {
    L.target === g && g.close();
  }, Cl.addEventListener("input", () => {
    w.matches && Cl.value && !g.open && (g.showModal(), b.setAttribute("aria-expanded", "true"), g.prepend(Cl.closest(".admin-search")), Cl.focus());
  }), g.addEventListener("close", () => {
    g.querySelector(".admin-search") && s.prepend(Cl.closest(".admin-search"));
  });
  for (const L of i.querySelectorAll("a"))
    L.setAttribute("aria-label", ((os = L.textContent) == null ? void 0 : os.trim()) || ""), L.addEventListener("click", () => {
      g.close(), location.hash === L.hash && qn();
    });
  const U = document.createElement("button");
  U.className = "sign-out", U.textContent = Se("خروج", "Sign out"), U.onclick = async () => {
    U.disabled = !0, await jn("/logout", {}), U.disabled = !1;
  }, t(U, "log-out", U.textContent);
  const R = s.querySelector('a[href="/"]:not(.brand)');
  if (R && t(R, "globe", R.textContent), pl.has("messages")) {
    const L = document.createElement("a");
    L.href = "#messages", t(L, "bell", Se("اعلان‌ها", "Notifications")), s.append(L);
    const W = document.createElement("details");
    W.className = "head-queue";
    const F = document.createElement("summary");
    t(F, "bell", Se("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const z = document.createElement("div");
    z.append(L), L.textContent = Se("مدیریت اعلان‌ها", "Manage notifications"), L.className = "", W.append(F, z), s.append(W);
    const be = document.createElement("small");
    F.append(be);
    const S = "/admin/api/me/notices", V = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Map(), O = () => {
      let ce = 0;
      for (const { link: Me, title: Le, keys: Te } of C.values()) {
        const Ve = Te.filter((Be) => !V.has(Be)).length;
        ce += Ve, Me.classList.toggle("pending", Ve > 0), Me.textContent = Le + " · " + Te.length.toLocaleString(El.value) + (Ve ? " · " + Ve.toLocaleString(El.value) + Se(" جدید", " new") : Te.length ? Se(" · خوانده شده", " · Read") : "");
      }
      be.hidden = !ce, be.textContent = ce.toLocaleString(El.value), F.setAttribute("aria-label", Se("اعلان‌های خوانده‌نشده ", "Unread notifications ") + be.textContent);
    };
    O(), fetch(S, { cache: "no-store" }).then((ce) => ce.ok ? ce.json() : []).then((ce) => {
      for (const Me of ce) V.add(Me);
      O();
    }).catch(() => {
    });
    for (const [ce, Me, Le] of [["reviews", "/checkout/api/moderation", Se("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", Se("امتیازها", "Ratings")]]) {
      if (!pl.has(ce)) continue;
      const Te = document.createElement("a");
      Te.href = "#" + ce, z.append(Te);
      const Ve = { link: Te, title: Le, keys: [] };
      C.set(ce, Ve);
      let Be = 0;
      async function Ze() {
        const Q = ++Be, ee = await fetch(Me, { cache: "no-store" });
        if (!ee.ok) return;
        const $ = await ee.json();
        Q === Be && (Ve.keys = ($.reviews || $).map((A) => ce + "/" + A.id), O());
      }
      Te.onclick = async () => {
        const Q = Ve.keys.filter((ee) => !V.has(ee));
        if (Q.length)
          try {
            (await fetch(S, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: Q }) })).ok && (Q.forEach(($) => V.add($)), O());
          } catch {
          }
      };
      const ye = () => Ze().catch(() => {
      });
      ye(), W.addEventListener("toggle", () => {
        W.open && ye();
      }), window.addEventListener(ce + "-count", ye);
    }
    z.onclick = () => W.open = !1, document.addEventListener("pointerdown", (ce) => {
      W.contains(ce.target) || (W.open = !1);
    }), W.onkeydown = (ce) => {
      ce.key === "Escape" && (W.open = !1, F.focus());
    };
  }
  U.append(document.createTextNode(Se("خروج", "Sign out"))), i.append(U);
  const I = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const L of i.querySelectorAll("a")) {
    const W = L.hash.slice(1);
    L.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (I[W] || "layers") + '"/></svg>');
  }
  const M = document.querySelector(".admin-search");
  M.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), w.matches ? b.after(M) : s.prepend(M);
  const q = document.createElement("button");
  q.type = "button", q.setAttribute("aria-label", Se("تغییر روشنایی", "Toggle theme")), q.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(q), na(l1, { pages: pl, t: Se }).mount("#overview"), document.addEventListener("click", async (L) => {
    const W = L.target.closest('a[href$="/openapi.json"]');
    if (!(!W || !W.href.startsWith(location.origin + "/admin/docs/"))) {
      L.preventDefault();
      try {
        await navigator.clipboard.writeText(W.href), W.dataset.copied = "true", setTimeout(() => delete W.dataset.copied, 2e3);
      } catch {
        window.prompt(Se("کپی نشانی", "Copy address"), W.href);
      }
    }
  });
  const G = document.getElementById("app"), H = document.createElement("section");
  H.className = "module-index", H.id = "registry";
  const se = document.createElement("section");
  se.id = "reference";
  const me = document.createElement("nav");
  me.className = "page-tools";
  const pe = za.includes("owner");
  pe && G.append(H, se), G.before(me), H.addEventListener("click", (L) => {
    const W = L.target.closest("a");
    W && /^[/]admin[/]docs[/][a-z]+$/.test(W.pathname) && !L.ctrlKey && !L.metaKey && (L.preventDefault(), location.hash = "reference-" + W.pathname.split("/").pop());
  });
  async function B() {
    if (!H.hasChildNodes()) {
      H.textContent = Se("در حال دریافت…", "Loading…");
      try {
        const L = await fetch("/admin/modules");
        if (!L.ok) throw Error();
        const W = new DOMParser().parseFromString(await L.text(), "text/html").querySelector(".module-index");
        if (!W) throw Error();
        Oo(H, W);
      } catch {
        H.textContent = Se("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  n(), window.addEventListener("hashchange", n);
}
var us;
xt && ((us = document.getElementById("app")) == null || us.addEventListener("toggle", (e) => {
  var l, a, n;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (a = document.querySelector(".workbar [aria-current]")) == null || a.removeAttribute("aria-current"), (n = document.querySelector('.workbar [href="#overview"]')) == null || n.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
