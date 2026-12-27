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
const We = {}, Vl = [], qt = () => {
}, rs = () => !1, Ha = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ln = (e) => e.startsWith("onUpdate:"), ct = Object.assign, Fn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, No = Object.prototype.hasOwnProperty, Ge = (e, t) => No.call(e, t), Ve = Array.isArray, Il = (e) => ia(e) === "[object Map]", Nl = (e) => ia(e) === "[object Set]", vi = (e) => ia(e) === "[object Date]", Ue = (e) => typeof e == "function", it = (e) => typeof e == "string", Rt = (e) => typeof e == "symbol", Qe = (e) => e !== null && typeof e == "object", ds = (e) => (Qe(e) || Ue(e)) && Ue(e.then) && Ue(e.catch), cs = Object.prototype.toString, ia = (e) => cs.call(e), jo = (e) => ia(e).slice(8, -1), fs = (e) => ia(e) === "[object Object]", Bn = (e) => it(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Hl = /* @__PURE__ */ Dn(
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
  if (Ve(e)) {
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
function at(e) {
  let t = "";
  if (it(e))
    t = e;
  else if (Ve(e))
    for (let l = 0; l < e.length; l++) {
      const a = at(e[l]);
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
  if (l = Ve(e), a = Ve(t), l || a)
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
const hs = (e) => !!(e && e.__v_isRef === !0), f = (e) => it(e) ? e : e == null ? "" : Ve(e) || Qe(e) && (e.toString === cs || !Ue(e.toString)) ? hs(e) ? f(e.value) : JSON.stringify(e, ps, 2) : String(e), ps = (e, t) => hs(t) ? ps(e, t.value) : Il(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [a, n], i) => (l[nn(a, i) + " =>"] = n, l),
    {}
  )
} : Nl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => nn(l))
} : Rt(t) ? nn(t) : Qe(t) && !Ve(t) && !fs(t) ? String(t) : t, nn = (e, t = "") => {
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
let Ze;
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
    const t = Ze, l = Ot;
    Ze = this, Ot = !0;
    try {
      return this.fn();
    } finally {
      ws(this), Ze = t, Ot = l, this.flags &= -3;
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
  const t = e.dep, l = Ze, a = Ot;
  Ze = e, Ot = !0;
  try {
    ks(e);
    const n = e.fn(e._value);
    (t.version === 0 || Ct(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
  } catch (n) {
    throw t.version++, n;
  } finally {
    Ze = l, Ot = a, ws(e), e.flags &= -3;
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
    const l = Ze;
    Ze = void 0;
    try {
      t();
    } finally {
      Ze = l;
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
    if (!Ze || !Ot || Ze === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== Ze)
      l = this.activeLink = new Yo(Ze, this), Ze.deps ? (l.prevDep = Ze.depsTail, Ze.depsTail.nextDep = l, Ze.depsTail = l) : Ze.deps = Ze.depsTail = l, Ss(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const a = l.nextDep;
      a.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = a), l.prevDep = Ze.depsTail, l.nextDep = void 0, Ze.depsTail.nextDep = l, Ze.depsTail = l, Ze.deps === l && (Ze.deps = a);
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
  if (Ot && Ze) {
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
    const d = Ve(e), r = d && Bn(l);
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
      ...e.map((t) => Ve(t) ? wl(t) : t)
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
    const s = Ve(t);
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
      if (!Ut(a) && !ul(a) && (i = Je(i), a = Je(a)), !Ve(t) && dt(i) && !dt(a))
        return d || (i.value = a), !0;
    }
    const s = Ve(t) && Bn(l) ? Number(l) < t.length : Ge(t, l), o = Reflect.set(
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
      Ve(t) ? "length" : yl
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
function P(e) {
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
function H(e) {
  return dt(e) ? e.value : e;
}
const pu = {
  get: (e, t, l) => t === "__v_raw" ? e : H(Reflect.get(e, t, l)),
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
    Ze !== this)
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
  return Ue(e) ? a = e : (a = e.get, n = e.set), new bu(a, n, l);
}
const fa = {}, Va = /* @__PURE__ */ new WeakMap();
let vl;
function wu(e, t = !1, l = vl) {
  if (l) {
    let a = Va.get(l);
    a || Va.set(l, a = []), a.push(e);
  }
}
function Cu(e, t, l = We) {
  const { immediate: a, deep: n, once: i, scheduler: s, augmentJob: o, call: d } = l, r = (x) => n ? x : Ut(x) || n === !1 || n === 0 ? Jt(x, 1) : Jt(x);
  let c, h, p, g, b = !1, C = !1;
  if (dt(e) ? (h = () => e.value, b = Ut(e)) : Pl(e) ? (h = () => r(e), b = !0) : Ve(e) ? (C = !0, b = e.some((x) => Pl(x) || Ut(x)), h = () => e.map((x) => {
    if (dt(x))
      return x.value;
    if (Pl(x))
      return r(x);
    if (Ue(x))
      return d ? d(x, 2) : x();
  })) : Ue(e) ? t ? h = d ? () => d(e, 2) : e : h = () => {
    if (p) {
      Xt();
      try {
        p();
      } finally {
        Yt();
      }
    }
    const x = vl;
    vl = c;
    try {
      return d ? d(e, 3, [g]) : e(g);
    } finally {
      vl = x;
    }
  } : h = qt, t && n) {
    const x = h, M = n === !0 ? 1 / 0 : n;
    h = () => Jt(x(), M);
  }
  const S = Go(), w = () => {
    c.stop(), S && S.active && Fn(S.effects, c);
  };
  if (i && t) {
    const x = t;
    t = (...M) => {
      x(...M), w();
    };
  }
  let U = C ? new Array(e.length).fill(fa) : fa;
  const R = (x) => {
    if (!(!(c.flags & 1) || !c.dirty && !x))
      if (t) {
        const M = c.run();
        if (n || b || (C ? M.some((q, K) => Ct(q, U[K])) : Ct(M, U))) {
          p && p();
          const q = vl;
          vl = c;
          try {
            const K = [
              M,
              // pass undefined as the old value when it's changed for the first time
              U === fa ? void 0 : C && U[0] === fa ? [] : U,
              g
            ];
            U = M, d ? d(t, 3, K) : (
              // @ts-expect-error
              t(...K)
            );
          } finally {
            vl = q;
          }
        }
      } else
        c.run();
  };
  return o && o(R), c = new ys(h), c.scheduler = s ? () => s(R, !1) : R, g = (x) => wu(x, !1, c), p = c.onStop = () => {
    const x = Va.get(c);
    if (x) {
      if (d)
        d(x, 4);
      else
        for (const M of x) M();
      Va.delete(c);
    }
  }, t ? a ? R(!0) : U = c.run() : s ? s(R.bind(null, !0), !0) : c.run(), w.pause = c.pause.bind(c), w.resume = c.resume.bind(c), w.stop = w, w;
}
function Jt(e, t = 1 / 0, l) {
  if (t <= 0 || !Qe(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, dt(e))
    Jt(e.value, t, l);
  else if (Ve(e))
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
  if (Ue(e)) {
    const n = sa(e, t, l, a);
    return n && ds(n) && n.catch((i) => {
      Ya(i, t, l);
    }), n;
  }
  if (Ve(e)) {
    const n = [];
    for (let i = 0; i < e.length; i++)
      n.push(Lt(e[i], t, l, a));
    return n;
  }
}
function Ya(e, t, l, a = !0) {
  const n = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || We;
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
  Ve(e) ? Tl.push(...e) : ll && e.id === -1 ? ll.splice($l + 1, 0, e) : e.flags & 1 || (Tl.push(e), e.flags |= 1), Rs();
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
function ce(e, t = rt, l) {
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
    let [i, s, o, d = We] = t[n];
    i && (Ue(i) && (i = {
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
      o: { insert: g, querySelector: b, createText: C, createComment: S }
    } = r, w = Jl(t.props);
    let { shapeFlag: U, children: R, dynamicChildren: x } = t;
    if (e == null) {
      const M = t.el = C(""), q = t.anchor = C("");
      g(M, l, a), g(q, l, a);
      const K = (oe, me) => {
        U & 16 && c(
          R,
          oe,
          me,
          n,
          i,
          s,
          o,
          d
        );
      }, z = () => {
        const oe = t.target = Sn(t.props, b), me = Ls(oe, t, C, g);
        oe && (s !== "svg" && bi(oe) ? s = "svg" : s !== "mathml" && ki(oe) && (s = "mathml"), n && n.isCE && (n.ce._teleportTargets || (n.ce._teleportTargets = /* @__PURE__ */ new Set())).add(oe), w || (K(oe, me), ga(t, !1)));
      };
      w && (K(l, q), ga(t, !0)), gi(t.props) ? (t.el.__isMounted = !1, yt(() => {
        z(), delete t.el.__isMounted;
      }, i)) : z();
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
      const M = t.anchor = e.anchor, q = t.target = e.target, K = t.targetAnchor = e.targetAnchor, z = Jl(e.props), oe = z ? l : q, me = z ? M : K;
      if (s === "svg" || bi(q) ? s = "svg" : (s === "mathml" || ki(q)) && (s = "mathml"), x ? (p(
        e.dynamicChildren,
        x,
        oe,
        n,
        i,
        s,
        o
      ), li(e, t, !0)) : d || h(
        e,
        t,
        oe,
        me,
        n,
        i,
        s,
        o,
        !1
      ), w)
        z ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : va(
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
      } else z && va(
        t,
        q,
        K,
        r,
        1
      );
      ga(t, w);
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
        const C = o[b];
        a(
          C,
          t,
          l,
          g,
          !!C.dynamicChildren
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
  function p(C, S, w, U) {
    S.anchor = h(
      s(C),
      S,
      o(C),
      l,
      a,
      n,
      i
    ), S.targetStart = w, S.targetAnchor = U;
  }
  const g = t.target = Sn(
    t.props,
    d
  ), b = Jl(t.props);
  if (g) {
    const C = g._lpa || g.firstChild;
    if (t.shapeFlag & 16)
      if (b)
        p(
          e,
          t,
          C,
          C && s(C)
        );
      else {
        t.anchor = s(e);
        let S = C;
        for (; S; ) {
          if (S && S.nodeType === 8) {
            if (S.data === "teleport start anchor")
              t.targetStart = S;
            else if (S.data === "teleport anchor") {
              t.targetAnchor = S, g._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          S = s(S);
        }
        t.targetAnchor || Ls(g, t, c, r), h(
          C && s(C),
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
  return Ue(e) ? (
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
  if (Ve(e)) {
    e.forEach(
      (b, C) => Gl(
        b,
        t && (Ve(t) ? t[C] : t),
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
  const i = a.shapeFlag & 4 ? en(a.component) : a.el, s = n ? null : i, { i: o, r: d } = e, r = t && t.r, c = o.refs === We ? o.refs = {} : o.refs, h = o.setupState, p = Je(h), g = h === We ? rs : (b) => Ge(p, b);
  if (r != null && r !== d) {
    if (wi(t), it(r))
      c[r] = null, g(r) && (h[r] = null);
    else if (dt(r)) {
      r.value = null;
      const b = t;
      b.k && (c[b.k] = null);
    }
  }
  if (Ue(d))
    sa(d, o, 12, [s, c]);
  else {
    const b = it(d), C = dt(d);
    if (b || C) {
      const S = () => {
        if (e.f) {
          const w = b ? g(d) ? h[d] : c[d] : d.value;
          if (n)
            Ve(w) && Fn(w, i);
          else if (Ve(w))
            w.includes(i) || w.push(i);
          else if (b)
            c[d] = [i], g(d) && (h[d] = c[d]);
          else {
            const U = [i];
            d.value = U, e.k && (c[e.k] = U);
          }
        } else b ? (c[d] = s, g(d) && (h[d] = s)) : C && (d.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const w = () => {
          S(), Ta.delete(e);
        };
        w.id = -1, Ta.set(e, w), yt(w, l);
      } else
        wi(e), S();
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
function ue(e, t, l, a) {
  let n;
  const i = l, s = Ve(e);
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
      L,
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
    L,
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
  return e.some((t) => la(t) ? !(t.type === Qt || t.type === L && !Ys(t.children)) : !0) ? e : null;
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
), rn = (e, t) => e !== We && !e.__isScriptSetup && Ge(e, t), Du = {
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
        if (n !== We && Ge(n, t))
          return s[t] = 2, n[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (r = e.propsOptions[0]) && Ge(r, t)
        )
          return s[t] = 3, i[t];
        if (l !== We && Ge(l, t))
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
    if (l !== We && Ge(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      p = d.config.globalProperties, Ge(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, l) {
    const { data: a, setupState: n, ctx: i } = e;
    return rn(n, t) ? (n[t] = l, !0) : a !== We && Ge(a, t) ? (a[t] = l, !0) : Ge(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: a, appContext: n, propsOptions: i, type: s }
  }, o) {
    let d, r;
    return !!(l[o] || e !== We && o[0] !== "$" && Ge(e, o) || rn(t, o) || (d = i[0]) && Ge(d, o) || Ge(a, o) || Ge(Xl, o) || Ge(n.config.globalProperties, o) || (r = s.__cssModules) && r[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Ge(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function Ua(e) {
  return Ve(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ot(e, t) {
  return !e || !t ? e || t : Ve(e) && Ve(t) ? e.concat(t) : ct({}, Ua(e), Ua(t));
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
    activated: C,
    deactivated: S,
    beforeDestroy: w,
    beforeUnmount: U,
    destroyed: R,
    unmounted: x,
    render: M,
    renderTracked: q,
    renderTriggered: K,
    errorCaptured: z,
    serverPrefetch: oe,
    // public API
    expose: me,
    inheritAttrs: pe,
    // assets
    components: B,
    directives: F,
    filters: G
  } = t;
  if (r && Fu(r, a, null), s)
    for (const Y in s) {
      const k = s[Y];
      Ue(k) && (a[Y] = k.bind(l));
    }
  if (n) {
    const Y = n.call(l, l);
    Qe(Y) && (e.data = Gn(Y));
  }
  if (Vn = !0, i)
    for (const Y in i) {
      const k = i[Y], T = Ue(k) ? k.bind(l, l) : Ue(k.get) ? k.get.bind(l, l) : qt, V = !Ue(k) && Ue(k.set) ? k.set.bind(l) : qt, Z = ne({
        get: T,
        set: V
      });
      Object.defineProperty(a, Y, {
        enumerable: !0,
        configurable: !0,
        get: () => Z.value,
        set: (be) => Z.value = be
      });
    }
  if (o)
    for (const Y in o)
      Qs(o[Y], a, l, Y);
  if (d) {
    const Y = Ue(d) ? d.call(l) : d;
    Reflect.ownKeys(Y).forEach((k) => {
      Ju(k, Y[k]);
    });
  }
  c && $i(c, e, "c");
  function O(Y, k) {
    Ve(k) ? k.forEach((T) => Y(T.bind(l))) : k && Y(k.bind(l));
  }
  if (O(Ou, h), O(St, p), O(Ru, g), O(Hs, b), O(Uu, C), O(Au, S), O(qu, z), O(ju, q), O(Nu, K), O(_n, U), O(Bt, x), O(Mu, oe), Ve(me))
    if (me.length) {
      const Y = e.exposed || (e.exposed = {});
      me.forEach((k) => {
        Object.defineProperty(Y, k, {
          get: () => l[k],
          set: (T) => l[k] = T,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  M && e.render === qt && (e.render = M), pe != null && (e.inheritAttrs = pe), B && (e.components = B), F && (e.directives = F), oe && Fs(e);
}
function Fu(e, t, l = qt) {
  Ve(e) && (e = In(e));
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
    Ve(e) ? e.map((a) => a.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function Qs(e, t, l, a) {
  let n = a.includes(".") ? ro(l, a) : () => l[a];
  if (it(e)) {
    const i = t[e];
    Ue(i) && Be(n, i);
  } else if (Ue(e))
    Be(n, e.bind(l));
  else if (Qe(e))
    if (Ve(e))
      e.forEach((i) => Qs(i, t, l, a));
    else {
      const i = Ue(e.handler) ? e.handler.bind(l) : t[e.handler];
      Ue(i) && Be(n, i, e);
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
      Ue(e) ? e.call(this, this) : e,
      Ue(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function zu(e, t) {
  return zl(In(e), In(t));
}
function In(e) {
  if (Ve(e)) {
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
  return e ? Ve(e) && Ve(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ct(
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
    Ue(a) || (a = ct({}, a)), n != null && !Qe(n) && (n = null);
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
        return s.has(c) || (c && Ue(c.install) ? (s.add(c), c.install(r, ...h)) : Ue(c) && (s.add(c), c(r, ...h))), r;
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
      return l && Ue(t) ? t.call(a && a.proxy) : t;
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
    const d = Je(l), r = o || We;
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
      if (s.type !== Function && !s.skipFactory && Ue(d)) {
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
  if (!Ue(e)) {
    const c = (h) => {
      d = !0;
      const [p, g] = no(h, t, !0);
      ct(s, p), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !d)
    return Qe(e) && a.set(e, Vl), Vl;
  if (Ve(i))
    for (let c = 0; c < i.length; c++) {
      const h = Tt(i[c]);
      Vi(h) && (s[h] = We);
    }
  else if (i)
    for (const c in i) {
      const h = Tt(c);
      if (Vi(h)) {
        const p = i[c], g = s[h] = Ve(p) || Ue(p) ? { type: p } : ct({}, p), b = g.type;
        let C = !1, S = !0;
        if (Ve(b))
          for (let w = 0; w < b.length; ++w) {
            const U = b[w], R = Ue(U) && U.name;
            if (R === "Boolean") {
              C = !0;
              break;
            } else R === "String" && (S = !1);
          }
        else
          C = Ue(b) && b.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = C, g[
          1
          /* shouldCastTrue */
        ] = S, (C || Ge(g, "default")) && o.push(h);
      }
    }
  const r = [s, o];
  return Qe(e) && a.set(e, r), r;
}
function Vi(e) {
  return e[0] !== "$" && !Hl(e);
}
const ei = (e) => e === "_" || e === "_ctx" || e === "$stable", ti = (e) => Ve(e) ? e.map(jt) : [jt(e)], Qu = (e, t, l) => {
  if (t._n)
    return t;
  const a = ce((...n) => ti(t(...n)), l);
  return a._c = !1, a;
}, io = (e, t, l) => {
  const a = e._ctx;
  for (const n in e) {
    if (ei(n)) continue;
    const i = e[n];
    if (Ue(i))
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
  let i = !0, s = We;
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
  } = e, C = ($, A, j, le = null, Q = null, ee = null, de = void 0, fe = null, ie = !!A.dynamicChildren) => {
    if ($ === A)
      return;
    $ && !Fl($, A) && (le = Fe($), be($, Q, ee, !0), $ = null), A.patchFlag === -2 && (ie = !1, A.dynamicChildren = null);
    const { type: te, ref: xe, shapeFlag: re } = A;
    switch (te) {
      case _a:
        S($, A, j, le);
        break;
      case Qt:
        w($, A, j, le);
        break;
      case ka:
        $ == null && U(A, j, le, de);
        break;
      case L:
        B(
          $,
          A,
          j,
          le,
          Q,
          ee,
          de,
          fe,
          ie
        );
        break;
      default:
        re & 1 ? M(
          $,
          A,
          j,
          le,
          Q,
          ee,
          de,
          fe,
          ie
        ) : re & 6 ? F(
          $,
          A,
          j,
          le,
          Q,
          ee,
          de,
          fe,
          ie
        ) : (re & 64 || re & 128) && te.process(
          $,
          A,
          j,
          le,
          Q,
          ee,
          de,
          fe,
          ie,
          _
        );
    }
    xe != null && Q ? Gl(xe, $ && $.ref, ee, A || $, !A) : xe == null && $ && $.ref != null && Gl($.ref, null, ee, $, !0);
  }, S = ($, A, j, le) => {
    if ($ == null)
      a(
        A.el = o(A.children),
        j,
        le
      );
    else {
      const Q = A.el = $.el;
      A.children !== $.children && r(Q, A.children);
    }
  }, w = ($, A, j, le) => {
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
    let Q;
    for (; $ && $ !== A; )
      Q = p($), a($, j, le), $ = Q;
    a(A, j, le);
  }, x = ({ el: $, anchor: A }) => {
    let j;
    for (; $ && $ !== A; )
      j = p($), n($), $ = j;
    n(A);
  }, M = ($, A, j, le, Q, ee, de, fe, ie) => {
    A.type === "svg" ? de = "svg" : A.type === "math" && (de = "mathml"), $ == null ? q(
      A,
      j,
      le,
      Q,
      ee,
      de,
      fe,
      ie
    ) : oe(
      $,
      A,
      Q,
      ee,
      de,
      fe,
      ie
    );
  }, q = ($, A, j, le, Q, ee, de, fe) => {
    let ie, te;
    const { props: xe, shapeFlag: re, transition: Ce, dirs: $e } = $;
    if (ie = $.el = s(
      $.type,
      ee,
      xe && xe.is,
      xe
    ), re & 8 ? c(ie, $.children) : re & 16 && z(
      $.children,
      ie,
      null,
      le,
      Q,
      dn($, ee),
      de,
      fe
    ), $e && cl($, null, le, "created"), K(ie, $, $.scopeId, de, le), xe) {
      for (const Me in xe)
        Me !== "value" && !Hl(Me) && i(ie, Me, null, xe[Me], ee, le);
      "value" in xe && i(ie, "value", null, xe.value, ee), (te = xe.onVnodeBeforeMount) && Mt(te, le, $);
    }
    $e && cl($, null, le, "beforeMount");
    const Te = lr(Q, Ce);
    Te && Ce.beforeEnter(ie), a(ie, A, j), ((te = xe && xe.onVnodeMounted) || Te || $e) && yt(() => {
      te && Mt(te, le, $), Te && Ce.enter(ie), $e && cl($, null, le, "mounted");
    }, Q);
  }, K = ($, A, j, le, Q) => {
    if (j && g($, j), le)
      for (let ee = 0; ee < le.length; ee++)
        g($, le[ee]);
    if (Q) {
      let ee = Q.subTree;
      if (A === ee || vo(ee.type) && (ee.ssContent === A || ee.ssFallback === A)) {
        const de = Q.vnode;
        K(
          $,
          de,
          de.scopeId,
          de.slotScopeIds,
          Q.parent
        );
      }
    }
  }, z = ($, A, j, le, Q, ee, de, fe, ie = 0) => {
    for (let te = ie; te < $.length; te++) {
      const xe = $[te] = fe ? al($[te]) : jt($[te]);
      C(
        null,
        xe,
        A,
        j,
        le,
        Q,
        ee,
        de,
        fe
      );
    }
  }, oe = ($, A, j, le, Q, ee, de) => {
    const fe = A.el = $.el;
    let { patchFlag: ie, dynamicChildren: te, dirs: xe } = A;
    ie |= $.patchFlag & 16;
    const re = $.props || We, Ce = A.props || We;
    let $e;
    if (j && fl(j, !1), ($e = Ce.onVnodeBeforeUpdate) && Mt($e, j, A, $), xe && cl(A, $, j, "beforeUpdate"), j && fl(j, !0), (re.innerHTML && Ce.innerHTML == null || re.textContent && Ce.textContent == null) && c(fe, ""), te ? me(
      $.dynamicChildren,
      te,
      fe,
      j,
      le,
      dn(A, Q),
      ee
    ) : de || k(
      $,
      A,
      fe,
      null,
      j,
      le,
      dn(A, Q),
      ee,
      !1
    ), ie > 0) {
      if (ie & 16)
        pe(fe, re, Ce, j, Q);
      else if (ie & 2 && re.class !== Ce.class && i(fe, "class", null, Ce.class, Q), ie & 4 && i(fe, "style", re.style, Ce.style, Q), ie & 8) {
        const Te = A.dynamicProps;
        for (let Me = 0; Me < Te.length; Me++) {
          const qe = Te[Me], tt = re[qe], W = Ce[qe];
          (W !== tt || qe === "value") && i(fe, qe, tt, W, Q, j);
        }
      }
      ie & 1 && $.children !== A.children && c(fe, A.children);
    } else !de && te == null && pe(fe, re, Ce, j, Q);
    (($e = Ce.onVnodeUpdated) || xe) && yt(() => {
      $e && Mt($e, j, A, $), xe && cl(A, $, j, "updated");
    }, le);
  }, me = ($, A, j, le, Q, ee, de) => {
    for (let fe = 0; fe < A.length; fe++) {
      const ie = $[fe], te = A[fe], xe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ie.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ie.type === L || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Fl(ie, te) || // - In the case of a component, it could contain anything.
        ie.shapeFlag & 198) ? h(ie.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          j
        )
      );
      C(
        ie,
        te,
        xe,
        null,
        le,
        Q,
        ee,
        de,
        !0
      );
    }
  }, pe = ($, A, j, le, Q) => {
    if (A !== j) {
      if (A !== We)
        for (const ee in A)
          !Hl(ee) && !(ee in j) && i(
            $,
            ee,
            A[ee],
            null,
            Q,
            le
          );
      for (const ee in j) {
        if (Hl(ee)) continue;
        const de = j[ee], fe = A[ee];
        de !== fe && ee !== "value" && i($, ee, fe, de, Q, le);
      }
      "value" in j && i($, "value", A.value, j.value, Q);
    }
  }, B = ($, A, j, le, Q, ee, de, fe, ie) => {
    const te = A.el = $ ? $.el : o(""), xe = A.anchor = $ ? $.anchor : o("");
    let { patchFlag: re, dynamicChildren: Ce, slotScopeIds: $e } = A;
    $e && (fe = fe ? fe.concat($e) : $e), $ == null ? (a(te, j, le), a(xe, j, le), z(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      A.children || [],
      j,
      xe,
      Q,
      ee,
      de,
      fe,
      ie
    )) : re > 0 && re & 64 && Ce && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    $.dynamicChildren ? (me(
      $.dynamicChildren,
      Ce,
      j,
      Q,
      ee,
      de,
      fe
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (A.key != null || Q && A === Q.subTree) && li(
      $,
      A,
      !0
      /* shallow */
    )) : k(
      $,
      A,
      j,
      xe,
      Q,
      ee,
      de,
      fe,
      ie
    );
  }, F = ($, A, j, le, Q, ee, de, fe, ie) => {
    A.slotScopeIds = fe, $ == null ? A.shapeFlag & 512 ? Q.ctx.activate(
      A,
      j,
      le,
      de,
      ie
    ) : G(
      A,
      j,
      le,
      Q,
      ee,
      de,
      ie
    ) : D($, A, ie);
  }, G = ($, A, j, le, Q, ee, de) => {
    const fe = $.component = wr(
      $,
      le,
      Q
    );
    if (Bs($) && (fe.ctx.renderer = _), Cr(fe, !1, de), fe.asyncDep) {
      if (Q && Q.registerDep(fe, O, de), !$.el) {
        const ie = fe.subTree = N(Qt);
        w(null, ie, A, j), $.placeholder = ie.el;
      }
    } else
      O(
        fe,
        $,
        A,
        j,
        Q,
        ee,
        de
      );
  }, D = ($, A, j) => {
    const le = A.component = $.component;
    if (fr($, A, j))
      if (le.asyncDep && !le.asyncResolved) {
        Y(le, A, j);
        return;
      } else
        le.next = A, le.update();
    else
      A.el = $.el, le.vnode = A;
  }, O = ($, A, j, le, Q, ee, de) => {
    const fe = () => {
      if ($.isMounted) {
        let { next: re, bu: Ce, u: $e, parent: Te, vnode: Me } = $;
        {
          const y = uo($);
          if (y) {
            re && (re.el = Me.el, Y($, re, de)), y.asyncDep.then(() => {
              $.isUnmounted || fe();
            });
            return;
          }
        }
        let qe = re, tt;
        fl($, !1), re ? (re.el = Me.el, Y($, re, de)) : re = Me, Ce && ya(Ce), (tt = re.props && re.props.onVnodeBeforeUpdate) && Mt(tt, Te, re, Me), fl($, !0);
        const W = Pi($), J = $.subTree;
        $.subTree = W, C(
          J,
          W,
          // parent may have changed if it's in a teleport
          h(J.el),
          // anchor may have changed if it's in a fragment
          Fe(J),
          $,
          Q,
          ee
        ), re.el = W.el, qe === null && vr($, W.el), $e && yt($e, Q), (tt = re.props && re.props.onVnodeUpdated) && yt(
          () => Mt(tt, Te, re, Me),
          Q
        );
      } else {
        let re;
        const { el: Ce, props: $e } = A, { bm: Te, m: Me, parent: qe, root: tt, type: W } = $, J = Ul(A);
        fl($, !1), Te && ya(Te), !J && (re = $e && $e.onVnodeBeforeMount) && Mt(re, qe, A), fl($, !0);
        {
          tt.ce && // @ts-expect-error _def is private
          tt.ce._def.shadowRoot !== !1 && tt.ce._injectChildStyle(W);
          const y = $.subTree = Pi($);
          C(
            null,
            y,
            j,
            le,
            $,
            Q,
            ee
          ), A.el = y.el;
        }
        if (Me && yt(Me, Q), !J && (re = $e && $e.onVnodeMounted)) {
          const y = A;
          yt(
            () => Mt(re, qe, y),
            Q
          );
        }
        (A.shapeFlag & 256 || qe && Ul(qe.vnode) && qe.vnode.shapeFlag & 256) && $.a && yt($.a, Q), $.isMounted = !0, A = j = le = null;
      }
    };
    $.scope.on();
    const ie = $.effect = new ys(fe);
    $.scope.off();
    const te = $.update = ie.run.bind(ie), xe = $.job = ie.runIfDirty.bind(ie);
    xe.i = $, xe.id = $.uid, ie.scheduler = () => Qn(xe), fl($, !0), te();
  }, Y = ($, A, j) => {
    A.component = $;
    const le = $.vnode.props;
    $.vnode = A, $.next = null, Xu($, A.props, le, j), _u($, A.children, j), Xt(), yi($), Yt();
  }, k = ($, A, j, le, Q, ee, de, fe, ie = !1) => {
    const te = $ && $.children, xe = $ ? $.shapeFlag : 0, re = A.children, { patchFlag: Ce, shapeFlag: $e } = A;
    if (Ce > 0) {
      if (Ce & 128) {
        V(
          te,
          re,
          j,
          le,
          Q,
          ee,
          de,
          fe,
          ie
        );
        return;
      } else if (Ce & 256) {
        T(
          te,
          re,
          j,
          le,
          Q,
          ee,
          de,
          fe,
          ie
        );
        return;
      }
    }
    $e & 8 ? (xe & 16 && Pe(te, Q, ee), re !== te && c(j, re)) : xe & 16 ? $e & 16 ? V(
      te,
      re,
      j,
      le,
      Q,
      ee,
      de,
      fe,
      ie
    ) : Pe(te, Q, ee, !0) : (xe & 8 && c(j, ""), $e & 16 && z(
      re,
      j,
      le,
      Q,
      ee,
      de,
      fe,
      ie
    ));
  }, T = ($, A, j, le, Q, ee, de, fe, ie) => {
    $ = $ || Vl, A = A || Vl;
    const te = $.length, xe = A.length, re = Math.min(te, xe);
    let Ce;
    for (Ce = 0; Ce < re; Ce++) {
      const $e = A[Ce] = ie ? al(A[Ce]) : jt(A[Ce]);
      C(
        $[Ce],
        $e,
        j,
        null,
        Q,
        ee,
        de,
        fe,
        ie
      );
    }
    te > xe ? Pe(
      $,
      Q,
      ee,
      !0,
      !1,
      re
    ) : z(
      A,
      j,
      le,
      Q,
      ee,
      de,
      fe,
      ie,
      re
    );
  }, V = ($, A, j, le, Q, ee, de, fe, ie) => {
    let te = 0;
    const xe = A.length;
    let re = $.length - 1, Ce = xe - 1;
    for (; te <= re && te <= Ce; ) {
      const $e = $[te], Te = A[te] = ie ? al(A[te]) : jt(A[te]);
      if (Fl($e, Te))
        C(
          $e,
          Te,
          j,
          null,
          Q,
          ee,
          de,
          fe,
          ie
        );
      else
        break;
      te++;
    }
    for (; te <= re && te <= Ce; ) {
      const $e = $[re], Te = A[Ce] = ie ? al(A[Ce]) : jt(A[Ce]);
      if (Fl($e, Te))
        C(
          $e,
          Te,
          j,
          null,
          Q,
          ee,
          de,
          fe,
          ie
        );
      else
        break;
      re--, Ce--;
    }
    if (te > re) {
      if (te <= Ce) {
        const $e = Ce + 1, Te = $e < xe ? A[$e].el : le;
        for (; te <= Ce; )
          C(
            null,
            A[te] = ie ? al(A[te]) : jt(A[te]),
            j,
            Te,
            Q,
            ee,
            de,
            fe,
            ie
          ), te++;
      }
    } else if (te > Ce)
      for (; te <= re; )
        be($[te], Q, ee, !0), te++;
    else {
      const $e = te, Te = te, Me = /* @__PURE__ */ new Map();
      for (te = Te; te <= Ce; te++) {
        const ke = A[te] = ie ? al(A[te]) : jt(A[te]);
        ke.key != null && Me.set(ke.key, te);
      }
      let qe, tt = 0;
      const W = Ce - Te + 1;
      let J = !1, y = 0;
      const E = new Array(W);
      for (te = 0; te < W; te++) E[te] = 0;
      for (te = $e; te <= re; te++) {
        const ke = $[te];
        if (tt >= W) {
          be(ke, Q, ee, !0);
          continue;
        }
        let ve;
        if (ke.key != null)
          ve = Me.get(ke.key);
        else
          for (qe = Te; qe <= Ce; qe++)
            if (E[qe - Te] === 0 && Fl(ke, A[qe])) {
              ve = qe;
              break;
            }
        ve === void 0 ? be(ke, Q, ee, !0) : (E[ve - Te] = te + 1, ve >= y ? y = ve : J = !0, C(
          ke,
          A[ve],
          j,
          null,
          Q,
          ee,
          de,
          fe,
          ie
        ), tt++);
      }
      const se = J ? ar(E) : Vl;
      for (qe = se.length - 1, te = W - 1; te >= 0; te--) {
        const ke = Te + te, ve = A[ke], Le = A[ke + 1], lt = ke + 1 < xe ? (
          // #13559, fallback to el placeholder for unresolved async component
          Le.el || Le.placeholder
        ) : le;
        E[te] === 0 ? C(
          null,
          ve,
          j,
          lt,
          Q,
          ee,
          de,
          fe,
          ie
        ) : J && (qe < 0 || te !== se[qe] ? Z(ve, j, lt, 2) : qe--);
      }
    }
  }, Z = ($, A, j, le, Q = null) => {
    const { el: ee, type: de, transition: fe, children: ie, shapeFlag: te } = $;
    if (te & 6) {
      Z($.component.subTree, A, j, le);
      return;
    }
    if (te & 128) {
      $.suspense.move(A, j, le);
      return;
    }
    if (te & 64) {
      de.move($, A, j, _);
      return;
    }
    if (de === L) {
      a(ee, A, j);
      for (let re = 0; re < ie.length; re++)
        Z(ie[re], A, j, le);
      a($.anchor, A, j);
      return;
    }
    if (de === ka) {
      R($, A, j);
      return;
    }
    if (le !== 2 && te & 1 && fe)
      if (le === 0)
        fe.beforeEnter(ee), a(ee, A, j), yt(() => fe.enter(ee), Q);
      else {
        const { leave: re, delayLeave: Ce, afterLeave: $e } = fe, Te = () => {
          $.ctx.isUnmounted ? n(ee) : a(ee, A, j);
        }, Me = () => {
          ee._isLeaving && ee[Tu](
            !0
            /* cancelled */
          ), re(ee, () => {
            Te(), $e && $e();
          });
        };
        Ce ? Ce(ee, Te, Me) : Me();
      }
    else
      a(ee, A, j);
  }, be = ($, A, j, le = !1, Q = !1) => {
    const {
      type: ee,
      props: de,
      ref: fe,
      children: ie,
      dynamicChildren: te,
      shapeFlag: xe,
      patchFlag: re,
      dirs: Ce,
      cacheIndex: $e
    } = $;
    if (re === -2 && (Q = !1), fe != null && (Xt(), Gl(fe, null, j, $, !0), Yt()), $e != null && (A.renderCache[$e] = void 0), xe & 256) {
      A.ctx.deactivate($);
      return;
    }
    const Te = xe & 1 && Ce, Me = !Ul($);
    let qe;
    if (Me && (qe = de && de.onVnodeBeforeUnmount) && Mt(qe, A, $), xe & 6)
      Re($.component, j, le);
    else {
      if (xe & 128) {
        $.suspense.unmount(j, le);
        return;
      }
      Te && cl($, null, A, "beforeUnmount"), xe & 64 ? $.type.remove(
        $,
        A,
        j,
        _,
        le
      ) : te && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !te.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (ee !== L || re > 0 && re & 64) ? Pe(
        te,
        A,
        j,
        !1,
        !0
      ) : (ee === L && re & 384 || !Q && xe & 16) && Pe(ie, A, j), le && je($);
    }
    (Me && (qe = de && de.onVnodeUnmounted) || Te) && yt(() => {
      qe && Mt(qe, A, $), Te && cl($, null, A, "unmounted");
    }, j);
  }, je = ($) => {
    const { type: A, el: j, anchor: le, transition: Q } = $;
    if (A === L) {
      Ke(j, le);
      return;
    }
    if (A === ka) {
      x($);
      return;
    }
    const ee = () => {
      n(j), Q && !Q.persisted && Q.afterLeave && Q.afterLeave();
    };
    if ($.shapeFlag & 1 && Q && !Q.persisted) {
      const { leave: de, delayLeave: fe } = Q, ie = () => de(j, ee);
      fe ? fe($.el, ee, ie) : ie();
    } else
      ee();
  }, Ke = ($, A) => {
    let j;
    for (; $ !== A; )
      j = p($), n($), $ = j;
    n(A);
  }, Re = ($, A, j) => {
    const { bum: le, scope: Q, job: ee, subTree: de, um: fe, m: ie, a: te } = $;
    Ii(ie), Ii(te), le && ya(le), Q.stop(), ee && (ee.flags |= 8, be(de, $, A, j)), fe && yt(fe, A), yt(() => {
      $.isUnmounted = !0;
    }, A);
  }, Pe = ($, A, j, le = !1, Q = !1, ee = 0) => {
    for (let de = ee; de < $.length; de++)
      be($[de], A, j, le, Q);
  }, Fe = ($) => {
    if ($.shapeFlag & 6)
      return Fe($.component.subTree);
    if ($.shapeFlag & 128)
      return $.suspense.next();
    const A = p($.anchor || $.el), j = A && A[qs];
    return j ? p(j) : A;
  };
  let et = !1;
  const ye = ($, A, j) => {
    $ == null ? A._vnode && be(A._vnode, null, null, !0) : C(
      A._vnode || null,
      $,
      A,
      null,
      null,
      null,
      j
    ), A._vnode = $, et || (et = !0, yi(), Ms(), et = !1);
  }, _ = {
    p: C,
    um: be,
    m: Z,
    r: je,
    mt: G,
    mc: z,
    pc: k,
    pbc: me,
    n: Fe,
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
  if (Ve(a) && Ve(n))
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
function Be(e, t, l) {
  return ai(e, t, l);
}
function ai(e, t, l = We) {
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
  o.call = (g, b, C) => Lt(g, c, b, C);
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
  Ue(t) ? i = t : (i = t.handler, l = t);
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
function ft(e, t, l = We) {
  const a = ii(), n = Tt(t), i = el(t), s = co(e, n), o = gu((d, r) => {
    let c, h = We, p;
    return sr(() => {
      const g = e[n];
      Ct(c, g) && (c = g, r());
    }), {
      get() {
        return d(), l.get ? l.get(c) : c;
      },
      set(g) {
        const b = l.set ? l.set(g) : g;
        if (!Ct(b, c) && !(h !== We && Ct(g, h)))
          return;
        const C = a.vnode.props;
        C && // check if parent has passed v-model
        (t in C || n in C || i in C) && (`onUpdate:${t}` in C || `onUpdate:${n}` in C || `onUpdate:${i}` in C) || (c = g, r()), a.emit(`update:${t}`, b), Ct(g, b) && Ct(g, h) && !Ct(b, p) && r(), h = g, p = b;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let d = 0;
    return {
      next() {
        return d < 2 ? { value: d++ ? s || We : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const co = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Tt(t)}Modifiers`] || e[`${el(t)}Modifiers`];
function ur(e, t, ...l) {
  if (e.isUnmounted) return;
  const a = e.vnode.props || We;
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
  if (!Ue(e)) {
    const d = (r) => {
      const c = fo(r, t, !0);
      c && (o = !0, ct(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  return !i && !o ? (Qe(e) && a.set(e, null), null) : (Ve(i) ? i.forEach((d) => s[d] = null) : ct(s, i), Qe(e) && a.set(e, s), s);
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
    inheritAttrs: C
  } = e, S = Pa(e);
  let w, U;
  try {
    if (l.shapeFlag & 4) {
      const x = n || a, M = x;
      w = jt(
        r.call(
          M,
          x,
          c,
          h,
          g,
          p,
          b
        )
      ), U = o;
    } else {
      const x = t;
      w = jt(
        x.length > 1 ? x(
          h,
          { attrs: o, slots: s, emit: d }
        ) : x(
          h,
          null
        )
      ), U = t.props ? o : dr(o);
    }
  } catch (x) {
    Yl.length = 0, Ya(x, e, 1), w = N(Qt);
  }
  let R = w;
  if (U && C !== !1) {
    const x = Object.keys(U), { shapeFlag: M } = R;
    x.length && M & 7 && (i && x.some(Ln) && (U = cr(
      U,
      i
    )), R = Ol(R, U, !1, !0));
  }
  return l.dirs && (R = Ol(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(l.dirs) : l.dirs), l.transition && Zn(R, l.transition), w = R, Pa(S), w;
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
  t && t.pendingBranch ? Ve(e) ? t.effects.push(...e) : t.effects.push(e) : xu(e);
}
const L = Symbol.for("v-fgt"), _a = Symbol.for("v-txt"), Qt = Symbol.for("v-cmt"), ka = Symbol.for("v-stc"), Yl = [];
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
}) => (typeof e == "number" && (e = "" + e), e != null ? it(e) || dt(e) || Ue(e) ? { i: rt, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, a = 0, n = null, i = e === L ? 0 : 1, s = !1, o = !1) {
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
    o && !it(o) && (t.class = at(o)), Qe(d) && (Yn(d) && !Ve(d) && (d = ct({}, d)), t.style = nl(d));
  }
  const s = it(e) ? 1 : vo(e) ? 128 : Vu(e) ? 64 : Qe(e) ? 4 : Ue(e) ? 2 : 0;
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
      l && i ? Ve(i) ? i.concat(wa(t)) : [i, wa(t)] : wa(t)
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
    patchFlag: t && e.type !== L ? s === -1 ? 16 : s | 16 : s,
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
function X(e = " ", t = 0) {
  return N(_a, null, e, t);
}
function gr(e, t) {
  const l = N(ka, null, e);
  return l.staticCount = t, l;
}
function I(e = "", t = !1) {
  return t ? (u(), he(Qt, null, e)) : N(Qt, null, e);
}
function jt(e) {
  return e == null || typeof e == "boolean" ? N(Qt) : Ve(e) ? N(
    L,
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
  else if (Ve(t))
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
  else Ue(t) ? (t = { default: t, _ctx: rt }, l = 32) : (t = String(t), a & 64 ? (l = 16, t = [X(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function il(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const a = e[l];
    for (const n in a)
      if (n === "class")
        t.class !== a.class && (t.class = at([t.class, a.class]));
      else if (n === "style")
        t.style = nl([t.style, a.style]);
      else if (Ha(n)) {
        const i = t[n], s = a[n];
        s && i !== s && !(Ve(i) && i.includes(s)) && (t[n] = i ? [].concat(i, s) : s);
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
    propsDefaults: We,
    // inheritAttrs
    inheritAttrs: a.inheritAttrs,
    // state
    ctx: We,
    data: We,
    props: We,
    attrs: We,
    slots: We,
    refs: We,
    setupState: We,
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
  Ue(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Qe(t) && (e.setupState = Es(t)), yo(e);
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
  return Ue(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ir(e) {
  return Ue(e) && "__vccOpts" in e;
}
const ne = (e, t) => ku(e, t, aa);
function ge(e, t, l) {
  try {
    Ea(-1);
    const a = arguments.length;
    return a === 2 ? Qe(t) && !Ve(t) ? la(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (a > 3 ? l = Array.prototype.slice.call(arguments, 2) : a === 3 && la(l) && (l = [l]), N(e, t, l));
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
  if (Ve(l))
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
  if (Ve(t)) {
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
    return !!(t === "innerHTML" || t === "textContent" || t in e && Fi(t) && Ue(l));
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
  return Ve(t) ? (l) => ya(t, l) : t;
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
      if (Ve(a)) {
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
  if (Ve(t))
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
}, nt = {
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
  const l = e.multiple, a = Ve(t);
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
      return nt;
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
}, Ee = (e, t) => {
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
    !Ue(i) && !i.render && !i.template && (i.template = n.innerHTML), n.nodeType === 1 && (n.textContent = "");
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
    const t = ft(e, "modelValue"), l = P(), a = oa();
    let n;
    return _n(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Be(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (n = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (u(), m("dialog", {
      ref_key: "el",
      ref: l,
      class: at(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": H(a),
      onClose: s[2] || (s[2] = (o) => {
        var d;
        t.value = !1, (d = H(n)) == null || d.focus();
      }),
      onClick: s[3] || (s[3] = Ee((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", ad, [
          v("h2", { id: H(a) }, f(e.title), 9, nd),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = Ee((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = Ee(() => {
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
    if (!(r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") && t !== "order" || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(r)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !n && r.startsWith("/signing-keys/"))))
      for (const [h, p] of Object.entries(c)) {
        if (!a && h !== "get") continue;
        const g = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((M) => !M.startsWith("{")), b = g[0], C = g.at(-1), S = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], w = l(
          sd[r] || (Ki[C] ? (["keys", "Preferences"].includes(C) ? S + " " : "") + Ki[C] : g.length > 1 ? S + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[C] || C) : S) + " " + ($o[b] || { api: "فروشگاه", media: "رسانه" }[b] || b),
          h.toUpperCase() + " · " + g.join(" / ")
        ), U = ((o = p.requestBody) == null ? void 0 : o.content) || {}, R = An(e, ((d = U["application/json"]) == null ? void 0 : d.schema) || {}), x = (p.parameters || []).filter(
          (M) => ["path", "query"].includes(M.in) && !(r === "/tickets/search" && M.name === "preview")
        );
        s.push({
          title: w,
          method: h,
          path: r,
          resource: b,
          params: x,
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
    const t = P(), l = P({}), a = P(!1), n = P(!1), i = P("");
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
      return u(), m(L, null, [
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
          }, null, 8, rd)) : I("", !0),
          v("span", null, [
            v("b", null, f(e.t("کاروانک", "Carvanak")), 1),
            v("small", null, f((h = t.value) == null ? void 0 : h.name), 1),
            (p = t.value) != null && p.phone ? (u(), m("bdi", dd, f(t.value.phone), 1)) : I("", !0)
          ])
        ], 8, ud),
        N(_t, {
          modelValue: a.value,
          "onUpdate:modelValue": r[5] || (r[5] = (g) => a.value = g),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: ce(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: Ee(o, ["prevent"])
            }, [
              v("div", cd, [
                l.value.portrait ? (u(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, fd)) : I("", !0),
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
                }, f(e.t("حذف عکس", "Remove photo")), 9, md)) : I("", !0)
              ]),
              v("label", null, [
                X(f(e.t("نام و نام خانوادگی", "Full name")), 1),
                we(v("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (g) => l.value.name = g),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [De, l.value.name]
                ])
              ]),
              v("label", null, [
                X(f(e.t("شماره تماس", "Phone")), 1),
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
              i.value ? (u(), m("p", hd, f(i.value), 1)) : I("", !0),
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
    for (const C of n) C.hidden = !$t(C.textContent + " " + C.hash + (C.hash === "#support" ? " تیکت" : "") + " " + (((b = (g = C.closest("details")) == null ? void 0 : g.querySelector("summary")) == null ? void 0 : b.textContent) || "")).includes(p);
    for (const C of i)
      C.hidden = !C.querySelector("a:not([hidden])"), C.open = p ? !C.hidden : !!o[C.dataset.group] || !!C.querySelector("[aria-current]");
    c.textContent = n.some((C) => !C.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [p, g, b] of [...gd, ["سایر", "Other", ""]]) {
    const C = [...s].filter((M) => !b || b.split(" ").includes(M.hash.slice(1)));
    if (!C.length) continue;
    const S = document.createElement("details"), w = document.createElement("summary");
    S.dataset.group = g, w.textContent = l(p, g);
    const U = document.createElement("small");
    U.className = "nav-count", U.textContent = C.length.toLocaleString(document.documentElement.lang), w.append(U), S.append(w);
    const R = /* @__PURE__ */ new Map(), x = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const M of C) {
      const q = M.dataset.module || "";
      if (g === "Locations" || !x[q] || C.filter((K) => K.dataset.module === q).length < 2) {
        S.append(M);
        continue;
      }
      if (!R.has(q)) {
        const K = document.createElement("details"), z = document.createElement("summary");
        K.dataset.group = g + "-" + q;
        const oe = document.createElement("span");
        oe.textContent = x[q], oe.className = "branch-title", z.append(oe), K.append(z), S.append(K), R.set(q, K), i.push(K), K.open = o[K.dataset.group] ?? !0, o[K.dataset.group] = K.open, z.addEventListener("click", () => {
          t.value || (o[K.dataset.group] = !K.open, d());
        });
      }
      R.get(q).append(M);
    }
    for (const M of C) s.delete(M);
    S.open = o[g] ?? i.length === 0, o[g] = S.open, w.addEventListener("click", () => {
      $t(t.value) || (o[g] = !S.open, d());
    }), i.push(S), e.append(S);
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
    for (const C of n)
      if (C.hash === g) {
        C.setAttribute("aria-current", "page");
        const S = C.closest("details");
        if (S) {
          S.open = !0;
          const w = (b = S.parentElement) == null ? void 0 : b.closest("details");
          w && (w.open = !0);
        }
        e.clientHeight && (e.scrollTop += C.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else C.removeAttribute("aria-current");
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
    const l = e, a = ft(e, "modelValue"), n = t, i = oa(), s = P(), o = P(), d = P(!1), r = P(""), c = P(-1), h = ne(
      () => l.multiple ? a.value ?? [] : a.value == null ? [] : [a.value]
    ), p = ne(
      () => l.options.map(
        (B) => typeof B == "string" ? { value: B, label: B } : B
      )
    ), g = ne(
      () => new Map(p.value.map((B) => [B.value, B.label]))
    ), b = ne(
      () => p.value.map((B) => {
        const F = l.grouped ? B.group || "سایر" : "";
        return {
          item: B,
          key: F,
          term: $t(B.label + " " + F + " " + (B.keywords || ""))
        };
      })
    ), C = ne(() => {
      const B = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const F = $t(r.value);
      for (const { item: D, key: O, term: Y } of b.value)
        Y.includes(F) && (B.has(O) || B.set(O, []), B.get(O).push(D));
      let G = 0;
      return Array.from(B, ([D, O]) => ({
        name: D,
        rows: O.map((Y) => ({ ...Y, index: G++ }))
      }));
    }), S = ne(() => C.value.flatMap((B) => B.rows)), w = (B) => h.value.includes(B.value), U = (B) => B.disabled || !w(B) && l.multiple && l.max != null && h.value.length >= l.max, R = ne(() => S.value.filter((B) => !U(B)));
    function x(B) {
      c.value = B, jl(
        () => {
          var F, G;
          return (G = (F = s.value) == null ? void 0 : F.querySelector('[data-active="true"]')) == null ? void 0 : G.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function M() {
      var B;
      x(((B = R.value.find(w) || R.value[0]) == null ? void 0 : B.index) ?? -1);
    }
    Be(R, () => {
      d.value && M();
    }), Be(r, (B) => n("search", B)), Be(
      () => l.disabled,
      (B) => {
        B && K();
      }
    );
    function q() {
      l.disabled || d.value || (d.value = !0, M());
    }
    function K() {
      d.value = !1, r.value = "", c.value = -1;
    }
    function z(B) {
      a.value = h.value.filter((F) => F !== B), o.value.focus();
    }
    function oe(B) {
      !B || U(B) || (l.multiple ? (w(B) ? z(B.value) : a.value = [...h.value, B.value], r.value = "") : (a.value = B.value, K()), o.value.focus());
    }
    function me(B) {
      if (B.isComposing) return;
      if (B.key === "Backspace" && l.multiple && !r.value && h.value.length) {
        B.preventDefault(), z(h.value.at(-1));
        return;
      }
      if (B.key === "Escape" && d.value) {
        B.preventDefault(), B.stopPropagation(), K();
        return;
      }
      if (B.key === "Tab") {
        K();
        return;
      }
      if (B.key === "Enter" || !l.searchable && B.key === " ") {
        B.preventDefault(), d.value ? oe(S.value[c.value]) : q();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(B.key) || l.searchable && ["Home", "End"].includes(B.key) && r.value)
        return;
      B.preventDefault();
      const F = R.value, G = d.value;
      if (q(), !F.length) return;
      const D = F.findIndex((Y) => Y.index === c.value), O = B.key === "Home" ? 0 : B.key === "End" ? F.length - 1 : G ? (D + (B.key === "ArrowDown" ? 1 : -1) + F.length) % F.length : B.key === "ArrowUp" ? F.length - 1 : Math.max(D, 0);
      x(F[O].index);
    }
    function pe(B) {
      var F;
      !s.value.contains(B.target) && !((F = s.value.closest("dialog")) != null && F.contains(B.target)) && K();
    }
    return St(() => document.addEventListener("pointerdown", pe)), Bt(() => document.removeEventListener("pointerdown", pe)), (B, F) => (u(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: F[5] || (F[5] = (G) => {
        s.value.contains(G.relatedTarget) || K();
      })
    }, [
      v("label", { for: H(i) }, f(e.label), 9, kd),
      v("div", wd, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((G) => G != null && G !== ""),
          id: H(i),
          "aria-expanded": d.value,
          "aria-controls": H(i) + "-list",
          "aria-activedescendant": d.value && c.value >= 0 ? H(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: d.value && e.searchable ? r.value : e.multiple ? "" : g.value.get(a.value) ?? a.value ?? "",
          placeholder: d.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: me,
          onClick: q,
          onInput: F[0] || (F[0] = (G) => {
            q(), r.value = G.target.value;
          })
        }, null, 40, Cd),
        e.clearable && h.value.length ? (u(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: F[1] || (F[1] = (G) => {
            a.value = e.multiple ? [] : null, K(), o.value.focus();
          })
        }, " × ", 8, $d)) : I("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": d.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: F[2] || (F[2] = Ee(() => {
          }, ["prevent"])),
          onClick: F[3] || (F[3] = (G) => {
            o.value.focus(), d.value ? K() : q();
          })
        }, [...F[6] || (F[6] = [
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
        id: H(i) + "-list",
        onMousedown: F[4] || (F[4] = Ee(() => {
        }, ["prevent"]))
      }, [
        (u(!0), m(L, null, ue(C.value, (G) => (u(), m("div", {
          key: G.name,
          role: G.name ? "group" : void 0,
          "aria-label": G.name || void 0
        }, [
          G.name ? (u(), m("strong", Id, f(G.name), 1)) : I("", !0),
          (u(!0), m(L, null, ue(G.rows, (D) => (u(), m("div", {
            key: D.value,
            role: "option",
            id: H(i) + "-opt" + D.index,
            "aria-selected": w(D),
            "aria-disabled": !!U(D),
            "data-active": c.value === D.index,
            onClick: (O) => oe(D)
          }, [
            X(f(D.label), 1),
            v("span", Td, f(w(D) ? "✓" : ""), 1)
          ], 8, Pd))), 128))
        ], 8, Vd))), 128)),
        S.value.length ? I("", !0) : (u(), m("p", Ud, f(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, xd), [
        [gl, d.value]
      ]),
      e.multiple && h.value.length ? (u(), m("div", Ad, [
        (u(!0), m(L, null, ue(h.value, (G) => (u(), m("span", {
          class: "pill",
          key: G
        }, [
          X(f(g.value.get(G) ?? G), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(G) ?? G),
            onClick: (D) => z(G)
          }, " × ", 8, Ed)
        ]))), 128))
      ])) : I("", !0),
      e.multiple && e.max != null ? (u(), m("small", Od, f(h.value.length) + " از " + f(e.max) + " انتخاب شده", 1)) : I("", !0)
    ], 544));
  }
}, Ye = {
  __name: "SelectBox",
  setup(e) {
    const t = P(), l = Sl([]), a = P(), n = P(""), i = P(!1), s = P(!1);
    let o = "";
    function d() {
      var b, C, S;
      const c = (b = t.value) == null ? void 0 : b.querySelector("select");
      if (!c) return;
      const h = Array.from(c.options, (w, U) => ({ label: w.label, value: U, disabled: w.disabled })), p = JSON.stringify(h);
      p !== o && (l.value = h, o = p), a.value = c.selectedIndex < 0 ? null : c.selectedIndex, i.value = c.disabled, s.value = c.required && !c.value;
      const g = c.closest("label");
      n.value = c.getAttribute("aria-label") || ((S = (C = g == null ? void 0 : g.firstChild) == null ? void 0 : C.textContent) == null ? void 0 : S.trim()) || c.name || "انتخاب";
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
        onInvalidCapture: h[0] || (h[0] = Ee((p) => {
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
}, Rd = ["width", "height"], Md = ["innerHTML"], Nd = ["href"], ze = {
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
      H(t) ? (u(), m("g", {
        key: 0,
        innerHTML: H(t)[e.name]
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
    const t = e, l = P(!1);
    return Be(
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
      }, null, 40, qd)) : (u(), he(ze, {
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
        const b = p === "number" ? (C) => Number(
          String(C).replace(/[۰-۹٠-٩]/g, (S) => S.charCodeAt(0) & 15)
        ) : String;
        for (const C of ["min", "max"]) {
          if (g[C] == null || g[C] === "") continue;
          const S = b(g[C]);
          d.push(
            (w) => w[h] != null && w[h] !== "" && (C === "min" ? b(w[h]) >= S : b(w[h]) <= S)
          );
        }
      } else if (Array.isArray(g)) {
        if (g.length) {
          const b = new Set(g);
          d.push((C) => b.has(C[h]));
        }
      } else if ($t(g)) {
        const b = $t(g);
        d.push((C) => $t(C[h]).includes(b));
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
      const C = h[g], S = p[g];
      if (C == null && S == null) continue;
      if (C == null || S == null) return C == null ? 1 : -1;
      const w = typeof C == "number" && typeof S == "number" ? C - S : c(C, S);
      if (w) return b ? -w : w;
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
    const t = e, l = ft(e, "modelValue"), a = P(l.value);
    let n;
    Be(l, (d) => {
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
          Zt(Ee(i, ["prevent"]), ["enter"]),
          Zt(Ee(s, ["prevent"]), ["esc"])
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
}, _e = {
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
      class: at(["btn ck-button", { "ck-square": e.iconLabel }]),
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
    const t = e, l = ne(
      () => t.calendar === "gregory" ? Vo : Qd
    ), a = (k) => l.value.parts(k), n = (k, T) => l.value.start(k, T), i = (k) => l.value.display(k), s = (k) => l.value.parse(k), o = ne(() => l.value.months), d = ft(e, "modelValue"), r = oa(), c = P(), h = P(), p = P(""), g = P(""), b = P(mn()), C = P(mn()), S = ne(
      () => t.min ? Math.max(Gi, pa(t.min)) : Gi
    ), w = ne(
      () => t.max ? Math.min(Xi, pa(t.max)) : Xi
    ), U = ne(() => d.value ? pa(d.value) : null), R = ne(() => a(b.value)), x = ne(() => n(R.value.year, R.value.month)), M = ne(
      () => R.value.month === 12 ? n(R.value.year + 1) : n(R.value.year, R.value.month + 1)
    ), q = ne(
      () => Array.from(
        { length: Math.max(0, a(w.value).year - a(S.value).year + 1) },
        (k, T) => a(S.value).year + T
      )
    );
    function K(k) {
      return k >= S.value && k <= w.value;
    }
    function z(k = "") {
      var T;
      g.value = k, (T = h.value) == null || T.setCustomValidity(k);
    }
    function oe(k) {
      z(
        k == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : K(k) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Be(
      [d, h, l],
      ([k]) => {
        const T = k ? pa(k) : null;
        p.value = T === null ? "" : Number.isFinite(T) ? i(T) : k, k ? oe(T) : z();
      },
      { immediate: !0 }
    ), Be([S, w], () => oe(s(p.value)));
    function me() {
      const k = s(p.value);
      oe(k), g.value || (d.value = k === null ? "" : On(k), k !== null && (p.value = i(k)));
    }
    function pe(k) {
      K(k) && (d.value = On(k), p.value = i(k), z(), c.value.close());
    }
    function B() {
      p.value = "", d.value = "", z(), c.value.close(), h.value.focus();
    }
    function F(k, T = !0) {
      b.value = Math.max(S.value, Math.min(w.value, k)), T && jl(() => {
        var V;
        return (V = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : V.focus();
      });
    }
    function G() {
      C.value = mn(), c.value.showModal(), F(Number.isFinite(U.value) ? U.value : C.value);
    }
    function D(k, T, V = !1) {
      const Z = T === 12 ? n(k + 1) : n(k, T + 1);
      F(Math.min(n(k, T) + R.value.date - 1, Z - 1), V);
    }
    function O(k, T = !1) {
      const { year: V, month: Z } = a(k > 0 ? M.value : x.value - 1);
      D(V, Z, T);
    }
    function Y(k) {
      const T = b.value, V = getComputedStyle(c.value).direction === "rtl", Z = {
        ArrowLeft: V ? 1 : -1,
        ArrowRight: V ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -hn(T),
        End: 6 - hn(T)
      }[k.key];
      if (Z !== void 0) F(T + Z);
      else if (["PageUp", "PageDown"].includes(k.key)) {
        const be = k.key === "PageUp" ? -1 : 1;
        k.shiftKey ? D(R.value.year + be, R.value.month, !0) : O(be, !0);
      } else return;
      k.preventDefault();
    }
    return (k, T) => (u(), m("div", Zd, [
      v("label", { for: H(r) }, f(e.label), 9, _d),
      v("div", ec, [
        we(v("input", {
          ref_key: "input",
          ref: h,
          id: H(r),
          "onUpdate:modelValue": T[0] || (T[0] = (V) => p.value = V),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": H(r) + "hint",
          onInput: T[1] || (T[1] = (V) => z()),
          onInvalid: T[2] || (T[2] = (V) => oe(s(p.value))),
          onBlur: me,
          onKeydown: [
            Zt(Ee(me, ["prevent"]), ["enter"]),
            Zt(Ee(G, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, tc), [
          [De, p.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || S.value > w.value,
          onClick: G
        }, [...T[10] || (T[10] = [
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
        id: H(r) + "hint",
        "aria-live": "polite",
        class: at({ "ck-error": g.value })
      }, f(g.value || "سال / ماه / روز"), 11, ac),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: T[9] || (T[9] = Ee((V) => c.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", ic, [
            v("strong", null, f(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: T[3] || (T[3] = (V) => c.value.close())
            }, " × ")
          ]),
          v("div", sc, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: x.value <= S.value,
              onClick: T[4] || (T[4] = (V) => O(-1))
            }, " ‹ ", 8, oc),
            N(Ye, null, {
              default: ce(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: R.value.month,
                  onChange: T[5] || (T[5] = (V) => D(R.value.year, +V.target.value))
                }, [
                  (u(!0), m(L, null, ue(o.value, (V, Z) => (u(), m("option", {
                    key: V,
                    value: Z + 1,
                    disabled: Z + 1 < (R.value.year === a(S.value).year ? a(S.value).month : 1) || Z + 1 > (R.value.year === a(w.value).year ? a(w.value).month : 12)
                  }, f(V), 9, rc))), 128))
                ], 40, uc)
              ]),
              _: 1
            }),
            N(Ye, null, {
              default: ce(() => [
                v("select", {
                  "aria-label": "سال",
                  value: R.value.year,
                  onChange: T[6] || (T[6] = (V) => D(+V.target.value, R.value.month))
                }, [
                  (u(!0), m(L, null, ue(q.value, (V) => (u(), m("option", {
                    key: V,
                    value: V
                  }, f(H(xl)(V)), 9, cc))), 128))
                ], 40, dc)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: M.value > w.value,
              onClick: T[7] || (T[7] = (V) => O(1))
            }, " › ", 8, fc)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: Y
          }, [
            (u(), m(L, null, ue(["ش", "ی", "د", "س", "چ", "پ", "ج"], (V) => v("small", { key: V }, f(V), 1)), 64)),
            (u(!0), m(L, null, ue(H(hn)(x.value), (V) => (u(), m("span", {
              key: "pad" + V
            }))), 128)),
            (u(!0), m(L, null, ue(M.value - x.value, (V) => (u(), m("button", {
              type: "button",
              key: V,
              "aria-label": H(xl)(V) + " " + o.value[R.value.month - 1] + " " + H(xl)(R.value.year),
              tabindex: x.value + V - 1 === b.value ? 0 : -1,
              disabled: !K(x.value + V - 1),
              "aria-current": x.value + V - 1 === C.value ? "date" : void 0,
              "aria-pressed": x.value + V - 1 === U.value,
              onClick: (Z) => pe(x.value + V - 1)
            }, f(H(xl)(V)), 9, vc))), 128))
          ], 32),
          v("div", mc, [
            v("button", {
              type: "button",
              disabled: !K(C.value),
              onClick: T[8] || (T[8] = (V) => pe(C.value))
            }, " امروز", 8, hc),
            e.required ? I("", !0) : (u(), m("button", {
              key: 0,
              type: "button",
              onClick: B
            }, " پاک کردن "))
          ])
        ])
      ], 8, nc)
    ]));
  }
}, pc = { class: "ck-field" }, yc = ["for"], gc = ["aria-required", "id", "aria-describedby", "aria-invalid"], bc = ["value"], kc = ["aria-required", "id", "aria-describedby", "aria-invalid"], wc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Cc = ["id"], $c = { key: 0 }, Xe = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
      v("label", { for: H(l) }, f(e.label), 9, yc),
      e.options ? (u(), he(Ye, { key: 0 }, {
        default: ce(() => [
          we(v("select", il(a.$attrs, {
            "aria-required": !!a.$attrs.required || a.$attrs.required === "",
            id: H(l),
            "onUpdate:modelValue": n[0] || (n[0] = (i) => t.value = i),
            "aria-describedby": H(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (u(!0), m(L, null, ue(e.options, (i) => (u(), m("option", {
              key: i,
              value: i
            }, f(i), 9, bc))), 128))
          ], 16, gc), [
            [nt, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? we((u(), m("textarea", il({ key: 1 }, a.$attrs, {
        "aria-required": !!a.$attrs.required || a.$attrs.required === "",
        id: H(l),
        "onUpdate:modelValue": n[1] || (n[1] = (i) => t.value = i),
        "aria-describedby": H(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, kc)), [
        [De, t.value]
      ]) : we((u(), m("input", il({ key: 2 }, a.$attrs, {
        "aria-required": !!a.$attrs.required || a.$attrs.required === "",
        id: H(l),
        "onUpdate:modelValue": n[2] || (n[2] = (i) => t.value = i),
        "aria-describedby": H(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, wc)), [
        [Co, t.value]
      ]),
      v("small", {
        id: H(l) + "-hint",
        class: at({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        X(f(e.error || e.help), 1),
        e.counter && !e.error && a.$attrs.maxlength ? (u(), m("span", $c, f(String(t.value ?? "").length) + " از " + f(a.$attrs.maxlength) + " نویسه", 1)) : I("", !0)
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
    const l = e, a = ft(e, "modelValue"), n = t, i = P({});
    Be(a, (o) => {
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
        onSubmit: Ee(s, ["prevent"])
      }, [
        (u(!0), m(L, null, ue(e.columns, (r) => (u(), m(L, {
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
            r.type === "date" ? (u(), m(L, { key: 0 }, [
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
            ], 64)) : (u(), m(L, { key: 1 }, [
              N(Xe, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              N(Xe, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (u(), he(Xe, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", Vc, [
          N(_e, { type: "submit" }, {
            default: ce(() => [...d[1] || (d[1] = [
              X("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          N(_e, {
            variant: "ghost",
            onClick: d[0] || (d[0] = (r) => {
              n("apply", {}), a.value = !1;
            })
          }, {
            default: ce(() => [...d[2] || (d[2] = [
              X("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : I("", !0)
    ])) : I("", !0);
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
    function n(W, J) {
      var y;
      !W.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((y = window.getSelection()) != null && y.toString()) && a("open", J);
    }
    const i = ft(e, "selected"), s = ne(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = P(!1), d = oa(), r = P(1), c = P(l.sizes[0]), h = P(""), p = P({}), g = P([]), b = P(/* @__PURE__ */ new Set()), C = P(!1), S = P(!1), w = Sl({ rows: [], total: 0 }), U = P(!1), R = P(!1), x = P(0), M = ne(() => l.loading || U.value), q = ne(
      () => l.error || (R.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), K = (W) => W.toLocaleString(l.locale), z = (W) => W[l.rowKey], oe = ne(
      () => l.columns.filter((W) => W.filterable !== !1)
    ), me = ne((W) => {
      const J = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? g.value : [],
        filters: s.value.filters ? { ...p.value } : {}
      };
      return W && W.search === J.search && W.locale === J.locale && JSON.stringify(W.sort) === JSON.stringify(J.sort) && JSON.stringify(W.filters) === JSON.stringify(J.filters) ? W : J;
    }), pe = ne(() => s.value.pagination ? c.value : 0);
    Be(
      [me, pe],
      () => {
        r.value = 1, b.value.clear();
      },
      { flush: "sync" }
    ), Be(
      () => l.sizes,
      (W) => {
        W.includes(c.value) || (c.value = W[0]);
      }
    ), Be(
      () => s.value.selection,
      () => i.value = []
    ), Be(
      () => s.value.multiSort,
      (W) => {
        W || (g.value = g.value.slice(0, 1));
      }
    );
    const B = ne(
      () => l.loadPage ? w.value.rows : Dd(l.rows, l.columns, me.value)
    ), F = ne(
      () => l.loadPage ? w.value.total : B.value.length
    ), G = ne(
      () => pe.value ? Math.max(1, Math.ceil(F.value / pe.value)) : 1
    );
    Be([r], () => b.value.clear()), Be(G, (W) => {
      r.value > W && (r.value = W);
    });
    const D = ne(
      () => l.loadPage ? B.value : Ld(B.value, r.value, pe.value)
    );
    Be(D, (W) => a("visible", W), { immediate: !0 }), Be(
      [() => l.loadPage, me, r, pe, x],
      async ([W, J, y, E], se, ke) => {
        if (U.value = !1, R.value = !1, !W) return;
        const ve = new AbortController();
        ke(() => ve.abort()), U.value = !0;
        try {
          const Le = await W(
            {
              ...J,
              sort: JSON.parse(JSON.stringify(J.sort)),
              filters: JSON.parse(JSON.stringify(J.filters)),
              page: y,
              size: E
            },
            ve.signal
          );
          if (ve.signal.aborted) return;
          if (!Array.isArray(Le.rows) || !Number.isSafeInteger(Le.total) || Le.total < 0)
            throw Error("Invalid page");
          w.value = Le, a("loaded", Le.total);
        } catch (Le) {
          ve.signal.aborted || (R.value = !0, a("load-error", Le));
        } finally {
          ve.signal.aborted || (U.value = !1);
        }
      },
      { immediate: !0 }
    );
    function O() {
      x.value++, a("retry");
    }
    const Y = ne(() => new Set(i.value)), k = ne(
      () => D.value.filter((W) => Y.value.has(z(W))).length
    );
    function T(W) {
      const J = new Set(i.value);
      for (const y of D.value)
        W ? J.add(z(y)) : J.delete(z(y));
      i.value = [...J];
    }
    function V(W, J) {
      const y = z(W);
      i.value = s.value.selection === "single" ? [y] : J ? [...i.value, y] : i.value.filter((E) => E !== y);
    }
    function Z(W) {
      b.value.has(W) ? b.value.delete(W) : b.value.add(W);
    }
    const be = ne(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), je = P(!0);
    function Ke() {
      try {
        return be.value ? JSON.parse(localStorage.getItem(be.value)) : null;
      } catch {
        return je.value = !1, null;
      }
    }
    const Re = Ke();
    l.sizes.includes(Re == null ? void 0 : Re.size) && (c.value = Re.size);
    const Pe = P(ha(l.columns, Re));
    Be(be, () => {
      je.value = !0;
      const W = Ke();
      Pe.value = ha(l.columns, W), c.value = l.sizes.includes(W == null ? void 0 : W.size) ? W.size : l.sizes[0];
    }), Be(
      () => l.columns,
      (W) => Pe.value = ha(W, Pe.value)
    );
    const Fe = P(!1);
    Be(
      [Pe, c, Fe],
      ([W, J, y]) => {
        if (be.value && !y)
          try {
            localStorage.setItem(be.value, JSON.stringify({ ...W, size: J })), je.value = !0;
          } catch {
            je.value = !1;
          }
      },
      { deep: !0 }
    );
    const et = ne(
      () => ["density", "hide", "reorder", "pin"].some((W) => s.value[W])
    ), ye = ne(() => new Map(l.columns.map((W) => [W.key, W]))), _ = ne(() => s.value.pin ? Pe.value.pin : null), ae = ne(() => (s.value.reorder ? Pe.value.order : [...ye.value.keys()]).filter((J) => !s.value.hide || !Pe.value.hidden.includes(J)).map((J) => ye.value.get(J)).sort((J, y) => +(y.key === _.value) - +(J.key === _.value))), $ = ne(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function A(W, J) {
      const y = Pe.value.order;
      y.splice(W + J, 0, ...y.splice(W, 1));
    }
    function j(W) {
      return s.value.resize ? Pe.value.widths[W.key] : W.width || 150;
    }
    function le(W, J) {
      Pe.value.widths[W.key] = Math.max(100, Math.min(600, J));
    }
    function Q(W) {
      return getComputedStyle(W).direction === "rtl";
    }
    function ee(W, J) {
      const y = W.currentTarget, E = Q(y) ? -1 : 1, se = j(J), ke = W.clientX;
      y.setPointerCapture(W.pointerId), Fe.value = !0, y.onpointermove = (ve) => le(J, se + E * (ve.clientX - ke)), y.onlostpointercapture = () => {
        y.onpointermove = null, Fe.value = !1;
      };
    }
    function de(W) {
      return me.value.sort.find((J) => J.key === W.key);
    }
    function fe(W, J) {
      g.value = Fd(
        g.value,
        W.key,
        s.value.multiSort && (J.shiftKey || o.value)
      );
    }
    function ie() {
      const W = Bd(
        l.loadPage ? D.value : B.value,
        ae.value.filter((y) => y.exportable !== !1)
      ), J = document.createElement("a");
      J.href = URL.createObjectURL(
        new Blob([W], { type: "text/csv;charset=utf-8" })
      ), J.download = l.title + ".csv", J.click(), setTimeout(() => URL.revokeObjectURL(J.href), 1e3);
    }
    const te = P(), xe = P(!1), re = P(""), Ce = P(!1), $e = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Te = ne(
      () => l.views.includes(re.value) ? re.value : xe.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Me;
    St(() => {
      l.views.length > 1 && (Me = new ResizeObserver(
        ([W]) => xe.value = W.contentRect.width < 580
      ), Me.observe(te.value));
    }), Bt(() => Me == null ? void 0 : Me.disconnect());
    const qe = ne(() => l.imageKey && s.value.images !== !1), tt = P("");
    return (W, J) => (u(), m("section", {
      ref_key: "host",
      ref: te,
      class: at(["dt", { "dt-more": Ce.value }]),
      "data-view": Te.value,
      "data-density": s.value.density ? Pe.value.density : "normal"
    }, [
      v("div", Tc, [
        v("h2", null, [
          X(f(e.title) + " ", 1),
          v("small", null, f(K(F.value)), 1)
        ]),
        e.views.length > 1 ? (u(), m("div", Uc, [
          (u(!0), m(L, null, ue(e.views, (y) => (u(), m("button", {
            type: "button",
            key: y,
            title: $e[y][0],
            "aria-label": $e[y][0],
            "aria-pressed": Te.value === y,
            onClick: (E) => re.value = y
          }, [
            N(ze, {
              name: $e[y][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, f($e[y][0]), 1)
          ], 8, Ac))), 128))
        ])) : I("", !0),
        gt(W.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || et.value || s.value.csv || s.value.multiSort && s.value.sort ? (u(), m("div", Ec, [
        s.value.search ? (u(), he(So, {
          key: 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": J[0] || (J[0] = (y) => h.value = y),
          label: "جست‌وجو در " + e.title
        }, {
          default: ce(() => [
            N(ze, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : I("", !0),
        s.value.filters ? (u(), he(_e, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": S.value,
          onClick: J[1] || (J[1] = (y) => {
            S.value = !S.value, C.value = !1, Ce.value = !1;
          })
        }, {
          default: ce(() => [
            N(ze, {
              name: "funnel",
              size: 16
            }),
            J[19] || (J[19] = X("فیلتر ", -1)),
            Object.keys(p.value).length ? (u(), m("span", Oc, f(K(Object.keys(p.value).length)), 1)) : I("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : I("", !0),
        et.value || s.value.csv || s.value.sort && s.value.multiSort ? (u(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Ce.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: J[2] || (J[2] = (y) => {
            Ce.value = !Ce.value, C.value = !1, S.value = !1;
          })
        }, [
          N(ze, { name: "ellipsis" })
        ], 8, Rc)) : I("", !0),
        s.value.sort && s.value.multiSort ? we((u(), he(_e, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: J[3] || (J[3] = (y) => o.value = !o.value)
        }, {
          default: ce(() => [
            N(ze, {
              name: "list-filter",
              size: 16
            }),
            J[20] || (J[20] = X("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [gl, Ce.value]
        ]) : I("", !0),
        et.value ? we((u(), he(_e, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": C.value,
          onClick: J[4] || (J[4] = (y) => {
            C.value = !C.value, S.value = !1;
          })
        }, {
          default: ce(() => [
            N(ze, {
              name: "sliders-horizontal",
              size: 16
            }),
            J[21] || (J[21] = X("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [gl, Ce.value]
        ]) : I("", !0),
        s.value.csv ? we((u(), he(_e, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: M.value || !!q.value || !D.value.length,
          onClick: ie
        }, {
          default: ce(() => [
            N(ze, {
              name: "download",
              size: 16
            }),
            X(f(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [gl, Ce.value]
        ]) : I("", !0)
      ])) : I("", !0),
      s.value.filters ? (u(), he(Ic, {
        key: 1,
        modelValue: S.value,
        "onUpdate:modelValue": J[5] || (J[5] = (y) => S.value = y),
        columns: oe.value,
        filters: p.value,
        onApply: J[6] || (J[6] = (y) => p.value = y)
      }, null, 8, ["modelValue", "columns", "filters"])) : I("", !0),
      C.value ? (u(), m("div", Mc, [
        v("div", Nc, [
          s.value.density ? (u(), m("label", jc, [
            J[23] || (J[23] = X("تراکم ردیف‌ها ", -1)),
            N(Ye, null, {
              default: ce(() => [
                we(v("select", {
                  "onUpdate:modelValue": J[7] || (J[7] = (y) => Pe.value.density = y)
                }, [...J[22] || (J[22] = [
                  v("option", { value: "compact" }, "فشرده", -1),
                  v("option", { value: "normal" }, "معمولی", -1),
                  v("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [nt, Pe.value.density]
                ])
              ]),
              _: 1
            })
          ])) : I("", !0),
          s.value.pin ? (u(), m("p", qc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : I("", !0),
          (u(!0), m(L, null, ue(Pe.value.order, (y, E) => {
            var se, ke;
            return u(), m("div", {
              class: "dt-config",
              key: y
            }, [
              v("label", null, [
                s.value.hide ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !Pe.value.hidden.includes(y),
                  disabled: ae.value.length === 1 && ae.value[0].key === y,
                  onChange: (ve) => Pe.value.hidden = ve.target.checked ? Pe.value.hidden.filter((Le) => Le !== y) : [...Pe.value.hidden, y]
                }, null, 40, Dc)) : I("", !0),
                X(f((se = ye.value.get(y)) == null ? void 0 : se.label), 1)
              ]),
              s.value.pin ? (u(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": Pe.value.pin === y,
                "aria-label": "ثابت کردن " + ((ke = ye.value.get(y)) == null ? void 0 : ke.label),
                onClick: (ve) => Pe.value.pin = Pe.value.pin === y ? null : y
              }, f(Pe.value.pin === y ? "آزاد" : "ثابت"), 9, Lc)) : I("", !0),
              s.value.reorder ? (u(), m(L, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: E === 0,
                  "aria-label": "بالا " + y,
                  onClick: (ve) => A(E, -1)
                }, " ↑", 8, Fc),
                v("button", {
                  type: "button",
                  disabled: E === Pe.value.order.length - 1,
                  "aria-label": "پایین " + y,
                  onClick: (ve) => A(E, 1)
                }, " ↓ ", 8, Bc)
              ], 64)) : I("", !0)
            ]);
          }), 128)),
          je.value ? I("", !0) : (u(), m("p", zc, "ذخیرهٔ محلی در دسترس نیست.")),
          N(_e, {
            variant: "outline",
            onClick: J[8] || (J[8] = (y) => {
              Pe.value = H(ha)(l.columns), c.value = e.sizes[0];
            })
          }, {
            default: ce(() => [...J[24] || (J[24] = [
              X("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          N(_e, {
            onClick: J[9] || (J[9] = (y) => C.value = !1)
          }, {
            default: ce(() => [...J[25] || (J[25] = [
              X("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : I("", !0),
      Object.keys(me.value.filters).length ? (u(), m("div", Hc, [
        (u(!0), m(L, null, ue(Object.keys(me.value.filters), (y) => {
          var E;
          return u(), m("button", {
            type: "button",
            class: "pill",
            key: y,
            onClick: (se) => delete p.value[y]
          }, f((E = ye.value.get(y)) == null ? void 0 : E.label) + " × ", 9, Wc);
        }), 128))
      ])) : I("", !0),
      i.value.length && s.value.selection ? (u(), m("div", Kc, [
        v("strong", null, f(K(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !M.value && !q.value ? gt(W.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : I("", !0),
        v("button", {
          type: "button",
          onClick: J[10] || (J[10] = (y) => i.value = [])
        }, "لغو انتخاب")
      ])) : I("", !0),
      Te.value !== "table" ? (u(), m("div", Jc, [
        s.value.selection === "multiple" ? (u(), m("label", Gc, [
          v("input", {
            type: "checkbox",
            disabled: M.value || !!q.value || !D.value.length,
            checked: !!D.value.length && k.value === D.value.length,
            indeterminate: k.value > 0 && k.value < D.value.length,
            onChange: J[11] || (J[11] = (y) => T(y.target.checked))
          }, null, 40, Xc),
          J[26] || (J[26] = X(" انتخاب صفحه", -1))
        ])) : I("", !0),
        s.value.sort ? (u(), he(Ye, { key: 1 }, {
          default: ce(() => [
            we(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": J[12] || (J[12] = (y) => tt.value = y),
              onChange: J[13] || (J[13] = (y) => {
                tt.value ? fe(ye.value.get(tt.value), y) : g.value = [], tt.value = "";
              })
            }, [
              J[27] || (J[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (u(!0), m(L, null, ue(ae.value.filter((y) => y.sortable !== !1), (y) => (u(), m("option", {
                key: y.key,
                value: y.key
              }, f(y.label) + " " + f(de(y) ? de(y).desc ? "↓" : "↑" : ""), 9, Yc))), 128))
            ], 544), [
              [nt, tt.value]
            ])
          ]),
          _: 1
        })) : I("", !0),
        (u(!0), m(L, null, ue(me.value.sort, (y) => (u(), m("button", {
          key: y.key,
          type: "button",
          class: "pill",
          onClick: (E) => fe(ye.value.get(y.key), E)
        }, f(ye.value.get(y.key).label) + " " + f(y.desc ? "↓" : "↑"), 9, Qc))), 128)),
        me.value.sort.length ? (u(), m("button", {
          key: 2,
          type: "button",
          onClick: J[14] || (J[14] = (y) => g.value = [])
        }, " پاک کردن ترتیب ")) : I("", !0)
      ])) : I("", !0),
      Te.value !== "table" && !M.value && !q.value && D.value.length ? (u(), m("div", Zc, [
        (u(!0), m(L, null, ue(D.value, (y) => (u(), m("article", {
          onClick: (E) => n(E, y),
          key: z(y),
          class: at({ "dt-chosen": Y.value.has(z(y)) })
        }, [
          v("div", ef, [
            s.value.selection ? (u(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: H(d),
              "aria-label": "انتخاب " + z(y),
              checked: Y.value.has(z(y)),
              onChange: (E) => V(y, E.target.checked)
            }, null, 40, tf)) : I("", !0),
            qe.value ? (u(), he(Ji, {
              key: 1,
              src: y[e.imageKey],
              alt: y[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : I("", !0),
            v("div", lf, [
              gt(W.$slots, "heading", { row: y }, () => [
                v("bdi", null, f(y[ae.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? gt(W.$slots, "actions", {
              key: 2,
              row: y
            }) : I("", !0)
          ]),
          v("dl", null, [
            (u(!0), m(L, null, ue(ae.value.slice(1), (E) => (u(), m("div", {
              key: E.key
            }, [
              v("dt", null, f(E.label), 1),
              v("dd", null, [
                gt(W.$slots, "cell-" + E.key, {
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
            "aria-expanded": b.value.has(z(y)),
            onClick: (E) => Z(z(y))
          }, [
            X(f(b.value.has(z(y)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(ze, {
              name: "chevron-down",
              size: 15
            })
          ], 8, af)) : I("", !0),
          s.value.details && b.value.has(z(y)) ? (u(), m("div", nf, [
            gt(W.$slots, "details", { row: y })
          ])) : I("", !0)
        ], 10, _c))), 128))
      ])) : I("", !0),
      Te.value === "table" ? (u(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": M.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: at({ "dt-sticky": s.value.sticky }),
          style: nl({
            width: ae.value.reduce((y, E) => y + j(E), $.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            s.value.selection ? (u(), m("col", uf)) : I("", !0),
            s.value.details ? (u(), m("col", rf)) : I("", !0),
            (u(!0), m(L, null, ue(ae.value, (y) => (u(), m("col", {
              key: y.key,
              style: nl({ width: j(y) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (u(), m("col", {
              key: 2,
              style: nl({ width: e.actionWidth + "px" })
            }, null, 4)) : I("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              s.value.selection ? (u(), m("th", df, [
                s.value.selection === "multiple" ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: M.value || !!q.value || !D.value.length,
                  checked: !!D.value.length && k.value === D.value.length,
                  indeterminate: k.value > 0 && k.value < D.value.length,
                  onChange: J[15] || (J[15] = (y) => T(y.target.checked))
                }, null, 40, cf)) : (u(), m("span", ff, "انتخاب"))
              ])) : I("", !0),
              s.value.details ? (u(), m("th", vf, [...J[28] || (J[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : I("", !0),
              (u(!0), m(L, null, ue(ae.value, (y) => {
                var E;
                return u(), m("th", {
                  key: y.key,
                  scope: "col",
                  class: at({ "dt-pin": _.value === y.key }),
                  "aria-sort": de(y) && ((E = me.value.sort[0]) == null ? void 0 : E.key) === y.key ? de(y).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && y.sortable !== !1 ? (u(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (se) => fe(y, se),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : y.label
                  }, [
                    X(f(y.label) + " ", 1),
                    v("span", null, f(de(y) ? de(y).desc ? "↓" : "↑" : "") + f(de(y) && g.value.length > 1 ? K(g.value.indexOf(de(y)) + 1) : ""), 1)
                  ], 8, hf)) : (u(), m(L, { key: 1 }, [
                    X(f(y.label), 1)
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
                    onPointerdown: Ee((se) => ee(se, y), ["prevent"]),
                    onKeydown: [
                      Zt(Ee((se) => le(y, j(y) + (Q(se.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Zt(Ee((se) => le(y, j(y) + (Q(se.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, pf)) : I("", !0)
                ], 10, mf);
              }), 128)),
              s.value.actions ? (u(), m("th", yf, [...J[29] || (J[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : I("", !0)
            ])
          ]),
          !M.value && !q.value ? (u(), m("tbody", gf, [
            (u(!0), m(L, null, ue(D.value, (y) => (u(), m(L, {
              key: z(y)
            }, [
              v("tr", {
                onClick: (E) => n(E, y),
                class: at({ "dt-chosen": Y.value.has(z(y)) })
              }, [
                s.value.selection ? (u(), m("td", kf, [
                  v("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: H(d),
                    "aria-label": "انتخاب " + z(y),
                    checked: Y.value.has(z(y)),
                    onChange: (E) => V(y, E.target.checked)
                  }, null, 40, wf)
                ])) : I("", !0),
                s.value.details ? (u(), m("td", Cf, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + z(y),
                    "aria-expanded": b.value.has(z(y)),
                    onClick: (E) => Z(z(y))
                  }, [
                    N(ze, {
                      name: b.value.has(z(y)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, $f)
                ])) : I("", !0),
                (u(!0), m(L, null, ue(ae.value, (E) => (u(), m("td", {
                  key: E.key,
                  class: at({ "dt-pin": _.value === E.key })
                }, [
                  qe.value && E.key === ae.value[0].key ? (u(), he(Ji, {
                    key: 0,
                    src: y[e.imageKey],
                    alt: y[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : I("", !0),
                  gt(W.$slots, "cell-" + E.key, {
                    row: y,
                    value: y[E.key]
                  }, () => [
                    v("bdi", null, f(E.format ? E.format(y[E.key]) : y[E.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (u(), m("td", Sf, [
                  v("div", xf, [
                    gt(W.$slots, "actions", { row: y })
                  ])
                ])) : I("", !0)
              ], 10, bf),
              s.value.details && b.value.has(z(y)) ? (u(), m("tr", Vf, [
                v("td", {
                  colspan: ae.value.length + $.value
                }, [
                  gt(W.$slots, "details", { row: y })
                ], 8, If)
              ])) : I("", !0)
            ], 64))), 128))
          ])) : I("", !0)
        ], 14, of)
      ], 8, sf)) : I("", !0),
      M.value ? (u(), m("div", Pf, [
        N(H(En), { skeleton: "" }),
        N(H(En))
      ])) : q.value ? (u(), m("div", Tf, [
        N(H(kl), { tone: "danger" }, {
          default: ce(() => [
            X(f(q.value), 1)
          ]),
          _: 1
        }),
        N(_e, {
          size: "sm",
          onClick: O
        }, {
          default: ce(() => [...J[30] || (J[30] = [
            X("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : D.value.length ? I("", !0) : (u(), m("div", Uf, [
        N(H(si), { title: "نتیجه‌ای پیدا نشد" }, {
          default: ce(() => [
            h.value || Object.keys(me.value.filters).length ? (u(), he(_e, {
              key: 0,
              variant: "soft",
              onClick: J[16] || (J[16] = (y) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: ce(() => [...J[31] || (J[31] = [
                X("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : I("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (u(), m("div", Af, [
        s.value.size ? (u(), m("label", Ef, [
          J[32] || (J[32] = X("ردیف ", -1)),
          N(Ye, null, {
            default: ce(() => [
              we(v("select", {
                "onUpdate:modelValue": J[17] || (J[17] = (y) => c.value = y),
                "aria-label": "تعداد ردیف"
              }, [
                (u(!0), m(L, null, ue(e.sizes, (y) => (u(), m("option", {
                  key: y,
                  value: y
                }, f(K(y)), 9, Of))), 128))
              ], 512), [
                [nt, c.value]
              ])
            ]),
            _: 1
          })
        ])) : I("", !0),
        v("span", Rf, f(K(F.value ? (r.value - 1) * c.value + 1 : 0)) + " تا " + f(K(Math.min(r.value * c.value, F.value))) + " از " + f(K(F.value)), 1),
        G.value > 1 ? (u(), he(H(ra), {
          key: 1,
          total: G.value,
          modelValue: r.value,
          "onUpdate:modelValue": J[18] || (J[18] = (y) => r.value = y),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : I("", !0)
      ])) : I("", !0)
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
      heading: ce(({ row: s }) => [
        v("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, f(s.name), 9, Mf)
      ]),
      "cell-name": ce(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, f(s.name), 9, Nf)
      ]),
      "cell-pages": ce(({ row: s }) => [
        s.controls.length > 1 ? (u(), he(Dt, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (u(!0), m(L, { key: 1 }, ue(s.controls, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, jf))), 128)),
        s.controls.length ? I("", !0) : (u(), m("span", qf, "—"))
      ]),
      "cell-docs": ce(({ row: s }) => [
        (u(!0), m(L, null, ue(s.references, (o) => (u(), m("a", {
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
    const t = ft(e, "modelValue"), l = P(""), a = P(""), n = P("");
    return Be([l, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const s = i.trim().replace(/[۰-۹٠-٩]/g, (o) => o.charCodeAt(0) & 15);
      t.value.phoneNumber !== s && (t.value.phoneNumber = s, t.value.userId = "", a.value = n.value = "");
    }), Be(l, (i, s, o) => {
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
        N(Xe, {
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
        N(Xe, {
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
      a.value ? (u(), m("strong", Jf, f(a.value) + " · " + f(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + f(e.t("ریال", "IRR")), 1)) : I("", !0),
      n.value ? (u(), m("small", Gf, f(n.value), 1)) : I("", !0)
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
    const t = e, l = ft(e, "modelValue"), a = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), n = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = P([]), o = P(!1), d = P(!1), r = P(1), c = P(1), h = P("");
    let p, g = 0;
    function b(w) {
      var R, x, M, q, K;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const z = t.kind === "Address" ? [w.title, (R = w.city) == null ? void 0 : R.name, w.address] : t.kind === "Phone" ? [w.title, w.number] : [(x = w.item) == null ? void 0 : x.title, (M = w.item) == null ? void 0 : M.code, (q = w.saleType) == null ? void 0 : q.title, w.fee, (K = w.currency) == null ? void 0 : K.title];
        return { value: w.id, label: z.filter((oe) => oe != null && oe !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const z = new Date(w.date || w.createdAt), oe = Number.isNaN(z.valueOf()) ? "" : z.toLocaleDateString(t.t("fa-IR", "en")), me = Number(w.amount ?? w.netPrice ?? w.totalAmount), pe = w.number || w.providerTrackingCode || w.providerPaymentId || String(w.id).slice(-8);
        return { value: w.id, label: [pe, w.provider, oe, Number.isFinite(me) ? me.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const U = i ? w.displayName || w.name : a ? [w.firstName, w.lastName, w.companyName].filter(Boolean).join(" ") : w.title || w.name;
      return { value: w.id, label: [U, w.code, a && (w.phoneNumber || w.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: w.barcode || "" };
    }
    function C(w = "", U = 1) {
      h.value = w, w = w.trim().replace(/[۰-۹٠-٩]/g, (M) => M.charCodeAt(0) & 15), clearTimeout(p);
      const R = ++g, x = l.value;
      p = setTimeout(async () => {
        d.value = !0;
        try {
          const M = !w || !a && t.kind !== "Item" ? [""] : a ? /^\d/.test(w) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], q = await Promise.all(M.map((oe) => He(n + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + U + (oe ? "&" + oe + "=" + encodeURIComponent(w) : "")))), K = new Map(q.flatMap((oe) => oe.items || []).map((oe) => [oe.id, b(oe)])), z = Math.max(1, ...q.map((oe) => Math.ceil(oe.totalCount / (oe.pageSize || 100)) || 1));
          if (x && !K.has(x)) {
            const oe = s.value.find((me) => me.value === x);
            K.set(x, oe || (i ? { value: x, label: t.t("انتخاب قبلی", "Previous selection") } : b(await He(n + "/" + encodeURIComponent(x)))));
          }
          R === g && (r.value = U, c.value = z, s.value = [...K.values()], o.value = !1);
        } catch {
          R === g && (o.value = !0);
        } finally {
          R === g && (d.value = !1);
        }
      }, w ? 260 : 0);
    }
    function S(w) {
      (a || t.kind === "Item") && C(w);
    }
    return Be(l, () => {
      (!s.value.length || l.value && !s.value.some((w) => w.value === l.value)) && C();
    }, { immediate: !0 }), Bt(() => {
      clearTimeout(p), g++;
    }), (w, U) => o.value ? (u(), m("label", Qf, [
      X(f(e.label), 1),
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
        placeholder: H(a) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: S
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      c.value > 1 ? (u(), he(H(ra), {
        key: 0,
        "model-value": r.value,
        total: c.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": U[1] || (U[1] = (R) => C(h.value, R))
      }, null, 8, ["model-value", "total", "label", "locale"])) : I("", !0)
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
    const t = e, l = ft(e, "modelValue"), a = P([]), n = P(!1), i = P(!1);
    return Be(() => t.customer, async (s, o, d) => {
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
      i.value ? (u(), m("small", _f, f(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : I("", !0)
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
    const a = ["quantity", "fee", "discount", "tax", "duty", "addition"], n = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (r) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(r), s = (r) => Number(r.toFixed(6)), o = ne(() => t.value.items.some((r) => r.netPrice < 0 || !Number.isSafeInteger(Math.trunc(r.price)) || !Number.isSafeInteger(Math.trunc(r.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return Be(() => t.value.items, (r) => {
      for (const c of r)
        c.price = s((c.quantity || 0) * (c.fee || 0)), c.netPrice = s(c.price - (c.discount || 0) + (c.tax || 0) + (c.duty || 0) + (c.addition || 0));
      for (const c of n) t.value[c] = s(r.reduce((h, p) => h + (p[c] || 0), 0));
    }, { deep: !0, immediate: !0 }), (r, c) => (u(), m("div", ev, [
      v("div", tv, [
        (u(), m(L, null, ue([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, p]) => N($a, {
          key: h,
          kind: p,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : H(Vt)(h, e.t),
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
      (u(!0), m(L, null, ue(t.value.items, (h, p) => (u(), m("fieldset", {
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
        (u(), m(L, null, ue(a, (g) => v("label", { key: g }, [
          X(f(H(Vt)(g, e.t)), 1),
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
              X(f(H(Vt)("tracingId", e.t)), 1),
              we(v("input", {
                "onUpdate:modelValue": (g) => h.tracingId = g
              }, null, 8, iv), [
                [De, h.tracingId]
              ])
            ]),
            v("label", null, [
              X(f(H(Vt)("secondaryQuantity", e.t)), 1),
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
        }, f(e.t("حذف ردیف", "Remove line")), 9, ov)) : I("", !0)
      ]))), 128)),
      v("button", {
        type: "button",
        class: "link",
        onClick: c[1] || (c[1] = (h) => t.value.items.push(l()))
      }, f(e.t("افزودن ردیف", "Add line")), 1),
      v("div", uv, [
        (u(), m(L, null, ue(n, (h) => v("span", { key: h }, f(H(Vt)(h, e.t)) + " · " + f(i(t.value[h])), 1)), 64))
      ]),
      o.value ? (u(), m("p", rv, f(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : I("", !0)
    ]));
  }
}, cv = { class: "commerce-doc" }, fv = { class: "paper-title" }, vv = { key: 0 }, mv = ["disabled"], hv = {
  key: 0,
  role: "alert"
}, pv = { class: "paper-meta" }, yv = { key: 0 }, gv = { key: 0 }, bv = { scope: "row" }, kv = { key: 0 }, wv = { key: 1 }, Cv = ["data-label"], $v = { key: 0 }, Sv = { key: 1 }, xv = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, l = t.t("fa-IR", "en"), a = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), n = (M) => M == null ? "—" : a.format(M), i = (M) => M && !isNaN(Date.parse(M)) ? new Date(M).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = P(), d = P(), r = P(!1), c = P({}), h = ne(() => t.module === "payment"), p = ne(() => t.module === "invoice"), g = ne(() => h.value ? t.t("گزارش پرداخت", "Payment report") : p.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), b = ne(() => {
      var M, q;
      return (q = (M = o.value) == null ? void 0 : M.addresses) == null ? void 0 : q.find((K) => K.id === t.record.addressId);
    }), C = ne(() => {
      var M, q, K;
      return [(M = o.value) == null ? void 0 : M.companyName, (q = o.value) == null ? void 0 : q.firstName, (K = o.value) == null ? void 0 : K.lastName].filter(Boolean).join(" ");
    }), S = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], w = ne(() => S.slice(2).filter(([M]) => t.record[M] != null)), U = ne(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : p.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    Be(() => t.record, async (M, q, K) => {
      let z = !1;
      K(() => z = !0), r.value = !0, o.value = d.value = null, c.value = {};
      const oe = (F, G, D) => D && s.has(F) ? He("/v1/api/" + G + "/" + encodeURIComponent(D)).catch(() => null) : null, [me, pe] = await Promise.all([oe("customers", "Customer", M.customerId), oe("inventory", "Currency", M.currencyId)]);
      if (z) return;
      o.value = me, d.value = pe;
      const B = [...new Set((M.items || []).filter((F) => !F.itemTitle && F.itemId).map((F) => F.itemId))];
      for (; B.length && !z; )
        await Promise.all(B.splice(0, 4).map(async (F) => {
          const G = await oe("inventory", "Item", F);
          z || (c.value[F] = G);
        }));
      z || (r.value = !1);
    }, { immediate: !0 });
    function R(M) {
      var K;
      const q = M.productCode || ((K = c.value[M.itemId]) == null ? void 0 : K.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(q) ? "" : q;
    }
    function x() {
      window.print();
    }
    return (M, q) => {
      var K, z, oe, me;
      return u(), m("div", cv, [
        v("div", fv, [
          v("strong", null, [
            X(f(g.value) + " ", 1),
            e.record.number != null ? (u(), m("bdi", vv, "#" + f(n(e.record.number)), 1)) : I("", !0)
          ]),
          v("span", null, f(i(e.record.date || e.record.createdAt)), 1),
          v("b", null, f(U.value), 1),
          v("button", {
            type: "button",
            disabled: r.value,
            onClick: x
          }, f(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, mv)
        ]),
        h.value ? (u(), m(L, { key: 0 }, [
          v("p", null, f(e.t("درگاه", "Provider")) + " · " + f(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          v("p", null, [
            X(f(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            v("bdi", null, f(e.record.providerTrackingCode || "—"), 1)
          ]),
          v("strong", null, f(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + f(n(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (u(), m("p", hv, f(e.record.lastOrchestrationError), 1)) : I("", !0)
        ], 64)) : (u(), m(L, { key: 1 }, [
          v("div", pv, [
            v("p", null, [
              X(f(e.t("خریدار", "Buyer")) + " · " + f(C.value || "—") + " ", 1),
              v("bdi", null, f((K = o.value) == null ? void 0 : K.phone), 1)
            ]),
            b.value ? (u(), m("p", yv, [
              X(f((z = b.value.city) == null ? void 0 : z.name) + " " + f(b.value.address) + " ", 1),
              v("bdi", null, f(b.value.postalCode), 1)
            ])) : I("", !0),
            v("p", null, [
              X(f(e.t("واحد پول", "Currency")) + " · " + f(((oe = d.value) == null ? void 0 : oe.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (u(), m("span", gv, " · " + f(e.t("نرخ", "Rate")) + " " + f(n(e.record.rate)), 1)) : I("", !0)
            ])
          ]),
          v("table", null, [
            v("thead", null, [
              v("tr", null, [
                v("th", null, f(e.t("شرح کالا", "Item")), 1),
                (u(), m(L, null, ue(S, ([pe, B, F]) => v("th", { key: pe }, f(e.t(B, F)), 1)), 64))
              ])
            ]),
            v("tbody", null, [
              (u(!0), m(L, null, ue(e.record.items, (pe, B) => {
                var F;
                return u(), m("tr", { key: B }, [
                  v("th", bv, [
                    X(f(n(B + 1)) + " · " + f(pe.itemTitle || ((F = c.value[pe.itemId]) == null ? void 0 : F.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    R(pe) ? (u(), m("small", kv, f(R(pe)), 1)) : I("", !0),
                    pe.secondaryQuantity != null ? (u(), m("small", wv, f(e.t("تعداد دوم", "Secondary quantity")) + " " + f(n(pe.secondaryQuantity)), 1)) : I("", !0)
                  ]),
                  (u(), m(L, null, ue(S, ([G, D, O]) => v("td", {
                    key: G,
                    "data-label": e.t(D, O)
                  }, f(n(pe[G])), 9, Cv)), 64))
                ]);
              }), 128))
            ])
          ]),
          (me = e.record.items) != null && me.length ? I("", !0) : (u(), m("p", $v, f(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          v("dl", null, [
            (u(!0), m(L, null, ue(w.value, ([pe, B, F]) => (u(), m("div", { key: pe }, [
              v("dt", null, f(e.t(B, F)), 1),
              v("dd", null, f(n(e.record[pe])), 1)
            ]))), 128))
          ]),
          e.record.description ? (u(), m("p", Sv, f(e.record.description), 1)) : I("", !0)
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
        (u(!0), m(L, null, ue(e.value, (n, i) => (u(), m("li", { key: i }, [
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
        (u(!0), m(L, null, ue(e.value, (n, i) => (u(), m(L, { key: i }, [
          v("dt", null, f(H(Vt)(i, e.t)), 1),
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
    const t = e, l = ne(() => {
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
      (u(!0), m(L, null, ue(l.value, (i) => (u(), m("details", {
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
      ge(_e, { variant: "outline", onClick: d }, () => l ? "انصراف" : "Cancel"),
      ge(_e, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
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
    const l = e, a = ft(e, "modelValue"), n = ft(e, "files"), i = t, s = P(), o = P("");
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
        onSubmit: c[3] || (c[3] = Ee((p) => i("send"), ["prevent"]))
      }, [
        o.value ? (u(), m("p", Rv, f(o.value), 1)) : I("", !0),
        (h = n.value) != null && h.length ? (u(), m("div", Mv, [
          (u(!0), m(L, null, ue(n.value, (p, g) => (u(), m("button", {
            type: "button",
            disabled: e.busy,
            key: g,
            "aria-label": e.t("حذف ", "Remove ") + p.name,
            onClick: (b) => {
              n.value = n.value.filter((C, S) => g !== S), o.value = "";
            }
          }, [
            v("bdi", null, f(p.name), 1),
            N(ze, {
              name: "x",
              size: 15
            })
          ], 8, Nv))), 128))
        ])) : I("", !0),
        v("div", jv, [
          v("button", {
            class: "send-message",
            disabled: e.busy || !a.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            N(ze, { name: "send" })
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
            onKeydown: c[1] || (c[1] = Zt(Ee((p) => !e.busy && a.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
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
            N(ze, { name: "paperclip" })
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
}, am = ["disabled"], nm = ["value"], im = ["value"], sm = ["disabled"], om = { dir: "auto" }, um = ["href"], rm = ["datetime"], dm = { key: 0 }, cm = ["value", "max", "aria-label"], fm = {
  key: 1,
  class: "resume-media"
}, vm = ["disabled"], mm = ["disabled"], hm = { key: 1 }, pm = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = P([]), a = P(), n = P(""), i = P(), s = P(""), o = P(!1), d = P(!1), r = P(!1), c = P(), h = P();
    let p;
    const g = P(), b = P();
    function C() {
      p = g.value, n.value = g.value.text, i.value = g.value.jobs.map((O) => O.file), g.value = void 0;
    }
    async function S() {
      o.value = !0;
      try {
        await Qi(t.base, g.value), g.value = void 0;
      } catch (O) {
        M(O);
      } finally {
        o.value = !1;
      }
    }
    const w = document.documentElement.lang === "fa", U = (O) => w && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[O] || O, R = (O) => new Date(O).toLocaleString(w ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), x = (O, Y) => t.base + "/tickets/" + O + (Y ? "?id=" + encodeURIComponent(Y) : ""), M = (O) => s.value = O.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let q = 1, K, z = 0, oe;
    Be(() => t.initial, (O) => {
      l.value = [...(O == null ? void 0 : O.items) || []], q = 1, r.value = l.value.length < ((O == null ? void 0 : O.totalCount) || 0);
    }, { immediate: !0 });
    async function me() {
      if (!(!r.value || d.value)) {
        d.value = !0;
        try {
          const O = await He(x("search") + "?preview=1&pageNumber=" + (q + 1) + "&pageSize=20"), Y = new Set(l.value.map((k) => k.id));
          l.value.push(...O.items.filter((k) => !Y.has(k.id))), r.value = ++q * 20 < O.totalCount;
        } catch (O) {
          M(O);
        } finally {
          d.value = !1;
        }
      }
    }
    async function pe(O, Y = !1) {
      var T, V, Z, be, je, Ke, Re, Pe;
      if (!Y && ((T = a.value) == null ? void 0 : T.ticket.id) === O.id || !Y && (n.value || (V = i.value) != null && V.length) && !await Ft(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const k = ++z;
      try {
        const Fe = await He(x("find", O.id) + "&view=chat");
        if (k !== z) return;
        const et = !Y || ((be = (Z = a.value) == null ? void 0 : Z.messages) == null ? void 0 : be.length) !== ((je = Fe.messages) == null ? void 0 : je.length);
        if (a.value = Fe, Object.assign(O, Fe.ticket, { lastText: (Re = (Ke = Fe.messages) == null ? void 0 : Ke.at(-1)) == null ? void 0 : Re.text }), O.unread = 0, !Y && (B.value = null, n.value = "", i.value = null, s.value = "", g.value = void 0, t.write)) {
          const ye = await zf(O.id).catch(() => null);
          if (k !== z) return;
          ye && !n.value && !((Pe = i.value) != null && Pe.length) && (g.value = ye);
        }
        await jl(), et && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (Fe) {
        k === z && M(Fe);
      }
    }
    const B = P(null), F = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, G = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function D(O) {
      var k, T;
      if (o.value) return;
      const Y = a.value.ticket.id;
      if (!(O !== "reply" && !await Ft(t.t(...G[O])))) {
        o.value = !0, s.value = "";
        try {
          const V = O === "triage" ? { id: Y, ...B.value } : { id: Y };
          let Z;
          O === "reply" && (V.text = n.value.trim(), (k = i.value) != null && k.length && (Z = await Hf(t.base, Y, i.value, V.text, (be, je) => b.value = { n: be, total: je }), V.attachments = Z.attachments)), await He(x(O), "post", V), B.value = null, O === "reply" && (n.value = "", i.value = null, Z ? await Z.clear().catch(() => {
          }) : ((T = p == null ? void 0 : p.jobs[0]) == null ? void 0 : T.params.id) === Y && await Qi(t.base, p).catch(() => {
          }), p = void 0), await pe(l.value.find((be) => be.id === Y), !0);
        } catch (V) {
          M(V);
        } finally {
          o.value = !1, b.value = void 0;
        }
      }
    }
    return St(() => {
      K = new IntersectionObserver((O) => {
        O[0].isIntersecting && me();
      }), K.observe(c.value), oe = setInterval(() => {
        var Y;
        const O = l.value.find((k) => {
          var T;
          return k.id === ((T = a.value) == null ? void 0 : T.ticket.id);
        });
        (Y = h.value) != null && Y.getClientRects().length && O && !o.value && !document.hidden && pe(O, !0);
      }, 3e4);
    }), Bt(() => {
      z++, K.disconnect(), clearInterval(oe);
    }), (O, Y) => (u(), m(L, null, [
      s.value ? (u(), m("p", Hv, f(s.value), 1)) : I("", !0),
      v("div", {
        class: at(["inbox", { reading: a.value }])
      }, [
        v("aside", null, [
          (u(!0), m(L, null, ue(l.value, (k) => {
            var T;
            return u(), m("button", {
              type: "button",
              key: k.id,
              disabled: o.value,
              onClick: (V) => pe(k),
              "aria-pressed": ((T = a.value) == null ? void 0 : T.ticket.id) === k.id
            }, [
              v("span", Kv, f((k.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, f(k.ownerName || k.subject), 1),
                v("small", null, f(k.lastText || k.subject), 1)
              ]),
              v("span", {
                class: at(["priority", k.priority])
              }, [
                X(f(U(k.priority)), 1),
                k.unread ? (u(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + f(k.unread.toLocaleString(e.t("fa", "en"))), 9, Jv)) : I("", !0)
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
            }, f(e.t("بیشتر", "More")), 9, Gv)) : I("", !0)
          ], 512),
          l.value.length ? I("", !0) : (u(), m("p", Xv, f(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        a.value ? (u(), m("section", Yv, [
          v("div", Qv, [
            v("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: Y[0] || (Y[0] = (k) => {
                a.value = null, dt(z) ? z.value++ : z++;
              })
            }, [
              N(ze, { name: "chevron-left" })
            ], 8, Zv),
            v("span", _v, f((a.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            v("strong", null, [
              X(f(a.value.ticket.ownerName), 1),
              v("small", null, f(a.value.ticket.subject), 1)
            ]),
            v("span", {
              class: at(["priority", a.value.ticket.priority])
            }, f(U(a.value.ticket.priority)), 3),
            e.write && a.value.ticket.status !== "Closed" ? (u(), m("button", {
              key: 0,
              disabled: o.value,
              "data-routing": "",
              "aria-expanded": !!B.value,
              onClick: Y[1] || (Y[1] = (k) => B.value = B.value ? null : { category: a.value.ticket.category, priority: a.value.ticket.priority })
            }, f(a.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, em)) : I("", !0),
            e.write ? (u(), m("button", {
              key: 1,
              disabled: o.value,
              onClick: Y[2] || (Y[2] = (k) => D(a.value.ticket.status === "Closed" ? "reopen" : "close"))
            }, f(a.value.ticket.status === "Closed" ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, tm)) : I("", !0),
            B.value && e.write ? (u(), m("div", lm, [
              v("button", {
                disabled: o.value,
                "data-assign": "",
                onClick: Y[3] || (Y[3] = (k) => D(a.value.ticket.assigneeId ? "release" : "assign"))
              }, f(a.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, am),
              v("label", null, [
                X(f(e.t("دسته", "Category")), 1),
                N(Ye, null, {
                  default: ce(() => [
                    we(v("select", {
                      name: "category",
                      "onUpdate:modelValue": Y[4] || (Y[4] = (k) => B.value.category = k)
                    }, [
                      (u(), m(L, null, ue(F, (k, T) => v("option", { value: T }, f(e.t(k, T)), 9, nm)), 64))
                    ], 512), [
                      [nt, B.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("label", null, [
                X(f(e.t("اولویت", "Priority")), 1),
                N(Ye, null, {
                  default: ce(() => [
                    we(v("select", {
                      name: "priority",
                      "onUpdate:modelValue": Y[5] || (Y[5] = (k) => B.value.priority = k)
                    }, [
                      (u(), m(L, null, ue(["Low", "Normal", "High", "Urgent"], (k) => v("option", { value: k }, f(U(k)), 9, im)), 64))
                    ], 512), [
                      [nt, B.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("button", {
                disabled: o.value,
                "data-triage": "",
                onClick: Y[6] || (Y[6] = (k) => D("triage"))
              }, f(e.t("ذخیره", "Save")), 9, sm)
            ])) : I("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (u(!0), m(L, null, ue(a.value.messages, (k) => (u(), m("article", {
              key: k.id,
              class: at({ out: k.author === "Support", note: k.isInternal })
            }, [
              v("b", null, f(k.authorName) + " " + f(k.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", om, f(k.text), 1),
              (u(!0), m(L, null, ue(H(Io)(k), (T, V) => (u(), m("a", {
                key: T,
                href: x("download", a.value.ticket.id) + "&file=" + encodeURIComponent(T.slice(6)),
                download: ""
              }, f(e.t("دریافت پیوست", "Download")) + " " + f((V + 1).toLocaleString(e.t("fa", "en"))), 9, um))), 128)),
              v("time", {
                datetime: k.postedAtUtc
              }, [
                X(f(R(k.postedAtUtc)), 1),
                k.author === "Support" && !k.isInternal ? (u(), m("span", dm, " · " + f(k.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : I("", !0)
              ], 8, rm)
            ], 2))), 128))
          ], 512),
          b.value ? (u(), m("progress", {
            key: 0,
            value: b.value.n,
            max: b.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, cm)) : I("", !0),
          g.value ? (u(), m("div", fm, [
            v("span", null, f(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + f(g.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("پیوست", "files")), 1),
            v("button", {
              disabled: o.value,
              onClick: C
            }, f(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, vm),
            v("button", {
              disabled: o.value,
              onClick: S
            }, f(e.t("حذف پیش‌نویس", "Discard draft")), 9, mm)
          ])) : e.write && a.value.ticket.status !== "Closed" ? (u(), he(Bv, {
            key: 2,
            modelValue: n.value,
            "onUpdate:modelValue": Y[7] || (Y[7] = (k) => n.value = k),
            files: i.value,
            "onUpdate:files": Y[8] || (Y[8] = (k) => i.value = k),
            busy: o.value,
            t: e.t,
            onSend: Y[9] || (Y[9] = (k) => D("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : I("", !0)
        ])) : (u(), m("p", hm, f(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, ym = /* @__PURE__ */ zv(pm, [["__scopeId", "data-v-4a5473e2"]]), gm = ["title", "aria-label"], Pt = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (u(), m("button", {
      type: "button",
      class: at(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      N(ze, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, gm));
  }
}, bm = { class: "ck-choice" }, km = ["value"], wm = ["aria-checked", "indeterminate", "role"], ol = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    return (l, a) => (u(), m("label", bm, [
      e.kind === "radio" ? we((u(), m("input", il({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": a[0] || (a[0] = (n) => t.value = n),
        value: e.option
      }, l.$attrs), null, 16, km)), [
        [ko, t.value]
      ]) : we((u(), m("input", il({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": a[1] || (a[1] = (n) => t.value = n),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, wm)), [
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
    const l = e, a = t, n = P(!1), i = P(!1);
    let s;
    function o() {
      clearTimeout(s), n.value = i.value = !1, a("dismiss");
    }
    return Be(() => [l.message, l.duration, l.tone, n.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !n.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), _n(() => clearTimeout(s)), (d, r) => e.message ? (u(), he(H(kl), {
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
      default: ce(() => [
        X(f(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : I("", !0);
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
const Cm = { class: "contacts" }, $m = { class: "op-actions" }, Sm = { class: "place-actions" }, xm = { class: "op-fields" }, Vm = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, a = P(""), n = P(null), i = P([]), s = P(!1), o = P(""), d = P(""), r = ne(() => a.value === "Phone"), c = ne(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = ne(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), p = ne(() => h.value.map((S) => ({ key: S, label: Vt(S, e.t), width: S === "address" ? 280 : 155, format: (w) => typeof w == "boolean" ? w ? e.t("بله", "Yes") : e.t("خیر", "No") : w })));
    function g(S) {
      a.value = S, n.value = null, o.value = d.value = "";
    }
    async function b(S = {}) {
      var w, U;
      if (o.value = d.value = "", n.value = { ...S, cityId: (w = S.city) == null ? void 0 : w.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await Nn("City")).map((R) => {
            var x, M, q;
            return { value: R.id, label: [R.name, (x = R.province) == null ? void 0 : x.name, (q = (M = R.province) == null ? void 0 : M.country) == null ? void 0 : q.name].filter(Boolean).join(" · ") };
          }), (U = S.city) != null && U.id && !i.value.some((R) => R.value === S.city.id) && i.value.push({ value: S.city.id, label: S.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function C(S, w = !1) {
      if (!e.write || s.value || !S || w && !await Ft(e.t("حذف شود؟ ", "Delete? ") + (S.number || S.title || S.address))) return;
      const U = { customerId: e.customer.id };
      for (const R of h.value) U[R] = S[R];
      r.value || (U.cityId = S.cityId), s.value = !0;
      try {
        await He("/v1/api/" + a.value + (S.id ? "/" + S.id : ""), w ? "delete" : S.id ? "put" : "post", w ? void 0 : Na(U)), n.value = null, o.value = "", d.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (R) {
        o.value = R.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (S, w) => (u(), m("div", Cm, [
      v("div", $m, [
        N(_e, {
          disabled: s.value,
          variant: "outline",
          onClick: w[0] || (w[0] = (U) => g("Phone"))
        }, {
          default: ce(() => {
            var U;
            return [
              X(f(e.t("تلفن‌ها", "Phones")) + " (" + f(((U = e.customer.phones) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        N(_e, {
          disabled: s.value,
          variant: "outline",
          onClick: w[1] || (w[1] = (U) => g("Address"))
        }, {
          default: ce(() => {
            var U;
            return [
              X(f(e.t("نشانی‌ها", "Addresses")) + " (" + f(((U = e.customer.addresses) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      n.value ? I("", !0) : (u(), he(Ml, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: w[2] || (w[2] = (U) => o.value = "")
      }, null, 8, ["message"])),
      N(Ml, {
        message: d.value,
        tone: "success",
        duration: 5e3,
        onDismiss: w[3] || (w[3] = (U) => d.value = "")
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
        toolbar: ce(() => [
          e.write ? (u(), he(_e, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: w[4] || (w[4] = (U) => b())
          }, {
            default: ce(() => [
              X(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : I("", !0)
        ]),
        actions: ce(({ row: U }) => [
          v("div", Sm, [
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
              onClick: (R) => C(U, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : I("", !0),
      n.value ? (u(), he(Gs(r.value ? _t : "div"), il({ key: 2 }, r.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": w[18] || (w[18] = (U) => {
          n.value = null, o.value = "";
        })
      }), {
        default: ce(() => [
          v("form", {
            onSubmit: w[17] || (w[17] = Ee((U) => C(n.value), ["prevent"]))
          }, [
            o.value ? (u(), he(H(kl), {
              key: 0,
              tone: "danger"
            }, {
              default: ce(() => [
                X(f(o.value), 1)
              ]),
              _: 1
            })) : I("", !0),
            v("div", xm, [
              r.value ? (u(), m(L, { key: 0 }, [
                N(Xe, {
                  modelValue: n.value.number,
                  "onUpdate:modelValue": w[5] || (w[5] = (U) => n.value.number = U),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                N(Xe, {
                  modelValue: n.value.type,
                  "onUpdate:modelValue": w[6] || (w[6] = (U) => n.value.type = U),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                N(ol, {
                  modelValue: n.value.isPrimary,
                  "onUpdate:modelValue": w[7] || (w[7] = (U) => n.value.isPrimary = U)
                }, {
                  default: ce(() => [
                    X(f(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (u(), m(L, { key: 1 }, [
                N(Xe, {
                  modelValue: n.value.title,
                  "onUpdate:modelValue": w[8] || (w[8] = (U) => n.value.title = U),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                N(Dt, {
                  modelValue: n.value.cityId,
                  "onUpdate:modelValue": w[9] || (w[9] = (U) => n.value.cityId = U),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                N(Xe, {
                  modelValue: n.value.address,
                  "onUpdate:modelValue": w[10] || (w[10] = (U) => n.value.address = U),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                N(Xe, {
                  modelValue: n.value.postalCode,
                  "onUpdate:modelValue": w[11] || (w[11] = (U) => n.value.postalCode = U),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                N(Xe, {
                  modelValue: n.value.latitude,
                  "onUpdate:modelValue": w[12] || (w[12] = (U) => n.value.latitude = U),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                N(Xe, {
                  modelValue: n.value.longitude,
                  "onUpdate:modelValue": w[13] || (w[13] = (U) => n.value.longitude = U),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                N(ol, {
                  modelValue: n.value.isMain,
                  "onUpdate:modelValue": w[14] || (w[14] = (U) => n.value.isMain = U)
                }, {
                  default: ce(() => [
                    X(f(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              N(Xe, {
                modelValue: n.value.description,
                "onUpdate:modelValue": w[15] || (w[15] = (U) => n.value.description = U),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            N(_e, {
              type: "submit",
              busy: s.value
            }, {
              default: ce(() => [
                X(f(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            N(_e, {
              variant: "outline",
              disabled: s.value,
              onClick: w[16] || (w[16] = (U) => {
                n.value = null, o.value = "";
              })
            }, {
              default: ce(() => [
                X(f(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : I("", !0)
    ]));
  }
}, Im = ["multiple", "accept", "disabled"], Pm = ["disabled"], Tm = {
  key: 0,
  class: "queued-files"
}, Um = ["disabled", "onClick", "aria-label"], Am = ["aria-label", "disabled"], Em = {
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
    const t = e, l = ft(e, "modelValue"), a = P(), n = P(!1), i = P(""), s = document.documentElement.lang === "fa";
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
        class: at(["drop-file", { over: n.value }]),
        onDragover: r[3] || (r[3] = Ee((h) => n.value = !e.disabled, ["prevent"])),
        onDragleave: r[4] || (r[4] = (h) => n.value = !1),
        onDrop: r[5] || (r[5] = Ee((h) => {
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
        }, null, 40, Im),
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
        ], 8, Pm),
        e.max > 1 && ((c = l.value) != null && c.length) ? (u(), m("div", Tm, [
          (u(!0), m(L, null, ue(l.value, (h, p) => (u(), m("button", {
            key: p,
            type: "button",
            disabled: e.disabled,
            onClick: (g) => l.value = l.value.filter((b, C) => C !== p),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, f(h.name), 1),
            N(ze, { name: "trash" })
          ], 8, Um))), 128))
        ])) : I("", !0),
        e.max === 1 && l.value ? (u(), m("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: r[2] || (r[2] = (h) => l.value = null)
        }, [
          N(ze, { name: "trash" })
        ], 8, Am)) : I("", !0),
        i.value ? (u(), m("small", Em, f(i.value), 1)) : I("", !0)
      ], 34);
    };
  }
}, Om = { class: "operation-date" }, Rm = ["aria-label", "value", "disabled", "required"], Mm = ["name", "value"], Nm = {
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
    const t = e, l = ft(e, "modelValue"), a = P(""), n = P("");
    Be(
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
    return (s, o) => (u(), m("div", Om, [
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
      }, null, 40, Rm)) : I("", !0),
      v("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, Mm)
    ]));
  }
}, jm = {
  key: 0,
  class: "wide"
}, qm = ["checked", "onChange"], Dm = ["disabled", "onClick"], Lm = ["disabled"], Fm = {
  key: 1,
  class: "wide"
}, Bm = {
  key: 1,
  class: "op-fields"
}, zm = { key: 5 }, Hm = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, Wm = ["name", "required"], Km = ["value"], Jm = ["name", "required"], Gm = { value: !0 }, Xm = { value: !1 }, Ym = ["name", "minlength", "maxlength", "required"], Qm = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], pn = {
  __name: "OpField",
  props: /* @__PURE__ */ ot(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var r, c;
    const t = e, l = new Set((c = (r = document.querySelector("#app")) == null ? void 0 : r.dataset.pages) == null ? void 0 : c.split(/\s+/)), a = ne(() => {
      var C;
      if (i.value.type !== "string") return;
      const h = (C = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : C[1], p = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), g = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : p && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : p && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], b = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[g] || "inventory";
      return l.has(b) ? g : void 0;
    }), n = ft(e, "modelValue"), i = ne(() => An(t.doc, t.schema) || {}), s = ne(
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
      var b, C;
      const g = Ks("OpField", !0);
      return i.value.type === "array" ? (u(), m("fieldset", jm, [
        v("legend", null, f(H(Vt)(e.field, e.t)), 1),
        (b = i.value.items) != null && b.enum ? (u(!0), m(L, { key: 0 }, ue(i.value.items.enum, (S) => {
          var w;
          return u(), m("label", {
            key: S,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (w = n.value) == null ? void 0 : w.includes(S),
              onChange: (U) => n.value = U.target.checked ? [...n.value || [], S] : n.value.filter((R) => R !== S)
            }, null, 40, qm),
            X(f(S), 1)
          ]);
        }), 128)) : (u(), m(L, { key: 1 }, [
          (u(!0), m(L, null, ue(n.value, (S, w) => (u(), m("fieldset", {
            class: "nested-row",
            key: w
          }, [
            v("legend", null, f(e.t("ردیف", "Row")) + " " + f((w + 1).toLocaleString(e.t("fa", "en"))), 1),
            N(g, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: n.value[w],
              "onUpdate:modelValue": (U) => n.value[w] = U,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            v("button", {
              type: "button",
              class: "link",
              disabled: n.value.length <= (i.value.minItems || 0),
              onClick: (U) => n.value.splice(w, 1)
            }, f(e.t("حذف ردیف", "Remove row")), 9, Dm)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: ((C = n.value) == null ? void 0 : C.length) >= i.value.maxItems,
            onClick: d
          }, f(e.t("افزودن ردیف", "Add row")), 9, Lm)
        ], 64))
      ])) : i.value.properties ? (u(), m("fieldset", Fm, [
        v("legend", null, f(H(Vt)(e.field, e.t)), 1),
        n.value ? (u(), m("div", Bm, [
          (u(!0), m(L, null, ue(i.value.properties, (S, w) => {
            var U;
            return u(), he(g, {
              key: w,
              field: w,
              customer: i.value.properties.customerId ? n.value.customerId || "" : void 0,
              schema: S,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (U = i.value.required) == null ? void 0 : U.includes(w),
              modelValue: n.value[w],
              "onUpdate:modelValue": (R) => n.value[w] = R
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (u(), m("button", {
          key: 0,
          type: "button",
          onClick: p[0] || (p[0] = (S) => n.value = {})
        }, f(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && H(l).has("customers") && e.customer !== void 0 ? (u(), he(To, {
        key: 2,
        modelValue: n.value,
        "onUpdate:modelValue": p[1] || (p[1] = (S) => n.value = S),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : a.value ? (u(), he($a, {
        field: e.field,
        key: a.value,
        kind: a.value,
        label: H(Vt)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: n.value,
        "onUpdate:modelValue": p[2] || (p[2] = (S) => n.value = S)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (u(), he(Nm, {
        key: 4,
        modelValue: n.value,
        "onUpdate:modelValue": p[3] || (p[3] = (S) => n.value = S),
        field: e.field,
        label: H(Vt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (u(), m("label", zm, [
        v("span", null, [
          X(f(H(Vt)(e.field, e.t)), 1),
          e.required ? (u(), m("b", Hm, " *")) : I("", !0)
        ]),
        s.value ? (u(), he(Ye, { key: 0 }, {
          default: ce(() => [
            we(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[4] || (p[4] = (S) => n.value = S),
              required: e.required
            }, [
              p[8] || (p[8] = v("option", { value: "" }, "—", -1)),
              (u(!0), m(L, null, ue(s.value, (S) => (u(), m("option", { value: S }, f(e.t(o[S] || S, S)), 9, Km))), 256))
            ], 8, Wm), [
              [nt, n.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (u(), he(Ye, { key: 1 }, {
          default: ce(() => [
            we(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[5] || (p[5] = (S) => n.value = S),
              required: e.required
            }, [
              p[9] || (p[9] = v("option", { value: "" }, "—", -1)),
              v("option", Gm, f(e.t("بله", "Yes")), 1),
              v("option", Xm, f(e.t("خیر", "No")), 1)
            ], 8, Jm), [
              [nt, n.value]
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
          "onUpdate:modelValue": p[6] || (p[6] = (S) => n.value = S),
          required: e.required
        }, null, 8, Ym)), [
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
          "onUpdate:modelValue": p[7] || (p[7] = (S) => n.value = S)
        }, null, 8, Qm)), [
          [Co, n.value]
        ])
      ]));
    };
  }
}, Zm = {
  key: 0,
  role: "alert"
}, _m = {
  key: 1,
  class: "team"
}, eh = { class: "op-actions" }, th = ["disabled"], lh = { class: "op-fields" }, ah = ["disabled"], nh = ["required"], ih = ["value"], sh = ["disabled"], oh = { key: 2 }, uh = { key: 3 }, rh = ["onClick"], dh = ["disabled", "onClick"], ch = { key: 4 }, fh = { class: "op-actions" }, vh = ["onClick"], mh = { key: 5 }, hh = { class: "op-actions" }, _i = "/admin/api/team", ph = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = P(), l = P(), a = P(), n = P(""), i = P(""), s = P(!1);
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
      return u(), m(L, null, [
        i.value ? (u(), m("p", Zm, f(i.value), 1)) : I("", !0),
        t.value ? (u(), m("div", _m, [
          v("p", null, f(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", eh, [
            v("button", {
              onClick: p[0] || (p[0] = (b) => {
                l.value = { name: "", scopes: [] }, a.value = null, n.value = "";
              })
            }, [
              N(ze, {
                name: "plus",
                size: 16
              }),
              X(f(e.t("نقش جدید", "New role")), 1)
            ]),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: p[1] || (p[1] = (b) => d({ email: "", roleId: "", active: !0 }))
            }, [
              N(ze, {
                name: "plus",
                size: 16
              }),
              X(f(e.t("همکار جدید", "Add staff")), 1)
            ], 8, th)
          ]),
          l.value ? (u(), m("form", {
            key: 0,
            onSubmit: p[5] || (p[5] = Ee((b) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              X(f(e.t("نام نقش", "Role name")), 1),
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
            v("div", lh, [
              (u(!0), m(L, null, ue(t.value.available, (b) => (u(), he(ol, {
                class: "check",
                key: b,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": p[3] || (p[3] = (C) => l.value.scopes = C),
                value: b
              }, {
                default: ce(() => [
                  X(f(e.t(
                    (b.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[b.split(".")[0]] || b),
                    b
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (u(!0), m(L, null, ue(l.value.scopes.filter((b) => !t.value.available.includes(b)), (b) => (u(), m("small", null, f(b) + " · " + f(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              N(ze, {
                name: "badge-check",
                size: 16
              }),
              X(f(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, ah),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[4] || (p[4] = (b) => l.value = null)
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : I("", !0),
          a.value ? (u(), m("form", {
            key: 1,
            onSubmit: p[11] || (p[11] = Ee((b) => o({ member: a.value, password: n.value }), ["prevent"]))
          }, [
            v("label", null, [
              X(f(e.t("ایمیل همکار", "Staff email")), 1),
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
              X(f(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              we(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !a.value.id,
                "onUpdate:modelValue": p[7] || (p[7] = (b) => n.value = b)
              }, null, 8, nh), [
                [De, n.value]
              ])
            ]),
            v("label", null, [
              X(f(e.t("نقش", "Role")), 1),
              N(Ye, null, {
                default: ce(() => [
                  we(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": p[8] || (p[8] = (b) => a.value.roleId = b),
                    required: ""
                  }, [
                    p[12] || (p[12] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(L, null, ue(t.value.roles, (b) => (u(), m("option", {
                      value: b.id
                    }, f(b.name), 9, ih))), 256))
                  ], 512), [
                    [nt, a.value.roleId]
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
              default: ce(() => [
                X(f(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, [
              N(ze, {
                name: "badge-check",
                size: 16
              }),
              X(f(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, sh),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[10] || (p[10] = (b) => {
                a.value = null, n.value = "";
              })
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : I("", !0),
          !t.value.roles.length && !l.value ? (u(), m("p", oh, f(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : I("", !0),
          t.value.roles.length ? (u(), m("h3", uh, f(e.t("نقش‌ها", "Roles")), 1)) : I("", !0),
          (u(!0), m(L, null, ue(t.value.roles, (b) => (u(), m("div", {
            key: b.id,
            class: "op-actions"
          }, [
            v("strong", null, f(b.name), 1),
            v("button", {
              class: "link",
              onClick: (C) => {
                l.value = { ...b, scopes: [...b.scopes] }, a.value = null, n.value = "";
              }
            }, [
              N(ze, {
                name: "pencil",
                size: 16
              }),
              X(f(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, rh),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((C) => C.roleId === b.id),
              onClick: (C) => r(b)
            }, [
              N(ze, {
                name: "trash",
                size: 16
              }),
              X(f(e.t("حذف نقش", "Remove role")), 1)
            ], 8, dh)
          ]))), 128)),
          t.value.members.length ? (u(), m("h3", ch, f(e.t("همکاران", "Staff")), 1)) : I("", !0),
          (u(!0), m(L, null, ue(t.value.members, (b) => {
            var C;
            return u(), m("div", fh, [
              v("bdi", null, f(b.email), 1),
              X(f((C = t.value.roles.find((S) => S.id === b.roleId)) == null ? void 0 : C.name) + " · " + f(b.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (S) => d(b)
              }, [
                N(ze, {
                  name: "pencil",
                  size: 16
                }),
                X(f(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, vh)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (u(), m("details", mh, [
            v("summary", null, f(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (u(!0), m(L, null, ue(t.value.events, (b) => {
              var C;
              return u(), m("div", hh, [
                v("time", null, f(new Date(b.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, f(b.actor === "owner" ? e.t("مالک", "Owner") : ((C = t.value.members.find((S) => S.id === b.actor)) == null ? void 0 : C.email) || b.actor), 1),
                v("bdi", null, f(b.operation), 1),
                v("strong", null, f(b.status), 1)
              ]);
            }), 256))
          ])) : I("", !0)
        ])) : I("", !0)
      ], 64);
    };
  }
}, yh = ["id"], gh = { key: 0 }, bh = {
  key: 1,
  class: "session-bar"
}, kh = {
  key: 0,
  class: "resource-bar"
}, wh = ["disabled", "aria-label"], Ch = { value: "" }, $h = { value: "wallet" }, Sh = { value: "checkout" }, xh = {
  key: 1,
  class: "resource-bar"
}, Vh = ["value", "disabled", "aria-label"], Ih = ["value"], Ph = { class: "op-actions" }, Th = ["aria-expanded"], Uh = ["data-method"], Ah = { class: "action-heading" }, Eh = { key: 0 }, Oh = ["value", "disabled"], Rh = ["value"], Mh = ["disabled"], Nh = {
  key: 0,
  class: "wide"
}, jh = {
  key: 1,
  class: "wide",
  role: "status"
}, qh = { key: 0 }, Dh = { key: 0 }, Lh = { key: 0 }, Fh = {
  key: 4,
  class: "dt server-footer"
}, Bh = { class: "dt-foot" }, zh = {
  key: 0,
  class: "page-size"
}, Hh = ["disabled"], Wh = ["value"], Kh = { "aria-live": "polite" }, Jh = {
  key: 4,
  class: "op-actions"
}, Gh = ["onClick"], Xh = {
  key: 5,
  role: "status"
}, Yh = ["href"], Qh = {
  key: 11,
  role: "note"
}, Zh = {
  key: 12,
  class: "op-actions"
}, _h = ["data-action", "disabled", "onClick"], yn = "/v1/api/Receipt/BasedOnInvoice", ep = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var J;
    const t = e, l = t.t, a = Sl(), n = Sl([]), i = P(""), s = P({}), o = P({}), d = Sl(), r = Sl(), c = P(!1), h = P(""), p = P(""), g = P(!1), b = P(), C = P(), S = P(), w = document.querySelector("#app").dataset.grants.split(" "), U = w.includes("owner"), R = U || w.includes(t.module + ".write"), x = ne(() => n.value.find((y) => y.key === i.value)), M = new Set((J = document.querySelector("#app").dataset.pages) == null ? void 0 : J.split(/\s+/)), q = ne(() => {
      var y;
      return ((y = x.value) == null ? void 0 : y.path) === "/v1/api/Order/WalletTopUps";
    }), K = ne(() => {
      var y;
      return ((y = x.value) == null ? void 0 : y.key) === "post /v1/api/Invoice" && M.has("customers") && M.has("inventory");
    }), z = P(!1), oe = P(!1), me = ne(() => n.value.find((y) => y.path === t.home && y.method === "get") || n.value.find((y) => y.method === "get")), pe = ne(() => n.value.filter((y) => y.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(y.path))), B = ne(() => n.value.filter((y) => y.method === "get" && (t.module === "referral" ? y.path.endsWith("/search") : y.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(y.resource)))), F = ne(() => B.value.includes(x.value)), G = P(), D = ne(() => {
      var y;
      return ((y = x.value) == null ? void 0 : y.path) === "/v1/api/Receipt" && x.value.method === "post";
    }), O = ne(() => {
      var y, E;
      return ((y = x.value) == null ? void 0 : y.path) === yn && ((E = G.value) == null ? void 0 : E.id);
    }), Y = ne(() => {
      var y, E;
      return Number(((y = o.value) == null ? void 0 : y.discount) || 0) + (((E = o.value) == null ? void 0 : E.drafts) || []).reduce((se, ke) => se + Number(ke.amount || 0), 0);
    }), k = ne(() => {
      var y;
      return (O.value || D.value) && (!((y = o.value.drafts) != null && y.length) || o.value.drafts.some((E) => {
        var se, ke;
        return !((se = E.number) != null && se.trim()) || !((ke = E.bankAccountId) != null && ke.trim()) || !E.date || !(E.amount > 0);
      }) || !o.value.date || O.value && Y.value !== Number(G.value.netPrice) || D.value && !o.value.customerId && !o.value.phoneNumber);
    }), T = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function V(y) {
      var ke, ve;
      const E = (ke = x.value) == null ? void 0 : ke.path;
      if (!E || x.value.method !== "get") return;
      const se = ((ve = T[E]) == null ? void 0 : ve[y]) || (F.value && E.endsWith("/Paged") ? E.replace("/Paged", y === "put" ? "/{id}" : "") : null);
      return n.value.find((Le) => Le.method === y && Le.path === se);
    }
    const Z = ne(() => V("put")), be = ne(() => V("post"));
    function je(y) {
      const E = B.value.find((se) => se.key === y);
      !E || c.value || (z.value = !1, Re.value = void 0, re(E), Te());
    }
    function Ke(y, E) {
      Pe();
      const se = Object.values(y.schema.properties || {});
      oe.value = y.method !== "get" && !y.binary && y.schema.type !== "array" && se.length + y.params.length <= 5 && !se.some((ke) => ke.$ref || ["object", "array"].includes(ke.type)), re(y, E);
    }
    const Re = P();
    function Pe() {
      var y;
      j.value && ((y = x.value) == null ? void 0 : y.method) === "get" && (Re.value = { key: i.value, params: { ...s.value } });
    }
    async function Fe() {
      const y = W.value;
      try {
        const E = await He("/v1/api/Customer/" + encodeURIComponent(y.id));
        if (W.value !== y) return;
        r.value ? r.value = E : d.value = E;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function et() {
      if (c.value) return;
      oe.value = z.value = !1;
      const y = Re.value;
      Re.value = void 0, y ? (re(n.value.find((E) => E.key === y.key)), s.value = y.params, Te()) : me.value && (re(me.value), Te());
    }
    const ye = ne(() => {
      var ve, Le;
      const y = W.value;
      if (!y) return [];
      const E = y.orderId || (t.module === "order" ? y.id : null), se = y.invoiceId || (t.module === "invoice" ? y.id : null), ke = y.customerId;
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
          se,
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
          t.module === "customer" && ((Le = (ve = x.value) == null ? void 0 : ve.resource) != null && Le.endsWith("Customer")) ? y.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([lt, , , Ne]) => Ne && lt !== t.anchor && document.getElementById(lt));
    });
    let _;
    function ae([y, E, se, ke]) {
      const ve = document.getElementById(y);
      ve && (location.hash && (location.hash = y), ve.dispatchEvent(
        new CustomEvent("record", { detail: { path: E, key: se, value: ke } })
      ), ve.scrollIntoView({ block: "start" }));
    }
    function $() {
      if (!_ || c.value) return;
      const { path: y, key: E, value: se } = _;
      _ = null;
      const ke = n.value.find((ve) => ve.method === "get" && ve.path === y);
      ke && (re(ke), s.value[E] = se, Te());
    }
    function A(y) {
      c.value || (_ = y.detail, S.value.open ? $() : S.value.open = !0);
    }
    St(() => S.value.addEventListener("record", A)), Bt(() => {
      _ = null;
    });
    const j = ne(() => {
      const y = d.value;
      return Array.isArray(y) ? y : Array.isArray(y == null ? void 0 : y.items) && !y.id && !y.ticket ? y.items : Array.isArray(y == null ? void 0 : y.keys) ? y.keys : null;
    }), le = P({}), Q = ne(
      () => {
        var y;
        return ((y = j.value) == null ? void 0 : y.map((E, se) => ({
          ...E,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((ke) => {
            var ve, Le;
            return ((ve = E[ke]) == null ? void 0 : ve.title) || ((Le = E[ke]) == null ? void 0 : Le.name);
          }).map((ke) => [ke, E[ke].title || E[ke].name])),
          ...t.module === "referral" && E.typeId ? { referralType: le.value[E.typeId] || "—" } : {},
          _idx: se
        }))) || [];
      }
    ), ee = ne(() => {
      const y = Array.from(new Set(Q.value.flatMap((se) => Object.keys(se)))).filter(
        (se) => se !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(se) || se === "id")) && Q.value.some((ke) => ke[se] != null && typeof ke[se] != "object")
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
      return [...new Set(E.concat(y))].filter((se) => y.includes(se)).map((se) => {
        var ke;
        return {
          key: se,
          label: Vt(se, l),
          width: 150,
          type: typeof ((ke = Q.value.find((ve) => ve[se] != null)) == null ? void 0 : ke[se]) == "number" ? "number" : "text",
          format: (ve) => ve == null || ve === "" ? "—" : t.module === "licensing" && se === "status" ? l({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[ve] || ve, ve) : t.module === "payment" && se === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[ve] || ve : t.module === "payment" && se === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][ve] || ve : se === "customerType" && [1, 2].includes(Number(ve)) ? Number(ve) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof ve == "boolean" ? ve ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(se) && typeof ve == "string" && Number.isFinite(Date.parse(ve)) ? new Date(ve).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && se === "status" && ["settled", "accrued", "cancelled"].includes(ve) ? l({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[ve], ve) : t.module === "referral" && se === "status" && [1, 2].includes(ve) ? ve === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : ve
        };
      });
    }), de = ne(() => {
      var y, E, se;
      return ((se = (E = (y = a.value) == null ? void 0 : y.servers) == null ? void 0 : E[0]) == null ? void 0 : se.url) || "";
    }), fe = ne(
      () => n.value.filter(
        (y) => {
          var E, se, ke, ve, Le, lt, Ne, Ae, st, Et;
          return y.path === yn && ((E = x.value) == null ? void 0 : E.resource) === "Invoice" && x.value.method === "get" && ((se = W.value) == null ? void 0 : se.id) && !W.value.isPaid && W.value.netPrice > 0 || y.resource === ((ke = x.value) == null ? void 0 : ke.resource) && y !== x.value && (y.path.includes("{") || y.params.some((Ie) => Ie.name === "id") || ((ve = y.schema.properties) == null ? void 0 : ve.id) || ((Le = y.schema.properties) == null ? void 0 : Le.paymentId)) && !(t.module === "order" && y.path.endsWith((lt = W.value) != null && lt.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Ne = W.value) == null ? void 0 : Ne.status) === "Revoked" && y.method !== "get") && !(t.module === "licensing" && (y.path.endsWith("/resume") && ((Ae = W.value) == null ? void 0 : Ae.status) !== "Suspended" || y.path.endsWith("/suspend") && ((st = W.value) == null ? void 0 : st.status) !== "Active")) && !(y.path.startsWith("/attributions/") && ((Et = W.value) == null ? void 0 : Et.status) !== "accrued") && !y.path.endsWith("/upload") && !y.path.endsWith("/download");
        }
      )
    ), ie = ne(() => Number(s.value.pageNumber) || 1), te = ne(
      () => {
        var y;
        return (y = x.value) == null ? void 0 : y.params.some((E) => E.name === "pageNumber");
      }
    ), xe = ne(
      () => {
        var y, E, se;
        return ((y = d.value) == null ? void 0 : y.hasNext) ?? (((E = d.value) == null ? void 0 : E.totalCount) != null ? ie.value * (d.value.pageSize || s.value.pageSize || 20) < d.value.totalCount : ((se = j.value) == null ? void 0 : se.length) >= (s.value.pageSize || 20));
      }
    );
    function re(y, E) {
      var se, ke, ve, Le, lt;
      if (y) {
        G.value = E, i.value = y.key, s.value = t.module === "payment" && y === me.value ? { purpose: "" } : {}, o.value = y.schema.type === "array" ? [] : {}, d.value = r.value = C.value = b.value = void 0, h.value = p.value = "";
        for (const Ne of y.params) {
          const Ae = (E == null ? void 0 : E[Ne.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Ne.name];
          Ae != null && (s.value[Ne.name] = Ae);
        }
        if (D.value) {
          const Ne = /* @__PURE__ */ new Date(), Ae = new Date(Ne.getTime() - Ne.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: Ae, idempotencyKey: crypto.randomUUID(), drafts: [{ date: Ae }] };
        }
        if ((se = y.schema.properties) != null && se.tenantId && (o.value.tenantId = "local"), E) {
          if (y.method === "put" && !y.path.endsWith("/Status") || y.path === "/licenses/amend")
            for (const Ne in y.schema.properties)
              E[Ne] != null && (o.value[Ne] = JSON.parse(JSON.stringify(E[Ne])));
          if (y.method === "put") for (const Ne of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (ke = y.schema.properties) != null && ke[Ne + "Id"] && ((ve = E[Ne]) != null && ve.id) && (o.value[Ne + "Id"] = E[Ne].id);
          if ((Le = y.schema.properties) != null && Le.id && (o.value.id = E.id), y.path === yn) {
            const Ne = /* @__PURE__ */ new Date(), Ae = new Date(Ne.getTime() - Ne.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: E.id, date: Ae, discount: 0, drafts: [{ date: Ae, amount: E.netPrice }] };
          }
          (lt = y.schema.properties) != null && lt.paymentId && (o.value.paymentId = E.id), y.path === "/tickets/reply" && (C.value = E.id), y.method === "get" && y.params.every((Ne) => !Ne.required || s.value[Ne.name]) && Te(), S.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function Ce(y) {
      if (g.value = y.target.open, !g.value) {
        Re.value = void 0, oe.value = z.value = !1, r.value = d.value = void 0, b.value = null, s.value = {}, o.value = {};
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
      if (_) {
        $();
        return;
      }
      const E = n.value.find((se) => se.path === t.home && se.method === "get") || n.value.find((se) => se.method === "get");
      re(E), E && await Te();
    }
    function $e(y) {
      let E = y.path;
      const se = new URLSearchParams();
      for (const ke of y.params) {
        const ve = s.value[ke.name];
        if (ke.in === "path") {
          if (!ve || [".", ".."].includes(ve) || /[/?#\\]/.test(ve))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          E = E.replace("{" + ke.name + "}", encodeURIComponent(ve));
        } else ve != null && ve !== "" && se.set(ke.name, ve);
      }
      return y.path === "/tickets/search" && se.set("preview", "1"), de.value + E + (se.size ? "?" + se : "");
    }
    async function Te() {
      var E, se, ke, ve, Le;
      if (c.value) return;
      const y = x.value;
      if (!k.value) {
        if (y.binary && !b.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(y.method !== "get" && !await Ft(
          [
            y.title,
            q.value ? o.value.phoneNumber : ((E = G.value) == null ? void 0 : E.serialNumber) || ((se = G.value) == null ? void 0 : se.number) || ((ke = G.value) == null ? void 0 : ke.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            y.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            y.path.startsWith("/attributions/") && G.value ? l("کمیسیون", "Commission") + " " + Number(G.value.commission).toLocaleString(l("fa", "en")) + " " + (o.value.settlementRef || "") : "",
            D.value ? Y.value.toLocaleString(l("fa", "en")) : "",
            O.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          y.method === "delete"
        ))) {
          c.value = !0, h.value = p.value = "", d.value = r.value = void 0;
          try {
            let lt = Na(o.value);
            y.binary && (lt = b.value), y.path === "/tickets/reply" && ((ve = b.value) != null && ve.length) && (lt.attachments = await Bf(de.value, lt.id, b.value));
            const Ne = await He(
              $e(y),
              y.method,
              y.method === "get" ? void 0 : lt
            );
            if (!g.value) return;
            if (d.value = Ne, t.module === "referral" && y.path === "/referrers/search" && He(de.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((Ae) => {
              le.value = Object.fromEntries(((Ae == null ? void 0 : Ae.items) || []).map((st) => [st.id, st.name]));
            }).catch(() => {
            }), y.method !== "get")
              if (oe.value = !1, p.value = l("عملیات انجام شد.", "Saved."), Re.value && n.value.some((Ae) => Ae.key === Re.value.key && (B.value.includes(Ae) || T[Ae.path]) && Ae.resource === y.resource) && ["put", "post"].includes(y.method)) {
                const Ae = Re.value;
                Re.value = void 0, z.value = !1, re(n.value.find((st) => st.key === Ae.key)), s.value = Ae.params, d.value = await He($e(x.value)), p.value = l("تغییر ثبت شد.", "Saved.");
              } else if (D.value) {
                re(me.value);
                try {
                  d.value = await He($e(me.value)), p.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (O.value) {
                const Ae = G.value.id, st = n.value.find((Et) => Et.method === "get" && Et.path === "/v1/api/Invoice/{id}");
                if (st) {
                  re(st), s.value.id = Ae;
                  try {
                    d.value = await He($e(st)), p.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((Le = G.value) != null && Le.id && (t.module === "order" && y.path.startsWith("/v1/api/Order/{id}") && y.method !== "delete" || t.module === "licensing" && y.path.startsWith("/licenses/"))) {
                const Ae = G.value.id, st = n.value.find((Et) => Et.method === "get" && Et.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (st) {
                  re(st), s.value.id = Ae;
                  try {
                    d.value = await He($e(st)), p.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(y.path) || q.value) && (Ne != null && Ne.id)) {
                const Ae = n.value.find((st) => st.method === "get" && st.path === (q.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (Ae) {
                  re(Ae), s.value.id = Ne.id;
                  try {
                    d.value = await He($e(Ae));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else y.path === "/tickets/reply" ? (re(n.value.find((Ae) => Ae.path === "/tickets/find")), s.value.id = lt.id, d.value = await He($e(x.value))) : Ne || (re(
                n.value.find((Ae) => Ae.path === t.home && Ae.method === "get") || n.value.find((Ae) => Ae.method === "get")
              ), d.value = await He($e(x.value)), p.value = l("تغییر ثبت شد.", "Saved."));
          } catch (lt) {
            h.value = {
              401: l("دوباره وارد شوید.", "Please sign in again."),
              403: l("اجازه این عملیات را ندارید.", "Access denied."),
              404: l("موردی پیدا نشد.", "Not found."),
              409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[lt.status] || lt.message || l("درخواست انجام نشد.", "Request failed.");
          } finally {
            c.value = !1;
          }
        }
      }
    }
    function Me(y) {
      s.value.pageNumber = ie.value + y, Te();
    }
    function qe(y) {
      Pe(), r.value = j.value[y._idx];
      const E = fe.value.find(
        (se) => se.method === "get" && (se.path.endsWith("/{id}") || se.path.endsWith("/find"))
      );
      E && r.value.id && re(E, r.value);
    }
    const tt = ne(() => x.value && (x.value !== me.value && !F.value || !!r.value)), W = ne(
      () => {
        var y, E, se;
        return r.value || ((y = d.value) == null ? void 0 : y.ticket) || ((E = d.value) != null && E.id || (se = d.value) != null && se.code ? d.value : null);
      }
    );
    return (y, E) => {
      var se, ke, ve, Le, lt, Ne, Ae, st, Et;
      return u(), m("details", {
        ref_key: "root",
        ref: S,
        class: "op",
        id: e.anchor,
        onToggle: Ee(Ce, ["self"])
      }, [
        v("summary", null, [
          X(f(e.title) + " ", 1),
          H(R) ? I("", !0) : (u(), m("small", gh, f(H(l)("فقط خواندن", "Read only")), 1)),
          tt.value ? (u(), he(_e, {
            key: 1,
            class: "return-list",
            "icon-label": H(l)("بازگشت به فهرست", "Back to list"),
            disabled: c.value,
            onClick: Ee(et, ["stop", "prevent"])
          }, {
            default: ce(() => [
              N(ze, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : I("", !0)
        ]),
        g.value ? (u(), m(L, { key: 0 }, [
          e.module === "identity" ? (u(), he(ph, {
            key: 0,
            t: H(l)
          }, null, 8, ["t"])) : I("", !0),
          N(Ml, {
            message: h.value,
            tone: "danger",
            onDismiss: E[0] || (E[0] = (Ie) => h.value = "")
          }, null, 8, ["message"]),
          N(Ml, {
            message: p.value,
            tone: "success",
            duration: 5e3,
            onDismiss: E[1] || (E[1] = (Ie) => p.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && x.value === me.value && !z.value ? (u(), m("div", bh, [
            v("span", null, f(H(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + f(((se = d.value) == null ? void 0 : se.activeSessions) ?? "–"), 1),
            H(R) && ((ke = d.value) == null ? void 0 : ke.activeSessions) > 1 ? (u(), m("button", {
              key: 0,
              onClick: E[2] || (E[2] = (Ie) => Ke(n.value.find((Oe) => Oe.path === "/admin/api/sessions/others")))
            }, [
              N(ze, { name: "log-out" }),
              X(f(H(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : I("", !0)
          ])) : I("", !0),
          x.value ? (u(), m(L, { key: 2 }, [
            e.module === "payment" && x.value === me.value && !r.value ? (u(), m("div", kh, [
              N(Ye, null, {
                default: ce(() => [
                  we(v("select", {
                    "onUpdate:modelValue": E[3] || (E[3] = (Ie) => s.value.purpose = Ie),
                    disabled: c.value,
                    "aria-label": H(l)("نوع پرداخت", "Payment purpose"),
                    onChange: E[4] || (E[4] = (Ie) => Me(1 - ie.value))
                  }, [
                    v("option", Ch, f(H(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                    v("option", $h, f(H(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                    v("option", Sh, f(H(l)("خرید", "Checkout")), 1)
                  ], 40, wh), [
                    [nt, s.value.purpose]
                  ])
                ]),
                _: 1
              })
            ])) : I("", !0),
            F.value && !r.value ? (u(), m("div", xh, [
              N(Ye, null, {
                default: ce(() => [
                  v("select", {
                    class: "resource-list",
                    value: i.value,
                    disabled: c.value,
                    "aria-label": H(l)("نوع فهرست", "List type"),
                    onChange: E[5] || (E[5] = (Ie) => je(Ie.target.value))
                  }, [
                    (u(!0), m(L, null, ue(B.value, (Ie) => (u(), m("option", {
                      key: Ie.key,
                      value: Ie.key
                    }, f(Ie.title), 9, Ih))), 128))
                  ], 40, Vh)
                ]),
                _: 1
              }),
              be.value && !pe.value.includes(be.value) ? (u(), he(_e, {
                key: 0,
                class: "add-action",
                disabled: c.value,
                onClick: E[6] || (E[6] = (Ie) => Ke(be.value))
              }, {
                default: ce(() => [
                  N(ze, { name: "plus" }),
                  X(f(be.value.title), 1)
                ]),
                _: 1
              }, 8, ["disabled"])) : I("", !0)
            ])) : I("", !0),
            v("div", Ph, [
              tt.value ? I("", !0) : (u(), m(L, { key: 0 }, [
                (u(!0), m(L, null, ue(F.value && x.value !== me.value ? pe.value.filter((Ie) => Ie === be.value) : pe.value, (Ie) => (u(), he(_e, {
                  class: "add-action",
                  key: Ie.key,
                  disabled: c.value,
                  onClick: (Oe) => Ke(Ie)
                }, {
                  default: ce(() => [
                    N(ze, {
                      name: "plus",
                      size: 16
                    }),
                    X(f(Ie.title), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"]))), 128)),
                v("button", {
                  type: "button",
                  class: "link advanced",
                  "aria-expanded": z.value,
                  onClick: E[7] || (E[7] = (Ie) => z.value = !z.value)
                }, f(H(l)("فیلترها و عملیات دیگر", "Filters and more actions")), 9, Th)
              ], 64))
            ]),
            (u(), he(Gs(oe.value ? _t : "div"), il(oe.value ? { modelValue: !0, title: x.value.title } : {}, {
              "onUpdate:modelValue": E[13] || (E[13] = (Ie) => {
                Ie || et();
              })
            }), {
              default: ce(() => {
                var Ie;
                return [
                  oe.value && h.value ? (u(), he(H(kl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: ce(() => [
                      X(f(h.value), 1)
                    ]),
                    _: 1
                  })) : I("", !0),
                  we(v("form", {
                    class: "action-form",
                    "data-method": x.value.method,
                    onSubmit: Ee(Te, ["prevent"])
                  }, [
                    v("div", Ah, [
                      v("strong", null, [
                        X(f(x.value.title) + " ", 1),
                        G.value ? (u(), m("bdi", Eh, f(G.value.serialNumber || G.value.number || G.value.code || G.value.title || G.value.name), 1)) : I("", !0)
                      ]),
                      v("span", null, f(x.value.method === "get" ? H(l)("مشاهده", "Read") : x.value.method === "delete" ? H(l)("حذف", "Delete") : x.value.method === "post" ? H(l)("ثبت یا اجرا", "Submit") : H(l)("ویرایش", "Edit")), 1)
                    ]),
                    we(v("label", null, [
                      X(f(H(l)("عملیات", "Action")), 1),
                      N(Ye, null, {
                        default: ce(() => [
                          v("select", {
                            value: i.value,
                            disabled: c.value,
                            onChange: E[8] || (E[8] = (Oe) => re(n.value.find((vt) => vt.key === Oe.target.value)))
                          }, [
                            (u(!0), m(L, null, ue(n.value, (Oe) => (u(), m("option", {
                              key: Oe.key,
                              value: Oe.key
                            }, f(Oe.title), 9, Rh))), 128))
                          ], 40, Oh)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [gl, z.value || !oe.value && !j.value && x.value === me.value]
                    ]),
                    (u(), m("fieldset", {
                      key: i.value,
                      disabled: c.value,
                      class: "op-fields"
                    }, [
                      (u(!0), m(L, null, ue(x.value.params.filter((Oe) => !(G.value && Oe.in === "path") && (!te.value || !["pageNumber", "pageSize"].includes(Oe.name))), (Oe) => (u(), he(pn, {
                        key: Oe.name,
                        schema: Oe.schema,
                        doc: a.value,
                        field: Oe.name,
                        modelValue: s.value[Oe.name],
                        "onUpdate:modelValue": (vt) => s.value[Oe.name] = vt,
                        required: Oe.required,
                        path: x.value.path,
                        t: H(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      D.value ? (u(), m("p", Nh, f(H(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + f(Y.value.toLocaleString(H(l)("fa", "en"))), 1)) : I("", !0),
                      O.value ? (u(), m("p", jh, [
                        X(f(H(l)("مبلغ فاکتور", "Invoice total")) + " " + f(Number(G.value.netPrice).toLocaleString(H(l)("fa", "en"))) + " · " + f(H(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + f(Y.value.toLocaleString(H(l)("fa", "en"))) + " ", 1),
                        k.value ? (u(), m("span", qh, f(H(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : I("", !0)
                      ])) : I("", !0),
                      q.value ? (u(), he(Xf, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": E[9] || (E[9] = (Oe) => o.value = Oe),
                        t: H(l)
                      }, null, 8, ["modelValue", "t"])) : I("", !0),
                      K.value ? (u(), he(dv, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": E[10] || (E[10] = (Oe) => o.value = Oe),
                        t: H(l)
                      }, null, 8, ["modelValue", "t"])) : I("", !0),
                      (u(!0), m(L, null, ue(K.value || q.value ? {} : O.value ? Object.fromEntries(Object.entries(x.value.schema.properties).filter(([Oe]) => ["drafts", "date", "description", "discount"].includes(Oe))) : x.value.schema.properties, (Oe, vt) => {
                        var fi;
                        return we((u(), he(pn, {
                          key: "b" + vt,
                          schema: Oe,
                          doc: a.value,
                          field: vt,
                          customer: x.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[vt],
                          "onUpdate:modelValue": (Ro) => o.value[vt] = Ro,
                          required: (fi = x.value.schema.required) == null ? void 0 : fi.includes(vt),
                          path: x.value.path,
                          t: H(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [gl, !(D.value && ["idempotencyKey", "invoiceId"].includes(vt)) && !(G.value && vt === "id" && ["licensing", "referral"].includes(e.module)) && !(Re.value && x.value.method === "put" && (e.module === "referral" && vt === "id" || e.module === "discount" && vt === "code")) && (x.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(vt))]
                        ]);
                      }), 128)),
                      x.value.schema.type === "array" ? (u(), he(pn, {
                        key: 4,
                        schema: x.value.schema,
                        doc: a.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": E[11] || (E[11] = (Oe) => o.value = Oe),
                        path: x.value.path,
                        t: H(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : I("", !0),
                      x.value.binary || x.value.path === "/tickets/reply" ? (u(), he(ui, {
                        key: 5,
                        modelValue: b.value,
                        "onUpdate:modelValue": E[12] || (E[12] = (Oe) => b.value = Oe),
                        max: x.value.path === "/tickets/reply" ? 5 : 1,
                        limit: x.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: H(l)("پیوست خصوصی", "Private attachment"),
                        disabled: c.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : I("", !0)
                    ], 8, Mh)),
                    x.value.method !== "get" ? (u(), m("small", Dh, f(H(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : I("", !0),
                    N(_e, {
                      disabled: k.value || (q.value ? !o.value.userId : K.value && (!((Ie = o.value.items) != null && Ie.length) || o.value.items.some((Oe) => Oe.netPrice < 0 || !Oe.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: x.value.method === "delete" ? "danger" : "primary",
                      busy: c.value
                    }, {
                      default: ce(() => [
                        X(f(c.value ? H(l)("در حال اجرا…", "Working…") : x.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, Uh), [
                    [gl, z.value || e.module !== "identity" && (x.value.method !== "get" || !W.value) && (x.value !== me.value && !F.value || !j.value && !c.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && x.value === me.value && j.value && !z.value ? (u(), he(ym, {
              key: 2,
              initial: d.value,
              base: de.value,
              t: H(l),
              write: H(R)
            }, null, 8, ["initial", "base", "t", "write"])) : j.value && !r.value ? (u(), m(L, { key: 3 }, [
              te.value && j.value.length ? (u(), m("small", Lh, f(H(l)("جست‌وجو، فیلتر و مرتب‌سازی جدول روی همین صفحه انجام می‌شود.", "Table search, filters and sorting apply to this page.")), 1)) : I("", !0),
              ee.value.length ? (u(), he(Dl, {
                key: i.value + ie.value,
                title: e.title,
                columns: ee.value,
                rows: Q.value,
                "row-key": "_idx",
                onOpen: qe,
                views: ["table", "cards"],
                features: { actions: !0, filters: !0, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !te.value, size: !te.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: H(l)("fa", "en")
              }, {
                actions: ce(({ row: Ie }) => [
                  Z.value ? (u(), he(Pt, {
                    key: 0,
                    icon: "pencil",
                    label: H(l)("ویرایش", "Edit"),
                    disabled: c.value,
                    onClick: (Oe) => Ke(Z.value, j.value[Ie._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : I("", !0),
                  N(Pt, {
                    icon: "eye",
                    label: H(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (Oe) => qe(Ie)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : j.value.length ? (u(), he(Mn, {
                key: 2,
                value: j.value,
                t: H(l)
              }, null, 8, ["value", "t"])) : (u(), he(H(si), {
                key: 3,
                title: H(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              te.value ? (u(), m("div", Fh, [
                v("div", Bh, [
                  x.value.params.some((Ie) => Ie.name === "pageSize") ? (u(), m("label", zh, [
                    X(f(H(l)("ردیف", "Rows")) + " ", 1),
                    N(Ye, null, {
                      default: ce(() => [
                        we(v("select", {
                          "onUpdate:modelValue": E[14] || (E[14] = (Ie) => s.value.pageSize = Ie),
                          disabled: c.value,
                          onChange: E[15] || (E[15] = (Ie) => Me(1 - ie.value))
                        }, [
                          (u(), m(L, null, ue([10, 20, 50, 100], (Ie) => v("option", {
                            key: Ie,
                            value: Ie
                          }, f(Ie.toLocaleString(H(l)("fa", "en"))), 9, Wh)), 64))
                        ], 40, Hh), [
                          [
                            nt,
                            s.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : I("", !0),
                  v("span", Kh, f(H(l)("صفحهٔ ", "Page ")) + f(ie.value.toLocaleString(H(l)("fa", "en"))), 1),
                  ie.value > 1 || xe.value ? (u(), he(H(ra), {
                    key: 1,
                    "model-value": ie.value,
                    locale: H(l)("fa", "en"),
                    total: Math.max(ie.value + +!!xe.value, Math.ceil((((ve = d.value) == null ? void 0 : ve.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": E[16] || (E[16] = (Ie) => !c.value && Me(Ie - ie.value))
                  }, null, 8, ["model-value", "locale", "total"])) : I("", !0)
                ])
              ])) : I("", !0)
            ], 64)) : I("", !0),
            ye.value.length ? (u(), m("div", Jh, [
              (u(!0), m(L, null, ue(ye.value, (Ie) => (u(), m("button", {
                class: "link",
                onClick: (Oe) => ae(Ie)
              }, f(Ie[4]), 9, Gh))), 256))
            ])) : I("", !0),
            (Le = d.value) != null && Le.token || (lt = d.value) != null && lt.activationKey ? (u(), m("p", Xh, f(H(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : I("", !0),
            e.module === "customer" && ((Ne = W.value) != null && Ne.id) && ((Ae = x.value.resource) != null && Ae.endsWith("Customer")) && x.value.method === "get" ? (u(), he(Vm, {
              key: W.value.id,
              customer: W.value,
              write: H(R),
              t: H(l),
              onReload: Fe
            }, null, 8, ["customer", "write", "t"])) : I("", !0),
            W.value && x.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(W.value.items) || e.module === "payment" && W.value.amount != null) ? (u(), he(xv, {
              key: 7,
              record: W.value,
              module: e.module,
              t: H(l)
            }, null, 8, ["record", "module", "t"])) : W.value && ["customer", "referral", "discount"].includes(e.module) ? (u(), he(Ov, {
              key: 8,
              record: W.value,
              types: le.value,
              module: e.module,
              t: H(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || z.value) && (r.value != null || !j.value && d.value != null) ? (u(), he(Mn, {
              key: 9,
              value: r.value ?? d.value,
              t: H(l)
            }, null, 8, ["value", "t"])) : I("", !0),
            (st = d.value) != null && st.ticket ? (u(!0), m(L, { key: 10 }, ue(d.value.messages, (Ie) => (u(), m(L, null, [
              (u(!0), m(L, null, ue(H(Io)(Ie), (Oe, vt) => (u(), m("a", {
                key: Oe,
                href: de.value + "/tickets/download?id=" + encodeURIComponent(d.value.ticket.id) + "&file=" + encodeURIComponent(Oe.slice(6)),
                download: ""
              }, f(H(l)("دریافت پیوست", "Download attachment")) + " · " + f(Ie.authorName) + " · " + f(vt + 1), 9, Yh))), 128))
            ], 64))), 256)) : I("", !0),
            e.module === "payment" && ((Et = W.value) == null ? void 0 : Et.status) === 3 && H(R) ? (u(), m("p", Qh, f(H(l)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : I("", !0),
            W.value ? (u(), m("div", Zh, [
              (u(!0), m(L, null, ue(fe.value, (Ie) => (u(), m("button", {
                "data-action": Ie.key,
                key: Ie.key,
                disabled: c.value,
                onClick: (Oe) => Ke(Ie, W.value)
              }, f(Ie.title), 9, _h))), 128))
            ])) : I("", !0)
          ], 64)) : I("", !0)
        ], 64)) : I("", !0)
      ], 40, yh);
    };
  }
};
function kt(e, t, l, a, n) {
  return (i) => () => ge(ep, { module: e, anchor: t, title: i(l, a), home: n, t: i });
}
const tp = kt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), lp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: tp
}, Symbol.toStringTag, { value: "Module" })), ap = ["id"], np = { class: "place-actions" }, ip = { key: 1 }, sp = { key: 1 }, ri = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = P([]), a = P([]), n = P(!1), i = P(""), s = P(""), o = P({}), d = P(!1), r = P(!1), c = ne(() => l.value.map(Zi)), h = ne(() => t[e.depth]), p = ne(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function g(U, R = "GET", x) {
      const M = await fetch("/v1/api/" + U, { method: R, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: x && JSON.stringify(x) });
      if (!M.ok) throw Error(M.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return R === "GET" ? M.json() : null;
    }
    let b;
    async function C() {
      b == null || b.abort();
      const U = b = new AbortController(), R = e.depth;
      n.value = !0, i.value = "";
      try {
        const [x, M] = await Promise.all([Nn(t[R].api, U.signal), R ? Nn(t[R - 1].api, U.signal) : []]);
        if (U.signal.aborted) return;
        a.value = x.map((q) => ({ ...q, parent: Zi(q.province || q.country || {}).label })), l.value = M;
      } catch {
        U.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        U === b && (n.value = !1);
      }
    }
    function S(U = {}, R = !1) {
      var x, M;
      i.value = s.value = "", o.value = { ...U, parentId: ((x = U.province) == null ? void 0 : x.id) || ((M = U.country) == null ? void 0 : M.id) }, r.value = R, d.value = !0;
    }
    async function w() {
      var z, oe;
      if (n.value) return;
      const { id: U, name: R } = o.value;
      if (!(R != null && R.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: x, code: M } = h.value, q = l.value.find((me) => me.id === o.value.parentId);
      if (e.depth && !q && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const K = { name: R.trim(), countryId: e.depth === 1 ? q == null ? void 0 : q.id : (z = q == null ? void 0 : q.country) == null ? void 0 : z.id, provinceId: e.depth === 2 ? q == null ? void 0 : q.id : void 0 };
      M && (K[M] = ((oe = o.value[M]) == null ? void 0 : oe.trim()) || null), n.value = !0;
      try {
        await g(x + (U ? "/" + U : ""), r.value ? "DELETE" : U ? "PUT" : "POST", r.value ? void 0 : K), d.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (me) {
        i.value = me.message;
        return;
      } finally {
        n.value = !1;
      }
      await C();
    }
    return (U, R) => (u(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: R[8] || (R[8] = Ee((x) => x.target.open && C(), ["self"]))
    }, [
      v("summary", null, f(h.value.title), 1),
      d.value ? I("", !0) : (u(), he(Ml, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: R[0] || (R[0] = (x) => i.value = "")
      }, null, 8, ["message"])),
      N(Ml, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: R[1] || (R[1] = (x) => s.value = "")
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
        toolbar: ce(() => [
          N(_e, {
            class: "add-action",
            disabled: n.value,
            onClick: R[2] || (R[2] = (x) => S())
          }, {
            default: ce(() => [
              X(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: ce(({ row: x }) => [
          v("div", np, [
            N(Pt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: n.value,
              onClick: (M) => S(x)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(Pt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: n.value,
              onClick: (M) => S(x, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      N(_t, {
        modelValue: d.value,
        "onUpdate:modelValue": [
          R[6] || (R[6] = (x) => d.value = x),
          R[7] || (R[7] = (x) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: ce(() => [
          v("form", {
            onSubmit: Ee(w, ["prevent"])
          }, [
            i.value ? (u(), he(H(kl), {
              key: 0,
              tone: "danger"
            }, {
              default: ce(() => [
                X(f(i.value), 1)
              ]),
              _: 1
            })) : I("", !0),
            r.value ? (u(), m("p", ip, f(o.value.name) + " · " + f(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (u(), m(L, { key: 2 }, [
              N(Xe, {
                modelValue: o.value.name,
                "onUpdate:modelValue": R[3] || (R[3] = (x) => o.value.name = x),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (u(), he(Dt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": R[4] || (R[4] = (x) => o.value.parentId = x),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : I("", !0),
              e.depth && o.value.id ? (u(), m("small", sp, f(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : I("", !0),
              h.value.code ? (u(), he(Xe, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": R[5] || (R[5] = (x) => o.value[h.value.code] = x),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : I("", !0)
            ], 64)),
            N(_e, {
              type: "submit",
              tone: r.value ? "danger" : "primary",
              busy: n.value
            }, {
              default: ce(() => [
                X(f(r.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, ap));
  }
}, op = (e) => () => ge(ri, { t: e, depth: 2, anchor: "cities" }), up = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: op
}, Symbol.toStringTag, { value: "Module" })), rp = kt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), dp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rp
}, Symbol.toStringTag, { value: "Module" })), cp = { class: "library" }, fp = ["data-bytes"], vp = { dir: "ltr" }, mp = ["max", "value", "aria-label"], hp = {
  key: 0,
  class: "resume-media"
}, pp = ["max", "value", "aria-label"], yp = ["disabled"], gp = ["disabled"], bp = ["disabled"], kp = {
  key: 2,
  class: "file-actions"
}, wp = ["disabled"], Cp = ["disabled"], $p = ["disabled"], Sp = ["disabled", "aria-pressed"], xp = ["disabled"], Vp = { key: 0 }, Ip = { key: 1 }, Pp = { value: "" }, Tp = {
  key: 3,
  role: "alert"
}, Up = ["disabled"], Ap = ["aria-label"], Ep = ["aria-pressed", "disabled", "onClick"], Op = { value: "" }, Rp = ["disabled"], Mp = {
  key: 4,
  role: "alert"
}, Np = { role: "status" }, jp = { class: "media-cards" }, qp = ["aria-pressed", "onClick"], Dp = { key: 0 }, Lp = ["src", "alt"], Fp = { key: 2 }, Bp = { key: 5 }, zp = {
  key: 6,
  class: "pair"
}, Hp = ["disabled"], Wp = ["disabled"], Kp = ["src", "alt"], Jp = ["href"], Gp = {
  key: 1,
  role: "alert"
}, Xp = ["disabled"], Yp = ["disabled"], Uo = /* @__PURE__ */ ql({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, a = P([]), n = P([]), i = P(0), s = P(0), o = P(0), d = P(0), r = P(""), c = P(""), h = P(!1), p = P(!1), g = P(""), b = P(""), C = P(!1), S = P(), w = P(), U = P(""), R = P(!!e.picker), x = (ye) => "/media/library/" + ye;
    function M(ye) {
      return ye < 1024 ? ye.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        ye >= 1073741824 ? ye / 1073741824 : ye >= 1048576 ? ye / 1048576 : ye / 1024
      ) + (ye >= 1073741824 ? " GiB" : ye >= 1048576 ? " MiB" : " KiB");
    }
    async function q(ye, _ = "GET", ae) {
      const $ = await fetch("/api/v1/media" + ye, {
        method: _,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": ae instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: ae,
        cache: "no-store"
      });
      if (!$.ok) throw $.status;
      if ($.status !== 204) return $.json();
    }
    async function K(ye) {
      if (!p.value) {
        p.value = !0, g.value = "", b.value = "";
        try {
          await ye();
        } catch (_) {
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
          g.value = ae[Number(_)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    const z = P([]), oe = P(!1), me = P(""), pe = P(""), B = P(!1), F = ne(() => Array.from(new Set(n.value.flatMap((ye) => ye.split("/").map((_, ae, $) => $.slice(0, ae + 1).join("/")))))), G = ne(() => F.value.filter((ye) => ye.split("/").slice(0, -1).join("/") === c.value)), D = ne(() => c.value ? c.value.split("/").map((ye, _, ae) => ae.slice(0, _ + 1).join("/")) : []);
    function O(ye) {
      c.value = U.value = ye, r.value = "", h.value = !1, K(() => V());
    }
    function Y(ye) {
      if (e.picker) return l("pick", ye.id);
      if (!oe.value) return Fe(ye);
      z.value = z.value.includes(ye) ? z.value.filter((_) => _ !== ye) : [...z.value, ye];
    }
    function k(ye) {
      g.value = "", me.value = ye, pe.value = ye === "rename" ? c.value : ye === "create" && c.value ? c.value + "/" : "", B.value = !0;
    }
    function T() {
      K(async () => {
        const ye = me.value === "move";
        await q("?organize=1", "POST", JSON.stringify({
          action: me.value,
          source: ye || me.value === "create" ? "" : c.value,
          destination: pe.value.trim(),
          files: ye ? z.value.map(({ id: _, revision: ae }) => ({ id: _, revision: ae })) : []
        })), c.value = U.value = me.value === "remove" ? D.value.at(-2) || "" : pe.value.trim(), B.value = oe.value = !1, r.value = "", h.value = !1, await V(), b.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function V(ye = 0) {
      const _ = await q(
        "?" + new URLSearchParams({
          q: r.value,
          folder: c.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(ye)
        })
      );
      z.value = [], a.value = _.files, n.value = _.folders, i.value = _.used, s.value = _.quota, o.value = _.total, d.value = ye;
    }
    const Z = P(), be = P(0);
    let je = "";
    function Ke() {
      location.hash === "#library" && !e.picker && K(() => V());
    }
    St(() => window.addEventListener("hashchange", Ke)), Bt(() => window.removeEventListener("hashchange", Ke)), St(() => K(async () => {
      await V();
      try {
        const ye = await oi(e.picker);
        je = ye.key, Z.value = ye.pending;
      } catch {
        je = "";
      }
    }));
    function Re() {
      K(async () => {
        await Da(je, Z.value, q, () => {
        }, !0), Z.value = void 0, w.value = void 0;
      });
    }
    function Pe() {
      var _;
      const ye = ((_ = Z.value) == null ? void 0 : _.file) || w.value;
      ye && K(async () => {
        var A;
        const ae = ((A = Z.value) == null ? void 0 : A.params) || { name: ye.name, imageOnly: String(!!e.picker), public: String(R.value), folder: U.value };
        if (!Z.value && je && ye.size > 0 && ye.size <= 67108864 && crypto.randomUUID)
          try {
            Z.value = await Ff(je, ye, ae);
          } catch {
            je = "";
          }
        const $ = Z.value ? await Da(je, Z.value, q, (j) => be.value = j) : await qa(() => q("?" + new URLSearchParams(ae), "POST", ye));
        Z.value = void 0, U.value = ae.folder, r.value = "", c.value = U.value, h.value = !1, w.value = void 0, await V(), b.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + $.name, e.picker && $.thumbnail && l("pick", $.id);
      });
    }
    function Fe(ye) {
      g.value = "", S.value = { ...ye }, C.value = !0;
    }
    async function et(ye = !1) {
      const _ = S.value;
      ye && !await Ft(e.t("فایل حذف شود؟ ", "Delete file? ") + _.name) || K(async () => {
        await q(
          "/" + _.id,
          ye ? "DELETE" : "PUT",
          JSON.stringify({
            name: _.name,
            folder: _.folder,
            public: _.public,
            alt: _.alt,
            revision: _.revision
          })
        ), C.value = !1, await V(), b.value = e.t("انجام شد.", "Done.");
      });
    }
    return (ye, _) => (u(), m("div", cp, [
      v("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        v("strong", null, f(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("span", null, f((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        v("bdi", vp, f(M(i.value)) + " / " + f(M(s.value)), 1),
        v("small", null, f(i.value.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        v("progress", {
          class: at({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, mp)
      ], 8, fp),
      Z.value ? (u(), m("div", hp, [
        v("bdi", null, f(Z.value.file.name), 1),
        v("span", null, f(Z.value.params.folder || e.t("ریشه", "Root")) + " · " + f(Z.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        v("progress", {
          max: Z.value.file.size,
          value: be.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, pp),
        v("button", {
          disabled: p.value,
          onClick: Pe
        }, f(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, yp),
        v("button", {
          disabled: p.value,
          onClick: Re
        }, f(e.t("لغو", "Cancel")), 9, gp)
      ])) : (u(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Ee(Pe, ["prevent"])
      }, [
        N(ui, {
          modelValue: w.value,
          "onUpdate:modelValue": _[0] || (_[0] = (ae) => w.value = ae),
          disabled: p.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        N(Xe, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: U.value,
          "onUpdate:modelValue": _[1] || (_[1] = (ae) => U.value = ae),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? I("", !0) : (u(), he(ol, {
          key: 0,
          kind: "switch",
          modelValue: R.value,
          "onUpdate:modelValue": _[2] || (_[2] = (ae) => R.value = ae)
        }, {
          default: ce(() => [
            X(f(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", {
          class: "add-action",
          disabled: p.value || !w.value
        }, f(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, bp)
      ], 32)),
      v("small", null, f(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? I("", !0) : (u(), m("div", kp, [
        v("button", {
          class: "add-action",
          disabled: p.value,
          onClick: _[3] || (_[3] = (ae) => k("create"))
        }, f(e.t("پوشهٔ جدید", "New folder")), 9, wp),
        c.value ? (u(), m("button", {
          key: 0,
          disabled: p.value,
          onClick: _[4] || (_[4] = (ae) => k("rename"))
        }, f(e.t("تغییر مسیر پوشه", "Rename folder")), 9, Cp)) : I("", !0),
        c.value && !G.value.length && !o.value ? (u(), m("button", {
          key: 1,
          disabled: p.value,
          onClick: _[5] || (_[5] = (ae) => k("remove"))
        }, f(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, $p)) : I("", !0),
        v("button", {
          disabled: p.value,
          "aria-pressed": oe.value,
          onClick: _[6] || (_[6] = (ae) => {
            oe.value = !oe.value, z.value = [];
          })
        }, f(oe.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, Sp),
        z.value.length ? (u(), m("button", {
          key: 2,
          disabled: p.value,
          onClick: _[7] || (_[7] = (ae) => k("move"))
        }, f(e.t("انتقال", "Move")) + " · " + f(z.value.length.toLocaleString(e.t("fa", "en"))), 9, xp)) : I("", !0)
      ])),
      N(_t, {
        modelValue: B.value,
        "onUpdate:modelValue": _[10] || (_[10] = (ae) => B.value = ae),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: ce(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: Ee(T, ["prevent"])
          }, [
            me.value === "remove" ? (u(), m("p", Vp, [
              X(f(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, f(c.value), 1)
            ])) : me.value === "move" ? (u(), m("label", Ip, [
              X(f(e.t("مقصد", "Destination")), 1),
              N(Ye, null, {
                default: ce(() => [
                  we(v("select", {
                    "onUpdate:modelValue": _[8] || (_[8] = (ae) => pe.value = ae),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    v("option", Pp, f(e.t("ریشه", "Root")), 1),
                    (u(!0), m(L, null, ue(F.value, (ae) => (u(), m("option", { key: ae }, f(ae), 1))), 128))
                  ], 512), [
                    [nt, pe.value]
                  ])
                ]),
                _: 1
              })
            ])) : (u(), he(Xe, {
              key: 2,
              modelValue: pe.value,
              "onUpdate:modelValue": _[9] || (_[9] = (ae) => pe.value = ae),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            g.value ? (u(), m("p", Tp, f(g.value), 1)) : I("", !0),
            v("button", { disabled: p.value }, f(me.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, Up)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      n.value.length ? (u(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (u(!0), m(L, null, ue(["", ...D.value, ...G.value], (ae) => (u(), m("button", {
          type: "button",
          "aria-pressed": c.value === ae,
          disabled: p.value,
          onClick: ($) => O(ae)
        }, [
          N(ze, {
            name: "folder-open",
            size: 17
          }),
          X(f(ae.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, Ep))), 256))
      ], 8, Ap)) : I("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: _[15] || (_[15] = Ee((ae) => K(() => V()), ["prevent"]))
      }, [
        N(Xe, {
          modelValue: r.value,
          "onUpdate:modelValue": _[11] || (_[11] = (ae) => r.value = ae),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          X(f(e.t("پوشه", "Folder")), 1),
          N(Ye, null, {
            default: ce(() => [
              we(v("select", {
                "onUpdate:modelValue": _[12] || (_[12] = (ae) => c.value = ae),
                onChange: _[13] || (_[13] = (ae) => O(c.value))
              }, [
                v("option", Op, f(e.t("همه", "All")), 1),
                (u(!0), m(L, null, ue(F.value, (ae) => (u(), m("option", { key: ae }, f(ae), 1))), 128))
              ], 544), [
                [nt, c.value]
              ])
            ]),
            _: 1
          })
        ]),
        N(ol, {
          modelValue: h.value,
          "onUpdate:modelValue": _[14] || (_[14] = (ae) => h.value = ae)
        }, {
          default: ce(() => [
            X(f(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: p.value }, f(e.t("جست‌وجو در رسانه", "Find media")), 9, Rp)
      ], 32),
      g.value && !C.value && !B.value ? (u(), m("p", Mp, f(g.value), 1)) : I("", !0),
      v("p", Np, f(p.value ? e.t("در حال پردازش…", "Working…") : b.value), 1),
      v("div", jp, [
        (u(!0), m(L, null, ue(a.value, (ae) => (u(), m("button", {
          key: ae.id,
          type: "button",
          class: "asset",
          "aria-pressed": oe.value ? z.value.includes(ae) : void 0,
          onClick: ($) => Y(ae)
        }, [
          oe.value ? (u(), m("span", Dp, f(z.value.includes(ae) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : I("", !0),
          ae.thumbnail ? (u(), m("img", {
            key: 1,
            src: x(ae.id) + "?thumb=1",
            alt: ae.alt,
            loading: "lazy"
          }, null, 8, Lp)) : (u(), m("bdi", Fp, f(ae.mime), 1)),
          _[25] || (_[25] = X()),
          v("bdi", null, f(ae.name), 1),
          v("small", null, f(ae.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + f(M(ae.size + ae.thumbnail)) + " · " + f(ae.references) + " " + f(e.t("ارجاع", "links")), 1)
        ], 8, qp))), 128))
      ]),
      !o.value && !p.value ? (u(), m("p", Bp, f(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : I("", !0),
      o.value > 30 ? (u(), m("div", zp, [
        v("button", {
          type: "button",
          disabled: !d.value,
          onClick: _[16] || (_[16] = (ae) => K(() => V(d.value - 30)))
        }, f(e.t("قبلی", "Previous")), 9, Hp),
        v("button", {
          type: "button",
          disabled: d.value + 30 >= o.value,
          onClick: _[17] || (_[17] = (ae) => K(() => V(d.value + 30)))
        }, f(e.t("بعدی", "Next")), 9, Wp)
      ])) : I("", !0),
      N(_t, {
        modelValue: C.value,
        "onUpdate:modelValue": _[24] || (_[24] = (ae) => C.value = ae),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: ce(() => [
          S.value ? (u(), m("form", {
            key: 0,
            onSubmit: _[23] || (_[23] = Ee((ae) => et(), ["prevent"]))
          }, [
            v("bdi", null, f(S.value.id), 1),
            S.value.thumbnail ? (u(), m("img", {
              key: 0,
              src: x(S.value.id) + "?thumb=1",
              alt: S.value.alt
            }, null, 8, Kp)) : I("", !0),
            N(Xe, {
              required: "",
              modelValue: S.value.name,
              "onUpdate:modelValue": _[18] || (_[18] = (ae) => S.value.name = ae),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            N(Xe, {
              modelValue: S.value.folder,
              "onUpdate:modelValue": _[19] || (_[19] = (ae) => S.value.folder = ae),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            N(Xe, {
              modelValue: S.value.alt,
              "onUpdate:modelValue": _[20] || (_[20] = (ae) => S.value.alt = ae),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            N(ol, {
              modelValue: S.value.public,
              "onUpdate:modelValue": _[21] || (_[21] = (ae) => S.value.public = ae),
              disabled: !!S.value.references
            }, {
              default: ce(() => [
                X(f(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: x(S.value.id) + "?download=1"
            }, f(e.t("دریافت فایل", "Download")), 9, Jp),
            g.value ? (u(), m("p", Gp, f(g.value), 1)) : I("", !0),
            v("button", { disabled: p.value }, f(e.t("ذخیرهٔ فایل", "Save file")), 9, Xp),
            v("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!S.value.references,
              onClick: _[22] || (_[22] = (ae) => et(!0))
            }, f(e.t("حذف فایل", "Delete file")), 9, Yp)
          ], 32)) : I("", !0)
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
    const l = P(!1), a = t, n = document.body.dataset.media !== "false";
    return (i, s) => n ? (u(), m(L, { key: 0 }, [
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
          default: ce(() => [
            l.value ? (u(), he(Uo, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                a("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : I("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : I("", !0);
  }
}), Qp = ["id"], Zp = ["aria-pressed", "onClick"], _p = { class: "pub-grid" }, ey = ["placeholder", "aria-label"], ty = { class: "pub-line" }, ly = { key: 0 }, ay = ["onClick", "aria-pressed"], ny = ["title"], iy = {
  key: 0,
  "aria-hidden": "true"
}, sy = ["value"], oy = { key: 0 }, uy = { key: 0 }, ry = { class: "pub-line" }, dy = ["aria-label"], cy = {
  key: 0,
  class: "pub-check"
}, fy = ["onUpdate:modelValue"], vy = ["value"], my = { class: "pub-line" }, hy = ["src"], py = ["onClick"], yy = { key: 6 }, gy = { class: "pub-line" }, by = ["onUpdate:modelValue", "aria-label"], ky = { class: "pub-check" }, wy = ["disabled"], Cy = ["href"], $y = ["disabled"], Sy = {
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
    }, i = P([]), s = P([]), o = P([]), d = P([]), r = P({}), c = P("page"), h = P("header"), p = P(!1), g = P(""), b = P(""), C = P(""), S = P(""), w = P({}), U = P({}), R = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function x(k) {
      const T = k ? { ...i.value.find((V) => V.id === k.id) || k } : t ? {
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
        ...T
      }, S.value = (T.tags || []).join("، ");
      for (const V of Object.keys(R)) {
        const Z = T[V] ? new Date(T[V]) : null, be = Z ? new Date(Z.getTime() - Z.getTimezoneOffset() * 6e4).toISOString() : "";
        w.value[V] = be.slice(0, 10), U.value[V] = be.slice(11, 16) || "00:00";
      }
    }
    x();
    async function M(k, T = "GET", V) {
      const Z = await fetch(k, {
        method: T,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: V ? JSON.stringify(V) : void 0
      });
      if (!Z.ok)
        throw new Error(
          Z.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : Z.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return Z.status === 204 ? null : Z.json();
    }
    async function q(k) {
      if (!p.value) {
        p.value = !0, g.value = "";
        try {
          await k();
        } catch (T) {
          g.value = T.message;
        } finally {
          p.value = !1;
        }
      }
    }
    async function K() {
      const [k, T, V] = await Promise.all([
        M(l),
        M("/api/v1/catalog/taxonomy"),
        t ? M("/api/v1/content") : null
      ]);
      i.value = k, o.value = T.terms, s.value = V || k, await z();
    }
    async function z() {
      const k = await M(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(C.value)
      ), T = d.value.filter(
        (V) => {
          var Z;
          return r.value.target === V.id || ((Z = r.value.products) == null ? void 0 : Z.includes(V.id));
        }
      );
      d.value = [
        ...new Map([...T, ...k].map((V) => [V.id, V])).values()
      ];
    }
    function oe(k) {
      t ? h.value = k : c.value = k, b.value = "", g.value = "", x();
    }
    const me = ne(
      () => i.value.filter(
        (k) => t ? k.location === h.value : k.kind === c.value
      )
    );
    function pe(k, T) {
      const V = [k.title || k.name];
      let Z = k.parent;
      for (; Z && V.length < 10; ) {
        const be = T.find((je) => je.id === Z);
        if (!be) break;
        V.unshift(be.title || be.name), Z = be.parent;
      }
      return V.join(" / ");
    }
    const B = ne(() => {
      const k = t ? me.value : i.value.filter((Ke) => Ke.kind === "category"), T = /* @__PURE__ */ new Map(), V = new Set(k.map((Ke) => Ke.id));
      for (const Ke of k) {
        const Re = V.has(Ke.parent) ? Ke.parent : "";
        T.has(Re) || T.set(Re, []), T.get(Re).push(Ke);
      }
      const Z = [], be = /* @__PURE__ */ new Set();
      function je(Ke, Re, Pe) {
        for (const Fe of (T.get(Ke) || []).sort((et, ye) => et.position - ye.position || et.title.localeCompare(ye.title, "fa"))) {
          if (be.has(Fe.id)) continue;
          be.add(Fe.id);
          const et = Pe || Fe.id === r.value.id;
          Z.push({ ...Fe, depth: Re, omit: et, label: pe(Fe, k), branch: T.has(Fe.id) }), je(Fe.id, Re + 1, et);
        }
      }
      return je("", 0, !1), Z;
    }), F = ne(() => B.value.filter((k) => !k.omit)), G = ne(() => (t || c.value === "category" ? B.value : me.value.map((T) => ({ ...T, label: pe(T, i.value), depth: 0 }))).filter((T) => $t(T.label).includes($t(b.value))));
    function D(k) {
      const T = k === "product" ? d.value : k === "brand" || k === "category" ? o.value.filter((Z) => Z.kind === k) : s.value.filter(
        (Z) => Z.kind === (k === "topic" ? "category" : k)
      ), V = T.map((Z) => ({ value: Z.id, label: pe(Z, T) }));
      if (k === "product")
        for (const Z of t ? [r.value.target] : r.value.products || [])
          Z && !V.some((be) => be.value === Z) && V.push({
            value: Z,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + Z.slice(0, 8)
          });
      return V;
    }
    async function O(k = !1) {
      if (!k && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const T = { ...r.value };
      delete T.label, !(k && !await Ft(e.t("این مورد حذف شود؟", "Delete this entry?"))) && q(async () => {
        if (!t) {
          T.tags = S.value.split(/[,،]/).map((V) => V.trim()).filter(Boolean);
          for (const V of Object.keys(R))
            T[V] = w.value[V] ? (/* @__PURE__ */ new Date(
              w.value[V] + "T" + (U.value[V] || "00:00")
            )).toISOString() : null;
        }
        await M(
          l + (T.id ? "/" + T.id : ""),
          k ? "DELETE" : T.id ? "PUT" : "POST",
          k ? { revision: T.revision } : T
        ), x(), await K(), g.value = k ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function Y(k) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[k.kind] + "/" + encodeURIComponent(k.slug);
    }
    return (k, T) => (u(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: T[25] || (T[25] = Ee((V) => V.target.open && q(K), ["self"]))
    }, [
      v("summary", null, f(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (u(!0), m(L, null, ue(t ? n : a, (V, Z) => (u(), m("button", {
          "aria-pressed": Z === (t ? h.value : c.value),
          onClick: (be) => oe(String(Z))
        }, f(V), 9, Zp))), 256))
      ]),
      v("div", _p, [
        v("div", null, [
          we(v("input", {
            type: "search",
            "onUpdate:modelValue": T[0] || (T[0] = (V) => b.value = V),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, ey), [
            [De, b.value]
          ]),
          v("div", ty, [
            v("button", {
              class: "link",
              onClick: T[1] || (T[1] = (V) => x())
            }, f(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: T[2] || (T[2] = (V) => q(K))
            }, f(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !G.value.length && !p.value ? (u(), m("p", ly, f(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : I("", !0),
          v("ul", null, [
            (u(!0), m(L, null, ue(G.value, (V) => (u(), m("li", {
              key: V.id,
              class: at({ child: V.depth }),
              style: nl({ paddingInlineStart: Math.min(V.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (Z) => x(V),
                "aria-pressed": r.value.id === V.id
              }, [
                v("bdi", {
                  title: V.label
                }, [
                  V.depth ? (u(), m("span", iy, "↳ ")) : I("", !0),
                  X(f(V.depth && !b.value ? V.title : V.label), 1)
                ], 8, ny),
                v("small", null, f(V.published ? V.start && Date.parse(V.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : V.end && Date.parse(V.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, ay)
            ], 6))), 128))
          ])
        ]),
        (u(), m("form", {
          onSubmit: T[24] || (T[24] = Ee((V) => O(), ["prevent"])),
          key: r.value.id || c.value + h.value
        }, [
          v("label", null, [
            X(f(e.t("عنوان", "Title")), 1),
            we(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": T[3] || (T[3] = (V) => r.value.title = V),
              dir: "auto"
            }, null, 512), [
              [De, r.value.title]
            ])
          ]),
          t ? (u(), m(L, { key: 0 }, [
            v("label", null, [
              X(f(e.t("نوع مقصد", "Destination type")), 1),
              N(Ye, null, {
                default: ce(() => [
                  we(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": T[4] || (T[4] = (V) => r.value.kind = V),
                    onChange: T[5] || (T[5] = (V) => {
                      r.value.target = "", r.value.auto = !1;
                    })
                  }, [
                    (u(), m(L, null, ue(a, (V, Z) => v("option", { value: Z }, f(V), 9, sy)), 64))
                  ], 544), [
                    [nt, r.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            r.value.kind === "link" ? (u(), m("label", oy, [
              X(f(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              we(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": T[6] || (T[6] = (V) => r.value.target = V),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [De, r.value.target]
              ])
            ])) : I("", !0)
          ], 64)) : (u(), m(L, { key: 1 }, [
            v("label", null, [
              X(f(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              we(v("input", {
                name: "slug",
                "onUpdate:modelValue": T[7] || (T[7] = (V) => r.value.slug = V),
                dir: "auto"
              }, null, 512), [
                [De, r.value.slug]
              ])
            ]),
            c.value === "banner" ? (u(), m("label", uy, [
              X(f(e.t("پیوند بنر", "Banner URL")), 1),
              we(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": T[8] || (T[8] = (V) => r.value.link = V)
              }, null, 512), [
                [De, r.value.link]
              ])
            ])) : (u(), m(L, { key: 1 }, [
              v("label", null, [
                X(f(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                we(v("textarea", {
                  "onUpdate:modelValue": T[9] || (T[9] = (V) => r.value.summary = V),
                  rows: "2"
                }, null, 512), [
                  [De, r.value.summary]
                ])
              ]),
              v("label", null, [
                X(f(e.t("متن", "Body")), 1),
                we(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": T[10] || (T[10] = (V) => r.value.body = V),
                  rows: "6"
                }, null, 512), [
                  [De, r.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (u(), m(L, { key: 2 }, [
              v("label", null, [
                X(f(e.t("نویسنده", "Author")), 1),
                we(v("input", {
                  "onUpdate:modelValue": T[11] || (T[11] = (V) => r.value.author = V)
                }, null, 512), [
                  [De, r.value.author]
                ])
              ]),
              v("label", null, [
                X(f(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                we(v("input", {
                  "onUpdate:modelValue": T[12] || (T[12] = (V) => S.value = V)
                }, null, 512), [
                  [De, S.value]
                ])
              ])
            ], 64)) : I("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (u(), he(Dt, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": T[13] || (T[13] = (V) => r.value.parent = V),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...F.value.map((V) => ({ label: V.label, value: V.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : I("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (u(), m(L, { key: 3 }, [
            v("div", ry, [
              we(v("input", {
                "onUpdate:modelValue": T[14] || (T[14] = (V) => C.value = V),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: T[15] || (T[15] = Zt(Ee((V) => q(z), ["prevent"]), ["enter"]))
              }, null, 40, dy), [
                [De, C.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: T[16] || (T[16] = (V) => q(z))
              }, f(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? I("", !0) : (u(), he(Dt, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": T[17] || (T[17] = (V) => r.value.products = V),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: D("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : I("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (u(), m(L, { key: 4 }, [
            N(Dt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": T[18] || (T[18] = (V) => r.value.target = V),
              options: D(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (u(), m("label", cy, [
              we(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": T[19] || (T[19] = (V) => r.value.auto = V)
              }, null, 512), [
                [Ma, r.value.auto]
              ]),
              X(f(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : I("", !0)
          ], 64)) : I("", !0),
          !t && c.value === "collection" ? (u(), m(L, { key: 5 }, [
            (u(), m(L, null, ue(["category", "brand"], (V) => v("label", null, [
              X(f(V === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              N(Ye, null, {
                default: ce(() => [
                  we(v("select", {
                    "onUpdate:modelValue": (Z) => r.value[V] = Z
                  }, [
                    T[26] || (T[26] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(L, null, ue(D(V), (Z) => (u(), m("option", {
                      value: Z.value
                    }, f(Z.label), 9, vy))), 256))
                  ], 8, fy), [
                    [nt, r.value[V]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            v("label", null, [
              X(f(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              we(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": T[20] || (T[20] = (V) => r.value.maxPrice = V)
              }, null, 512), [
                [
                  De,
                  r.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : I("", !0),
          (u(!0), m(L, null, ue(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (V) => (u(), m("div", my, [
            r.value[V] ? (u(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[V] + "?thumb=1",
              alt: ""
            }, null, 8, hy)) : I("", !0),
            N(La, {
              t: e.t,
              label: V === "icon" ? e.t("انتخاب آیکون", "Pick icon") : V === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (Z) => r.value[V] = Z
            }, null, 8, ["t", "label", "onPick"]),
            r.value[V] ? (u(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (Z) => r.value[V] = ""
            }, f(e.t("برداشتن", "Remove")), 9, py)) : I("", !0)
          ]))), 256)),
          v("label", null, [
            X(f(e.t("ترتیب", "Position")), 1),
            we(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": T[21] || (T[21] = (V) => r.value.position = V),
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
          t ? I("", !0) : (u(), m("details", yy, [
            v("summary", null, f(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (u(), m(L, null, ue(R, (V, Z) => v("div", gy, [
              N(ja, {
                modelValue: w.value[Z],
                "onUpdate:modelValue": (be) => w.value[Z] = be,
                label: V,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              we(v("input", {
                type: "time",
                "onUpdate:modelValue": (be) => U.value[Z] = be,
                "aria-label": V
              }, null, 8, by), [
                [De, U.value[Z]]
              ])
            ])), 64))
          ])),
          v("label", ky, [
            we(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": T[22] || (T[22] = (V) => r.value.published = V)
            }, null, 512), [
              [Ma, r.value.published]
            ]),
            X(f(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: p.value }, f(e.t("ذخیره تغییرها", "Save entry")), 9, wy),
          !t && r.value.id && r.value.published && c.value !== "banner" ? (u(), m("a", {
            key: 7,
            href: Y(r.value),
            target: "_blank",
            rel: "noopener"
          }, f(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Cy)) : I("", !0),
          r.value.id ? (u(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: p.value,
            onClick: T[23] || (T[23] = (V) => O(!0))
          }, f(e.t("حذف مورد", "Delete entry")), 9, $y)) : I("", !0),
          v("p", Sy, f(p.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, Qp));
  }
}), xy = (e) => () => ge(Ao, { t: e, module: "content" }), Vy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xy
}, Symbol.toStringTag, { value: "Module" })), Iy = kt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), Py = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Iy
}, Symbol.toStringTag, { value: "Module" })), Ty = kt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), Uy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ty
}, Symbol.toStringTag, { value: "Module" })), Ay = kt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), Ey = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ay
}, Symbol.toStringTag, { value: "Module" })), Oy = kt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), Ry = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Oy
}, Symbol.toStringTag, { value: "Module" })), My = (e) => {
  const t = P(!1);
  return () => ge("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ge("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ge(Uo, { t: e }) : null
  ]);
}, Ny = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: My
}, Symbol.toStringTag, { value: "Module" })), jy = kt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), qy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jy
}, Symbol.toStringTag, { value: "Module" })), Dy = (e) => () => ge(ri, { t: e, depth: 0, anchor: "locations" }), Ly = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dy
}, Symbol.toStringTag, { value: "Module" })), Fy = kt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), By = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Fy
}, Symbol.toStringTag, { value: "Module" })), zy = (e) => () => ge(Ao, { t: e, module: "navigation" }), Hy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: zy
}, Symbol.toStringTag, { value: "Module" })), Wy = kt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Ky = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wy
}, Symbol.toStringTag, { value: "Module" })), Jy = kt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), Gy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Jy
}, Symbol.toStringTag, { value: "Module" })), Xy = kt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Yy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Xy
}, Symbol.toStringTag, { value: "Module" })), Qy = { class: "place-actions" }, Zy = {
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
    ], o = new Set((b = (g = document.querySelector("#app")) == null ? void 0 : g.dataset.pages) == null ? void 0 : b.split(/\s+/)), d = P({}), r = P({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function c(C, S) {
      location.hash = S + "?item=" + encodeURIComponent(C.id);
    }
    async function h(C) {
      var U, R;
      const S = C.filter((x) => !(x.id in d.value)).map((x) => x.id);
      if (o.has("popular") && S.length) {
        for (const x of S) d.value[x] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(S.map((x) => ["item", x]))).then((x) => x.ok ? x.json() : null).then((x) => {
          if (x != null && x.counts) for (const M of S) d.value[M] = x.counts[M] ?? 0;
        }).catch(() => {
        });
      }
      const w = new URLSearchParams();
      for (const x of C) !x.photo && !(x.id in r.value) && (r.value[x.id] = null, w.append("preview", x.id));
      if (w.size)
        try {
          const x = await fetch("/api/v1/catalog/variants?" + w);
          if (!x.ok) throw Error();
          for (const M of (await x.json()).rows) r.value[M.item.id] = ((R = (U = M.images) == null ? void 0 : U[0]) == null ? void 0 : R.url) || null;
        } catch {
        }
    }
    const p = ne(() => t.rows.map((C) => {
      var S, w;
      return {
        likes: d.value[C.item.id] ?? "—",
        id: C.item.id,
        title: C.item.title,
        code: C.item.code,
        price: C.price / (i ? 10 : 1),
        stock: C.item.totalInventory,
        barcode: C.item.barcode,
        photo: ((w = (S = C.images) == null ? void 0 : S[0]) == null ? void 0 : w.url) || r.value[C.item.id],
        state: C.item.isActive ? C.item.isSellable ? C.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: C
      };
    }));
    return (C, S) => (u(), he(Dl, {
      "action-width": 198,
      onVisible: h,
      rows: p.value,
      columns: s,
      locale: H(a),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: ce(() => [
        N(_e, {
          class: "add-action",
          onClick: S[0] || (S[0] = (w) => l())
        }, {
          default: ce(() => [
            X(f(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": ce(({ row: w }) => [
        v("span", {
          class: at(["state-chip", w.source.item.isActive && w.source.item.isSellable && w.stock > 0 ? "success" : "warning"])
        }, f(w.state), 3)
      ]),
      "cell-price": ce(({ value: w }) => [
        X(f(H(n).format(w)), 1)
      ]),
      "cell-stock": ce(({ value: w }) => [
        X(f(H(n).format(w)), 1)
      ]),
      actions: ce(({ row: w }) => [
        v("div", Qy, [
          H(o).has("ratings") ? (u(), he(Pt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (U) => c(w, "ratings")
          }, null, 8, ["label", "onClick"])) : I("", !0),
          H(o).has("reviews") ? (u(), he(Pt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (U) => c(w, "reviews")
          }, null, 8, ["label", "onClick"])) : I("", !0),
          N(Pt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + w.title,
            onClick: (U) => C.$emit("edit", w.source)
          }, null, 8, ["label", "onClick"]),
          N(Pt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + w.title,
            onClick: (U) => C.$emit("remove", w.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function _y(e) {
  const t = P(""), l = P(), a = P([]), n = P([]), i = P(), s = P(""), o = P(!1);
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
      i.value = a.value.find((S) => S.item.id === g.slice(14)), l.value = void 0, t.value = "";
      const C = i.value;
      C && !((b = C.images) != null && b.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(C.item.id)).then((S) => S.json()).then((S) => {
        var w, U, R;
        i.value === C && (t.value = ((R = (U = (w = S.rows[0]) == null ? void 0 : w.images) == null ? void 0 : U[0]) == null ? void 0 : R.url) || "");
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
    const C = new FormData(g.target), S = (U) => C.get(U) === "" ? null : Number(C.get(U)), w = {
      Media: l.value,
      Revision: b.revision,
      Code: C.get("code"),
      Barcode: C.get("barcode") || null,
      IsActive: C.has("active"),
      IsSellable: C.has("sellable"),
      Price: S("price"),
      Stock: S("stock"),
      TaxRate: S("tax"),
      DutyRate: S("duty"),
      PrimaryUnitId: C.get("primary") || null,
      SecondaryUnitId: C.get("secondary") || null,
      UnitsRatio: S("ratio"),
      ConsumerFee: S("consumerFee"),
      Weight: S("weight"),
      Volume: S("volume")
    };
    o.value = !0;
    try {
      const U = await fetch("/api/v1/catalog/variants/" + b.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(w) });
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
    const b = g.item, C = (x, M, q, K = "number", z = {}) => ge("label", [x, ge("input", { type: K, name: M, value: q, dir: "ltr", min: 0, step: "any", ...z })]), S = (x, M, q) => ge("label", [x, ge(Ye, {}, () => ge("select", { name: M, value: (q == null ? void 0 : q.id) || "" }, [ge("option", { value: "" }, "—"), ...n.value.map((K) => ge("option", { value: K.id }, K.title))]))]), w = (x, M, q) => ge("label", { class: "check" }, [ge("input", { type: "checkbox", name: x, checked: q }), M]);
    return ge("form", { key: b.id, onSubmit: h }, [
      ge("h2", b.title),
      t.value && !((U = l.value) != null && U.length) ? ge("img", { src: t.value, alt: b.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ge("div", { class: "gallery" }, (l.value ?? ((R = g.images) == null ? void 0 : R.map((x) => x.url)) ?? []).map((x, M, q) => ge("div", { key: x }, [
        ge("img", { src: x, alt: b.title, width: 72, height: 72 }),
        ge("button", { type: "button", class: "link", disabled: M === 0, onClick: () => l.value = [x, ...q.filter((K) => K !== x)] }, e("تصویر اصلی", "Cover")),
        ge("button", { type: "button", class: "link", onClick: () => l.value = q.filter((K) => K !== x) }, e("برداشتن", "Remove"))
      ]))),
      ge(La, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (x) => {
        var q;
        const M = l.value ?? ((q = g.images) == null ? void 0 : q.map((K) => K.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...M, "/media/library/" + x]));
      } }),
      ge("div", { class: "pair" }, [C(e("کد کالا", "SKU"), "code", b.code, "text", { required: !0 }), C(e("بارکد", "Barcode"), "barcode", b.barcode, "text")]),
      ge("div", { class: "pair" }, [C(e("قیمت به ریال", "Price in IRR"), "price", g.price, "number", { required: !0, min: 1, step: 1 }), C(e("موجودی", "Stock"), "stock", b.totalInventory, "number", { required: !0, step: 1 })]),
      ge("div", { class: "pair" }, [S(e("واحد اصلی", "Primary unit"), "primary", b.primaryUnit), S(e("واحد دوم", "Secondary unit"), "secondary", b.secondaryUnit)]),
      ge("div", { class: "pair" }, [C(e("وزن", "Weight"), "weight", b.weight), C(e("حجم", "Volume"), "volume", b.volume)]),
      C(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", b.consumerFee),
      C(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", b.unitsRatio),
      ge("div", { class: "pair" }, [C(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", b.taxRate), C(e("نرخ عوارض", "Duty rate"), "duty", b.dutyRate)]),
      ge("div", { class: "pair" }, [w("active", e("فعال", "Active"), b.isActive), w("sellable", e("قابل فروش", "Sellable"), b.isSellable)]),
      ge("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ge("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ge("section", { id: "products" }, [
    s.value ? ge("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : ge(Zy, { rows: a.value, t: e, onRemove: d, onEdit: (g) => {
      s.value = "", location.hash = "products-edit-" + g.item.id;
    } })
  ]);
}
const eg = "after", tg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _y,
  placement: eg
}, Symbol.toStringTag, { value: "Module" })), lg = (e) => () => ge(ri, { t: e, depth: 1, anchor: "provinces" }), ag = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lg
}, Symbol.toStringTag, { value: "Module" })), ng = ["id"], ig = {
  key: 0,
  class: "subject-heading"
}, sg = ["src"], og = ["href"], ug = { href: "#products" }, rg = {
  key: 1,
  role: "alert"
}, dg = {
  key: 2,
  role: "status"
}, cg = { class: "place-actions" }, fg = { key: 4 }, vg = {
  key: 0,
  role: "alert"
}, mg = ["disabled"], Eo = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), a = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), n = P([]), i = P(!1), s = P(""), o = P(""), d = P(), r = P(""), c = P(!1), h = P(), p = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let g = 0;
    async function b() {
      var x, M;
      const [S, w] = location.hash.slice(1).split("?"), U = ++g;
      if (S !== e.kind) return;
      const R = o.value = new URLSearchParams(w).get("item") || "";
      i.value = !0, s.value = "", n.value = [], d.value = null;
      try {
        const q = await He(l + "?authors=1&item=" + encodeURIComponent(R)), K = t ? q.reviews : q, z = new Set(K.map((pe) => t ? pe.item : pe.kind === "product" ? pe.key : null).filter(Boolean));
        R && z.add(R);
        const oe = new URLSearchParams();
        for (const pe of z) oe.append("preview", pe);
        const me = /* @__PURE__ */ new Map();
        if (oe.size) {
          const pe = await He("/api/v1/catalog/variants?" + oe).catch(() => null);
          for (const B of (pe == null ? void 0 : pe.rows) || []) me.set(B.item.id, { title: B.item.title, code: B.item.code, photo: (M = (x = B.images) == null ? void 0 : x[0]) == null ? void 0 : M.url });
        }
        if (U !== g) return;
        d.value = me.get(R), n.value = K.map((pe, B) => {
          var F, G, D, O;
          return { ...pe, ...me.get(pe.item || pe.key) || { title: ((G = (F = q.items) == null ? void 0 : F[B]) == null ? void 0 : G.name) || (pe.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((O = (D = q.items) == null ? void 0 : D[B]) == null ? void 0 : O.code) || "–" }, author: pe.author || e.t("مشتری", "Customer"), score: "★".repeat(pe.stars || 0) };
        }), R || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: K.length }));
      } catch {
        U === g && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        U === g && (i.value = !1);
      }
    }
    async function C(S, w) {
      if (!(i.value || w === !1 && !await Ft(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await He(l + "/" + S.id, "put", w === void 0 ? { reply: r.value.trim() } : { approve: w }), c.value = !1, await b();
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
    }), (S, w) => {
      var U, R, x;
      return u(), m("section", { id: e.kind }, [
        v("h2", null, f(H(a)), 1),
        o.value ? (u(), m("div", ig, [
          (U = d.value) != null && U.photo ? (u(), m("img", {
            key: 0,
            src: d.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, sg)) : I("", !0),
          v("strong", null, f((R = d.value) == null ? void 0 : R.title) + " · " + f((x = d.value) == null ? void 0 : x.code), 1),
          v("a", {
            href: "#" + e.kind
          }, f(e.t("همه", "All")), 9, og),
          v("a", ug, f(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : I("", !0),
        s.value && !c.value ? (u(), m("p", rg, f(s.value), 1)) : i.value ? (u(), m("p", dg, f(e.t("در حال دریافت…", "Loading…")), 1)) : n.value.length ? (u(), he(Dl, {
          key: 3,
          columns: p,
          rows: n.value,
          title: H(a),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: ce(({ row: M }) => [
            v("div", cg, [
              t ? (u(), he(Pt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (q) => {
                  h.value = M, r.value = M.reply || "", c.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : I("", !0),
              N(Pt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (q) => C(M, !0)
              }, null, 8, ["label", "onClick"]),
              N(Pt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (q) => C(M, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (u(), m("p", fg, f(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (u(), he(_t, {
          key: 5,
          modelValue: c.value,
          "onUpdate:modelValue": w[2] || (w[2] = (M) => c.value = M),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: ce(() => {
            var M;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: w[1] || (w[1] = Ee((q) => C(h.value), ["prevent"]))
              }, [
                v("blockquote", null, f((M = h.value) == null ? void 0 : M.text), 1),
                v("label", null, [
                  X(f(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  we(v("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": w[0] || (w[0] = (q) => r.value = q)
                  }, null, 512), [
                    [De, r.value]
                  ])
                ]),
                s.value ? (u(), m("p", vg, f(s.value), 1)) : I("", !0),
                v("button", {
                  class: "add-action",
                  disabled: i.value || !r.value.trim()
                }, f(e.t("ثبت پاسخ", "Save reply")), 9, mg)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : I("", !0)
      ], 8, ng);
    };
  }
}, hg = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), he(Eo, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, pg = (e) => () => ge(hg, { t: e }), yg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pg
}, Symbol.toStringTag, { value: "Module" })), gg = kt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), bg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: gg
}, Symbol.toStringTag, { value: "Module" })), kg = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), he(Eo, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, wg = (e) => () => ge(kg, { t: e }), Cg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wg
}, Symbol.toStringTag, { value: "Module" })), $g = kt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), Sg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $g
}, Symbol.toStringTag, { value: "Module" })), xg = { class: "term-tree" }, Vg = ["aria-expanded", "disabled", "aria-label", "onClick"], Ig = ["aria-pressed", "onClick"], Pg = { key: 0 }, Tg = { key: 0 }, Ug = {
  __name: "TermTree",
  props: ["nodes", "selected", "t"],
  emits: ["pick"],
  setup(e) {
    const t = e, l = P(""), a = P(/* @__PURE__ */ new Set()), n = ne(() => {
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
    return (s, o) => (u(), m("div", xg, [
      N(So, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => l.value = d),
        label: e.t("جست‌وجوی عنوان", "Search by name")
      }, {
        default: ce(() => [
          N(ze, { name: "search" })
        ]),
        _: 1
      }, 8, ["modelValue", "label"]),
      v("ul", null, [
        (u(!0), m(L, null, ue(n.value, (d) => (u(), m("li", {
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
            N(ze, {
              name: d.open ? "chevron-down" : "chevron-left"
            }, null, 8, ["name"])
          ], 8, Vg)) : (u(), he(ze, {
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
            X(f(d.name), 1),
            d.count ? (u(), m("small", Pg, f(d.count.toLocaleString("fa")), 1)) : I("", !0)
          ], 8, Ig)
        ], 4))), 128))
      ]),
      n.value.length ? I("", !0) : (u(), m("p", Tg, f(e.t("موردی پیدا نشد.", "No matches.")), 1))
    ]));
  }
}, Ag = ["disabled", "aria-pressed", "onClick"], Eg = {
  key: 0,
  role: "alert"
}, Og = {
  key: 1,
  role: "status"
}, Rg = ["inert"], Mg = { key: 0 }, Ng = { value: "" }, jg = ["disabled", "value"], qg = {
  key: 1,
  class: "pair"
}, Dg = {
  key: 0,
  class: "tax-asset"
}, Lg = {
  key: 1,
  class: "tax-asset"
}, Fg = ["value"], Bg = { key: 0 }, zg = { key: 1 }, Hg = ["aria-pressed", "onClick"], Wg = { key: 0 }, Kg = ["value"], Jg = { key: 0 }, Gg = { key: 1 }, Xg = ["value"], Yg = ["onUpdate:modelValue"], Qg = ["value"], Zg = ["onUpdate:modelValue", "inputmode"], _g = /* @__PURE__ */ ql({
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
    ], a = P("category"), n = P([]), i = P([]), s = P(), o = P(""), d = P(!1), r = P(""), c = P(""), h = P(!1), p = P([]), g = P(), b = P(), C = P(""), S = P(""), w = ne(() => {
      const D = [];
      function O(Y, k) {
        for (const T of Y) {
          const V = k + T.name;
          D.push({ id: T.id, name: V }), O(T.children || [], V + " / ");
        }
      }
      return O(i.value, ""), D;
    }), U = ne(() => n.value.filter((D) => D.kind === "brand")), R = ne(() => n.value.filter((D) => D.kind === "attribute")), x = ne(
      () => a.value === "category" ? w.value : a.value === "brand" ? U.value : R.value
    );
    async function M(D, O = "GET", Y) {
      const k = await fetch("/api/v1/catalog/" + D, {
        method: O,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(Y),
        cache: "no-store"
      });
      if (!k.ok) throw k.status;
      if (k.status !== 204) return k.json();
    }
    async function q(D) {
      if (!d.value) {
        d.value = !0, r.value = "", c.value = "";
        try {
          await D();
        } catch (O) {
          c.value = O === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : O === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : O === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          d.value = !1;
        }
      }
    }
    async function K() {
      const D = await M("taxonomy");
      n.value = D.terms, i.value = D.tree, h.value = !0;
    }
    function z(D = "") {
      var Y;
      const O = n.value.find((k) => k.id === D);
      s.value = O ? { ...O, parent: O.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: a.value,
        ...a.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((Y = O == null ? void 0 : O.options) == null ? void 0 : Y.join(`
`)) || "";
    }
    function oe(D) {
      q(async () => {
        a.value = D, s.value = void 0, g.value = void 0, b.value = void 0, await K(), D === "group" && await B("");
      });
    }
    function me() {
      q(async () => {
        const D = { ...s.value };
        D.kind === "attribute" && (D.options = D.type === "choice" ? o.value.split(/\r?\n/).map((O) => O.trim()).filter(Boolean) : []), await M(D.id ? "terms/" + D.id : "terms", D.id ? "PUT" : "POST", D), s.value = void 0, await K(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function pe() {
      const D = s.value;
      await Ft(e.t("حذف شود؟ ", "Delete? ") + D.name) && q(async () => {
        await M("terms/" + D.id, "DELETE", { revision: D.revision }), s.value = void 0, await K(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function B(D) {
      const O = await M(
        "groups?" + (D ? "after=" + D + "&" : "") + "q=" + encodeURIComponent(C.value)
      );
      p.value = O, S.value = D, g.value = void 0, b.value = void 0;
    }
    function F(D) {
      q(async () => {
        const O = await M("groups/" + D.id);
        g.value = D, b.value = O;
      });
    }
    function G() {
      q(async () => {
        const D = b.value, O = Object.fromEntries(
          Object.entries(D.values).filter(([, Y]) => Y == null ? void 0 : Y.trim())
        );
        await M("groups/" + g.value.id, "PUT", {
          ...D,
          values: O,
          primary: D.categories.length === 1 ? D.categories[0] : D.categories.length ? D.primary : ""
        }), D.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (D, O) => {
      var Y;
      return u(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: O[18] || (O[18] = (k) => {
          k.target.open && !h.value && oe("category");
        })
      }, [
        v("summary", null, f(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        v("nav", null, [
          (u(), m(L, null, ue(t, ([k, T]) => v("button", {
            key: k,
            type: "button",
            disabled: d.value,
            "aria-pressed": a.value === k,
            onClick: (V) => oe(k)
          }, f(T), 9, Ag)), 64))
        ]),
        c.value ? (u(), m("p", Eg, f(c.value), 1)) : I("", !0),
        r.value ? (u(), m("p", Og, f(r.value), 1)) : I("", !0),
        h.value ? (u(), m("div", {
          key: 2,
          class: "tax-grid",
          inert: d.value
        }, [
          a.value !== "group" ? (u(), m(L, { key: 0 }, [
            v("div", null, [
              v("button", {
                type: "button",
                class: "add-action",
                onClick: O[0] || (O[0] = (k) => z())
              }, f(e.t("افزودن", "Add")), 1),
              (u(), he(Ug, {
                key: a.value,
                nodes: a.value === "category" ? i.value : x.value,
                selected: (Y = s.value) == null ? void 0 : Y.id,
                t: e.t,
                onPick: z
              }, null, 8, ["nodes", "selected", "t"]))
            ]),
            s.value ? (u(), m("form", {
              key: s.value.id,
              onSubmit: Ee(me, ["prevent"])
            }, [
              N(Xe, {
                modelValue: s.value.name,
                "onUpdate:modelValue": O[1] || (O[1] = (k) => s.value.name = k),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              N(Xe, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": O[2] || (O[2] = (k) => s.value.slug = k),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              N(Xe, {
                modelValue: s.value.position,
                "onUpdate:modelValue": O[3] || (O[3] = (k) => s.value.position = k),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              a.value === "category" ? (u(), m("label", Mg, [
                X(f(e.t("والد", "Parent")), 1),
                N(Ye, null, {
                  default: ce(() => [
                    we(v("select", {
                      "onUpdate:modelValue": O[4] || (O[4] = (k) => s.value.parent = k)
                    }, [
                      v("option", Ng, f(e.t("ریشه", "Root")), 1),
                      (u(!0), m(L, null, ue(w.value, (k) => (u(), m("option", {
                        key: k.id,
                        disabled: k.id === s.value.id,
                        value: k.id
                      }, f(k.name), 9, jg))), 128))
                    ], 512), [
                      [nt, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : I("", !0),
              a.value !== "attribute" ? (u(), m("div", qg, [
                N(Xe, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": O[5] || (O[5] = (k) => s.value.image = k),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                N(Xe, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": O[6] || (O[6] = (k) => s.value.icon = k),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                N(La, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: O[7] || (O[7] = (k) => {
                    s.value && (s.value.image = k);
                  })
                }, null, 8, ["t", "label"]),
                N(La, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: O[8] || (O[8] = (k) => {
                    s.value && (s.value.icon = k);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (u(), m("small", Dg, "media/taxonomy/" + f(s.value.image) + ".webp", 1)) : I("", !0),
                s.value.icon ? (u(), m("small", Lg, "media/icons/" + f(s.value.icon) + ".webp", 1)) : I("", !0)
              ])) : (u(), m(L, { key: 2 }, [
                v("label", null, [
                  X(f(e.t("نوع مقدار", "Value type")), 1),
                  N(Ye, null, {
                    default: ce(() => [
                      we(v("select", {
                        "onUpdate:modelValue": O[9] || (O[9] = (k) => s.value.type = k)
                      }, [
                        (u(), m(L, null, ue(l, ([k, T]) => v("option", {
                          key: k,
                          value: k
                        }, f(T), 9, Fg)), 64))
                      ], 512), [
                        [nt, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (u(), m("label", Bg, [
                  X(f(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  we(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": O[10] || (O[10] = (k) => o.value = k)
                  }, null, 512), [
                    [De, o.value]
                  ])
                ])) : I("", !0)
              ], 64)),
              v("button", null, f(e.t("ذخیره", "Save")), 1),
              s.value.id ? (u(), m("button", {
                key: 3,
                type: "button",
                class: "link",
                onClick: pe
              }, f(e.t("حذف", "Delete")), 1)) : I("", !0)
            ], 32)) : (u(), m("p", zg, f(e.t(
              "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
              "Select an entry or create one."
            )), 1))
          ], 64)) : (u(), m(L, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: O[12] || (O[12] = Ee((k) => q(() => B("")), ["prevent"]))
              }, [
                N(Xe, {
                  modelValue: C.value,
                  "onUpdate:modelValue": O[11] || (O[11] = (k) => C.value = k),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, f(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (u(!0), m(L, null, ue(p.value, (k) => {
                  var T;
                  return u(), m("li", {
                    key: k.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": k.id === ((T = g.value) == null ? void 0 : T.id),
                      onClick: (V) => F(k)
                    }, f(k.name) + " · " + f(k.id), 9, Hg)
                  ]);
                }), 128))
              ]),
              p.value.length ? I("", !0) : (u(), m("p", Wg, f(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              S.value ? (u(), m("button", {
                key: 1,
                class: "link",
                onClick: O[13] || (O[13] = (k) => q(() => B("")))
              }, f(e.t("از ابتدا", "First page")), 1)) : I("", !0),
              p.value.length === 50 ? (u(), m("button", {
                key: 2,
                onClick: O[14] || (O[14] = (k) => q(() => B(p.value.at(-1).id)))
              }, f(e.t("ادامه", "More")), 1)) : I("", !0)
            ]),
            b.value && g.value ? (u(), m("form", {
              key: 0,
              onSubmit: Ee(G, ["prevent"])
            }, [
              v("h2", null, f(g.value.name), 1),
              v("label", null, [
                X(f(e.t("برند", "Brand")), 1),
                N(Ye, null, {
                  default: ce(() => [
                    we(v("select", {
                      "onUpdate:modelValue": O[15] || (O[15] = (k) => b.value.brand = k)
                    }, [
                      O[19] || (O[19] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(L, null, ue(U.value, (k) => (u(), m("option", {
                        key: k.id,
                        value: k.id
                      }, f(k.name), 9, Kg))), 128))
                    ], 512), [
                      [nt, b.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              w.value.length ? (u(), m("fieldset", Jg, [
                v("legend", null, f(e.t("دسته‌ها", "Categories")), 1),
                (u(!0), m(L, null, ue(w.value, (k) => (u(), he(ol, {
                  key: k.id,
                  value: k.id,
                  modelValue: b.value.categories,
                  "onUpdate:modelValue": O[16] || (O[16] = (T) => b.value.categories = T)
                }, {
                  default: ce(() => [
                    X(f(k.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : I("", !0),
              b.value.categories.length > 1 ? (u(), m("label", Gg, [
                X(f(e.t("دستهٔ اصلی", "Primary category")), 1),
                N(Ye, null, {
                  default: ce(() => [
                    we(v("select", {
                      required: "",
                      "onUpdate:modelValue": O[17] || (O[17] = (k) => b.value.primary = k)
                    }, [
                      (u(!0), m(L, null, ue(w.value.filter(
                        (k) => b.value.categories.includes(k.id)
                      ), (k) => (u(), m("option", {
                        key: k.id,
                        value: k.id
                      }, f(k.name), 9, Xg))), 128))
                    ], 512), [
                      [nt, b.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : I("", !0),
              (u(!0), m(L, null, ue(R.value, (k) => (u(), m("label", {
                key: k.id
              }, [
                X(f(k.name) + " ", 1),
                k.type === "choice" || k.type === "boolean" ? (u(), he(Ye, { key: 0 }, {
                  default: ce(() => [
                    we(v("select", {
                      "onUpdate:modelValue": (T) => b.value.values[k.id] = T
                    }, [
                      O[20] || (O[20] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(L, null, ue(k.type === "choice" ? k.options : ["true", "false"], (T) => (u(), m("option", {
                        key: T,
                        value: T
                      }, f(k.type === "boolean" ? T === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : T), 9, Qg))), 128))
                    ], 8, Yg), [
                      [nt, b.value.values[k.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : we((u(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (T) => b.value.values[k.id] = T,
                  inputmode: k.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, Zg)), [
                  [De, b.value.values[k.id]]
                ])
              ]))), 128)),
              v("button", null, f(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : I("", !0)
          ], 64))
        ], 8, Rg)) : I("", !0)
      ], 32);
    };
  }
}), eb = (e) => () => ge(_g, { t: e }), tb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eb
}, Symbol.toStringTag, { value: "Module" })), lb = kt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), ab = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lb
}, Symbol.toStringTag, { value: "Module" })), nb = { class: "home-editor" }, ib = ["disabled"], sb = ["onUpdate:modelValue"], ob = ["onUpdate:modelValue"], ub = { key: 0 }, rb = ["onUpdate:modelValue", "required"], db = { value: "" }, cb = ["value"], fb = ["value"], vb = ["disabled", "onClick"], mb = ["disabled", "onClick"], hb = ["onClick"], pb = ["disabled", "onClick"], yb = ["onClick"], gb = ["value"], bb = ["disabled"], kb = { role: "status" }, wb = ["disabled"], es = "/api/v1/themes/home", Cb = /* @__PURE__ */ ql({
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
    }, l = P(), a = P([]), n = P("banner"), i = P(""), s = P(!1);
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
    return St(o), (c, h) => (u(), m("details", nb, [
      v("summary", null, f(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, f(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (u(), m("form", {
        key: 0,
        onSubmit: Ee(d, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (u(!0), m(L, null, ue(l.value.sections, (p, g) => (u(), m("div", {
            key: g,
            class: "section-row"
          }, [
            v("strong", null, f(g + 1) + " · " + f(t[p.kind]), 1),
            v("label", null, [
              X(f(e.t("عنوان دلخواه", "Heading")), 1),
              we(v("input", {
                "onUpdate:modelValue": (b) => p.heading = b,
                maxlength: "90"
              }, null, 8, sb), [
                [De, p.heading]
              ])
            ]),
            v("label", null, [
              X(f(p.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              we(v("input", {
                type: "number",
                "onUpdate:modelValue": (b) => p.limit = b,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, ob), [
                [
                  De,
                  p.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(p.kind) ? (u(), m("label", ub, [
              X(f(e.t("منبع", "Source")) + " ", 1),
              N(Ye, null, {
                default: ce(() => [
                  we(v("select", {
                    "onUpdate:modelValue": (b) => p.target = b,
                    required: p.kind === "showcase"
                  }, [
                    v("option", db, f(p.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (u(!0), m(L, null, ue(a.value.filter(
                      (b) => b.kind === (p.kind === "showcase" ? "collection" : p.kind)
                    ), (b) => (u(), m("option", {
                      key: b.id,
                      value: b.id
                    }, f(b.title), 9, cb))), 128)),
                    p.target && !a.value.some((b) => b.id === p.target) ? (u(), m("option", {
                      key: 0,
                      value: p.target,
                      disabled: ""
                    }, f(e.t("حذف شده", "Deleted")), 9, fb)) : I("", !0)
                  ], 8, rb), [
                    [nt, p.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : I("", !0),
            v("nav", null, [
              v("button", {
                class: "link",
                type: "button",
                disabled: !g,
                onClick: (b) => r(g, -1)
              }, f(e.t("بالاتر", "Up")), 9, vb),
              v("button", {
                class: "link",
                type: "button",
                disabled: g === l.value.sections.length - 1,
                onClick: (b) => r(g, 1)
              }, f(e.t("پایین‌تر", "Down")), 9, mb),
              p.kind !== "products" ? (u(), m(L, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (b) => p.hidden = !p.hidden
                }, f(p.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, hb),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (b) => l.value.sections.splice(g + 1, 0, { ...p })
                }, f(e.t("تکثیر", "Duplicate")), 9, pb),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (b) => l.value.sections.splice(g, 1)
                }, f(e.t("حذف", "Delete")), 9, yb)
              ], 64)) : I("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            X(f(e.t("بخش جدید", "New section")), 1),
            N(Ye, null, {
              default: ce(() => [
                we(v("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (p) => n.value = p)
                }, [
                  (u(!0), m(L, null, ue(Object.keys(t).filter((p) => p !== "products"), (p) => (u(), m("option", {
                    key: p,
                    value: p
                  }, f(t[p]), 9, gb))), 128))
                ], 512), [
                  [nt, n.value]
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
            }, f(e.t("افزودن بخش", "Add section")), 9, bb),
            v("button", null, f(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, ib)
      ], 32)) : I("", !0),
      v("p", kb, f(i.value), 1),
      v("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, f(e.t("بازخوانی", "Reload")), 9, wb)
    ]));
  }
}), $b = { class: "theme-panel" }, Sb = ["disabled"], xb = { role: "status" }, Vb = { key: 0 }, Ib = ["href"], Pb = ["disabled"], Tb = ["disabled", "onClick"], ts = "/api/v1/themes", Ub = /* @__PURE__ */ ql({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = P(), l = P(!1), a = P(""), n = P(), i = ne(() => {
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
    return St(() => o()), (r, c) => (u(), m("div", $b, [
      N(Cb, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: Ee(d, ["prevent"])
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
        }, f(e.t("نصب قالب", "Install theme")), 9, Sb)
      ], 32),
      v("p", xb, f(a.value), 1),
      t.value ? (u(!0), m(L, { key: 0 }, ue(i.value, (h) => (u(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        v("strong", null, [
          v("bdi", null, f(h.name), 1),
          c[3] || (c[3] = X()),
          v("bdi", null, f(h.version), 1)
        ]),
        t.value.active === h.id ? (u(), m("small", Vb, f(e.t("فعال", "Active")), 1)) : I("", !0),
        v("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, f(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, Ib),
        t.value.previous === h.id ? (u(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[1] || (c[1] = (p) => o("/rollback"))
        }, f(e.t("بازگشت به این نسخه", "Restore this version")), 9, Pb)) : t.value.active !== h.id ? (u(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (p) => o("/" + h.id + "/activate")
        }, f(e.t("فعال‌سازی", "Activate")), 9, Tb)) : I("", !0)
      ]))), 128)) : l.value ? I("", !0) : (u(), m("button", {
        key: 1,
        onClick: c[2] || (c[2] = (h) => o())
      }, f(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), Ab = (e) => {
  const t = P(!1);
  return () => ge("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ge("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ge(Ub, { t: e }) : null
  ]);
}, Eb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ab
}, Symbol.toStringTag, { value: "Module" })), Ob = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": lp, "./pages/cities.ts": up, "./pages/connections.ts": dp, "./pages/content.ts": Vy, "./pages/coupons.ts": Py, "./pages/customers.ts": Uy, "./pages/inventory.ts": Ey, "./pages/invoices.ts": Ry, "./pages/library.ts": Ny, "./pages/licenses.ts": qy, "./pages/locations.ts": Ly, "./pages/messages.ts": By, "./pages/navigation.ts": Hy, "./pages/orders.ts": Ky, "./pages/payments.ts": Gy, "./pages/popular.ts": Yy, "./pages/products.ts": tg, "./pages/provinces.ts": ag, "./pages/ratings.ts": yg, "./pages/referrals.ts": bg, "./pages/reviews.ts": Cg, "./pages/support.ts": Sg, "./pages/taxonomy.ts": tb, "./pages/team.ts": ab, "./pages/themes.ts": Eb });
function Rb(e, t) {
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
    const r = Ob["./pages/" + d + ".ts"];
    if (!r) continue;
    const c = r.placement === "after" ? i : n, h = a[d];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? c.push(kt(h[0], d, h[1], h[2], h[3])(t)) : c.push(r.default(t));
  }
  return { before: n, after: i };
}
const Mb = { class: "dash-title" }, Nb = {
  key: 0,
  href: "#orders"
}, jb = { key: 0 }, qb = { class: "metrics" }, Db = ["href"], Lb = { class: "plots" }, Fb = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, Bb = ["points"], zb = ["cx", "cy"], Hb = { class: "ring" }, Wb = { viewBox: "0 0 100 100" }, Kb = ["stroke-dasharray"], Jb = { class: "key" }, Gb = { class: "latest" }, Xb = { href: "#orders" }, Yb = { key: 1 }, Qb = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = P(), a = P(!1), n = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (g) => n.format(g / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), d = ne(() => {
      var g;
      return ((g = l.value) == null ? void 0 : g.items) || [];
    }), r = ne(() => d.value.filter((g) => g.closed).length), c = ne(() => [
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
    ]), h = ne(() => {
      const g = d.value.slice().reverse().map((C) => C.netPrice ?? C.price), b = Math.max(1, ...g);
      return g.map((C, S) => [
        g.length === 1 ? 300 : 10 + 580 * S / (g.length - 1),
        140 - 125 * C / b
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
    }), (g, b) => (u(), m(L, null, [
      v("div", Mb, [
        v("div", null, [
          v("h1", null, f(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          v("small", null, f(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + f(H(t)), 1)
        ]),
        e.pages.has("orders") ? (u(), m("a", Nb, f(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : I("", !0)
      ]),
      a.value ? (u(), m("p", jb, [
        X(f(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        v("button", { onClick: p }, f(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (u(), m(L, { key: 1 }, [
        v("div", qb, [
          (u(!0), m(L, null, ue(c.value, ([C, S, w]) => (u(), m("article", { key: C }, [
            (u(), m("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + C
              }, null, 8, Db)
            ])),
            X(f(S), 1),
            v("strong", null, f(w), 1)
          ]))), 128))
        ]),
        d.value.length ? (u(), m(L, { key: 0 }, [
          v("div", Lb, [
            v("article", null, [
              v("h2", null, f(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              v("small", null, f(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (u(), m("svg", Fb, [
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
                }, null, 8, Bb),
                (u(!0), m(L, null, ue(h.value, ([C, S]) => (u(), m("circle", {
                  key: C,
                  cx: C,
                  cy: S,
                  r: "5",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, zb))), 128))
              ]))
            ]),
            v("article", null, [
              v("h2", null, f(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              v("div", Hb, [
                (u(), m("svg", Wb, [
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
                  }, null, 8, Kb)
                ])),
                v("b", null, f(H(n).format(d.value.length)), 1)
              ]),
              v("div", Jb, f(e.t("باز", "Open")) + " " + f(H(n).format(d.value.length - r.value)) + " · " + f(e.t("بسته", "Closed")) + " " + f(H(n).format(r.value)), 1)
            ])
          ]),
          v("article", Gb, [
            v("h2", null, f(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (u(!0), m(L, null, ue([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (C) => (u(), m("th", { key: C }, f(C), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (u(!0), m(L, null, ue(d.value.slice(0, 6), (C) => (u(), m("tr", {
                  key: C.id
                }, [
                  v("td", null, [
                    v("a", Xb, [
                      v("bdi", null, f(C.number || C.id.slice(0, 8)), 1)
                    ])
                  ]),
                  v("td", null, f(H(o).format(new Date(C.date))), 1),
                  v("td", null, f(s(C.netPrice ?? C.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: at({ closed: C.closed })
                    }, f(C.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (u(), m("article", Yb, f(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : I("", !0)
    ], 64));
  }
}, { mode: di, unit: Zb, name: _b } = document.body.dataset, ml = di === "setup", xt = di === "admin", El = P(document.documentElement.lang), Se = (e, t) => El.value === "fa" ? e : t, Ql = P(""), Fa = P(!1), ci = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), hl = P([ci()]), Ba = P(Zb || "IRT");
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
function e1(e) {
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
const t1 = () => Ba.value === "IRT" ? Se("تومان", "Toman") : Se("ریال", "Rial"), Cl = document.querySelector("#workspace-search");
var ls, as;
const pl = new Set((as = (ls = document.getElementById("app")) == null ? void 0 : ls.dataset.pages) == null ? void 0 : as.trim().split(/\s+/));
var ns, is;
const za = ((is = (ns = document.getElementById("app")) == null ? void 0 : ns.dataset.grants) == null ? void 0 : is.split(" ")) || [], l1 = za.includes("owner") || za.includes("catalog.write");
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
  const e = Rb(pl, Se);
  return () => [...e.before.map((t) => t()), xt && (!pl.has("products") || !l1) ? null : ge("form", { id: xt ? "products-new" : void 0, class: xt ? "create-product" : "access-form", onSubmit: e1 }, [
    ge("small", ml ? "CARVANAK   /   01" : _b),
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
        ge("div", { class: "pair" }, [Ht(Se("قیمت", "Price") + " (" + t1() + ")", "price" + l, "number", { min: 1 }), Ht(Se("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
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
    g.close(), C.matches ? (s.prepend(b), g.append(i), p.prepend(S)) : (S.remove(), w.after(i), p.prepend(b)), b.setAttribute("aria-expanded", String(!C.matches && !document.body.classList.contains("nav-small")));
  }, t = function(F, G, D) {
    F.title = D, F.setAttribute("aria-label", D), F.classList.add("head-icon"), F.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + G + '"/></svg>';
  }, l = function(F) {
    document.body.classList.toggle("dark", F), q.setAttribute("aria-pressed", String(F)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((G) => {
      const D = new URL(G.src);
      D.searchParams.set("mode", F ? "dark" : "light"), G.src = D.href;
    }), q.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (F ? "sun" : "moon") + '"/></svg>';
  }, a = function(F, G) {
    const D = document.createElement("a");
    D.href = G, D.textContent = F, me.append(D);
  }, n = function() {
    const F = location.hash.slice(1), G = pe && /^reference-[a-z]+$/.test(F) ? F.slice(10) : "", D = G ? "reference" : ["ratings", "reviews"].includes(F.split("?")[0]) ? F.split("?")[0] : F.startsWith("products-edit-") ? "products" : F, O = [...K.children].find((V) => V.id === D && D);
    for (const V of K.children) V.classList.toggle("current-page", V === O);
    document.body.classList.toggle("focused", !!O), me.replaceChildren(), oe.replaceChildren();
    const Y = D === "products-new" ? "products" : D, k = [...i.querySelectorAll("a")].find((V) => V.hash === "#" + Y), T = k == null ? void 0 : k.dataset.module;
    if (O && (a(Se("پیشخوان", "Overview"), "#overview"), k && a(k.textContent || "", k.hash), pe && T && (a("Scalar", "#reference-" + T), a("OpenAPI", "/admin/docs/" + T + "/openapi.json")), D === "registry" && B(), G)) {
      a(Se("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + G + "/openapi.json");
      const V = document.createElement("iframe");
      V.title = "Scalar · " + G, V.src = "/admin/docs/" + G + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), oe.append(V);
    }
    window.scrollTo(0, 0), h(O ? "#" + Y : "#overview");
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
  const C = matchMedia("(max-width:1050px)"), S = document.createElement("button");
  S.innerHTML = b.innerHTML, S.setAttribute("aria-label", Se("بستن منو", "Close menu")), S.onclick = () => g.close(), g.append(S);
  const w = document.createComment("workspace");
  i.before(w), document.body.append(g), s.querySelector(".brand").replaceWith(b), e(), C.addEventListener("change", e), b.onclick = () => {
    C.matches ? (g.showModal(), b.setAttribute("aria-expanded", "true")) : b.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, g.onclose = () => {
    C.matches && b.setAttribute("aria-expanded", "false");
  }, g.onclick = (F) => {
    F.target === g && g.close();
  }, Cl.addEventListener("input", () => {
    C.matches && Cl.value && !g.open && (g.showModal(), b.setAttribute("aria-expanded", "true"), g.prepend(Cl.closest(".admin-search")), Cl.focus());
  }), g.addEventListener("close", () => {
    g.querySelector(".admin-search") && s.prepend(Cl.closest(".admin-search"));
  });
  for (const F of i.querySelectorAll("a"))
    F.setAttribute("aria-label", ((os = F.textContent) == null ? void 0 : os.trim()) || ""), F.addEventListener("click", () => {
      g.close(), location.hash === F.hash && qn();
    });
  const U = document.createElement("button");
  U.className = "sign-out", U.textContent = Se("خروج", "Sign out"), U.onclick = async () => {
    U.disabled = !0, await jn("/logout", {}), U.disabled = !1;
  }, t(U, "log-out", U.textContent);
  const R = s.querySelector('a[href="/"]:not(.brand)');
  if (R && t(R, "globe", R.textContent), pl.has("messages")) {
    const F = document.createElement("a");
    F.href = "#messages", t(F, "bell", Se("اعلان‌ها", "Notifications")), s.append(F);
    const G = document.createElement("details");
    G.className = "head-queue";
    const D = document.createElement("summary");
    t(D, "bell", Se("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const O = document.createElement("div");
    O.append(F), F.textContent = Se("مدیریت اعلان‌ها", "Manage notifications"), F.className = "", G.append(D, O), s.append(G);
    const Y = document.createElement("small");
    D.append(Y);
    const k = "/admin/api/me/notices", T = /* @__PURE__ */ new Set(), V = /* @__PURE__ */ new Map(), Z = () => {
      let be = 0;
      for (const { link: je, title: Ke, keys: Re } of V.values()) {
        const Pe = Re.filter((Fe) => !T.has(Fe)).length;
        be += Pe, je.classList.toggle("pending", Pe > 0), je.textContent = Ke + " · " + Re.length.toLocaleString(El.value) + (Pe ? " · " + Pe.toLocaleString(El.value) + Se(" جدید", " new") : Re.length ? Se(" · خوانده شده", " · Read") : "");
      }
      Y.hidden = !be, Y.textContent = be.toLocaleString(El.value), D.setAttribute("aria-label", Se("اعلان‌های خوانده‌نشده ", "Unread notifications ") + Y.textContent);
    };
    Z(), fetch(k, { cache: "no-store" }).then((be) => be.ok ? be.json() : []).then((be) => {
      for (const je of be) T.add(je);
      Z();
    }).catch(() => {
    });
    for (const [be, je, Ke] of [["reviews", "/checkout/api/moderation", Se("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", Se("امتیازها", "Ratings")]]) {
      if (!pl.has(be)) continue;
      const Re = document.createElement("a");
      Re.href = "#" + be, O.append(Re);
      const Pe = { link: Re, title: Ke, keys: [] };
      V.set(be, Pe);
      let Fe = 0;
      async function et() {
        const _ = ++Fe, ae = await fetch(je, { cache: "no-store" });
        if (!ae.ok) return;
        const $ = await ae.json();
        _ === Fe && (Pe.keys = ($.reviews || $).map((A) => be + "/" + A.id), Z());
      }
      Re.onclick = async () => {
        const _ = Pe.keys.filter((ae) => !T.has(ae));
        if (_.length)
          try {
            (await fetch(k, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: _ }) })).ok && (_.forEach(($) => T.add($)), Z());
          } catch {
          }
      };
      const ye = () => et().catch(() => {
      });
      ye(), G.addEventListener("toggle", () => {
        G.open && ye();
      }), window.addEventListener(be + "-count", ye);
    }
    O.onclick = () => G.open = !1, document.addEventListener("pointerdown", (be) => {
      G.contains(be.target) || (G.open = !1);
    }), G.onkeydown = (be) => {
      be.key === "Escape" && (G.open = !1, D.focus());
    };
  }
  U.append(document.createTextNode(Se("خروج", "Sign out"))), i.append(U);
  const x = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const F of i.querySelectorAll("a")) {
    const G = F.hash.slice(1);
    F.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (x[G] || "layers") + '"/></svg>');
  }
  const M = document.querySelector(".admin-search");
  M.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), C.matches ? b.after(M) : s.prepend(M);
  const q = document.createElement("button");
  q.type = "button", q.setAttribute("aria-label", Se("تغییر روشنایی", "Toggle theme")), q.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(q), na(Qb, { pages: pl, t: Se }).mount("#overview"), document.addEventListener("click", async (F) => {
    const G = F.target.closest('a[href$="/openapi.json"]');
    if (!(!G || !G.href.startsWith(location.origin + "/admin/docs/"))) {
      F.preventDefault();
      try {
        await navigator.clipboard.writeText(G.href), G.dataset.copied = "true", setTimeout(() => delete G.dataset.copied, 2e3);
      } catch {
        window.prompt(Se("کپی نشانی", "Copy address"), G.href);
      }
    }
  });
  const K = document.getElementById("app"), z = document.createElement("section");
  z.className = "module-index", z.id = "registry";
  const oe = document.createElement("section");
  oe.id = "reference";
  const me = document.createElement("nav");
  me.className = "page-tools";
  const pe = za.includes("owner");
  pe && K.append(z, oe), K.before(me), z.addEventListener("click", (F) => {
    const G = F.target.closest("a");
    G && /^[/]admin[/]docs[/][a-z]+$/.test(G.pathname) && !F.ctrlKey && !F.metaKey && (F.preventDefault(), location.hash = "reference-" + G.pathname.split("/").pop());
  });
  async function B() {
    if (!z.hasChildNodes()) {
      z.textContent = Se("در حال دریافت…", "Loading…");
      try {
        const F = await fetch("/admin/modules");
        if (!F.ok) throw Error();
        const G = new DOMParser().parseFromString(await F.text(), "text/html").querySelector(".module-index");
        if (!G) throw Error();
        Oo(z, G);
      } catch {
        z.textContent = Se("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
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
