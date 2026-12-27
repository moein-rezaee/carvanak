function Ro() {
  const e = document.createElement("div");
  e.className = "admin-hint", e.setAttribute("aria-hidden", "true"), e.hidden = !0, document.body.append(e);
  let t = null, l;
  function a() {
    clearTimeout(l), e.hidden = !0, t != null && t.dataset.hintTitle && (t.title = t.dataset.hintTitle, delete t.dataset.hintTitle), t = null;
  }
  function n(i) {
    var u;
    const s = (u = i.target) == null ? void 0 : u.closest("button[aria-label],a[aria-label],summary[aria-label],.workbar a[title]");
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
const We = {}, xl = [], jt = () => {
}, us = () => !1, za = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), qn = (e) => e.startsWith("onUpdate:"), ct = Object.assign, Ln = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, Mo = Object.prototype.hasOwnProperty, Je = (e, t) => Mo.call(e, t), Ie = Array.isArray, Vl = (e) => na(e) === "[object Map]", Ml = (e) => na(e) === "[object Set]", fi = (e) => na(e) === "[object Date]", Ue = (e) => typeof e == "function", at = (e) => typeof e == "string", Ot = (e) => typeof e == "symbol", Xe = (e) => e !== null && typeof e == "object", rs = (e) => (Xe(e) || Ue(e)) && Ue(e.then) && Ue(e.catch), ds = Object.prototype.toString, na = (e) => ds.call(e), No = (e) => na(e).slice(8, -1), cs = (e) => na(e) === "[object Object]", Fn = (e) => at(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, zl = /* @__PURE__ */ Dn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ha = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, jo = /-\w/g, Tt = Ha(
  (e) => e.replace(jo, (t) => t.slice(1).toUpperCase())
), Do = /\B([A-Z])/g, _t = Ha(
  (e) => e.replace(Do, "-$1").toLowerCase()
), Wa = Ha((e) => e.charAt(0).toUpperCase() + e.slice(1)), ln = Ha(
  (e) => e ? `on${Wa(e)}` : ""
), Ct = (e, t) => !Object.is(e, t), pa = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, fs = (e, t, l, a = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: a,
    value: l
  });
}, $a = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let vi;
const Ka = () => vi || (vi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function al(e) {
  if (Ie(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const a = e[l], n = at(a) ? Bo(a) : al(a);
      if (n)
        for (const i in n)
          t[i] = n[i];
    }
    return t;
  } else if (at(e) || Xe(e))
    return e;
}
const qo = /;(?![^(]*\))/g, Lo = /:([^]+)/, Fo = /\/\*[^]*?\*\//g;
function Bo(e) {
  const t = {};
  return e.replace(Fo, "").split(qo).forEach((l) => {
    if (l) {
      const a = l.split(Lo);
      a.length > 1 && (t[a[0].trim()] = a[1].trim());
    }
  }), t;
}
function lt(e) {
  let t = "";
  if (at(e))
    t = e;
  else if (Ie(e))
    for (let l = 0; l < e.length; l++) {
      const a = lt(e[l]);
      a && (t += a + " ");
    }
  else if (Xe(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const zo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Ho = /* @__PURE__ */ Dn(zo);
function vs(e) {
  return !!e || e === "";
}
function Wo(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let a = 0; l && a < e.length; a++)
    l = gl(e[a], t[a]);
  return l;
}
function gl(e, t) {
  if (e === t) return !0;
  let l = fi(e), a = fi(t);
  if (l || a)
    return l && a ? e.getTime() === t.getTime() : !1;
  if (l = Ot(e), a = Ot(t), l || a)
    return e === t;
  if (l = Ie(e), a = Ie(t), l || a)
    return l && a ? Wo(e, t) : !1;
  if (l = Xe(e), a = Xe(t), l || a) {
    if (!l || !a)
      return !1;
    const n = Object.keys(e).length, i = Object.keys(t).length;
    if (n !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), d = t.hasOwnProperty(s);
      if (o && !d || !o && d || !gl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Bn(e, t) {
  return e.findIndex((l) => gl(l, t));
}
const ms = (e) => !!(e && e.__v_isRef === !0), f = (e) => at(e) ? e : e == null ? "" : Ie(e) || Xe(e) && (e.toString === ds || !Ue(e.toString)) ? ms(e) ? f(e.value) : JSON.stringify(e, hs, 2) : String(e), hs = (e, t) => ms(t) ? hs(e, t.value) : Vl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [a, n], i) => (l[an(a, i) + " =>"] = n, l),
    {}
  )
} : Ml(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => an(l))
} : Ot(t) ? an(t) : Xe(t) && !Ie(t) && !cs(t) ? String(t) : t, an = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Ot(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let wt;
class Ko {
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
function Jo() {
  return wt;
}
let Ye;
const nn = /* @__PURE__ */ new WeakSet();
class ps {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, wt && wt.active && wt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, nn.has(this) && (nn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || gs(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, mi(this), bs(this);
    const t = Ye, l = Et;
    Ye = this, Et = !0;
    try {
      return this.fn();
    } finally {
      ks(this), Ye = t, Et = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Wn(t);
      this.deps = this.depsTail = void 0, mi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? nn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    gn(this) && this.run();
  }
  get dirty() {
    return gn(this);
  }
}
let ys = 0, Hl, Wl;
function gs(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Wl, Wl = e;
    return;
  }
  e.next = Hl, Hl = e;
}
function zn() {
  ys++;
}
function Hn() {
  if (--ys > 0)
    return;
  if (Wl) {
    let t = Wl;
    for (Wl = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; Hl; ) {
    let t = Hl;
    for (Hl = void 0; t; ) {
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
function bs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ks(e) {
  let t, l = e.depsTail, a = l;
  for (; a; ) {
    const n = a.prevDep;
    a.version === -1 ? (a === l && (l = n), Wn(a), Go(a)) : t = a, a.dep.activeLink = a.prevActiveLink, a.prevActiveLink = void 0, a = n;
  }
  e.deps = t, e.depsTail = l;
}
function gn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ws(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ws(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ql) || (e.globalVersion = Ql, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !gn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = Ye, a = Et;
  Ye = e, Et = !0;
  try {
    bs(e);
    const n = e.fn(e._value);
    (t.version === 0 || Ct(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
  } catch (n) {
    throw t.version++, n;
  } finally {
    Ye = l, Et = a, ks(e), e.flags &= -3;
  }
}
function Wn(e, t = !1) {
  const { dep: l, prevSub: a, nextSub: n } = e;
  if (a && (a.nextSub = n, e.prevSub = void 0), n && (n.prevSub = a, e.nextSub = void 0), l.subs === e && (l.subs = a, !a && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Wn(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function Go(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let Et = !0;
const Cs = [];
function Gt() {
  Cs.push(Et), Et = !1;
}
function Xt() {
  const e = Cs.pop();
  Et = e === void 0 ? !0 : e;
}
function mi(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = Ye;
    Ye = void 0;
    try {
      t();
    } finally {
      Ye = l;
    }
  }
}
let Ql = 0;
class Xo {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Ja {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ye || !Et || Ye === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== Ye)
      l = this.activeLink = new Xo(Ye, this), Ye.deps ? (l.prevDep = Ye.depsTail, Ye.depsTail.nextDep = l, Ye.depsTail = l) : Ye.deps = Ye.depsTail = l, $s(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const a = l.nextDep;
      a.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = a), l.prevDep = Ye.depsTail, l.nextDep = void 0, Ye.depsTail.nextDep = l, Ye.depsTail = l, Ye.deps === l && (Ye.deps = a);
    }
    return l;
  }
  trigger(t) {
    this.version++, Ql++, this.notify(t);
  }
  notify(t) {
    zn();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Hn();
    }
  }
}
function $s(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let a = t.deps; a; a = a.nextDep)
        $s(a);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const bn = /* @__PURE__ */ new WeakMap(), pl = Symbol(
  ""
), kn = Symbol(
  ""
), Zl = Symbol(
  ""
);
function mt(e, t, l) {
  if (Et && Ye) {
    let a = bn.get(e);
    a || bn.set(e, a = /* @__PURE__ */ new Map());
    let n = a.get(l);
    n || (a.set(l, n = new Ja()), n.map = a, n.key = l), n.track();
  }
}
function Wt(e, t, l, a, n, i) {
  const s = bn.get(e);
  if (!s) {
    Ql++;
    return;
  }
  const o = (d) => {
    d && d.trigger();
  };
  if (zn(), t === "clear")
    s.forEach(o);
  else {
    const d = Ie(e), u = d && Fn(l);
    if (d && l === "length") {
      const c = Number(a);
      s.forEach((h, p) => {
        (p === "length" || p === Zl || !Ot(p) && p >= c) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), u && o(s.get(Zl)), t) {
        case "add":
          d ? u && o(s.get("length")) : (o(s.get(pl)), Vl(e) && o(s.get(kn)));
          break;
        case "delete":
          d || (o(s.get(pl)), Vl(e) && o(s.get(kn)));
          break;
        case "set":
          Vl(e) && o(s.get(pl));
          break;
      }
  }
  Hn();
}
function kl(e) {
  const t = Ke(e);
  return t === e ? t : (mt(t, "iterate", Zl), Ut(e) ? t : t.map(ut));
}
function Ga(e) {
  return mt(e = Ke(e), "iterate", Zl), e;
}
const Yo = {
  __proto__: null,
  [Symbol.iterator]() {
    return sn(this, Symbol.iterator, ut);
  },
  concat(...e) {
    return kl(this).concat(
      ...e.map((t) => Ie(t) ? kl(t) : t)
    );
  },
  entries() {
    return sn(this, "entries", (e) => (e[1] = ut(e[1]), e));
  },
  every(e, t) {
    return Bt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Bt(this, "filter", e, t, (l) => l.map(ut), arguments);
  },
  find(e, t) {
    return Bt(this, "find", e, t, ut, arguments);
  },
  findIndex(e, t) {
    return Bt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Bt(this, "findLast", e, t, ut, arguments);
  },
  findLastIndex(e, t) {
    return Bt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Bt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return on(this, "includes", e);
  },
  indexOf(...e) {
    return on(this, "indexOf", e);
  },
  join(e) {
    return kl(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return on(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Bt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ql(this, "pop");
  },
  push(...e) {
    return ql(this, "push", e);
  },
  reduce(e, ...t) {
    return hi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return hi(this, "reduceRight", e, t);
  },
  shift() {
    return ql(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Bt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ql(this, "splice", e);
  },
  toReversed() {
    return kl(this).toReversed();
  },
  toSorted(e) {
    return kl(this).toSorted(e);
  },
  toSpliced(...e) {
    return kl(this).toSpliced(...e);
  },
  unshift(...e) {
    return ql(this, "unshift", e);
  },
  values() {
    return sn(this, "values", ut);
  }
};
function sn(e, t, l) {
  const a = Ga(e), n = a[t]();
  return a !== e && !Ut(e) && (n._next = n.next, n.next = () => {
    const i = n._next();
    return i.done || (i.value = l(i.value)), i;
  }), n;
}
const Qo = Array.prototype;
function Bt(e, t, l, a, n, i) {
  const s = Ga(e), o = s !== e && !Ut(e), d = s[t];
  if (d !== Qo[t]) {
    const h = d.apply(e, i);
    return o ? ut(h) : h;
  }
  let u = l;
  s !== e && (o ? u = function(h, p) {
    return l.call(this, ut(h), p, e);
  } : l.length > 2 && (u = function(h, p) {
    return l.call(this, h, p, e);
  }));
  const c = d.call(s, u, a);
  return o && n ? n(c) : c;
}
function hi(e, t, l, a) {
  const n = Ga(e);
  let i = l;
  return n !== e && (Ut(e) ? l.length > 3 && (i = function(s, o, d) {
    return l.call(this, s, o, d, e);
  }) : i = function(s, o, d) {
    return l.call(this, s, ut(o), d, e);
  }), n[t](i, ...a);
}
function on(e, t, l) {
  const a = Ke(e);
  mt(a, "iterate", Zl);
  const n = a[t](...l);
  return (n === -1 || n === !1) && Xn(l[0]) ? (l[0] = Ke(l[0]), a[t](...l)) : n;
}
function ql(e, t, l = []) {
  Gt(), zn();
  const a = Ke(e)[t].apply(e, l);
  return Hn(), Xt(), a;
}
const Zo = /* @__PURE__ */ Dn("__proto__,__v_isRef,__isVue"), Ss = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ot)
);
function _o(e) {
  Ot(e) || (e = String(e));
  const t = Ke(this);
  return mt(t, "has", e), t.hasOwnProperty(e);
}
class xs {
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
      return a === (n ? i ? ru : Ts : i ? Ps : Is).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(a) ? t : void 0;
    const s = Ie(t);
    if (!n) {
      let d;
      if (s && (d = Yo[l]))
        return d;
      if (l === "hasOwnProperty")
        return _o;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      dt(t) ? t : a
    );
    if ((Ot(l) ? Ss.has(l) : Zo(l)) || (n || mt(t, "get", l), i))
      return o;
    if (dt(o)) {
      const d = s && Fn(l) ? o : o.value;
      return n && Xe(d) ? Cn(d) : d;
    }
    return Xe(o) ? n ? Cn(o) : Jn(o) : o;
  }
}
class Vs extends xs {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, a, n) {
    let i = t[l];
    if (!this._isShallow) {
      const d = ol(i);
      if (!Ut(a) && !ol(a) && (i = Ke(i), a = Ke(a)), !Ie(t) && dt(i) && !dt(a))
        return d || (i.value = a), !0;
    }
    const s = Ie(t) && Fn(l) ? Number(l) < t.length : Je(t, l), o = Reflect.set(
      t,
      l,
      a,
      dt(t) ? t : n
    );
    return t === Ke(n) && (s ? Ct(a, i) && Wt(t, "set", l, a) : Wt(t, "add", l, a)), o;
  }
  deleteProperty(t, l) {
    const a = Je(t, l);
    t[l];
    const n = Reflect.deleteProperty(t, l);
    return n && a && Wt(t, "delete", l, void 0), n;
  }
  has(t, l) {
    const a = Reflect.has(t, l);
    return (!Ot(l) || !Ss.has(l)) && mt(t, "has", l), a;
  }
  ownKeys(t) {
    return mt(
      t,
      "iterate",
      Ie(t) ? "length" : pl
    ), Reflect.ownKeys(t);
  }
}
class eu extends xs {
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
const tu = /* @__PURE__ */ new Vs(), lu = /* @__PURE__ */ new eu(), au = /* @__PURE__ */ new Vs(!0);
const wn = (e) => e, ra = (e) => Reflect.getPrototypeOf(e);
function nu(e, t, l) {
  return function(...a) {
    const n = this.__v_raw, i = Ke(n), s = Vl(i), o = e === "entries" || e === Symbol.iterator && s, d = e === "keys" && s, u = n[e](...a), c = l ? wn : t ? Sa : ut;
    return !t && mt(
      i,
      "iterate",
      d ? kn : pl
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
function da(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function iu(e, t) {
  const l = {
    get(n) {
      const i = this.__v_raw, s = Ke(i), o = Ke(n);
      e || (Ct(n, o) && mt(s, "get", n), mt(s, "get", o));
      const { has: d } = ra(s), u = t ? wn : e ? Sa : ut;
      if (d.call(s, n))
        return u(i.get(n));
      if (d.call(s, o))
        return u(i.get(o));
      i !== s && i.get(n);
    },
    get size() {
      const n = this.__v_raw;
      return !e && mt(Ke(n), "iterate", pl), n.size;
    },
    has(n) {
      const i = this.__v_raw, s = Ke(i), o = Ke(n);
      return e || (Ct(n, o) && mt(s, "has", n), mt(s, "has", o)), n === o ? i.has(n) : i.has(n) || i.has(o);
    },
    forEach(n, i) {
      const s = this, o = s.__v_raw, d = Ke(o), u = t ? wn : e ? Sa : ut;
      return !e && mt(d, "iterate", pl), o.forEach((c, h) => n.call(i, u(c), u(h), s));
    }
  };
  return ct(
    l,
    e ? {
      add: da("add"),
      set: da("set"),
      delete: da("delete"),
      clear: da("clear")
    } : {
      add(n) {
        !t && !Ut(n) && !ol(n) && (n = Ke(n));
        const i = Ke(this);
        return ra(i).has.call(i, n) || (i.add(n), Wt(i, "add", n, n)), this;
      },
      set(n, i) {
        !t && !Ut(i) && !ol(i) && (i = Ke(i));
        const s = Ke(this), { has: o, get: d } = ra(s);
        let u = o.call(s, n);
        u || (n = Ke(n), u = o.call(s, n));
        const c = d.call(s, n);
        return s.set(n, i), u ? Ct(i, c) && Wt(s, "set", n, i) : Wt(s, "add", n, i), this;
      },
      delete(n) {
        const i = Ke(this), { has: s, get: o } = ra(i);
        let d = s.call(i, n);
        d || (n = Ke(n), d = s.call(i, n)), o && o.call(i, n);
        const u = i.delete(n);
        return d && Wt(i, "delete", n, void 0), u;
      },
      clear() {
        const n = Ke(this), i = n.size !== 0, s = n.clear();
        return i && Wt(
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
    l[n] = nu(n, e, t);
  }), l;
}
function Kn(e, t) {
  const l = iu(e, t);
  return (a, n, i) => n === "__v_isReactive" ? !e : n === "__v_isReadonly" ? e : n === "__v_raw" ? a : Reflect.get(
    Je(l, n) && n in a ? l : a,
    n,
    i
  );
}
const su = {
  get: /* @__PURE__ */ Kn(!1, !1)
}, ou = {
  get: /* @__PURE__ */ Kn(!1, !0)
}, uu = {
  get: /* @__PURE__ */ Kn(!0, !1)
};
const Is = /* @__PURE__ */ new WeakMap(), Ps = /* @__PURE__ */ new WeakMap(), Ts = /* @__PURE__ */ new WeakMap(), ru = /* @__PURE__ */ new WeakMap();
function du(e) {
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
function cu(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : du(No(e));
}
function Jn(e) {
  return ol(e) ? e : Gn(
    e,
    !1,
    tu,
    su,
    Is
  );
}
function fu(e) {
  return Gn(
    e,
    !1,
    au,
    ou,
    Ps
  );
}
function Cn(e) {
  return Gn(
    e,
    !0,
    lu,
    uu,
    Ts
  );
}
function Gn(e, t, l, a, n) {
  if (!Xe(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = cu(e);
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
function Il(e) {
  return ol(e) ? Il(e.__v_raw) : !!(e && e.__v_isReactive);
}
function ol(e) {
  return !!(e && e.__v_isReadonly);
}
function Ut(e) {
  return !!(e && e.__v_isShallow);
}
function Xn(e) {
  return e ? !!e.__v_raw : !1;
}
function Ke(e) {
  const t = e && e.__v_raw;
  return t ? Ke(t) : e;
}
function vu(e) {
  return !Je(e, "__v_skip") && Object.isExtensible(e) && fs(e, "__v_skip", !0), e;
}
const ut = (e) => Xe(e) ? Jn(e) : e, Sa = (e) => Xe(e) ? Cn(e) : e;
function dt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function P(e) {
  return Us(e, !1);
}
function $l(e) {
  return Us(e, !0);
}
function Us(e, t) {
  return dt(e) ? e : new mu(e, t);
}
class mu {
  constructor(t, l) {
    this.dep = new Ja(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Ke(t), this._value = l ? t : ut(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, a = this.__v_isShallow || Ut(t) || ol(t);
    t = a ? t : Ke(t), Ct(t, l) && (this._rawValue = t, this._value = a ? t : ut(t), this.dep.trigger());
  }
}
function H(e) {
  return dt(e) ? e.value : e;
}
const hu = {
  get: (e, t, l) => t === "__v_raw" ? e : H(Reflect.get(e, t, l)),
  set: (e, t, l, a) => {
    const n = e[t];
    return dt(n) && !dt(l) ? (n.value = l, !0) : Reflect.set(e, t, l, a);
  }
};
function As(e) {
  return Il(e) ? e : new Proxy(e, hu);
}
class pu {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new Ja(), { get: a, set: n } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = a, this._set = n;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function yu(e) {
  return new pu(e);
}
class gu {
  constructor(t, l, a) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new Ja(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ql - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = a;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ye !== this)
      return gs(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ws(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function bu(e, t, l = !1) {
  let a, n;
  return Ue(e) ? a = e : (a = e.get, n = e.set), new gu(a, n, l);
}
const ca = {}, xa = /* @__PURE__ */ new WeakMap();
let fl;
function ku(e, t = !1, l = fl) {
  if (l) {
    let a = xa.get(l);
    a || xa.set(l, a = []), a.push(e);
  }
}
function wu(e, t, l = We) {
  const { immediate: a, deep: n, once: i, scheduler: s, augmentJob: o, call: d } = l, u = (x) => n ? x : Ut(x) || n === !1 || n === 0 ? Kt(x, 1) : Kt(x);
  let c, h, p, g, b = !1, w = !1;
  if (dt(e) ? (h = () => e.value, b = Ut(e)) : Il(e) ? (h = () => u(e), b = !0) : Ie(e) ? (w = !0, b = e.some((x) => Il(x) || Ut(x)), h = () => e.map((x) => {
    if (dt(x))
      return x.value;
    if (Il(x))
      return u(x);
    if (Ue(x))
      return d ? d(x, 2) : x();
  })) : Ue(e) ? t ? h = d ? () => d(e, 2) : e : h = () => {
    if (p) {
      Gt();
      try {
        p();
      } finally {
        Xt();
      }
    }
    const x = fl;
    fl = c;
    try {
      return d ? d(e, 3, [g]) : e(g);
    } finally {
      fl = x;
    }
  } : h = jt, t && n) {
    const x = h, N = n === !0 ? 1 / 0 : n;
    h = () => Kt(x(), N);
  }
  const S = Jo(), k = () => {
    c.stop(), S && S.active && Ln(S.effects, c);
  };
  if (i && t) {
    const x = t;
    t = (...N) => {
      x(...N), k();
    };
  }
  let T = w ? new Array(e.length).fill(ca) : ca;
  const M = (x) => {
    if (!(!(c.flags & 1) || !c.dirty && !x))
      if (t) {
        const N = c.run();
        if (n || b || (w ? N.some((L, W) => Ct(L, T[W])) : Ct(N, T))) {
          p && p();
          const L = fl;
          fl = c;
          try {
            const W = [
              N,
              // pass undefined as the old value when it's changed for the first time
              T === ca ? void 0 : w && T[0] === ca ? [] : T,
              g
            ];
            T = N, d ? d(t, 3, W) : (
              // @ts-expect-error
              t(...W)
            );
          } finally {
            fl = L;
          }
        }
      } else
        c.run();
  };
  return o && o(M), c = new ps(h), c.scheduler = s ? () => s(M, !1) : M, g = (x) => ku(x, !1, c), p = c.onStop = () => {
    const x = xa.get(c);
    if (x) {
      if (d)
        d(x, 4);
      else
        for (const N of x) N();
      xa.delete(c);
    }
  }, t ? a ? M(!0) : T = c.run() : s ? s(M.bind(null, !0), !0) : c.run(), k.pause = c.pause.bind(c), k.resume = c.resume.bind(c), k.stop = k, k;
}
function Kt(e, t = 1 / 0, l) {
  if (t <= 0 || !Xe(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, dt(e))
    Kt(e.value, t, l);
  else if (Ie(e))
    for (let a = 0; a < e.length; a++)
      Kt(e[a], t, l);
  else if (Ml(e) || Vl(e))
    e.forEach((a) => {
      Kt(a, t, l);
    });
  else if (cs(e)) {
    for (const a in e)
      Kt(e[a], t, l);
    for (const a of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, a) && Kt(e[a], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function ia(e, t, l, a) {
  try {
    return a ? e(...a) : e();
  } catch (n) {
    Xa(n, t, l);
  }
}
function qt(e, t, l, a) {
  if (Ue(e)) {
    const n = ia(e, t, l, a);
    return n && rs(n) && n.catch((i) => {
      Xa(i, t, l);
    }), n;
  }
  if (Ie(e)) {
    const n = [];
    for (let i = 0; i < e.length; i++)
      n.push(qt(e[i], t, l, a));
    return n;
  }
}
function Xa(e, t, l, a = !0) {
  const n = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || We;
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
      Gt(), ia(i, null, 10, [
        e,
        d,
        u
      ]), Xt();
      return;
    }
  }
  Cu(e, l, n, a, s);
}
function Cu(e, t, l, a = !0, n = !1) {
  if (n)
    throw e;
  console.error(e);
}
const bt = [];
let Mt = -1;
const Pl = [];
let tl = null, Cl = 0;
const Es = /* @__PURE__ */ Promise.resolve();
let Va = null;
function Nl(e) {
  const t = Va || Es;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function $u(e) {
  let t = Mt + 1, l = bt.length;
  for (; t < l; ) {
    const a = t + l >>> 1, n = bt[a], i = _l(n);
    i < e || i === e && n.flags & 2 ? t = a + 1 : l = a;
  }
  return t;
}
function Yn(e) {
  if (!(e.flags & 1)) {
    const t = _l(e), l = bt[bt.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= _l(l) ? bt.push(e) : bt.splice($u(t), 0, e), e.flags |= 1, Os();
  }
}
function Os() {
  Va || (Va = Es.then(Ms));
}
function Su(e) {
  Ie(e) ? Pl.push(...e) : tl && e.id === -1 ? tl.splice(Cl + 1, 0, e) : e.flags & 1 || (Pl.push(e), e.flags |= 1), Os();
}
function pi(e, t, l = Mt + 1) {
  for (; l < bt.length; l++) {
    const a = bt[l];
    if (a && a.flags & 2) {
      if (e && a.id !== e.uid)
        continue;
      bt.splice(l, 1), l--, a.flags & 4 && (a.flags &= -2), a(), a.flags & 4 || (a.flags &= -2);
    }
  }
}
function Rs(e) {
  if (Pl.length) {
    const t = [...new Set(Pl)].sort(
      (l, a) => _l(l) - _l(a)
    );
    if (Pl.length = 0, tl) {
      tl.push(...t);
      return;
    }
    for (tl = t, Cl = 0; Cl < tl.length; Cl++) {
      const l = tl[Cl];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    tl = null, Cl = 0;
  }
}
const _l = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ms(e) {
  try {
    for (Mt = 0; Mt < bt.length; Mt++) {
      const t = bt[Mt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), ia(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Mt < bt.length; Mt++) {
      const t = bt[Mt];
      t && (t.flags &= -2);
    }
    Mt = -1, bt.length = 0, Rs(), Va = null, (bt.length || Pl.length) && Ms();
  }
}
let rt = null, Ns = null;
function Ia(e) {
  const t = rt;
  return rt = e, Ns = e && e.type.__scopeId || null, t;
}
function de(e, t = rt, l) {
  if (!t || e._n)
    return e;
  const a = (...n) => {
    a._d && Aa(-1);
    const i = Ia(t);
    let s;
    try {
      s = e(...n);
    } finally {
      Ia(i), a._d && Aa(1);
    }
    return s;
  };
  return a._n = !0, a._c = !0, a._d = !0, a;
}
function we(e, t) {
  if (rt === null)
    return e;
  const l = _a(rt), a = e.dirs || (e.dirs = []);
  for (let n = 0; n < t.length; n++) {
    let [i, s, o, d = We] = t[n];
    i && (Ue(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Kt(s), a.push({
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
function dl(e, t, l, a) {
  const n = e.dirs, i = t && t.dirs;
  for (let s = 0; s < n.length; s++) {
    const o = n[s];
    i && (o.oldValue = i[s].value);
    let d = o.dir[a];
    d && (Gt(), qt(d, l, 8, [
      e.el,
      o,
      e,
      t
    ]), Xt());
  }
}
const js = Symbol("_vte"), xu = (e) => e.__isTeleport, Kl = (e) => e && (e.disabled || e.disabled === ""), yi = (e) => e && (e.defer || e.defer === ""), gi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, bi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, $n = (e, t) => {
  const l = e && e.to;
  return at(l) ? t ? t(l) : null : l;
}, Ds = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, a, n, i, s, o, d, u) {
    const {
      mc: c,
      pc: h,
      pbc: p,
      o: { insert: g, querySelector: b, createText: w, createComment: S }
    } = u, k = Kl(t.props);
    let { shapeFlag: T, children: M, dynamicChildren: x } = t;
    if (e == null) {
      const N = t.el = w(""), L = t.anchor = w("");
      g(N, l, a), g(L, l, a);
      const W = (ie, fe) => {
        T & 16 && c(
          M,
          ie,
          fe,
          n,
          i,
          s,
          o,
          d
        );
      }, z = () => {
        const ie = t.target = $n(t.props, b), fe = qs(ie, t, w, g);
        ie && (s !== "svg" && gi(ie) ? s = "svg" : s !== "mathml" && bi(ie) && (s = "mathml"), n && n.isCE && (n.ce._teleportTargets || (n.ce._teleportTargets = /* @__PURE__ */ new Set())).add(ie), k || (W(ie, fe), ya(t, !1)));
      };
      k && (W(l, L), ya(t, !0)), yi(t.props) ? (t.el.__isMounted = !1, yt(() => {
        z(), delete t.el.__isMounted;
      }, i)) : z();
    } else {
      if (yi(t.props) && e.el.__isMounted === !1) {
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
            u
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const N = t.anchor = e.anchor, L = t.target = e.target, W = t.targetAnchor = e.targetAnchor, z = Kl(e.props), ie = z ? l : L, fe = z ? N : W;
      if (s === "svg" || gi(L) ? s = "svg" : (s === "mathml" || bi(L)) && (s = "mathml"), x ? (p(
        e.dynamicChildren,
        x,
        ie,
        n,
        i,
        s,
        o
      ), ti(e, t, !0)) : d || h(
        e,
        t,
        ie,
        fe,
        n,
        i,
        s,
        o,
        !1
      ), k)
        z ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : fa(
          t,
          l,
          N,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const pe = t.target = $n(
          t.props,
          b
        );
        pe && fa(
          t,
          pe,
          null,
          u,
          0
        );
      } else z && fa(
        t,
        L,
        W,
        u,
        1
      );
      ya(t, k);
    }
  },
  remove(e, t, l, { um: a, o: { remove: n } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: d,
      targetStart: u,
      targetAnchor: c,
      target: h,
      props: p
    } = e;
    if (h && (n(u), n(c)), i && n(d), s & 16) {
      const g = i || !Kl(p);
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
  move: fa,
  hydrate: Vu
};
function fa(e, t, l, { o: { insert: a }, m: n }, i = 2) {
  i === 0 && a(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: d, children: u, props: c } = e, h = i === 2;
  if (h && a(s, t, l), (!h || Kl(c)) && d & 16)
    for (let p = 0; p < u.length; p++)
      n(
        u[p],
        t,
        l,
        2
      );
  h && a(o, t, l);
}
function Vu(e, t, l, a, n, i, {
  o: { nextSibling: s, parentNode: o, querySelector: d, insert: u, createText: c }
}, h) {
  function p(w, S, k, T) {
    S.anchor = h(
      s(w),
      S,
      o(w),
      l,
      a,
      n,
      i
    ), S.targetStart = k, S.targetAnchor = T;
  }
  const g = t.target = $n(
    t.props,
    d
  ), b = Kl(t.props);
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
        let S = w;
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
        t.targetAnchor || qs(g, t, c, u), h(
          w && s(w),
          t,
          g,
          l,
          a,
          n,
          i
        );
      }
    ya(t, b);
  } else b && t.shapeFlag & 16 && p(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Iu = Ds;
function ya(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let a, n;
    for (t ? (a = e.el, n = e.anchor) : (a = e.targetStart, n = e.targetAnchor); a && a !== n; )
      a.nodeType === 1 && a.setAttribute("data-v-owner", l.uid), a = a.nextSibling;
    l.ut();
  }
}
function qs(e, t, l, a) {
  const n = t.targetStart = l(""), i = t.targetAnchor = l("");
  return n[js] = i, e && (a(n, e), a(i, e)), i;
}
const Pu = Symbol("_leaveCb");
function Qn(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Qn(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function jl(e, t) {
  return Ue(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ct({ name: e.name }, t, { setup: e })
  ) : e;
}
function sa() {
  const e = ni();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Ls(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Pa = /* @__PURE__ */ new WeakMap();
function Jl(e, t, l, a, n = !1) {
  if (Ie(e)) {
    e.forEach(
      (b, w) => Jl(
        b,
        t && (Ie(t) ? t[w] : t),
        l,
        a,
        n
      )
    );
    return;
  }
  if (Tl(a) && !n) {
    a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && Jl(e, t, l, a.component.subTree);
    return;
  }
  const i = a.shapeFlag & 4 ? _a(a.component) : a.el, s = n ? null : i, { i: o, r: d } = e, u = t && t.r, c = o.refs === We ? o.refs = {} : o.refs, h = o.setupState, p = Ke(h), g = h === We ? us : (b) => Je(p, b);
  if (u != null && u !== d) {
    if (ki(t), at(u))
      c[u] = null, g(u) && (h[u] = null);
    else if (dt(u)) {
      u.value = null;
      const b = t;
      b.k && (c[b.k] = null);
    }
  }
  if (Ue(d))
    ia(d, o, 12, [s, c]);
  else {
    const b = at(d), w = dt(d);
    if (b || w) {
      const S = () => {
        if (e.f) {
          const k = b ? g(d) ? h[d] : c[d] : d.value;
          if (n)
            Ie(k) && Ln(k, i);
          else if (Ie(k))
            k.includes(i) || k.push(i);
          else if (b)
            c[d] = [i], g(d) && (h[d] = c[d]);
          else {
            const T = [i];
            d.value = T, e.k && (c[e.k] = T);
          }
        } else b ? (c[d] = s, g(d) && (h[d] = s)) : w && (d.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const k = () => {
          S(), Pa.delete(e);
        };
        k.id = -1, Pa.set(e, k), yt(k, l);
      } else
        ki(e), S();
    }
  }
}
function ki(e) {
  const t = Pa.get(e);
  t && (t.flags |= 8, Pa.delete(e));
}
Ka().requestIdleCallback;
Ka().cancelIdleCallback;
const Tl = (e) => !!e.type.__asyncLoader, Fs = (e) => e.type.__isKeepAlive;
function Tu(e, t) {
  Bs(e, "a", t);
}
function Uu(e, t) {
  Bs(e, "da", t);
}
function Bs(e, t, l = ht) {
  const a = e.__wdc || (e.__wdc = () => {
    let n = l;
    for (; n; ) {
      if (n.isDeactivated)
        return;
      n = n.parent;
    }
    return e();
  });
  if (Ya(t, a, l), l) {
    let n = l.parent;
    for (; n && n.parent; )
      Fs(n.parent.vnode) && Au(a, t, l, n), n = n.parent;
  }
}
function Au(e, t, l, a) {
  const n = Ya(
    t,
    e,
    a,
    !0
    /* prepend */
  );
  Ft(() => {
    Ln(a[t], n);
  }, l);
}
function Ya(e, t, l = ht, a = !1) {
  if (l) {
    const n = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      Gt();
      const o = oa(l), d = qt(t, l, e, s);
      return o(), Xt(), d;
    });
    return a ? n.unshift(i) : n.push(i), i;
  }
}
const el = (e) => (t, l = ht) => {
  (!la || e === "sp") && Ya(e, (...a) => t(...a), l);
}, Eu = el("bm"), St = el("m"), Ou = el(
  "bu"
), zs = el("u"), Zn = el(
  "bum"
), Ft = el("um"), Ru = el(
  "sp"
), Mu = el("rtg"), Nu = el("rtc");
function ju(e, t = ht) {
  Ya("ec", e, t);
}
const Hs = "components";
function Ws(e, t) {
  return Gs(Hs, e, !0, t) || e;
}
const Ks = Symbol.for("v-ndc");
function Js(e) {
  return at(e) ? Gs(Hs, e, !1) || e : e || Ks;
}
function Gs(e, t, l = !0, a = !1) {
  const n = rt || ht;
  if (n) {
    const i = n.type;
    {
      const o = xr(
        i,
        !1
      );
      if (o && (o === t || o === Tt(t) || o === Wa(Tt(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      wi(n[e] || i[e], t) || // global registration
      wi(n.appContext[e], t)
    );
    return !s && a ? i : s;
  }
}
function wi(e, t) {
  return e && (e[t] || e[Tt(t)] || e[Wa(Tt(t))]);
}
function ue(e, t, l, a) {
  let n;
  const i = l, s = Ie(e);
  if (s || at(e)) {
    const o = s && Il(e);
    let d = !1, u = !1;
    o && (d = !Ut(e), u = ol(e), e = Ga(e)), n = new Array(e.length);
    for (let c = 0, h = e.length; c < h; c++)
      n[c] = t(
        d ? u ? Sa(ut(e[c])) : ut(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    n = new Array(e);
    for (let o = 0; o < e; o++)
      n[o] = t(o + 1, o, void 0, i);
  } else if (Xe(e))
    if (e[Symbol.iterator])
      n = Array.from(
        e,
        (o, d) => t(o, d, void 0, i)
      );
    else {
      const o = Object.keys(e);
      n = new Array(o.length);
      for (let d = 0, u = o.length; d < u; d++) {
        const c = o[d];
        n[d] = t(e[c], c, d, i);
      }
    }
  else
    n = [];
  return n;
}
function gt(e, t, l = {}, a, n) {
  if (rt.ce || rt.parent && Tl(rt.parent) && rt.parent.ce) {
    const u = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), r(), he(
      B,
      null,
      [j("slot", l, a && a())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), r();
  const s = i && Xs(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, d = he(
    B,
    {
      key: (o && !Ot(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && a ? "_fb" : "")
    },
    s || (a ? a() : []),
    s && e._ === 1 ? 64 : -2
  );
  return d.scopeId && (d.slotScopeIds = [d.scopeId + "-s"]), i && i._c && (i._d = !0), d;
}
function Xs(e) {
  return e.some((t) => ta(t) ? !(t.type === Yt || t.type === B && !Xs(t.children)) : !0) ? e : null;
}
const Sn = (e) => e ? ho(e) ? _a(e) : Sn(e.parent) : null, Gl = (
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
    $parent: (e) => Sn(e.parent),
    $root: (e) => Sn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Qs(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Yn(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Nl.bind(e.proxy)),
    $watch: (e) => sr.bind(e)
  })
), un = (e, t) => e !== We && !e.__isScriptSetup && Je(e, t), Du = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: a, data: n, props: i, accessCache: s, type: o, appContext: d } = e;
    let u;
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
        if (un(a, t))
          return s[t] = 1, a[t];
        if (n !== We && Je(n, t))
          return s[t] = 2, n[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && Je(u, t)
        )
          return s[t] = 3, i[t];
        if (l !== We && Je(l, t))
          return s[t] = 4, l[t];
        xn && (s[t] = 0);
      }
    }
    const c = Gl[t];
    let h, p;
    if (c)
      return t === "$attrs" && mt(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== We && Je(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      p = d.config.globalProperties, Je(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, l) {
    const { data: a, setupState: n, ctx: i } = e;
    return un(n, t) ? (n[t] = l, !0) : a !== We && Je(a, t) ? (a[t] = l, !0) : Je(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: a, appContext: n, propsOptions: i, type: s }
  }, o) {
    let d, u;
    return !!(l[o] || e !== We && o[0] !== "$" && Je(e, o) || un(t, o) || (d = i[0]) && Je(d, o) || Je(a, o) || Je(Gl, o) || Je(n.config.globalProperties, o) || (u = s.__cssModules) && u[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Je(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function Ta(e) {
  return Ie(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ot(e, t) {
  return !e || !t ? e || t : Ie(e) && Ie(t) ? e.concat(t) : ct({}, Ta(e), Ta(t));
}
let xn = !0;
function qu(e) {
  const t = Qs(e), l = e.proxy, a = e.ctx;
  xn = !1, t.beforeCreate && Ci(t.beforeCreate, e, "bc");
  const {
    // state
    data: n,
    computed: i,
    methods: s,
    watch: o,
    provide: d,
    inject: u,
    // lifecycle
    created: c,
    beforeMount: h,
    mounted: p,
    beforeUpdate: g,
    updated: b,
    activated: w,
    deactivated: S,
    beforeDestroy: k,
    beforeUnmount: T,
    destroyed: M,
    unmounted: x,
    render: N,
    renderTracked: L,
    renderTriggered: W,
    errorCaptured: z,
    serverPrefetch: ie,
    // public API
    expose: fe,
    inheritAttrs: pe,
    // assets
    components: G,
    directives: R,
    filters: q
  } = t;
  if (u && Lu(u, a, null), s)
    for (const ve in s) {
      const $ = s[ve];
      Ue($) && (a[ve] = $.bind(l));
    }
  if (n) {
    const ve = n.call(l, l);
    Xe(ve) && (e.data = Jn(ve));
  }
  if (xn = !0, i)
    for (const ve in i) {
      const $ = i[ve], U = Ue($) ? $.bind(l, l) : Ue($.get) ? $.get.bind(l, l) : jt, I = !Ue($) && Ue($.set) ? $.set.bind(l) : jt, ee = ae({
        get: U,
        set: I
      });
      Object.defineProperty(a, ve, {
        enumerable: !0,
        configurable: !0,
        get: () => ee.value,
        set: (be) => ee.value = be
      });
    }
  if (o)
    for (const ve in o)
      Ys(o[ve], a, l, ve);
  if (d) {
    const ve = Ue(d) ? d.call(l) : d;
    Reflect.ownKeys(ve).forEach(($) => {
      Ku($, ve[$]);
    });
  }
  c && Ci(c, e, "c");
  function F(ve, $) {
    Ie($) ? $.forEach((U) => ve(U.bind(l))) : $ && ve($.bind(l));
  }
  if (F(Eu, h), F(St, p), F(Ou, g), F(zs, b), F(Tu, w), F(Uu, S), F(ju, z), F(Nu, L), F(Mu, W), F(Zn, T), F(Ft, x), F(Ru, ie), Ie(fe))
    if (fe.length) {
      const ve = e.exposed || (e.exposed = {});
      fe.forEach(($) => {
        Object.defineProperty(ve, $, {
          get: () => l[$],
          set: (U) => l[$] = U,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  N && e.render === jt && (e.render = N), pe != null && (e.inheritAttrs = pe), G && (e.components = G), R && (e.directives = R), ie && Ls(e);
}
function Lu(e, t, l = jt) {
  Ie(e) && (e = Vn(e));
  for (const a in e) {
    const n = e[a];
    let i;
    Xe(n) ? "default" in n ? i = ga(
      n.from || a,
      n.default,
      !0
    ) : i = ga(n.from || a) : i = ga(n), dt(i) ? Object.defineProperty(t, a, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[a] = i;
  }
}
function Ci(e, t, l) {
  qt(
    Ie(e) ? e.map((a) => a.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function Ys(e, t, l, a) {
  let n = a.includes(".") ? uo(l, a) : () => l[a];
  if (at(e)) {
    const i = t[e];
    Ue(i) && Be(n, i);
  } else if (Ue(e))
    Be(n, e.bind(l));
  else if (Xe(e))
    if (Ie(e))
      e.forEach((i) => Ys(i, t, l, a));
    else {
      const i = Ue(e.handler) ? e.handler.bind(l) : t[e.handler];
      Ue(i) && Be(n, i, e);
    }
}
function Qs(e) {
  const t = e.type, { mixins: l, extends: a } = t, {
    mixins: n,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let d;
  return o ? d = o : !n.length && !l && !a ? d = t : (d = {}, n.length && n.forEach(
    (u) => Ua(d, u, s, !0)
  ), Ua(d, t, s)), Xe(t) && i.set(t, d), d;
}
function Ua(e, t, l, a = !1) {
  const { mixins: n, extends: i } = t;
  i && Ua(e, i, l, !0), n && n.forEach(
    (s) => Ua(e, s, l, !0)
  );
  for (const s in t)
    if (!(a && s === "expose")) {
      const o = Fu[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const Fu = {
  data: $i,
  props: Si,
  emits: Si,
  // objects
  methods: Bl,
  computed: Bl,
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
  components: Bl,
  directives: Bl,
  // watch
  watch: zu,
  // provide / inject
  provide: $i,
  inject: Bu
};
function $i(e, t) {
  return t ? e ? function() {
    return ct(
      Ue(e) ? e.call(this, this) : e,
      Ue(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Bu(e, t) {
  return Bl(Vn(e), Vn(t));
}
function Vn(e) {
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
function Bl(e, t) {
  return e ? ct(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Si(e, t) {
  return e ? Ie(e) && Ie(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ct(
    /* @__PURE__ */ Object.create(null),
    Ta(e),
    Ta(t ?? {})
  ) : t;
}
function zu(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = ct(/* @__PURE__ */ Object.create(null), e);
  for (const a in t)
    l[a] = pt(e[a], t[a]);
  return l;
}
function Zs() {
  return {
    app: null,
    config: {
      isNativeTag: us,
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
let Hu = 0;
function Wu(e, t) {
  return function(a, n = null) {
    Ue(a) || (a = ct({}, a)), n != null && !Xe(n) && (n = null);
    const i = Zs(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let d = !1;
    const u = i.app = {
      _uid: Hu++,
      _component: a,
      _props: n,
      _container: null,
      _context: i,
      _instance: null,
      version: Ir,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...h) {
        return s.has(c) || (c && Ue(c.install) ? (s.add(c), c.install(u, ...h)) : Ue(c) && (s.add(c), c(u, ...h))), u;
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
          const g = u._ceVNode || j(a, n);
          return g.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(g, c, p), d = !0, u._container = c, c.__vue_app__ = u, _a(g.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        d && (qt(
          o,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, h) {
        return i.provides[c] = h, u;
      },
      runWithContext(c) {
        const h = Ul;
        Ul = u;
        try {
          return c();
        } finally {
          Ul = h;
        }
      }
    };
    return u;
  };
}
let Ul = null;
function Ku(e, t) {
  if (ht) {
    let l = ht.provides;
    const a = ht.parent && ht.parent.provides;
    a === l && (l = ht.provides = Object.create(a)), l[e] = t;
  }
}
function ga(e, t, l = !1) {
  const a = ni();
  if (a || Ul) {
    let n = Ul ? Ul._context.provides : a ? a.parent == null || a.ce ? a.vnode.appContext && a.vnode.appContext.provides : a.parent.provides : void 0;
    if (n && e in n)
      return n[e];
    if (arguments.length > 1)
      return l && Ue(t) ? t.call(a && a.proxy) : t;
  }
}
const _s = {}, eo = () => Object.create(_s), to = (e) => Object.getPrototypeOf(e) === _s;
function Ju(e, t, l, a = !1) {
  const n = {}, i = eo();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), lo(e, t, n, i);
  for (const s in e.propsOptions[0])
    s in n || (n[s] = void 0);
  l ? e.props = a ? n : fu(n) : e.type.props ? e.props = n : e.props = i, e.attrs = i;
}
function Gu(e, t, l, a) {
  const {
    props: n,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Ke(n), [d] = e.propsOptions;
  let u = !1;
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
        if (Qa(e.emitsOptions, p))
          continue;
        const g = t[p];
        if (d)
          if (Je(i, p))
            g !== i[p] && (i[p] = g, u = !0);
          else {
            const b = Tt(p);
            n[b] = In(
              d,
              o,
              b,
              g,
              e,
              !1
            );
          }
        else
          g !== i[p] && (i[p] = g, u = !0);
      }
    }
  } else {
    lo(e, t, n, i) && (u = !0);
    let c;
    for (const h in o)
      (!t || // for camelCase
      !Je(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = _t(h)) === h || !Je(t, c))) && (d ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[c] !== void 0) && (n[h] = In(
        d,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete n[h]);
    if (i !== o)
      for (const h in i)
        (!t || !Je(t, h)) && (delete i[h], u = !0);
  }
  u && Wt(e.attrs, "set", "");
}
function lo(e, t, l, a) {
  const [n, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let d in t) {
      if (zl(d))
        continue;
      const u = t[d];
      let c;
      n && Je(n, c = Tt(d)) ? !i || !i.includes(c) ? l[c] = u : (o || (o = {}))[c] = u : Qa(e.emitsOptions, d) || (!(d in a) || u !== a[d]) && (a[d] = u, s = !0);
    }
  if (i) {
    const d = Ke(l), u = o || We;
    for (let c = 0; c < i.length; c++) {
      const h = i[c];
      l[h] = In(
        n,
        d,
        h,
        u[h],
        e,
        !Je(u, h)
      );
    }
  }
  return s;
}
function In(e, t, l, a, n, i) {
  const s = e[l];
  if (s != null) {
    const o = Je(s, "default");
    if (o && a === void 0) {
      const d = s.default;
      if (s.type !== Function && !s.skipFactory && Ue(d)) {
        const { propsDefaults: u } = n;
        if (l in u)
          a = u[l];
        else {
          const c = oa(n);
          a = u[l] = d.call(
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
    ] && (a === "" || a === _t(l)) && (a = !0));
  }
  return a;
}
const Xu = /* @__PURE__ */ new WeakMap();
function ao(e, t, l = !1) {
  const a = l ? Xu : t.propsCache, n = a.get(e);
  if (n)
    return n;
  const i = e.props, s = {}, o = [];
  let d = !1;
  if (!Ue(e)) {
    const c = (h) => {
      d = !0;
      const [p, g] = ao(h, t, !0);
      ct(s, p), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !d)
    return Xe(e) && a.set(e, xl), xl;
  if (Ie(i))
    for (let c = 0; c < i.length; c++) {
      const h = Tt(i[c]);
      xi(h) && (s[h] = We);
    }
  else if (i)
    for (const c in i) {
      const h = Tt(c);
      if (xi(h)) {
        const p = i[c], g = s[h] = Ie(p) || Ue(p) ? { type: p } : ct({}, p), b = g.type;
        let w = !1, S = !0;
        if (Ie(b))
          for (let k = 0; k < b.length; ++k) {
            const T = b[k], M = Ue(T) && T.name;
            if (M === "Boolean") {
              w = !0;
              break;
            } else M === "String" && (S = !1);
          }
        else
          w = Ue(b) && b.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = w, g[
          1
          /* shouldCastTrue */
        ] = S, (w || Je(g, "default")) && o.push(h);
      }
    }
  const u = [s, o];
  return Xe(e) && a.set(e, u), u;
}
function xi(e) {
  return e[0] !== "$" && !zl(e);
}
const _n = (e) => e === "_" || e === "_ctx" || e === "$stable", ei = (e) => Ie(e) ? e.map(Nt) : [Nt(e)], Yu = (e, t, l) => {
  if (t._n)
    return t;
  const a = de((...n) => ei(t(...n)), l);
  return a._c = !1, a;
}, no = (e, t, l) => {
  const a = e._ctx;
  for (const n in e) {
    if (_n(n)) continue;
    const i = e[n];
    if (Ue(i))
      t[n] = Yu(n, i, a);
    else if (i != null) {
      const s = ei(i);
      t[n] = () => s;
    }
  }
}, io = (e, t) => {
  const l = ei(t);
  e.slots.default = () => l;
}, so = (e, t, l) => {
  for (const a in t)
    (l || !_n(a)) && (e[a] = t[a]);
}, Qu = (e, t, l) => {
  const a = e.slots = eo();
  if (e.vnode.shapeFlag & 32) {
    const n = t._;
    n ? (so(a, t, l), l && fs(a, "_", n, !0)) : no(t, a);
  } else t && io(e, t);
}, Zu = (e, t, l) => {
  const { vnode: a, slots: n } = e;
  let i = !0, s = We;
  if (a.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : so(n, t, l) : (i = !t.$stable, no(t, n)), s = t;
  } else t && (io(e, t), s = { default: 1 });
  if (i)
    for (const o in n)
      !_n(o) && s[o] == null && delete n[o];
}, yt = vr;
function _u(e) {
  return er(e);
}
function er(e, t) {
  const l = Ka();
  l.__VUE__ = !0;
  const {
    insert: a,
    remove: n,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: d,
    setText: u,
    setElementText: c,
    parentNode: h,
    nextSibling: p,
    setScopeId: g = jt,
    insertStaticContent: b
  } = e, w = (C, A, D, te = null, Y = null, Z = null, re = void 0, ce = null, ne = !!A.dynamicChildren) => {
    if (C === A)
      return;
    C && !Ll(C, A) && (te = Qe(C), be(C, Y, Z, !0), C = null), A.patchFlag === -2 && (ne = !1, A.dynamicChildren = null);
    const { type: _, ref: Ve, shapeFlag: oe } = A;
    switch (_) {
      case Za:
        S(C, A, D, te);
        break;
      case Yt:
        k(C, A, D, te);
        break;
      case ba:
        C == null && T(A, D, te, re);
        break;
      case B:
        G(
          C,
          A,
          D,
          te,
          Y,
          Z,
          re,
          ce,
          ne
        );
        break;
      default:
        oe & 1 ? N(
          C,
          A,
          D,
          te,
          Y,
          Z,
          re,
          ce,
          ne
        ) : oe & 6 ? R(
          C,
          A,
          D,
          te,
          Y,
          Z,
          re,
          ce,
          ne
        ) : (oe & 64 || oe & 128) && _.process(
          C,
          A,
          D,
          te,
          Y,
          Z,
          re,
          ce,
          ne,
          Q
        );
    }
    Ve != null && Y ? Jl(Ve, C && C.ref, Z, A || C, !A) : Ve == null && C && C.ref != null && Jl(C.ref, null, Z, C, !0);
  }, S = (C, A, D, te) => {
    if (C == null)
      a(
        A.el = o(A.children),
        D,
        te
      );
    else {
      const Y = A.el = C.el;
      A.children !== C.children && u(Y, A.children);
    }
  }, k = (C, A, D, te) => {
    C == null ? a(
      A.el = d(A.children || ""),
      D,
      te
    ) : A.el = C.el;
  }, T = (C, A, D, te) => {
    [C.el, C.anchor] = b(
      C.children,
      A,
      D,
      te,
      C.el,
      C.anchor
    );
  }, M = ({ el: C, anchor: A }, D, te) => {
    let Y;
    for (; C && C !== A; )
      Y = p(C), a(C, D, te), C = Y;
    a(A, D, te);
  }, x = ({ el: C, anchor: A }) => {
    let D;
    for (; C && C !== A; )
      D = p(C), n(C), C = D;
    n(A);
  }, N = (C, A, D, te, Y, Z, re, ce, ne) => {
    A.type === "svg" ? re = "svg" : A.type === "math" && (re = "mathml"), C == null ? L(
      A,
      D,
      te,
      Y,
      Z,
      re,
      ce,
      ne
    ) : ie(
      C,
      A,
      Y,
      Z,
      re,
      ce,
      ne
    );
  }, L = (C, A, D, te, Y, Z, re, ce) => {
    let ne, _;
    const { props: Ve, shapeFlag: oe, transition: Ce, dirs: $e } = C;
    if (ne = C.el = s(
      C.type,
      Z,
      Ve && Ve.is,
      Ve
    ), oe & 8 ? c(ne, C.children) : oe & 16 && z(
      C.children,
      ne,
      null,
      te,
      Y,
      rn(C, Z),
      re,
      ce
    ), $e && dl(C, null, te, "created"), W(ne, C, C.scopeId, re, te), Ve) {
      for (const Me in Ve)
        Me !== "value" && !zl(Me) && i(ne, Me, null, Ve[Me], Z, te);
      "value" in Ve && i(ne, "value", null, Ve.value, Z), (_ = Ve.onVnodeBeforeMount) && Rt(_, te, C);
    }
    $e && dl(C, null, te, "beforeMount");
    const Te = tr(Y, Ce);
    Te && Ce.beforeEnter(ne), a(ne, A, D), ((_ = Ve && Ve.onVnodeMounted) || Te || $e) && yt(() => {
      _ && Rt(_, te, C), Te && Ce.enter(ne), $e && dl(C, null, te, "mounted");
    }, Y);
  }, W = (C, A, D, te, Y) => {
    if (D && g(C, D), te)
      for (let Z = 0; Z < te.length; Z++)
        g(C, te[Z]);
    if (Y) {
      let Z = Y.subTree;
      if (A === Z || fo(Z.type) && (Z.ssContent === A || Z.ssFallback === A)) {
        const re = Y.vnode;
        W(
          C,
          re,
          re.scopeId,
          re.slotScopeIds,
          Y.parent
        );
      }
    }
  }, z = (C, A, D, te, Y, Z, re, ce, ne = 0) => {
    for (let _ = ne; _ < C.length; _++) {
      const Ve = C[_] = ce ? ll(C[_]) : Nt(C[_]);
      w(
        null,
        Ve,
        A,
        D,
        te,
        Y,
        Z,
        re,
        ce
      );
    }
  }, ie = (C, A, D, te, Y, Z, re) => {
    const ce = A.el = C.el;
    let { patchFlag: ne, dynamicChildren: _, dirs: Ve } = A;
    ne |= C.patchFlag & 16;
    const oe = C.props || We, Ce = A.props || We;
    let $e;
    if (D && cl(D, !1), ($e = Ce.onVnodeBeforeUpdate) && Rt($e, D, A, C), Ve && dl(A, C, D, "beforeUpdate"), D && cl(D, !0), (oe.innerHTML && Ce.innerHTML == null || oe.textContent && Ce.textContent == null) && c(ce, ""), _ ? fe(
      C.dynamicChildren,
      _,
      ce,
      D,
      te,
      rn(A, Y),
      Z
    ) : re || $(
      C,
      A,
      ce,
      null,
      D,
      te,
      rn(A, Y),
      Z,
      !1
    ), ne > 0) {
      if (ne & 16)
        pe(ce, oe, Ce, D, Y);
      else if (ne & 2 && oe.class !== Ce.class && i(ce, "class", null, Ce.class, Y), ne & 4 && i(ce, "style", oe.style, Ce.style, Y), ne & 8) {
        const Te = A.dynamicProps;
        for (let Me = 0; Me < Te.length; Me++) {
          const je = Te[Me], et = oe[je], K = Ce[je];
          (K !== et || je === "value") && i(ce, je, et, K, Y, D);
        }
      }
      ne & 1 && C.children !== A.children && c(ce, A.children);
    } else !re && _ == null && pe(ce, oe, Ce, D, Y);
    (($e = Ce.onVnodeUpdated) || Ve) && yt(() => {
      $e && Rt($e, D, A, C), Ve && dl(A, C, D, "updated");
    }, te);
  }, fe = (C, A, D, te, Y, Z, re) => {
    for (let ce = 0; ce < A.length; ce++) {
      const ne = C[ce], _ = A[ce], Ve = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ne.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ne.type === B || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ll(ne, _) || // - In the case of a component, it could contain anything.
        ne.shapeFlag & 198) ? h(ne.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          D
        )
      );
      w(
        ne,
        _,
        Ve,
        null,
        te,
        Y,
        Z,
        re,
        !0
      );
    }
  }, pe = (C, A, D, te, Y) => {
    if (A !== D) {
      if (A !== We)
        for (const Z in A)
          !zl(Z) && !(Z in D) && i(
            C,
            Z,
            A[Z],
            null,
            Y,
            te
          );
      for (const Z in D) {
        if (zl(Z)) continue;
        const re = D[Z], ce = A[Z];
        re !== ce && Z !== "value" && i(C, Z, ce, re, Y, te);
      }
      "value" in D && i(C, "value", A.value, D.value, Y);
    }
  }, G = (C, A, D, te, Y, Z, re, ce, ne) => {
    const _ = A.el = C ? C.el : o(""), Ve = A.anchor = C ? C.anchor : o("");
    let { patchFlag: oe, dynamicChildren: Ce, slotScopeIds: $e } = A;
    $e && (ce = ce ? ce.concat($e) : $e), C == null ? (a(_, D, te), a(Ve, D, te), z(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      A.children || [],
      D,
      Ve,
      Y,
      Z,
      re,
      ce,
      ne
    )) : oe > 0 && oe & 64 && Ce && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    C.dynamicChildren ? (fe(
      C.dynamicChildren,
      Ce,
      D,
      Y,
      Z,
      re,
      ce
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (A.key != null || Y && A === Y.subTree) && ti(
      C,
      A,
      !0
      /* shallow */
    )) : $(
      C,
      A,
      D,
      Ve,
      Y,
      Z,
      re,
      ce,
      ne
    );
  }, R = (C, A, D, te, Y, Z, re, ce, ne) => {
    A.slotScopeIds = ce, C == null ? A.shapeFlag & 512 ? Y.ctx.activate(
      A,
      D,
      te,
      re,
      ne
    ) : q(
      A,
      D,
      te,
      Y,
      Z,
      re,
      ne
    ) : E(C, A, ne);
  }, q = (C, A, D, te, Y, Z, re) => {
    const ce = C.component = kr(
      C,
      te,
      Y
    );
    if (Fs(C) && (ce.ctx.renderer = Q), wr(ce, !1, re), ce.asyncDep) {
      if (Y && Y.registerDep(ce, F, re), !C.el) {
        const ne = ce.subTree = j(Yt);
        k(null, ne, A, D), C.placeholder = ne.el;
      }
    } else
      F(
        ce,
        C,
        A,
        D,
        Y,
        Z,
        re
      );
  }, E = (C, A, D) => {
    const te = A.component = C.component;
    if (cr(C, A, D))
      if (te.asyncDep && !te.asyncResolved) {
        ve(te, A, D);
        return;
      } else
        te.next = A, te.update();
    else
      A.el = C.el, te.vnode = A;
  }, F = (C, A, D, te, Y, Z, re) => {
    const ce = () => {
      if (C.isMounted) {
        let { next: oe, bu: Ce, u: $e, parent: Te, vnode: Me } = C;
        {
          const y = oo(C);
          if (y) {
            oe && (oe.el = Me.el, ve(C, oe, re)), y.asyncDep.then(() => {
              C.isUnmounted || ce();
            });
            return;
          }
        }
        let je = oe, et;
        cl(C, !1), oe ? (oe.el = Me.el, ve(C, oe, re)) : oe = Me, Ce && pa(Ce), (et = oe.props && oe.props.onVnodeBeforeUpdate) && Rt(et, Te, oe, Me), cl(C, !0);
        const K = Ii(C), J = C.subTree;
        C.subTree = K, w(
          J,
          K,
          // parent may have changed if it's in a teleport
          h(J.el),
          // anchor may have changed if it's in a fragment
          Qe(J),
          C,
          Y,
          Z
        ), oe.el = K.el, je === null && fr(C, K.el), $e && yt($e, Y), (et = oe.props && oe.props.onVnodeUpdated) && yt(
          () => Rt(et, Te, oe, Me),
          Y
        );
      } else {
        let oe;
        const { el: Ce, props: $e } = A, { bm: Te, m: Me, parent: je, root: et, type: K } = C, J = Tl(A);
        cl(C, !1), Te && pa(Te), !J && (oe = $e && $e.onVnodeBeforeMount) && Rt(oe, je, A), cl(C, !0);
        {
          et.ce && // @ts-expect-error _def is private
          et.ce._def.shadowRoot !== !1 && et.ce._injectChildStyle(K);
          const y = C.subTree = Ii(C);
          w(
            null,
            y,
            D,
            te,
            C,
            Y,
            Z
          ), A.el = y.el;
        }
        if (Me && yt(Me, Y), !J && (oe = $e && $e.onVnodeMounted)) {
          const y = A;
          yt(
            () => Rt(oe, je, y),
            Y
          );
        }
        (A.shapeFlag & 256 || je && Tl(je.vnode) && je.vnode.shapeFlag & 256) && C.a && yt(C.a, Y), C.isMounted = !0, A = D = te = null;
      }
    };
    C.scope.on();
    const ne = C.effect = new ps(ce);
    C.scope.off();
    const _ = C.update = ne.run.bind(ne), Ve = C.job = ne.runIfDirty.bind(ne);
    Ve.i = C, Ve.id = C.uid, ne.scheduler = () => Yn(Ve), cl(C, !0), _();
  }, ve = (C, A, D) => {
    A.component = C;
    const te = C.vnode.props;
    C.vnode = A, C.next = null, Gu(C, A.props, te, D), Zu(C, A.children, D), Gt(), pi(C), Xt();
  }, $ = (C, A, D, te, Y, Z, re, ce, ne = !1) => {
    const _ = C && C.children, Ve = C ? C.shapeFlag : 0, oe = A.children, { patchFlag: Ce, shapeFlag: $e } = A;
    if (Ce > 0) {
      if (Ce & 128) {
        I(
          _,
          oe,
          D,
          te,
          Y,
          Z,
          re,
          ce,
          ne
        );
        return;
      } else if (Ce & 256) {
        U(
          _,
          oe,
          D,
          te,
          Y,
          Z,
          re,
          ce,
          ne
        );
        return;
      }
    }
    $e & 8 ? (Ve & 16 && Pe(_, Y, Z), oe !== _ && c(D, oe)) : Ve & 16 ? $e & 16 ? I(
      _,
      oe,
      D,
      te,
      Y,
      Z,
      re,
      ce,
      ne
    ) : Pe(_, Y, Z, !0) : (Ve & 8 && c(D, ""), $e & 16 && z(
      oe,
      D,
      te,
      Y,
      Z,
      re,
      ce,
      ne
    ));
  }, U = (C, A, D, te, Y, Z, re, ce, ne) => {
    C = C || xl, A = A || xl;
    const _ = C.length, Ve = A.length, oe = Math.min(_, Ve);
    let Ce;
    for (Ce = 0; Ce < oe; Ce++) {
      const $e = A[Ce] = ne ? ll(A[Ce]) : Nt(A[Ce]);
      w(
        C[Ce],
        $e,
        D,
        null,
        Y,
        Z,
        re,
        ce,
        ne
      );
    }
    _ > Ve ? Pe(
      C,
      Y,
      Z,
      !0,
      !1,
      oe
    ) : z(
      A,
      D,
      te,
      Y,
      Z,
      re,
      ce,
      ne,
      oe
    );
  }, I = (C, A, D, te, Y, Z, re, ce, ne) => {
    let _ = 0;
    const Ve = A.length;
    let oe = C.length - 1, Ce = Ve - 1;
    for (; _ <= oe && _ <= Ce; ) {
      const $e = C[_], Te = A[_] = ne ? ll(A[_]) : Nt(A[_]);
      if (Ll($e, Te))
        w(
          $e,
          Te,
          D,
          null,
          Y,
          Z,
          re,
          ce,
          ne
        );
      else
        break;
      _++;
    }
    for (; _ <= oe && _ <= Ce; ) {
      const $e = C[oe], Te = A[Ce] = ne ? ll(A[Ce]) : Nt(A[Ce]);
      if (Ll($e, Te))
        w(
          $e,
          Te,
          D,
          null,
          Y,
          Z,
          re,
          ce,
          ne
        );
      else
        break;
      oe--, Ce--;
    }
    if (_ > oe) {
      if (_ <= Ce) {
        const $e = Ce + 1, Te = $e < Ve ? A[$e].el : te;
        for (; _ <= Ce; )
          w(
            null,
            A[_] = ne ? ll(A[_]) : Nt(A[_]),
            D,
            Te,
            Y,
            Z,
            re,
            ce,
            ne
          ), _++;
      }
    } else if (_ > Ce)
      for (; _ <= oe; )
        be(C[_], Y, Z, !0), _++;
    else {
      const $e = _, Te = _, Me = /* @__PURE__ */ new Map();
      for (_ = Te; _ <= Ce; _++) {
        const ke = A[_] = ne ? ll(A[_]) : Nt(A[_]);
        ke.key != null && Me.set(ke.key, _);
      }
      let je, et = 0;
      const K = Ce - Te + 1;
      let J = !1, y = 0;
      const O = new Array(K);
      for (_ = 0; _ < K; _++) O[_] = 0;
      for (_ = $e; _ <= oe; _++) {
        const ke = C[_];
        if (et >= K) {
          be(ke, Y, Z, !0);
          continue;
        }
        let me;
        if (ke.key != null)
          me = Me.get(ke.key);
        else
          for (je = Te; je <= Ce; je++)
            if (O[je - Te] === 0 && Ll(ke, A[je])) {
              me = je;
              break;
            }
        me === void 0 ? be(ke, Y, Z, !0) : (O[me - Te] = _ + 1, me >= y ? y = me : J = !0, w(
          ke,
          A[me],
          D,
          null,
          Y,
          Z,
          re,
          ce,
          ne
        ), et++);
      }
      const se = J ? lr(O) : xl;
      for (je = se.length - 1, _ = K - 1; _ >= 0; _--) {
        const ke = Te + _, me = A[ke], Fe = A[ke + 1], tt = ke + 1 < Ve ? (
          // #13559, fallback to el placeholder for unresolved async component
          Fe.el || Fe.placeholder
        ) : te;
        O[_] === 0 ? w(
          null,
          me,
          D,
          tt,
          Y,
          Z,
          re,
          ce,
          ne
        ) : J && (je < 0 || _ !== se[je] ? ee(me, D, tt, 2) : je--);
      }
    }
  }, ee = (C, A, D, te, Y = null) => {
    const { el: Z, type: re, transition: ce, children: ne, shapeFlag: _ } = C;
    if (_ & 6) {
      ee(C.component.subTree, A, D, te);
      return;
    }
    if (_ & 128) {
      C.suspense.move(A, D, te);
      return;
    }
    if (_ & 64) {
      re.move(C, A, D, Q);
      return;
    }
    if (re === B) {
      a(Z, A, D);
      for (let oe = 0; oe < ne.length; oe++)
        ee(ne[oe], A, D, te);
      a(C.anchor, A, D);
      return;
    }
    if (re === ba) {
      M(C, A, D);
      return;
    }
    if (te !== 2 && _ & 1 && ce)
      if (te === 0)
        ce.beforeEnter(Z), a(Z, A, D), yt(() => ce.enter(Z), Y);
      else {
        const { leave: oe, delayLeave: Ce, afterLeave: $e } = ce, Te = () => {
          C.ctx.isUnmounted ? n(Z) : a(Z, A, D);
        }, Me = () => {
          Z._isLeaving && Z[Pu](
            !0
            /* cancelled */
          ), oe(Z, () => {
            Te(), $e && $e();
          });
        };
        Ce ? Ce(Z, Te, Me) : Me();
      }
    else
      a(Z, A, D);
  }, be = (C, A, D, te = !1, Y = !1) => {
    const {
      type: Z,
      props: re,
      ref: ce,
      children: ne,
      dynamicChildren: _,
      shapeFlag: Ve,
      patchFlag: oe,
      dirs: Ce,
      cacheIndex: $e
    } = C;
    if (oe === -2 && (Y = !1), ce != null && (Gt(), Jl(ce, null, D, C, !0), Xt()), $e != null && (A.renderCache[$e] = void 0), Ve & 256) {
      A.ctx.deactivate(C);
      return;
    }
    const Te = Ve & 1 && Ce, Me = !Tl(C);
    let je;
    if (Me && (je = re && re.onVnodeBeforeUnmount) && Rt(je, A, C), Ve & 6)
      Re(C.component, D, te);
    else {
      if (Ve & 128) {
        C.suspense.unmount(D, te);
        return;
      }
      Te && dl(C, null, A, "beforeUnmount"), Ve & 64 ? C.type.remove(
        C,
        A,
        D,
        Q,
        te
      ) : _ && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !_.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (Z !== B || oe > 0 && oe & 64) ? Pe(
        _,
        A,
        D,
        !1,
        !0
      ) : (Z === B && oe & 384 || !Y && Ve & 16) && Pe(ne, A, D), te && Le(C);
    }
    (Me && (je = re && re.onVnodeUnmounted) || Te) && yt(() => {
      je && Rt(je, A, C), Te && dl(C, null, A, "unmounted");
    }, D);
  }, Le = (C) => {
    const { type: A, el: D, anchor: te, transition: Y } = C;
    if (A === B) {
      De(D, te);
      return;
    }
    if (A === ba) {
      x(C);
      return;
    }
    const Z = () => {
      n(D), Y && !Y.persisted && Y.afterLeave && Y.afterLeave();
    };
    if (C.shapeFlag & 1 && Y && !Y.persisted) {
      const { leave: re, delayLeave: ce } = Y, ne = () => re(D, Z);
      ce ? ce(C.el, Z, ne) : ne();
    } else
      Z();
  }, De = (C, A) => {
    let D;
    for (; C !== A; )
      D = p(C), n(C), C = D;
    n(A);
  }, Re = (C, A, D) => {
    const { bum: te, scope: Y, job: Z, subTree: re, um: ce, m: ne, a: _ } = C;
    Vi(ne), Vi(_), te && pa(te), Y.stop(), Z && (Z.flags |= 8, be(re, C, A, D)), ce && yt(ce, A), yt(() => {
      C.isUnmounted = !0;
    }, A);
  }, Pe = (C, A, D, te = !1, Y = !1, Z = 0) => {
    for (let re = Z; re < C.length; re++)
      be(C[re], A, D, te, Y);
  }, Qe = (C) => {
    if (C.shapeFlag & 6)
      return Qe(C.component.subTree);
    if (C.shapeFlag & 128)
      return C.suspense.next();
    const A = p(C.anchor || C.el), D = A && A[js];
    return D ? p(D) : A;
  };
  let nt = !1;
  const ge = (C, A, D) => {
    C == null ? A._vnode && be(A._vnode, null, null, !0) : w(
      A._vnode || null,
      C,
      A,
      null,
      null,
      null,
      D
    ), A._vnode = C, nt || (nt = !0, pi(), Rs(), nt = !1);
  }, Q = {
    p: w,
    um: be,
    m: ee,
    r: Le,
    mt: q,
    mc: z,
    pc: $,
    pbc: fe,
    n: Qe,
    o: e
  };
  return {
    render: ge,
    hydrate: void 0,
    createApp: Wu(ge)
  };
}
function rn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function cl({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function tr(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ti(e, t, l = !1) {
  const a = e.children, n = t.children;
  if (Ie(a) && Ie(n))
    for (let i = 0; i < a.length; i++) {
      const s = a[i];
      let o = n[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = n[i] = ll(n[i]), o.el = s.el), !l && o.patchFlag !== -2 && ti(s, o)), o.type === Za && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === Yt && !o.el && (o.el = s.el);
    }
}
function lr(e) {
  const t = e.slice(), l = [0];
  let a, n, i, s, o;
  const d = e.length;
  for (a = 0; a < d; a++) {
    const u = e[a];
    if (u !== 0) {
      if (n = l[l.length - 1], e[n] < u) {
        t[a] = n, l.push(a);
        continue;
      }
      for (i = 0, s = l.length - 1; i < s; )
        o = i + s >> 1, e[l[o]] < u ? i = o + 1 : s = o;
      u < e[l[i]] && (i > 0 && (t[a] = l[i - 1]), l[i] = a);
    }
  }
  for (i = l.length, s = l[i - 1]; i-- > 0; )
    l[i] = s, s = t[s];
  return l;
}
function oo(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : oo(t);
}
function Vi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const ar = Symbol.for("v-scx"), nr = () => ga(ar);
function ir(e, t) {
  return li(
    e,
    null,
    { flush: "sync" }
  );
}
function Be(e, t, l) {
  return li(e, t, l);
}
function li(e, t, l = We) {
  const { immediate: a, deep: n, flush: i, once: s } = l, o = ct({}, l), d = t && a || !t && i !== "post";
  let u;
  if (la) {
    if (i === "sync") {
      const g = nr();
      u = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!d) {
      const g = () => {
      };
      return g.stop = jt, g.resume = jt, g.pause = jt, g;
    }
  }
  const c = ht;
  o.call = (g, b, w) => qt(g, c, b, w);
  let h = !1;
  i === "post" ? o.scheduler = (g) => {
    yt(g, c && c.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (g, b) => {
    b ? g() : Yn(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, c && (g.id = c.uid, g.i = c));
  };
  const p = wu(e, t, o);
  return la && (u ? u.push(p) : d && p()), p;
}
function sr(e, t, l) {
  const a = this.proxy, n = at(e) ? e.includes(".") ? uo(a, e) : () => a[e] : e.bind(a, a);
  let i;
  Ue(t) ? i = t : (i = t.handler, l = t);
  const s = oa(this), o = li(n, i.bind(a), l);
  return s(), o;
}
function uo(e, t) {
  const l = t.split(".");
  return () => {
    let a = e;
    for (let n = 0; n < l.length && a; n++)
      a = a[l[n]];
    return a;
  };
}
function ft(e, t, l = We) {
  const a = ni(), n = Tt(t), i = _t(t), s = ro(e, n), o = yu((d, u) => {
    let c, h = We, p;
    return ir(() => {
      const g = e[n];
      Ct(c, g) && (c = g, u());
    }), {
      get() {
        return d(), l.get ? l.get(c) : c;
      },
      set(g) {
        const b = l.set ? l.set(g) : g;
        if (!Ct(b, c) && !(h !== We && Ct(g, h)))
          return;
        const w = a.vnode.props;
        w && // check if parent has passed v-model
        (t in w || n in w || i in w) && (`onUpdate:${t}` in w || `onUpdate:${n}` in w || `onUpdate:${i}` in w) || (c = g, u()), a.emit(`update:${t}`, b), Ct(g, b) && Ct(g, h) && !Ct(b, p) && u(), h = g, p = b;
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
const ro = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Tt(t)}Modifiers`] || e[`${_t(t)}Modifiers`];
function or(e, t, ...l) {
  if (e.isUnmounted) return;
  const a = e.vnode.props || We;
  let n = l;
  const i = t.startsWith("update:"), s = i && ro(a, t.slice(7));
  s && (s.trim && (n = l.map((c) => at(c) ? c.trim() : c)), s.number && (n = l.map($a)));
  let o, d = a[o = ln(t)] || // also try camelCase event handler (#2249)
  a[o = ln(Tt(t))];
  !d && i && (d = a[o = ln(_t(t))]), d && qt(
    d,
    e,
    6,
    n
  );
  const u = a[o + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, qt(
      u,
      e,
      6,
      n
    );
  }
}
const ur = /* @__PURE__ */ new WeakMap();
function co(e, t, l = !1) {
  const a = l ? ur : t.emitsCache, n = a.get(e);
  if (n !== void 0)
    return n;
  const i = e.emits;
  let s = {}, o = !1;
  if (!Ue(e)) {
    const d = (u) => {
      const c = co(u, t, !0);
      c && (o = !0, ct(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  return !i && !o ? (Xe(e) && a.set(e, null), null) : (Ie(i) ? i.forEach((d) => s[d] = null) : ct(s, i), Xe(e) && a.set(e, s), s);
}
function Qa(e, t) {
  return !e || !za(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Je(e, t[0].toLowerCase() + t.slice(1)) || Je(e, _t(t)) || Je(e, t));
}
function Ii(e) {
  const {
    type: t,
    vnode: l,
    proxy: a,
    withProxy: n,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: d,
    render: u,
    renderCache: c,
    props: h,
    data: p,
    setupState: g,
    ctx: b,
    inheritAttrs: w
  } = e, S = Ia(e);
  let k, T;
  try {
    if (l.shapeFlag & 4) {
      const x = n || a, N = x;
      k = Nt(
        u.call(
          N,
          x,
          c,
          h,
          g,
          p,
          b
        )
      ), T = o;
    } else {
      const x = t;
      k = Nt(
        x.length > 1 ? x(
          h,
          { attrs: o, slots: s, emit: d }
        ) : x(
          h,
          null
        )
      ), T = t.props ? o : rr(o);
    }
  } catch (x) {
    Xl.length = 0, Xa(x, e, 1), k = j(Yt);
  }
  let M = k;
  if (T && w !== !1) {
    const x = Object.keys(T), { shapeFlag: N } = M;
    x.length && N & 7 && (i && x.some(qn) && (T = dr(
      T,
      i
    )), M = El(M, T, !1, !0));
  }
  return l.dirs && (M = El(M, null, !1, !0), M.dirs = M.dirs ? M.dirs.concat(l.dirs) : l.dirs), l.transition && Qn(M, l.transition), k = M, Ia(S), k;
}
const rr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || za(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, dr = (e, t) => {
  const l = {};
  for (const a in e)
    (!qn(a) || !(a.slice(9) in t)) && (l[a] = e[a]);
  return l;
};
function cr(e, t, l) {
  const { props: a, children: n, component: i } = e, { props: s, children: o, patchFlag: d } = t, u = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && d >= 0) {
    if (d & 1024)
      return !0;
    if (d & 16)
      return a ? Pi(a, s, u) : !!s;
    if (d & 8) {
      const c = t.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        const p = c[h];
        if (s[p] !== a[p] && !Qa(u, p))
          return !0;
      }
    }
  } else
    return (n || o) && (!o || !o.$stable) ? !0 : a === s ? !1 : a ? s ? Pi(a, s, u) : !0 : !!s;
  return !1;
}
function Pi(e, t, l) {
  const a = Object.keys(t);
  if (a.length !== Object.keys(e).length)
    return !0;
  for (let n = 0; n < a.length; n++) {
    const i = a[n];
    if (t[i] !== e[i] && !Qa(l, i))
      return !0;
  }
  return !1;
}
function fr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const a = t.subTree;
    if (a.suspense && a.suspense.activeBranch === e && (a.el = e.el), a === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const fo = (e) => e.__isSuspense;
function vr(e, t) {
  t && t.pendingBranch ? Ie(e) ? t.effects.push(...e) : t.effects.push(e) : Su(e);
}
const B = Symbol.for("v-fgt"), Za = Symbol.for("v-txt"), Yt = Symbol.for("v-cmt"), ba = Symbol.for("v-stc"), Xl = [];
let It = null;
function r(e = !1) {
  Xl.push(It = e ? null : []);
}
function mr() {
  Xl.pop(), It = Xl[Xl.length - 1] || null;
}
let ea = 1;
function Aa(e, t = !1) {
  ea += e, e < 0 && It && t && (It.hasOnce = !0);
}
function vo(e) {
  return e.dynamicChildren = ea > 0 ? It || xl : null, mr(), ea > 0 && It && It.push(e), e;
}
function m(e, t, l, a, n, i) {
  return vo(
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
  return vo(
    j(
      e,
      t,
      l,
      a,
      n,
      !0
    )
  );
}
function ta(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Ll(e, t) {
  return e.type === t.type && e.key === t.key;
}
const mo = ({ key: e }) => e ?? null, ka = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? at(e) || dt(e) || Ue(e) ? { i: rt, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, a = 0, n = null, i = e === B ? 0 : 1, s = !1, o = !1) {
  const d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && mo(t),
    ref: t && ka(t),
    scopeId: Ns,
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
  return o ? (ai(d, l), i & 128 && e.normalize(d)) : l && (d.shapeFlag |= at(l) ? 8 : 16), ea > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  It && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (d.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  d.patchFlag !== 32 && It.push(d), d;
}
const j = hr;
function hr(e, t = null, l = null, a = 0, n = null, i = !1) {
  if ((!e || e === Ks) && (e = Yt), ta(e)) {
    const o = El(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && ai(o, l), ea > 0 && !i && It && (o.shapeFlag & 6 ? It[It.indexOf(e)] = o : It.push(o)), o.patchFlag = -2, o;
  }
  if (Vr(e) && (e = e.__vccOpts), t) {
    t = pr(t);
    let { class: o, style: d } = t;
    o && !at(o) && (t.class = lt(o)), Xe(d) && (Xn(d) && !Ie(d) && (d = ct({}, d)), t.style = al(d));
  }
  const s = at(e) ? 1 : fo(e) ? 128 : xu(e) ? 64 : Xe(e) ? 4 : Ue(e) ? 2 : 0;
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
function pr(e) {
  return e ? Xn(e) || to(e) ? ct({}, e) : e : null;
}
function El(e, t, l = !1, a = !1) {
  const { props: n, ref: i, patchFlag: s, children: o, transition: d } = e, u = t ? nl(n || {}, t) : n, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && mo(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? Ie(i) ? i.concat(ka(t)) : [i, ka(t)] : ka(t)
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
    patchFlag: t && e.type !== B ? s === -1 ? 16 : s | 16 : s,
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
    ssContent: e.ssContent && El(e.ssContent),
    ssFallback: e.ssFallback && El(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return d && a && Qn(
    c,
    d.clone(c)
  ), c;
}
function X(e = " ", t = 0) {
  return j(Za, null, e, t);
}
function yr(e, t) {
  const l = j(ba, null, e);
  return l.staticCount = t, l;
}
function V(e = "", t = !1) {
  return t ? (r(), he(Yt, null, e)) : j(Yt, null, e);
}
function Nt(e) {
  return e == null || typeof e == "boolean" ? j(Yt) : Ie(e) ? j(
    B,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : ta(e) ? ll(e) : j(Za, null, String(e));
}
function ll(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : El(e);
}
function ai(e, t) {
  let l = 0;
  const { shapeFlag: a } = e;
  if (t == null)
    t = null;
  else if (Ie(t))
    l = 16;
  else if (typeof t == "object")
    if (a & 65) {
      const n = t.default;
      n && (n._c && (n._d = !1), ai(e, n()), n._c && (n._d = !0));
      return;
    } else {
      l = 32;
      const n = t._;
      !n && !to(t) ? t._ctx = rt : n === 3 && rt && (rt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ue(t) ? (t = { default: t, _ctx: rt }, l = 32) : (t = String(t), a & 64 ? (l = 16, t = [X(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function nl(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const a = e[l];
    for (const n in a)
      if (n === "class")
        t.class !== a.class && (t.class = lt([t.class, a.class]));
      else if (n === "style")
        t.style = al([t.style, a.style]);
      else if (za(n)) {
        const i = t[n], s = a[n];
        s && i !== s && !(Ie(i) && i.includes(s)) && (t[n] = i ? [].concat(i, s) : s);
      } else n !== "" && (t[n] = a[n]);
  }
  return t;
}
function Rt(e, t, l, a = null) {
  qt(e, t, 7, [
    l,
    a
  ]);
}
const gr = Zs();
let br = 0;
function kr(e, t, l) {
  const a = e.type, n = (t ? t.appContext : e.appContext) || gr, i = {
    uid: br++,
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
    scope: new Ko(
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
    propsOptions: ao(a, n),
    emitsOptions: co(a, n),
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = or.bind(null, i), e.ce && e.ce(i), i;
}
let ht = null;
const ni = () => ht || rt;
let Ea, Pn;
{
  const e = Ka(), t = (l, a) => {
    let n;
    return (n = e[l]) || (n = e[l] = []), n.push(a), (i) => {
      n.length > 1 ? n.forEach((s) => s(i)) : n[0](i);
    };
  };
  Ea = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => ht = l
  ), Pn = t(
    "__VUE_SSR_SETTERS__",
    (l) => la = l
  );
}
const oa = (e) => {
  const t = ht;
  return Ea(e), e.scope.on(), () => {
    e.scope.off(), Ea(t);
  };
}, Ti = () => {
  ht && ht.scope.off(), Ea(null);
};
function ho(e) {
  return e.vnode.shapeFlag & 4;
}
let la = !1;
function wr(e, t = !1, l = !1) {
  t && Pn(t);
  const { props: a, children: n } = e.vnode, i = ho(e);
  Ju(e, a, i, t), Qu(e, n, l || t);
  const s = i ? Cr(e, t) : void 0;
  return t && Pn(!1), s;
}
function Cr(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Du);
  const { setup: a } = l;
  if (a) {
    Gt();
    const n = e.setupContext = a.length > 1 ? Sr(e) : null, i = oa(e), s = ia(
      a,
      e,
      0,
      [
        e.props,
        n
      ]
    ), o = rs(s);
    if (Xt(), i(), (o || e.sp) && !Tl(e) && Ls(e), o) {
      if (s.then(Ti, Ti), t)
        return s.then((d) => {
          Ui(e, d);
        }).catch((d) => {
          Xa(d, e, 0);
        });
      e.asyncDep = s;
    } else
      Ui(e, s);
  } else
    po(e);
}
function Ui(e, t, l) {
  Ue(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Xe(t) && (e.setupState = As(t)), po(e);
}
function po(e, t, l) {
  const a = e.type;
  e.render || (e.render = a.render || jt);
  {
    const n = oa(e);
    Gt();
    try {
      qu(e);
    } finally {
      Xt(), n();
    }
  }
}
const $r = {
  get(e, t) {
    return mt(e, "get", ""), e[t];
  }
};
function Sr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, $r),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function _a(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(As(vu(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in Gl)
        return Gl[l](e);
    },
    has(t, l) {
      return l in t || l in Gl;
    }
  })) : e.proxy;
}
function xr(e, t = !0) {
  return Ue(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Vr(e) {
  return Ue(e) && "__vccOpts" in e;
}
const ae = (e, t) => bu(e, t, la);
function ye(e, t, l) {
  try {
    Aa(-1);
    const a = arguments.length;
    return a === 2 ? Xe(t) && !Ie(t) ? ta(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (a > 3 ? l = Array.prototype.slice.call(arguments, 2) : a === 3 && ta(l) && (l = [l]), j(e, t, l));
  } finally {
    Aa(1);
  }
}
const Ir = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Tn;
const Ai = typeof window < "u" && window.trustedTypes;
if (Ai)
  try {
    Tn = /* @__PURE__ */ Ai.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const yo = Tn ? (e) => Tn.createHTML(e) : (e) => e, Pr = "http://www.w3.org/2000/svg", Tr = "http://www.w3.org/1998/Math/MathML", Ht = typeof document < "u" ? document : null, Ei = Ht && /* @__PURE__ */ Ht.createElement("template"), Ur = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, a) => {
    const n = t === "svg" ? Ht.createElementNS(Pr, e) : t === "mathml" ? Ht.createElementNS(Tr, e) : l ? Ht.createElement(e, { is: l }) : Ht.createElement(e);
    return e === "select" && a && a.multiple != null && n.setAttribute("multiple", a.multiple), n;
  },
  createText: (e) => Ht.createTextNode(e),
  createComment: (e) => Ht.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Ht.querySelector(e),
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
      Ei.innerHTML = yo(
        a === "svg" ? `<svg>${e}</svg>` : a === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Ei.content;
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
}, Ar = Symbol("_vtc");
function Er(e, t, l) {
  const a = e[Ar];
  a && (t = (t ? [t, ...a] : [...a]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const Oa = Symbol("_vod"), go = Symbol("_vsh"), yl = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[Oa] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : Fl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: a }) {
    !t != !l && (a ? t ? (a.beforeEnter(e), Fl(e, !0), a.enter(e)) : a.leave(e, () => {
      Fl(e, !1);
    }) : Fl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Fl(e, t);
  }
};
function Fl(e, t) {
  e.style.display = t ? e[Oa] : "none", e[go] = !t;
}
const Or = Symbol(""), Rr = /(?:^|;)\s*display\s*:/;
function Mr(e, t, l) {
  const a = e.style, n = at(l);
  let i = !1;
  if (l && !n) {
    if (t)
      if (at(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && wa(a, o, "");
        }
      else
        for (const s in t)
          l[s] == null && wa(a, s, "");
    for (const s in l)
      s === "display" && (i = !0), wa(a, s, l[s]);
  } else if (n) {
    if (t !== l) {
      const s = a[Or];
      s && (l += ";" + s), a.cssText = l, i = Rr.test(l);
    }
  } else t && e.removeAttribute("style");
  Oa in e && (e[Oa] = i ? a.display : "", e[go] && (a.display = "none"));
}
const Oi = /\s*!important$/;
function wa(e, t, l) {
  if (Ie(l))
    l.forEach((a) => wa(e, t, a));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const a = Nr(e, t);
    Oi.test(l) ? e.setProperty(
      _t(a),
      l.replace(Oi, ""),
      "important"
    ) : e[a] = l;
  }
}
const Ri = ["Webkit", "Moz", "ms"], dn = {};
function Nr(e, t) {
  const l = dn[t];
  if (l)
    return l;
  let a = Tt(t);
  if (a !== "filter" && a in e)
    return dn[t] = a;
  a = Wa(a);
  for (let n = 0; n < Ri.length; n++) {
    const i = Ri[n] + a;
    if (i in e)
      return dn[t] = i;
  }
  return t;
}
const Mi = "http://www.w3.org/1999/xlink";
function Ni(e, t, l, a, n, i = Ho(t)) {
  a && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(Mi, t.slice(6, t.length)) : e.setAttributeNS(Mi, t, l) : l == null || i && !vs(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Ot(l) ? String(l) : l
  );
}
function ji(e, t, l, a, n) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? yo(l) : l);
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
    o === "boolean" ? l = vs(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(n || t);
}
function Jt(e, t, l, a) {
  e.addEventListener(t, l, a);
}
function jr(e, t, l, a) {
  e.removeEventListener(t, l, a);
}
const Di = Symbol("_vei");
function Dr(e, t, l, a, n = null) {
  const i = e[Di] || (e[Di] = {}), s = i[t];
  if (a && s)
    s.value = a;
  else {
    const [o, d] = qr(t);
    if (a) {
      const u = i[t] = Br(
        a,
        n
      );
      Jt(e, o, u, d);
    } else s && (jr(e, o, s, d), i[t] = void 0);
  }
}
const qi = /(?:Once|Passive|Capture)$/;
function qr(e) {
  let t;
  if (qi.test(e)) {
    t = {};
    let a;
    for (; a = e.match(qi); )
      e = e.slice(0, e.length - a[0].length), t[a[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : _t(e.slice(2)), t];
}
let cn = 0;
const Lr = /* @__PURE__ */ Promise.resolve(), Fr = () => cn || (Lr.then(() => cn = 0), cn = Date.now());
function Br(e, t) {
  const l = (a) => {
    if (!a._vts)
      a._vts = Date.now();
    else if (a._vts <= l.attached)
      return;
    qt(
      zr(a, l.value),
      t,
      5,
      [a]
    );
  };
  return l.value = e, l.attached = Fr(), l;
}
function zr(e, t) {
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
const Li = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Hr = (e, t, l, a, n, i) => {
  const s = n === "svg";
  t === "class" ? Er(e, a, s) : t === "style" ? Mr(e, l, a) : za(t) ? qn(t) || Dr(e, t, l, a, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Wr(e, t, a, s)) ? (ji(e, t, a), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ni(e, t, a, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !at(a)) ? ji(e, Tt(t), a, i, t) : (t === "true-value" ? e._trueValue = a : t === "false-value" && (e._falseValue = a), Ni(e, t, a, s));
};
function Wr(e, t, l, a) {
  if (a)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Li(t) && Ue(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const n = e.tagName;
    if (n === "IMG" || n === "VIDEO" || n === "CANVAS" || n === "SOURCE")
      return !1;
  }
  return Li(t) && at(l) ? !1 : t in e;
}
const ul = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ie(t) ? (l) => pa(t, l) : t;
};
function Kr(e) {
  e.target.composing = !0;
}
function Fi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const At = Symbol("_assign"), qe = {
  created(e, { modifiers: { lazy: t, trim: l, number: a } }, n) {
    e[At] = ul(n);
    const i = a || n.props && n.props.type === "number";
    Jt(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = $a(o)), e[At](o);
    }), l && Jt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Jt(e, "compositionstart", Kr), Jt(e, "compositionend", Fi), Jt(e, "change", Fi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: a, trim: n, number: i } }, s) {
    if (e[At] = ul(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? $a(e.value) : e.value, d = t ?? "";
    o !== d && (document.activeElement === e && e.type !== "range" && (a && t === l || n && e.value.trim() === d) || (e.value = d));
  }
}, Ra = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[At] = ul(l), Jt(e, "change", () => {
      const a = e._modelValue, n = Ol(e), i = e.checked, s = e[At];
      if (Ie(a)) {
        const o = Bn(a, n), d = o !== -1;
        if (i && !d)
          s(a.concat(n));
        else if (!i && d) {
          const u = [...a];
          u.splice(o, 1), s(u);
        }
      } else if (Ml(a)) {
        const o = new Set(a);
        i ? o.add(n) : o.delete(n), s(o);
      } else
        s(ko(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Bi,
  beforeUpdate(e, t, l) {
    e[At] = ul(l), Bi(e, t, l);
  }
};
function Bi(e, { value: t, oldValue: l }, a) {
  e._modelValue = t;
  let n;
  if (Ie(t))
    n = Bn(t, a.props.value) > -1;
  else if (Ml(t))
    n = t.has(a.props.value);
  else {
    if (t === l) return;
    n = gl(t, ko(e, !0));
  }
  e.checked !== n && (e.checked = n);
}
const bo = {
  created(e, { value: t }, l) {
    e.checked = gl(t, l.props.value), e[At] = ul(l), Jt(e, "change", () => {
      e[At](Ol(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, a) {
    e[At] = ul(a), t !== l && (e.checked = gl(t, a.props.value));
  }
}, st = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, a) {
    const n = Ml(t);
    Jt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? $a(Ol(s)) : Ol(s)
      );
      e[At](
        e.multiple ? n ? new Set(i) : i : i[0]
      ), e._assigning = !0, Nl(() => {
        e._assigning = !1;
      });
    }), e[At] = ul(a);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    zi(e, t);
  },
  beforeUpdate(e, t, l) {
    e[At] = ul(l);
  },
  updated(e, { value: t }) {
    e._assigning || zi(e, t);
  }
};
function zi(e, t) {
  const l = e.multiple, a = Ie(t);
  if (!(l && !a && !Ml(t))) {
    for (let n = 0, i = e.options.length; n < i; n++) {
      const s = e.options[n], o = Ol(s);
      if (l)
        if (a) {
          const d = typeof o;
          d === "string" || d === "number" ? s.selected = t.some((u) => String(u) === String(o)) : s.selected = Bn(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (gl(Ol(s), t)) {
        e.selectedIndex !== n && (e.selectedIndex = n);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Ol(e) {
  return "_value" in e ? e._value : e.value;
}
function ko(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const wo = {
  created(e, t, l) {
    va(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    va(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, a) {
    va(e, t, l, a, "beforeUpdate");
  },
  updated(e, t, l, a) {
    va(e, t, l, a, "updated");
  }
};
function Jr(e, t) {
  switch (e) {
    case "SELECT":
      return st;
    case "TEXTAREA":
      return qe;
    default:
      switch (t) {
        case "checkbox":
          return Ra;
        case "radio":
          return bo;
        default:
          return qe;
      }
  }
}
function va(e, t, l, a, n) {
  const s = Jr(
    e.tagName,
    l.props && l.props.type
  )[n];
  s && s(e, t, l, a);
}
const Gr = ["ctrl", "shift", "alt", "meta"], Xr = {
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
  exact: (e, t) => Gr.some((l) => e[`${l}Key`] && !t.includes(l))
}, Ee = (e, t) => {
  const l = e._withMods || (e._withMods = {}), a = t.join(".");
  return l[a] || (l[a] = ((n, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = Xr[t[s]];
      if (o && o(n, t)) return;
    }
    return e(n, ...i);
  }));
}, Yr = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Qt = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), a = t.join(".");
  return l[a] || (l[a] = ((n) => {
    if (!("key" in n))
      return;
    const i = _t(n.key);
    if (t.some(
      (s) => s === i || Yr[s] === i
    ))
      return e(n);
  }));
}, Qr = /* @__PURE__ */ ct({ patchProp: Hr }, Ur);
let Hi;
function Zr() {
  return Hi || (Hi = _u(Qr));
}
const aa = ((...e) => {
  const t = Zr().createApp(...e), { mount: l } = t;
  return t.mount = (a) => {
    const n = ed(a);
    if (!n) return;
    const i = t._component;
    !Ue(i) && !i.render && !i.template && (i.template = n.innerHTML), n.nodeType === 1 && (n.textContent = "");
    const s = l(n, !1, _r(n));
    return n instanceof Element && (n.removeAttribute("v-cloak"), n.setAttribute("data-v-app", "")), s;
  }, t;
});
function _r(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ed(e) {
  return at(e) ? document.querySelector(e) : e;
}
const td = ["aria-labelledby"], ld = { class: "between" }, ad = ["id"], Zt = {
  __name: "Overlay",
  props: /* @__PURE__ */ ot({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ft(e, "modelValue"), l = P(), a = sa();
    let n;
    return Zn(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Be(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (n = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (r(), m("dialog", {
      ref_key: "el",
      ref: l,
      class: lt(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": H(a),
      onClose: s[2] || (s[2] = (o) => {
        var d;
        t.value = !1, (d = H(n)) == null || d.focus();
      }),
      onClick: s[3] || (s[3] = Ee((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", ld, [
          v("h2", { id: H(a) }, f(e.title), 9, ad),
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
    ], 42, td));
  }
}, nd = {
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
}, Co = {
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
}, Wi = {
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
}, Vt = (e, t) => t(nd[e] || Co[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), id = {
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
function sd(e, t, l, a, n, i) {
  var o, d;
  const s = [];
  for (const [u, c] of Object.entries(e.paths))
    if (!(u.includes("/Me/") || u.startsWith("/my-") || u.includes("WalletTopUps") && t !== "order" || u.includes("/Debug/") || u.includes("/Callback/") || u.startsWith("/callback/")) && !(t === "wishlist" && u !== "/admin/api/popular-wishes") && !(t === "identity" && !u.startsWith("/admin/api/sessions")) && !(t === "catalog" && !u.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && u !== "/checkout/api/moderation" || t === "ratings" && u !== "/checkout/api/ratings/pending") && !(t === "notification" && u !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(u)) && !(t === "integration" && !u.startsWith("/integration/")) && !(t === "payment" && u === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(u) || !n && u.startsWith("/signing-keys/"))))
      for (const [h, p] of Object.entries(c)) {
        if (!a && h !== "get") continue;
        const g = u.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((N) => !N.startsWith("{")), b = g[0], w = g.at(-1), S = {
          get: u.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], k = l(
          id[u] || (Wi[w] ? (["keys", "Preferences"].includes(w) ? S + " " : "") + Wi[w] : g.length > 1 ? S + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[w] || w) : S) + " " + (Co[b] || { api: "فروشگاه", media: "رسانه" }[b] || b),
          h.toUpperCase() + " · " + g.join(" / ")
        ), T = ((o = p.requestBody) == null ? void 0 : o.content) || {}, M = Un(e, ((d = T["application/json"]) == null ? void 0 : d.schema) || {}), x = (p.parameters || []).filter(
          (N) => ["path", "query"].includes(N.in) && !(u === "/tickets/search" && N.name === "preview")
        );
        s.push({
          title: k,
          method: h,
          path: u,
          resource: b,
          params: x,
          schema: M,
          binary: !!p.requestBody && !T["application/json"],
          key: h + " " + u
        });
      }
  return s;
}
function Un(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function Ma(e) {
  return Array.isArray(e) ? e.map(Ma) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, Ma(l)])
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
const od = ["title", "disabled"], ud = ["src"], rd = { key: 0 }, dd = { class: "portrait-editor" }, cd = ["src"], fd = ["disabled"], vd = ["disabled"], md = {
  key: 0,
  role: "alert"
}, hd = ["disabled"], fn = "/admin/api/me", pd = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = P(), l = P({}), a = P(!1), n = P(!1), i = P("");
    St(async () => {
      try {
        t.value = await He(fn);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    });
    async function s(d) {
      const u = d.target.files[0];
      if (d.target.value = "", !u) return;
      n.value = !0, i.value = "";
      let c;
      try {
        if (u.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(u.type)) throw Error();
        c = await createImageBitmap(u);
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
          const d = { name: l.value.name.trim(), phone: l.value.phone.replace(/[۰-۹٠-٩]/g, (u) => u.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (d.portrait = l.value.portrait), await He(fn, "put", d), t.value = await He(fn), a.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          n.value = !1;
        }
      }
    }
    return (d, u) => {
      var c, h, p;
      return r(), m(B, null, [
        v("button", {
          class: "profile-button",
          title: i.value || e.t("نمایهٔ من", "My profile"),
          disabled: !t.value,
          onClick: u[0] || (u[0] = (g) => {
            l.value = { ...t.value }, i.value = "", a.value = !0;
          })
        }, [
          (c = t.value) != null && c.portrait ? (r(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, ud)) : V("", !0),
          v("span", null, [
            v("b", null, f(e.t("کاروانک", "Carvanak")), 1),
            v("small", null, f((h = t.value) == null ? void 0 : h.name), 1),
            (p = t.value) != null && p.phone ? (r(), m("bdi", rd, f(t.value.phone), 1)) : V("", !0)
          ])
        ], 8, od),
        j(Zt, {
          modelValue: a.value,
          "onUpdate:modelValue": u[5] || (u[5] = (g) => a.value = g),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: de(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: Ee(o, ["prevent"])
            }, [
              v("div", dd, [
                l.value.portrait ? (r(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, cd)) : V("", !0),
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
                  onClick: u[1] || (u[1] = (g) => d.$refs.photoInput.click())
                }, f(e.t("انتخاب عکس", "Choose photo")), 9, fd),
                l.value.portrait ? (r(), m("button", {
                  key: 1,
                  type: "button",
                  disabled: n.value,
                  onClick: u[2] || (u[2] = (g) => l.value.portrait = "")
                }, f(e.t("حذف عکس", "Remove photo")), 9, vd)) : V("", !0)
              ]),
              v("label", null, [
                X(f(e.t("نام و نام خانوادگی", "Full name")), 1),
                we(v("input", {
                  "onUpdate:modelValue": u[3] || (u[3] = (g) => l.value.name = g),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [qe, l.value.name]
                ])
              ]),
              v("label", null, [
                X(f(e.t("شماره تماس", "Phone")), 1),
                we(v("input", {
                  "onUpdate:modelValue": u[4] || (u[4] = (g) => l.value.phone = g),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [qe, l.value.phone]
                ])
              ]),
              i.value ? (r(), m("p", md, f(i.value), 1)) : V("", !0),
              v("button", { disabled: n.value }, f(e.t("ذخیره", "Save")), 9, hd)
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
const yd = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function gd(e, t, l, a) {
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
  const u = () => {
    var g, b;
    const p = $t(t.value);
    for (const w of n) w.hidden = !$t(w.textContent + " " + w.hash + (w.hash === "#support" ? " تیکت" : "") + " " + (((b = (g = w.closest("details")) == null ? void 0 : g.querySelector("summary")) == null ? void 0 : b.textContent) || "")).includes(p);
    for (const w of i)
      w.hidden = !w.querySelector("a:not([hidden])"), w.open = p ? !w.hidden : !!o[w.dataset.group] || !!w.querySelector("[aria-current]");
    c.textContent = n.some((w) => !w.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [p, g, b] of [...yd, ["سایر", "Other", ""]]) {
    const w = [...s].filter((N) => !b || b.split(" ").includes(N.hash.slice(1)));
    if (!w.length) continue;
    const S = document.createElement("details"), k = document.createElement("summary");
    S.dataset.group = g, k.textContent = l(p, g);
    const T = document.createElement("small");
    T.className = "nav-count", T.textContent = w.length.toLocaleString(document.documentElement.lang), k.append(T), S.append(k);
    const M = /* @__PURE__ */ new Map(), x = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const N of w) {
      const L = N.dataset.module || "";
      if (g === "Locations" || !x[L] || w.filter((W) => W.dataset.module === L).length < 2) {
        S.append(N);
        continue;
      }
      if (!M.has(L)) {
        const W = document.createElement("details"), z = document.createElement("summary");
        W.dataset.group = g + "-" + L;
        const ie = document.createElement("span");
        ie.textContent = x[L], ie.className = "branch-title", z.append(ie), W.append(z), S.append(W), M.set(L, W), i.push(W), W.open = o[W.dataset.group] ?? !0, o[W.dataset.group] = W.open, z.addEventListener("click", () => {
          t.value || (o[W.dataset.group] = !W.open, d());
        });
      }
      M.get(L).append(N);
    }
    for (const N of w) s.delete(N);
    S.open = o[g] ?? i.length === 0, o[g] = S.open, k.addEventListener("click", () => {
      $t(t.value) || (o[g] = !S.open, d());
    }), i.push(S), e.append(S);
  }
  const c = document.createElement("span");
  c.className = "search-empty", c.setAttribute("role", "status"), e.append(c);
  const h = () => {
    t.value = "", u();
  };
  t.addEventListener("input", u), t.addEventListener("keydown", (p) => {
    var g;
    p.isComposing || (p.key === "Escape" && h(), p.key === "Enter" && ((g = e.querySelector("a:not([hidden])")) == null || g.click()));
  });
  for (const p of n) p.addEventListener("click", h);
  return function(g) {
    var b;
    for (const w of n)
      if (w.hash === g) {
        w.setAttribute("aria-current", "page");
        const S = w.closest("details");
        if (S) {
          S.open = !0;
          const k = (b = S.parentElement) == null ? void 0 : b.closest("details");
          k && (k.open = !0);
        }
        e.clientHeight && (e.scrollTop += w.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else w.removeAttribute("aria-current");
  };
}
const bd = ["for"], kd = { class: "ck-entry" }, wd = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Cd = ["disabled"], $d = ["aria-label", "disabled"], Sd = ["aria-label", "aria-multiselectable", "aria-busy", "id"], xd = ["role", "aria-label"], Vd = { key: 0 }, Id = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], Pd = { "aria-hidden": "true" }, Td = {
  key: 0,
  role: "status"
}, Ud = {
  key: 0,
  class: "ck-chips"
}, Ad = ["disabled", "aria-label", "onClick"], Ed = {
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
    const l = e, a = ft(e, "modelValue"), n = t, i = sa(), s = P(), o = P(), d = P(!1), u = P(""), c = P(-1), h = ae(
      () => l.multiple ? a.value ?? [] : a.value == null ? [] : [a.value]
    ), p = ae(
      () => l.options.map(
        (G) => typeof G == "string" ? { value: G, label: G } : G
      )
    ), g = ae(
      () => new Map(p.value.map((G) => [G.value, G.label]))
    ), b = ae(
      () => p.value.map((G) => {
        const R = l.grouped ? G.group || "سایر" : "";
        return {
          item: G,
          key: R,
          term: $t(G.label + " " + R + " " + (G.keywords || ""))
        };
      })
    ), w = ae(() => {
      const G = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const R = $t(u.value);
      for (const { item: E, key: F, term: ve } of b.value)
        ve.includes(R) && (G.has(F) || G.set(F, []), G.get(F).push(E));
      let q = 0;
      return Array.from(G, ([E, F]) => ({
        name: E,
        rows: F.map((ve) => ({ ...ve, index: q++ }))
      }));
    }), S = ae(() => w.value.flatMap((G) => G.rows)), k = (G) => h.value.includes(G.value), T = (G) => G.disabled || !k(G) && l.multiple && l.max != null && h.value.length >= l.max, M = ae(() => S.value.filter((G) => !T(G)));
    function x(G) {
      c.value = G, Nl(
        () => {
          var R, q;
          return (q = (R = s.value) == null ? void 0 : R.querySelector('[data-active="true"]')) == null ? void 0 : q.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function N() {
      var G;
      x(((G = M.value.find(k) || M.value[0]) == null ? void 0 : G.index) ?? -1);
    }
    Be(M, () => {
      d.value && N();
    }), Be(u, (G) => n("search", G)), Be(
      () => l.disabled,
      (G) => {
        G && W();
      }
    );
    function L() {
      l.disabled || d.value || (d.value = !0, N());
    }
    function W() {
      d.value = !1, u.value = "", c.value = -1;
    }
    function z(G) {
      a.value = h.value.filter((R) => R !== G), o.value.focus();
    }
    function ie(G) {
      !G || T(G) || (l.multiple ? (k(G) ? z(G.value) : a.value = [...h.value, G.value], u.value = "") : (a.value = G.value, W()), o.value.focus());
    }
    function fe(G) {
      if (G.isComposing) return;
      if (G.key === "Backspace" && l.multiple && !u.value && h.value.length) {
        G.preventDefault(), z(h.value.at(-1));
        return;
      }
      if (G.key === "Escape" && d.value) {
        G.preventDefault(), G.stopPropagation(), W();
        return;
      }
      if (G.key === "Tab") {
        W();
        return;
      }
      if (G.key === "Enter" || !l.searchable && G.key === " ") {
        G.preventDefault(), d.value ? ie(S.value[c.value]) : L();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(G.key) || l.searchable && ["Home", "End"].includes(G.key) && u.value)
        return;
      G.preventDefault();
      const R = M.value, q = d.value;
      if (L(), !R.length) return;
      const E = R.findIndex((ve) => ve.index === c.value), F = G.key === "Home" ? 0 : G.key === "End" ? R.length - 1 : q ? (E + (G.key === "ArrowDown" ? 1 : -1) + R.length) % R.length : G.key === "ArrowUp" ? R.length - 1 : Math.max(E, 0);
      x(R[F].index);
    }
    function pe(G) {
      var R;
      !s.value.contains(G.target) && !((R = s.value.closest("dialog")) != null && R.contains(G.target)) && W();
    }
    return St(() => document.addEventListener("pointerdown", pe)), Ft(() => document.removeEventListener("pointerdown", pe)), (G, R) => (r(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: R[5] || (R[5] = (q) => {
        s.value.contains(q.relatedTarget) || W();
      })
    }, [
      v("label", { for: H(i) }, f(e.label), 9, bd),
      v("div", kd, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((q) => q != null && q !== ""),
          id: H(i),
          "aria-expanded": d.value,
          "aria-controls": H(i) + "-list",
          "aria-activedescendant": d.value && c.value >= 0 ? H(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: d.value && e.searchable ? u.value : e.multiple ? "" : g.value.get(a.value) ?? a.value ?? "",
          placeholder: d.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: fe,
          onClick: L,
          onInput: R[0] || (R[0] = (q) => {
            L(), u.value = q.target.value;
          })
        }, null, 40, wd),
        e.clearable && h.value.length ? (r(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: R[1] || (R[1] = (q) => {
            a.value = e.multiple ? [] : null, W(), o.value.focus();
          })
        }, " × ", 8, Cd)) : V("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": d.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: R[2] || (R[2] = Ee(() => {
          }, ["prevent"])),
          onClick: R[3] || (R[3] = (q) => {
            o.value.focus(), d.value ? W() : L();
          })
        }, [...R[6] || (R[6] = [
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
        ])], 40, $d)
      ]),
      we(v("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: H(i) + "-list",
        onMousedown: R[4] || (R[4] = Ee(() => {
        }, ["prevent"]))
      }, [
        (r(!0), m(B, null, ue(w.value, (q) => (r(), m("div", {
          key: q.name,
          role: q.name ? "group" : void 0,
          "aria-label": q.name || void 0
        }, [
          q.name ? (r(), m("strong", Vd, f(q.name), 1)) : V("", !0),
          (r(!0), m(B, null, ue(q.rows, (E) => (r(), m("div", {
            key: E.value,
            role: "option",
            id: H(i) + "-opt" + E.index,
            "aria-selected": k(E),
            "aria-disabled": !!T(E),
            "data-active": c.value === E.index,
            onClick: (F) => ie(E)
          }, [
            X(f(E.label), 1),
            v("span", Pd, f(k(E) ? "✓" : ""), 1)
          ], 8, Id))), 128))
        ], 8, xd))), 128)),
        S.value.length ? V("", !0) : (r(), m("p", Td, f(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Sd), [
        [yl, d.value]
      ]),
      e.multiple && h.value.length ? (r(), m("div", Ud, [
        (r(!0), m(B, null, ue(h.value, (q) => (r(), m("span", {
          class: "pill",
          key: q
        }, [
          X(f(g.value.get(q) ?? q), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(q) ?? q),
            onClick: (E) => z(q)
          }, " × ", 8, Ad)
        ]))), 128))
      ])) : V("", !0),
      e.multiple && e.max != null ? (r(), m("small", Ed, f(h.value.length) + " از " + f(e.max) + " انتخاب شده", 1)) : V("", !0)
    ], 544));
  }
}, Ze = {
  __name: "SelectBox",
  setup(e) {
    const t = P(), l = $l([]), a = P(), n = P(""), i = P(!1), s = P(!1);
    let o = "";
    function d() {
      var b, w, S;
      const c = (b = t.value) == null ? void 0 : b.querySelector("select");
      if (!c) return;
      const h = Array.from(c.options, (k, T) => ({ label: k.label, value: T, disabled: k.disabled })), p = JSON.stringify(h);
      p !== o && (l.value = h, o = p), a.value = c.selectedIndex < 0 ? null : c.selectedIndex, i.value = c.disabled, s.value = c.required && !c.value;
      const g = c.closest("label");
      n.value = c.getAttribute("aria-label") || ((S = (w = g == null ? void 0 : g.firstChild) == null ? void 0 : w.textContent) == null ? void 0 : S.trim()) || c.name || "انتخاب";
    }
    function u(c) {
      const h = t.value.querySelector("select");
      h.selectedIndex = c, h.dispatchEvent(new Event("change", { bubbles: !0 })), Nl(d);
    }
    return St(d), zs(d), (c, h) => (r(), m("span", {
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
      j(Dt, {
        label: n.value,
        options: l.value,
        disabled: i.value,
        required: s.value,
        searchable: l.value.length > 6,
        "model-value": a.value,
        "onUpdate:modelValue": u
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, Od = ["width", "height"], Rd = ["innerHTML"], Md = ["href"], ze = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (l, a) => (r(), m("svg", {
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
      H(t) ? (r(), m("g", {
        key: 0,
        innerHTML: H(t)[e.name]
      }, null, 8, Rd)) : (r(), m("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Md))
    ], 8, Od));
  }
}, Nd = { class: "dt-photo" }, jd = ["src", "alt"], Ki = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = P(!1);
    return Be(
      () => t.src,
      () => l.value = !1
    ), (a, n) => (r(), m("span", Nd, [
      e.src && !l.value ? (r(), m("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: n[0] || (n[0] = (i) => l.value = !0)
      }, null, 40, jd)) : (r(), he(ze, {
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
          String(w).replace(/[۰-۹٠-٩]/g, (S) => S.charCodeAt(0) & 15)
        ) : String;
        for (const w of ["min", "max"]) {
          if (g[w] == null || g[w] === "") continue;
          const S = b(g[w]);
          d.push(
            (k) => k[h] != null && k[h] !== "" && (w === "min" ? b(k[h]) >= S : b(k[h]) <= S)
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
  const u = s || d.length ? e.filter(
    (h) => d.every((p) => p(h)) && (!s || o.some((p) => $t(h[p.key]).includes(s)))
  ) : e;
  if (!n.length) return u;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return u.slice().sort((h, p) => {
    for (const { key: g, desc: b } of n) {
      const w = h[g], S = p[g];
      if (w == null && S == null) continue;
      if (w == null || S == null) return w == null ? 1 : -1;
      const k = typeof w == "number" && typeof S == "number" ? w - S : c(w, S);
      if (k) return b ? -k : k;
    }
    return 0;
  });
}
function qd(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function Ld(e, t, l) {
  const a = e.find((i) => i.key === t), n = l ? e.slice() : [];
  return a ? a.desc ? n.filter((i) => i.key !== t) : l ? n.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...n, { key: t, desc: !1 }];
}
function Fd(e, t) {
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
function ma(e, t = {}) {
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
const bl = ({ tone: e = "info", toast: t }, { slots: l, emit: a }) => {
  var n;
  return ye(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (n = l.default) == null ? void 0 : n.call(l),
      t && ye(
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
bl.props = { tone: String, toast: Boolean };
bl.emits = ["dismiss"];
const An = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ye("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ye("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ye("span", { class: e ? "ck-hidden" : "" }, t)
]);
An.props = { skeleton: Boolean, label: String };
const ii = ({ title: e }, { slots: t }) => {
  var l, a;
  return ye("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    ye("h3", e),
    (a = t.default) == null ? void 0 : a.call(t)
  ]);
};
ii.props = ["title"];
const ua = ({ modelValue: e, total: t, edges: l, label: a = "صفحه‌بندی", locale: n = "fa" }, { emit: i }) => {
  const s = (d, u) => ye(
    "button",
    {
      type: "button",
      "aria-label": u || (n === "fa" ? "صفحهٔ " : "Page ") + d.toLocaleString(n),
      disabled: d < 1 || d > t || l && !!u && d === e,
      "aria-current": !u && e === d ? "page" : void 0,
      onClick: () => i("update:modelValue", d)
    },
    u ? ye("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(u) === (n === "fa") ? "rotate(180deg)" : "none" } }, [ye("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(u) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : d.toLocaleString(n)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return ye("nav", { class: "ck-pages", "aria-label": a }, [
    l && s(1, n === "fa" ? "اول" : "First"),
    s(e - 1, n === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (d, u) => s(o + u)),
    s(e + 1, n === "fa" ? "بعدی" : "Next"),
    l && s(t, n === "fa" ? "آخر" : "Last")
  ]);
};
ua.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
ua.emits = ["update:modelValue"];
const Bd = { class: "ck-search" }, zd = ["aria-label", "placeholder", "onKeydown"], $o = {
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
    return Ft(() => clearTimeout(n)), (d, u) => (r(), m("label", Bd, [
      gt(d.$slots, "default"),
      we(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (c) => a.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Qt(Ee(i, ["prevent"]), ["enter"]),
          Qt(Ee(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, zd), [
        [qe, a.value]
      ])
    ]));
  }
}, Hd = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Wd = {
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
    return (t, l) => (r(), m("button", {
      type: e.type,
      class: lt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (r(), m("span", Wd)) : gt(t.$slots, "icon", { key: 1 }),
      gt(t.$slots, "default")
    ], 10, Hd));
  }
}, il = 864e5, Kd = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), Jd = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Sl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function en(e) {
  const {
    month: t,
    day: l,
    year: a
  } = Object.fromEntries(
    Kd.formatToParts(e * il).map((n) => [n.type, Number(n.value)])
  );
  return { year: a, month: t, date: l };
}
const En = (e) => new Date(e * il).toISOString().slice(0, 10), ha = (e) => Date.parse(e + "T00:00:00Z") / il;
function vn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / il;
}
function Gd(e) {
  const { year: t, month: l, date: a } = en(e);
  return Sl(
    [t, String(l).padStart(2, "0"), String(a).padStart(2, "0")].join(
      "/"
    )
  );
}
function tn(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / il;
  return l - en(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Ji = tn(1200), Gi = tn(1600) - 1, mn = (e) => (e % 7 + 12) % 7;
function So(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Xd(e) {
  const t = So(e);
  if (!t) return null;
  const [l, a, n] = t;
  if (l < 1200 || l > 1599 || a < 1 || a > 12 || n < 1 || n > 31) return null;
  const i = tn(l, a) + n - 1;
  return en(i).month === a ? i : null;
}
const Yd = { months: Jd, parts: en, start: tn, display: Gd, parse: Xd }, xo = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * il);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / il;
  },
  display(e) {
    return Sl(En(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = So(e);
    if (!t) return null;
    const [l, a, n] = t;
    if (l < 1e3 || a < 1 || a > 12 || n < 1 || n > 31) return null;
    const i = Date.UTC(l, a - 1, n) / il;
    return xo.parts(i).month === a ? i : null;
  }
}, Qd = { class: "ck-field" }, Zd = ["for"], _d = { class: "ck-date" }, ec = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], tc = ["aria-label", "disabled"], lc = ["id"], ac = ["aria-label"], nc = { class: "between" }, ic = { class: "ck-month" }, sc = ["disabled"], oc = ["value"], uc = ["value", "disabled"], rc = ["value"], dc = ["value"], cc = ["disabled"], fc = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], vc = { class: "ck-actions" }, mc = ["disabled"], Na = {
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
      () => t.calendar === "gregory" ? xo : Yd
    ), a = ($) => l.value.parts($), n = ($, U) => l.value.start($, U), i = ($) => l.value.display($), s = ($) => l.value.parse($), o = ae(() => l.value.months), d = ft(e, "modelValue"), u = sa(), c = P(), h = P(), p = P(""), g = P(""), b = P(vn()), w = P(vn()), S = ae(
      () => t.min ? Math.max(Ji, ha(t.min)) : Ji
    ), k = ae(
      () => t.max ? Math.min(Gi, ha(t.max)) : Gi
    ), T = ae(() => d.value ? ha(d.value) : null), M = ae(() => a(b.value)), x = ae(() => n(M.value.year, M.value.month)), N = ae(
      () => M.value.month === 12 ? n(M.value.year + 1) : n(M.value.year, M.value.month + 1)
    ), L = ae(
      () => Array.from(
        { length: Math.max(0, a(k.value).year - a(S.value).year + 1) },
        ($, U) => a(S.value).year + U
      )
    );
    function W($) {
      return $ >= S.value && $ <= k.value;
    }
    function z($ = "") {
      var U;
      g.value = $, (U = h.value) == null || U.setCustomValidity($);
    }
    function ie($) {
      z(
        $ == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : W($) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Be(
      [d, h, l],
      ([$]) => {
        const U = $ ? ha($) : null;
        p.value = U === null ? "" : Number.isFinite(U) ? i(U) : $, $ ? ie(U) : z();
      },
      { immediate: !0 }
    ), Be([S, k], () => ie(s(p.value)));
    function fe() {
      const $ = s(p.value);
      ie($), g.value || (d.value = $ === null ? "" : En($), $ !== null && (p.value = i($)));
    }
    function pe($) {
      W($) && (d.value = En($), p.value = i($), z(), c.value.close());
    }
    function G() {
      p.value = "", d.value = "", z(), c.value.close(), h.value.focus();
    }
    function R($, U = !0) {
      b.value = Math.max(S.value, Math.min(k.value, $)), U && Nl(() => {
        var I;
        return (I = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : I.focus();
      });
    }
    function q() {
      w.value = vn(), c.value.showModal(), R(Number.isFinite(T.value) ? T.value : w.value);
    }
    function E($, U, I = !1) {
      const ee = U === 12 ? n($ + 1) : n($, U + 1);
      R(Math.min(n($, U) + M.value.date - 1, ee - 1), I);
    }
    function F($, U = !1) {
      const { year: I, month: ee } = a($ > 0 ? N.value : x.value - 1);
      E(I, ee, U);
    }
    function ve($) {
      const U = b.value, I = getComputedStyle(c.value).direction === "rtl", ee = {
        ArrowLeft: I ? 1 : -1,
        ArrowRight: I ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -mn(U),
        End: 6 - mn(U)
      }[$.key];
      if (ee !== void 0) R(U + ee);
      else if (["PageUp", "PageDown"].includes($.key)) {
        const be = $.key === "PageUp" ? -1 : 1;
        $.shiftKey ? E(M.value.year + be, M.value.month, !0) : F(be, !0);
      } else return;
      $.preventDefault();
    }
    return ($, U) => (r(), m("div", Qd, [
      v("label", { for: H(u) }, f(e.label), 9, Zd),
      v("div", _d, [
        we(v("input", {
          ref_key: "input",
          ref: h,
          id: H(u),
          "onUpdate:modelValue": U[0] || (U[0] = (I) => p.value = I),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": H(u) + "hint",
          onInput: U[1] || (U[1] = (I) => z()),
          onInvalid: U[2] || (U[2] = (I) => ie(s(p.value))),
          onBlur: fe,
          onKeydown: [
            Qt(Ee(fe, ["prevent"]), ["enter"]),
            Qt(Ee(q, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, ec), [
          [qe, p.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || S.value > k.value,
          onClick: q
        }, [...U[10] || (U[10] = [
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
        ])], 8, tc)
      ]),
      v("small", {
        id: H(u) + "hint",
        "aria-live": "polite",
        class: lt({ "ck-error": g.value })
      }, f(g.value || "سال / ماه / روز"), 11, lc),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: U[9] || (U[9] = Ee((I) => c.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", nc, [
            v("strong", null, f(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: U[3] || (U[3] = (I) => c.value.close())
            }, " × ")
          ]),
          v("div", ic, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: x.value <= S.value,
              onClick: U[4] || (U[4] = (I) => F(-1))
            }, " ‹ ", 8, sc),
            j(Ze, null, {
              default: de(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: M.value.month,
                  onChange: U[5] || (U[5] = (I) => E(M.value.year, +I.target.value))
                }, [
                  (r(!0), m(B, null, ue(o.value, (I, ee) => (r(), m("option", {
                    key: I,
                    value: ee + 1,
                    disabled: ee + 1 < (M.value.year === a(S.value).year ? a(S.value).month : 1) || ee + 1 > (M.value.year === a(k.value).year ? a(k.value).month : 12)
                  }, f(I), 9, uc))), 128))
                ], 40, oc)
              ]),
              _: 1
            }),
            j(Ze, null, {
              default: de(() => [
                v("select", {
                  "aria-label": "سال",
                  value: M.value.year,
                  onChange: U[6] || (U[6] = (I) => E(+I.target.value, M.value.month))
                }, [
                  (r(!0), m(B, null, ue(L.value, (I) => (r(), m("option", {
                    key: I,
                    value: I
                  }, f(H(Sl)(I)), 9, dc))), 128))
                ], 40, rc)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: N.value > k.value,
              onClick: U[7] || (U[7] = (I) => F(1))
            }, " › ", 8, cc)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: ve
          }, [
            (r(), m(B, null, ue(["ش", "ی", "د", "س", "چ", "پ", "ج"], (I) => v("small", { key: I }, f(I), 1)), 64)),
            (r(!0), m(B, null, ue(H(mn)(x.value), (I) => (r(), m("span", {
              key: "pad" + I
            }))), 128)),
            (r(!0), m(B, null, ue(N.value - x.value, (I) => (r(), m("button", {
              type: "button",
              key: I,
              "aria-label": H(Sl)(I) + " " + o.value[M.value.month - 1] + " " + H(Sl)(M.value.year),
              tabindex: x.value + I - 1 === b.value ? 0 : -1,
              disabled: !W(x.value + I - 1),
              "aria-current": x.value + I - 1 === w.value ? "date" : void 0,
              "aria-pressed": x.value + I - 1 === T.value,
              onClick: (ee) => pe(x.value + I - 1)
            }, f(H(Sl)(I)), 9, fc))), 128))
          ], 32),
          v("div", vc, [
            v("button", {
              type: "button",
              disabled: !W(w.value),
              onClick: U[8] || (U[8] = (I) => pe(w.value))
            }, " امروز", 8, mc),
            e.required ? V("", !0) : (r(), m("button", {
              key: 0,
              type: "button",
              onClick: G
            }, " پاک کردن "))
          ])
        ])
      ], 8, ac)
    ]));
  }
}, hc = { class: "ck-field" }, pc = ["for"], yc = ["aria-required", "id", "aria-describedby", "aria-invalid"], gc = ["value"], bc = ["aria-required", "id", "aria-describedby", "aria-invalid"], kc = ["aria-required", "id", "aria-describedby", "aria-invalid"], wc = ["id"], Cc = { key: 0 }, Ge = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = ft(e, "modelValue"), l = sa();
    return (a, n) => (r(), m("div", hc, [
      v("label", { for: H(l) }, f(e.label), 9, pc),
      e.options ? (r(), he(Ze, { key: 0 }, {
        default: de(() => [
          we(v("select", nl(a.$attrs, {
            "aria-required": !!a.$attrs.required || a.$attrs.required === "",
            id: H(l),
            "onUpdate:modelValue": n[0] || (n[0] = (i) => t.value = i),
            "aria-describedby": H(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (r(!0), m(B, null, ue(e.options, (i) => (r(), m("option", {
              key: i,
              value: i
            }, f(i), 9, gc))), 128))
          ], 16, yc), [
            [st, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? we((r(), m("textarea", nl({ key: 1 }, a.$attrs, {
        "aria-required": !!a.$attrs.required || a.$attrs.required === "",
        id: H(l),
        "onUpdate:modelValue": n[1] || (n[1] = (i) => t.value = i),
        "aria-describedby": H(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, bc)), [
        [qe, t.value]
      ]) : we((r(), m("input", nl({ key: 2 }, a.$attrs, {
        "aria-required": !!a.$attrs.required || a.$attrs.required === "",
        id: H(l),
        "onUpdate:modelValue": n[2] || (n[2] = (i) => t.value = i),
        "aria-describedby": H(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, kc)), [
        [wo, t.value]
      ]),
      v("small", {
        id: H(l) + "-hint",
        class: lt({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        X(f(e.error || e.help), 1),
        e.counter && !e.error && a.$attrs.maxlength ? (r(), m("span", Cc, f(String(t.value ?? "").length) + " از " + f(a.$attrs.maxlength) + " نویسه", 1)) : V("", !0)
      ], 10, wc)
    ]));
  }
}), $c = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, Sc = { key: 1 }, xc = { class: "row" }, Vc = {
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
      for (const [d, u] of Object.entries(i.value))
        u != null && (typeof u == "object" ? Object.values(u).some((c) => c != null && c !== "") : String(u).trim()) && (o[d] = u);
      n("apply", o), a.value = !1;
    }
    return (o, d) => a.value ? (r(), m("div", $c, [
      a.value ? (r(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Ee(s, ["prevent"])
      }, [
        (r(!0), m(B, null, ue(e.columns, (u) => (r(), m(B, {
          key: u.key
        }, [
          u.options ? (r(), he(Dt, {
            key: 0,
            modelValue: i.value[u.key],
            "onUpdate:modelValue": (c) => i.value[u.key] = c,
            label: u.label,
            options: u.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : u.type === "date" || u.type === "number" ? (r(), m("fieldset", Sc, [
            v("legend", null, f(u.label), 1),
            u.type === "date" ? (r(), m(B, { key: 0 }, [
              j(Na, {
                label: "از تاریخ",
                modelValue: i.value[u.key].min,
                "onUpdate:modelValue": (c) => i.value[u.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(Na, {
                label: "تا تاریخ",
                min: i.value[u.key].min,
                modelValue: i.value[u.key].max,
                "onUpdate:modelValue": (c) => i.value[u.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (r(), m(B, { key: 1 }, [
              j(Ge, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[u.key].min,
                "onUpdate:modelValue": (c) => i.value[u.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(Ge, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[u.key].min,
                modelValue: i.value[u.key].max,
                "onUpdate:modelValue": (c) => i.value[u.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (r(), he(Ge, {
            key: 2,
            label: u.label,
            modelValue: i.value[u.key],
            "onUpdate:modelValue": (c) => i.value[u.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", xc, [
          j(_e, { type: "submit" }, {
            default: de(() => [...d[1] || (d[1] = [
              X("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          j(_e, {
            variant: "ghost",
            onClick: d[0] || (d[0] = (u) => {
              n("apply", {}), a.value = !1;
            })
          }, {
            default: de(() => [...d[2] || (d[2] = [
              X("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : V("", !0)
    ])) : V("", !0);
  }
}, Ic = ["data-view", "data-density"], Pc = { class: "dt-head" }, Tc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Uc = ["title", "aria-label", "aria-pressed", "onClick"], Ac = {
  key: 0,
  class: "dt-tools dt-primary"
}, Ec = { key: 0 }, Oc = ["aria-expanded"], Rc = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, Mc = { class: "dt-form" }, Nc = { key: 0 }, jc = { key: 1 }, Dc = ["checked", "disabled", "onChange"], qc = ["aria-pressed", "aria-label", "onClick"], Lc = ["disabled", "aria-label", "onClick"], Fc = ["disabled", "aria-label", "onClick"], Bc = { key: 2 }, zc = {
  key: 3,
  class: "dt-tools"
}, Hc = ["onClick"], Wc = {
  key: 4,
  class: "dt-tools dt-selection"
}, Kc = {
  key: 5,
  class: "dt-cardtools"
}, Jc = { key: 0 }, Gc = ["disabled", "checked", "indeterminate"], Xc = ["value"], Yc = ["onClick"], Qc = {
  key: 6,
  class: "dt-records"
}, Zc = ["onClick"], _c = { class: "dt-record-top" }, ef = ["type", "name", "aria-label", "checked", "onChange"], tf = { class: "dt-record-title" }, lf = ["aria-expanded", "onClick"], af = {
  key: 1,
  class: "dt-description"
}, nf = ["aria-label", "aria-busy"], sf = ["aria-label"], of = {
  key: 0,
  style: { width: "48px" }
}, uf = {
  key: 1,
  style: { width: "48px" }
}, rf = {
  key: 0,
  scope: "col"
}, df = ["disabled", "checked", "indeterminate"], cf = {
  key: 1,
  class: "ck-hidden"
}, ff = {
  key: 1,
  scope: "col"
}, vf = ["aria-sort"], mf = ["onClick", "title"], hf = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], pf = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, yf = { key: 0 }, gf = ["onClick"], bf = { key: 0 }, kf = ["type", "name", "aria-label", "checked", "onChange"], wf = { key: 1 }, Cf = ["aria-label", "aria-expanded", "onClick"], $f = {
  key: 2,
  class: "dt-actions"
}, Sf = { class: "record-actions" }, xf = { key: 0 }, Vf = ["colspan"], If = {
  key: 8,
  class: "dt-message"
}, Pf = {
  key: 9,
  class: "dt-message"
}, Tf = {
  key: 10,
  class: "dt-message"
}, Uf = {
  key: 11,
  class: "dt-foot"
}, Af = {
  key: 0,
  class: "page-size"
}, Ef = ["value"], Of = { "aria-live": "polite" }, Dl = {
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
    function n(K, J) {
      var y;
      !K.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((y = window.getSelection()) != null && y.toString()) && a("open", J);
    }
    const i = ft(e, "selected"), s = ae(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = P(!1), d = sa(), u = P(1), c = P(l.sizes[0]), h = P(""), p = P({}), g = P([]), b = P(/* @__PURE__ */ new Set()), w = P(!1), S = P(!1), k = $l({ rows: [], total: 0 }), T = P(!1), M = P(!1), x = P(0), N = ae(() => l.loading || T.value), L = ae(
      () => l.error || (M.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), W = (K) => K.toLocaleString(l.locale), z = (K) => K[l.rowKey], ie = ae(
      () => l.columns.filter((K) => K.filterable !== !1)
    ), fe = ae((K) => {
      const J = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? g.value : [],
        filters: s.value.filters ? { ...p.value } : {}
      };
      return K && K.search === J.search && K.locale === J.locale && JSON.stringify(K.sort) === JSON.stringify(J.sort) && JSON.stringify(K.filters) === JSON.stringify(J.filters) ? K : J;
    }), pe = ae(() => s.value.pagination ? c.value : 0);
    Be(
      [fe, pe],
      () => {
        u.value = 1, b.value.clear();
      },
      { flush: "sync" }
    ), Be(
      () => l.sizes,
      (K) => {
        K.includes(c.value) || (c.value = K[0]);
      }
    ), Be(
      () => s.value.selection,
      () => i.value = []
    ), Be(
      () => s.value.multiSort,
      (K) => {
        K || (g.value = g.value.slice(0, 1));
      }
    );
    const G = ae(
      () => l.loadPage ? k.value.rows : Dd(l.rows, l.columns, fe.value)
    ), R = ae(
      () => l.loadPage ? k.value.total : G.value.length
    ), q = ae(
      () => pe.value ? Math.max(1, Math.ceil(R.value / pe.value)) : 1
    );
    Be([u], () => b.value.clear()), Be(q, (K) => {
      u.value > K && (u.value = K);
    });
    const E = ae(
      () => l.loadPage ? G.value : qd(G.value, u.value, pe.value)
    );
    Be(E, (K) => a("visible", K), { immediate: !0 }), Be(
      [() => l.loadPage, fe, u, pe, x],
      async ([K, J, y, O], se, ke) => {
        if (T.value = !1, M.value = !1, !K) return;
        const me = new AbortController();
        ke(() => me.abort()), T.value = !0;
        try {
          const Fe = await K(
            {
              ...J,
              sort: JSON.parse(JSON.stringify(J.sort)),
              filters: JSON.parse(JSON.stringify(J.filters)),
              page: y,
              size: O
            },
            me.signal
          );
          if (me.signal.aborted) return;
          if (!Array.isArray(Fe.rows) || !Number.isSafeInteger(Fe.total) || Fe.total < 0)
            throw Error("Invalid page");
          k.value = Fe, a("loaded", Fe.total);
        } catch (Fe) {
          me.signal.aborted || (M.value = !0, a("load-error", Fe));
        } finally {
          me.signal.aborted || (T.value = !1);
        }
      },
      { immediate: !0 }
    );
    function F() {
      x.value++, a("retry");
    }
    const ve = ae(() => new Set(i.value)), $ = ae(
      () => E.value.filter((K) => ve.value.has(z(K))).length
    );
    function U(K) {
      const J = new Set(i.value);
      for (const y of E.value)
        K ? J.add(z(y)) : J.delete(z(y));
      i.value = [...J];
    }
    function I(K, J) {
      const y = z(K);
      i.value = s.value.selection === "single" ? [y] : J ? [...i.value, y] : i.value.filter((O) => O !== y);
    }
    function ee(K) {
      b.value.has(K) ? b.value.delete(K) : b.value.add(K);
    }
    const be = ae(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Le = P(!0);
    function De() {
      try {
        return be.value ? JSON.parse(localStorage.getItem(be.value)) : null;
      } catch {
        return Le.value = !1, null;
      }
    }
    const Re = De();
    l.sizes.includes(Re == null ? void 0 : Re.size) && (c.value = Re.size);
    const Pe = P(ma(l.columns, Re));
    Be(be, () => {
      Le.value = !0;
      const K = De();
      Pe.value = ma(l.columns, K), c.value = l.sizes.includes(K == null ? void 0 : K.size) ? K.size : l.sizes[0];
    }), Be(
      () => l.columns,
      (K) => Pe.value = ma(K, Pe.value)
    );
    const Qe = P(!1);
    Be(
      [Pe, c, Qe],
      ([K, J, y]) => {
        if (be.value && !y)
          try {
            localStorage.setItem(be.value, JSON.stringify({ ...K, size: J })), Le.value = !0;
          } catch {
            Le.value = !1;
          }
      },
      { deep: !0 }
    );
    const nt = ae(
      () => ["density", "hide", "reorder", "pin"].some((K) => s.value[K])
    ), ge = ae(() => new Map(l.columns.map((K) => [K.key, K]))), Q = ae(() => s.value.pin ? Pe.value.pin : null), le = ae(() => (s.value.reorder ? Pe.value.order : [...ge.value.keys()]).filter((J) => !s.value.hide || !Pe.value.hidden.includes(J)).map((J) => ge.value.get(J)).sort((J, y) => +(y.key === Q.value) - +(J.key === Q.value))), C = ae(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function A(K, J) {
      const y = Pe.value.order;
      y.splice(K + J, 0, ...y.splice(K, 1));
    }
    function D(K) {
      return s.value.resize ? Pe.value.widths[K.key] : K.width || 150;
    }
    function te(K, J) {
      Pe.value.widths[K.key] = Math.max(100, Math.min(600, J));
    }
    function Y(K) {
      return getComputedStyle(K).direction === "rtl";
    }
    function Z(K, J) {
      const y = K.currentTarget, O = Y(y) ? -1 : 1, se = D(J), ke = K.clientX;
      y.setPointerCapture(K.pointerId), Qe.value = !0, y.onpointermove = (me) => te(J, se + O * (me.clientX - ke)), y.onlostpointercapture = () => {
        y.onpointermove = null, Qe.value = !1;
      };
    }
    function re(K) {
      return fe.value.sort.find((J) => J.key === K.key);
    }
    function ce(K, J) {
      g.value = Ld(
        g.value,
        K.key,
        s.value.multiSort && (J.shiftKey || o.value)
      );
    }
    function ne() {
      const K = Fd(
        l.loadPage ? E.value : G.value,
        le.value.filter((y) => y.exportable !== !1)
      ), J = document.createElement("a");
      J.href = URL.createObjectURL(
        new Blob([K], { type: "text/csv;charset=utf-8" })
      ), J.download = l.title + ".csv", J.click(), setTimeout(() => URL.revokeObjectURL(J.href), 1e3);
    }
    const _ = P(), Ve = P(!1), oe = P(""), Ce = P(!1), $e = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Te = ae(
      () => l.views.includes(oe.value) ? oe.value : Ve.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Me;
    St(() => {
      l.views.length > 1 && (Me = new ResizeObserver(
        ([K]) => Ve.value = K.contentRect.width < 580
      ), Me.observe(_.value));
    }), Ft(() => Me == null ? void 0 : Me.disconnect());
    const je = ae(() => l.imageKey && s.value.images !== !1), et = P("");
    return (K, J) => (r(), m("section", {
      ref_key: "host",
      ref: _,
      class: lt(["dt", { "dt-more": Ce.value }]),
      "data-view": Te.value,
      "data-density": s.value.density ? Pe.value.density : "normal"
    }, [
      v("div", Pc, [
        v("h2", null, [
          X(f(e.title) + " ", 1),
          v("small", null, f(W(R.value)), 1)
        ]),
        e.views.length > 1 ? (r(), m("div", Tc, [
          (r(!0), m(B, null, ue(e.views, (y) => (r(), m("button", {
            type: "button",
            key: y,
            title: $e[y][0],
            "aria-label": $e[y][0],
            "aria-pressed": Te.value === y,
            onClick: (O) => oe.value = y
          }, [
            j(ze, {
              name: $e[y][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, f($e[y][0]), 1)
          ], 8, Uc))), 128))
        ])) : V("", !0),
        gt(K.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || nt.value || s.value.csv || s.value.multiSort && s.value.sort ? (r(), m("div", Ac, [
        s.value.search ? (r(), he($o, {
          key: 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": J[0] || (J[0] = (y) => h.value = y),
          label: "جست‌وجو در " + e.title
        }, {
          default: de(() => [
            j(ze, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : V("", !0),
        s.value.filters ? (r(), he(_e, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": S.value,
          onClick: J[1] || (J[1] = (y) => {
            S.value = !S.value, w.value = !1, Ce.value = !1;
          })
        }, {
          default: de(() => [
            j(ze, {
              name: "funnel",
              size: 16
            }),
            J[19] || (J[19] = X("فیلتر ", -1)),
            Object.keys(p.value).length ? (r(), m("span", Ec, f(W(Object.keys(p.value).length)), 1)) : V("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : V("", !0),
        nt.value || s.value.csv || s.value.sort && s.value.multiSort ? (r(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Ce.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: J[2] || (J[2] = (y) => {
            Ce.value = !Ce.value, w.value = !1, S.value = !1;
          })
        }, [
          j(ze, { name: "ellipsis" })
        ], 8, Oc)) : V("", !0),
        s.value.sort && s.value.multiSort ? we((r(), he(_e, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: J[3] || (J[3] = (y) => o.value = !o.value)
        }, {
          default: de(() => [
            j(ze, {
              name: "list-filter",
              size: 16
            }),
            J[20] || (J[20] = X("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [yl, Ce.value]
        ]) : V("", !0),
        nt.value ? we((r(), he(_e, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": w.value,
          onClick: J[4] || (J[4] = (y) => {
            w.value = !w.value, S.value = !1;
          })
        }, {
          default: de(() => [
            j(ze, {
              name: "sliders-horizontal",
              size: 16
            }),
            J[21] || (J[21] = X("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [yl, Ce.value]
        ]) : V("", !0),
        s.value.csv ? we((r(), he(_e, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: N.value || !!L.value || !E.value.length,
          onClick: ne
        }, {
          default: de(() => [
            j(ze, {
              name: "download",
              size: 16
            }),
            X(f(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [yl, Ce.value]
        ]) : V("", !0)
      ])) : V("", !0),
      s.value.filters ? (r(), he(Vc, {
        key: 1,
        modelValue: S.value,
        "onUpdate:modelValue": J[5] || (J[5] = (y) => S.value = y),
        columns: ie.value,
        filters: p.value,
        onApply: J[6] || (J[6] = (y) => p.value = y)
      }, null, 8, ["modelValue", "columns", "filters"])) : V("", !0),
      w.value ? (r(), m("div", Rc, [
        v("div", Mc, [
          s.value.density ? (r(), m("label", Nc, [
            J[23] || (J[23] = X("تراکم ردیف‌ها ", -1)),
            j(Ze, null, {
              default: de(() => [
                we(v("select", {
                  "onUpdate:modelValue": J[7] || (J[7] = (y) => Pe.value.density = y)
                }, [...J[22] || (J[22] = [
                  v("option", { value: "compact" }, "فشرده", -1),
                  v("option", { value: "normal" }, "معمولی", -1),
                  v("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [st, Pe.value.density]
                ])
              ]),
              _: 1
            })
          ])) : V("", !0),
          s.value.pin ? (r(), m("p", jc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : V("", !0),
          (r(!0), m(B, null, ue(Pe.value.order, (y, O) => {
            var se, ke;
            return r(), m("div", {
              class: "dt-config",
              key: y
            }, [
              v("label", null, [
                s.value.hide ? (r(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !Pe.value.hidden.includes(y),
                  disabled: le.value.length === 1 && le.value[0].key === y,
                  onChange: (me) => Pe.value.hidden = me.target.checked ? Pe.value.hidden.filter((Fe) => Fe !== y) : [...Pe.value.hidden, y]
                }, null, 40, Dc)) : V("", !0),
                X(f((se = ge.value.get(y)) == null ? void 0 : se.label), 1)
              ]),
              s.value.pin ? (r(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": Pe.value.pin === y,
                "aria-label": "ثابت کردن " + ((ke = ge.value.get(y)) == null ? void 0 : ke.label),
                onClick: (me) => Pe.value.pin = Pe.value.pin === y ? null : y
              }, f(Pe.value.pin === y ? "آزاد" : "ثابت"), 9, qc)) : V("", !0),
              s.value.reorder ? (r(), m(B, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: O === 0,
                  "aria-label": "بالا " + y,
                  onClick: (me) => A(O, -1)
                }, " ↑", 8, Lc),
                v("button", {
                  type: "button",
                  disabled: O === Pe.value.order.length - 1,
                  "aria-label": "پایین " + y,
                  onClick: (me) => A(O, 1)
                }, " ↓ ", 8, Fc)
              ], 64)) : V("", !0)
            ]);
          }), 128)),
          Le.value ? V("", !0) : (r(), m("p", Bc, "ذخیرهٔ محلی در دسترس نیست.")),
          j(_e, {
            variant: "outline",
            onClick: J[8] || (J[8] = (y) => {
              Pe.value = H(ma)(l.columns), c.value = e.sizes[0];
            })
          }, {
            default: de(() => [...J[24] || (J[24] = [
              X("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          j(_e, {
            onClick: J[9] || (J[9] = (y) => w.value = !1)
          }, {
            default: de(() => [...J[25] || (J[25] = [
              X("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : V("", !0),
      Object.keys(fe.value.filters).length ? (r(), m("div", zc, [
        (r(!0), m(B, null, ue(Object.keys(fe.value.filters), (y) => {
          var O;
          return r(), m("button", {
            type: "button",
            class: "pill",
            key: y,
            onClick: (se) => delete p.value[y]
          }, f((O = ge.value.get(y)) == null ? void 0 : O.label) + " × ", 9, Hc);
        }), 128))
      ])) : V("", !0),
      i.value.length && s.value.selection ? (r(), m("div", Wc, [
        v("strong", null, f(W(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !N.value && !L.value ? gt(K.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : V("", !0),
        v("button", {
          type: "button",
          onClick: J[10] || (J[10] = (y) => i.value = [])
        }, "لغو انتخاب")
      ])) : V("", !0),
      Te.value !== "table" ? (r(), m("div", Kc, [
        s.value.selection === "multiple" ? (r(), m("label", Jc, [
          v("input", {
            type: "checkbox",
            disabled: N.value || !!L.value || !E.value.length,
            checked: !!E.value.length && $.value === E.value.length,
            indeterminate: $.value > 0 && $.value < E.value.length,
            onChange: J[11] || (J[11] = (y) => U(y.target.checked))
          }, null, 40, Gc),
          J[26] || (J[26] = X(" انتخاب صفحه", -1))
        ])) : V("", !0),
        s.value.sort ? (r(), he(Ze, { key: 1 }, {
          default: de(() => [
            we(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": J[12] || (J[12] = (y) => et.value = y),
              onChange: J[13] || (J[13] = (y) => {
                et.value ? ce(ge.value.get(et.value), y) : g.value = [], et.value = "";
              })
            }, [
              J[27] || (J[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (r(!0), m(B, null, ue(le.value.filter((y) => y.sortable !== !1), (y) => (r(), m("option", {
                key: y.key,
                value: y.key
              }, f(y.label) + " " + f(re(y) ? re(y).desc ? "↓" : "↑" : ""), 9, Xc))), 128))
            ], 544), [
              [st, et.value]
            ])
          ]),
          _: 1
        })) : V("", !0),
        (r(!0), m(B, null, ue(fe.value.sort, (y) => (r(), m("button", {
          key: y.key,
          type: "button",
          class: "pill",
          onClick: (O) => ce(ge.value.get(y.key), O)
        }, f(ge.value.get(y.key).label) + " " + f(y.desc ? "↓" : "↑"), 9, Yc))), 128)),
        fe.value.sort.length ? (r(), m("button", {
          key: 2,
          type: "button",
          onClick: J[14] || (J[14] = (y) => g.value = [])
        }, " پاک کردن ترتیب ")) : V("", !0)
      ])) : V("", !0),
      Te.value !== "table" && !N.value && !L.value && E.value.length ? (r(), m("div", Qc, [
        (r(!0), m(B, null, ue(E.value, (y) => (r(), m("article", {
          onClick: (O) => n(O, y),
          key: z(y),
          class: lt({ "dt-chosen": ve.value.has(z(y)) })
        }, [
          v("div", _c, [
            s.value.selection ? (r(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: H(d),
              "aria-label": "انتخاب " + z(y),
              checked: ve.value.has(z(y)),
              onChange: (O) => I(y, O.target.checked)
            }, null, 40, ef)) : V("", !0),
            je.value ? (r(), he(Ki, {
              key: 1,
              src: y[e.imageKey],
              alt: y[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : V("", !0),
            v("div", tf, [
              gt(K.$slots, "heading", { row: y }, () => [
                v("bdi", null, f(y[le.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? gt(K.$slots, "actions", {
              key: 2,
              row: y
            }) : V("", !0)
          ]),
          v("dl", null, [
            (r(!0), m(B, null, ue(le.value.slice(1), (O) => (r(), m("div", {
              key: O.key
            }, [
              v("dt", null, f(O.label), 1),
              v("dd", null, [
                gt(K.$slots, "cell-" + O.key, {
                  row: y,
                  value: y[O.key]
                }, () => [
                  v("bdi", null, f(O.format ? O.format(y[O.key]) : y[O.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (r(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": b.value.has(z(y)),
            onClick: (O) => ee(z(y))
          }, [
            X(f(b.value.has(z(y)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(ze, {
              name: "chevron-down",
              size: 15
            })
          ], 8, lf)) : V("", !0),
          s.value.details && b.value.has(z(y)) ? (r(), m("div", af, [
            gt(K.$slots, "details", { row: y })
          ])) : V("", !0)
        ], 10, Zc))), 128))
      ])) : V("", !0),
      Te.value === "table" ? (r(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": N.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: lt({ "dt-sticky": s.value.sticky }),
          style: al({
            width: le.value.reduce((y, O) => y + D(O), C.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            s.value.selection ? (r(), m("col", of)) : V("", !0),
            s.value.details ? (r(), m("col", uf)) : V("", !0),
            (r(!0), m(B, null, ue(le.value, (y) => (r(), m("col", {
              key: y.key,
              style: al({ width: D(y) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (r(), m("col", {
              key: 2,
              style: al({ width: e.actionWidth + "px" })
            }, null, 4)) : V("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              s.value.selection ? (r(), m("th", rf, [
                s.value.selection === "multiple" ? (r(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: N.value || !!L.value || !E.value.length,
                  checked: !!E.value.length && $.value === E.value.length,
                  indeterminate: $.value > 0 && $.value < E.value.length,
                  onChange: J[15] || (J[15] = (y) => U(y.target.checked))
                }, null, 40, df)) : (r(), m("span", cf, "انتخاب"))
              ])) : V("", !0),
              s.value.details ? (r(), m("th", ff, [...J[28] || (J[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : V("", !0),
              (r(!0), m(B, null, ue(le.value, (y) => {
                var O;
                return r(), m("th", {
                  key: y.key,
                  scope: "col",
                  class: lt({ "dt-pin": Q.value === y.key }),
                  "aria-sort": re(y) && ((O = fe.value.sort[0]) == null ? void 0 : O.key) === y.key ? re(y).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && y.sortable !== !1 ? (r(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (se) => ce(y, se),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : y.label
                  }, [
                    X(f(y.label) + " ", 1),
                    v("span", null, f(re(y) ? re(y).desc ? "↓" : "↑" : "") + f(re(y) && g.value.length > 1 ? W(g.value.indexOf(re(y)) + 1) : ""), 1)
                  ], 8, mf)) : (r(), m(B, { key: 1 }, [
                    X(f(y.label), 1)
                  ], 64)),
                  s.value.resize && y.resizable !== !1 ? (r(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + y.label,
                    "aria-valuenow": D(y),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ee((se) => Z(se, y), ["prevent"]),
                    onKeydown: [
                      Qt(Ee((se) => te(y, D(y) + (Y(se.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Qt(Ee((se) => te(y, D(y) + (Y(se.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, hf)) : V("", !0)
                ], 10, vf);
              }), 128)),
              s.value.actions ? (r(), m("th", pf, [...J[29] || (J[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : V("", !0)
            ])
          ]),
          !N.value && !L.value ? (r(), m("tbody", yf, [
            (r(!0), m(B, null, ue(E.value, (y) => (r(), m(B, {
              key: z(y)
            }, [
              v("tr", {
                onClick: (O) => n(O, y),
                class: lt({ "dt-chosen": ve.value.has(z(y)) })
              }, [
                s.value.selection ? (r(), m("td", bf, [
                  v("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: H(d),
                    "aria-label": "انتخاب " + z(y),
                    checked: ve.value.has(z(y)),
                    onChange: (O) => I(y, O.target.checked)
                  }, null, 40, kf)
                ])) : V("", !0),
                s.value.details ? (r(), m("td", wf, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + z(y),
                    "aria-expanded": b.value.has(z(y)),
                    onClick: (O) => ee(z(y))
                  }, [
                    j(ze, {
                      name: b.value.has(z(y)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Cf)
                ])) : V("", !0),
                (r(!0), m(B, null, ue(le.value, (O) => (r(), m("td", {
                  key: O.key,
                  class: lt({ "dt-pin": Q.value === O.key })
                }, [
                  je.value && O.key === le.value[0].key ? (r(), he(Ki, {
                    key: 0,
                    src: y[e.imageKey],
                    alt: y[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : V("", !0),
                  gt(K.$slots, "cell-" + O.key, {
                    row: y,
                    value: y[O.key]
                  }, () => [
                    v("bdi", null, f(O.format ? O.format(y[O.key]) : y[O.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (r(), m("td", $f, [
                  v("div", Sf, [
                    gt(K.$slots, "actions", { row: y })
                  ])
                ])) : V("", !0)
              ], 10, gf),
              s.value.details && b.value.has(z(y)) ? (r(), m("tr", xf, [
                v("td", {
                  colspan: le.value.length + C.value
                }, [
                  gt(K.$slots, "details", { row: y })
                ], 8, Vf)
              ])) : V("", !0)
            ], 64))), 128))
          ])) : V("", !0)
        ], 14, sf)
      ], 8, nf)) : V("", !0),
      N.value ? (r(), m("div", If, [
        j(H(An), { skeleton: "" }),
        j(H(An))
      ])) : L.value ? (r(), m("div", Pf, [
        j(H(bl), { tone: "danger" }, {
          default: de(() => [
            X(f(L.value), 1)
          ]),
          _: 1
        }),
        j(_e, {
          size: "sm",
          onClick: F
        }, {
          default: de(() => [...J[30] || (J[30] = [
            X("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : E.value.length ? V("", !0) : (r(), m("div", Tf, [
        j(H(ii), { title: "نتیجه‌ای پیدا نشد" }, {
          default: de(() => [
            h.value || Object.keys(fe.value.filters).length ? (r(), he(_e, {
              key: 0,
              variant: "soft",
              onClick: J[16] || (J[16] = (y) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: de(() => [...J[31] || (J[31] = [
                X("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : V("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (r(), m("div", Uf, [
        s.value.size ? (r(), m("label", Af, [
          J[32] || (J[32] = X("ردیف ", -1)),
          j(Ze, null, {
            default: de(() => [
              we(v("select", {
                "onUpdate:modelValue": J[17] || (J[17] = (y) => c.value = y),
                "aria-label": "تعداد ردیف"
              }, [
                (r(!0), m(B, null, ue(e.sizes, (y) => (r(), m("option", {
                  key: y,
                  value: y
                }, f(W(y)), 9, Ef))), 128))
              ], 512), [
                [st, c.value]
              ])
            ]),
            _: 1
          })
        ])) : V("", !0),
        v("span", Of, f(W(R.value ? (u.value - 1) * c.value + 1 : 0)) + " تا " + f(W(Math.min(u.value * c.value, R.value))) + " از " + f(W(R.value)), 1),
        q.value > 1 ? (r(), he(H(ua), {
          key: 1,
          total: q.value,
          modelValue: u.value,
          "onUpdate:modelValue": J[18] || (J[18] = (y) => u.value = y),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : V("", !0)
      ])) : V("", !0)
    ], 10, Ic));
  }
}, Rf = ["id", "data-module-id"], Mf = ["data-module-id", "id"], Nf = ["href"], jf = { key: 2 }, Df = ["href"], qf = {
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
    return (n, i) => (r(), he(Dl, {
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
      heading: de(({ row: s }) => [
        v("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, f(s.name), 9, Rf)
      ]),
      "cell-name": de(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, f(s.name), 9, Mf)
      ]),
      "cell-pages": de(({ row: s }) => [
        s.controls.length > 1 ? (r(), he(Dt, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (r(!0), m(B, { key: 1 }, ue(s.controls, (o) => (r(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, Nf))), 128)),
        s.controls.length ? V("", !0) : (r(), m("span", jf, "—"))
      ]),
      "cell-docs": de(({ row: s }) => [
        (r(!0), m(B, null, ue(s.references, (o) => (r(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, Df))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function ja(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (l) {
      const a = (l == null ? void 0 : l.status) ?? l;
      if (t >= 2 || !(l instanceof TypeError) && ![408, 502, 503, 504].includes(a)) throw l;
      await new Promise((n) => setTimeout(n, 500 * 2 ** t));
    }
}
async function rl(e, t) {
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
async function si(e, t) {
  const l = await fetch("/admin/api/me", { cache: "no-store" }), a = l.headers.get("X-Admin-Scope");
  if (!l.ok || !a) throw Error();
  const n = a + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await rl(n);
  return i && Date.now() - i.at > 864e5 ? (await rl(n, null), { key: n }) : { key: n, pending: i };
}
async function Lf(e, t, l) {
  const a = { file: t, params: l, at: Date.now(), id: crypto.randomUUID() };
  return await rl(e, a), a;
}
async function Da(e, t, l, a, n = !1) {
  const { file: i, params: s, id: o } = t, d = (h, p = 0, g) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(p) }), "POST", g);
  if (n) {
    await d("cancel"), e && await rl(e, null);
    return;
  }
  let { offset: u } = await ja(() => d("status"));
  for (a(u); u < i.size; ) {
    const h = i.slice(u, u + 1048576), p = await ja(() => d("append", u, h));
    if (p.offset !== u + h.size) throw Error();
    u = p.offset, a(u);
  }
  const c = await d("finish");
  return e && await rl(e, null), c;
}
const Xi = /* @__PURE__ */ new WeakMap();
async function Ff(e, t, l) {
  const a = [];
  for (const n of l) {
    const i = Xi.get(n);
    if ((i == null ? void 0 : i.ticket) === t) {
      a.push(i.key);
      continue;
    }
    const s = new URLSearchParams({ id: t, name: n.name }), d = "media:" + (await ja(() => He(e + "/tickets/upload?" + s, "post", n))).id;
    Xi.set(n, { ticket: t, key: d }), a.push(d);
  }
  return a;
}
function Vo(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const On = /* @__PURE__ */ new WeakMap(), Io = (e) => (t, l, a) => He(e + "/tickets/upload" + t, l, a ? new File([a], "chunk") : void 0);
async function Bf(e) {
  const { key: t, pending: l } = await si(!1, e);
  if (l) {
    for (const a of l.jobs) On.set(a.file, a);
    return { key: t, ...l };
  }
}
async function Yi(e, t) {
  await rl(t.key, null), await Promise.allSettled(t.jobs.filter((l) => !l.asset).map((l) => Da(null, l, Io(e), () => {
  }, !0)));
}
async function zf(e, t, l, a, n) {
  const { key: i } = await si(!1, t), s = l.map((c) => {
    const h = On.get(c);
    if ((h == null ? void 0 : h.params.id) === t) return h;
    const p = { file: c, params: { id: t, name: c.name }, id: crypto.randomUUID() };
    return On.set(c, p), p;
  }), o = () => rl(i, { at: Date.now(), jobs: s, text: a });
  await o();
  const d = s.reduce((c, h) => c + h.file.size, 0);
  let u = 0;
  for (const c of s) {
    if (!c.asset) {
      const h = await Da(null, c, Io(e), (p) => n(u + p, d));
      c.asset = "media:" + h.id, await o();
    }
    u += c.file.size;
  }
  return { attachments: s.map((c) => c.asset), clear: () => rl(i, null) };
}
const Hf = { class: "wide wallet-order" }, Wf = { class: "op-fields" }, Kf = { key: 0 }, Jf = {
  key: 1,
  role: "alert"
}, Gf = {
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
      let u = !1;
      const c = setTimeout(async () => {
        if (/^09\d{9}$/.test(d))
          try {
            const h = await He("/v1/api/Customer/ByPhone/" + d);
            if (u) return;
            if (!(h != null && h.id)) throw Error();
            t.value.userId = h.id, a.value = [h.companyName, h.firstName, h.lastName].filter(Boolean).join(" ") || d;
          } catch {
            u || (n.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      o(() => {
        u = !0, clearTimeout(c);
      });
    }), (i, s) => (r(), m("div", Hf, [
      v("p", null, f(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      v("div", Wf, [
        j(Ge, {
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
        j(Ge, {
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
      a.value ? (r(), m("strong", Kf, f(a.value) + " · " + f(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + f(e.t("ریال", "IRR")), 1)) : V("", !0),
      n.value ? (r(), m("small", Jf, f(n.value), 1)) : V("", !0)
    ]));
  }
}, Xf = ["data-relation"], Yf = { key: 1 }, Qf = ["required"], Ca = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ ot(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ft(e, "modelValue"), a = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), n = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = P([]), o = P(!1), d = P(!1), u = P(1), c = P(1), h = P("");
    let p, g = 0;
    function b(k) {
      var M, x, N, L, W;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const z = t.kind === "Address" ? [k.title, (M = k.city) == null ? void 0 : M.name, k.address] : t.kind === "Phone" ? [k.title, k.number] : [(x = k.item) == null ? void 0 : x.title, (N = k.item) == null ? void 0 : N.code, (L = k.saleType) == null ? void 0 : L.title, k.fee, (W = k.currency) == null ? void 0 : W.title];
        return { value: k.id, label: z.filter((ie) => ie != null && ie !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const z = new Date(k.date || k.createdAt), ie = Number.isNaN(z.valueOf()) ? "" : z.toLocaleDateString(t.t("fa-IR", "en")), fe = Number(k.amount ?? k.netPrice), pe = k.number || k.providerTrackingCode || k.providerPaymentId || String(k.id).slice(-8);
        return { value: k.id, label: [pe, k.provider, ie, Number.isFinite(fe) ? fe.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const T = i ? k.displayName || k.name : a ? [k.firstName, k.lastName, k.companyName].filter(Boolean).join(" ") : k.title || k.name;
      return { value: k.id, label: [T, k.code, a && (k.phoneNumber || k.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: k.barcode || "" };
    }
    function w(k = "", T = 1) {
      h.value = k, k = k.trim().replace(/[۰-۹٠-٩]/g, (N) => N.charCodeAt(0) & 15), clearTimeout(p);
      const M = ++g, x = l.value;
      p = setTimeout(async () => {
        d.value = !0;
        try {
          const N = !k || !a && t.kind !== "Item" ? [""] : a ? /^\d/.test(k) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], L = await Promise.all(N.map((ie) => He(n + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + T + (ie ? "&" + ie + "=" + encodeURIComponent(k) : "")))), W = new Map(L.flatMap((ie) => ie.items || []).map((ie) => [ie.id, b(ie)])), z = Math.max(1, ...L.map((ie) => Math.ceil(ie.totalCount / (ie.pageSize || 100)) || 1));
          if (x && !W.has(x)) {
            const ie = s.value.find((fe) => fe.value === x);
            W.set(x, ie || (i ? { value: x, label: t.t("انتخاب قبلی", "Previous selection") } : b(await He(n + "/" + encodeURIComponent(x)))));
          }
          M === g && (u.value = T, c.value = z, s.value = [...W.values()], o.value = !1);
        } catch {
          M === g && (o.value = !0);
        } finally {
          M === g && (d.value = !1);
        }
      }, k ? 260 : 0);
    }
    function S(k) {
      (a || t.kind === "Item") && w(k);
    }
    return Be(l, () => {
      (!s.value.length || l.value && !s.value.some((k) => k.value === l.value)) && w();
    }, { immediate: !0 }), Ft(() => {
      clearTimeout(p), g++;
    }), (k, T) => o.value ? (r(), m("label", Yf, [
      X(f(e.label), 1),
      we(v("input", {
        "onUpdate:modelValue": T[2] || (T[2] = (M) => l.value = M),
        required: e.required,
        dir: "ltr"
      }, null, 8, Qf), [
        [qe, l.value]
      ]),
      v("small", null, f(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (r(), m("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      j(Dt, {
        modelValue: l.value,
        "onUpdate:modelValue": T[0] || (T[0] = (M) => l.value = M),
        label: e.label,
        options: s.value,
        loading: d.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: H(a) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: S
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      c.value > 1 ? (r(), he(H(ua), {
        key: 0,
        "model-value": u.value,
        total: c.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": T[1] || (T[1] = (M) => w(h.value, M))
      }, null, 8, ["model-value", "total", "label", "locale"])) : V("", !0)
    ], 8, Xf));
  }
}, Zf = {
  key: 0,
  role: "alert"
}, Po = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ ot(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ft(e, "modelValue"), a = P([]), n = P(!1), i = P(!1);
    return Be(() => t.customer, async (s, o, d) => {
      let u = !1;
      if (d(() => {
        u = !0;
      }), o && o !== s && (l.value = ""), a.value = [], i.value = n.value = !1, !!s) {
        n.value = !0;
        try {
          const c = await He("/v1/api/Customer/" + encodeURIComponent(s));
          if (u) return;
          a.value = (c.addresses || []).map((h) => {
            var p;
            return { value: h.id, label: [h.title, (p = h.city) == null ? void 0 : p.name, h.address].filter(Boolean).join(" · ") };
          }), l.value && !a.value.some((h) => h.value === l.value) && a.value.push({ value: l.value, label: t.t("نشانی ثبت‌شدهٔ قبلی", "Previous address") });
        } catch {
          u || (i.value = !0);
        } finally {
          u || (n.value = !1);
        }
      }
    }, { immediate: !0 }), (s, o) => (r(), m("div", null, [
      j(Dt, {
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
      i.value ? (r(), m("small", Zf, f(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : V("", !0)
    ]));
  }
}, _f = { class: "invoice-editor wide" }, ev = { class: "op-fields" }, tv = ["min", "required", "name", "onUpdate:modelValue"], lv = { class: "wide" }, av = { class: "op-fields" }, nv = ["onUpdate:modelValue"], iv = ["onUpdate:modelValue"], sv = ["onClick"], ov = { class: "invoice-totals" }, uv = {
  key: 0,
  role: "alert"
}, rv = {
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
    const a = ["quantity", "fee", "discount", "tax", "duty", "addition"], n = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (u) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(u), s = (u) => Number(u.toFixed(6)), o = ae(() => t.value.items.some((u) => u.netPrice < 0 || !Number.isSafeInteger(Math.trunc(u.price)) || !Number.isSafeInteger(Math.trunc(u.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return Be(() => t.value.items, (u) => {
      for (const c of u)
        c.price = s((c.quantity || 0) * (c.fee || 0)), c.netPrice = s(c.price - (c.discount || 0) + (c.tax || 0) + (c.duty || 0) + (c.addition || 0));
      for (const c of n) t.value[c] = s(u.reduce((h, p) => h + (p[c] || 0), 0));
    }, { deep: !0, immediate: !0 }), (u, c) => (r(), m("div", _f, [
      v("div", ev, [
        (r(), m(B, null, ue([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, p]) => j(Ca, {
          key: h,
          kind: p,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : H(Vt)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (g) => t.value[h] = g
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        j(Po, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => t.value.addressId = h),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (r(!0), m(B, null, ue(t.value.items, (h, p) => (r(), m("fieldset", {
        key: p,
        class: "op-fields nested-row"
      }, [
        v("legend", null, f(e.t("قلم", "Line")) + " " + f(i(p + 1)), 1),
        j(Ca, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: h.itemId,
          "onUpdate:modelValue": (g) => h.itemId = g
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (r(), m(B, null, ue(a, (g) => v("label", { key: g }, [
          X(f(H(Vt)(g, e.t)), 1),
          we(v("input", {
            type: "number",
            step: "0.000001",
            min: g === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(g),
            name: g,
            "onUpdate:modelValue": (b) => h[g] = b
          }, null, 8, tv), [
            [
              qe,
              h[g],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        v("details", lv, [
          v("summary", null, f(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          v("div", av, [
            j(Ca, {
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
              }, null, 8, nv), [
                [qe, h.tracingId]
              ])
            ]),
            v("label", null, [
              X(f(H(Vt)("secondaryQuantity", e.t)), 1),
              we(v("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (g) => h.secondaryQuantity = g
              }, null, 8, iv), [
                [
                  qe,
                  h.secondaryQuantity,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ])
        ]),
        v("output", null, f(e.t("خالص", "Net")) + " · " + f(i(h.netPrice)), 1),
        t.value.items.length > 1 ? (r(), m("button", {
          key: 0,
          type: "button",
          class: "link",
          onClick: (g) => t.value.items.splice(p, 1)
        }, f(e.t("حذف ردیف", "Remove line")), 9, sv)) : V("", !0)
      ]))), 128)),
      v("button", {
        type: "button",
        class: "link",
        onClick: c[1] || (c[1] = (h) => t.value.items.push(l()))
      }, f(e.t("افزودن ردیف", "Add line")), 1),
      v("div", ov, [
        (r(), m(B, null, ue(n, (h) => v("span", { key: h }, f(H(Vt)(h, e.t)) + " · " + f(i(t.value[h])), 1)), 64))
      ]),
      o.value ? (r(), m("p", uv, f(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : V("", !0)
    ]));
  }
}, dv = { class: "commerce-doc" }, cv = { class: "paper-title" }, fv = { key: 0 }, vv = ["disabled"], mv = {
  key: 0,
  role: "alert"
}, hv = { class: "paper-meta" }, pv = { key: 0 }, yv = { key: 0 }, gv = { scope: "row" }, bv = { key: 0 }, kv = { key: 1 }, wv = ["data-label"], Cv = { key: 0 }, $v = { key: 1 }, Sv = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, l = t.t("fa-IR", "en"), a = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), n = (N) => N == null ? "—" : a.format(N), i = (N) => N && !isNaN(Date.parse(N)) ? new Date(N).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = P(), d = P(), u = P(!1), c = P({}), h = ae(() => t.module === "payment"), p = ae(() => t.module === "invoice"), g = ae(() => h.value ? t.t("گزارش پرداخت", "Payment report") : p.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), b = ae(() => {
      var N, L;
      return (L = (N = o.value) == null ? void 0 : N.addresses) == null ? void 0 : L.find((W) => W.id === t.record.addressId);
    }), w = ae(() => {
      var N, L, W;
      return [(N = o.value) == null ? void 0 : N.companyName, (L = o.value) == null ? void 0 : L.firstName, (W = o.value) == null ? void 0 : W.lastName].filter(Boolean).join(" ");
    }), S = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], k = ae(() => S.slice(2).filter(([N]) => t.record[N] != null)), T = ae(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : p.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    Be(() => t.record, async (N, L, W) => {
      let z = !1;
      W(() => z = !0), u.value = !0, o.value = d.value = null, c.value = {};
      const ie = (R, q, E) => E && s.has(R) ? He("/v1/api/" + q + "/" + encodeURIComponent(E)).catch(() => null) : null, [fe, pe] = await Promise.all([ie("customers", "Customer", N.customerId), ie("inventory", "Currency", N.currencyId)]);
      if (z) return;
      o.value = fe, d.value = pe;
      const G = [...new Set((N.items || []).filter((R) => !R.itemTitle && R.itemId).map((R) => R.itemId))];
      for (; G.length && !z; )
        await Promise.all(G.splice(0, 4).map(async (R) => {
          const q = await ie("inventory", "Item", R);
          z || (c.value[R] = q);
        }));
      z || (u.value = !1);
    }, { immediate: !0 });
    function M(N) {
      var W;
      const L = N.productCode || ((W = c.value[N.itemId]) == null ? void 0 : W.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(L) ? "" : L;
    }
    function x() {
      window.print();
    }
    return (N, L) => {
      var W, z, ie, fe;
      return r(), m("div", dv, [
        v("div", cv, [
          v("strong", null, [
            X(f(g.value) + " ", 1),
            e.record.number != null ? (r(), m("bdi", fv, "#" + f(n(e.record.number)), 1)) : V("", !0)
          ]),
          v("span", null, f(i(e.record.date || e.record.createdAt)), 1),
          v("b", null, f(T.value), 1),
          v("button", {
            type: "button",
            disabled: u.value,
            onClick: x
          }, f(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, vv)
        ]),
        h.value ? (r(), m(B, { key: 0 }, [
          v("p", null, f(e.t("درگاه", "Provider")) + " · " + f(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          v("p", null, [
            X(f(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            v("bdi", null, f(e.record.providerTrackingCode || "—"), 1)
          ]),
          v("strong", null, f(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + f(n(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (r(), m("p", mv, f(e.record.lastOrchestrationError), 1)) : V("", !0)
        ], 64)) : (r(), m(B, { key: 1 }, [
          v("div", hv, [
            v("p", null, [
              X(f(e.t("خریدار", "Buyer")) + " · " + f(w.value || "—") + " ", 1),
              v("bdi", null, f((W = o.value) == null ? void 0 : W.phone), 1)
            ]),
            b.value ? (r(), m("p", pv, [
              X(f((z = b.value.city) == null ? void 0 : z.name) + " " + f(b.value.address) + " ", 1),
              v("bdi", null, f(b.value.postalCode), 1)
            ])) : V("", !0),
            v("p", null, [
              X(f(e.t("واحد پول", "Currency")) + " · " + f(((ie = d.value) == null ? void 0 : ie.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (r(), m("span", yv, " · " + f(e.t("نرخ", "Rate")) + " " + f(n(e.record.rate)), 1)) : V("", !0)
            ])
          ]),
          v("table", null, [
            v("thead", null, [
              v("tr", null, [
                v("th", null, f(e.t("شرح کالا", "Item")), 1),
                (r(), m(B, null, ue(S, ([pe, G, R]) => v("th", { key: pe }, f(e.t(G, R)), 1)), 64))
              ])
            ]),
            v("tbody", null, [
              (r(!0), m(B, null, ue(e.record.items, (pe, G) => {
                var R;
                return r(), m("tr", { key: G }, [
                  v("th", gv, [
                    X(f(n(G + 1)) + " · " + f(pe.itemTitle || ((R = c.value[pe.itemId]) == null ? void 0 : R.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    M(pe) ? (r(), m("small", bv, f(M(pe)), 1)) : V("", !0),
                    pe.secondaryQuantity != null ? (r(), m("small", kv, f(e.t("تعداد دوم", "Secondary quantity")) + " " + f(n(pe.secondaryQuantity)), 1)) : V("", !0)
                  ]),
                  (r(), m(B, null, ue(S, ([q, E, F]) => v("td", {
                    key: q,
                    "data-label": e.t(E, F)
                  }, f(n(pe[q])), 9, wv)), 64))
                ]);
              }), 128))
            ])
          ]),
          (fe = e.record.items) != null && fe.length ? V("", !0) : (r(), m("p", Cv, f(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          v("dl", null, [
            (r(!0), m(B, null, ue(k.value, ([pe, G, R]) => (r(), m("div", { key: pe }, [
              v("dt", null, f(e.t(G, R)), 1),
              v("dd", null, f(n(e.record[pe])), 1)
            ]))), 128))
          ]),
          e.record.description ? (r(), m("p", $v, f(e.record.description), 1)) : V("", !0)
        ], 64))
      ]);
    };
  }
}, xv = { key: 0 }, Vv = { key: 1 }, Iv = {
  key: 0,
  class: "record-group"
}, Pv = { key: 2 }, Tv = { key: 3 }, Rn = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const a = Ws("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (r(), m("span", xv, f("—"))) : Array.isArray(e.value) ? (r(), m("ol", Vv, [
        (r(!0), m(B, null, ue(e.value, (n, i) => (r(), m("li", { key: i }, [
          n && typeof n == "object" ? (r(), m("details", Iv, [
            v("summary", null, f(n.title || n.name || n.subject || n.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            j(a, {
              value: n,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (r(), he(a, {
            key: 1,
            value: n,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (r(), m("dl", Pv, [
        (r(!0), m(B, null, ue(e.value, (n, i) => (r(), m(B, { key: i }, [
          v("dt", null, f(H(Vt)(i, e.t)), 1),
          v("dd", null, [
            j(a, {
              value: n,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (r(), m("bdi", Tv, f(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, Uv = { class: "record-details" }, Av = ["open"], Ev = {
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
    return (a, n) => (r(), m("div", Uv, [
      (r(!0), m(B, null, ue(l.value, (i) => (r(), m("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        v("summary", null, f(i.name), 1),
        j(Rn, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, Av))), 128))
    ]));
  }
};
function Lt(e, t = !0) {
  const l = document.documentElement.lang === "fa", a = document.activeElement, n = document.createElement("div");
  return document.body.append(n), new Promise((i) => {
    let s = !1;
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", d), u.unmount(), n.remove(), a instanceof HTMLElement && a.focus(), i(c));
    }
    const d = () => o(!1), u = aa({ render: () => ye(Zt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": d,
      class: "confirm-action"
    }, () => [ye("p", { dir: "auto" }, e), ye("div", { class: "confirm-buttons" }, [
      ye(_e, { variant: "outline", onClick: d }, () => l ? "انصراف" : "Cancel"),
      ye(_e, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", d), u.mount(n);
  });
}
const Ov = {
  key: 0,
  role: "alert"
}, Rv = {
  key: 1,
  class: "queued-files"
}, Mv = ["disabled", "aria-label", "onClick"], Nv = { class: "write-bar" }, jv = ["disabled", "aria-label"], Dv = ["disabled", "aria-label", "placeholder"], qv = ["disabled"], Lv = ["disabled", "aria-label"], Fv = {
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
      const u = [...n.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", u.length > 5 || u.some((c) => !c.size || c.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      n.value = u;
    }
    return (u, c) => {
      var h;
      return r(), m("form", {
        class: "composer",
        onSubmit: c[3] || (c[3] = Ee((p) => i("send"), ["prevent"]))
      }, [
        o.value ? (r(), m("p", Ov, f(o.value), 1)) : V("", !0),
        (h = n.value) != null && h.length ? (r(), m("div", Rv, [
          (r(!0), m(B, null, ue(n.value, (p, g) => (r(), m("button", {
            type: "button",
            disabled: e.busy,
            key: g,
            "aria-label": e.t("حذف ", "Remove ") + p.name,
            onClick: (b) => {
              n.value = n.value.filter((w, S) => g !== S), o.value = "";
            }
          }, [
            v("bdi", null, f(p.name), 1),
            j(ze, {
              name: "x",
              size: 15
            })
          ], 8, Mv))), 128))
        ])) : V("", !0),
        v("div", Nv, [
          v("button", {
            class: "send-message",
            disabled: e.busy || !a.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            j(ze, { name: "send" })
          ], 8, jv),
          we(v("textarea", {
            "onUpdate:modelValue": c[0] || (c[0] = (p) => a.value = p),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: c[1] || (c[1] = Qt(Ee((p) => !e.busy && a.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, Dv), [
            [qe, a.value]
          ]),
          v("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: d
          }, null, 40, qv),
          v("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: c[2] || (c[2] = (p) => s.value.click())
          }, [
            j(ze, { name: "paperclip" })
          ], 8, Lv)
        ])
      ], 32);
    };
  }
}, Bv = {
  key: 0,
  role: "alert"
}, zv = ["disabled", "onClick", "aria-pressed"], Hv = { class: "avatar" }, Wv = ["title"], Kv = ["disabled"], Jv = { key: 0 }, Gv = { key: 0 }, Xv = { class: "chat-head" }, Yv = ["aria-label", "disabled"], Qv = { class: "avatar" }, Zv = ["disabled"], _v = { dir: "auto" }, em = ["href"], tm = ["datetime"], lm = { key: 0 }, am = ["value", "max", "aria-label"], nm = {
  key: 1,
  class: "resume-media"
}, im = ["disabled"], sm = ["disabled"], om = { key: 1 }, um = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = P([]), a = P(), n = P(""), i = P(), s = P(""), o = P(!1), d = P(!1), u = P(!1), c = P(), h = P();
    let p;
    const g = P(), b = P();
    function w() {
      p = g.value, n.value = g.value.text, i.value = g.value.jobs.map((R) => R.file), g.value = void 0;
    }
    async function S() {
      o.value = !0;
      try {
        await Yi(t.base, g.value), g.value = void 0;
      } catch (R) {
        N(R);
      } finally {
        o.value = !1;
      }
    }
    const k = document.documentElement.lang === "fa", T = (R) => k && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[R] || R, M = (R) => new Date(R).toLocaleString(k ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), x = (R, q) => t.base + "/tickets/" + R + (q ? "?id=" + encodeURIComponent(q) : ""), N = (R) => s.value = R.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let L = 1, W, z = 0, ie;
    Be(() => t.initial, (R) => {
      l.value = [...(R == null ? void 0 : R.items) || []], L = 1, u.value = l.value.length < ((R == null ? void 0 : R.totalCount) || 0);
    }, { immediate: !0 });
    async function fe() {
      if (!(!u.value || d.value)) {
        d.value = !0;
        try {
          const R = await He(x("search") + "?preview=1&pageNumber=" + (L + 1) + "&pageSize=20"), q = new Set(l.value.map((E) => E.id));
          l.value.push(...R.items.filter((E) => !q.has(E.id))), u.value = ++L * 20 < R.totalCount;
        } catch (R) {
          N(R);
        } finally {
          d.value = !1;
        }
      }
    }
    async function pe(R, q = !1) {
      var F, ve, $, U, I, ee, be, Le;
      if (!q && ((F = a.value) == null ? void 0 : F.ticket.id) === R.id || !q && (n.value || (ve = i.value) != null && ve.length) && !await Lt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const E = ++z;
      try {
        const De = await He(x("find", R.id) + "&view=chat");
        if (E !== z) return;
        const Re = !q || ((U = ($ = a.value) == null ? void 0 : $.messages) == null ? void 0 : U.length) !== ((I = De.messages) == null ? void 0 : I.length);
        if (a.value = De, Object.assign(R, De.ticket, { lastText: (be = (ee = De.messages) == null ? void 0 : ee.at(-1)) == null ? void 0 : be.text }), R.unread = 0, !q && (n.value = "", i.value = null, s.value = "", g.value = void 0, t.write)) {
          const Pe = await Bf(R.id).catch(() => null);
          if (E !== z) return;
          Pe && !n.value && !((Le = i.value) != null && Le.length) && (g.value = Pe);
        }
        await Nl(), Re && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (De) {
        E === z && N(De);
      }
    }
    async function G(R) {
      var E, F;
      if (o.value) return;
      const q = a.value.ticket.id;
      if (!(R !== "reply" && !await Lt(R === "close" ? t.t("تیکت بسته شود؟", "Close ticket?") : t.t("تیکت باز شود؟", "Reopen ticket?")))) {
        o.value = !0, s.value = "";
        try {
          const ve = { id: q };
          let $;
          R === "reply" && (ve.text = n.value.trim(), (E = i.value) != null && E.length && ($ = await zf(t.base, q, i.value, ve.text, (U, I) => b.value = { n: U, total: I }), ve.attachments = $.attachments)), await He(x(R), "post", ve), R === "reply" && (n.value = "", i.value = null, $ ? await $.clear().catch(() => {
          }) : ((F = p == null ? void 0 : p.jobs[0]) == null ? void 0 : F.params.id) === q && await Yi(t.base, p).catch(() => {
          }), p = void 0), await pe(l.value.find((U) => U.id === q), !0);
        } catch (ve) {
          N(ve);
        } finally {
          o.value = !1, b.value = void 0;
        }
      }
    }
    return St(() => {
      W = new IntersectionObserver((R) => {
        R[0].isIntersecting && fe();
      }), W.observe(c.value), ie = setInterval(() => {
        var q;
        const R = l.value.find((E) => {
          var F;
          return E.id === ((F = a.value) == null ? void 0 : F.ticket.id);
        });
        (q = h.value) != null && q.getClientRects().length && R && !o.value && !document.hidden && pe(R, !0);
      }, 3e4);
    }), Ft(() => {
      z++, W.disconnect(), clearInterval(ie);
    }), (R, q) => (r(), m(B, null, [
      s.value ? (r(), m("p", Bv, f(s.value), 1)) : V("", !0),
      v("div", {
        class: lt(["inbox", { reading: a.value }])
      }, [
        v("aside", null, [
          (r(!0), m(B, null, ue(l.value, (E) => {
            var F;
            return r(), m("button", {
              type: "button",
              key: E.id,
              disabled: o.value,
              onClick: (ve) => pe(E),
              "aria-pressed": ((F = a.value) == null ? void 0 : F.ticket.id) === E.id
            }, [
              v("span", Hv, f((E.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, f(E.ownerName || E.subject), 1),
                v("small", null, f(E.lastText || E.subject), 1)
              ]),
              v("span", {
                class: lt(["priority", E.priority])
              }, [
                X(f(T(E.priority)), 1),
                E.unread ? (r(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + f(E.unread.toLocaleString(e.t("fa", "en"))), 9, Wv)) : V("", !0)
              ], 2)
            ], 8, zv);
          }), 128)),
          v("div", {
            ref_key: "sentinel",
            ref: c
          }, [
            u.value ? (r(), m("button", {
              key: 0,
              disabled: d.value,
              onClick: fe
            }, f(e.t("بیشتر", "More")), 9, Kv)) : V("", !0)
          ], 512),
          l.value.length ? V("", !0) : (r(), m("p", Jv, f(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        a.value ? (r(), m("section", Gv, [
          v("div", Xv, [
            v("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: q[0] || (q[0] = (E) => {
                a.value = null, dt(z) ? z.value++ : z++;
              })
            }, [
              j(ze, { name: "chevron-left" })
            ], 8, Yv),
            v("span", Qv, f((a.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            v("strong", null, [
              X(f(a.value.ticket.ownerName), 1),
              v("small", null, f(a.value.ticket.subject), 1)
            ]),
            v("span", {
              class: lt(["priority", a.value.ticket.priority])
            }, f(T(a.value.ticket.priority)), 3),
            e.write ? (r(), m("button", {
              key: 0,
              disabled: o.value,
              onClick: q[1] || (q[1] = (E) => G(a.value.ticket.status === "Closed" ? "reopen" : "close"))
            }, f(a.value.ticket.status === "Closed" ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, Zv)) : V("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (r(!0), m(B, null, ue(a.value.messages, (E) => (r(), m("article", {
              key: E.id,
              class: lt({ out: E.author === "Support", note: E.isInternal })
            }, [
              v("b", null, f(E.authorName) + " " + f(E.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", _v, f(E.text), 1),
              (r(!0), m(B, null, ue(H(Vo)(E), (F, ve) => (r(), m("a", {
                key: F,
                href: x("download", a.value.ticket.id) + "&file=" + encodeURIComponent(F.slice(6)),
                download: ""
              }, f(e.t("دریافت پیوست", "Download")) + " " + f((ve + 1).toLocaleString(e.t("fa", "en"))), 9, em))), 128)),
              v("time", {
                datetime: E.postedAtUtc
              }, [
                X(f(M(E.postedAtUtc)), 1),
                E.author === "Support" && !E.isInternal ? (r(), m("span", lm, " · " + f(E.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : V("", !0)
              ], 8, tm)
            ], 2))), 128))
          ], 512),
          b.value ? (r(), m("progress", {
            key: 0,
            value: b.value.n,
            max: b.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, am)) : V("", !0),
          g.value ? (r(), m("div", nm, [
            v("span", null, f(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + f(g.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("پیوست", "files")), 1),
            v("button", {
              disabled: o.value,
              onClick: w
            }, f(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, im),
            v("button", {
              disabled: o.value,
              onClick: S
            }, f(e.t("حذف پیش‌نویس", "Discard draft")), 9, sm)
          ])) : e.write && a.value.ticket.status !== "Closed" ? (r(), he(Fv, {
            key: 2,
            modelValue: n.value,
            "onUpdate:modelValue": q[2] || (q[2] = (E) => n.value = E),
            files: i.value,
            "onUpdate:files": q[3] || (q[3] = (E) => i.value = E),
            busy: o.value,
            t: e.t,
            onSend: q[4] || (q[4] = (E) => G("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : V("", !0)
        ])) : (r(), m("p", om, f(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, rm = ["title", "aria-label"], Pt = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (r(), m("button", {
      type: "button",
      class: lt(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      j(ze, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, rm));
  }
}, dm = { class: "ck-choice" }, cm = ["value"], fm = ["aria-checked", "indeterminate", "role"], sl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    return (l, a) => (r(), m("label", dm, [
      e.kind === "radio" ? we((r(), m("input", nl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": a[0] || (a[0] = (n) => t.value = n),
        value: e.option
      }, l.$attrs), null, 16, cm)), [
        [bo, t.value]
      ]) : we((r(), m("input", nl({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": a[1] || (a[1] = (n) => t.value = n),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, fm)), [
        [Ra, t.value]
      ]),
      gt(l.$slots, "default")
    ]));
  }
}), Rl = {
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
    }, { immediate: !0 }), Zn(() => clearTimeout(s)), (d, u) => e.message ? (r(), he(H(bl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: u[0] || (u[0] = (c) => n.value = !0),
      onMouseleave: u[1] || (u[1] = (c) => n.value = !1),
      onFocusin: u[2] || (u[2] = (c) => i.value = !0),
      onFocusout: u[3] || (u[3] = (c) => i.value = !1),
      onKeydown: Qt(o, ["esc"])
    }, {
      default: de(() => [
        X(f(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : V("", !0);
  }
};
async function Mn(e, t) {
  const l = [];
  for (let a = 1; ; a++) {
    const n = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + a, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!n.ok) throw Error();
    const i = await n.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function Qi(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const vm = { class: "contacts" }, mm = { class: "op-actions" }, hm = { class: "place-actions" }, pm = { class: "op-fields" }, ym = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, a = P(""), n = P(null), i = P([]), s = P(!1), o = P(""), d = P(""), u = ae(() => a.value === "Phone"), c = ae(() => u.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = ae(() => u.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), p = ae(() => h.value.map((S) => ({ key: S, label: Vt(S, e.t), width: S === "address" ? 280 : 155, format: (k) => typeof k == "boolean" ? k ? e.t("بله", "Yes") : e.t("خیر", "No") : k })));
    function g(S) {
      a.value = S, n.value = null, o.value = d.value = "";
    }
    async function b(S = {}) {
      var k, T;
      if (o.value = d.value = "", n.value = { ...S, cityId: (k = S.city) == null ? void 0 : k.id }, !u.value) {
        s.value = !0;
        try {
          i.value = (await Mn("City")).map((M) => {
            var x, N, L;
            return { value: M.id, label: [M.name, (x = M.province) == null ? void 0 : x.name, (L = (N = M.province) == null ? void 0 : N.country) == null ? void 0 : L.name].filter(Boolean).join(" · ") };
          }), (T = S.city) != null && T.id && !i.value.some((M) => M.value === S.city.id) && i.value.push({ value: S.city.id, label: S.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function w(S, k = !1) {
      if (!e.write || s.value || !S || k && !await Lt(e.t("حذف شود؟ ", "Delete? ") + (S.number || S.title || S.address))) return;
      const T = { customerId: e.customer.id };
      for (const M of h.value) T[M] = S[M];
      u.value || (T.cityId = S.cityId), s.value = !0;
      try {
        await He("/v1/api/" + a.value + (S.id ? "/" + S.id : ""), k ? "delete" : S.id ? "put" : "post", k ? void 0 : Ma(T)), n.value = null, o.value = "", d.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (M) {
        o.value = M.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (S, k) => (r(), m("div", vm, [
      v("div", mm, [
        j(_e, {
          disabled: s.value,
          variant: "outline",
          onClick: k[0] || (k[0] = (T) => g("Phone"))
        }, {
          default: de(() => {
            var T;
            return [
              X(f(e.t("تلفن‌ها", "Phones")) + " (" + f(((T = e.customer.phones) == null ? void 0 : T.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        j(_e, {
          disabled: s.value,
          variant: "outline",
          onClick: k[1] || (k[1] = (T) => g("Address"))
        }, {
          default: de(() => {
            var T;
            return [
              X(f(e.t("نشانی‌ها", "Addresses")) + " (" + f(((T = e.customer.addresses) == null ? void 0 : T.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      n.value ? V("", !0) : (r(), he(Rl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: k[2] || (k[2] = (T) => o.value = "")
      }, null, 8, ["message"])),
      j(Rl, {
        message: d.value,
        tone: "success",
        duration: 5e3,
        onDismiss: k[3] || (k[3] = (T) => d.value = "")
      }, null, 8, ["message"]),
      a.value && (!n.value || u.value) ? (r(), he(Dl, {
        key: a.value,
        title: c.value,
        columns: p.value,
        rows: (u.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: de(() => [
          e.write ? (r(), he(_e, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: k[4] || (k[4] = (T) => b())
          }, {
            default: de(() => [
              X(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : V("", !0)
        ]),
        actions: de(({ row: T }) => [
          v("div", hm, [
            j(Pt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (M) => b(T)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(Pt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (M) => w(T, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : V("", !0),
      n.value ? (r(), he(Js(u.value ? Zt : "div"), nl({ key: 2 }, u.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": k[18] || (k[18] = (T) => {
          n.value = null, o.value = "";
        })
      }), {
        default: de(() => [
          v("form", {
            onSubmit: k[17] || (k[17] = Ee((T) => w(n.value), ["prevent"]))
          }, [
            o.value ? (r(), he(H(bl), {
              key: 0,
              tone: "danger"
            }, {
              default: de(() => [
                X(f(o.value), 1)
              ]),
              _: 1
            })) : V("", !0),
            v("div", pm, [
              u.value ? (r(), m(B, { key: 0 }, [
                j(Ge, {
                  modelValue: n.value.number,
                  "onUpdate:modelValue": k[5] || (k[5] = (T) => n.value.number = T),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                j(Ge, {
                  modelValue: n.value.type,
                  "onUpdate:modelValue": k[6] || (k[6] = (T) => n.value.type = T),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                j(sl, {
                  modelValue: n.value.isPrimary,
                  "onUpdate:modelValue": k[7] || (k[7] = (T) => n.value.isPrimary = T)
                }, {
                  default: de(() => [
                    X(f(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (r(), m(B, { key: 1 }, [
                j(Ge, {
                  modelValue: n.value.title,
                  "onUpdate:modelValue": k[8] || (k[8] = (T) => n.value.title = T),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                j(Dt, {
                  modelValue: n.value.cityId,
                  "onUpdate:modelValue": k[9] || (k[9] = (T) => n.value.cityId = T),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                j(Ge, {
                  modelValue: n.value.address,
                  "onUpdate:modelValue": k[10] || (k[10] = (T) => n.value.address = T),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                j(Ge, {
                  modelValue: n.value.postalCode,
                  "onUpdate:modelValue": k[11] || (k[11] = (T) => n.value.postalCode = T),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                j(Ge, {
                  modelValue: n.value.latitude,
                  "onUpdate:modelValue": k[12] || (k[12] = (T) => n.value.latitude = T),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                j(Ge, {
                  modelValue: n.value.longitude,
                  "onUpdate:modelValue": k[13] || (k[13] = (T) => n.value.longitude = T),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                j(sl, {
                  modelValue: n.value.isMain,
                  "onUpdate:modelValue": k[14] || (k[14] = (T) => n.value.isMain = T)
                }, {
                  default: de(() => [
                    X(f(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              j(Ge, {
                modelValue: n.value.description,
                "onUpdate:modelValue": k[15] || (k[15] = (T) => n.value.description = T),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            j(_e, {
              type: "submit",
              busy: s.value
            }, {
              default: de(() => [
                X(f(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            j(_e, {
              variant: "outline",
              disabled: s.value,
              onClick: k[16] || (k[16] = (T) => {
                n.value = null, o.value = "";
              })
            }, {
              default: de(() => [
                X(f(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : V("", !0)
    ]));
  }
}, gm = ["multiple", "accept", "disabled"], bm = ["disabled"], km = {
  key: 0,
  class: "queued-files"
}, wm = ["disabled", "onClick", "aria-label"], Cm = ["aria-label", "disabled"], $m = {
  key: 2,
  role: "alert"
}, oi = {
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
      const u = d[0];
      d.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((c) => c.startsWith(".") ? u.name.toLowerCase().endsWith(c) : c === u.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : u.size > (t.limit || (u.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = u, a.value.value = "";
    }
    return (d, u) => {
      var c;
      return r(), m("div", {
        class: lt(["drop-file", { over: n.value }]),
        onDragover: u[3] || (u[3] = Ee((h) => n.value = !e.disabled, ["prevent"])),
        onDragleave: u[4] || (u[4] = (h) => n.value = !1),
        onDrop: u[5] || (u[5] = Ee((h) => {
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
          onChange: u[0] || (u[0] = (h) => o(h.target.files))
        }, null, 40, gm),
        v("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: u[1] || (u[1] = (h) => a.value.click())
        }, [
          u[6] || (u[6] = yr('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          v("span", null, [
            v("strong", null, f(e.max === 1 && l.value ? l.value.name : e.label), 1),
            v("small", null, f(e.max === 1 && l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, bm),
        e.max > 1 && ((c = l.value) != null && c.length) ? (r(), m("div", km, [
          (r(!0), m(B, null, ue(l.value, (h, p) => (r(), m("button", {
            key: p,
            type: "button",
            disabled: e.disabled,
            onClick: (g) => l.value = l.value.filter((b, w) => w !== p),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, f(h.name), 1),
            j(ze, { name: "trash" })
          ], 8, wm))), 128))
        ])) : V("", !0),
        e.max === 1 && l.value ? (r(), m("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: u[2] || (u[2] = (h) => l.value = null)
        }, [
          j(ze, { name: "trash" })
        ], 8, Cm)) : V("", !0),
        i.value ? (r(), m("small", $m, f(i.value), 1)) : V("", !0)
      ], 34);
    };
  }
}, Sm = { class: "operation-date" }, xm = ["aria-label", "value", "disabled", "required"], Vm = ["name", "value"], Im = {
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
    return (s, o) => (r(), m("div", Sm, [
      j(Na, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": a.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => i(d, n.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (r(), m("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: n.value,
        disabled: !a.value,
        required: !!a.value,
        onChange: o[1] || (o[1] = (d) => i(a.value, d.target.value))
      }, null, 40, xm)) : V("", !0),
      v("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, Vm)
    ]));
  }
}, Pm = {
  key: 0,
  class: "wide"
}, Tm = ["checked", "onChange"], Um = ["disabled", "onClick"], Am = ["disabled"], Em = {
  key: 1,
  class: "wide"
}, Om = {
  key: 1,
  class: "op-fields"
}, Rm = { key: 5 }, Mm = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, Nm = ["name", "required"], jm = ["value"], Dm = ["name", "required"], qm = { value: !0 }, Lm = { value: !1 }, Fm = ["name", "minlength", "maxlength", "required"], Bm = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], hn = {
  __name: "OpField",
  props: /* @__PURE__ */ ot(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var u, c;
    const t = e, l = new Set((c = (u = document.querySelector("#app")) == null ? void 0 : u.dataset.pages) == null ? void 0 : c.split(/\s+/)), a = ae(() => {
      var w;
      if (i.value.type !== "string") return;
      const h = (w = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : w[1], p = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), g = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : p && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : p && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], b = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[g] || "inventory";
      return l.has(b) ? g : void 0;
    }), n = ft(e, "modelValue"), i = ae(() => Un(t.doc, t.schema) || {}), s = ae(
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
        ((h = Un(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, p) => {
      var b, w;
      const g = Ws("OpField", !0);
      return i.value.type === "array" ? (r(), m("fieldset", Pm, [
        v("legend", null, f(H(Vt)(e.field, e.t)), 1),
        (b = i.value.items) != null && b.enum ? (r(!0), m(B, { key: 0 }, ue(i.value.items.enum, (S) => {
          var k;
          return r(), m("label", {
            key: S,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (k = n.value) == null ? void 0 : k.includes(S),
              onChange: (T) => n.value = T.target.checked ? [...n.value || [], S] : n.value.filter((M) => M !== S)
            }, null, 40, Tm),
            X(f(S), 1)
          ]);
        }), 128)) : (r(), m(B, { key: 1 }, [
          (r(!0), m(B, null, ue(n.value, (S, k) => (r(), m("fieldset", {
            class: "nested-row",
            key: k
          }, [
            v("legend", null, f(e.t("ردیف", "Row")) + " " + f((k + 1).toLocaleString(e.t("fa", "en"))), 1),
            j(g, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: n.value[k],
              "onUpdate:modelValue": (T) => n.value[k] = T,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            v("button", {
              type: "button",
              class: "link",
              disabled: n.value.length <= (i.value.minItems || 0),
              onClick: (T) => n.value.splice(k, 1)
            }, f(e.t("حذف ردیف", "Remove row")), 9, Um)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: ((w = n.value) == null ? void 0 : w.length) >= i.value.maxItems,
            onClick: d
          }, f(e.t("افزودن ردیف", "Add row")), 9, Am)
        ], 64))
      ])) : i.value.properties ? (r(), m("fieldset", Em, [
        v("legend", null, f(H(Vt)(e.field, e.t)), 1),
        n.value ? (r(), m("div", Om, [
          (r(!0), m(B, null, ue(i.value.properties, (S, k) => {
            var T;
            return r(), he(g, {
              key: k,
              field: k,
              customer: i.value.properties.customerId ? n.value.customerId || "" : void 0,
              schema: S,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (T = i.value.required) == null ? void 0 : T.includes(k),
              modelValue: n.value[k],
              "onUpdate:modelValue": (M) => n.value[k] = M
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (r(), m("button", {
          key: 0,
          type: "button",
          onClick: p[0] || (p[0] = (S) => n.value = {})
        }, f(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && H(l).has("customers") && e.customer !== void 0 ? (r(), he(Po, {
        key: 2,
        modelValue: n.value,
        "onUpdate:modelValue": p[1] || (p[1] = (S) => n.value = S),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : a.value ? (r(), he(Ca, {
        field: e.field,
        key: a.value,
        kind: a.value,
        label: H(Vt)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: n.value,
        "onUpdate:modelValue": p[2] || (p[2] = (S) => n.value = S)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (r(), he(Im, {
        key: 4,
        modelValue: n.value,
        "onUpdate:modelValue": p[3] || (p[3] = (S) => n.value = S),
        field: e.field,
        label: H(Vt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (r(), m("label", Rm, [
        v("span", null, [
          X(f(H(Vt)(e.field, e.t)), 1),
          e.required ? (r(), m("b", Mm, " *")) : V("", !0)
        ]),
        s.value ? (r(), he(Ze, { key: 0 }, {
          default: de(() => [
            we(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[4] || (p[4] = (S) => n.value = S),
              required: e.required
            }, [
              p[8] || (p[8] = v("option", { value: "" }, "—", -1)),
              (r(!0), m(B, null, ue(s.value, (S) => (r(), m("option", { value: S }, f(e.t(o[S] || S, S)), 9, jm))), 256))
            ], 8, Nm), [
              [st, n.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (r(), he(Ze, { key: 1 }, {
          default: de(() => [
            we(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[5] || (p[5] = (S) => n.value = S),
              required: e.required
            }, [
              p[9] || (p[9] = v("option", { value: "" }, "—", -1)),
              v("option", qm, f(e.t("بله", "Yes")), 1),
              v("option", Lm, f(e.t("خیر", "No")), 1)
            ], 8, Dm), [
              [st, n.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? we((r(), m("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": p[6] || (p[6] = (S) => n.value = S),
          required: e.required
        }, null, 8, Fm)), [
          [qe, n.value]
        ]) : we((r(), m("input", {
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
        }, null, 8, Bm)), [
          [wo, n.value]
        ])
      ]));
    };
  }
}, zm = {
  key: 0,
  role: "alert"
}, Hm = {
  key: 1,
  class: "team"
}, Wm = { class: "op-actions" }, Km = ["disabled"], Jm = { class: "op-fields" }, Gm = ["disabled"], Xm = ["required"], Ym = ["value"], Qm = ["disabled"], Zm = { key: 2 }, _m = { key: 3 }, eh = ["onClick"], th = ["disabled", "onClick"], lh = { key: 4 }, ah = { class: "op-actions" }, nh = ["onClick"], ih = { key: 5 }, sh = { class: "op-actions" }, Zi = "/admin/api/team", oh = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = P(), l = P(), a = P(), n = P(""), i = P(""), s = P(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await He(Zi, "post", h), l.value = a.value = null, n.value = "", t.value = await He(Zi);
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
    async function u(h) {
      await Lt(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: h, remove: !0 });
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
      return r(), m(B, null, [
        i.value ? (r(), m("p", zm, f(i.value), 1)) : V("", !0),
        t.value ? (r(), m("div", Hm, [
          v("p", null, f(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", Wm, [
            v("button", {
              onClick: p[0] || (p[0] = (b) => {
                l.value = { name: "", scopes: [] }, a.value = null, n.value = "";
              })
            }, [
              j(ze, {
                name: "plus",
                size: 16
              }),
              X(f(e.t("نقش جدید", "New role")), 1)
            ]),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: p[1] || (p[1] = (b) => d({ email: "", roleId: "", active: !0 }))
            }, [
              j(ze, {
                name: "plus",
                size: 16
              }),
              X(f(e.t("همکار جدید", "Add staff")), 1)
            ], 8, Km)
          ]),
          l.value ? (r(), m("form", {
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
                  qe,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", Jm, [
              (r(!0), m(B, null, ue(t.value.available, (b) => (r(), he(sl, {
                class: "check",
                key: b,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": p[3] || (p[3] = (w) => l.value.scopes = w),
                value: b
              }, {
                default: de(() => [
                  X(f(e.t(
                    (b.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[b.split(".")[0]] || b),
                    b
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (r(!0), m(B, null, ue(l.value.scopes.filter((b) => !t.value.available.includes(b)), (b) => (r(), m("small", null, f(b) + " · " + f(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              j(ze, {
                name: "badge-check",
                size: 16
              }),
              X(f(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, Gm),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[4] || (p[4] = (b) => l.value = null)
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : V("", !0),
          a.value ? (r(), m("form", {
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
                  qe,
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
              }, null, 8, Xm), [
                [qe, n.value]
              ])
            ]),
            v("label", null, [
              X(f(e.t("نقش", "Role")), 1),
              j(Ze, null, {
                default: de(() => [
                  we(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": p[8] || (p[8] = (b) => a.value.roleId = b),
                    required: ""
                  }, [
                    p[12] || (p[12] = v("option", { value: "" }, "—", -1)),
                    (r(!0), m(B, null, ue(t.value.roles, (b) => (r(), m("option", {
                      value: b.id
                    }, f(b.name), 9, Ym))), 256))
                  ], 512), [
                    [st, a.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            j(sl, {
              kind: "switch",
              modelValue: a.value.active,
              "onUpdate:modelValue": p[9] || (p[9] = (b) => a.value.active = b)
            }, {
              default: de(() => [
                X(f(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, [
              j(ze, {
                name: "badge-check",
                size: 16
              }),
              X(f(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, Qm),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[10] || (p[10] = (b) => {
                a.value = null, n.value = "";
              })
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : V("", !0),
          !t.value.roles.length && !l.value ? (r(), m("p", Zm, f(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : V("", !0),
          t.value.roles.length ? (r(), m("h3", _m, f(e.t("نقش‌ها", "Roles")), 1)) : V("", !0),
          (r(!0), m(B, null, ue(t.value.roles, (b) => (r(), m("div", {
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
              j(ze, {
                name: "pencil",
                size: 16
              }),
              X(f(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, eh),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((w) => w.roleId === b.id),
              onClick: (w) => u(b)
            }, [
              j(ze, {
                name: "trash",
                size: 16
              }),
              X(f(e.t("حذف نقش", "Remove role")), 1)
            ], 8, th)
          ]))), 128)),
          t.value.members.length ? (r(), m("h3", lh, f(e.t("همکاران", "Staff")), 1)) : V("", !0),
          (r(!0), m(B, null, ue(t.value.members, (b) => {
            var w;
            return r(), m("div", ah, [
              v("bdi", null, f(b.email), 1),
              X(f((w = t.value.roles.find((S) => S.id === b.roleId)) == null ? void 0 : w.name) + " · " + f(b.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (S) => d(b)
              }, [
                j(ze, {
                  name: "pencil",
                  size: 16
                }),
                X(f(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, nh)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (r(), m("details", ih, [
            v("summary", null, f(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (r(!0), m(B, null, ue(t.value.events, (b) => {
              var w;
              return r(), m("div", sh, [
                v("time", null, f(new Date(b.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, f(b.actor === "owner" ? e.t("مالک", "Owner") : ((w = t.value.members.find((S) => S.id === b.actor)) == null ? void 0 : w.email) || b.actor), 1),
                v("bdi", null, f(b.operation), 1),
                v("strong", null, f(b.status), 1)
              ]);
            }), 256))
          ])) : V("", !0)
        ])) : V("", !0)
      ], 64);
    };
  }
}, uh = ["id"], rh = { key: 0 }, dh = {
  key: 1,
  class: "session-bar"
}, ch = {
  key: 0,
  class: "resource-bar"
}, fh = ["disabled", "aria-label"], vh = { value: "" }, mh = { value: "wallet" }, hh = { value: "checkout" }, ph = {
  key: 1,
  class: "resource-bar"
}, yh = ["value", "disabled", "aria-label"], gh = ["value"], bh = { class: "op-actions" }, kh = ["aria-expanded"], wh = ["data-method"], Ch = { class: "action-heading" }, $h = { key: 0 }, Sh = ["value", "disabled"], xh = ["value"], Vh = ["disabled"], Ih = {
  key: 0,
  class: "wide"
}, Ph = {
  key: 1,
  class: "wide",
  role: "status"
}, Th = { key: 0 }, Uh = { key: 0 }, Ah = { key: 0 }, Eh = {
  key: 4,
  class: "dt server-footer"
}, Oh = { class: "dt-foot" }, Rh = {
  key: 0,
  class: "page-size"
}, Mh = ["disabled"], Nh = ["value"], jh = { "aria-live": "polite" }, Dh = {
  key: 4,
  class: "op-actions"
}, qh = ["onClick"], Lh = {
  key: 5,
  role: "status"
}, Fh = ["href"], Bh = {
  key: 11,
  class: "op-actions"
}, zh = ["data-action", "disabled", "onClick"], pn = "/v1/api/Receipt/BasedOnInvoice", Hh = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var J;
    const t = e, l = t.t, a = $l(), n = $l([]), i = P(""), s = P({}), o = P({}), d = $l(), u = $l(), c = P(!1), h = P(""), p = P(""), g = P(!1), b = P(), w = P(), S = P(), k = document.querySelector("#app").dataset.grants.split(" "), T = k.includes("owner"), M = T || k.includes(t.module + ".write"), x = ae(() => n.value.find((y) => y.key === i.value)), N = new Set((J = document.querySelector("#app").dataset.pages) == null ? void 0 : J.split(/\s+/)), L = ae(() => {
      var y;
      return ((y = x.value) == null ? void 0 : y.path) === "/v1/api/Order/WalletTopUps";
    }), W = ae(() => {
      var y;
      return ((y = x.value) == null ? void 0 : y.key) === "post /v1/api/Invoice" && N.has("customers") && N.has("inventory");
    }), z = P(!1), ie = P(!1), fe = ae(() => n.value.find((y) => y.path === t.home && y.method === "get") || n.value.find((y) => y.method === "get")), pe = ae(() => n.value.filter((y) => y.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(y.path))), G = ae(() => n.value.filter((y) => y.method === "get" && (t.module === "referral" ? y.path.endsWith("/search") : y.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(y.resource)))), R = ae(() => G.value.includes(x.value)), q = P(), E = ae(() => {
      var y;
      return ((y = x.value) == null ? void 0 : y.path) === "/v1/api/Receipt" && x.value.method === "post";
    }), F = ae(() => {
      var y, O;
      return ((y = x.value) == null ? void 0 : y.path) === pn && ((O = q.value) == null ? void 0 : O.id);
    }), ve = ae(() => {
      var y, O;
      return Number(((y = o.value) == null ? void 0 : y.discount) || 0) + (((O = o.value) == null ? void 0 : O.drafts) || []).reduce((se, ke) => se + Number(ke.amount || 0), 0);
    }), $ = ae(() => {
      var y;
      return (F.value || E.value) && (!((y = o.value.drafts) != null && y.length) || o.value.drafts.some((O) => {
        var se, ke;
        return !((se = O.number) != null && se.trim()) || !((ke = O.bankAccountId) != null && ke.trim()) || !O.date || !(O.amount > 0);
      }) || !o.value.date || F.value && ve.value !== Number(q.value.netPrice) || E.value && !o.value.customerId && !o.value.phoneNumber);
    }), U = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function I(y) {
      var ke, me;
      const O = (ke = x.value) == null ? void 0 : ke.path;
      if (!O || x.value.method !== "get") return;
      const se = ((me = U[O]) == null ? void 0 : me[y]) || (R.value && O.endsWith("/Paged") ? O.replace("/Paged", y === "put" ? "/{id}" : "") : null);
      return n.value.find((Fe) => Fe.method === y && Fe.path === se);
    }
    const ee = ae(() => I("put")), be = ae(() => I("post"));
    function Le(y) {
      const O = G.value.find((se) => se.key === y);
      !O || c.value || (z.value = !1, Re.value = void 0, oe(O), Te());
    }
    function De(y, O) {
      Pe();
      const se = Object.values(y.schema.properties || {});
      ie.value = y.method !== "get" && !y.binary && y.schema.type !== "array" && se.length + y.params.length <= 5 && !se.some((ke) => ke.$ref || ["object", "array"].includes(ke.type)), oe(y, O);
    }
    const Re = P();
    function Pe() {
      var y;
      D.value && ((y = x.value) == null ? void 0 : y.method) === "get" && (Re.value = { key: i.value, params: { ...s.value } });
    }
    async function Qe() {
      const y = K.value;
      try {
        const O = await He("/v1/api/Customer/" + encodeURIComponent(y.id));
        if (K.value !== y) return;
        u.value ? u.value = O : d.value = O;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function nt() {
      if (c.value) return;
      ie.value = z.value = !1;
      const y = Re.value;
      Re.value = void 0, y ? (oe(n.value.find((O) => O.key === y.key)), s.value = y.params, Te()) : fe.value && (oe(fe.value), Te());
    }
    const ge = ae(() => {
      var me, Fe;
      const y = K.value;
      if (!y) return [];
      const O = y.orderId || (t.module === "order" ? y.id : null), se = y.invoiceId || (t.module === "invoice" ? y.id : null), ke = y.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          O,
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
          O,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((Fe = (me = x.value) == null ? void 0 : me.resource) != null && Fe.endsWith("Customer")) ? y.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([tt, , , Ne]) => Ne && tt !== t.anchor && document.getElementById(tt));
    });
    let Q;
    function le([y, O, se, ke]) {
      const me = document.getElementById(y);
      me && (location.hash && (location.hash = y), me.dispatchEvent(
        new CustomEvent("record", { detail: { path: O, key: se, value: ke } })
      ), me.scrollIntoView({ block: "start" }));
    }
    function C() {
      if (!Q || c.value) return;
      const { path: y, key: O, value: se } = Q;
      Q = null;
      const ke = n.value.find((me) => me.method === "get" && me.path === y);
      ke && (oe(ke), s.value[O] = se, Te());
    }
    function A(y) {
      c.value || (Q = y.detail, S.value.open ? C() : S.value.open = !0);
    }
    St(() => S.value.addEventListener("record", A)), Ft(() => {
      Q = null;
    });
    const D = ae(() => {
      const y = d.value;
      return Array.isArray(y) ? y : Array.isArray(y == null ? void 0 : y.items) && !y.id && !y.ticket ? y.items : Array.isArray(y == null ? void 0 : y.keys) ? y.keys : null;
    }), te = P({}), Y = ae(
      () => {
        var y;
        return ((y = D.value) == null ? void 0 : y.map((O, se) => ({
          ...O,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((ke) => {
            var me, Fe;
            return ((me = O[ke]) == null ? void 0 : me.title) || ((Fe = O[ke]) == null ? void 0 : Fe.name);
          }).map((ke) => [ke, O[ke].title || O[ke].name])),
          ...t.module === "referral" && O.typeId ? { referralType: te.value[O.typeId] || "—" } : {},
          _idx: se
        }))) || [];
      }
    ), Z = ae(() => {
      const y = Array.from(new Set(Y.value.flatMap((se) => Object.keys(se)))).filter(
        (se) => se !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(se) || se === "id")) && Y.value.some((ke) => ke[se] != null && typeof ke[se] != "object")
      ), O = [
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
      return [...new Set(O.concat(y))].filter((se) => y.includes(se)).map((se) => {
        var ke;
        return {
          key: se,
          label: Vt(se, l),
          width: 150,
          type: typeof ((ke = Y.value.find((me) => me[se] != null)) == null ? void 0 : ke[se]) == "number" ? "number" : "text",
          format: (me) => me == null || me === "" ? "—" : t.module === "licensing" && se === "status" ? l({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[me] || me, me) : t.module === "payment" && se === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[me] || me : t.module === "payment" && se === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][me] || me : se === "customerType" && [1, 2].includes(Number(me)) ? Number(me) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof me == "boolean" ? me ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(se) && typeof me == "string" && Number.isFinite(Date.parse(me)) ? new Date(me).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && se === "status" && [1, 2].includes(me) ? me === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : me
        };
      });
    }), re = ae(() => {
      var y, O, se;
      return ((se = (O = (y = a.value) == null ? void 0 : y.servers) == null ? void 0 : O[0]) == null ? void 0 : se.url) || "";
    }), ce = ae(
      () => n.value.filter(
        (y) => {
          var O, se, ke, me, Fe, tt, Ne, Ae, it;
          return y.path === pn && ((O = x.value) == null ? void 0 : O.resource) === "Invoice" && x.value.method === "get" && ((se = K.value) == null ? void 0 : se.id) && !K.value.isPaid && K.value.netPrice > 0 || y.resource === ((ke = x.value) == null ? void 0 : ke.resource) && y !== x.value && (y.path.includes("{") || y.params.some((Se) => Se.name === "id") || ((me = y.schema.properties) == null ? void 0 : me.id) || ((Fe = y.schema.properties) == null ? void 0 : Fe.paymentId)) && !(t.module === "order" && y.path.endsWith((tt = K.value) != null && tt.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Ne = K.value) == null ? void 0 : Ne.status) === "Revoked" && y.method !== "get") && !(t.module === "licensing" && (y.path.endsWith("/resume") && ((Ae = K.value) == null ? void 0 : Ae.status) !== "Suspended" || y.path.endsWith("/suspend") && ((it = K.value) == null ? void 0 : it.status) !== "Active")) && !y.path.endsWith("/upload") && !y.path.endsWith("/download");
        }
      )
    ), ne = ae(() => Number(s.value.pageNumber) || 1), _ = ae(
      () => {
        var y;
        return (y = x.value) == null ? void 0 : y.params.some((O) => O.name === "pageNumber");
      }
    ), Ve = ae(
      () => {
        var y, O, se;
        return ((y = d.value) == null ? void 0 : y.hasNext) ?? (((O = d.value) == null ? void 0 : O.totalCount) != null ? ne.value * (d.value.pageSize || s.value.pageSize || 20) < d.value.totalCount : ((se = D.value) == null ? void 0 : se.length) >= (s.value.pageSize || 20));
      }
    );
    function oe(y, O) {
      var se, ke, me, Fe, tt;
      if (y) {
        q.value = O, i.value = y.key, s.value = t.module === "payment" && y === fe.value ? { purpose: "" } : {}, o.value = y.schema.type === "array" ? [] : {}, d.value = u.value = w.value = b.value = void 0, h.value = p.value = "";
        for (const Ne of y.params) {
          const Ae = (O == null ? void 0 : O[Ne.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Ne.name];
          Ae != null && (s.value[Ne.name] = Ae);
        }
        if (E.value) {
          const Ne = /* @__PURE__ */ new Date(), Ae = new Date(Ne.getTime() - Ne.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: Ae, idempotencyKey: crypto.randomUUID(), drafts: [{ date: Ae }] };
        }
        if ((se = y.schema.properties) != null && se.tenantId && (o.value.tenantId = "local"), O) {
          if (y.method === "put" && !y.path.endsWith("/Status") || y.path === "/licenses/amend")
            for (const Ne in y.schema.properties)
              O[Ne] != null && (o.value[Ne] = JSON.parse(JSON.stringify(O[Ne])));
          if (y.method === "put") for (const Ne of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (ke = y.schema.properties) != null && ke[Ne + "Id"] && ((me = O[Ne]) != null && me.id) && (o.value[Ne + "Id"] = O[Ne].id);
          if ((Fe = y.schema.properties) != null && Fe.id && (o.value.id = O.id), y.path === pn) {
            const Ne = /* @__PURE__ */ new Date(), Ae = new Date(Ne.getTime() - Ne.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: O.id, date: Ae, discount: 0, drafts: [{ date: Ae, amount: O.netPrice }] };
          }
          (tt = y.schema.properties) != null && tt.paymentId && (o.value.paymentId = O.id), y.path === "/tickets/reply" && (w.value = O.id), y.method === "get" && y.params.every((Ne) => !Ne.required || s.value[Ne.name]) && Te(), S.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function Ce(y) {
      if (g.value = y.target.open, !g.value) {
        Re.value = void 0, ie.value = z.value = !1, u.value = d.value = void 0, b.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!a.value)
        try {
          a.value = await He("/admin/docs/" + t.module + "/openapi.json"), n.value = sd(a.value, t.module, l, M, T, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (Q) {
        C();
        return;
      }
      const O = n.value.find((se) => se.path === t.home && se.method === "get") || n.value.find((se) => se.method === "get");
      oe(O), O && await Te();
    }
    function $e(y) {
      let O = y.path;
      const se = new URLSearchParams();
      for (const ke of y.params) {
        const me = s.value[ke.name];
        if (ke.in === "path") {
          if (!me || [".", ".."].includes(me) || /[/?#\\]/.test(me))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          O = O.replace("{" + ke.name + "}", encodeURIComponent(me));
        } else me != null && me !== "" && se.set(ke.name, me);
      }
      return y.path === "/tickets/search" && se.set("preview", "1"), re.value + O + (se.size ? "?" + se : "");
    }
    async function Te() {
      var O, se, ke, me, Fe;
      if (c.value) return;
      const y = x.value;
      if (!$.value) {
        if (y.binary && !b.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(y.method !== "get" && !await Lt(
          [
            y.title,
            L.value ? o.value.phoneNumber : ((O = q.value) == null ? void 0 : O.serialNumber) || ((se = q.value) == null ? void 0 : se.number) || ((ke = q.value) == null ? void 0 : ke.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            y.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            E.value ? ve.value.toLocaleString(l("fa", "en")) : "",
            F.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          y.method === "delete"
        ))) {
          c.value = !0, h.value = p.value = "", d.value = u.value = void 0;
          try {
            let tt = Ma(o.value);
            y.binary && (tt = b.value), y.path === "/tickets/reply" && ((me = b.value) != null && me.length) && (tt.attachments = await Ff(re.value, tt.id, b.value));
            const Ne = await He(
              $e(y),
              y.method,
              y.method === "get" ? void 0 : tt
            );
            if (!g.value) return;
            if (d.value = Ne, t.module === "referral" && y.path === "/referrers/search" && He(re.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((Ae) => {
              te.value = Object.fromEntries(((Ae == null ? void 0 : Ae.items) || []).map((it) => [it.id, it.name]));
            }).catch(() => {
            }), y.method !== "get")
              if (ie.value = !1, p.value = l("عملیات انجام شد.", "Saved."), Re.value && n.value.some((Ae) => Ae.key === Re.value.key && (G.value.includes(Ae) || U[Ae.path]) && Ae.resource === y.resource) && ["put", "post"].includes(y.method)) {
                const Ae = Re.value;
                Re.value = void 0, z.value = !1, oe(n.value.find((it) => it.key === Ae.key)), s.value = Ae.params, d.value = await He($e(x.value)), p.value = l("تغییر ثبت شد.", "Saved.");
              } else if (E.value) {
                oe(fe.value);
                try {
                  d.value = await He($e(fe.value)), p.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (F.value) {
                const Ae = q.value.id, it = n.value.find((Se) => Se.method === "get" && Se.path === "/v1/api/Invoice/{id}");
                if (it) {
                  oe(it), s.value.id = Ae;
                  try {
                    d.value = await He($e(it)), p.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((Fe = q.value) != null && Fe.id && (t.module === "order" && y.path.startsWith("/v1/api/Order/{id}") && y.method !== "delete" || t.module === "licensing" && y.path.startsWith("/licenses/"))) {
                const Ae = q.value.id, it = n.value.find((Se) => Se.method === "get" && Se.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (it) {
                  oe(it), s.value.id = Ae;
                  try {
                    d.value = await He($e(it)), p.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((y.path === "/v1/api/Invoice" || L.value) && (Ne != null && Ne.id)) {
                const Ae = n.value.find((it) => it.method === "get" && it.path === (L.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (Ae) {
                  oe(Ae), s.value.id = Ne.id;
                  try {
                    d.value = await He($e(Ae));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else y.path === "/tickets/reply" ? (oe(n.value.find((Ae) => Ae.path === "/tickets/find")), s.value.id = tt.id, d.value = await He($e(x.value))) : Ne || (oe(
                n.value.find((Ae) => Ae.path === t.home && Ae.method === "get") || n.value.find((Ae) => Ae.method === "get")
              ), d.value = await He($e(x.value)), p.value = l("تغییر ثبت شد.", "Saved."));
          } catch (tt) {
            h.value = {
              401: l("دوباره وارد شوید.", "Please sign in again."),
              403: l("اجازه این عملیات را ندارید.", "Access denied."),
              404: l("موردی پیدا نشد.", "Not found."),
              409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[tt.status] || tt.message || l("درخواست انجام نشد.", "Request failed.");
          } finally {
            c.value = !1;
          }
        }
      }
    }
    function Me(y) {
      s.value.pageNumber = ne.value + y, Te();
    }
    function je(y) {
      Pe(), u.value = D.value[y._idx];
      const O = ce.value.find(
        (se) => se.method === "get" && (se.path.endsWith("/{id}") || se.path.endsWith("/find"))
      );
      O && u.value.id && oe(O, u.value);
    }
    const et = ae(() => x.value && (x.value !== fe.value && !R.value || !!u.value)), K = ae(
      () => {
        var y, O, se;
        return u.value || ((y = d.value) == null ? void 0 : y.ticket) || ((O = d.value) != null && O.id || (se = d.value) != null && se.code ? d.value : null);
      }
    );
    return (y, O) => {
      var se, ke, me, Fe, tt, Ne, Ae, it;
      return r(), m("details", {
        ref_key: "root",
        ref: S,
        class: "op",
        id: e.anchor,
        onToggle: Ee(Ce, ["self"])
      }, [
        v("summary", null, [
          X(f(e.title) + " ", 1),
          H(M) ? V("", !0) : (r(), m("small", rh, f(H(l)("فقط خواندن", "Read only")), 1)),
          et.value ? (r(), he(_e, {
            key: 1,
            class: "return-list",
            "icon-label": H(l)("بازگشت به فهرست", "Back to list"),
            disabled: c.value,
            onClick: Ee(nt, ["stop", "prevent"])
          }, {
            default: de(() => [
              j(ze, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : V("", !0)
        ]),
        g.value ? (r(), m(B, { key: 0 }, [
          e.module === "identity" ? (r(), he(oh, {
            key: 0,
            t: H(l)
          }, null, 8, ["t"])) : V("", !0),
          j(Rl, {
            message: h.value,
            tone: "danger",
            onDismiss: O[0] || (O[0] = (Se) => h.value = "")
          }, null, 8, ["message"]),
          j(Rl, {
            message: p.value,
            tone: "success",
            duration: 5e3,
            onDismiss: O[1] || (O[1] = (Se) => p.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && x.value === fe.value && !z.value ? (r(), m("div", dh, [
            v("span", null, f(H(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + f(((se = d.value) == null ? void 0 : se.activeSessions) ?? "–"), 1),
            H(M) && ((ke = d.value) == null ? void 0 : ke.activeSessions) > 1 ? (r(), m("button", {
              key: 0,
              onClick: O[2] || (O[2] = (Se) => De(n.value.find((Oe) => Oe.path === "/admin/api/sessions/others")))
            }, [
              j(ze, { name: "log-out" }),
              X(f(H(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : V("", !0)
          ])) : V("", !0),
          x.value ? (r(), m(B, { key: 2 }, [
            e.module === "payment" && x.value === fe.value && !u.value ? (r(), m("div", ch, [
              j(Ze, null, {
                default: de(() => [
                  we(v("select", {
                    "onUpdate:modelValue": O[3] || (O[3] = (Se) => s.value.purpose = Se),
                    disabled: c.value,
                    "aria-label": H(l)("نوع پرداخت", "Payment purpose"),
                    onChange: O[4] || (O[4] = (Se) => Me(1 - ne.value))
                  }, [
                    v("option", vh, f(H(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                    v("option", mh, f(H(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                    v("option", hh, f(H(l)("خرید", "Checkout")), 1)
                  ], 40, fh), [
                    [st, s.value.purpose]
                  ])
                ]),
                _: 1
              })
            ])) : V("", !0),
            R.value && !u.value ? (r(), m("div", ph, [
              j(Ze, null, {
                default: de(() => [
                  v("select", {
                    class: "resource-list",
                    value: i.value,
                    disabled: c.value,
                    "aria-label": H(l)("نوع فهرست", "List type"),
                    onChange: O[5] || (O[5] = (Se) => Le(Se.target.value))
                  }, [
                    (r(!0), m(B, null, ue(G.value, (Se) => (r(), m("option", {
                      key: Se.key,
                      value: Se.key
                    }, f(Se.title), 9, gh))), 128))
                  ], 40, yh)
                ]),
                _: 1
              }),
              be.value && !pe.value.includes(be.value) ? (r(), he(_e, {
                key: 0,
                class: "add-action",
                disabled: c.value,
                onClick: O[6] || (O[6] = (Se) => De(be.value))
              }, {
                default: de(() => [
                  j(ze, { name: "plus" }),
                  X(f(be.value.title), 1)
                ]),
                _: 1
              }, 8, ["disabled"])) : V("", !0)
            ])) : V("", !0),
            v("div", bh, [
              et.value ? V("", !0) : (r(), m(B, { key: 0 }, [
                (r(!0), m(B, null, ue(R.value && x.value !== fe.value ? pe.value.filter((Se) => Se === be.value) : pe.value, (Se) => (r(), he(_e, {
                  class: "add-action",
                  key: Se.key,
                  disabled: c.value,
                  onClick: (Oe) => De(Se)
                }, {
                  default: de(() => [
                    j(ze, {
                      name: "plus",
                      size: 16
                    }),
                    X(f(Se.title), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"]))), 128)),
                v("button", {
                  type: "button",
                  class: "link advanced",
                  "aria-expanded": z.value,
                  onClick: O[7] || (O[7] = (Se) => z.value = !z.value)
                }, f(H(l)("فیلترها و عملیات دیگر", "Filters and more actions")), 9, kh)
              ], 64))
            ]),
            (r(), he(Js(ie.value ? Zt : "div"), nl(ie.value ? { modelValue: !0, title: x.value.title } : {}, {
              "onUpdate:modelValue": O[13] || (O[13] = (Se) => {
                Se || nt();
              })
            }), {
              default: de(() => {
                var Se;
                return [
                  ie.value && h.value ? (r(), he(H(bl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: de(() => [
                      X(f(h.value), 1)
                    ]),
                    _: 1
                  })) : V("", !0),
                  we(v("form", {
                    class: "action-form",
                    "data-method": x.value.method,
                    onSubmit: Ee(Te, ["prevent"])
                  }, [
                    v("div", Ch, [
                      v("strong", null, [
                        X(f(x.value.title) + " ", 1),
                        q.value ? (r(), m("bdi", $h, f(q.value.serialNumber || q.value.number || q.value.code || q.value.title || q.value.name), 1)) : V("", !0)
                      ]),
                      v("span", null, f(x.value.method === "get" ? H(l)("مشاهده", "Read") : x.value.method === "delete" ? H(l)("حذف", "Delete") : x.value.method === "post" ? H(l)("ثبت یا اجرا", "Submit") : H(l)("ویرایش", "Edit")), 1)
                    ]),
                    we(v("label", null, [
                      X(f(H(l)("عملیات", "Action")), 1),
                      j(Ze, null, {
                        default: de(() => [
                          v("select", {
                            value: i.value,
                            disabled: c.value,
                            onChange: O[8] || (O[8] = (Oe) => oe(n.value.find((vt) => vt.key === Oe.target.value)))
                          }, [
                            (r(!0), m(B, null, ue(n.value, (Oe) => (r(), m("option", {
                              key: Oe.key,
                              value: Oe.key
                            }, f(Oe.title), 9, xh))), 128))
                          ], 40, Sh)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [yl, z.value || !ie.value && !D.value && x.value === fe.value]
                    ]),
                    (r(), m("fieldset", {
                      key: i.value,
                      disabled: c.value,
                      class: "op-fields"
                    }, [
                      (r(!0), m(B, null, ue(x.value.params.filter((Oe) => !(q.value && Oe.in === "path") && (!_.value || !["pageNumber", "pageSize"].includes(Oe.name))), (Oe) => (r(), he(hn, {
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
                      E.value ? (r(), m("p", Ih, f(H(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + f(ve.value.toLocaleString(H(l)("fa", "en"))), 1)) : V("", !0),
                      F.value ? (r(), m("p", Ph, [
                        X(f(H(l)("مبلغ فاکتور", "Invoice total")) + " " + f(Number(q.value.netPrice).toLocaleString(H(l)("fa", "en"))) + " · " + f(H(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + f(ve.value.toLocaleString(H(l)("fa", "en"))) + " ", 1),
                        $.value ? (r(), m("span", Th, f(H(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : V("", !0)
                      ])) : V("", !0),
                      L.value ? (r(), he(Gf, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": O[9] || (O[9] = (Oe) => o.value = Oe),
                        t: H(l)
                      }, null, 8, ["modelValue", "t"])) : V("", !0),
                      W.value ? (r(), he(rv, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": O[10] || (O[10] = (Oe) => o.value = Oe),
                        t: H(l)
                      }, null, 8, ["modelValue", "t"])) : V("", !0),
                      (r(!0), m(B, null, ue(W.value || L.value ? {} : F.value ? Object.fromEntries(Object.entries(x.value.schema.properties).filter(([Oe]) => ["drafts", "date", "description", "discount"].includes(Oe))) : x.value.schema.properties, (Oe, vt) => {
                        var ci;
                        return we((r(), he(hn, {
                          key: "b" + vt,
                          schema: Oe,
                          doc: a.value,
                          field: vt,
                          customer: x.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[vt],
                          "onUpdate:modelValue": (Oo) => o.value[vt] = Oo,
                          required: (ci = x.value.schema.required) == null ? void 0 : ci.includes(vt),
                          path: x.value.path,
                          t: H(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [yl, !(E.value && ["idempotencyKey", "invoiceId"].includes(vt)) && !(q.value && vt === "id" && e.module === "licensing") && !(Re.value && x.value.method === "put" && (e.module === "referral" && vt === "id" || e.module === "discount" && vt === "code")) && (x.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(vt))]
                        ]);
                      }), 128)),
                      x.value.schema.type === "array" ? (r(), he(hn, {
                        key: 4,
                        schema: x.value.schema,
                        doc: a.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": O[11] || (O[11] = (Oe) => o.value = Oe),
                        path: x.value.path,
                        t: H(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : V("", !0),
                      x.value.binary || x.value.path === "/tickets/reply" ? (r(), he(oi, {
                        key: 5,
                        modelValue: b.value,
                        "onUpdate:modelValue": O[12] || (O[12] = (Oe) => b.value = Oe),
                        max: x.value.path === "/tickets/reply" ? 5 : 1,
                        limit: x.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: H(l)("پیوست خصوصی", "Private attachment"),
                        disabled: c.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : V("", !0)
                    ], 8, Vh)),
                    x.value.method !== "get" ? (r(), m("small", Uh, f(H(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : V("", !0),
                    j(_e, {
                      disabled: $.value || (L.value ? !o.value.userId : W.value && (!((Se = o.value.items) != null && Se.length) || o.value.items.some((Oe) => Oe.netPrice < 0 || !Oe.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: x.value.method === "delete" ? "danger" : "primary",
                      busy: c.value
                    }, {
                      default: de(() => [
                        X(f(c.value ? H(l)("در حال اجرا…", "Working…") : x.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, wh), [
                    [yl, z.value || e.module !== "identity" && (x.value.method !== "get" || !K.value) && (x.value !== fe.value && !R.value || !D.value && !c.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && x.value === fe.value && D.value && !z.value ? (r(), he(um, {
              key: 2,
              initial: d.value,
              base: re.value,
              t: H(l),
              write: H(M)
            }, null, 8, ["initial", "base", "t", "write"])) : D.value && !u.value ? (r(), m(B, { key: 3 }, [
              _.value && D.value.length ? (r(), m("small", Ah, f(H(l)("جست‌وجو، فیلتر و مرتب‌سازی جدول روی همین صفحه انجام می‌شود.", "Table search, filters and sorting apply to this page.")), 1)) : V("", !0),
              Z.value.length ? (r(), he(Dl, {
                key: i.value + ne.value,
                title: e.title,
                columns: Z.value,
                rows: Y.value,
                "row-key": "_idx",
                onOpen: je,
                views: ["table", "cards"],
                features: { actions: !0, filters: !0, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !_.value, size: !_.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: H(l)("fa", "en")
              }, {
                actions: de(({ row: Se }) => [
                  ee.value ? (r(), he(Pt, {
                    key: 0,
                    icon: "pencil",
                    label: H(l)("ویرایش", "Edit"),
                    disabled: c.value,
                    onClick: (Oe) => De(ee.value, D.value[Se._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : V("", !0),
                  j(Pt, {
                    icon: "eye",
                    label: H(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (Oe) => je(Se)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : D.value.length ? (r(), he(Rn, {
                key: 2,
                value: D.value,
                t: H(l)
              }, null, 8, ["value", "t"])) : (r(), he(H(ii), {
                key: 3,
                title: H(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              _.value ? (r(), m("div", Eh, [
                v("div", Oh, [
                  x.value.params.some((Se) => Se.name === "pageSize") ? (r(), m("label", Rh, [
                    X(f(H(l)("ردیف", "Rows")) + " ", 1),
                    j(Ze, null, {
                      default: de(() => [
                        we(v("select", {
                          "onUpdate:modelValue": O[14] || (O[14] = (Se) => s.value.pageSize = Se),
                          disabled: c.value,
                          onChange: O[15] || (O[15] = (Se) => Me(1 - ne.value))
                        }, [
                          (r(), m(B, null, ue([10, 20, 50, 100], (Se) => v("option", {
                            key: Se,
                            value: Se
                          }, f(Se.toLocaleString(H(l)("fa", "en"))), 9, Nh)), 64))
                        ], 40, Mh), [
                          [
                            st,
                            s.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : V("", !0),
                  v("span", jh, f(H(l)("صفحهٔ ", "Page ")) + f(ne.value.toLocaleString(H(l)("fa", "en"))), 1),
                  ne.value > 1 || Ve.value ? (r(), he(H(ua), {
                    key: 1,
                    "model-value": ne.value,
                    locale: H(l)("fa", "en"),
                    total: Math.max(ne.value + +!!Ve.value, Math.ceil((((me = d.value) == null ? void 0 : me.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": O[16] || (O[16] = (Se) => !c.value && Me(Se - ne.value))
                  }, null, 8, ["model-value", "locale", "total"])) : V("", !0)
                ])
              ])) : V("", !0)
            ], 64)) : V("", !0),
            ge.value.length ? (r(), m("div", Dh, [
              (r(!0), m(B, null, ue(ge.value, (Se) => (r(), m("button", {
                class: "link",
                onClick: (Oe) => le(Se)
              }, f(Se[4]), 9, qh))), 256))
            ])) : V("", !0),
            (Fe = d.value) != null && Fe.token || (tt = d.value) != null && tt.activationKey ? (r(), m("p", Lh, f(H(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : V("", !0),
            e.module === "customer" && ((Ne = K.value) != null && Ne.id) && ((Ae = x.value.resource) != null && Ae.endsWith("Customer")) && x.value.method === "get" ? (r(), he(ym, {
              key: K.value.id,
              customer: K.value,
              write: H(M),
              t: H(l),
              onReload: Qe
            }, null, 8, ["customer", "write", "t"])) : V("", !0),
            K.value && x.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(K.value.items) || e.module === "payment" && K.value.amount != null) ? (r(), he(Sv, {
              key: 7,
              record: K.value,
              module: e.module,
              t: H(l)
            }, null, 8, ["record", "module", "t"])) : K.value && ["customer", "referral", "discount"].includes(e.module) ? (r(), he(Ev, {
              key: 8,
              record: K.value,
              types: te.value,
              module: e.module,
              t: H(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || z.value) && (u.value != null || !D.value && d.value != null) ? (r(), he(Rn, {
              key: 9,
              value: u.value ?? d.value,
              t: H(l)
            }, null, 8, ["value", "t"])) : V("", !0),
            (it = d.value) != null && it.ticket ? (r(!0), m(B, { key: 10 }, ue(d.value.messages, (Se) => (r(), m(B, null, [
              (r(!0), m(B, null, ue(H(Vo)(Se), (Oe, vt) => (r(), m("a", {
                key: Oe,
                href: re.value + "/tickets/download?id=" + encodeURIComponent(d.value.ticket.id) + "&file=" + encodeURIComponent(Oe.slice(6)),
                download: ""
              }, f(H(l)("دریافت پیوست", "Download attachment")) + " · " + f(Se.authorName) + " · " + f(vt + 1), 9, Fh))), 128))
            ], 64))), 256)) : V("", !0),
            K.value ? (r(), m("div", Bh, [
              (r(!0), m(B, null, ue(ce.value, (Se) => (r(), m("button", {
                "data-action": Se.key,
                key: Se.key,
                disabled: c.value,
                onClick: (Oe) => De(Se, K.value)
              }, f(Se.title), 9, zh))), 128))
            ])) : V("", !0)
          ], 64)) : V("", !0)
        ], 64)) : V("", !0)
      ], 40, uh);
    };
  }
};
function kt(e, t, l, a, n) {
  return (i) => () => ye(Hh, { module: e, anchor: t, title: i(l, a), home: n, t: i });
}
const Wh = kt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), Kh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wh
}, Symbol.toStringTag, { value: "Module" })), Jh = ["id"], Gh = { class: "place-actions" }, Xh = { key: 1 }, Yh = { key: 1 }, ui = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = P([]), a = P([]), n = P(!1), i = P(""), s = P(""), o = P({}), d = P(!1), u = P(!1), c = ae(() => l.value.map(Qi)), h = ae(() => t[e.depth]), p = ae(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function g(T, M = "GET", x) {
      const N = await fetch("/v1/api/" + T, { method: M, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: x && JSON.stringify(x) });
      if (!N.ok) throw Error(N.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return M === "GET" ? N.json() : null;
    }
    let b;
    async function w() {
      b == null || b.abort();
      const T = b = new AbortController(), M = e.depth;
      n.value = !0, i.value = "";
      try {
        const [x, N] = await Promise.all([Mn(t[M].api, T.signal), M ? Mn(t[M - 1].api, T.signal) : []]);
        if (T.signal.aborted) return;
        a.value = x.map((L) => ({ ...L, parent: Qi(L.province || L.country || {}).label })), l.value = N;
      } catch {
        T.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        T === b && (n.value = !1);
      }
    }
    function S(T = {}, M = !1) {
      var x, N;
      i.value = s.value = "", o.value = { ...T, parentId: ((x = T.province) == null ? void 0 : x.id) || ((N = T.country) == null ? void 0 : N.id) }, u.value = M, d.value = !0;
    }
    async function k() {
      var z, ie;
      if (n.value) return;
      const { id: T, name: M } = o.value;
      if (!(M != null && M.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: x, code: N } = h.value, L = l.value.find((fe) => fe.id === o.value.parentId);
      if (e.depth && !L && !u.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const W = { name: M.trim(), countryId: e.depth === 1 ? L == null ? void 0 : L.id : (z = L == null ? void 0 : L.country) == null ? void 0 : z.id, provinceId: e.depth === 2 ? L == null ? void 0 : L.id : void 0 };
      N && (W[N] = ((ie = o.value[N]) == null ? void 0 : ie.trim()) || null), n.value = !0;
      try {
        await g(x + (T ? "/" + T : ""), u.value ? "DELETE" : T ? "PUT" : "POST", u.value ? void 0 : W), d.value = !1, s.value = u.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (fe) {
        i.value = fe.message;
        return;
      } finally {
        n.value = !1;
      }
      await w();
    }
    return (T, M) => (r(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: M[8] || (M[8] = Ee((x) => x.target.open && w(), ["self"]))
    }, [
      v("summary", null, f(h.value.title), 1),
      d.value ? V("", !0) : (r(), he(Rl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: M[0] || (M[0] = (x) => i.value = "")
      }, null, 8, ["message"])),
      j(Rl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: M[1] || (M[1] = (x) => s.value = "")
      }, null, 8, ["message"]),
      (r(), he(Dl, {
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
        toolbar: de(() => [
          j(_e, {
            class: "add-action",
            disabled: n.value,
            onClick: M[2] || (M[2] = (x) => S())
          }, {
            default: de(() => [
              X(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: de(({ row: x }) => [
          v("div", Gh, [
            j(Pt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: n.value,
              onClick: (N) => S(x)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(Pt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: n.value,
              onClick: (N) => S(x, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      j(Zt, {
        modelValue: d.value,
        "onUpdate:modelValue": [
          M[6] || (M[6] = (x) => d.value = x),
          M[7] || (M[7] = (x) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: de(() => [
          v("form", {
            onSubmit: Ee(k, ["prevent"])
          }, [
            i.value ? (r(), he(H(bl), {
              key: 0,
              tone: "danger"
            }, {
              default: de(() => [
                X(f(i.value), 1)
              ]),
              _: 1
            })) : V("", !0),
            u.value ? (r(), m("p", Xh, f(o.value.name) + " · " + f(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (r(), m(B, { key: 2 }, [
              j(Ge, {
                modelValue: o.value.name,
                "onUpdate:modelValue": M[3] || (M[3] = (x) => o.value.name = x),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (r(), he(Dt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": M[4] || (M[4] = (x) => o.value.parentId = x),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : V("", !0),
              e.depth && o.value.id ? (r(), m("small", Yh, f(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : V("", !0),
              h.value.code ? (r(), he(Ge, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": M[5] || (M[5] = (x) => o.value[h.value.code] = x),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : V("", !0)
            ], 64)),
            j(_e, {
              type: "submit",
              tone: u.value ? "danger" : "primary",
              busy: n.value
            }, {
              default: de(() => [
                X(f(u.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, Jh));
  }
}, Qh = (e) => () => ye(ui, { t: e, depth: 2, anchor: "cities" }), Zh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Qh
}, Symbol.toStringTag, { value: "Module" })), _h = kt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), ep = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _h
}, Symbol.toStringTag, { value: "Module" })), tp = { class: "library" }, lp = ["data-bytes"], ap = { dir: "ltr" }, np = ["max", "value", "aria-label"], ip = {
  key: 0,
  class: "resume-media"
}, sp = ["max", "value", "aria-label"], op = ["disabled"], up = ["disabled"], rp = ["disabled"], dp = {
  key: 2,
  class: "file-actions"
}, cp = ["disabled"], fp = ["disabled"], vp = ["disabled"], mp = ["disabled", "aria-pressed"], hp = ["disabled"], pp = { key: 0 }, yp = { key: 1 }, gp = { value: "" }, bp = {
  key: 3,
  role: "alert"
}, kp = ["disabled"], wp = ["aria-label"], Cp = ["aria-pressed", "disabled", "onClick"], $p = { value: "" }, Sp = ["disabled"], xp = {
  key: 4,
  role: "alert"
}, Vp = { role: "status" }, Ip = { class: "media-cards" }, Pp = ["aria-pressed", "onClick"], Tp = { key: 0 }, Up = ["src", "alt"], Ap = { key: 2 }, Ep = { key: 5 }, Op = {
  key: 6,
  class: "pair"
}, Rp = ["disabled"], Mp = ["disabled"], Np = ["src", "alt"], jp = ["href"], Dp = {
  key: 1,
  role: "alert"
}, qp = ["disabled"], Lp = ["disabled"], To = /* @__PURE__ */ jl({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, a = P([]), n = P([]), i = P(0), s = P(0), o = P(0), d = P(0), u = P(""), c = P(""), h = P(!1), p = P(!1), g = P(""), b = P(""), w = P(!1), S = P(), k = P(), T = P(""), M = P(!!e.picker), x = (ge) => "/media/library/" + ge;
    function N(ge) {
      return ge < 1024 ? ge.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        ge >= 1073741824 ? ge / 1073741824 : ge >= 1048576 ? ge / 1048576 : ge / 1024
      ) + (ge >= 1073741824 ? " GiB" : ge >= 1048576 ? " MiB" : " KiB");
    }
    async function L(ge, Q = "GET", le) {
      const C = await fetch("/api/v1/media" + ge, {
        method: Q,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": le instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: le,
        cache: "no-store"
      });
      if (!C.ok) throw C.status;
      if (C.status !== 204) return C.json();
    }
    async function W(ge) {
      if (!p.value) {
        p.value = !0, g.value = "", b.value = "";
        try {
          await ge();
        } catch (Q) {
          const le = {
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
          g.value = le[Number(Q)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    const z = P([]), ie = P(!1), fe = P(""), pe = P(""), G = P(!1), R = ae(() => Array.from(new Set(n.value.flatMap((ge) => ge.split("/").map((Q, le, C) => C.slice(0, le + 1).join("/")))))), q = ae(() => R.value.filter((ge) => ge.split("/").slice(0, -1).join("/") === c.value)), E = ae(() => c.value ? c.value.split("/").map((ge, Q, le) => le.slice(0, Q + 1).join("/")) : []);
    function F(ge) {
      c.value = T.value = ge, u.value = "", h.value = !1, W(() => I());
    }
    function ve(ge) {
      if (e.picker) return l("pick", ge.id);
      if (!ie.value) return Qe(ge);
      z.value = z.value.includes(ge) ? z.value.filter((Q) => Q !== ge) : [...z.value, ge];
    }
    function $(ge) {
      g.value = "", fe.value = ge, pe.value = ge === "rename" ? c.value : ge === "create" && c.value ? c.value + "/" : "", G.value = !0;
    }
    function U() {
      W(async () => {
        const ge = fe.value === "move";
        await L("?organize=1", "POST", JSON.stringify({
          action: fe.value,
          source: ge || fe.value === "create" ? "" : c.value,
          destination: pe.value.trim(),
          files: ge ? z.value.map(({ id: Q, revision: le }) => ({ id: Q, revision: le })) : []
        })), c.value = T.value = fe.value === "remove" ? E.value.at(-2) || "" : pe.value.trim(), G.value = ie.value = !1, u.value = "", h.value = !1, await I(), b.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function I(ge = 0) {
      const Q = await L(
        "?" + new URLSearchParams({
          q: u.value,
          folder: c.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(ge)
        })
      );
      z.value = [], a.value = Q.files, n.value = Q.folders, i.value = Q.used, s.value = Q.quota, o.value = Q.total, d.value = ge;
    }
    const ee = P(), be = P(0);
    let Le = "";
    function De() {
      location.hash === "#library" && !e.picker && W(() => I());
    }
    St(() => window.addEventListener("hashchange", De)), Ft(() => window.removeEventListener("hashchange", De)), St(() => W(async () => {
      await I();
      try {
        const ge = await si(e.picker);
        Le = ge.key, ee.value = ge.pending;
      } catch {
        Le = "";
      }
    }));
    function Re() {
      W(async () => {
        await Da(Le, ee.value, L, () => {
        }, !0), ee.value = void 0, k.value = void 0;
      });
    }
    function Pe() {
      var Q;
      const ge = ((Q = ee.value) == null ? void 0 : Q.file) || k.value;
      ge && W(async () => {
        var A;
        const le = ((A = ee.value) == null ? void 0 : A.params) || { name: ge.name, imageOnly: String(!!e.picker), public: String(M.value), folder: T.value };
        if (!ee.value && Le && ge.size > 0 && ge.size <= 67108864 && crypto.randomUUID)
          try {
            ee.value = await Lf(Le, ge, le);
          } catch {
            Le = "";
          }
        const C = ee.value ? await Da(Le, ee.value, L, (D) => be.value = D) : await ja(() => L("?" + new URLSearchParams(le), "POST", ge));
        ee.value = void 0, T.value = le.folder, u.value = "", c.value = T.value, h.value = !1, k.value = void 0, await I(), b.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + C.name, e.picker && C.thumbnail && l("pick", C.id);
      });
    }
    function Qe(ge) {
      g.value = "", S.value = { ...ge }, w.value = !0;
    }
    async function nt(ge = !1) {
      const Q = S.value;
      ge && !await Lt(e.t("فایل حذف شود؟ ", "Delete file? ") + Q.name) || W(async () => {
        await L(
          "/" + Q.id,
          ge ? "DELETE" : "PUT",
          JSON.stringify({
            name: Q.name,
            folder: Q.folder,
            public: Q.public,
            alt: Q.alt,
            revision: Q.revision
          })
        ), w.value = !1, await I(), b.value = e.t("انجام شد.", "Done.");
      });
    }
    return (ge, Q) => (r(), m("div", tp, [
      v("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        v("strong", null, f(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("span", null, f((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        v("bdi", ap, f(N(i.value)) + " / " + f(N(s.value)), 1),
        v("small", null, f(i.value.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        v("progress", {
          class: lt({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, np)
      ], 8, lp),
      ee.value ? (r(), m("div", ip, [
        v("bdi", null, f(ee.value.file.name), 1),
        v("span", null, f(ee.value.params.folder || e.t("ریشه", "Root")) + " · " + f(ee.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        v("progress", {
          max: ee.value.file.size,
          value: be.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, sp),
        v("button", {
          disabled: p.value,
          onClick: Pe
        }, f(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, op),
        v("button", {
          disabled: p.value,
          onClick: Re
        }, f(e.t("لغو", "Cancel")), 9, up)
      ])) : (r(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Ee(Pe, ["prevent"])
      }, [
        j(oi, {
          modelValue: k.value,
          "onUpdate:modelValue": Q[0] || (Q[0] = (le) => k.value = le),
          disabled: p.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        j(Ge, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: T.value,
          "onUpdate:modelValue": Q[1] || (Q[1] = (le) => T.value = le),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? V("", !0) : (r(), he(sl, {
          key: 0,
          kind: "switch",
          modelValue: M.value,
          "onUpdate:modelValue": Q[2] || (Q[2] = (le) => M.value = le)
        }, {
          default: de(() => [
            X(f(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", {
          class: "add-action",
          disabled: p.value || !k.value
        }, f(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, rp)
      ], 32)),
      v("small", null, f(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? V("", !0) : (r(), m("div", dp, [
        v("button", {
          class: "add-action",
          disabled: p.value,
          onClick: Q[3] || (Q[3] = (le) => $("create"))
        }, f(e.t("پوشهٔ جدید", "New folder")), 9, cp),
        c.value ? (r(), m("button", {
          key: 0,
          disabled: p.value,
          onClick: Q[4] || (Q[4] = (le) => $("rename"))
        }, f(e.t("تغییر مسیر پوشه", "Rename folder")), 9, fp)) : V("", !0),
        c.value && !q.value.length && !o.value ? (r(), m("button", {
          key: 1,
          disabled: p.value,
          onClick: Q[5] || (Q[5] = (le) => $("remove"))
        }, f(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, vp)) : V("", !0),
        v("button", {
          disabled: p.value,
          "aria-pressed": ie.value,
          onClick: Q[6] || (Q[6] = (le) => {
            ie.value = !ie.value, z.value = [];
          })
        }, f(ie.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, mp),
        z.value.length ? (r(), m("button", {
          key: 2,
          disabled: p.value,
          onClick: Q[7] || (Q[7] = (le) => $("move"))
        }, f(e.t("انتقال", "Move")) + " · " + f(z.value.length.toLocaleString(e.t("fa", "en"))), 9, hp)) : V("", !0)
      ])),
      j(Zt, {
        modelValue: G.value,
        "onUpdate:modelValue": Q[10] || (Q[10] = (le) => G.value = le),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: de(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: Ee(U, ["prevent"])
          }, [
            fe.value === "remove" ? (r(), m("p", pp, [
              X(f(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, f(c.value), 1)
            ])) : fe.value === "move" ? (r(), m("label", yp, [
              X(f(e.t("مقصد", "Destination")), 1),
              j(Ze, null, {
                default: de(() => [
                  we(v("select", {
                    "onUpdate:modelValue": Q[8] || (Q[8] = (le) => pe.value = le),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    v("option", gp, f(e.t("ریشه", "Root")), 1),
                    (r(!0), m(B, null, ue(R.value, (le) => (r(), m("option", { key: le }, f(le), 1))), 128))
                  ], 512), [
                    [st, pe.value]
                  ])
                ]),
                _: 1
              })
            ])) : (r(), he(Ge, {
              key: 2,
              modelValue: pe.value,
              "onUpdate:modelValue": Q[9] || (Q[9] = (le) => pe.value = le),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            g.value ? (r(), m("p", bp, f(g.value), 1)) : V("", !0),
            v("button", { disabled: p.value }, f(fe.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, kp)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      n.value.length ? (r(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (r(!0), m(B, null, ue(["", ...E.value, ...q.value], (le) => (r(), m("button", {
          type: "button",
          "aria-pressed": c.value === le,
          disabled: p.value,
          onClick: (C) => F(le)
        }, [
          j(ze, {
            name: "folder-open",
            size: 17
          }),
          X(f(le.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, Cp))), 256))
      ], 8, wp)) : V("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: Q[15] || (Q[15] = Ee((le) => W(() => I()), ["prevent"]))
      }, [
        j(Ge, {
          modelValue: u.value,
          "onUpdate:modelValue": Q[11] || (Q[11] = (le) => u.value = le),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          X(f(e.t("پوشه", "Folder")), 1),
          j(Ze, null, {
            default: de(() => [
              we(v("select", {
                "onUpdate:modelValue": Q[12] || (Q[12] = (le) => c.value = le),
                onChange: Q[13] || (Q[13] = (le) => F(c.value))
              }, [
                v("option", $p, f(e.t("همه", "All")), 1),
                (r(!0), m(B, null, ue(R.value, (le) => (r(), m("option", { key: le }, f(le), 1))), 128))
              ], 544), [
                [st, c.value]
              ])
            ]),
            _: 1
          })
        ]),
        j(sl, {
          modelValue: h.value,
          "onUpdate:modelValue": Q[14] || (Q[14] = (le) => h.value = le)
        }, {
          default: de(() => [
            X(f(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: p.value }, f(e.t("جست‌وجو در رسانه", "Find media")), 9, Sp)
      ], 32),
      g.value && !w.value && !G.value ? (r(), m("p", xp, f(g.value), 1)) : V("", !0),
      v("p", Vp, f(p.value ? e.t("در حال پردازش…", "Working…") : b.value), 1),
      v("div", Ip, [
        (r(!0), m(B, null, ue(a.value, (le) => (r(), m("button", {
          key: le.id,
          type: "button",
          class: "asset",
          "aria-pressed": ie.value ? z.value.includes(le) : void 0,
          onClick: (C) => ve(le)
        }, [
          ie.value ? (r(), m("span", Tp, f(z.value.includes(le) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : V("", !0),
          le.thumbnail ? (r(), m("img", {
            key: 1,
            src: x(le.id) + "?thumb=1",
            alt: le.alt,
            loading: "lazy"
          }, null, 8, Up)) : (r(), m("bdi", Ap, f(le.mime), 1)),
          Q[25] || (Q[25] = X()),
          v("bdi", null, f(le.name), 1),
          v("small", null, f(le.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + f(N(le.size + le.thumbnail)) + " · " + f(le.references) + " " + f(e.t("ارجاع", "links")), 1)
        ], 8, Pp))), 128))
      ]),
      !o.value && !p.value ? (r(), m("p", Ep, f(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : V("", !0),
      o.value > 30 ? (r(), m("div", Op, [
        v("button", {
          type: "button",
          disabled: !d.value,
          onClick: Q[16] || (Q[16] = (le) => W(() => I(d.value - 30)))
        }, f(e.t("قبلی", "Previous")), 9, Rp),
        v("button", {
          type: "button",
          disabled: d.value + 30 >= o.value,
          onClick: Q[17] || (Q[17] = (le) => W(() => I(d.value + 30)))
        }, f(e.t("بعدی", "Next")), 9, Mp)
      ])) : V("", !0),
      j(Zt, {
        modelValue: w.value,
        "onUpdate:modelValue": Q[24] || (Q[24] = (le) => w.value = le),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: de(() => [
          S.value ? (r(), m("form", {
            key: 0,
            onSubmit: Q[23] || (Q[23] = Ee((le) => nt(), ["prevent"]))
          }, [
            v("bdi", null, f(S.value.id), 1),
            S.value.thumbnail ? (r(), m("img", {
              key: 0,
              src: x(S.value.id) + "?thumb=1",
              alt: S.value.alt
            }, null, 8, Np)) : V("", !0),
            j(Ge, {
              required: "",
              modelValue: S.value.name,
              "onUpdate:modelValue": Q[18] || (Q[18] = (le) => S.value.name = le),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            j(Ge, {
              modelValue: S.value.folder,
              "onUpdate:modelValue": Q[19] || (Q[19] = (le) => S.value.folder = le),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            j(Ge, {
              modelValue: S.value.alt,
              "onUpdate:modelValue": Q[20] || (Q[20] = (le) => S.value.alt = le),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            j(sl, {
              modelValue: S.value.public,
              "onUpdate:modelValue": Q[21] || (Q[21] = (le) => S.value.public = le),
              disabled: !!S.value.references
            }, {
              default: de(() => [
                X(f(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: x(S.value.id) + "?download=1"
            }, f(e.t("دریافت فایل", "Download")), 9, jp),
            g.value ? (r(), m("p", Dp, f(g.value), 1)) : V("", !0),
            v("button", { disabled: p.value }, f(e.t("ذخیرهٔ فایل", "Save file")), 9, qp),
            v("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!S.value.references,
              onClick: Q[22] || (Q[22] = (le) => nt(!0))
            }, f(e.t("حذف فایل", "Delete file")), 9, Lp)
          ], 32)) : V("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), qa = /* @__PURE__ */ jl({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = P(!1), a = t, n = document.body.dataset.media !== "false";
    return (i, s) => n ? (r(), m(B, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, f(e.label), 1),
      (r(), he(Iu, { to: "body" }, [
        j(Zt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: de(() => [
            l.value ? (r(), he(To, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                a("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : V("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : V("", !0);
  }
}), Fp = ["id"], Bp = ["aria-pressed", "onClick"], zp = { class: "pub-grid" }, Hp = ["placeholder", "aria-label"], Wp = { class: "pub-line" }, Kp = { key: 0 }, Jp = ["onClick", "aria-pressed"], Gp = ["title"], Xp = {
  key: 0,
  "aria-hidden": "true"
}, Yp = ["value"], Qp = { key: 0 }, Zp = { key: 0 }, _p = { class: "pub-line" }, ey = ["aria-label"], ty = {
  key: 0,
  class: "pub-check"
}, ly = ["onUpdate:modelValue"], ay = ["value"], ny = { class: "pub-line" }, iy = ["src"], sy = ["onClick"], oy = { key: 6 }, uy = { class: "pub-line" }, ry = ["onUpdate:modelValue", "aria-label"], dy = { class: "pub-check" }, cy = ["disabled"], fy = ["href"], vy = ["disabled"], my = {
  role: "status",
  "aria-live": "polite"
}, Uo = /* @__PURE__ */ jl({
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
    }, i = P([]), s = P([]), o = P([]), d = P([]), u = P({}), c = P("page"), h = P("header"), p = P(!1), g = P(""), b = P(""), w = P(""), S = P(""), k = P({}), T = P({}), M = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function x($) {
      const U = $ ? { ...i.value.find((I) => I.id === $.id) || $ } : t ? {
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
        ...U
      }, S.value = (U.tags || []).join("، ");
      for (const I of Object.keys(M)) {
        const ee = U[I] ? new Date(U[I]) : null, be = ee ? new Date(ee.getTime() - ee.getTimezoneOffset() * 6e4).toISOString() : "";
        k.value[I] = be.slice(0, 10), T.value[I] = be.slice(11, 16) || "00:00";
      }
    }
    x();
    async function N($, U = "GET", I) {
      const ee = await fetch($, {
        method: U,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: I ? JSON.stringify(I) : void 0
      });
      if (!ee.ok)
        throw new Error(
          ee.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : ee.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return ee.status === 204 ? null : ee.json();
    }
    async function L($) {
      if (!p.value) {
        p.value = !0, g.value = "";
        try {
          await $();
        } catch (U) {
          g.value = U.message;
        } finally {
          p.value = !1;
        }
      }
    }
    async function W() {
      const [$, U, I] = await Promise.all([
        N(l),
        N("/api/v1/catalog/taxonomy"),
        t ? N("/api/v1/content") : null
      ]);
      i.value = $, o.value = U.terms, s.value = I || $, await z();
    }
    async function z() {
      const $ = await N(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(w.value)
      ), U = d.value.filter(
        (I) => {
          var ee;
          return u.value.target === I.id || ((ee = u.value.products) == null ? void 0 : ee.includes(I.id));
        }
      );
      d.value = [
        ...new Map([...U, ...$].map((I) => [I.id, I])).values()
      ];
    }
    function ie($) {
      t ? h.value = $ : c.value = $, b.value = "", g.value = "", x();
    }
    const fe = ae(
      () => i.value.filter(
        ($) => t ? $.location === h.value : $.kind === c.value
      )
    );
    function pe($, U) {
      const I = [$.title || $.name];
      let ee = $.parent;
      for (; ee && I.length < 10; ) {
        const be = U.find((Le) => Le.id === ee);
        if (!be) break;
        I.unshift(be.title || be.name), ee = be.parent;
      }
      return I.join(" / ");
    }
    const G = ae(() => {
      const $ = t ? fe.value : i.value.filter((De) => De.kind === "category"), U = /* @__PURE__ */ new Map(), I = new Set($.map((De) => De.id));
      for (const De of $) {
        const Re = I.has(De.parent) ? De.parent : "";
        U.has(Re) || U.set(Re, []), U.get(Re).push(De);
      }
      const ee = [], be = /* @__PURE__ */ new Set();
      function Le(De, Re, Pe) {
        for (const Qe of (U.get(De) || []).sort((nt, ge) => nt.position - ge.position || nt.title.localeCompare(ge.title, "fa"))) {
          if (be.has(Qe.id)) continue;
          be.add(Qe.id);
          const nt = Pe || Qe.id === u.value.id;
          ee.push({ ...Qe, depth: Re, omit: nt, label: pe(Qe, $), branch: U.has(Qe.id) }), Le(Qe.id, Re + 1, nt);
        }
      }
      return Le("", 0, !1), ee;
    }), R = ae(() => G.value.filter(($) => !$.omit)), q = ae(() => (t || c.value === "category" ? G.value : fe.value.map((U) => ({ ...U, label: pe(U, i.value), depth: 0 }))).filter((U) => $t(U.label).includes($t(b.value))));
    function E($) {
      const U = $ === "product" ? d.value : $ === "brand" || $ === "category" ? o.value.filter((ee) => ee.kind === $) : s.value.filter(
        (ee) => ee.kind === ($ === "topic" ? "category" : $)
      ), I = U.map((ee) => ({ value: ee.id, label: pe(ee, U) }));
      if ($ === "product")
        for (const ee of t ? [u.value.target] : u.value.products || [])
          ee && !I.some((be) => be.value === ee) && I.push({
            value: ee,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + ee.slice(0, 8)
          });
      return I;
    }
    async function F($ = !1) {
      if (!$ && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const U = { ...u.value };
      delete U.label, !($ && !await Lt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && L(async () => {
        if (!t) {
          U.tags = S.value.split(/[,،]/).map((I) => I.trim()).filter(Boolean);
          for (const I of Object.keys(M))
            U[I] = k.value[I] ? (/* @__PURE__ */ new Date(
              k.value[I] + "T" + (T.value[I] || "00:00")
            )).toISOString() : null;
        }
        await N(
          l + (U.id ? "/" + U.id : ""),
          $ ? "DELETE" : U.id ? "PUT" : "POST",
          $ ? { revision: U.revision } : U
        ), x(), await W(), g.value = $ ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function ve($) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[$.kind] + "/" + encodeURIComponent($.slug);
    }
    return ($, U) => (r(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: U[25] || (U[25] = Ee((I) => I.target.open && L(W), ["self"]))
    }, [
      v("summary", null, f(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (r(!0), m(B, null, ue(t ? n : a, (I, ee) => (r(), m("button", {
          "aria-pressed": ee === (t ? h.value : c.value),
          onClick: (be) => ie(String(ee))
        }, f(I), 9, Bp))), 256))
      ]),
      v("div", zp, [
        v("div", null, [
          we(v("input", {
            type: "search",
            "onUpdate:modelValue": U[0] || (U[0] = (I) => b.value = I),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, Hp), [
            [qe, b.value]
          ]),
          v("div", Wp, [
            v("button", {
              class: "link",
              onClick: U[1] || (U[1] = (I) => x())
            }, f(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: U[2] || (U[2] = (I) => L(W))
            }, f(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !q.value.length && !p.value ? (r(), m("p", Kp, f(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : V("", !0),
          v("ul", null, [
            (r(!0), m(B, null, ue(q.value, (I) => (r(), m("li", {
              key: I.id,
              class: lt({ child: I.depth }),
              style: al({ paddingInlineStart: Math.min(I.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (ee) => x(I),
                "aria-pressed": u.value.id === I.id
              }, [
                v("bdi", {
                  title: I.label
                }, [
                  I.depth ? (r(), m("span", Xp, "↳ ")) : V("", !0),
                  X(f(I.depth && !b.value ? I.title : I.label), 1)
                ], 8, Gp),
                v("small", null, f(I.published ? I.start && Date.parse(I.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : I.end && Date.parse(I.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, Jp)
            ], 6))), 128))
          ])
        ]),
        (r(), m("form", {
          onSubmit: U[24] || (U[24] = Ee((I) => F(), ["prevent"])),
          key: u.value.id || c.value + h.value
        }, [
          v("label", null, [
            X(f(e.t("عنوان", "Title")), 1),
            we(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": U[3] || (U[3] = (I) => u.value.title = I),
              dir: "auto"
            }, null, 512), [
              [qe, u.value.title]
            ])
          ]),
          t ? (r(), m(B, { key: 0 }, [
            v("label", null, [
              X(f(e.t("نوع مقصد", "Destination type")), 1),
              j(Ze, null, {
                default: de(() => [
                  we(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": U[4] || (U[4] = (I) => u.value.kind = I),
                    onChange: U[5] || (U[5] = (I) => {
                      u.value.target = "", u.value.auto = !1;
                    })
                  }, [
                    (r(), m(B, null, ue(a, (I, ee) => v("option", { value: ee }, f(I), 9, Yp)), 64))
                  ], 544), [
                    [st, u.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            u.value.kind === "link" ? (r(), m("label", Qp, [
              X(f(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              we(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": U[6] || (U[6] = (I) => u.value.target = I),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [qe, u.value.target]
              ])
            ])) : V("", !0)
          ], 64)) : (r(), m(B, { key: 1 }, [
            v("label", null, [
              X(f(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              we(v("input", {
                name: "slug",
                "onUpdate:modelValue": U[7] || (U[7] = (I) => u.value.slug = I),
                dir: "auto"
              }, null, 512), [
                [qe, u.value.slug]
              ])
            ]),
            c.value === "banner" ? (r(), m("label", Zp, [
              X(f(e.t("پیوند بنر", "Banner URL")), 1),
              we(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": U[8] || (U[8] = (I) => u.value.link = I)
              }, null, 512), [
                [qe, u.value.link]
              ])
            ])) : (r(), m(B, { key: 1 }, [
              v("label", null, [
                X(f(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                we(v("textarea", {
                  "onUpdate:modelValue": U[9] || (U[9] = (I) => u.value.summary = I),
                  rows: "2"
                }, null, 512), [
                  [qe, u.value.summary]
                ])
              ]),
              v("label", null, [
                X(f(e.t("متن", "Body")), 1),
                we(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": U[10] || (U[10] = (I) => u.value.body = I),
                  rows: "6"
                }, null, 512), [
                  [qe, u.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (r(), m(B, { key: 2 }, [
              v("label", null, [
                X(f(e.t("نویسنده", "Author")), 1),
                we(v("input", {
                  "onUpdate:modelValue": U[11] || (U[11] = (I) => u.value.author = I)
                }, null, 512), [
                  [qe, u.value.author]
                ])
              ]),
              v("label", null, [
                X(f(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                we(v("input", {
                  "onUpdate:modelValue": U[12] || (U[12] = (I) => S.value = I)
                }, null, 512), [
                  [qe, S.value]
                ])
              ])
            ], 64)) : V("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (r(), he(Dt, {
            key: 2,
            searchable: "",
            modelValue: u.value.parent,
            "onUpdate:modelValue": U[13] || (U[13] = (I) => u.value.parent = I),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...R.value.map((I) => ({ label: I.label, value: I.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : V("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (r(), m(B, { key: 3 }, [
            v("div", _p, [
              we(v("input", {
                "onUpdate:modelValue": U[14] || (U[14] = (I) => w.value = I),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: U[15] || (U[15] = Qt(Ee((I) => L(z), ["prevent"]), ["enter"]))
              }, null, 40, ey), [
                [qe, w.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: U[16] || (U[16] = (I) => L(z))
              }, f(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? V("", !0) : (r(), he(Dt, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": U[17] || (U[17] = (I) => u.value.products = I),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: E("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : V("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (r(), m(B, { key: 4 }, [
            j(Dt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: u.value.target,
              "onUpdate:modelValue": U[18] || (U[18] = (I) => u.value.target = I),
              options: E(u.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(u.value.kind) ? (r(), m("label", ty, [
              we(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": U[19] || (U[19] = (I) => u.value.auto = I)
              }, null, 512), [
                [Ra, u.value.auto]
              ]),
              X(f(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : V("", !0)
          ], 64)) : V("", !0),
          !t && c.value === "collection" ? (r(), m(B, { key: 5 }, [
            (r(), m(B, null, ue(["category", "brand"], (I) => v("label", null, [
              X(f(I === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              j(Ze, null, {
                default: de(() => [
                  we(v("select", {
                    "onUpdate:modelValue": (ee) => u.value[I] = ee
                  }, [
                    U[26] || (U[26] = v("option", { value: "" }, "—", -1)),
                    (r(!0), m(B, null, ue(E(I), (ee) => (r(), m("option", {
                      value: ee.value
                    }, f(ee.label), 9, ay))), 256))
                  ], 8, ly), [
                    [st, u.value[I]]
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
                "onUpdate:modelValue": U[20] || (U[20] = (I) => u.value.maxPrice = I)
              }, null, 512), [
                [
                  qe,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : V("", !0),
          (r(!0), m(B, null, ue(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (I) => (r(), m("div", ny, [
            u.value[I] ? (r(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[I] + "?thumb=1",
              alt: ""
            }, null, 8, iy)) : V("", !0),
            j(qa, {
              t: e.t,
              label: I === "icon" ? e.t("انتخاب آیکون", "Pick icon") : I === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (ee) => u.value[I] = ee
            }, null, 8, ["t", "label", "onPick"]),
            u.value[I] ? (r(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (ee) => u.value[I] = ""
            }, f(e.t("برداشتن", "Remove")), 9, sy)) : V("", !0)
          ]))), 256)),
          v("label", null, [
            X(f(e.t("ترتیب", "Position")), 1),
            we(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": U[21] || (U[21] = (I) => u.value.position = I),
              required: ""
            }, null, 512), [
              [
                qe,
                u.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? V("", !0) : (r(), m("details", oy, [
            v("summary", null, f(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (r(), m(B, null, ue(M, (I, ee) => v("div", uy, [
              j(Na, {
                modelValue: k.value[ee],
                "onUpdate:modelValue": (be) => k.value[ee] = be,
                label: I,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              we(v("input", {
                type: "time",
                "onUpdate:modelValue": (be) => T.value[ee] = be,
                "aria-label": I
              }, null, 8, ry), [
                [qe, T.value[ee]]
              ])
            ])), 64))
          ])),
          v("label", dy, [
            we(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": U[22] || (U[22] = (I) => u.value.published = I)
            }, null, 512), [
              [Ra, u.value.published]
            ]),
            X(f(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: p.value }, f(e.t("ذخیره تغییرها", "Save entry")), 9, cy),
          !t && u.value.id && u.value.published && c.value !== "banner" ? (r(), m("a", {
            key: 7,
            href: ve(u.value),
            target: "_blank",
            rel: "noopener"
          }, f(e.t("مشاهده در فروشگاه", "Open storefront")), 9, fy)) : V("", !0),
          u.value.id ? (r(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: p.value,
            onClick: U[23] || (U[23] = (I) => F(!0))
          }, f(e.t("حذف مورد", "Delete entry")), 9, vy)) : V("", !0),
          v("p", my, f(p.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, Fp));
  }
}), hy = (e) => () => ye(Uo, { t: e, module: "content" }), py = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hy
}, Symbol.toStringTag, { value: "Module" })), yy = kt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), gy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yy
}, Symbol.toStringTag, { value: "Module" })), by = kt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), ky = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: by
}, Symbol.toStringTag, { value: "Module" })), wy = kt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), Cy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wy
}, Symbol.toStringTag, { value: "Module" })), $y = kt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), Sy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $y
}, Symbol.toStringTag, { value: "Module" })), xy = (e) => {
  const t = P(!1);
  return () => ye("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ye("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ye(To, { t: e }) : null
  ]);
}, Vy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xy
}, Symbol.toStringTag, { value: "Module" })), Iy = kt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), Py = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Iy
}, Symbol.toStringTag, { value: "Module" })), Ty = (e) => () => ye(ui, { t: e, depth: 0, anchor: "locations" }), Uy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ty
}, Symbol.toStringTag, { value: "Module" })), Ay = kt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), Ey = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ay
}, Symbol.toStringTag, { value: "Module" })), Oy = (e) => () => ye(Uo, { t: e, module: "navigation" }), Ry = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Oy
}, Symbol.toStringTag, { value: "Module" })), My = kt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Ny = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: My
}, Symbol.toStringTag, { value: "Module" })), jy = kt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), Dy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jy
}, Symbol.toStringTag, { value: "Module" })), qy = kt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Ly = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: qy
}, Symbol.toStringTag, { value: "Module" })), Fy = { class: "place-actions" }, By = {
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
    ], o = new Set((b = (g = document.querySelector("#app")) == null ? void 0 : g.dataset.pages) == null ? void 0 : b.split(/\s+/)), d = P({}), u = P({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function c(w, S) {
      location.hash = S + "?item=" + encodeURIComponent(w.id);
    }
    async function h(w) {
      var T, M;
      const S = w.filter((x) => !(x.id in d.value)).map((x) => x.id);
      if (o.has("popular") && S.length) {
        for (const x of S) d.value[x] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(S.map((x) => ["item", x]))).then((x) => x.ok ? x.json() : null).then((x) => {
          if (x != null && x.counts) for (const N of S) d.value[N] = x.counts[N] ?? 0;
        }).catch(() => {
        });
      }
      const k = new URLSearchParams();
      for (const x of w) !x.photo && !(x.id in u.value) && (u.value[x.id] = null, k.append("preview", x.id));
      if (k.size)
        try {
          const x = await fetch("/api/v1/catalog/variants?" + k);
          if (!x.ok) throw Error();
          for (const N of (await x.json()).rows) u.value[N.item.id] = ((M = (T = N.images) == null ? void 0 : T[0]) == null ? void 0 : M.url) || null;
        } catch {
        }
    }
    const p = ae(() => t.rows.map((w) => {
      var S, k;
      return {
        likes: d.value[w.item.id] ?? "—",
        id: w.item.id,
        title: w.item.title,
        code: w.item.code,
        price: w.price / (i ? 10 : 1),
        stock: w.item.totalInventory,
        barcode: w.item.barcode,
        photo: ((k = (S = w.images) == null ? void 0 : S[0]) == null ? void 0 : k.url) || u.value[w.item.id],
        state: w.item.isActive ? w.item.isSellable ? w.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: w
      };
    }));
    return (w, S) => (r(), he(Dl, {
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
      toolbar: de(() => [
        j(_e, {
          class: "add-action",
          onClick: S[0] || (S[0] = (k) => l())
        }, {
          default: de(() => [
            X(f(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": de(({ row: k }) => [
        v("span", {
          class: lt(["state-chip", k.source.item.isActive && k.source.item.isSellable && k.stock > 0 ? "success" : "warning"])
        }, f(k.state), 3)
      ]),
      "cell-price": de(({ value: k }) => [
        X(f(H(n).format(k)), 1)
      ]),
      "cell-stock": de(({ value: k }) => [
        X(f(H(n).format(k)), 1)
      ]),
      actions: de(({ row: k }) => [
        v("div", Fy, [
          H(o).has("ratings") ? (r(), he(Pt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (T) => c(k, "ratings")
          }, null, 8, ["label", "onClick"])) : V("", !0),
          H(o).has("reviews") ? (r(), he(Pt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (T) => c(k, "reviews")
          }, null, 8, ["label", "onClick"])) : V("", !0),
          j(Pt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + k.title,
            onClick: (T) => w.$emit("edit", k.source)
          }, null, 8, ["label", "onClick"]),
          j(Pt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + k.title,
            onClick: (T) => w.$emit("remove", k.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function zy(e) {
  const t = P(""), l = P(), a = P([]), n = P([]), i = P(), s = P(""), o = P(!1);
  async function d(g) {
    if (!(o.value || !await Lt(e("این قلم حذف شود؟ ", "Delete this item? ") + g.item.title + " · " + g.item.code))) {
      o.value = !0;
      try {
        const b = await fetch("/v1/api/Item/" + encodeURIComponent(g.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!b.ok) {
          s.value = b.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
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
      const w = i.value;
      w && !((b = w.images) != null && b.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(w.item.id)).then((S) => S.json()).then((S) => {
        var k, T, M;
        i.value === w && (t.value = ((M = (T = (k = S.rows[0]) == null ? void 0 : k.images) == null ? void 0 : T[0]) == null ? void 0 : M.url) || "");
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
  async function h(g) {
    g.preventDefault();
    const b = i.value;
    if (!b || o.value) return;
    const w = new FormData(g.target), S = (T) => w.get(T) === "" ? null : Number(w.get(T)), k = {
      Media: l.value,
      Revision: b.revision,
      Code: w.get("code"),
      Barcode: w.get("barcode") || null,
      IsActive: w.has("active"),
      IsSellable: w.has("sellable"),
      Price: S("price"),
      Stock: S("stock"),
      TaxRate: S("tax"),
      DutyRate: S("duty"),
      PrimaryUnitId: w.get("primary") || null,
      SecondaryUnitId: w.get("secondary") || null,
      UnitsRatio: S("ratio"),
      ConsumerFee: S("consumerFee"),
      Weight: S("weight"),
      Volume: S("volume")
    };
    o.value = !0;
    try {
      const T = await fetch("/api/v1/catalog/variants/" + b.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(k) });
      if (T.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!T.ok) throw Error();
      await u(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function p(g) {
    var T, M;
    const b = g.item, w = (x, N, L, W = "number", z = {}) => ye("label", [x, ye("input", { type: W, name: N, value: L, dir: "ltr", min: 0, step: "any", ...z })]), S = (x, N, L) => ye("label", [x, ye(Ze, {}, () => ye("select", { name: N, value: (L == null ? void 0 : L.id) || "" }, [ye("option", { value: "" }, "—"), ...n.value.map((W) => ye("option", { value: W.id }, W.title))]))]), k = (x, N, L) => ye("label", { class: "check" }, [ye("input", { type: "checkbox", name: x, checked: L }), N]);
    return ye("form", { key: b.id, onSubmit: h }, [
      ye("h2", b.title),
      t.value && !((T = l.value) != null && T.length) ? ye("img", { src: t.value, alt: b.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ye("div", { class: "gallery" }, (l.value ?? ((M = g.images) == null ? void 0 : M.map((x) => x.url)) ?? []).map((x, N, L) => ye("div", { key: x }, [
        ye("img", { src: x, alt: b.title, width: 72, height: 72 }),
        ye("button", { type: "button", class: "link", disabled: N === 0, onClick: () => l.value = [x, ...L.filter((W) => W !== x)] }, e("تصویر اصلی", "Cover")),
        ye("button", { type: "button", class: "link", onClick: () => l.value = L.filter((W) => W !== x) }, e("برداشتن", "Remove"))
      ]))),
      ye(qa, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (x) => {
        var L;
        const N = l.value ?? ((L = g.images) == null ? void 0 : L.map((W) => W.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...N, "/media/library/" + x]));
      } }),
      ye("div", { class: "pair" }, [w(e("کد کالا", "SKU"), "code", b.code, "text", { required: !0 }), w(e("بارکد", "Barcode"), "barcode", b.barcode, "text")]),
      ye("div", { class: "pair" }, [w(e("قیمت به ریال", "Price in IRR"), "price", g.price, "number", { required: !0, min: 1, step: 1 }), w(e("موجودی", "Stock"), "stock", b.totalInventory, "number", { required: !0, step: 1 })]),
      ye("div", { class: "pair" }, [S(e("واحد اصلی", "Primary unit"), "primary", b.primaryUnit), S(e("واحد دوم", "Secondary unit"), "secondary", b.secondaryUnit)]),
      ye("div", { class: "pair" }, [w(e("وزن", "Weight"), "weight", b.weight), w(e("حجم", "Volume"), "volume", b.volume)]),
      w(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", b.consumerFee),
      w(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", b.unitsRatio),
      ye("div", { class: "pair" }, [w(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", b.taxRate), w(e("نرخ عوارض", "Duty rate"), "duty", b.dutyRate)]),
      ye("div", { class: "pair" }, [k("active", e("فعال", "Active"), b.isActive), k("sellable", e("قابل فروش", "Sellable"), b.isSellable)]),
      ye("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ye("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ye("section", { id: "products" }, [
    s.value ? ye("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : ye(By, { rows: a.value, t: e, onRemove: d, onEdit: (g) => {
      s.value = "", location.hash = "products-edit-" + g.item.id;
    } })
  ]);
}
const Hy = "after", Wy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: zy,
  placement: Hy
}, Symbol.toStringTag, { value: "Module" })), Ky = (e) => () => ye(ui, { t: e, depth: 1, anchor: "provinces" }), Jy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ky
}, Symbol.toStringTag, { value: "Module" })), Gy = ["id"], Xy = {
  key: 0,
  class: "subject-heading"
}, Yy = ["src"], Qy = ["href"], Zy = { href: "#products" }, _y = {
  key: 1,
  role: "alert"
}, eg = {
  key: 2,
  role: "status"
}, tg = { class: "place-actions" }, lg = { key: 4 }, ag = {
  key: 0,
  role: "alert"
}, ng = ["disabled"], Ao = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), a = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), n = P([]), i = P(!1), s = P(""), o = P(""), d = P(), u = P(""), c = P(!1), h = P(), p = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let g = 0;
    async function b() {
      var x, N;
      const [S, k] = location.hash.slice(1).split("?"), T = ++g;
      if (S !== e.kind) return;
      const M = o.value = new URLSearchParams(k).get("item") || "";
      i.value = !0, s.value = "", n.value = [], d.value = null;
      try {
        const L = await He(l + "?authors=1&item=" + encodeURIComponent(M)), W = t ? L.reviews : L, z = new Set(W.map((pe) => t ? pe.item : pe.kind === "product" ? pe.key : null).filter(Boolean));
        M && z.add(M);
        const ie = new URLSearchParams();
        for (const pe of z) ie.append("preview", pe);
        const fe = /* @__PURE__ */ new Map();
        if (ie.size) {
          const pe = await He("/api/v1/catalog/variants?" + ie).catch(() => null);
          for (const G of (pe == null ? void 0 : pe.rows) || []) fe.set(G.item.id, { title: G.item.title, code: G.item.code, photo: (N = (x = G.images) == null ? void 0 : x[0]) == null ? void 0 : N.url });
        }
        if (T !== g) return;
        d.value = fe.get(M), n.value = W.map((pe, G) => {
          var R, q, E, F;
          return { ...pe, ...fe.get(pe.item || pe.key) || { title: ((q = (R = L.items) == null ? void 0 : R[G]) == null ? void 0 : q.name) || (pe.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((F = (E = L.items) == null ? void 0 : E[G]) == null ? void 0 : F.code) || "–" }, author: pe.author || e.t("مشتری", "Customer"), score: "★".repeat(pe.stars || 0) };
        }), M || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: W.length }));
      } catch {
        T === g && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        T === g && (i.value = !1);
      }
    }
    async function w(S, k) {
      if (!(i.value || k === !1 && !await Lt(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await He(l + "/" + S.id, "put", k === void 0 ? { reply: u.value.trim() } : { approve: k }), c.value = !1, await b();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return St(() => {
      window.addEventListener("hashchange", b), b();
    }), Ft(() => {
      g++, window.removeEventListener("hashchange", b);
    }), (S, k) => {
      var T, M, x;
      return r(), m("section", { id: e.kind }, [
        v("h2", null, f(H(a)), 1),
        o.value ? (r(), m("div", Xy, [
          (T = d.value) != null && T.photo ? (r(), m("img", {
            key: 0,
            src: d.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, Yy)) : V("", !0),
          v("strong", null, f((M = d.value) == null ? void 0 : M.title) + " · " + f((x = d.value) == null ? void 0 : x.code), 1),
          v("a", {
            href: "#" + e.kind
          }, f(e.t("همه", "All")), 9, Qy),
          v("a", Zy, f(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : V("", !0),
        s.value && !c.value ? (r(), m("p", _y, f(s.value), 1)) : i.value ? (r(), m("p", eg, f(e.t("در حال دریافت…", "Loading…")), 1)) : n.value.length ? (r(), he(Dl, {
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
          actions: de(({ row: N }) => [
            v("div", tg, [
              t ? (r(), he(Pt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (L) => {
                  h.value = N, u.value = N.reply || "", c.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : V("", !0),
              j(Pt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (L) => w(N, !0)
              }, null, 8, ["label", "onClick"]),
              j(Pt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (L) => w(N, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (r(), m("p", lg, f(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (r(), he(Zt, {
          key: 5,
          modelValue: c.value,
          "onUpdate:modelValue": k[2] || (k[2] = (N) => c.value = N),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: de(() => {
            var N;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: k[1] || (k[1] = Ee((L) => w(h.value), ["prevent"]))
              }, [
                v("blockquote", null, f((N = h.value) == null ? void 0 : N.text), 1),
                v("label", null, [
                  X(f(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  we(v("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": k[0] || (k[0] = (L) => u.value = L)
                  }, null, 512), [
                    [qe, u.value]
                  ])
                ]),
                s.value ? (r(), m("p", ag, f(s.value), 1)) : V("", !0),
                v("button", {
                  class: "add-action",
                  disabled: i.value || !u.value.trim()
                }, f(e.t("ثبت پاسخ", "Save reply")), 9, ng)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : V("", !0)
      ], 8, Gy);
    };
  }
}, ig = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, l) => (r(), he(Ao, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, sg = (e) => () => ye(ig, { t: e }), og = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sg
}, Symbol.toStringTag, { value: "Module" })), ug = kt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), rg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ug
}, Symbol.toStringTag, { value: "Module" })), dg = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (r(), he(Ao, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, cg = (e) => () => ye(dg, { t: e }), fg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: cg
}, Symbol.toStringTag, { value: "Module" })), vg = kt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), mg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: vg
}, Symbol.toStringTag, { value: "Module" })), hg = { class: "term-tree" }, pg = ["aria-expanded", "disabled", "aria-label", "onClick"], yg = ["aria-pressed", "onClick"], gg = { key: 0 }, bg = { key: 0 }, kg = {
  __name: "TermTree",
  props: ["nodes", "selected", "t"],
  emits: ["pick"],
  setup(e) {
    const t = e, l = P(""), a = P(/* @__PURE__ */ new Set()), n = ae(() => {
      const s = $t(l.value);
      function o(d, u) {
        return d.flatMap((c) => {
          const h = c.children || [], p = !!s || !a.value.has(c.id), g = p ? o(h, u + 1) : [];
          return s && !$t(c.name).includes(s) && !g.length ? [] : [{ ...c, depth: u, open: p, count: h.length }, ...g];
        });
      }
      return o(t.nodes, 0);
    });
    function i(s) {
      a.value.delete(s) || a.value.add(s);
    }
    return (s, o) => (r(), m("div", hg, [
      j($o, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => l.value = d),
        label: e.t("جست‌وجوی عنوان", "Search by name")
      }, {
        default: de(() => [
          j(ze, { name: "search" })
        ]),
        _: 1
      }, 8, ["modelValue", "label"]),
      v("ul", null, [
        (r(!0), m(B, null, ue(n.value, (d) => (r(), m("li", {
          key: d.id,
          style: al({ paddingInlineStart: Math.min(d.depth, 8) * 14 + "px" })
        }, [
          d.count ? (r(), m("button", {
            key: 0,
            type: "button",
            "aria-expanded": d.open,
            disabled: !!l.value,
            "aria-label": e.t("زیرشاخه‌های ", "Children of ") + d.name,
            onClick: (u) => i(d.id)
          }, [
            j(ze, {
              name: d.open ? "chevron-down" : "chevron-left"
            }, null, 8, ["name"])
          ], 8, pg)) : (r(), he(ze, {
            key: 1,
            name: "tags",
            size: 15
          })),
          v("button", {
            type: "button",
            class: "tax-entry",
            "aria-pressed": d.id === e.selected,
            onClick: (u) => s.$emit("pick", d.id)
          }, [
            X(f(d.name), 1),
            d.count ? (r(), m("small", gg, f(d.count.toLocaleString("fa")), 1)) : V("", !0)
          ], 8, yg)
        ], 4))), 128))
      ]),
      n.value.length ? V("", !0) : (r(), m("p", bg, f(e.t("موردی پیدا نشد.", "No matches.")), 1))
    ]));
  }
}, wg = ["disabled", "aria-pressed", "onClick"], Cg = {
  key: 0,
  role: "alert"
}, $g = {
  key: 1,
  role: "status"
}, Sg = ["inert"], xg = { key: 0 }, Vg = { value: "" }, Ig = ["disabled", "value"], Pg = {
  key: 1,
  class: "pair"
}, Tg = {
  key: 0,
  class: "tax-asset"
}, Ug = {
  key: 1,
  class: "tax-asset"
}, Ag = ["value"], Eg = { key: 0 }, Og = { key: 1 }, Rg = ["aria-pressed", "onClick"], Mg = { key: 0 }, Ng = ["value"], jg = { key: 0 }, Dg = { key: 1 }, qg = ["value"], Lg = ["onUpdate:modelValue"], Fg = ["value"], Bg = ["onUpdate:modelValue", "inputmode"], zg = /* @__PURE__ */ jl({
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
    ], a = P("category"), n = P([]), i = P([]), s = P(), o = P(""), d = P(!1), u = P(""), c = P(""), h = P(!1), p = P([]), g = P(), b = P(), w = P(""), S = P(""), k = ae(() => {
      const E = [];
      function F(ve, $) {
        for (const U of ve) {
          const I = $ + U.name;
          E.push({ id: U.id, name: I }), F(U.children || [], I + " / ");
        }
      }
      return F(i.value, ""), E;
    }), T = ae(() => n.value.filter((E) => E.kind === "brand")), M = ae(() => n.value.filter((E) => E.kind === "attribute")), x = ae(
      () => a.value === "category" ? k.value : a.value === "brand" ? T.value : M.value
    );
    async function N(E, F = "GET", ve) {
      const $ = await fetch("/api/v1/catalog/" + E, {
        method: F,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(ve),
        cache: "no-store"
      });
      if (!$.ok) throw $.status;
      if ($.status !== 204) return $.json();
    }
    async function L(E) {
      if (!d.value) {
        d.value = !0, u.value = "", c.value = "";
        try {
          await E();
        } catch (F) {
          c.value = F === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : F === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : F === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          d.value = !1;
        }
      }
    }
    async function W() {
      const E = await N("taxonomy");
      n.value = E.terms, i.value = E.tree, h.value = !0;
    }
    function z(E = "") {
      var ve;
      const F = n.value.find(($) => $.id === E);
      s.value = F ? { ...F, parent: F.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: a.value,
        ...a.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((ve = F == null ? void 0 : F.options) == null ? void 0 : ve.join(`
`)) || "";
    }
    function ie(E) {
      L(async () => {
        a.value = E, s.value = void 0, g.value = void 0, b.value = void 0, await W(), E === "group" && await G("");
      });
    }
    function fe() {
      L(async () => {
        const E = { ...s.value };
        E.kind === "attribute" && (E.options = E.type === "choice" ? o.value.split(/\r?\n/).map((F) => F.trim()).filter(Boolean) : []), await N(E.id ? "terms/" + E.id : "terms", E.id ? "PUT" : "POST", E), s.value = void 0, await W(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function pe() {
      const E = s.value;
      await Lt(e.t("حذف شود؟ ", "Delete? ") + E.name) && L(async () => {
        await N("terms/" + E.id, "DELETE", { revision: E.revision }), s.value = void 0, await W(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function G(E) {
      const F = await N(
        "groups?" + (E ? "after=" + E + "&" : "") + "q=" + encodeURIComponent(w.value)
      );
      p.value = F, S.value = E, g.value = void 0, b.value = void 0;
    }
    function R(E) {
      L(async () => {
        const F = await N("groups/" + E.id);
        g.value = E, b.value = F;
      });
    }
    function q() {
      L(async () => {
        const E = b.value, F = Object.fromEntries(
          Object.entries(E.values).filter(([, ve]) => ve == null ? void 0 : ve.trim())
        );
        await N("groups/" + g.value.id, "PUT", {
          ...E,
          values: F,
          primary: E.categories.length === 1 ? E.categories[0] : E.categories.length ? E.primary : ""
        }), E.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (E, F) => {
      var ve;
      return r(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: F[18] || (F[18] = ($) => {
          $.target.open && !h.value && ie("category");
        })
      }, [
        v("summary", null, f(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        v("nav", null, [
          (r(), m(B, null, ue(t, ([$, U]) => v("button", {
            key: $,
            type: "button",
            disabled: d.value,
            "aria-pressed": a.value === $,
            onClick: (I) => ie($)
          }, f(U), 9, wg)), 64))
        ]),
        c.value ? (r(), m("p", Cg, f(c.value), 1)) : V("", !0),
        u.value ? (r(), m("p", $g, f(u.value), 1)) : V("", !0),
        h.value ? (r(), m("div", {
          key: 2,
          class: "tax-grid",
          inert: d.value
        }, [
          a.value !== "group" ? (r(), m(B, { key: 0 }, [
            v("div", null, [
              v("button", {
                type: "button",
                class: "add-action",
                onClick: F[0] || (F[0] = ($) => z())
              }, f(e.t("افزودن", "Add")), 1),
              (r(), he(kg, {
                key: a.value,
                nodes: a.value === "category" ? i.value : x.value,
                selected: (ve = s.value) == null ? void 0 : ve.id,
                t: e.t,
                onPick: z
              }, null, 8, ["nodes", "selected", "t"]))
            ]),
            s.value ? (r(), m("form", {
              key: s.value.id,
              onSubmit: Ee(fe, ["prevent"])
            }, [
              j(Ge, {
                modelValue: s.value.name,
                "onUpdate:modelValue": F[1] || (F[1] = ($) => s.value.name = $),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              j(Ge, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": F[2] || (F[2] = ($) => s.value.slug = $),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              j(Ge, {
                modelValue: s.value.position,
                "onUpdate:modelValue": F[3] || (F[3] = ($) => s.value.position = $),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              a.value === "category" ? (r(), m("label", xg, [
                X(f(e.t("والد", "Parent")), 1),
                j(Ze, null, {
                  default: de(() => [
                    we(v("select", {
                      "onUpdate:modelValue": F[4] || (F[4] = ($) => s.value.parent = $)
                    }, [
                      v("option", Vg, f(e.t("ریشه", "Root")), 1),
                      (r(!0), m(B, null, ue(k.value, ($) => (r(), m("option", {
                        key: $.id,
                        disabled: $.id === s.value.id,
                        value: $.id
                      }, f($.name), 9, Ig))), 128))
                    ], 512), [
                      [st, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : V("", !0),
              a.value !== "attribute" ? (r(), m("div", Pg, [
                j(Ge, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": F[5] || (F[5] = ($) => s.value.image = $),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                j(Ge, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": F[6] || (F[6] = ($) => s.value.icon = $),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                j(qa, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: F[7] || (F[7] = ($) => {
                    s.value && (s.value.image = $);
                  })
                }, null, 8, ["t", "label"]),
                j(qa, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: F[8] || (F[8] = ($) => {
                    s.value && (s.value.icon = $);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (r(), m("small", Tg, "media/taxonomy/" + f(s.value.image) + ".webp", 1)) : V("", !0),
                s.value.icon ? (r(), m("small", Ug, "media/icons/" + f(s.value.icon) + ".webp", 1)) : V("", !0)
              ])) : (r(), m(B, { key: 2 }, [
                v("label", null, [
                  X(f(e.t("نوع مقدار", "Value type")), 1),
                  j(Ze, null, {
                    default: de(() => [
                      we(v("select", {
                        "onUpdate:modelValue": F[9] || (F[9] = ($) => s.value.type = $)
                      }, [
                        (r(), m(B, null, ue(l, ([$, U]) => v("option", {
                          key: $,
                          value: $
                        }, f(U), 9, Ag)), 64))
                      ], 512), [
                        [st, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (r(), m("label", Eg, [
                  X(f(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  we(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": F[10] || (F[10] = ($) => o.value = $)
                  }, null, 512), [
                    [qe, o.value]
                  ])
                ])) : V("", !0)
              ], 64)),
              v("button", null, f(e.t("ذخیره", "Save")), 1),
              s.value.id ? (r(), m("button", {
                key: 3,
                type: "button",
                class: "link",
                onClick: pe
              }, f(e.t("حذف", "Delete")), 1)) : V("", !0)
            ], 32)) : (r(), m("p", Og, f(e.t(
              "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
              "Select an entry or create one."
            )), 1))
          ], 64)) : (r(), m(B, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: F[12] || (F[12] = Ee(($) => L(() => G("")), ["prevent"]))
              }, [
                j(Ge, {
                  modelValue: w.value,
                  "onUpdate:modelValue": F[11] || (F[11] = ($) => w.value = $),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, f(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (r(!0), m(B, null, ue(p.value, ($) => {
                  var U;
                  return r(), m("li", {
                    key: $.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": $.id === ((U = g.value) == null ? void 0 : U.id),
                      onClick: (I) => R($)
                    }, f($.name) + " · " + f($.id), 9, Rg)
                  ]);
                }), 128))
              ]),
              p.value.length ? V("", !0) : (r(), m("p", Mg, f(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              S.value ? (r(), m("button", {
                key: 1,
                class: "link",
                onClick: F[13] || (F[13] = ($) => L(() => G("")))
              }, f(e.t("از ابتدا", "First page")), 1)) : V("", !0),
              p.value.length === 50 ? (r(), m("button", {
                key: 2,
                onClick: F[14] || (F[14] = ($) => L(() => G(p.value.at(-1).id)))
              }, f(e.t("ادامه", "More")), 1)) : V("", !0)
            ]),
            b.value && g.value ? (r(), m("form", {
              key: 0,
              onSubmit: Ee(q, ["prevent"])
            }, [
              v("h2", null, f(g.value.name), 1),
              v("label", null, [
                X(f(e.t("برند", "Brand")), 1),
                j(Ze, null, {
                  default: de(() => [
                    we(v("select", {
                      "onUpdate:modelValue": F[15] || (F[15] = ($) => b.value.brand = $)
                    }, [
                      F[19] || (F[19] = v("option", { value: "" }, "—", -1)),
                      (r(!0), m(B, null, ue(T.value, ($) => (r(), m("option", {
                        key: $.id,
                        value: $.id
                      }, f($.name), 9, Ng))), 128))
                    ], 512), [
                      [st, b.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              k.value.length ? (r(), m("fieldset", jg, [
                v("legend", null, f(e.t("دسته‌ها", "Categories")), 1),
                (r(!0), m(B, null, ue(k.value, ($) => (r(), he(sl, {
                  key: $.id,
                  value: $.id,
                  modelValue: b.value.categories,
                  "onUpdate:modelValue": F[16] || (F[16] = (U) => b.value.categories = U)
                }, {
                  default: de(() => [
                    X(f($.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : V("", !0),
              b.value.categories.length > 1 ? (r(), m("label", Dg, [
                X(f(e.t("دستهٔ اصلی", "Primary category")), 1),
                j(Ze, null, {
                  default: de(() => [
                    we(v("select", {
                      required: "",
                      "onUpdate:modelValue": F[17] || (F[17] = ($) => b.value.primary = $)
                    }, [
                      (r(!0), m(B, null, ue(k.value.filter(
                        ($) => b.value.categories.includes($.id)
                      ), ($) => (r(), m("option", {
                        key: $.id,
                        value: $.id
                      }, f($.name), 9, qg))), 128))
                    ], 512), [
                      [st, b.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : V("", !0),
              (r(!0), m(B, null, ue(M.value, ($) => (r(), m("label", {
                key: $.id
              }, [
                X(f($.name) + " ", 1),
                $.type === "choice" || $.type === "boolean" ? (r(), he(Ze, { key: 0 }, {
                  default: de(() => [
                    we(v("select", {
                      "onUpdate:modelValue": (U) => b.value.values[$.id] = U
                    }, [
                      F[20] || (F[20] = v("option", { value: "" }, "—", -1)),
                      (r(!0), m(B, null, ue($.type === "choice" ? $.options : ["true", "false"], (U) => (r(), m("option", {
                        key: U,
                        value: U
                      }, f($.type === "boolean" ? U === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : U), 9, Fg))), 128))
                    ], 8, Lg), [
                      [st, b.value.values[$.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : we((r(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (U) => b.value.values[$.id] = U,
                  inputmode: $.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, Bg)), [
                  [qe, b.value.values[$.id]]
                ])
              ]))), 128)),
              v("button", null, f(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : V("", !0)
          ], 64))
        ], 8, Sg)) : V("", !0)
      ], 32);
    };
  }
}), Hg = (e) => () => ye(zg, { t: e }), Wg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hg
}, Symbol.toStringTag, { value: "Module" })), Kg = kt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), Jg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Kg
}, Symbol.toStringTag, { value: "Module" })), Gg = { class: "home-editor" }, Xg = ["disabled"], Yg = ["onUpdate:modelValue"], Qg = ["onUpdate:modelValue"], Zg = { key: 0 }, _g = ["onUpdate:modelValue", "required"], eb = { value: "" }, tb = ["value"], lb = ["value"], ab = ["disabled", "onClick"], nb = ["disabled", "onClick"], ib = ["onClick"], sb = ["disabled", "onClick"], ob = ["onClick"], ub = ["value"], rb = ["disabled"], db = { role: "status" }, cb = ["disabled"], _i = "/api/v1/themes/home", fb = /* @__PURE__ */ jl({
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
          fetch(_i),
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
        const c = await fetch(_i, {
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
    return St(o), (c, h) => (r(), m("details", Gg, [
      v("summary", null, f(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, f(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (r(), m("form", {
        key: 0,
        onSubmit: Ee(d, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (r(!0), m(B, null, ue(l.value.sections, (p, g) => (r(), m("div", {
            key: g,
            class: "section-row"
          }, [
            v("strong", null, f(g + 1) + " · " + f(t[p.kind]), 1),
            v("label", null, [
              X(f(e.t("عنوان دلخواه", "Heading")), 1),
              we(v("input", {
                "onUpdate:modelValue": (b) => p.heading = b,
                maxlength: "90"
              }, null, 8, Yg), [
                [qe, p.heading]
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
              }, null, 8, Qg), [
                [
                  qe,
                  p.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(p.kind) ? (r(), m("label", Zg, [
              X(f(e.t("منبع", "Source")) + " ", 1),
              j(Ze, null, {
                default: de(() => [
                  we(v("select", {
                    "onUpdate:modelValue": (b) => p.target = b,
                    required: p.kind === "showcase"
                  }, [
                    v("option", eb, f(p.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (r(!0), m(B, null, ue(a.value.filter(
                      (b) => b.kind === (p.kind === "showcase" ? "collection" : p.kind)
                    ), (b) => (r(), m("option", {
                      key: b.id,
                      value: b.id
                    }, f(b.title), 9, tb))), 128)),
                    p.target && !a.value.some((b) => b.id === p.target) ? (r(), m("option", {
                      key: 0,
                      value: p.target,
                      disabled: ""
                    }, f(e.t("حذف شده", "Deleted")), 9, lb)) : V("", !0)
                  ], 8, _g), [
                    [st, p.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : V("", !0),
            v("nav", null, [
              v("button", {
                class: "link",
                type: "button",
                disabled: !g,
                onClick: (b) => u(g, -1)
              }, f(e.t("بالاتر", "Up")), 9, ab),
              v("button", {
                class: "link",
                type: "button",
                disabled: g === l.value.sections.length - 1,
                onClick: (b) => u(g, 1)
              }, f(e.t("پایین‌تر", "Down")), 9, nb),
              p.kind !== "products" ? (r(), m(B, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (b) => p.hidden = !p.hidden
                }, f(p.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, ib),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (b) => l.value.sections.splice(g + 1, 0, { ...p })
                }, f(e.t("تکثیر", "Duplicate")), 9, sb),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (b) => l.value.sections.splice(g, 1)
                }, f(e.t("حذف", "Delete")), 9, ob)
              ], 64)) : V("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            X(f(e.t("بخش جدید", "New section")), 1),
            j(Ze, null, {
              default: de(() => [
                we(v("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (p) => n.value = p)
                }, [
                  (r(!0), m(B, null, ue(Object.keys(t).filter((p) => p !== "products"), (p) => (r(), m("option", {
                    key: p,
                    value: p
                  }, f(t[p]), 9, ub))), 128))
                ], 512), [
                  [st, n.value]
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
            }, f(e.t("افزودن بخش", "Add section")), 9, rb),
            v("button", null, f(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Xg)
      ], 32)) : V("", !0),
      v("p", db, f(i.value), 1),
      v("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, f(e.t("بازخوانی", "Reload")), 9, cb)
    ]));
  }
}), vb = { class: "theme-panel" }, mb = ["disabled"], hb = { role: "status" }, pb = { key: 0 }, yb = ["href"], gb = ["disabled"], bb = ["disabled", "onClick"], es = "/api/v1/themes", kb = /* @__PURE__ */ jl({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = P(), l = P(!1), a = P(""), n = P(), i = ae(() => {
      var u;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((u = t.value) == null ? void 0 : u.themes) ?? []
      ];
    });
    async function s() {
      const u = await fetch(es);
      if (!u.ok) throw Error();
      t.value = await u.json();
    }
    async function o(u, c) {
      var h;
      if (!l.value) {
        l.value = !0, a.value = "";
        try {
          if (u !== void 0) {
            const p = await fetch(es + u, {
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
      const u = n.value;
      u && o("", u);
    }
    return St(() => o()), (u, c) => (r(), m("div", vb, [
      j(fb, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: Ee(d, ["prevent"])
      }, [
        j(oi, {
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
        }, f(e.t("نصب قالب", "Install theme")), 9, mb)
      ], 32),
      v("p", hb, f(a.value), 1),
      t.value ? (r(!0), m(B, { key: 0 }, ue(i.value, (h) => (r(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        v("strong", null, [
          v("bdi", null, f(h.name), 1),
          c[3] || (c[3] = X()),
          v("bdi", null, f(h.version), 1)
        ]),
        t.value.active === h.id ? (r(), m("small", pb, f(e.t("فعال", "Active")), 1)) : V("", !0),
        v("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, f(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, yb),
        t.value.previous === h.id ? (r(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[1] || (c[1] = (p) => o("/rollback"))
        }, f(e.t("بازگشت به این نسخه", "Restore this version")), 9, gb)) : t.value.active !== h.id ? (r(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (p) => o("/" + h.id + "/activate")
        }, f(e.t("فعال‌سازی", "Activate")), 9, bb)) : V("", !0)
      ]))), 128)) : l.value ? V("", !0) : (r(), m("button", {
        key: 1,
        onClick: c[2] || (c[2] = (h) => o())
      }, f(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), wb = (e) => {
  const t = P(!1);
  return () => ye("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ye("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ye(kb, { t: e }) : null
  ]);
}, Cb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wb
}, Symbol.toStringTag, { value: "Module" })), $b = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": Kh, "./pages/cities.ts": Zh, "./pages/connections.ts": ep, "./pages/content.ts": py, "./pages/coupons.ts": gy, "./pages/customers.ts": ky, "./pages/inventory.ts": Cy, "./pages/invoices.ts": Sy, "./pages/library.ts": Vy, "./pages/licenses.ts": Py, "./pages/locations.ts": Uy, "./pages/messages.ts": Ey, "./pages/navigation.ts": Ry, "./pages/orders.ts": Ny, "./pages/payments.ts": Dy, "./pages/popular.ts": Ly, "./pages/products.ts": Wy, "./pages/provinces.ts": Jy, "./pages/ratings.ts": og, "./pages/referrals.ts": rg, "./pages/reviews.ts": fg, "./pages/support.ts": mg, "./pages/taxonomy.ts": Wg, "./pages/team.ts": Jg, "./pages/themes.ts": Cb });
function Sb(e, t) {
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
    const u = $b["./pages/" + d + ".ts"];
    if (!u) continue;
    const c = u.placement === "after" ? i : n, h = a[d];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? c.push(kt(h[0], d, h[1], h[2], h[3])(t)) : c.push(u.default(t));
  }
  return { before: n, after: i };
}
const xb = { class: "dash-title" }, Vb = {
  key: 0,
  href: "#orders"
}, Ib = { key: 0 }, Pb = { class: "metrics" }, Tb = ["href"], Ub = { class: "plots" }, Ab = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, Eb = ["points"], Ob = ["cx", "cy"], Rb = { class: "ring" }, Mb = { viewBox: "0 0 100 100" }, Nb = ["stroke-dasharray"], jb = { class: "key" }, Db = { class: "latest" }, qb = { href: "#orders" }, Lb = { key: 1 }, Fb = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = P(), a = P(!1), n = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (g) => n.format(g / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), d = ae(() => {
      var g;
      return ((g = l.value) == null ? void 0 : g.items) || [];
    }), u = ae(() => d.value.filter((g) => g.closed).length), c = ae(() => [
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
        n.format(d.value.length - u.value)
      ],
      [
        "badge-check",
        e.t("بسته در این صفحه", "Closed on page"),
        n.format(u.value)
      ]
    ]), h = ae(() => {
      const g = d.value.slice().reverse().map((w) => w.netPrice ?? w.price), b = Math.max(1, ...g);
      return g.map((w, S) => [
        g.length === 1 ? 300 : 10 + 580 * S / (g.length - 1),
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
    }), (g, b) => (r(), m(B, null, [
      v("div", xb, [
        v("div", null, [
          v("h1", null, f(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          v("small", null, f(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + f(H(t)), 1)
        ]),
        e.pages.has("orders") ? (r(), m("a", Vb, f(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : V("", !0)
      ]),
      a.value ? (r(), m("p", Ib, [
        X(f(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        v("button", { onClick: p }, f(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (r(), m(B, { key: 1 }, [
        v("div", Pb, [
          (r(!0), m(B, null, ue(c.value, ([w, S, k]) => (r(), m("article", { key: w }, [
            (r(), m("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + w
              }, null, 8, Tb)
            ])),
            X(f(S), 1),
            v("strong", null, f(k), 1)
          ]))), 128))
        ]),
        d.value.length ? (r(), m(B, { key: 0 }, [
          v("div", Ub, [
            v("article", null, [
              v("h2", null, f(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              v("small", null, f(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (r(), m("svg", Ab, [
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
                }, null, 8, Eb),
                (r(!0), m(B, null, ue(h.value, ([w, S]) => (r(), m("circle", {
                  key: w,
                  cx: w,
                  cy: S,
                  r: "5",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, Ob))), 128))
              ]))
            ]),
            v("article", null, [
              v("h2", null, f(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              v("div", Rb, [
                (r(), m("svg", Mb, [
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
                    "stroke-dasharray": u.value * 100 / d.value.length + " 100",
                    stroke: "var(--accent)"
                  }, null, 8, Nb)
                ])),
                v("b", null, f(H(n).format(d.value.length)), 1)
              ]),
              v("div", jb, f(e.t("باز", "Open")) + " " + f(H(n).format(d.value.length - u.value)) + " · " + f(e.t("بسته", "Closed")) + " " + f(H(n).format(u.value)), 1)
            ])
          ]),
          v("article", Db, [
            v("h2", null, f(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (r(!0), m(B, null, ue([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (w) => (r(), m("th", { key: w }, f(w), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (r(!0), m(B, null, ue(d.value.slice(0, 6), (w) => (r(), m("tr", {
                  key: w.id
                }, [
                  v("td", null, [
                    v("a", qb, [
                      v("bdi", null, f(w.number || w.id.slice(0, 8)), 1)
                    ])
                  ]),
                  v("td", null, f(H(o).format(new Date(w.date))), 1),
                  v("td", null, f(s(w.netPrice ?? w.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: lt({ closed: w.closed })
                    }, f(w.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (r(), m("article", Lb, f(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : V("", !0)
    ], 64));
  }
}, { mode: ri, unit: Bb, name: zb } = document.body.dataset, vl = ri === "setup", xt = ri === "admin", Al = P(document.documentElement.lang), xe = (e, t) => Al.value === "fa" ? e : t, Yl = P(""), La = P(!1), di = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), ml = P([di()]), Fa = P(Bb || "IRT");
function zt(e, t, l = "text", a = {}) {
  return ye("label", [e, ye("input", { name: t, type: l, required: !0, ...a })]);
}
async function Nn(e, t) {
  var l;
  La.value = !0, Yl.value = "";
  try {
    const a = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (a.ok) {
      e.includes("products") ? (ml.value = [di()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (xt && a.status === 401) {
      location.reload();
      return;
    }
    Yl.value = a.status === 429 ? xe("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : xt ? xe("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : xe("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Yl.value = xe("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    La.value = !1;
  }
}
function Hb(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (xt) {
    const l = ml.value.map((a, n) => ({ Color: t.get("color" + n), Size: t.get("size" + n), Stock: Number(t.get("stock" + n)), Price: Number(t.get("price" + n)) * (Fa.value === "IRT" ? 10 : 1) }));
    return Nn("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  Nn(vl ? "/setup" : "/login", Object.fromEntries(t));
}
function yn(e, t, l, a, n) {
  return ye("label", [e, ye("select", { name: t, value: a, onChange: (i) => n(i.target.value) }, l.map(([i, s]) => ye("option", { value: i }, s)))]);
}
const Wb = () => Fa.value === "IRT" ? xe("تومان", "Toman") : xe("ریال", "Rial"), wl = document.querySelector("#workspace-search");
var ts, ls;
const hl = new Set((ls = (ts = document.getElementById("app")) == null ? void 0 : ts.dataset.pages) == null ? void 0 : ls.trim().split(/\s+/));
var as, ns;
const Ba = ((ns = (as = document.getElementById("app")) == null ? void 0 : as.dataset.grants) == null ? void 0 : ns.split(" ")) || [], Kb = Ba.includes("owner") || Ba.includes("catalog.write");
function Eo(e, t = e) {
  const l = [...t.querySelectorAll("article")], a = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), n = l.map((i) => {
    var u;
    const s = [...i.querySelectorAll("a")].map((c) => ({ href: c.getAttribute("href"), text: c.textContent })), o = s.filter((c) => c.href.startsWith("/admin#")), d = s.filter((c) => !o.includes(c));
    return {
      id: i.id,
      name: a.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((u = i.dataset.requires) == null ? void 0 : u.trim().split(/\s+/).filter(Boolean).map((c) => a.get(c) || c).join("، ")) || "—",
      pages: o.map((c) => c.text).join(" "),
      docs: d.map((c) => c.text).join(" "),
      controls: o,
      references: d
    };
  });
  aa(qf, { rows: n, t: xe }).mount(e);
}
ri === "guides" ? Eo(document.querySelector(".module-index")) : aa({ setup() {
  const e = Sb(hl, xe);
  return () => [...e.before.map((t) => t()), xt && (!hl.has("products") || !Kb) ? null : ye("form", { id: xt ? "products-new" : void 0, class: xt ? "create-product" : "access-form", onSubmit: Hb }, [
    ye("small", vl ? "CARVANAK   /   01" : zb),
    ye("h1", xt ? xe("افزودن کالا", "New product") : vl ? xe("فروشگاه‌تان را بسازید", "Create your store") : xe("ورود مدیر", "Admin sign in")),
    ...vl ? [
      yn(xe("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Al.value, (t) => {
        Al.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      zt(xe("نام فروشگاه", "Store name"), "Name"),
      ye("div", { class: "pair" }, [yn(xe("نوع فروشگاه", "Store type"), "Kind", [["physical", xe("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), yn(xe("واحد نمایش", "Display currency"), "Unit", [["IRT", xe("تومان", "Toman")], ["IRR", xe("ریال", "Rial")]], Fa.value, (t) => Fa.value = t)]),
      zt(xe("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...xt ? [
      ye("a", { href: "#products" }, xe("بازگشت به کالاها", "Back to products")),
      zt(xe("نام کالا", "Product name"), "Name"),
      ...ml.value.map((t, l) => ye("fieldset", { key: l }, [
        ye("legend", xe("قلم ", "Item ") + (l + 1)),
        ye("div", { class: "pair" }, [zt(xe("رنگ", "Color"), "color" + l, "text", { required: !1 }), zt(xe("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        ye("div", { class: "pair" }, [zt(xe("قیمت", "Price") + " (" + Wb() + ")", "price" + l, "number", { min: 1 }), zt(xe("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      ye("button", { type: "button", class: "link", disabled: ml.value.length >= 100, onClick: () => ml.value.push(di()) }, xe("+ افزودن تنوع", "+ Add variant")),
      ml.value.length > 1 ? ye("button", { type: "button", class: "link", onClick: () => ml.value.pop() }, xe("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [zt(xe("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), zt(vl ? xe("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : xe("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: vl ? "new-password" : "current-password" })],
    Yl.value ? ye("span", { role: "alert" }, Yl.value) : null,
    ye("button", { disabled: La.value }, La.value ? "…" : xt ? xe("انتشار کالا", "Publish product") : vl ? xe("ساخت فروشگاه", "Create store") : xe("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function jn() {
  const e = location.hash.slice(1);
  if (!xt || !hl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
xt && (jn(), window.addEventListener("hashchange", jn));
var is, ss;
if (xt) {
  let e = function() {
    g.close(), w.matches ? (s.prepend(b), g.append(i), p.prepend(S)) : (S.remove(), k.after(i), p.prepend(b)), b.setAttribute("aria-expanded", String(!w.matches && !document.body.classList.contains("nav-small")));
  }, t = function(R, q, E) {
    R.title = E, R.setAttribute("aria-label", E), R.classList.add("head-icon"), R.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + q + '"/></svg>';
  }, l = function(R) {
    document.body.classList.toggle("dark", R), L.setAttribute("aria-pressed", String(R)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((q) => {
      const E = new URL(q.src);
      E.searchParams.set("mode", R ? "dark" : "light"), q.src = E.href;
    }), L.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (R ? "sun" : "moon") + '"/></svg>';
  }, a = function(R, q) {
    const E = document.createElement("a");
    E.href = q, E.textContent = R, fe.append(E);
  }, n = function() {
    const R = location.hash.slice(1), q = pe && /^reference-[a-z]+$/.test(R) ? R.slice(10) : "", E = q ? "reference" : ["ratings", "reviews"].includes(R.split("?")[0]) ? R.split("?")[0] : R.startsWith("products-edit-") ? "products" : R, F = [...W.children].find((I) => I.id === E && E);
    for (const I of W.children) I.classList.toggle("current-page", I === F);
    document.body.classList.toggle("focused", !!F), fe.replaceChildren(), ie.replaceChildren();
    const ve = E === "products-new" ? "products" : E, $ = [...i.querySelectorAll("a")].find((I) => I.hash === "#" + ve), U = $ == null ? void 0 : $.dataset.module;
    if (F && (a(xe("پیشخوان", "Overview"), "#overview"), $ && a($.textContent || "", $.hash), pe && U && (a("Scalar", "#reference-" + U), a("OpenAPI", "/admin/docs/" + U + "/openapi.json")), E === "registry" && G(), q)) {
      a(xe("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + q + "/openapi.json");
      const I = document.createElement("iframe");
      I.title = "Scalar · " + q, I.src = "/admin/docs/" + q + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), ie.append(I);
    }
    window.scrollTo(0, 0), h(F ? "#" + ve : "#overview");
  };
  const i = document.querySelector(".workbar"), s = document.querySelector("body>header"), o = document.createElement("a");
  o.href = "#overview", o.textContent = xe("پیشخوان", "Overview"), i.prepend(o);
  const d = s.querySelector('a[href="#registry"]'), u = s.querySelector('a[href="#reference-integration"]');
  d && i.append(d), u && i.append(u), (is = s.querySelector(".brand svg")) == null || is.remove();
  const c = i.querySelector('a[href="#popular"]');
  c && hl.has("products") && c.remove(), Ro();
  const h = gd(i, wl, xe, "carvanak.nav.v1"), p = document.createElement("div");
  p.className = "staff-card", i.prepend(p), aa(pd, { t: xe, owner: Ba.includes("owner") }).mount(p);
  const g = document.createElement("dialog");
  g.className = "nav-drawer", g.setAttribute("aria-label", xe("منوی مدیریت", "Management menu"));
  const b = document.createElement("button");
  b.type = "button", b.className = "nav-toggle", b.setAttribute("aria-label", xe("منوی مدیریت", "Management menu")), b.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const w = matchMedia("(max-width:1050px)"), S = document.createElement("button");
  S.innerHTML = b.innerHTML, S.setAttribute("aria-label", xe("بستن منو", "Close menu")), S.onclick = () => g.close(), g.append(S);
  const k = document.createComment("workspace");
  i.before(k), document.body.append(g), s.querySelector(".brand").replaceWith(b), e(), w.addEventListener("change", e), b.onclick = () => {
    w.matches ? (g.showModal(), b.setAttribute("aria-expanded", "true")) : b.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, g.onclose = () => {
    w.matches && b.setAttribute("aria-expanded", "false");
  }, g.onclick = (R) => {
    R.target === g && g.close();
  }, wl.addEventListener("input", () => {
    w.matches && wl.value && !g.open && (g.showModal(), b.setAttribute("aria-expanded", "true"), g.prepend(wl.closest(".admin-search")), wl.focus());
  }), g.addEventListener("close", () => {
    g.querySelector(".admin-search") && s.prepend(wl.closest(".admin-search"));
  });
  for (const R of i.querySelectorAll("a"))
    R.setAttribute("aria-label", ((ss = R.textContent) == null ? void 0 : ss.trim()) || ""), R.addEventListener("click", () => {
      g.close(), location.hash === R.hash && jn();
    });
  const T = document.createElement("button");
  T.className = "sign-out", T.textContent = xe("خروج", "Sign out"), T.onclick = async () => {
    T.disabled = !0, await Nn("/logout", {}), T.disabled = !1;
  }, t(T, "log-out", T.textContent);
  const M = s.querySelector('a[href="/"]:not(.brand)');
  if (M && t(M, "globe", M.textContent), hl.has("messages")) {
    const R = document.createElement("a");
    R.href = "#messages", t(R, "bell", xe("اعلان‌ها", "Notifications")), s.append(R);
    const q = document.createElement("details");
    q.className = "head-queue";
    const E = document.createElement("summary");
    t(E, "bell", xe("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const F = document.createElement("div");
    F.append(R), R.textContent = xe("مدیریت اعلان‌ها", "Manage notifications"), R.className = "", q.append(E, F), s.append(q);
    const ve = document.createElement("small");
    E.append(ve);
    const $ = "/admin/api/me/notices", U = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Map(), ee = () => {
      let be = 0;
      for (const { link: Le, title: De, keys: Re } of I.values()) {
        const Pe = Re.filter((Qe) => !U.has(Qe)).length;
        be += Pe, Le.classList.toggle("pending", Pe > 0), Le.textContent = De + " · " + Re.length.toLocaleString(Al.value) + (Pe ? " · " + Pe.toLocaleString(Al.value) + xe(" جدید", " new") : Re.length ? xe(" · خوانده شده", " · Read") : "");
      }
      ve.hidden = !be, ve.textContent = be.toLocaleString(Al.value), E.setAttribute("aria-label", xe("اعلان‌های خوانده‌نشده ", "Unread notifications ") + ve.textContent);
    };
    ee(), fetch($, { cache: "no-store" }).then((be) => be.ok ? be.json() : []).then((be) => {
      for (const Le of be) U.add(Le);
      ee();
    }).catch(() => {
    });
    for (const [be, Le, De] of [["reviews", "/checkout/api/moderation", xe("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", xe("امتیازها", "Ratings")]]) {
      if (!hl.has(be)) continue;
      const Re = document.createElement("a");
      Re.href = "#" + be, F.append(Re);
      const Pe = { link: Re, title: De, keys: [] };
      I.set(be, Pe);
      let Qe = 0;
      async function nt() {
        const Q = ++Qe, le = await fetch(Le, { cache: "no-store" });
        if (!le.ok) return;
        const C = await le.json();
        Q === Qe && (Pe.keys = (C.reviews || C).map((A) => be + "/" + A.id), ee());
      }
      Re.onclick = async () => {
        const Q = Pe.keys.filter((le) => !U.has(le));
        if (Q.length)
          try {
            (await fetch($, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: Q }) })).ok && (Q.forEach((C) => U.add(C)), ee());
          } catch {
          }
      };
      const ge = () => nt().catch(() => {
      });
      ge(), q.addEventListener("toggle", () => {
        q.open && ge();
      }), window.addEventListener(be + "-count", ge);
    }
    F.onclick = () => q.open = !1, document.addEventListener("pointerdown", (be) => {
      q.contains(be.target) || (q.open = !1);
    }), q.onkeydown = (be) => {
      be.key === "Escape" && (q.open = !1, E.focus());
    };
  }
  T.append(document.createTextNode(xe("خروج", "Sign out"))), i.append(T);
  const x = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const R of i.querySelectorAll("a")) {
    const q = R.hash.slice(1);
    R.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (x[q] || "layers") + '"/></svg>');
  }
  const N = document.querySelector(".admin-search");
  N.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), w.matches ? b.after(N) : s.prepend(N);
  const L = document.createElement("button");
  L.type = "button", L.setAttribute("aria-label", xe("تغییر روشنایی", "Toggle theme")), L.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(L), aa(Fb, { pages: hl, t: xe }).mount("#overview"), document.addEventListener("click", async (R) => {
    const q = R.target.closest('a[href$="/openapi.json"]');
    if (!(!q || !q.href.startsWith(location.origin + "/admin/docs/"))) {
      R.preventDefault();
      try {
        await navigator.clipboard.writeText(q.href), q.dataset.copied = "true", setTimeout(() => delete q.dataset.copied, 2e3);
      } catch {
        window.prompt(xe("کپی نشانی", "Copy address"), q.href);
      }
    }
  });
  const W = document.getElementById("app"), z = document.createElement("section");
  z.className = "module-index", z.id = "registry";
  const ie = document.createElement("section");
  ie.id = "reference";
  const fe = document.createElement("nav");
  fe.className = "page-tools";
  const pe = Ba.includes("owner");
  pe && W.append(z, ie), W.before(fe), z.addEventListener("click", (R) => {
    const q = R.target.closest("a");
    q && /^[/]admin[/]docs[/][a-z]+$/.test(q.pathname) && !R.ctrlKey && !R.metaKey && (R.preventDefault(), location.hash = "reference-" + q.pathname.split("/").pop());
  });
  async function G() {
    if (!z.hasChildNodes()) {
      z.textContent = xe("در حال دریافت…", "Loading…");
      try {
        const R = await fetch("/admin/modules");
        if (!R.ok) throw Error();
        const q = new DOMParser().parseFromString(await R.text(), "text/html").querySelector(".module-index");
        if (!q) throw Error();
        Eo(z, q);
      } catch {
        z.textContent = xe("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  n(), window.addEventListener("hashchange", n);
}
var os;
xt && ((os = document.getElementById("app")) == null || os.addEventListener("toggle", (e) => {
  var l, a, n;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (a = document.querySelector(".workbar [aria-current]")) == null || a.removeAttribute("aria-current"), (n = document.querySelector('.workbar [href="#overview"]')) == null || n.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
