function Do() {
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
    const o = s.getAttribute("aria-label") || s.title, c = s.closest(".nav-small .workbar");
    !o || !c && (s.closest(".workbar") || s.innerText.trim()) || (a(), t = s, s.title && (s.dataset.hintTitle = s.title, s.removeAttribute("title")), l = window.setTimeout(() => {
      if (!s.isConnected) return a();
      e.textContent = o, e.hidden = !1;
      const d = s.getBoundingClientRect(), h = e.offsetWidth, p = e.offsetHeight;
      let g = d.left + (d.width - h) / 2, y = d.top - p - 8;
      s.closest(".workbar") ? (g = d.left > h + 8 ? d.left - h - 8 : d.right + 8, y = d.top + (d.height - p) / 2) : y < 6 && (y = d.bottom + 8), e.style.left = Math.max(6, Math.min(g, innerWidth - h - 6)) + "px", e.style.top = Math.max(6, Math.min(y, innerHeight - p - 6)) + "px";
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
function Hn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Ge = {}, El = [], zt = () => {
}, ms = () => !1, Ya = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Wn = (e) => e.startsWith("onUpdate:"), pt = Object.assign, Kn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, Lo = Object.prototype.hasOwnProperty, Ye = (e, t) => Lo.call(e, t), Te = Array.isArray, Ol = (e) => da(e) === "[object Map]", Bl = (e) => da(e) === "[object Set]", gi = (e) => da(e) === "[object Date]", Me = (e) => typeof e == "function", ot = (e) => typeof e == "string", Dt = (e) => typeof e == "symbol", _e = (e) => e !== null && typeof e == "object", hs = (e) => (_e(e) || Me(e)) && Me(e.then) && Me(e.catch), ps = Object.prototype.toString, da = (e) => ps.call(e), Fo = (e) => da(e).slice(8, -1), ys = (e) => da(e) === "[object Object]", Jn = (e) => ot(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Xl = /* @__PURE__ */ Hn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Qa = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, Bo = /-\w/g, Ot = Qa(
  (e) => e.replace(Bo, (t) => t.slice(1).toUpperCase())
), zo = /\B([A-Z])/g, il = Qa(
  (e) => e.replace(zo, "-$1").toLowerCase()
), Za = Qa((e) => e.charAt(0).toUpperCase() + e.slice(1)), dn = Qa(
  (e) => e ? `on${Za(e)}` : ""
), Pt = (e, t) => !Object.is(e, t), $a = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, gs = (e, t, l, a = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: a,
    value: l
  });
}, Ua = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let bi;
const _a = () => bi || (bi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function wl(e) {
  if (Te(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const a = e[l], n = ot(a) ? Jo(a) : wl(a);
      if (n)
        for (const i in n)
          t[i] = n[i];
    }
    return t;
  } else if (ot(e) || _e(e))
    return e;
}
const Ho = /;(?![^(]*\))/g, Wo = /:([^]+)/, Ko = /\/\*[^]*?\*\//g;
function Jo(e) {
  const t = {};
  return e.replace(Ko, "").split(Ho).forEach((l) => {
    if (l) {
      const a = l.split(Wo);
      a.length > 1 && (t[a[0].trim()] = a[1].trim());
    }
  }), t;
}
function it(e) {
  let t = "";
  if (ot(e))
    t = e;
  else if (Te(e))
    for (let l = 0; l < e.length; l++) {
      const a = it(e[l]);
      a && (t += a + " ");
    }
  else if (_e(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const Go = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Xo = /* @__PURE__ */ Hn(Go);
function bs(e) {
  return !!e || e === "";
}
function Yo(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let a = 0; l && a < e.length; a++)
    l = Sl(e[a], t[a]);
  return l;
}
function Sl(e, t) {
  if (e === t) return !0;
  let l = gi(e), a = gi(t);
  if (l || a)
    return l && a ? e.getTime() === t.getTime() : !1;
  if (l = Dt(e), a = Dt(t), l || a)
    return e === t;
  if (l = Te(e), a = Te(t), l || a)
    return l && a ? Yo(e, t) : !1;
  if (l = _e(e), a = _e(t), l || a) {
    if (!l || !a)
      return !1;
    const n = Object.keys(e).length, i = Object.keys(t).length;
    if (n !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), c = t.hasOwnProperty(s);
      if (o && !c || !o && c || !Sl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Gn(e, t) {
  return e.findIndex((l) => Sl(l, t));
}
const ks = (e) => !!(e && e.__v_isRef === !0), f = (e) => ot(e) ? e : e == null ? "" : Te(e) || _e(e) && (e.toString === ps || !Me(e.toString)) ? ks(e) ? f(e.value) : JSON.stringify(e, ws, 2) : String(e), ws = (e, t) => ks(t) ? ws(e, t.value) : Ol(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [a, n], i) => (l[cn(a, i) + " =>"] = n, l),
    {}
  )
} : Bl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => cn(l))
} : Dt(t) ? cn(t) : _e(t) && !Te(t) && !ys(t) ? String(t) : t, cn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Dt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let It;
class Qo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = It, !t && It && (this.index = (It.scopes || (It.scopes = [])).push(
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
      const l = It;
      try {
        return It = this, t();
      } finally {
        It = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = It, It = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (It = this.prevScope, this.prevScope = void 0);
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
function Zo() {
  return It;
}
let lt;
const fn = /* @__PURE__ */ new WeakSet();
class Cs {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, It && It.active && It.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, fn.has(this) && (fn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ss(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ki(this), xs(this);
    const t = lt, l = qt;
    lt = this, qt = !0;
    try {
      return this.fn();
    } finally {
      Vs(this), lt = t, qt = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Qn(t);
      this.deps = this.depsTail = void 0, ki(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? fn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Sn(this) && this.run();
  }
  get dirty() {
    return Sn(this);
  }
}
let $s = 0, Yl, Ql;
function Ss(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ql, Ql = e;
    return;
  }
  e.next = Yl, Yl = e;
}
function Xn() {
  $s++;
}
function Yn() {
  if (--$s > 0)
    return;
  if (Ql) {
    let t = Ql;
    for (Ql = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; Yl; ) {
    let t = Yl;
    for (Yl = void 0; t; ) {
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
function xs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Vs(e) {
  let t, l = e.depsTail, a = l;
  for (; a; ) {
    const n = a.prevDep;
    a.version === -1 ? (a === l && (l = n), Qn(a), _o(a)) : t = a, a.dep.activeLink = a.prevActiveLink, a.prevActiveLink = void 0, a = n;
  }
  e.deps = t, e.depsTail = l;
}
function Sn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Is(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Is(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === aa) || (e.globalVersion = aa, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Sn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = lt, a = qt;
  lt = e, qt = !0;
  try {
    xs(e);
    const n = e.fn(e._value);
    (t.version === 0 || Pt(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
  } catch (n) {
    throw t.version++, n;
  } finally {
    lt = l, qt = a, Vs(e), e.flags &= -3;
  }
}
function Qn(e, t = !1) {
  const { dep: l, prevSub: a, nextSub: n } = e;
  if (a && (a.nextSub = n, e.prevSub = void 0), n && (n.prevSub = a, e.nextSub = void 0), l.subs === e && (l.subs = a, !a && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Qn(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function _o(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let qt = !0;
const Ps = [];
function tl() {
  Ps.push(qt), qt = !1;
}
function ll() {
  const e = Ps.pop();
  qt = e === void 0 ? !0 : e;
}
function ki(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = lt;
    lt = void 0;
    try {
      t();
    } finally {
      lt = l;
    }
  }
}
let aa = 0;
class eu {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class en {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!lt || !qt || lt === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== lt)
      l = this.activeLink = new eu(lt, this), lt.deps ? (l.prevDep = lt.depsTail, lt.depsTail.nextDep = l, lt.depsTail = l) : lt.deps = lt.depsTail = l, Ts(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const a = l.nextDep;
      a.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = a), l.prevDep = lt.depsTail, l.nextDep = void 0, lt.depsTail.nextDep = l, lt.depsTail = l, lt.deps === l && (lt.deps = a);
    }
    return l;
  }
  trigger(t) {
    this.version++, aa++, this.notify(t);
  }
  notify(t) {
    Xn();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Yn();
    }
  }
}
function Ts(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let a = t.deps; a; a = a.nextDep)
        Ts(a);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const xn = /* @__PURE__ */ new WeakMap(), Cl = Symbol(
  ""
), Vn = Symbol(
  ""
), na = Symbol(
  ""
);
function bt(e, t, l) {
  if (qt && lt) {
    let a = xn.get(e);
    a || xn.set(e, a = /* @__PURE__ */ new Map());
    let n = a.get(l);
    n || (a.set(l, n = new en()), n.map = a, n.key = l), n.track();
  }
}
function Zt(e, t, l, a, n, i) {
  const s = xn.get(e);
  if (!s) {
    aa++;
    return;
  }
  const o = (c) => {
    c && c.trigger();
  };
  if (Xn(), t === "clear")
    s.forEach(o);
  else {
    const c = Te(e), r = c && Jn(l);
    if (c && l === "length") {
      const d = Number(a);
      s.forEach((h, p) => {
        (p === "length" || p === na || !Dt(p) && p >= d) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), r && o(s.get(na)), t) {
        case "add":
          c ? r && o(s.get("length")) : (o(s.get(Cl)), Ol(e) && o(s.get(Vn)));
          break;
        case "delete":
          c || (o(s.get(Cl)), Ol(e) && o(s.get(Vn)));
          break;
        case "set":
          Ol(e) && o(s.get(Cl));
          break;
      }
  }
  Yn();
}
function Il(e) {
  const t = Xe(e);
  return t === e ? t : (bt(t, "iterate", na), Mt(e) ? t : t.map(vt));
}
function tn(e) {
  return bt(e = Xe(e), "iterate", na), e;
}
const tu = {
  __proto__: null,
  [Symbol.iterator]() {
    return vn(this, Symbol.iterator, vt);
  },
  concat(...e) {
    return Il(this).concat(
      ...e.map((t) => Te(t) ? Il(t) : t)
    );
  },
  entries() {
    return vn(this, "entries", (e) => (e[1] = vt(e[1]), e));
  },
  every(e, t) {
    return Xt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Xt(this, "filter", e, t, (l) => l.map(vt), arguments);
  },
  find(e, t) {
    return Xt(this, "find", e, t, vt, arguments);
  },
  findIndex(e, t) {
    return Xt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Xt(this, "findLast", e, t, vt, arguments);
  },
  findLastIndex(e, t) {
    return Xt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Xt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return mn(this, "includes", e);
  },
  indexOf(...e) {
    return mn(this, "indexOf", e);
  },
  join(e) {
    return Il(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return mn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Xt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Wl(this, "pop");
  },
  push(...e) {
    return Wl(this, "push", e);
  },
  reduce(e, ...t) {
    return wi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return wi(this, "reduceRight", e, t);
  },
  shift() {
    return Wl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Xt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Wl(this, "splice", e);
  },
  toReversed() {
    return Il(this).toReversed();
  },
  toSorted(e) {
    return Il(this).toSorted(e);
  },
  toSpliced(...e) {
    return Il(this).toSpliced(...e);
  },
  unshift(...e) {
    return Wl(this, "unshift", e);
  },
  values() {
    return vn(this, "values", vt);
  }
};
function vn(e, t, l) {
  const a = tn(e), n = a[t]();
  return a !== e && !Mt(e) && (n._next = n.next, n.next = () => {
    const i = n._next();
    return i.done || (i.value = l(i.value)), i;
  }), n;
}
const lu = Array.prototype;
function Xt(e, t, l, a, n, i) {
  const s = tn(e), o = s !== e && !Mt(e), c = s[t];
  if (c !== lu[t]) {
    const h = c.apply(e, i);
    return o ? vt(h) : h;
  }
  let r = l;
  s !== e && (o ? r = function(h, p) {
    return l.call(this, vt(h), p, e);
  } : l.length > 2 && (r = function(h, p) {
    return l.call(this, h, p, e);
  }));
  const d = c.call(s, r, a);
  return o && n ? n(d) : d;
}
function wi(e, t, l, a) {
  const n = tn(e);
  let i = l;
  return n !== e && (Mt(e) ? l.length > 3 && (i = function(s, o, c) {
    return l.call(this, s, o, c, e);
  }) : i = function(s, o, c) {
    return l.call(this, s, vt(o), c, e);
  }), n[t](i, ...a);
}
function mn(e, t, l) {
  const a = Xe(e);
  bt(a, "iterate", na);
  const n = a[t](...l);
  return (n === -1 || n === !1) && ti(l[0]) ? (l[0] = Xe(l[0]), a[t](...l)) : n;
}
function Wl(e, t, l = []) {
  tl(), Xn();
  const a = Xe(e)[t].apply(e, l);
  return Yn(), ll(), a;
}
const au = /* @__PURE__ */ Hn("__proto__,__v_isRef,__isVue"), Us = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Dt)
);
function nu(e) {
  Dt(e) || (e = String(e));
  const t = Xe(this);
  return bt(t, "has", e), t.hasOwnProperty(e);
}
class As {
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
      return a === (n ? i ? mu : Ms : i ? Rs : Os).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(a) ? t : void 0;
    const s = Te(t);
    if (!n) {
      let c;
      if (s && (c = tu[l]))
        return c;
      if (l === "hasOwnProperty")
        return nu;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      ht(t) ? t : a
    );
    if ((Dt(l) ? Us.has(l) : au(l)) || (n || bt(t, "get", l), i))
      return o;
    if (ht(o)) {
      const c = s && Jn(l) ? o : o.value;
      return n && _e(c) ? Pn(c) : c;
    }
    return _e(o) ? n ? Pn(o) : _n(o) : o;
  }
}
class Es extends As {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, a, n) {
    let i = t[l];
    if (!this._isShallow) {
      const c = fl(i);
      if (!Mt(a) && !fl(a) && (i = Xe(i), a = Xe(a)), !Te(t) && ht(i) && !ht(a))
        return c || (i.value = a), !0;
    }
    const s = Te(t) && Jn(l) ? Number(l) < t.length : Ye(t, l), o = Reflect.set(
      t,
      l,
      a,
      ht(t) ? t : n
    );
    return t === Xe(n) && (s ? Pt(a, i) && Zt(t, "set", l, a) : Zt(t, "add", l, a)), o;
  }
  deleteProperty(t, l) {
    const a = Ye(t, l);
    t[l];
    const n = Reflect.deleteProperty(t, l);
    return n && a && Zt(t, "delete", l, void 0), n;
  }
  has(t, l) {
    const a = Reflect.has(t, l);
    return (!Dt(l) || !Us.has(l)) && bt(t, "has", l), a;
  }
  ownKeys(t) {
    return bt(
      t,
      "iterate",
      Te(t) ? "length" : Cl
    ), Reflect.ownKeys(t);
  }
}
class iu extends As {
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
const su = /* @__PURE__ */ new Es(), ou = /* @__PURE__ */ new iu(), uu = /* @__PURE__ */ new Es(!0);
const In = (e) => e, ha = (e) => Reflect.getPrototypeOf(e);
function ru(e, t, l) {
  return function(...a) {
    const n = this.__v_raw, i = Xe(n), s = Ol(i), o = e === "entries" || e === Symbol.iterator && s, c = e === "keys" && s, r = n[e](...a), d = l ? In : t ? Aa : vt;
    return !t && bt(
      i,
      "iterate",
      c ? Vn : Cl
    ), {
      // iterator protocol
      next() {
        const { value: h, done: p } = r.next();
        return p ? { value: h, done: p } : {
          value: o ? [d(h[0]), d(h[1])] : d(h),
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
function pa(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function du(e, t) {
  const l = {
    get(n) {
      const i = this.__v_raw, s = Xe(i), o = Xe(n);
      e || (Pt(n, o) && bt(s, "get", n), bt(s, "get", o));
      const { has: c } = ha(s), r = t ? In : e ? Aa : vt;
      if (c.call(s, n))
        return r(i.get(n));
      if (c.call(s, o))
        return r(i.get(o));
      i !== s && i.get(n);
    },
    get size() {
      const n = this.__v_raw;
      return !e && bt(Xe(n), "iterate", Cl), n.size;
    },
    has(n) {
      const i = this.__v_raw, s = Xe(i), o = Xe(n);
      return e || (Pt(n, o) && bt(s, "has", n), bt(s, "has", o)), n === o ? i.has(n) : i.has(n) || i.has(o);
    },
    forEach(n, i) {
      const s = this, o = s.__v_raw, c = Xe(o), r = t ? In : e ? Aa : vt;
      return !e && bt(c, "iterate", Cl), o.forEach((d, h) => n.call(i, r(d), r(h), s));
    }
  };
  return pt(
    l,
    e ? {
      add: pa("add"),
      set: pa("set"),
      delete: pa("delete"),
      clear: pa("clear")
    } : {
      add(n) {
        !t && !Mt(n) && !fl(n) && (n = Xe(n));
        const i = Xe(this);
        return ha(i).has.call(i, n) || (i.add(n), Zt(i, "add", n, n)), this;
      },
      set(n, i) {
        !t && !Mt(i) && !fl(i) && (i = Xe(i));
        const s = Xe(this), { has: o, get: c } = ha(s);
        let r = o.call(s, n);
        r || (n = Xe(n), r = o.call(s, n));
        const d = c.call(s, n);
        return s.set(n, i), r ? Pt(i, d) && Zt(s, "set", n, i) : Zt(s, "add", n, i), this;
      },
      delete(n) {
        const i = Xe(this), { has: s, get: o } = ha(i);
        let c = s.call(i, n);
        c || (n = Xe(n), c = s.call(i, n)), o && o.call(i, n);
        const r = i.delete(n);
        return c && Zt(i, "delete", n, void 0), r;
      },
      clear() {
        const n = Xe(this), i = n.size !== 0, s = n.clear();
        return i && Zt(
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
    l[n] = ru(n, e, t);
  }), l;
}
function Zn(e, t) {
  const l = du(e, t);
  return (a, n, i) => n === "__v_isReactive" ? !e : n === "__v_isReadonly" ? e : n === "__v_raw" ? a : Reflect.get(
    Ye(l, n) && n in a ? l : a,
    n,
    i
  );
}
const cu = {
  get: /* @__PURE__ */ Zn(!1, !1)
}, fu = {
  get: /* @__PURE__ */ Zn(!1, !0)
}, vu = {
  get: /* @__PURE__ */ Zn(!0, !1)
};
const Os = /* @__PURE__ */ new WeakMap(), Rs = /* @__PURE__ */ new WeakMap(), Ms = /* @__PURE__ */ new WeakMap(), mu = /* @__PURE__ */ new WeakMap();
function hu(e) {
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
function pu(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : hu(Fo(e));
}
function _n(e) {
  return fl(e) ? e : ei(
    e,
    !1,
    su,
    cu,
    Os
  );
}
function yu(e) {
  return ei(
    e,
    !1,
    uu,
    fu,
    Rs
  );
}
function Pn(e) {
  return ei(
    e,
    !0,
    ou,
    vu,
    Ms
  );
}
function ei(e, t, l, a, n) {
  if (!_e(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = pu(e);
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
function Rl(e) {
  return fl(e) ? Rl(e.__v_raw) : !!(e && e.__v_isReactive);
}
function fl(e) {
  return !!(e && e.__v_isReadonly);
}
function Mt(e) {
  return !!(e && e.__v_isShallow);
}
function ti(e) {
  return e ? !!e.__v_raw : !1;
}
function Xe(e) {
  const t = e && e.__v_raw;
  return t ? Xe(t) : e;
}
function gu(e) {
  return !Ye(e, "__v_skip") && Object.isExtensible(e) && gs(e, "__v_skip", !0), e;
}
const vt = (e) => _e(e) ? _n(e) : e, Aa = (e) => _e(e) ? Pn(e) : e;
function ht(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function T(e) {
  return Ns(e, !1);
}
function Ul(e) {
  return Ns(e, !0);
}
function Ns(e, t) {
  return ht(e) ? e : new bu(e, t);
}
class bu {
  constructor(t, l) {
    this.dep = new en(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Xe(t), this._value = l ? t : vt(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, a = this.__v_isShallow || Mt(t) || fl(t);
    t = a ? t : Xe(t), Pt(t, l) && (this._rawValue = t, this._value = a ? t : vt(t), this.dep.trigger());
  }
}
function H(e) {
  return ht(e) ? e.value : e;
}
const ku = {
  get: (e, t, l) => t === "__v_raw" ? e : H(Reflect.get(e, t, l)),
  set: (e, t, l, a) => {
    const n = e[t];
    return ht(n) && !ht(l) ? (n.value = l, !0) : Reflect.set(e, t, l, a);
  }
};
function js(e) {
  return Rl(e) ? e : new Proxy(e, ku);
}
class wu {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new en(), { get: a, set: n } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = a, this._set = n;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Cu(e) {
  return new wu(e);
}
class $u {
  constructor(t, l, a) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new en(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = aa - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = a;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    lt !== this)
      return Ss(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Is(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Su(e, t, l = !1) {
  let a, n;
  return Me(e) ? a = e : (a = e.get, n = e.set), new $u(a, n, l);
}
const ya = {}, Ea = /* @__PURE__ */ new WeakMap();
let yl;
function xu(e, t = !1, l = yl) {
  if (l) {
    let a = Ea.get(l);
    a || Ea.set(l, a = []), a.push(e);
  }
}
function Vu(e, t, l = Ge) {
  const { immediate: a, deep: n, once: i, scheduler: s, augmentJob: o, call: c } = l, r = (V) => n ? V : Mt(V) || n === !1 || n === 0 ? _t(V, 1) : _t(V);
  let d, h, p, g, y = !1, $ = !1;
  if (ht(e) ? (h = () => e.value, y = Mt(e)) : Rl(e) ? (h = () => r(e), y = !0) : Te(e) ? ($ = !0, y = e.some((V) => Rl(V) || Mt(V)), h = () => e.map((V) => {
    if (ht(V))
      return V.value;
    if (Rl(V))
      return r(V);
    if (Me(V))
      return c ? c(V, 2) : V();
  })) : Me(e) ? t ? h = c ? () => c(e, 2) : e : h = () => {
    if (p) {
      tl();
      try {
        p();
      } finally {
        ll();
      }
    }
    const V = yl;
    yl = d;
    try {
      return c ? c(e, 3, [g]) : e(g);
    } finally {
      yl = V;
    }
  } : h = zt, t && n) {
    const V = h, B = n === !0 ? 1 / 0 : n;
    h = () => _t(V(), B);
  }
  const C = Zo(), b = () => {
    d.stop(), C && C.active && Kn(C.effects, d);
  };
  if (i && t) {
    const V = t;
    t = (...B) => {
      V(...B), b();
    };
  }
  let U = $ ? new Array(e.length).fill(ya) : ya;
  const R = (V) => {
    if (!(!(d.flags & 1) || !d.dirty && !V))
      if (t) {
        const B = d.run();
        if (n || y || ($ ? B.some((N, J) => Pt(N, U[J])) : Pt(B, U))) {
          p && p();
          const N = yl;
          yl = d;
          try {
            const J = [
              B,
              // pass undefined as the old value when it's changed for the first time
              U === ya ? void 0 : $ && U[0] === ya ? [] : U,
              g
            ];
            U = B, c ? c(t, 3, J) : (
              // @ts-expect-error
              t(...J)
            );
          } finally {
            yl = N;
          }
        }
      } else
        d.run();
  };
  return o && o(R), d = new Cs(h), d.scheduler = s ? () => s(R, !1) : R, g = (V) => xu(V, !1, d), p = d.onStop = () => {
    const V = Ea.get(d);
    if (V) {
      if (c)
        c(V, 4);
      else
        for (const B of V) B();
      Ea.delete(d);
    }
  }, t ? a ? R(!0) : U = d.run() : s ? s(R.bind(null, !0), !0) : d.run(), b.pause = d.pause.bind(d), b.resume = d.resume.bind(d), b.stop = b, b;
}
function _t(e, t = 1 / 0, l) {
  if (t <= 0 || !_e(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, ht(e))
    _t(e.value, t, l);
  else if (Te(e))
    for (let a = 0; a < e.length; a++)
      _t(e[a], t, l);
  else if (Bl(e) || Ol(e))
    e.forEach((a) => {
      _t(a, t, l);
    });
  else if (ys(e)) {
    for (const a in e)
      _t(e[a], t, l);
    for (const a of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, a) && _t(e[a], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function ca(e, t, l, a) {
  try {
    return a ? e(...a) : e();
  } catch (n) {
    ln(n, t, l);
  }
}
function Wt(e, t, l, a) {
  if (Me(e)) {
    const n = ca(e, t, l, a);
    return n && hs(n) && n.catch((i) => {
      ln(i, t, l);
    }), n;
  }
  if (Te(e)) {
    const n = [];
    for (let i = 0; i < e.length; i++)
      n.push(Wt(e[i], t, l, a));
    return n;
  }
}
function ln(e, t, l, a = !0) {
  const n = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ge;
  if (t) {
    let o = t.parent;
    const c = t.proxy, r = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const d = o.ec;
      if (d) {
        for (let h = 0; h < d.length; h++)
          if (d[h](e, c, r) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      tl(), ca(i, null, 10, [
        e,
        c,
        r
      ]), ll();
      return;
    }
  }
  Iu(e, l, n, a, s);
}
function Iu(e, t, l, a = !0, n = !1) {
  if (n)
    throw e;
  console.error(e);
}
const St = [];
let Ft = -1;
const Ml = [];
let ol = null, Tl = 0;
const qs = /* @__PURE__ */ Promise.resolve();
let Oa = null;
function zl(e) {
  const t = Oa || qs;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Pu(e) {
  let t = Ft + 1, l = St.length;
  for (; t < l; ) {
    const a = t + l >>> 1, n = St[a], i = ia(n);
    i < e || i === e && n.flags & 2 ? t = a + 1 : l = a;
  }
  return t;
}
function li(e) {
  if (!(e.flags & 1)) {
    const t = ia(e), l = St[St.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ia(l) ? St.push(e) : St.splice(Pu(t), 0, e), e.flags |= 1, Ds();
  }
}
function Ds() {
  Oa || (Oa = qs.then(Fs));
}
function Tu(e) {
  Te(e) ? Ml.push(...e) : ol && e.id === -1 ? ol.splice(Tl + 1, 0, e) : e.flags & 1 || (Ml.push(e), e.flags |= 1), Ds();
}
function Ci(e, t, l = Ft + 1) {
  for (; l < St.length; l++) {
    const a = St[l];
    if (a && a.flags & 2) {
      if (e && a.id !== e.uid)
        continue;
      St.splice(l, 1), l--, a.flags & 4 && (a.flags &= -2), a(), a.flags & 4 || (a.flags &= -2);
    }
  }
}
function Ls(e) {
  if (Ml.length) {
    const t = [...new Set(Ml)].sort(
      (l, a) => ia(l) - ia(a)
    );
    if (Ml.length = 0, ol) {
      ol.push(...t);
      return;
    }
    for (ol = t, Tl = 0; Tl < ol.length; Tl++) {
      const l = ol[Tl];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    ol = null, Tl = 0;
  }
}
const ia = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Fs(e) {
  try {
    for (Ft = 0; Ft < St.length; Ft++) {
      const t = St[Ft];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), ca(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ft < St.length; Ft++) {
      const t = St[Ft];
      t && (t.flags &= -2);
    }
    Ft = -1, St.length = 0, Ls(), Oa = null, (St.length || Ml.length) && Fs();
  }
}
let mt = null, Bs = null;
function Ra(e) {
  const t = mt;
  return mt = e, Bs = e && e.type.__scopeId || null, t;
}
function oe(e, t = mt, l) {
  if (!t || e._n)
    return e;
  const a = (...n) => {
    a._d && qa(-1);
    const i = Ra(t);
    let s;
    try {
      s = e(...n);
    } finally {
      Ra(i), a._d && qa(1);
    }
    return s;
  };
  return a._n = !0, a._c = !0, a._d = !0, a;
}
function be(e, t) {
  if (mt === null)
    return e;
  const l = on(mt), a = e.dirs || (e.dirs = []);
  for (let n = 0; n < t.length; n++) {
    let [i, s, o, c = Ge] = t[n];
    i && (Me(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && _t(s), a.push({
      dir: i,
      instance: l,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: c
    }));
  }
  return e;
}
function hl(e, t, l, a) {
  const n = e.dirs, i = t && t.dirs;
  for (let s = 0; s < n.length; s++) {
    const o = n[s];
    i && (o.oldValue = i[s].value);
    let c = o.dir[a];
    c && (tl(), Wt(c, l, 8, [
      e.el,
      o,
      e,
      t
    ]), ll());
  }
}
const zs = Symbol("_vte"), Uu = (e) => e.__isTeleport, Zl = (e) => e && (e.disabled || e.disabled === ""), $i = (e) => e && (e.defer || e.defer === ""), Si = (e) => typeof SVGElement < "u" && e instanceof SVGElement, xi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Tn = (e, t) => {
  const l = e && e.to;
  return ot(l) ? t ? t(l) : null : l;
}, Hs = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, a, n, i, s, o, c, r) {
    const {
      mc: d,
      pc: h,
      pbc: p,
      o: { insert: g, querySelector: y, createText: $, createComment: C }
    } = r, b = Zl(t.props);
    let { shapeFlag: U, children: R, dynamicChildren: V } = t;
    if (e == null) {
      const B = t.el = $(""), N = t.anchor = $("");
      g(B, l, a), g(N, l, a);
      const J = (se, ce) => {
        U & 16 && d(
          R,
          se,
          ce,
          n,
          i,
          s,
          o,
          c
        );
      }, D = () => {
        const se = t.target = Tn(t.props, y), ce = Ws(se, t, $, g);
        se && (s !== "svg" && Si(se) ? s = "svg" : s !== "mathml" && xi(se) && (s = "mathml"), n && n.isCE && (n.ce._teleportTargets || (n.ce._teleportTargets = /* @__PURE__ */ new Set())).add(se), b || (J(se, ce), Sa(t, !1)));
      };
      b && (J(l, N), Sa(t, !0)), $i(t.props) ? (t.el.__isMounted = !1, Ct(() => {
        D(), delete t.el.__isMounted;
      }, i)) : D();
    } else {
      if ($i(t.props) && e.el.__isMounted === !1) {
        Ct(() => {
          Hs.process(
            e,
            t,
            l,
            a,
            n,
            i,
            s,
            o,
            c,
            r
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const B = t.anchor = e.anchor, N = t.target = e.target, J = t.targetAnchor = e.targetAnchor, D = Zl(e.props), se = D ? l : N, ce = D ? B : J;
      if (s === "svg" || Si(N) ? s = "svg" : (s === "mathml" || xi(N)) && (s = "mathml"), V ? (p(
        e.dynamicChildren,
        V,
        se,
        n,
        i,
        s,
        o
      ), oi(e, t, !0)) : c || h(
        e,
        t,
        se,
        ce,
        n,
        i,
        s,
        o,
        !1
      ), b)
        D ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ga(
          t,
          l,
          B,
          r,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ge = t.target = Tn(
          t.props,
          y
        );
        ge && ga(
          t,
          ge,
          null,
          r,
          0
        );
      } else D && ga(
        t,
        N,
        J,
        r,
        1
      );
      Sa(t, b);
    }
  },
  remove(e, t, l, { um: a, o: { remove: n } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: c,
      targetStart: r,
      targetAnchor: d,
      target: h,
      props: p
    } = e;
    if (h && (n(r), n(d)), i && n(c), s & 16) {
      const g = i || !Zl(p);
      for (let y = 0; y < o.length; y++) {
        const $ = o[y];
        a(
          $,
          t,
          l,
          g,
          !!$.dynamicChildren
        );
      }
    }
  },
  move: ga,
  hydrate: Au
};
function ga(e, t, l, { o: { insert: a }, m: n }, i = 2) {
  i === 0 && a(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: c, children: r, props: d } = e, h = i === 2;
  if (h && a(s, t, l), (!h || Zl(d)) && c & 16)
    for (let p = 0; p < r.length; p++)
      n(
        r[p],
        t,
        l,
        2
      );
  h && a(o, t, l);
}
function Au(e, t, l, a, n, i, {
  o: { nextSibling: s, parentNode: o, querySelector: c, insert: r, createText: d }
}, h) {
  function p($, C, b, U) {
    C.anchor = h(
      s($),
      C,
      o($),
      l,
      a,
      n,
      i
    ), C.targetStart = b, C.targetAnchor = U;
  }
  const g = t.target = Tn(
    t.props,
    c
  ), y = Zl(t.props);
  if (g) {
    const $ = g._lpa || g.firstChild;
    if (t.shapeFlag & 16)
      if (y)
        p(
          e,
          t,
          $,
          $ && s($)
        );
      else {
        t.anchor = s(e);
        let C = $;
        for (; C; ) {
          if (C && C.nodeType === 8) {
            if (C.data === "teleport start anchor")
              t.targetStart = C;
            else if (C.data === "teleport anchor") {
              t.targetAnchor = C, g._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          C = s(C);
        }
        t.targetAnchor || Ws(g, t, d, r), h(
          $ && s($),
          t,
          g,
          l,
          a,
          n,
          i
        );
      }
    Sa(t, y);
  } else y && t.shapeFlag & 16 && p(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Eu = Hs;
function Sa(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let a, n;
    for (t ? (a = e.el, n = e.anchor) : (a = e.targetStart, n = e.targetAnchor); a && a !== n; )
      a.nodeType === 1 && a.setAttribute("data-v-owner", l.uid), a = a.nextSibling;
    l.ut();
  }
}
function Ws(e, t, l, a) {
  const n = t.targetStart = l(""), i = t.targetAnchor = l("");
  return n[zs] = i, e && (a(n, e), a(i, e)), i;
}
const Ou = Symbol("_leaveCb");
function ai(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, ai(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Hl(e, t) {
  return Me(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    pt({ name: e.name }, t, { setup: e })
  ) : e;
}
function fa() {
  const e = di();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Ks(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Ma = /* @__PURE__ */ new WeakMap();
function _l(e, t, l, a, n = !1) {
  if (Te(e)) {
    e.forEach(
      (y, $) => _l(
        y,
        t && (Te(t) ? t[$] : t),
        l,
        a,
        n
      )
    );
    return;
  }
  if (Nl(a) && !n) {
    a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && _l(e, t, l, a.component.subTree);
    return;
  }
  const i = a.shapeFlag & 4 ? on(a.component) : a.el, s = n ? null : i, { i: o, r: c } = e, r = t && t.r, d = o.refs === Ge ? o.refs = {} : o.refs, h = o.setupState, p = Xe(h), g = h === Ge ? ms : (y) => Ye(p, y);
  if (r != null && r !== c) {
    if (Vi(t), ot(r))
      d[r] = null, g(r) && (h[r] = null);
    else if (ht(r)) {
      r.value = null;
      const y = t;
      y.k && (d[y.k] = null);
    }
  }
  if (Me(c))
    ca(c, o, 12, [s, d]);
  else {
    const y = ot(c), $ = ht(c);
    if (y || $) {
      const C = () => {
        if (e.f) {
          const b = y ? g(c) ? h[c] : d[c] : c.value;
          if (n)
            Te(b) && Kn(b, i);
          else if (Te(b))
            b.includes(i) || b.push(i);
          else if (y)
            d[c] = [i], g(c) && (h[c] = d[c]);
          else {
            const U = [i];
            c.value = U, e.k && (d[e.k] = U);
          }
        } else y ? (d[c] = s, g(c) && (h[c] = s)) : $ && (c.value = s, e.k && (d[e.k] = s));
      };
      if (s) {
        const b = () => {
          C(), Ma.delete(e);
        };
        b.id = -1, Ma.set(e, b), Ct(b, l);
      } else
        Vi(e), C();
    }
  }
}
function Vi(e) {
  const t = Ma.get(e);
  t && (t.flags |= 8, Ma.delete(e));
}
_a().requestIdleCallback;
_a().cancelIdleCallback;
const Nl = (e) => !!e.type.__asyncLoader, Js = (e) => e.type.__isKeepAlive;
function Ru(e, t) {
  Gs(e, "a", t);
}
function Mu(e, t) {
  Gs(e, "da", t);
}
function Gs(e, t, l = kt) {
  const a = e.__wdc || (e.__wdc = () => {
    let n = l;
    for (; n; ) {
      if (n.isDeactivated)
        return;
      n = n.parent;
    }
    return e();
  });
  if (an(t, a, l), l) {
    let n = l.parent;
    for (; n && n.parent; )
      Js(n.parent.vnode) && Nu(a, t, l, n), n = n.parent;
  }
}
function Nu(e, t, l, a) {
  const n = an(
    t,
    e,
    a,
    !0
    /* prepend */
  );
  Gt(() => {
    Kn(a[t], n);
  }, l);
}
function an(e, t, l = kt, a = !1) {
  if (l) {
    const n = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      tl();
      const o = va(l), c = Wt(t, l, e, s);
      return o(), ll(), c;
    });
    return a ? n.unshift(i) : n.push(i), i;
  }
}
const sl = (e) => (t, l = kt) => {
  (!ua || e === "sp") && an(e, (...a) => t(...a), l);
}, ju = sl("bm"), Tt = sl("m"), qu = sl(
  "bu"
), Xs = sl("u"), ni = sl(
  "bum"
), Gt = sl("um"), Du = sl(
  "sp"
), Lu = sl("rtg"), Fu = sl("rtc");
function Bu(e, t = kt) {
  an("ec", e, t);
}
const Ys = "components";
function Qs(e, t) {
  return eo(Ys, e, !0, t) || e;
}
const Zs = Symbol.for("v-ndc");
function _s(e) {
  return ot(e) ? eo(Ys, e, !1) || e : e || Zs;
}
function eo(e, t, l = !0, a = !1) {
  const n = mt || kt;
  if (n) {
    const i = n.type;
    {
      const o = Ur(
        i,
        !1
      );
      if (o && (o === t || o === Ot(t) || o === Za(Ot(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ii(n[e] || i[e], t) || // global registration
      Ii(n.appContext[e], t)
    );
    return !s && a ? i : s;
  }
}
function Ii(e, t) {
  return e && (e[t] || e[Ot(t)] || e[Za(Ot(t))]);
}
function ue(e, t, l, a) {
  let n;
  const i = l, s = Te(e);
  if (s || ot(e)) {
    const o = s && Rl(e);
    let c = !1, r = !1;
    o && (c = !Mt(e), r = fl(e), e = tn(e)), n = new Array(e.length);
    for (let d = 0, h = e.length; d < h; d++)
      n[d] = t(
        c ? r ? Aa(vt(e[d])) : vt(e[d]) : e[d],
        d,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    n = new Array(e);
    for (let o = 0; o < e; o++)
      n[o] = t(o + 1, o, void 0, i);
  } else if (_e(e))
    if (e[Symbol.iterator])
      n = Array.from(
        e,
        (o, c) => t(o, c, void 0, i)
      );
    else {
      const o = Object.keys(e);
      n = new Array(o.length);
      for (let c = 0, r = o.length; c < r; c++) {
        const d = o[c];
        n[c] = t(e[d], d, c, i);
      }
    }
  else
    n = [];
  return n;
}
function $t(e, t, l = {}, a, n) {
  if (mt.ce || mt.parent && Nl(mt.parent) && mt.parent.ce) {
    const r = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), u(), ve(
      q,
      null,
      [M("slot", l, a && a())],
      r ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), u();
  const s = i && to(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, c = ve(
    q,
    {
      key: (o && !Dt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && a ? "_fb" : "")
    },
    s || (a ? a() : []),
    s && e._ === 1 ? 64 : -2
  );
  return c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), i && i._c && (i._d = !0), c;
}
function to(e) {
  return e.some((t) => oa(t) ? !(t.type === al || t.type === q && !to(t.children)) : !0) ? e : null;
}
const Un = (e) => e ? wo(e) ? on(e) : Un(e.parent) : null, ea = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ pt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Un(e.parent),
    $root: (e) => Un(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => ao(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      li(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = zl.bind(e.proxy)),
    $watch: (e) => cr.bind(e)
  })
), hn = (e, t) => e !== Ge && !e.__isScriptSetup && Ye(e, t), zu = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: a, data: n, props: i, accessCache: s, type: o, appContext: c } = e;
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
        if (hn(a, t))
          return s[t] = 1, a[t];
        if (n !== Ge && Ye(n, t))
          return s[t] = 2, n[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (r = e.propsOptions[0]) && Ye(r, t)
        )
          return s[t] = 3, i[t];
        if (l !== Ge && Ye(l, t))
          return s[t] = 4, l[t];
        An && (s[t] = 0);
      }
    }
    const d = ea[t];
    let h, p;
    if (d)
      return t === "$attrs" && bt(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Ge && Ye(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      p = c.config.globalProperties, Ye(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, l) {
    const { data: a, setupState: n, ctx: i } = e;
    return hn(n, t) ? (n[t] = l, !0) : a !== Ge && Ye(a, t) ? (a[t] = l, !0) : Ye(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: a, appContext: n, propsOptions: i, type: s }
  }, o) {
    let c, r;
    return !!(l[o] || e !== Ge && o[0] !== "$" && Ye(e, o) || hn(t, o) || (c = i[0]) && Ye(c, o) || Ye(a, o) || Ye(ea, o) || Ye(n.config.globalProperties, o) || (r = s.__cssModules) && r[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Ye(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function Na(e) {
  return Te(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ft(e, t) {
  return !e || !t ? e || t : Te(e) && Te(t) ? e.concat(t) : pt({}, Na(e), Na(t));
}
let An = !0;
function Hu(e) {
  const t = ao(e), l = e.proxy, a = e.ctx;
  An = !1, t.beforeCreate && Pi(t.beforeCreate, e, "bc");
  const {
    // state
    data: n,
    computed: i,
    methods: s,
    watch: o,
    provide: c,
    inject: r,
    // lifecycle
    created: d,
    beforeMount: h,
    mounted: p,
    beforeUpdate: g,
    updated: y,
    activated: $,
    deactivated: C,
    beforeDestroy: b,
    beforeUnmount: U,
    destroyed: R,
    unmounted: V,
    render: B,
    renderTracked: N,
    renderTriggered: J,
    errorCaptured: D,
    serverPrefetch: se,
    // public API
    expose: ce,
    inheritAttrs: ge,
    // assets
    components: G,
    directives: z,
    filters: L
  } = t;
  if (r && Wu(r, a, null), s)
    for (const X in s) {
      const S = s[X];
      Me(S) && (a[X] = S.bind(l));
    }
  if (n) {
    const X = n.call(l, l);
    _e(X) && (e.data = _n(X));
  }
  if (An = !0, i)
    for (const X in i) {
      const S = i[X], I = Me(S) ? S.bind(l, l) : Me(S.get) ? S.get.bind(l, l) : zt, w = !Me(S) && Me(S.set) ? S.set.bind(l) : zt, k = te({
        get: I,
        set: w
      });
      Object.defineProperty(a, X, {
        enumerable: !0,
        configurable: !0,
        get: () => k.value,
        set: (Z) => k.value = Z
      });
    }
  if (o)
    for (const X in o)
      lo(o[X], a, l, X);
  if (c) {
    const X = Me(c) ? c.call(l) : c;
    Reflect.ownKeys(X).forEach((S) => {
      Qu(S, X[S]);
    });
  }
  d && Pi(d, e, "c");
  function ke(X, S) {
    Te(S) ? S.forEach((I) => X(I.bind(l))) : S && X(S.bind(l));
  }
  if (ke(ju, h), ke(Tt, p), ke(qu, g), ke(Xs, y), ke(Ru, $), ke(Mu, C), ke(Bu, D), ke(Fu, N), ke(Lu, J), ke(ni, U), ke(Gt, V), ke(Du, se), Te(ce))
    if (ce.length) {
      const X = e.exposed || (e.exposed = {});
      ce.forEach((S) => {
        Object.defineProperty(X, S, {
          get: () => l[S],
          set: (I) => l[S] = I,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  B && e.render === zt && (e.render = B), ge != null && (e.inheritAttrs = ge), G && (e.components = G), z && (e.directives = z), se && Ks(e);
}
function Wu(e, t, l = zt) {
  Te(e) && (e = En(e));
  for (const a in e) {
    const n = e[a];
    let i;
    _e(n) ? "default" in n ? i = xa(
      n.from || a,
      n.default,
      !0
    ) : i = xa(n.from || a) : i = xa(n), ht(i) ? Object.defineProperty(t, a, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[a] = i;
  }
}
function Pi(e, t, l) {
  Wt(
    Te(e) ? e.map((a) => a.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function lo(e, t, l, a) {
  let n = a.includes(".") ? ho(l, a) : () => l[a];
  if (ot(e)) {
    const i = t[e];
    Me(i) && Ke(n, i);
  } else if (Me(e))
    Ke(n, e.bind(l));
  else if (_e(e))
    if (Te(e))
      e.forEach((i) => lo(i, t, l, a));
    else {
      const i = Me(e.handler) ? e.handler.bind(l) : t[e.handler];
      Me(i) && Ke(n, i, e);
    }
}
function ao(e) {
  const t = e.type, { mixins: l, extends: a } = t, {
    mixins: n,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let c;
  return o ? c = o : !n.length && !l && !a ? c = t : (c = {}, n.length && n.forEach(
    (r) => ja(c, r, s, !0)
  ), ja(c, t, s)), _e(t) && i.set(t, c), c;
}
function ja(e, t, l, a = !1) {
  const { mixins: n, extends: i } = t;
  i && ja(e, i, l, !0), n && n.forEach(
    (s) => ja(e, s, l, !0)
  );
  for (const s in t)
    if (!(a && s === "expose")) {
      const o = Ku[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const Ku = {
  data: Ti,
  props: Ui,
  emits: Ui,
  // objects
  methods: Gl,
  computed: Gl,
  // lifecycle
  beforeCreate: wt,
  created: wt,
  beforeMount: wt,
  mounted: wt,
  beforeUpdate: wt,
  updated: wt,
  beforeDestroy: wt,
  beforeUnmount: wt,
  destroyed: wt,
  unmounted: wt,
  activated: wt,
  deactivated: wt,
  errorCaptured: wt,
  serverPrefetch: wt,
  // assets
  components: Gl,
  directives: Gl,
  // watch
  watch: Gu,
  // provide / inject
  provide: Ti,
  inject: Ju
};
function Ti(e, t) {
  return t ? e ? function() {
    return pt(
      Me(e) ? e.call(this, this) : e,
      Me(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ju(e, t) {
  return Gl(En(e), En(t));
}
function En(e) {
  if (Te(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function wt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Gl(e, t) {
  return e ? pt(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ui(e, t) {
  return e ? Te(e) && Te(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : pt(
    /* @__PURE__ */ Object.create(null),
    Na(e),
    Na(t ?? {})
  ) : t;
}
function Gu(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = pt(/* @__PURE__ */ Object.create(null), e);
  for (const a in t)
    l[a] = wt(e[a], t[a]);
  return l;
}
function no() {
  return {
    app: null,
    config: {
      isNativeTag: ms,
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
let Xu = 0;
function Yu(e, t) {
  return function(a, n = null) {
    Me(a) || (a = pt({}, a)), n != null && !_e(n) && (n = null);
    const i = no(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let c = !1;
    const r = i.app = {
      _uid: Xu++,
      _component: a,
      _props: n,
      _container: null,
      _context: i,
      _instance: null,
      version: Er,
      get config() {
        return i.config;
      },
      set config(d) {
      },
      use(d, ...h) {
        return s.has(d) || (d && Me(d.install) ? (s.add(d), d.install(r, ...h)) : Me(d) && (s.add(d), d(r, ...h))), r;
      },
      mixin(d) {
        return i.mixins.includes(d) || i.mixins.push(d), r;
      },
      component(d, h) {
        return h ? (i.components[d] = h, r) : i.components[d];
      },
      directive(d, h) {
        return h ? (i.directives[d] = h, r) : i.directives[d];
      },
      mount(d, h, p) {
        if (!c) {
          const g = r._ceVNode || M(a, n);
          return g.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(g, d, p), c = !0, r._container = d, d.__vue_app__ = r, on(g.component);
        }
      },
      onUnmount(d) {
        o.push(d);
      },
      unmount() {
        c && (Wt(
          o,
          r._instance,
          16
        ), e(null, r._container), delete r._container.__vue_app__);
      },
      provide(d, h) {
        return i.provides[d] = h, r;
      },
      runWithContext(d) {
        const h = jl;
        jl = r;
        try {
          return d();
        } finally {
          jl = h;
        }
      }
    };
    return r;
  };
}
let jl = null;
function Qu(e, t) {
  if (kt) {
    let l = kt.provides;
    const a = kt.parent && kt.parent.provides;
    a === l && (l = kt.provides = Object.create(a)), l[e] = t;
  }
}
function xa(e, t, l = !1) {
  const a = di();
  if (a || jl) {
    let n = jl ? jl._context.provides : a ? a.parent == null || a.ce ? a.vnode.appContext && a.vnode.appContext.provides : a.parent.provides : void 0;
    if (n && e in n)
      return n[e];
    if (arguments.length > 1)
      return l && Me(t) ? t.call(a && a.proxy) : t;
  }
}
const io = {}, so = () => Object.create(io), oo = (e) => Object.getPrototypeOf(e) === io;
function Zu(e, t, l, a = !1) {
  const n = {}, i = so();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), uo(e, t, n, i);
  for (const s in e.propsOptions[0])
    s in n || (n[s] = void 0);
  l ? e.props = a ? n : yu(n) : e.type.props ? e.props = n : e.props = i, e.attrs = i;
}
function _u(e, t, l, a) {
  const {
    props: n,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Xe(n), [c] = e.propsOptions;
  let r = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (a || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const d = e.vnode.dynamicProps;
      for (let h = 0; h < d.length; h++) {
        let p = d[h];
        if (nn(e.emitsOptions, p))
          continue;
        const g = t[p];
        if (c)
          if (Ye(i, p))
            g !== i[p] && (i[p] = g, r = !0);
          else {
            const y = Ot(p);
            n[y] = On(
              c,
              o,
              y,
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
    uo(e, t, n, i) && (r = !0);
    let d;
    for (const h in o)
      (!t || // for camelCase
      !Ye(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = il(h)) === h || !Ye(t, d))) && (c ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[d] !== void 0) && (n[h] = On(
        c,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete n[h]);
    if (i !== o)
      for (const h in i)
        (!t || !Ye(t, h)) && (delete i[h], r = !0);
  }
  r && Zt(e.attrs, "set", "");
}
function uo(e, t, l, a) {
  const [n, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let c in t) {
      if (Xl(c))
        continue;
      const r = t[c];
      let d;
      n && Ye(n, d = Ot(c)) ? !i || !i.includes(d) ? l[d] = r : (o || (o = {}))[d] = r : nn(e.emitsOptions, c) || (!(c in a) || r !== a[c]) && (a[c] = r, s = !0);
    }
  if (i) {
    const c = Xe(l), r = o || Ge;
    for (let d = 0; d < i.length; d++) {
      const h = i[d];
      l[h] = On(
        n,
        c,
        h,
        r[h],
        e,
        !Ye(r, h)
      );
    }
  }
  return s;
}
function On(e, t, l, a, n, i) {
  const s = e[l];
  if (s != null) {
    const o = Ye(s, "default");
    if (o && a === void 0) {
      const c = s.default;
      if (s.type !== Function && !s.skipFactory && Me(c)) {
        const { propsDefaults: r } = n;
        if (l in r)
          a = r[l];
        else {
          const d = va(n);
          a = r[l] = c.call(
            null,
            t
          ), d();
        }
      } else
        a = c;
      n.ce && n.ce._setProp(l, a);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !o ? a = !1 : s[
      1
      /* shouldCastTrue */
    ] && (a === "" || a === il(l)) && (a = !0));
  }
  return a;
}
const er = /* @__PURE__ */ new WeakMap();
function ro(e, t, l = !1) {
  const a = l ? er : t.propsCache, n = a.get(e);
  if (n)
    return n;
  const i = e.props, s = {}, o = [];
  let c = !1;
  if (!Me(e)) {
    const d = (h) => {
      c = !0;
      const [p, g] = ro(h, t, !0);
      pt(s, p), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  if (!i && !c)
    return _e(e) && a.set(e, El), El;
  if (Te(i))
    for (let d = 0; d < i.length; d++) {
      const h = Ot(i[d]);
      Ai(h) && (s[h] = Ge);
    }
  else if (i)
    for (const d in i) {
      const h = Ot(d);
      if (Ai(h)) {
        const p = i[d], g = s[h] = Te(p) || Me(p) ? { type: p } : pt({}, p), y = g.type;
        let $ = !1, C = !0;
        if (Te(y))
          for (let b = 0; b < y.length; ++b) {
            const U = y[b], R = Me(U) && U.name;
            if (R === "Boolean") {
              $ = !0;
              break;
            } else R === "String" && (C = !1);
          }
        else
          $ = Me(y) && y.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = $, g[
          1
          /* shouldCastTrue */
        ] = C, ($ || Ye(g, "default")) && o.push(h);
      }
    }
  const r = [s, o];
  return _e(e) && a.set(e, r), r;
}
function Ai(e) {
  return e[0] !== "$" && !Xl(e);
}
const ii = (e) => e === "_" || e === "_ctx" || e === "$stable", si = (e) => Te(e) ? e.map(Bt) : [Bt(e)], tr = (e, t, l) => {
  if (t._n)
    return t;
  const a = oe((...n) => si(t(...n)), l);
  return a._c = !1, a;
}, co = (e, t, l) => {
  const a = e._ctx;
  for (const n in e) {
    if (ii(n)) continue;
    const i = e[n];
    if (Me(i))
      t[n] = tr(n, i, a);
    else if (i != null) {
      const s = si(i);
      t[n] = () => s;
    }
  }
}, fo = (e, t) => {
  const l = si(t);
  e.slots.default = () => l;
}, vo = (e, t, l) => {
  for (const a in t)
    (l || !ii(a)) && (e[a] = t[a]);
}, lr = (e, t, l) => {
  const a = e.slots = so();
  if (e.vnode.shapeFlag & 32) {
    const n = t._;
    n ? (vo(a, t, l), l && gs(a, "_", n, !0)) : co(t, a);
  } else t && fo(e, t);
}, ar = (e, t, l) => {
  const { vnode: a, slots: n } = e;
  let i = !0, s = Ge;
  if (a.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : vo(n, t, l) : (i = !t.$stable, co(t, n)), s = t;
  } else t && (fo(e, t), s = { default: 1 });
  if (i)
    for (const o in n)
      !ii(o) && s[o] == null && delete n[o];
}, Ct = gr;
function nr(e) {
  return ir(e);
}
function ir(e, t) {
  const l = _a();
  l.__VUE__ = !0;
  const {
    insert: a,
    remove: n,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: c,
    setText: r,
    setElementText: d,
    parentNode: h,
    nextSibling: p,
    setScopeId: g = zt,
    insertStaticContent: y
  } = e, $ = (x, A, j, ae = null, _ = null, ee = null, de = void 0, fe = null, re = !!A.dynamicChildren) => {
    if (x === A)
      return;
    x && !Kl(x, A) && (ae = We(x), Z(x, _, ee, !0), x = null), A.patchFlag === -2 && (re = !1, A.dynamicChildren = null);
    const { type: ne, ref: Ve, shapeFlag: ye } = A;
    switch (ne) {
      case sn:
        C(x, A, j, ae);
        break;
      case al:
        b(x, A, j, ae);
        break;
      case Va:
        x == null && U(A, j, ae, de);
        break;
      case q:
        G(
          x,
          A,
          j,
          ae,
          _,
          ee,
          de,
          fe,
          re
        );
        break;
      default:
        ye & 1 ? B(
          x,
          A,
          j,
          ae,
          _,
          ee,
          de,
          fe,
          re
        ) : ye & 6 ? z(
          x,
          A,
          j,
          ae,
          _,
          ee,
          de,
          fe,
          re
        ) : (ye & 64 || ye & 128) && ne.process(
          x,
          A,
          j,
          ae,
          _,
          ee,
          de,
          fe,
          re,
          Y
        );
    }
    Ve != null && _ ? _l(Ve, x && x.ref, ee, A || x, !A) : Ve == null && x && x.ref != null && _l(x.ref, null, ee, x, !0);
  }, C = (x, A, j, ae) => {
    if (x == null)
      a(
        A.el = o(A.children),
        j,
        ae
      );
    else {
      const _ = A.el = x.el;
      A.children !== x.children && r(_, A.children);
    }
  }, b = (x, A, j, ae) => {
    x == null ? a(
      A.el = c(A.children || ""),
      j,
      ae
    ) : A.el = x.el;
  }, U = (x, A, j, ae) => {
    [x.el, x.anchor] = y(
      x.children,
      A,
      j,
      ae,
      x.el,
      x.anchor
    );
  }, R = ({ el: x, anchor: A }, j, ae) => {
    let _;
    for (; x && x !== A; )
      _ = p(x), a(x, j, ae), x = _;
    a(A, j, ae);
  }, V = ({ el: x, anchor: A }) => {
    let j;
    for (; x && x !== A; )
      j = p(x), n(x), x = j;
    n(A);
  }, B = (x, A, j, ae, _, ee, de, fe, re) => {
    A.type === "svg" ? de = "svg" : A.type === "math" && (de = "mathml"), x == null ? N(
      A,
      j,
      ae,
      _,
      ee,
      de,
      fe,
      re
    ) : se(
      x,
      A,
      _,
      ee,
      de,
      fe,
      re
    );
  }, N = (x, A, j, ae, _, ee, de, fe) => {
    let re, ne;
    const { props: Ve, shapeFlag: ye, transition: we, dirs: $e } = x;
    if (re = x.el = s(
      x.type,
      ee,
      Ve && Ve.is,
      Ve
    ), ye & 8 ? d(re, x.children) : ye & 16 && D(
      x.children,
      re,
      null,
      ae,
      _,
      pn(x, ee),
      de,
      fe
    ), $e && hl(x, null, ae, "created"), J(re, x, x.scopeId, de, ae), Ve) {
      for (const Fe in Ve)
        Fe !== "value" && !Xl(Fe) && i(re, Fe, null, Ve[Fe], ee, ae);
      "value" in Ve && i(re, "value", null, Ve.value, ee), (ne = Ve.onVnodeBeforeMount) && Lt(ne, ae, x);
    }
    $e && hl(x, null, ae, "beforeMount");
    const Ae = sr(_, we);
    Ae && we.beforeEnter(re), a(re, A, j), ((ne = Ve && Ve.onVnodeMounted) || Ae || $e) && Ct(() => {
      ne && Lt(ne, ae, x), Ae && we.enter(re), $e && hl(x, null, ae, "mounted");
    }, _);
  }, J = (x, A, j, ae, _) => {
    if (j && g(x, j), ae)
      for (let ee = 0; ee < ae.length; ee++)
        g(x, ae[ee]);
    if (_) {
      let ee = _.subTree;
      if (A === ee || go(ee.type) && (ee.ssContent === A || ee.ssFallback === A)) {
        const de = _.vnode;
        J(
          x,
          de,
          de.scopeId,
          de.slotScopeIds,
          _.parent
        );
      }
    }
  }, D = (x, A, j, ae, _, ee, de, fe, re = 0) => {
    for (let ne = re; ne < x.length; ne++) {
      const Ve = x[ne] = fe ? ul(x[ne]) : Bt(x[ne]);
      $(
        null,
        Ve,
        A,
        j,
        ae,
        _,
        ee,
        de,
        fe
      );
    }
  }, se = (x, A, j, ae, _, ee, de) => {
    const fe = A.el = x.el;
    let { patchFlag: re, dynamicChildren: ne, dirs: Ve } = A;
    re |= x.patchFlag & 16;
    const ye = x.props || Ge, we = A.props || Ge;
    let $e;
    if (j && pl(j, !1), ($e = we.onVnodeBeforeUpdate) && Lt($e, j, A, x), Ve && hl(A, x, j, "beforeUpdate"), j && pl(j, !0), (ye.innerHTML && we.innerHTML == null || ye.textContent && we.textContent == null) && d(fe, ""), ne ? ce(
      x.dynamicChildren,
      ne,
      fe,
      j,
      ae,
      pn(A, _),
      ee
    ) : de || S(
      x,
      A,
      fe,
      null,
      j,
      ae,
      pn(A, _),
      ee,
      !1
    ), re > 0) {
      if (re & 16)
        ge(fe, ye, we, j, _);
      else if (re & 2 && ye.class !== we.class && i(fe, "class", null, we.class, _), re & 4 && i(fe, "style", ye.style, we.style, _), re & 8) {
        const Ae = A.dynamicProps;
        for (let Fe = 0; Fe < Ae.length; Fe++) {
          const Ee = Ae[Fe], st = ye[Ee], Q = we[Ee];
          (Q !== st || Ee === "value") && i(fe, Ee, st, Q, _, j);
        }
      }
      re & 1 && x.children !== A.children && d(fe, A.children);
    } else !de && ne == null && ge(fe, ye, we, j, _);
    (($e = we.onVnodeUpdated) || Ve) && Ct(() => {
      $e && Lt($e, j, A, x), Ve && hl(A, x, j, "updated");
    }, ae);
  }, ce = (x, A, j, ae, _, ee, de) => {
    for (let fe = 0; fe < A.length; fe++) {
      const re = x[fe], ne = A[fe], Ve = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        re.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (re.type === q || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Kl(re, ne) || // - In the case of a component, it could contain anything.
        re.shapeFlag & 198) ? h(re.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          j
        )
      );
      $(
        re,
        ne,
        Ve,
        null,
        ae,
        _,
        ee,
        de,
        !0
      );
    }
  }, ge = (x, A, j, ae, _) => {
    if (A !== j) {
      if (A !== Ge)
        for (const ee in A)
          !Xl(ee) && !(ee in j) && i(
            x,
            ee,
            A[ee],
            null,
            _,
            ae
          );
      for (const ee in j) {
        if (Xl(ee)) continue;
        const de = j[ee], fe = A[ee];
        de !== fe && ee !== "value" && i(x, ee, fe, de, _, ae);
      }
      "value" in j && i(x, "value", A.value, j.value, _);
    }
  }, G = (x, A, j, ae, _, ee, de, fe, re) => {
    const ne = A.el = x ? x.el : o(""), Ve = A.anchor = x ? x.anchor : o("");
    let { patchFlag: ye, dynamicChildren: we, slotScopeIds: $e } = A;
    $e && (fe = fe ? fe.concat($e) : $e), x == null ? (a(ne, j, ae), a(Ve, j, ae), D(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      A.children || [],
      j,
      Ve,
      _,
      ee,
      de,
      fe,
      re
    )) : ye > 0 && ye & 64 && we && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    x.dynamicChildren ? (ce(
      x.dynamicChildren,
      we,
      j,
      _,
      ee,
      de,
      fe
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (A.key != null || _ && A === _.subTree) && oi(
      x,
      A,
      !0
      /* shallow */
    )) : S(
      x,
      A,
      j,
      Ve,
      _,
      ee,
      de,
      fe,
      re
    );
  }, z = (x, A, j, ae, _, ee, de, fe, re) => {
    A.slotScopeIds = fe, x == null ? A.shapeFlag & 512 ? _.ctx.activate(
      A,
      j,
      ae,
      de,
      re
    ) : L(
      A,
      j,
      ae,
      _,
      ee,
      de,
      re
    ) : ie(x, A, re);
  }, L = (x, A, j, ae, _, ee, de) => {
    const fe = x.component = xr(
      x,
      ae,
      _
    );
    if (Js(x) && (fe.ctx.renderer = Y), Vr(fe, !1, de), fe.asyncDep) {
      if (_ && _.registerDep(fe, ke, de), !x.el) {
        const re = fe.subTree = M(al);
        b(null, re, A, j), x.placeholder = re.el;
      }
    } else
      ke(
        fe,
        x,
        A,
        j,
        _,
        ee,
        de
      );
  }, ie = (x, A, j) => {
    const ae = A.component = x.component;
    if (pr(x, A, j))
      if (ae.asyncDep && !ae.asyncResolved) {
        X(ae, A, j);
        return;
      } else
        ae.next = A, ae.update();
    else
      A.el = x.el, ae.vnode = A;
  }, ke = (x, A, j, ae, _, ee, de) => {
    const fe = () => {
      if (x.isMounted) {
        let { next: ye, bu: we, u: $e, parent: Ae, vnode: Fe } = x;
        {
          const O = mo(x);
          if (O) {
            ye && (ye.el = Fe.el, X(x, ye, de)), O.asyncDep.then(() => {
              x.isUnmounted || fe();
            });
            return;
          }
        }
        let Ee = ye, st;
        pl(x, !1), ye ? (ye.el = Fe.el, X(x, ye, de)) : ye = Fe, we && $a(we), (st = ye.props && ye.props.onVnodeBeforeUpdate) && Lt(st, Ae, ye, Fe), pl(x, !0);
        const Q = Oi(x), K = x.subTree;
        x.subTree = Q, $(
          K,
          Q,
          // parent may have changed if it's in a teleport
          h(K.el),
          // anchor may have changed if it's in a fragment
          We(K),
          x,
          _,
          ee
        ), ye.el = Q.el, Ee === null && yr(x, Q.el), $e && Ct($e, _), (st = ye.props && ye.props.onVnodeUpdated) && Ct(
          () => Lt(st, Ae, ye, Fe),
          _
        );
      } else {
        let ye;
        const { el: we, props: $e } = A, { bm: Ae, m: Fe, parent: Ee, root: st, type: Q } = x, K = Nl(A);
        pl(x, !1), Ae && $a(Ae), !K && (ye = $e && $e.onVnodeBeforeMount) && Lt(ye, Ee, A), pl(x, !0);
        {
          st.ce && // @ts-expect-error _def is private
          st.ce._def.shadowRoot !== !1 && st.ce._injectChildStyle(Q);
          const O = x.subTree = Oi(x);
          $(
            null,
            O,
            j,
            ae,
            x,
            _,
            ee
          ), A.el = O.el;
        }
        if (Fe && Ct(Fe, _), !K && (ye = $e && $e.onVnodeMounted)) {
          const O = A;
          Ct(
            () => Lt(ye, Ee, O),
            _
          );
        }
        (A.shapeFlag & 256 || Ee && Nl(Ee.vnode) && Ee.vnode.shapeFlag & 256) && x.a && Ct(x.a, _), x.isMounted = !0, A = j = ae = null;
      }
    };
    x.scope.on();
    const re = x.effect = new Cs(fe);
    x.scope.off();
    const ne = x.update = re.run.bind(re), Ve = x.job = re.runIfDirty.bind(re);
    Ve.i = x, Ve.id = x.uid, re.scheduler = () => li(Ve), pl(x, !0), ne();
  }, X = (x, A, j) => {
    A.component = x;
    const ae = x.vnode.props;
    x.vnode = A, x.next = null, _u(x, A.props, ae, j), ar(x, A.children, j), tl(), Ci(x), ll();
  }, S = (x, A, j, ae, _, ee, de, fe, re = !1) => {
    const ne = x && x.children, Ve = x ? x.shapeFlag : 0, ye = A.children, { patchFlag: we, shapeFlag: $e } = A;
    if (we > 0) {
      if (we & 128) {
        w(
          ne,
          ye,
          j,
          ae,
          _,
          ee,
          de,
          fe,
          re
        );
        return;
      } else if (we & 256) {
        I(
          ne,
          ye,
          j,
          ae,
          _,
          ee,
          de,
          fe,
          re
        );
        return;
      }
    }
    $e & 8 ? (Ve & 16 && Pe(ne, _, ee), ye !== ne && d(j, ye)) : Ve & 16 ? $e & 16 ? w(
      ne,
      ye,
      j,
      ae,
      _,
      ee,
      de,
      fe,
      re
    ) : Pe(ne, _, ee, !0) : (Ve & 8 && d(j, ""), $e & 16 && D(
      ye,
      j,
      ae,
      _,
      ee,
      de,
      fe,
      re
    ));
  }, I = (x, A, j, ae, _, ee, de, fe, re) => {
    x = x || El, A = A || El;
    const ne = x.length, Ve = A.length, ye = Math.min(ne, Ve);
    let we;
    for (we = 0; we < ye; we++) {
      const $e = A[we] = re ? ul(A[we]) : Bt(A[we]);
      $(
        x[we],
        $e,
        j,
        null,
        _,
        ee,
        de,
        fe,
        re
      );
    }
    ne > Ve ? Pe(
      x,
      _,
      ee,
      !0,
      !1,
      ye
    ) : D(
      A,
      j,
      ae,
      _,
      ee,
      de,
      fe,
      re,
      ye
    );
  }, w = (x, A, j, ae, _, ee, de, fe, re) => {
    let ne = 0;
    const Ve = A.length;
    let ye = x.length - 1, we = Ve - 1;
    for (; ne <= ye && ne <= we; ) {
      const $e = x[ne], Ae = A[ne] = re ? ul(A[ne]) : Bt(A[ne]);
      if (Kl($e, Ae))
        $(
          $e,
          Ae,
          j,
          null,
          _,
          ee,
          de,
          fe,
          re
        );
      else
        break;
      ne++;
    }
    for (; ne <= ye && ne <= we; ) {
      const $e = x[ye], Ae = A[we] = re ? ul(A[we]) : Bt(A[we]);
      if (Kl($e, Ae))
        $(
          $e,
          Ae,
          j,
          null,
          _,
          ee,
          de,
          fe,
          re
        );
      else
        break;
      ye--, we--;
    }
    if (ne > ye) {
      if (ne <= we) {
        const $e = we + 1, Ae = $e < Ve ? A[$e].el : ae;
        for (; ne <= we; )
          $(
            null,
            A[ne] = re ? ul(A[ne]) : Bt(A[ne]),
            j,
            Ae,
            _,
            ee,
            de,
            fe,
            re
          ), ne++;
      }
    } else if (ne > we)
      for (; ne <= ye; )
        Z(x[ne], _, ee, !0), ne++;
    else {
      const $e = ne, Ae = ne, Fe = /* @__PURE__ */ new Map();
      for (ne = Ae; ne <= we; ne++) {
        const Re = A[ne] = re ? ul(A[ne]) : Bt(A[ne]);
        Re.key != null && Fe.set(Re.key, ne);
      }
      let Ee, st = 0;
      const Q = we - Ae + 1;
      let K = !1, O = 0;
      const xe = new Array(Q);
      for (ne = 0; ne < Q; ne++) xe[ne] = 0;
      for (ne = $e; ne <= ye; ne++) {
        const Re = x[ne];
        if (st >= Q) {
          Z(Re, _, ee, !0);
          continue;
        }
        let tt;
        if (Re.key != null)
          tt = Fe.get(Re.key);
        else
          for (Ee = Ae; Ee <= we; Ee++)
            if (xe[Ee - Ae] === 0 && Kl(Re, A[Ee])) {
              tt = Ee;
              break;
            }
        tt === void 0 ? Z(Re, _, ee, !0) : (xe[tt - Ae] = ne + 1, tt >= O ? O = tt : K = !0, $(
          Re,
          A[tt],
          j,
          null,
          _,
          ee,
          de,
          fe,
          re
        ), st++);
      }
      const ut = K ? or(xe) : El;
      for (Ee = ut.length - 1, ne = Q - 1; ne >= 0; ne--) {
        const Re = Ae + ne, tt = A[Re], E = A[Re + 1], F = Re + 1 < Ve ? (
          // #13559, fallback to el placeholder for unresolved async component
          E.el || E.placeholder
        ) : ae;
        xe[ne] === 0 ? $(
          null,
          tt,
          j,
          F,
          _,
          ee,
          de,
          fe,
          re
        ) : K && (Ee < 0 || ne !== ut[Ee] ? k(tt, j, F, 2) : Ee--);
      }
    }
  }, k = (x, A, j, ae, _ = null) => {
    const { el: ee, type: de, transition: fe, children: re, shapeFlag: ne } = x;
    if (ne & 6) {
      k(x.component.subTree, A, j, ae);
      return;
    }
    if (ne & 128) {
      x.suspense.move(A, j, ae);
      return;
    }
    if (ne & 64) {
      de.move(x, A, j, Y);
      return;
    }
    if (de === q) {
      a(ee, A, j);
      for (let ye = 0; ye < re.length; ye++)
        k(re[ye], A, j, ae);
      a(x.anchor, A, j);
      return;
    }
    if (de === Va) {
      R(x, A, j);
      return;
    }
    if (ae !== 2 && ne & 1 && fe)
      if (ae === 0)
        fe.beforeEnter(ee), a(ee, A, j), Ct(() => fe.enter(ee), _);
      else {
        const { leave: ye, delayLeave: we, afterLeave: $e } = fe, Ae = () => {
          x.ctx.isUnmounted ? n(ee) : a(ee, A, j);
        }, Fe = () => {
          ee._isLeaving && ee[Ou](
            !0
            /* cancelled */
          ), ye(ee, () => {
            Ae(), $e && $e();
          });
        };
        we ? we(ee, Ae, Fe) : Fe();
      }
    else
      a(ee, A, j);
  }, Z = (x, A, j, ae = !1, _ = !1) => {
    const {
      type: ee,
      props: de,
      ref: fe,
      children: re,
      dynamicChildren: ne,
      shapeFlag: Ve,
      patchFlag: ye,
      dirs: we,
      cacheIndex: $e
    } = x;
    if (ye === -2 && (_ = !1), fe != null && (tl(), _l(fe, null, j, x, !0), ll()), $e != null && (A.renderCache[$e] = void 0), Ve & 256) {
      A.ctx.deactivate(x);
      return;
    }
    const Ae = Ve & 1 && we, Fe = !Nl(x);
    let Ee;
    if (Fe && (Ee = de && de.onVnodeBeforeUnmount) && Lt(Ee, A, x), Ve & 6)
      Ue(x.component, j, ae);
    else {
      if (Ve & 128) {
        x.suspense.unmount(j, ae);
        return;
      }
      Ae && hl(x, null, A, "beforeUnmount"), Ve & 64 ? x.type.remove(
        x,
        A,
        j,
        Y,
        ae
      ) : ne && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !ne.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (ee !== q || ye > 0 && ye & 64) ? Pe(
        ne,
        A,
        j,
        !1,
        !0
      ) : (ee === q && ye & 384 || !_ && Ve & 16) && Pe(re, A, j), ae && De(x);
    }
    (Fe && (Ee = de && de.onVnodeUnmounted) || Ae) && Ct(() => {
      Ee && Lt(Ee, A, x), Ae && hl(x, null, A, "unmounted");
    }, j);
  }, De = (x) => {
    const { type: A, el: j, anchor: ae, transition: _ } = x;
    if (A === q) {
      He(j, ae);
      return;
    }
    if (A === Va) {
      V(x);
      return;
    }
    const ee = () => {
      n(j), _ && !_.persisted && _.afterLeave && _.afterLeave();
    };
    if (x.shapeFlag & 1 && _ && !_.persisted) {
      const { leave: de, delayLeave: fe } = _, re = () => de(j, ee);
      fe ? fe(x.el, ee, re) : re();
    } else
      ee();
  }, He = (x, A) => {
    let j;
    for (; x !== A; )
      j = p(x), n(x), x = j;
    n(A);
  }, Ue = (x, A, j) => {
    const { bum: ae, scope: _, job: ee, subTree: de, um: fe, m: re, a: ne } = x;
    Ei(re), Ei(ne), ae && $a(ae), _.stop(), ee && (ee.flags |= 8, Z(de, x, A, j)), fe && Ct(fe, A), Ct(() => {
      x.isUnmounted = !0;
    }, A);
  }, Pe = (x, A, j, ae = !1, _ = !1, ee = 0) => {
    for (let de = ee; de < x.length; de++)
      Z(x[de], A, j, ae, _);
  }, We = (x) => {
    if (x.shapeFlag & 6)
      return We(x.component.subTree);
    if (x.shapeFlag & 128)
      return x.suspense.next();
    const A = p(x.anchor || x.el), j = A && A[zs];
    return j ? p(j) : A;
  };
  let et = !1;
  const he = (x, A, j) => {
    x == null ? A._vnode && Z(A._vnode, null, null, !0) : $(
      A._vnode || null,
      x,
      A,
      null,
      null,
      null,
      j
    ), A._vnode = x, et || (et = !0, Ci(), Ls(), et = !1);
  }, Y = {
    p: $,
    um: Z,
    m: k,
    r: De,
    mt: L,
    mc: D,
    pc: S,
    pbc: ce,
    n: We,
    o: e
  };
  return {
    render: he,
    hydrate: void 0,
    createApp: Yu(he)
  };
}
function pn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function pl({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function sr(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function oi(e, t, l = !1) {
  const a = e.children, n = t.children;
  if (Te(a) && Te(n))
    for (let i = 0; i < a.length; i++) {
      const s = a[i];
      let o = n[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = n[i] = ul(n[i]), o.el = s.el), !l && o.patchFlag !== -2 && oi(s, o)), o.type === sn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === al && !o.el && (o.el = s.el);
    }
}
function or(e) {
  const t = e.slice(), l = [0];
  let a, n, i, s, o;
  const c = e.length;
  for (a = 0; a < c; a++) {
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
function mo(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : mo(t);
}
function Ei(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const ur = Symbol.for("v-scx"), rr = () => xa(ur);
function dr(e, t) {
  return ui(
    e,
    null,
    { flush: "sync" }
  );
}
function Ke(e, t, l) {
  return ui(e, t, l);
}
function ui(e, t, l = Ge) {
  const { immediate: a, deep: n, flush: i, once: s } = l, o = pt({}, l), c = t && a || !t && i !== "post";
  let r;
  if (ua) {
    if (i === "sync") {
      const g = rr();
      r = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!c) {
      const g = () => {
      };
      return g.stop = zt, g.resume = zt, g.pause = zt, g;
    }
  }
  const d = kt;
  o.call = (g, y, $) => Wt(g, d, y, $);
  let h = !1;
  i === "post" ? o.scheduler = (g) => {
    Ct(g, d && d.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (g, y) => {
    y ? g() : li(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, d && (g.id = d.uid, g.i = d));
  };
  const p = Vu(e, t, o);
  return ua && (r ? r.push(p) : c && p()), p;
}
function cr(e, t, l) {
  const a = this.proxy, n = ot(e) ? e.includes(".") ? ho(a, e) : () => a[e] : e.bind(a, a);
  let i;
  Me(t) ? i = t : (i = t.handler, l = t);
  const s = va(this), o = ui(n, i.bind(a), l);
  return s(), o;
}
function ho(e, t) {
  const l = t.split(".");
  return () => {
    let a = e;
    for (let n = 0; n < l.length && a; n++)
      a = a[l[n]];
    return a;
  };
}
function yt(e, t, l = Ge) {
  const a = di(), n = Ot(t), i = il(t), s = po(e, n), o = Cu((c, r) => {
    let d, h = Ge, p;
    return dr(() => {
      const g = e[n];
      Pt(d, g) && (d = g, r());
    }), {
      get() {
        return c(), l.get ? l.get(d) : d;
      },
      set(g) {
        const y = l.set ? l.set(g) : g;
        if (!Pt(y, d) && !(h !== Ge && Pt(g, h)))
          return;
        const $ = a.vnode.props;
        $ && // check if parent has passed v-model
        (t in $ || n in $ || i in $) && (`onUpdate:${t}` in $ || `onUpdate:${n}` in $ || `onUpdate:${i}` in $) || (d = g, r()), a.emit(`update:${t}`, y), Pt(g, y) && Pt(g, h) && !Pt(y, p) && r(), h = g, p = y;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let c = 0;
    return {
      next() {
        return c < 2 ? { value: c++ ? s || Ge : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const po = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ot(t)}Modifiers`] || e[`${il(t)}Modifiers`];
function fr(e, t, ...l) {
  if (e.isUnmounted) return;
  const a = e.vnode.props || Ge;
  let n = l;
  const i = t.startsWith("update:"), s = i && po(a, t.slice(7));
  s && (s.trim && (n = l.map((d) => ot(d) ? d.trim() : d)), s.number && (n = l.map(Ua)));
  let o, c = a[o = dn(t)] || // also try camelCase event handler (#2249)
  a[o = dn(Ot(t))];
  !c && i && (c = a[o = dn(il(t))]), c && Wt(
    c,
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
    e.emitted[o] = !0, Wt(
      r,
      e,
      6,
      n
    );
  }
}
const vr = /* @__PURE__ */ new WeakMap();
function yo(e, t, l = !1) {
  const a = l ? vr : t.emitsCache, n = a.get(e);
  if (n !== void 0)
    return n;
  const i = e.emits;
  let s = {}, o = !1;
  if (!Me(e)) {
    const c = (r) => {
      const d = yo(r, t, !0);
      d && (o = !0, pt(s, d));
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !i && !o ? (_e(e) && a.set(e, null), null) : (Te(i) ? i.forEach((c) => s[c] = null) : pt(s, i), _e(e) && a.set(e, s), s);
}
function nn(e, t) {
  return !e || !Ya(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ye(e, t[0].toLowerCase() + t.slice(1)) || Ye(e, il(t)) || Ye(e, t));
}
function Oi(e) {
  const {
    type: t,
    vnode: l,
    proxy: a,
    withProxy: n,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: c,
    render: r,
    renderCache: d,
    props: h,
    data: p,
    setupState: g,
    ctx: y,
    inheritAttrs: $
  } = e, C = Ra(e);
  let b, U;
  try {
    if (l.shapeFlag & 4) {
      const V = n || a, B = V;
      b = Bt(
        r.call(
          B,
          V,
          d,
          h,
          g,
          p,
          y
        )
      ), U = o;
    } else {
      const V = t;
      b = Bt(
        V.length > 1 ? V(
          h,
          { attrs: o, slots: s, emit: c }
        ) : V(
          h,
          null
        )
      ), U = t.props ? o : mr(o);
    }
  } catch (V) {
    ta.length = 0, ln(V, e, 1), b = M(al);
  }
  let R = b;
  if (U && $ !== !1) {
    const V = Object.keys(U), { shapeFlag: B } = R;
    V.length && B & 7 && (i && V.some(Wn) && (U = hr(
      U,
      i
    )), R = Dl(R, U, !1, !0));
  }
  return l.dirs && (R = Dl(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(l.dirs) : l.dirs), l.transition && ai(R, l.transition), b = R, Ra(C), b;
}
const mr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Ya(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, hr = (e, t) => {
  const l = {};
  for (const a in e)
    (!Wn(a) || !(a.slice(9) in t)) && (l[a] = e[a]);
  return l;
};
function pr(e, t, l) {
  const { props: a, children: n, component: i } = e, { props: s, children: o, patchFlag: c } = t, r = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return a ? Ri(a, s, r) : !!s;
    if (c & 8) {
      const d = t.dynamicProps;
      for (let h = 0; h < d.length; h++) {
        const p = d[h];
        if (s[p] !== a[p] && !nn(r, p))
          return !0;
      }
    }
  } else
    return (n || o) && (!o || !o.$stable) ? !0 : a === s ? !1 : a ? s ? Ri(a, s, r) : !0 : !!s;
  return !1;
}
function Ri(e, t, l) {
  const a = Object.keys(t);
  if (a.length !== Object.keys(e).length)
    return !0;
  for (let n = 0; n < a.length; n++) {
    const i = a[n];
    if (t[i] !== e[i] && !nn(l, i))
      return !0;
  }
  return !1;
}
function yr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const a = t.subTree;
    if (a.suspense && a.suspense.activeBranch === e && (a.el = e.el), a === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const go = (e) => e.__isSuspense;
function gr(e, t) {
  t && t.pendingBranch ? Te(e) ? t.effects.push(...e) : t.effects.push(e) : Tu(e);
}
const q = Symbol.for("v-fgt"), sn = Symbol.for("v-txt"), al = Symbol.for("v-cmt"), Va = Symbol.for("v-stc"), ta = [];
let Et = null;
function u(e = !1) {
  ta.push(Et = e ? null : []);
}
function br() {
  ta.pop(), Et = ta[ta.length - 1] || null;
}
let sa = 1;
function qa(e, t = !1) {
  sa += e, e < 0 && Et && t && (Et.hasOnce = !0);
}
function bo(e) {
  return e.dynamicChildren = sa > 0 ? Et || El : null, br(), sa > 0 && Et && Et.push(e), e;
}
function m(e, t, l, a, n, i) {
  return bo(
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
function ve(e, t, l, a, n) {
  return bo(
    M(
      e,
      t,
      l,
      a,
      n,
      !0
    )
  );
}
function oa(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Kl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const ko = ({ key: e }) => e ?? null, Ia = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? ot(e) || ht(e) || Me(e) ? { i: mt, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, a = 0, n = null, i = e === q ? 0 : 1, s = !1, o = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && ko(t),
    ref: t && Ia(t),
    scopeId: Bs,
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
    ctx: mt
  };
  return o ? (ri(c, l), i & 128 && e.normalize(c)) : l && (c.shapeFlag |= ot(l) ? 8 : 16), sa > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  Et && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Et.push(c), c;
}
const M = kr;
function kr(e, t = null, l = null, a = 0, n = null, i = !1) {
  if ((!e || e === Zs) && (e = al), oa(e)) {
    const o = Dl(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && ri(o, l), sa > 0 && !i && Et && (o.shapeFlag & 6 ? Et[Et.indexOf(e)] = o : Et.push(o)), o.patchFlag = -2, o;
  }
  if (Ar(e) && (e = e.__vccOpts), t) {
    t = wr(t);
    let { class: o, style: c } = t;
    o && !ot(o) && (t.class = it(o)), _e(c) && (ti(c) && !Te(c) && (c = pt({}, c)), t.style = wl(c));
  }
  const s = ot(e) ? 1 : go(e) ? 128 : Uu(e) ? 64 : _e(e) ? 4 : Me(e) ? 2 : 0;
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
function wr(e) {
  return e ? ti(e) || oo(e) ? pt({}, e) : e : null;
}
function Dl(e, t, l = !1, a = !1) {
  const { props: n, ref: i, patchFlag: s, children: o, transition: c } = e, r = t ? rl(n || {}, t) : n, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: r,
    key: r && ko(r),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? Te(i) ? i.concat(Ia(t)) : [i, Ia(t)] : Ia(t)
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
    patchFlag: t && e.type !== q ? s === -1 ? 16 : s | 16 : s,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Dl(e.ssContent),
    ssFallback: e.ssFallback && Dl(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return c && a && ai(
    d,
    c.clone(d)
  ), d;
}
function W(e = " ", t = 0) {
  return M(sn, null, e, t);
}
function Cr(e, t) {
  const l = M(Va, null, e);
  return l.staticCount = t, l;
}
function P(e = "", t = !1) {
  return t ? (u(), ve(al, null, e)) : M(al, null, e);
}
function Bt(e) {
  return e == null || typeof e == "boolean" ? M(al) : Te(e) ? M(
    q,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : oa(e) ? ul(e) : M(sn, null, String(e));
}
function ul(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Dl(e);
}
function ri(e, t) {
  let l = 0;
  const { shapeFlag: a } = e;
  if (t == null)
    t = null;
  else if (Te(t))
    l = 16;
  else if (typeof t == "object")
    if (a & 65) {
      const n = t.default;
      n && (n._c && (n._d = !1), ri(e, n()), n._c && (n._d = !0));
      return;
    } else {
      l = 32;
      const n = t._;
      !n && !oo(t) ? t._ctx = mt : n === 3 && mt && (mt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Me(t) ? (t = { default: t, _ctx: mt }, l = 32) : (t = String(t), a & 64 ? (l = 16, t = [W(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function rl(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const a = e[l];
    for (const n in a)
      if (n === "class")
        t.class !== a.class && (t.class = it([t.class, a.class]));
      else if (n === "style")
        t.style = wl([t.style, a.style]);
      else if (Ya(n)) {
        const i = t[n], s = a[n];
        s && i !== s && !(Te(i) && i.includes(s)) && (t[n] = i ? [].concat(i, s) : s);
      } else n !== "" && (t[n] = a[n]);
  }
  return t;
}
function Lt(e, t, l, a = null) {
  Wt(e, t, 7, [
    l,
    a
  ]);
}
const $r = no();
let Sr = 0;
function xr(e, t, l) {
  const a = e.type, n = (t ? t.appContext : e.appContext) || $r, i = {
    uid: Sr++,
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
    scope: new Qo(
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
    propsOptions: ro(a, n),
    emitsOptions: yo(a, n),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ge,
    // inheritAttrs
    inheritAttrs: a.inheritAttrs,
    // state
    ctx: Ge,
    data: Ge,
    props: Ge,
    attrs: Ge,
    slots: Ge,
    refs: Ge,
    setupState: Ge,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = fr.bind(null, i), e.ce && e.ce(i), i;
}
let kt = null;
const di = () => kt || mt;
let Da, Rn;
{
  const e = _a(), t = (l, a) => {
    let n;
    return (n = e[l]) || (n = e[l] = []), n.push(a), (i) => {
      n.length > 1 ? n.forEach((s) => s(i)) : n[0](i);
    };
  };
  Da = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => kt = l
  ), Rn = t(
    "__VUE_SSR_SETTERS__",
    (l) => ua = l
  );
}
const va = (e) => {
  const t = kt;
  return Da(e), e.scope.on(), () => {
    e.scope.off(), Da(t);
  };
}, Mi = () => {
  kt && kt.scope.off(), Da(null);
};
function wo(e) {
  return e.vnode.shapeFlag & 4;
}
let ua = !1;
function Vr(e, t = !1, l = !1) {
  t && Rn(t);
  const { props: a, children: n } = e.vnode, i = wo(e);
  Zu(e, a, i, t), lr(e, n, l || t);
  const s = i ? Ir(e, t) : void 0;
  return t && Rn(!1), s;
}
function Ir(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, zu);
  const { setup: a } = l;
  if (a) {
    tl();
    const n = e.setupContext = a.length > 1 ? Tr(e) : null, i = va(e), s = ca(
      a,
      e,
      0,
      [
        e.props,
        n
      ]
    ), o = hs(s);
    if (ll(), i(), (o || e.sp) && !Nl(e) && Ks(e), o) {
      if (s.then(Mi, Mi), t)
        return s.then((c) => {
          Ni(e, c);
        }).catch((c) => {
          ln(c, e, 0);
        });
      e.asyncDep = s;
    } else
      Ni(e, s);
  } else
    Co(e);
}
function Ni(e, t, l) {
  Me(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : _e(t) && (e.setupState = js(t)), Co(e);
}
function Co(e, t, l) {
  const a = e.type;
  e.render || (e.render = a.render || zt);
  {
    const n = va(e);
    tl();
    try {
      Hu(e);
    } finally {
      ll(), n();
    }
  }
}
const Pr = {
  get(e, t) {
    return bt(e, "get", ""), e[t];
  }
};
function Tr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, Pr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function on(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(js(gu(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in ea)
        return ea[l](e);
    },
    has(t, l) {
      return l in t || l in ea;
    }
  })) : e.proxy;
}
function Ur(e, t = !0) {
  return Me(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ar(e) {
  return Me(e) && "__vccOpts" in e;
}
const te = (e, t) => Su(e, t, ua);
function pe(e, t, l) {
  try {
    qa(-1);
    const a = arguments.length;
    return a === 2 ? _e(t) && !Te(t) ? oa(t) ? M(e, null, [t]) : M(e, t) : M(e, null, t) : (a > 3 ? l = Array.prototype.slice.call(arguments, 2) : a === 3 && oa(l) && (l = [l]), M(e, t, l));
  } finally {
    qa(1);
  }
}
const Er = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Mn;
const ji = typeof window < "u" && window.trustedTypes;
if (ji)
  try {
    Mn = /* @__PURE__ */ ji.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const $o = Mn ? (e) => Mn.createHTML(e) : (e) => e, Or = "http://www.w3.org/2000/svg", Rr = "http://www.w3.org/1998/Math/MathML", Qt = typeof document < "u" ? document : null, qi = Qt && /* @__PURE__ */ Qt.createElement("template"), Mr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, a) => {
    const n = t === "svg" ? Qt.createElementNS(Or, e) : t === "mathml" ? Qt.createElementNS(Rr, e) : l ? Qt.createElement(e, { is: l }) : Qt.createElement(e);
    return e === "select" && a && a.multiple != null && n.setAttribute("multiple", a.multiple), n;
  },
  createText: (e) => Qt.createTextNode(e),
  createComment: (e) => Qt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Qt.querySelector(e),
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
      qi.innerHTML = $o(
        a === "svg" ? `<svg>${e}</svg>` : a === "mathml" ? `<math>${e}</math>` : e
      );
      const o = qi.content;
      if (a === "svg" || a === "mathml") {
        const c = o.firstChild;
        for (; c.firstChild; )
          o.appendChild(c.firstChild);
        o.removeChild(c);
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
}, Nr = Symbol("_vtc");
function jr(e, t, l) {
  const a = e[Nr];
  a && (t = (t ? [t, ...a] : [...a]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const La = Symbol("_vod"), So = Symbol("_vsh"), $l = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[La] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : Jl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: a }) {
    !t != !l && (a ? t ? (a.beforeEnter(e), Jl(e, !0), a.enter(e)) : a.leave(e, () => {
      Jl(e, !1);
    }) : Jl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Jl(e, t);
  }
};
function Jl(e, t) {
  e.style.display = t ? e[La] : "none", e[So] = !t;
}
const qr = Symbol(""), Dr = /(?:^|;)\s*display\s*:/;
function Lr(e, t, l) {
  const a = e.style, n = ot(l);
  let i = !1;
  if (l && !n) {
    if (t)
      if (ot(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && Pa(a, o, "");
        }
      else
        for (const s in t)
          l[s] == null && Pa(a, s, "");
    for (const s in l)
      s === "display" && (i = !0), Pa(a, s, l[s]);
  } else if (n) {
    if (t !== l) {
      const s = a[qr];
      s && (l += ";" + s), a.cssText = l, i = Dr.test(l);
    }
  } else t && e.removeAttribute("style");
  La in e && (e[La] = i ? a.display : "", e[So] && (a.display = "none"));
}
const Di = /\s*!important$/;
function Pa(e, t, l) {
  if (Te(l))
    l.forEach((a) => Pa(e, t, a));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const a = Fr(e, t);
    Di.test(l) ? e.setProperty(
      il(a),
      l.replace(Di, ""),
      "important"
    ) : e[a] = l;
  }
}
const Li = ["Webkit", "Moz", "ms"], yn = {};
function Fr(e, t) {
  const l = yn[t];
  if (l)
    return l;
  let a = Ot(t);
  if (a !== "filter" && a in e)
    return yn[t] = a;
  a = Za(a);
  for (let n = 0; n < Li.length; n++) {
    const i = Li[n] + a;
    if (i in e)
      return yn[t] = i;
  }
  return t;
}
const Fi = "http://www.w3.org/1999/xlink";
function Bi(e, t, l, a, n, i = Xo(t)) {
  a && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(Fi, t.slice(6, t.length)) : e.setAttributeNS(Fi, t, l) : l == null || i && !bs(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Dt(l) ? String(l) : l
  );
}
function zi(e, t, l, a, n) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? $o(l) : l);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, c = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (o !== c || !("_value" in e)) && (e.value = c), l == null && e.removeAttribute(t), e._value = l;
    return;
  }
  let s = !1;
  if (l === "" || l == null) {
    const o = typeof e[t];
    o === "boolean" ? l = bs(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(n || t);
}
function el(e, t, l, a) {
  e.addEventListener(t, l, a);
}
function Br(e, t, l, a) {
  e.removeEventListener(t, l, a);
}
const Hi = Symbol("_vei");
function zr(e, t, l, a, n = null) {
  const i = e[Hi] || (e[Hi] = {}), s = i[t];
  if (a && s)
    s.value = a;
  else {
    const [o, c] = Hr(t);
    if (a) {
      const r = i[t] = Jr(
        a,
        n
      );
      el(e, o, r, c);
    } else s && (Br(e, o, s, c), i[t] = void 0);
  }
}
const Wi = /(?:Once|Passive|Capture)$/;
function Hr(e) {
  let t;
  if (Wi.test(e)) {
    t = {};
    let a;
    for (; a = e.match(Wi); )
      e = e.slice(0, e.length - a[0].length), t[a[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : il(e.slice(2)), t];
}
let gn = 0;
const Wr = /* @__PURE__ */ Promise.resolve(), Kr = () => gn || (Wr.then(() => gn = 0), gn = Date.now());
function Jr(e, t) {
  const l = (a) => {
    if (!a._vts)
      a._vts = Date.now();
    else if (a._vts <= l.attached)
      return;
    Wt(
      Gr(a, l.value),
      t,
      5,
      [a]
    );
  };
  return l.value = e, l.attached = Kr(), l;
}
function Gr(e, t) {
  if (Te(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (a) => (n) => !n._stopped && a && a(n)
    );
  } else
    return t;
}
const Ki = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Xr = (e, t, l, a, n, i) => {
  const s = n === "svg";
  t === "class" ? jr(e, a, s) : t === "style" ? Lr(e, l, a) : Ya(t) ? Wn(t) || zr(e, t, l, a, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Yr(e, t, a, s)) ? (zi(e, t, a), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Bi(e, t, a, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !ot(a)) ? zi(e, Ot(t), a, i, t) : (t === "true-value" ? e._trueValue = a : t === "false-value" && (e._falseValue = a), Bi(e, t, a, s));
};
function Yr(e, t, l, a) {
  if (a)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ki(t) && Me(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const n = e.tagName;
    if (n === "IMG" || n === "VIDEO" || n === "CANVAS" || n === "SOURCE")
      return !1;
  }
  return Ki(t) && ot(l) ? !1 : t in e;
}
const vl = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Te(t) ? (l) => $a(t, l) : t;
};
function Qr(e) {
  e.target.composing = !0;
}
function Ji(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Nt = Symbol("_assign"), Be = {
  created(e, { modifiers: { lazy: t, trim: l, number: a } }, n) {
    e[Nt] = vl(n);
    const i = a || n.props && n.props.type === "number";
    el(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = Ua(o)), e[Nt](o);
    }), l && el(e, "change", () => {
      e.value = e.value.trim();
    }), t || (el(e, "compositionstart", Qr), el(e, "compositionend", Ji), el(e, "change", Ji));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: a, trim: n, number: i } }, s) {
    if (e[Nt] = vl(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Ua(e.value) : e.value, c = t ?? "";
    o !== c && (document.activeElement === e && e.type !== "range" && (a && t === l || n && e.value.trim() === c) || (e.value = c));
  }
}, Fa = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[Nt] = vl(l), el(e, "change", () => {
      const a = e._modelValue, n = Ll(e), i = e.checked, s = e[Nt];
      if (Te(a)) {
        const o = Gn(a, n), c = o !== -1;
        if (i && !c)
          s(a.concat(n));
        else if (!i && c) {
          const r = [...a];
          r.splice(o, 1), s(r);
        }
      } else if (Bl(a)) {
        const o = new Set(a);
        i ? o.add(n) : o.delete(n), s(o);
      } else
        s(Vo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Gi,
  beforeUpdate(e, t, l) {
    e[Nt] = vl(l), Gi(e, t, l);
  }
};
function Gi(e, { value: t, oldValue: l }, a) {
  e._modelValue = t;
  let n;
  if (Te(t))
    n = Gn(t, a.props.value) > -1;
  else if (Bl(t))
    n = t.has(a.props.value);
  else {
    if (t === l) return;
    n = Sl(t, Vo(e, !0));
  }
  e.checked !== n && (e.checked = n);
}
const xo = {
  created(e, { value: t }, l) {
    e.checked = Sl(t, l.props.value), e[Nt] = vl(l), el(e, "change", () => {
      e[Nt](Ll(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, a) {
    e[Nt] = vl(a), t !== l && (e.checked = Sl(t, a.props.value));
  }
}, nt = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, a) {
    const n = Bl(t);
    el(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? Ua(Ll(s)) : Ll(s)
      );
      e[Nt](
        e.multiple ? n ? new Set(i) : i : i[0]
      ), e._assigning = !0, zl(() => {
        e._assigning = !1;
      });
    }), e[Nt] = vl(a);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Xi(e, t);
  },
  beforeUpdate(e, t, l) {
    e[Nt] = vl(l);
  },
  updated(e, { value: t }) {
    e._assigning || Xi(e, t);
  }
};
function Xi(e, t) {
  const l = e.multiple, a = Te(t);
  if (!(l && !a && !Bl(t))) {
    for (let n = 0, i = e.options.length; n < i; n++) {
      const s = e.options[n], o = Ll(s);
      if (l)
        if (a) {
          const c = typeof o;
          c === "string" || c === "number" ? s.selected = t.some((r) => String(r) === String(o)) : s.selected = Gn(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (Sl(Ll(s), t)) {
        e.selectedIndex !== n && (e.selectedIndex = n);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Ll(e) {
  return "_value" in e ? e._value : e.value;
}
function Vo(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const Io = {
  created(e, t, l) {
    ba(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    ba(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, a) {
    ba(e, t, l, a, "beforeUpdate");
  },
  updated(e, t, l, a) {
    ba(e, t, l, a, "updated");
  }
};
function Zr(e, t) {
  switch (e) {
    case "SELECT":
      return nt;
    case "TEXTAREA":
      return Be;
    default:
      switch (t) {
        case "checkbox":
          return Fa;
        case "radio":
          return xo;
        default:
          return Be;
      }
  }
}
function ba(e, t, l, a, n) {
  const s = Zr(
    e.tagName,
    l.props && l.props.type
  )[n];
  s && s(e, t, l, a);
}
const _r = ["ctrl", "shift", "alt", "meta"], ed = {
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
  exact: (e, t) => _r.some((l) => e[`${l}Key`] && !t.includes(l))
}, je = (e, t) => {
  const l = e._withMods || (e._withMods = {}), a = t.join(".");
  return l[a] || (l[a] = ((n, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = ed[t[s]];
      if (o && o(n, t)) return;
    }
    return e(n, ...i);
  }));
}, td = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, nl = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), a = t.join(".");
  return l[a] || (l[a] = ((n) => {
    if (!("key" in n))
      return;
    const i = il(n.key);
    if (t.some(
      (s) => s === i || td[s] === i
    ))
      return e(n);
  }));
}, ld = /* @__PURE__ */ pt({ patchProp: Xr }, Mr);
let Yi;
function ad() {
  return Yi || (Yi = nr(ld));
}
const ra = ((...e) => {
  const t = ad().createApp(...e), { mount: l } = t;
  return t.mount = (a) => {
    const n = id(a);
    if (!n) return;
    const i = t._component;
    !Me(i) && !i.render && !i.template && (i.template = n.innerHTML), n.nodeType === 1 && (n.textContent = "");
    const s = l(n, !1, nd(n));
    return n instanceof Element && (n.removeAttribute("v-cloak"), n.setAttribute("data-v-app", "")), s;
  }, t;
});
function nd(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function id(e) {
  return ot(e) ? document.querySelector(e) : e;
}
const sd = ["aria-labelledby"], od = { class: "between" }, ud = ["id"], Kt = {
  __name: "Overlay",
  props: /* @__PURE__ */ ft({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue"), l = T(), a = fa();
    let n;
    return ni(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Ke(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (n = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (u(), m("dialog", {
      ref_key: "el",
      ref: l,
      class: it(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": H(a),
      onClose: s[2] || (s[2] = (o) => {
        var c;
        t.value = !1, (c = H(n)) == null || c.focus();
      }),
      onClick: s[3] || (s[3] = je((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", od, [
          v("h2", { id: H(a) }, f(e.title), 9, ud),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = je((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = je(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        $t(i.$slots, "default")
      ])
    ], 42, sd));
  }
}, rd = {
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
  purchaseId: "فاکتور پرداخت‌شده",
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
}, Po = {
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
}, Qi = {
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
}, At = (e, t) => t(rd[e] || Po[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), dd = {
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
function cd(e, t, l, a, n, i) {
  var o, c;
  const s = [];
  for (const [r, d] of Object.entries(e.paths))
    if (!(r === "/admin/api/ticket-assignees" || r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") && t !== "order" || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(r)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !n && r.startsWith("/signing-keys/"))))
      for (const [h, p] of Object.entries(d)) {
        if (!a && h !== "get") continue;
        const g = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((B) => !B.startsWith("{")), y = g[0], $ = g.at(-1), C = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], b = l(
          dd[r] || (Qi[$] ? (["keys", "Preferences"].includes($) ? C + " " : "") + Qi[$] : g.length > 1 ? C + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[$] || $) : C) + " " + (Po[y] || { api: "فروشگاه", media: "رسانه" }[y] || y),
          h.toUpperCase() + " · " + g.join(" / ")
        ), U = ((o = p.requestBody) == null ? void 0 : o.content) || {};
        let R = Nn(e, ((c = U["application/json"]) == null ? void 0 : c.schema) || {});
        if (r === "/attributions/record" && t === "referral") {
          const { purchaseId: B, code: N } = R.properties;
          R = { type: "object", properties: { purchaseId: B, code: N }, required: ["purchaseId", "code"] };
        }
        const V = (p.parameters || []).filter(
          (B) => ["path", "query"].includes(B.in) && !(r === "/tickets/search" && B.name === "preview")
        );
        s.push({
          title: b,
          method: h,
          path: r,
          resource: y,
          params: V,
          schema: R,
          binary: !!p.requestBody && !U["application/json"],
          key: h + " " + r
        });
      }
  return s;
}
function Nn(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function Ba(e) {
  return Array.isArray(e) ? e.map(Ba) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, Ba(l)])
  ) : e;
}
async function Je(e, t = "get", l) {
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
const fd = ["title", "disabled"], vd = ["src"], md = { key: 0 }, hd = { class: "portrait-editor" }, pd = ["src"], yd = ["disabled"], gd = ["disabled"], bd = {
  key: 0,
  role: "alert"
}, kd = ["disabled"], bn = "/admin/api/me", wd = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = T(), l = T({}), a = T(!1), n = T(!1), i = T("");
    Tt(async () => {
      try {
        t.value = await Je(bn);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    });
    async function s(c) {
      const r = c.target.files[0];
      if (c.target.value = "", !r) return;
      n.value = !0, i.value = "";
      let d;
      try {
        if (r.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(r.type)) throw Error();
        d = await createImageBitmap(r);
        const h = document.createElement("canvas"), p = Math.min(d.width, d.height);
        h.width = h.height = 256;
        const g = h.getContext("2d");
        g.fillStyle = "#fff", g.fillRect(0, 0, 256, 256), g.drawImage(d, (d.width - p) / 2, (d.height - p) / 2, p, p, 0, 0, 256, 256), l.value.portrait = h.toDataURL("image/jpeg", 0.88).split(",")[1];
      } catch {
        i.value = e.t("تصویر معتبر تا ۸ مگابایت انتخاب کنید.", "Choose an image up to 8 MiB.");
      } finally {
        d == null || d.close(), n.value = !1;
      }
    }
    async function o() {
      if (!n.value) {
        n.value = !0;
        try {
          const c = { name: l.value.name.trim(), phone: l.value.phone.replace(/[۰-۹٠-٩]/g, (r) => r.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (c.portrait = l.value.portrait), await Je(bn, "put", c), t.value = await Je(bn), a.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          n.value = !1;
        }
      }
    }
    return (c, r) => {
      var d, h, p;
      return u(), m(q, null, [
        v("button", {
          class: "profile-button",
          title: i.value || e.t("نمایهٔ من", "My profile"),
          disabled: !t.value,
          onClick: r[0] || (r[0] = (g) => {
            l.value = { ...t.value }, i.value = "", a.value = !0;
          })
        }, [
          (d = t.value) != null && d.portrait ? (u(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, vd)) : P("", !0),
          v("span", null, [
            v("b", null, f(e.t("کاروانک", "Carvanak")), 1),
            v("small", null, f((h = t.value) == null ? void 0 : h.name), 1),
            (p = t.value) != null && p.phone ? (u(), m("bdi", md, f(t.value.phone), 1)) : P("", !0)
          ])
        ], 8, fd),
        M(Kt, {
          modelValue: a.value,
          "onUpdate:modelValue": r[5] || (r[5] = (g) => a.value = g),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: oe(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: je(o, ["prevent"])
            }, [
              v("div", hd, [
                l.value.portrait ? (u(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, pd)) : P("", !0),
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
                  onClick: r[1] || (r[1] = (g) => c.$refs.photoInput.click())
                }, f(e.t("انتخاب عکس", "Choose photo")), 9, yd),
                l.value.portrait ? (u(), m("button", {
                  key: 1,
                  type: "button",
                  disabled: n.value,
                  onClick: r[2] || (r[2] = (g) => l.value.portrait = "")
                }, f(e.t("حذف عکس", "Remove photo")), 9, gd)) : P("", !0)
              ]),
              v("label", null, [
                W(f(e.t("نام و نام خانوادگی", "Full name")), 1),
                be(v("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (g) => l.value.name = g),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [Be, l.value.name]
                ])
              ]),
              v("label", null, [
                W(f(e.t("شماره تماس", "Phone")), 1),
                be(v("input", {
                  "onUpdate:modelValue": r[4] || (r[4] = (g) => l.value.phone = g),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [Be, l.value.phone]
                ])
              ]),
              i.value ? (u(), m("p", bd, f(i.value), 1)) : P("", !0),
              v("button", { disabled: n.value }, f(e.t("ذخیره", "Save")), 9, kd)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function Rt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Cd = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function $d(e, t, l, a) {
  const n = [...e.querySelectorAll("a")], i = [], s = new Set(n.filter((p) => p.hash !== "#overview"));
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem(a) || "{}") || {};
  } catch {
  }
  function c() {
    try {
      localStorage.setItem(a, JSON.stringify(o));
    } catch {
    }
  }
  const r = () => {
    var g, y;
    const p = Rt(t.value);
    for (const $ of n) $.hidden = !Rt($.textContent + " " + $.hash + ($.hash === "#support" ? " تیکت" : "") + " " + (((y = (g = $.closest("details")) == null ? void 0 : g.querySelector("summary")) == null ? void 0 : y.textContent) || "")).includes(p);
    for (const $ of i)
      $.hidden = !$.querySelector("a:not([hidden])"), $.open = p ? !$.hidden : !!o[$.dataset.group] || !!$.querySelector("[aria-current]");
    d.textContent = n.some(($) => !$.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [p, g, y] of [...Cd, ["سایر", "Other", ""]]) {
    const $ = [...s].filter((B) => !y || y.split(" ").includes(B.hash.slice(1)));
    if (!$.length) continue;
    const C = document.createElement("details"), b = document.createElement("summary");
    C.dataset.group = g, b.textContent = l(p, g);
    const U = document.createElement("small");
    U.className = "nav-count", U.textContent = $.length.toLocaleString(document.documentElement.lang), b.append(U), C.append(b);
    const R = /* @__PURE__ */ new Map(), V = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const B of $) {
      const N = B.dataset.module || "";
      if (g === "Locations" || !V[N] || $.filter((J) => J.dataset.module === N).length < 2) {
        C.append(B);
        continue;
      }
      if (!R.has(N)) {
        const J = document.createElement("details"), D = document.createElement("summary");
        J.dataset.group = g + "-" + N;
        const se = document.createElement("span");
        se.textContent = V[N], se.className = "branch-title", D.append(se), J.append(D), C.append(J), R.set(N, J), i.push(J), J.open = o[J.dataset.group] ?? !0, o[J.dataset.group] = J.open, D.addEventListener("click", () => {
          t.value || (o[J.dataset.group] = !J.open, c());
        });
      }
      R.get(N).append(B);
    }
    for (const B of $) s.delete(B);
    C.open = o[g] ?? i.length === 0, o[g] = C.open, b.addEventListener("click", () => {
      Rt(t.value) || (o[g] = !C.open, c());
    }), i.push(C), e.append(C);
  }
  const d = document.createElement("span");
  d.className = "search-empty", d.setAttribute("role", "status"), e.append(d);
  const h = () => {
    t.value = "", r();
  };
  t.addEventListener("input", r), t.addEventListener("keydown", (p) => {
    var g;
    p.isComposing || (p.key === "Escape" && h(), p.key === "Enter" && ((g = e.querySelector("a:not([hidden])")) == null || g.click()));
  });
  for (const p of n) p.addEventListener("click", h);
  return function(g) {
    var y;
    for (const $ of n)
      if ($.hash === g) {
        $.setAttribute("aria-current", "page");
        const C = $.closest("details");
        if (C) {
          C.open = !0;
          const b = (y = C.parentElement) == null ? void 0 : y.closest("details");
          b && (b.open = !0);
        }
        e.clientHeight && (e.scrollTop += $.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else $.removeAttribute("aria-current");
  };
}
const Sd = ["for"], xd = { class: "ck-entry" }, Vd = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Id = ["disabled"], Pd = ["aria-label", "disabled"], Td = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Ud = ["role", "aria-label"], Ad = { key: 0 }, Ed = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], Od = { "aria-hidden": "true" }, Rd = {
  key: 0,
  role: "status"
}, Md = {
  key: 0,
  class: "ck-chips"
}, Nd = ["disabled", "aria-label", "onClick"], jd = {
  key: 1,
  "aria-live": "polite"
}, Ht = {
  __name: "ComboBox",
  props: /* @__PURE__ */ ft({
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
  emits: /* @__PURE__ */ ft(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, a = yt(e, "modelValue"), n = t, i = fa(), s = T(), o = T(), c = T(!1), r = T(""), d = T(-1), h = te(
      () => l.multiple ? a.value ?? [] : a.value == null ? [] : [a.value]
    ), p = te(
      () => l.options.map(
        (G) => typeof G == "string" ? { value: G, label: G } : G
      )
    ), g = te(
      () => new Map(p.value.map((G) => [G.value, G.label]))
    ), y = te(
      () => p.value.map((G) => {
        const z = l.grouped ? G.group || "سایر" : "";
        return {
          item: G,
          key: z,
          term: Rt(G.label + " " + z + " " + (G.keywords || ""))
        };
      })
    ), $ = te(() => {
      const G = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const z = Rt(r.value);
      for (const { item: ie, key: ke, term: X } of y.value)
        X.includes(z) && (G.has(ke) || G.set(ke, []), G.get(ke).push(ie));
      let L = 0;
      return Array.from(G, ([ie, ke]) => ({
        name: ie,
        rows: ke.map((X) => ({ ...X, index: L++ }))
      }));
    }), C = te(() => $.value.flatMap((G) => G.rows)), b = (G) => h.value.includes(G.value), U = (G) => G.disabled || !b(G) && l.multiple && l.max != null && h.value.length >= l.max, R = te(() => C.value.filter((G) => !U(G)));
    function V(G) {
      d.value = G, zl(
        () => {
          var z, L;
          return (L = (z = s.value) == null ? void 0 : z.querySelector('[data-active="true"]')) == null ? void 0 : L.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function B() {
      var G;
      V(((G = R.value.find(b) || R.value[0]) == null ? void 0 : G.index) ?? -1);
    }
    Ke(R, () => {
      c.value && B();
    }), Ke(r, (G) => n("search", G)), Ke(
      () => l.disabled,
      (G) => {
        G && J();
      }
    );
    function N() {
      l.disabled || c.value || (c.value = !0, B());
    }
    function J() {
      c.value = !1, r.value = "", d.value = -1;
    }
    function D(G) {
      a.value = h.value.filter((z) => z !== G), o.value.focus();
    }
    function se(G) {
      !G || U(G) || (l.multiple ? (b(G) ? D(G.value) : a.value = [...h.value, G.value], r.value = "") : (a.value = G.value, J()), o.value.focus());
    }
    function ce(G) {
      if (G.isComposing) return;
      if (G.key === "Backspace" && l.multiple && !r.value && h.value.length) {
        G.preventDefault(), D(h.value.at(-1));
        return;
      }
      if (G.key === "Escape" && c.value) {
        G.preventDefault(), G.stopPropagation(), J();
        return;
      }
      if (G.key === "Tab") {
        J();
        return;
      }
      if (G.key === "Enter" || !l.searchable && G.key === " ") {
        G.preventDefault(), c.value ? se(C.value[d.value]) : N();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(G.key) || l.searchable && ["Home", "End"].includes(G.key) && r.value)
        return;
      G.preventDefault();
      const z = R.value, L = c.value;
      if (N(), !z.length) return;
      const ie = z.findIndex((X) => X.index === d.value), ke = G.key === "Home" ? 0 : G.key === "End" ? z.length - 1 : L ? (ie + (G.key === "ArrowDown" ? 1 : -1) + z.length) % z.length : G.key === "ArrowUp" ? z.length - 1 : Math.max(ie, 0);
      V(z[ke].index);
    }
    function ge(G) {
      var z;
      !s.value.contains(G.target) && !((z = s.value.closest("dialog")) != null && z.contains(G.target)) && J();
    }
    return Tt(() => document.addEventListener("pointerdown", ge)), Gt(() => document.removeEventListener("pointerdown", ge)), (G, z) => (u(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: z[5] || (z[5] = (L) => {
        s.value.contains(L.relatedTarget) || J();
      })
    }, [
      v("label", { for: H(i) }, f(e.label), 9, Sd),
      v("div", xd, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((L) => L != null && L !== ""),
          id: H(i),
          "aria-expanded": c.value,
          "aria-controls": H(i) + "-list",
          "aria-activedescendant": c.value && d.value >= 0 ? H(i) + "-opt" + d.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: c.value && e.searchable ? r.value : e.multiple ? "" : g.value.get(a.value) ?? a.value ?? "",
          placeholder: c.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ce,
          onClick: N,
          onInput: z[0] || (z[0] = (L) => {
            N(), r.value = L.target.value;
          })
        }, null, 40, Vd),
        e.clearable && h.value.length ? (u(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: z[1] || (z[1] = (L) => {
            a.value = e.multiple ? [] : null, J(), o.value.focus();
          })
        }, " × ", 8, Id)) : P("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": c.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: z[2] || (z[2] = je(() => {
          }, ["prevent"])),
          onClick: z[3] || (z[3] = (L) => {
            o.value.focus(), c.value ? J() : N();
          })
        }, [...z[6] || (z[6] = [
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
        ])], 40, Pd)
      ]),
      be(v("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: H(i) + "-list",
        onMousedown: z[4] || (z[4] = je(() => {
        }, ["prevent"]))
      }, [
        (u(!0), m(q, null, ue($.value, (L) => (u(), m("div", {
          key: L.name,
          role: L.name ? "group" : void 0,
          "aria-label": L.name || void 0
        }, [
          L.name ? (u(), m("strong", Ad, f(L.name), 1)) : P("", !0),
          (u(!0), m(q, null, ue(L.rows, (ie) => (u(), m("div", {
            key: ie.value,
            "data-value": ie.value,
            role: "option",
            id: H(i) + "-opt" + ie.index,
            "aria-selected": b(ie),
            "aria-disabled": !!U(ie),
            "data-active": d.value === ie.index,
            onClick: (ke) => se(ie)
          }, [
            W(f(ie.label), 1),
            v("span", Od, f(b(ie) ? "✓" : ""), 1)
          ], 8, Ed))), 128))
        ], 8, Ud))), 128)),
        C.value.length ? P("", !0) : (u(), m("p", Rd, f(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Td), [
        [$l, c.value]
      ]),
      e.multiple && h.value.length ? (u(), m("div", Md, [
        (u(!0), m(q, null, ue(h.value, (L) => (u(), m("span", {
          class: "pill",
          key: L
        }, [
          W(f(g.value.get(L) ?? L), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(L) ?? L),
            onClick: (ie) => D(L)
          }, " × ", 8, Nd)
        ]))), 128))
      ])) : P("", !0),
      e.multiple && e.max != null ? (u(), m("small", jd, f(h.value.length) + " از " + f(e.max) + " انتخاب شده", 1)) : P("", !0)
    ], 544));
  }
}, Qe = {
  __name: "SelectBox",
  setup(e) {
    const t = T(), l = Ul([]), a = T(), n = T(""), i = T(!1), s = T(!1);
    let o = "";
    function c() {
      var y, $, C;
      const d = (y = t.value) == null ? void 0 : y.querySelector("select");
      if (!d) return;
      const h = Array.from(d.options, (b, U) => ({ label: b.label, value: U, disabled: b.disabled })), p = JSON.stringify(h);
      p !== o && (l.value = h, o = p), a.value = d.selectedIndex < 0 ? null : d.selectedIndex, i.value = d.disabled, s.value = d.required && !d.value;
      const g = d.closest("label");
      n.value = d.getAttribute("aria-label") || ((C = ($ = g == null ? void 0 : g.firstChild) == null ? void 0 : $.textContent) == null ? void 0 : C.trim()) || d.name || "انتخاب";
    }
    function r(d) {
      const h = t.value.querySelector("select");
      h.selectedIndex = d, h.dispatchEvent(new Event("change", { bubbles: !0 })), zl(c);
    }
    return Tt(c), Xs(c), (d, h) => (u(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      v("span", {
        hidden: "",
        onChange: c,
        onInvalidCapture: h[0] || (h[0] = je((p) => {
          var g;
          return (g = t.value.querySelector("input")) == null ? void 0 : g.focus();
        }, ["prevent"]))
      }, [
        $t(d.$slots, "default")
      ], 32),
      M(Ht, {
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
}, qd = ["width", "height"], Dd = ["innerHTML"], Ld = ["href"], ze = {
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
      }, null, 8, Dd)) : (u(), m("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Ld))
    ], 8, qd));
  }
}, Fd = { class: "dt-photo" }, Bd = ["src", "alt"], Zi = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = T(!1);
    return Ke(
      () => t.src,
      () => l.value = !1
    ), (a, n) => (u(), m("span", Fd, [
      e.src && !l.value ? (u(), m("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: n[0] || (n[0] = (i) => l.value = !0)
      }, null, 40, Bd)) : (u(), ve(ze, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function zd(e, t, { search: l = "", filters: a = {}, sort: n = [], locale: i = "fa" }) {
  const s = Rt(l), o = t.filter((h) => h.searchable !== !1), c = [];
  for (const { key: h, type: p } of t) {
    const g = a[h];
    if (g != null) {
      if (p === "number" || p === "date") {
        const y = p === "number" ? ($) => Number(
          String($).replace(/[۰-۹٠-٩]/g, (C) => C.charCodeAt(0) & 15)
        ) : String;
        for (const $ of ["min", "max"]) {
          if (g[$] == null || g[$] === "") continue;
          const C = y(g[$]);
          c.push(
            (b) => b[h] != null && b[h] !== "" && ($ === "min" ? y(b[h]) >= C : y(b[h]) <= C)
          );
        }
      } else if (Array.isArray(g)) {
        if (g.length) {
          const y = new Set(g);
          c.push(($) => y.has($[h]));
        }
      } else if (Rt(g)) {
        const y = Rt(g);
        c.push(($) => Rt($[h]).includes(y));
      }
    }
  }
  const r = s || c.length ? e.filter(
    (h) => c.every((p) => p(h)) && (!s || o.some((p) => Rt(h[p.key]).includes(s)))
  ) : e;
  if (!n.length) return r;
  const d = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return r.slice().sort((h, p) => {
    for (const { key: g, desc: y } of n) {
      const $ = h[g], C = p[g];
      if ($ == null && C == null) continue;
      if ($ == null || C == null) return $ == null ? 1 : -1;
      const b = typeof $ == "number" && typeof C == "number" ? $ - C : d($, C);
      if (b) return y ? -b : b;
    }
    return 0;
  });
}
function Hd(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function Wd(e, t, l) {
  const a = e.find((i) => i.key === t), n = l ? e.slice() : [];
  return a ? a.desc ? n.filter((i) => i.key !== t) : l ? n.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...n, { key: t, desc: !1 }];
}
function Kd(e, t) {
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
function ka(e, t = {}) {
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
const xl = ({ tone: e = "info", toast: t }, { slots: l, emit: a }) => {
  var n;
  return pe(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (n = l.default) == null ? void 0 : n.call(l),
      t && pe(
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
xl.props = { tone: String, toast: Boolean };
xl.emits = ["dismiss"];
const jn = ({ skeleton: e, label: t = "در حال بارگذاری" }) => pe("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  pe("span", { class: e ? "ck-hidden" : "ck-spin" }),
  pe("span", { class: e ? "ck-hidden" : "" }, t)
]);
jn.props = { skeleton: Boolean, label: String };
const ci = ({ title: e }, { slots: t }) => {
  var l, a;
  return pe("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    pe("h3", e),
    (a = t.default) == null ? void 0 : a.call(t)
  ]);
};
ci.props = ["title"];
const ma = ({ modelValue: e, total: t, edges: l, label: a = "صفحه‌بندی", locale: n = "fa" }, { emit: i }) => {
  const s = (c, r) => pe(
    "button",
    {
      type: "button",
      "aria-label": r || (n === "fa" ? "صفحهٔ " : "Page ") + c.toLocaleString(n),
      disabled: c < 1 || c > t || l && !!r && c === e,
      "aria-current": !r && e === c ? "page" : void 0,
      onClick: () => i("update:modelValue", c)
    },
    r ? pe("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(r) === (n === "fa") ? "rotate(180deg)" : "none" } }, [pe("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(r) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : c.toLocaleString(n)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return pe("nav", { class: "ck-pages", "aria-label": a }, [
    l && s(1, n === "fa" ? "اول" : "First"),
    s(e - 1, n === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (c, r) => s(o + r)),
    s(e + 1, n === "fa" ? "بعدی" : "Next"),
    l && s(t, n === "fa" ? "آخر" : "Last")
  ]);
};
ma.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
ma.emits = ["update:modelValue"];
const Jd = { class: "ck-search" }, Gd = ["aria-label", "placeholder", "onKeydown"], Xd = {
  __name: "SearchBox",
  props: /* @__PURE__ */ ft({
    label: { default: "جست‌وجو" },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), a = T(l.value);
    let n;
    Ke(l, (c) => {
      clearTimeout(n), a.value = c;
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
    return Gt(() => clearTimeout(n)), (c, r) => (u(), m("label", Jd, [
      $t(c.$slots, "default"),
      be(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (d) => a.value = d),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          nl(je(i, ["prevent"]), ["enter"]),
          nl(je(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Gd), [
        [Be, a.value]
      ])
    ]));
  }
}, Yd = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Qd = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, at = {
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
      class: it(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (u(), m("span", Qd)) : $t(t.$slots, "icon", { key: 1 }),
      $t(t.$slots, "default")
    ], 10, Yd));
  }
}, dl = 864e5, Zd = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), _d = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Al = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function un(e) {
  const {
    month: t,
    day: l,
    year: a
  } = Object.fromEntries(
    Zd.formatToParts(e * dl).map((n) => [n.type, Number(n.value)])
  );
  return { year: a, month: t, date: l };
}
const qn = (e) => new Date(e * dl).toISOString().slice(0, 10), wa = (e) => Date.parse(e + "T00:00:00Z") / dl;
function kn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / dl;
}
function ec(e) {
  const { year: t, month: l, date: a } = un(e);
  return Al(
    [t, String(l).padStart(2, "0"), String(a).padStart(2, "0")].join(
      "/"
    )
  );
}
function rn(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / dl;
  return l - un(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const _i = rn(1200), es = rn(1600) - 1, wn = (e) => (e % 7 + 12) % 7;
function To(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function tc(e) {
  const t = To(e);
  if (!t) return null;
  const [l, a, n] = t;
  if (l < 1200 || l > 1599 || a < 1 || a > 12 || n < 1 || n > 31) return null;
  const i = rn(l, a) + n - 1;
  return un(i).month === a ? i : null;
}
const lc = { months: _d, parts: un, start: rn, display: ec, parse: tc }, Uo = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * dl);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / dl;
  },
  display(e) {
    return Al(qn(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = To(e);
    if (!t) return null;
    const [l, a, n] = t;
    if (l < 1e3 || a < 1 || a > 12 || n < 1 || n > 31) return null;
    const i = Date.UTC(l, a - 1, n) / dl;
    return Uo.parts(i).month === a ? i : null;
  }
}, ac = { class: "ck-field" }, nc = ["for"], ic = { class: "ck-date" }, sc = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], oc = ["aria-label", "disabled"], uc = ["id"], rc = ["aria-label"], dc = { class: "between" }, cc = { class: "ck-month" }, fc = ["disabled"], vc = ["value"], mc = ["value", "disabled"], hc = ["value"], pc = ["value"], yc = ["disabled"], gc = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], bc = { class: "ck-actions" }, kc = ["disabled"], za = {
  __name: "DatePicker",
  props: /* @__PURE__ */ ft({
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
    const t = e, l = te(
      () => t.calendar === "gregory" ? Uo : lc
    ), a = (S) => l.value.parts(S), n = (S, I) => l.value.start(S, I), i = (S) => l.value.display(S), s = (S) => l.value.parse(S), o = te(() => l.value.months), c = yt(e, "modelValue"), r = fa(), d = T(), h = T(), p = T(""), g = T(""), y = T(kn()), $ = T(kn()), C = te(
      () => t.min ? Math.max(_i, wa(t.min)) : _i
    ), b = te(
      () => t.max ? Math.min(es, wa(t.max)) : es
    ), U = te(() => c.value ? wa(c.value) : null), R = te(() => a(y.value)), V = te(() => n(R.value.year, R.value.month)), B = te(
      () => R.value.month === 12 ? n(R.value.year + 1) : n(R.value.year, R.value.month + 1)
    ), N = te(
      () => Array.from(
        { length: Math.max(0, a(b.value).year - a(C.value).year + 1) },
        (S, I) => a(C.value).year + I
      )
    );
    function J(S) {
      return S >= C.value && S <= b.value;
    }
    function D(S = "") {
      var I;
      g.value = S, (I = h.value) == null || I.setCustomValidity(S);
    }
    function se(S) {
      D(
        S == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : J(S) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Ke(
      [c, h, l],
      ([S]) => {
        const I = S ? wa(S) : null;
        p.value = I === null ? "" : Number.isFinite(I) ? i(I) : S, S ? se(I) : D();
      },
      { immediate: !0 }
    ), Ke([C, b], () => se(s(p.value)));
    function ce() {
      const S = s(p.value);
      se(S), g.value || (c.value = S === null ? "" : qn(S), S !== null && (p.value = i(S)));
    }
    function ge(S) {
      J(S) && (c.value = qn(S), p.value = i(S), D(), d.value.close());
    }
    function G() {
      p.value = "", c.value = "", D(), d.value.close(), h.value.focus();
    }
    function z(S, I = !0) {
      y.value = Math.max(C.value, Math.min(b.value, S)), I && zl(() => {
        var w;
        return (w = d.value.querySelector('[tabindex="0"]')) == null ? void 0 : w.focus();
      });
    }
    function L() {
      $.value = kn(), d.value.showModal(), z(Number.isFinite(U.value) ? U.value : $.value);
    }
    function ie(S, I, w = !1) {
      const k = I === 12 ? n(S + 1) : n(S, I + 1);
      z(Math.min(n(S, I) + R.value.date - 1, k - 1), w);
    }
    function ke(S, I = !1) {
      const { year: w, month: k } = a(S > 0 ? B.value : V.value - 1);
      ie(w, k, I);
    }
    function X(S) {
      const I = y.value, w = getComputedStyle(d.value).direction === "rtl", k = {
        ArrowLeft: w ? 1 : -1,
        ArrowRight: w ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -wn(I),
        End: 6 - wn(I)
      }[S.key];
      if (k !== void 0) z(I + k);
      else if (["PageUp", "PageDown"].includes(S.key)) {
        const Z = S.key === "PageUp" ? -1 : 1;
        S.shiftKey ? ie(R.value.year + Z, R.value.month, !0) : ke(Z, !0);
      } else return;
      S.preventDefault();
    }
    return (S, I) => (u(), m("div", ac, [
      v("label", { for: H(r) }, f(e.label), 9, nc),
      v("div", ic, [
        be(v("input", {
          ref_key: "input",
          ref: h,
          id: H(r),
          "onUpdate:modelValue": I[0] || (I[0] = (w) => p.value = w),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": H(r) + "hint",
          onInput: I[1] || (I[1] = (w) => D()),
          onInvalid: I[2] || (I[2] = (w) => se(s(p.value))),
          onBlur: ce,
          onKeydown: [
            nl(je(ce, ["prevent"]), ["enter"]),
            nl(je(L, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, sc), [
          [Be, p.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || C.value > b.value,
          onClick: L
        }, [...I[10] || (I[10] = [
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
        ])], 8, oc)
      ]),
      v("small", {
        id: H(r) + "hint",
        "aria-live": "polite",
        class: it({ "ck-error": g.value })
      }, f(g.value || "سال / ماه / روز"), 11, uc),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: d,
        "aria-label": "انتخاب " + e.label,
        onClick: I[9] || (I[9] = je((w) => d.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", dc, [
            v("strong", null, f(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: I[3] || (I[3] = (w) => d.value.close())
            }, " × ")
          ]),
          v("div", cc, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: V.value <= C.value,
              onClick: I[4] || (I[4] = (w) => ke(-1))
            }, " ‹ ", 8, fc),
            M(Qe, null, {
              default: oe(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: R.value.month,
                  onChange: I[5] || (I[5] = (w) => ie(R.value.year, +w.target.value))
                }, [
                  (u(!0), m(q, null, ue(o.value, (w, k) => (u(), m("option", {
                    key: w,
                    value: k + 1,
                    disabled: k + 1 < (R.value.year === a(C.value).year ? a(C.value).month : 1) || k + 1 > (R.value.year === a(b.value).year ? a(b.value).month : 12)
                  }, f(w), 9, mc))), 128))
                ], 40, vc)
              ]),
              _: 1
            }),
            M(Qe, null, {
              default: oe(() => [
                v("select", {
                  "aria-label": "سال",
                  value: R.value.year,
                  onChange: I[6] || (I[6] = (w) => ie(+w.target.value, R.value.month))
                }, [
                  (u(!0), m(q, null, ue(N.value, (w) => (u(), m("option", {
                    key: w,
                    value: w
                  }, f(H(Al)(w)), 9, pc))), 128))
                ], 40, hc)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: B.value > b.value,
              onClick: I[7] || (I[7] = (w) => ke(1))
            }, " › ", 8, yc)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: X
          }, [
            (u(), m(q, null, ue(["ش", "ی", "د", "س", "چ", "پ", "ج"], (w) => v("small", { key: w }, f(w), 1)), 64)),
            (u(!0), m(q, null, ue(H(wn)(V.value), (w) => (u(), m("span", {
              key: "pad" + w
            }))), 128)),
            (u(!0), m(q, null, ue(B.value - V.value, (w) => (u(), m("button", {
              type: "button",
              key: w,
              "aria-label": H(Al)(w) + " " + o.value[R.value.month - 1] + " " + H(Al)(R.value.year),
              tabindex: V.value + w - 1 === y.value ? 0 : -1,
              disabled: !J(V.value + w - 1),
              "aria-current": V.value + w - 1 === $.value ? "date" : void 0,
              "aria-pressed": V.value + w - 1 === U.value,
              onClick: (k) => ge(V.value + w - 1)
            }, f(H(Al)(w)), 9, gc))), 128))
          ], 32),
          v("div", bc, [
            v("button", {
              type: "button",
              disabled: !J($.value),
              onClick: I[8] || (I[8] = (w) => ge($.value))
            }, " امروز", 8, kc),
            e.required ? P("", !0) : (u(), m("button", {
              key: 0,
              type: "button",
              onClick: G
            }, " پاک کردن "))
          ])
        ])
      ], 8, rc)
    ]));
  }
}, wc = { class: "ck-field" }, Cc = ["for"], $c = ["aria-required", "id", "aria-describedby", "aria-invalid"], Sc = ["value"], xc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Vc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Ic = ["id"], Pc = { key: 0 }, Ze = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ ft({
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
    const t = yt(e, "modelValue"), l = fa();
    return (a, n) => (u(), m("div", wc, [
      v("label", { for: H(l) }, f(e.label), 9, Cc),
      e.options ? (u(), ve(Qe, { key: 0 }, {
        default: oe(() => [
          be(v("select", rl(a.$attrs, {
            "aria-required": !!a.$attrs.required || a.$attrs.required === "",
            id: H(l),
            "onUpdate:modelValue": n[0] || (n[0] = (i) => t.value = i),
            "aria-describedby": H(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (u(!0), m(q, null, ue(e.options, (i) => (u(), m("option", {
              key: i,
              value: i
            }, f(i), 9, Sc))), 128))
          ], 16, $c), [
            [nt, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? be((u(), m("textarea", rl({ key: 1 }, a.$attrs, {
        "aria-required": !!a.$attrs.required || a.$attrs.required === "",
        id: H(l),
        "onUpdate:modelValue": n[1] || (n[1] = (i) => t.value = i),
        "aria-describedby": H(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, xc)), [
        [Be, t.value]
      ]) : be((u(), m("input", rl({ key: 2 }, a.$attrs, {
        "aria-required": !!a.$attrs.required || a.$attrs.required === "",
        id: H(l),
        "onUpdate:modelValue": n[2] || (n[2] = (i) => t.value = i),
        "aria-describedby": H(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Vc)), [
        [Io, t.value]
      ]),
      v("small", {
        id: H(l) + "-hint",
        class: it({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        W(f(e.error || e.help), 1),
        e.counter && !e.error && a.$attrs.maxlength ? (u(), m("span", Pc, f(String(t.value ?? "").length) + " از " + f(a.$attrs.maxlength) + " نویسه", 1)) : P("", !0)
      ], 10, Ic)
    ]));
  }
}), Tc = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, Uc = { key: 1 }, Ac = { class: "row" }, Ec = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ft({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ft(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, a = yt(e, "modelValue"), n = t, i = T({});
    Ke(a, (o) => {
      o && (i.value = Object.fromEntries(
        l.columns.map((c) => [
          c.key,
          JSON.parse(
            JSON.stringify(
              l.filters[c.key] ?? (c.options ? [] : ["number", "date"].includes(c.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const o = {};
      for (const [c, r] of Object.entries(i.value))
        r != null && (typeof r == "object" ? Object.values(r).some((d) => d != null && d !== "") : String(r).trim()) && (o[c] = r);
      n("apply", o), a.value = !1;
    }
    return (o, c) => a.value ? (u(), m("div", Tc, [
      a.value ? (u(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: je(s, ["prevent"])
      }, [
        (u(!0), m(q, null, ue(e.columns, (r) => (u(), m(q, {
          key: r.key
        }, [
          r.options ? (u(), ve(Ht, {
            key: 0,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (d) => i.value[r.key] = d,
            label: r.label,
            options: r.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : r.type === "date" || r.type === "number" ? (u(), m("fieldset", Uc, [
            v("legend", null, f(r.label), 1),
            r.type === "date" ? (u(), m(q, { key: 0 }, [
              M(za, {
                label: "از تاریخ",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (d) => i.value[r.key].min = d
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              M(za, {
                label: "تا تاریخ",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (d) => i.value[r.key].max = d
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (u(), m(q, { key: 1 }, [
              M(Ze, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (d) => i.value[r.key].min = d
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              M(Ze, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (d) => i.value[r.key].max = d
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (u(), ve(Ze, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (d) => i.value[r.key] = d
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", Ac, [
          M(at, { type: "submit" }, {
            default: oe(() => [...c[1] || (c[1] = [
              W("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          M(at, {
            variant: "ghost",
            onClick: c[0] || (c[0] = (r) => {
              n("apply", {}), a.value = !1;
            })
          }, {
            default: oe(() => [...c[2] || (c[2] = [
              W("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : P("", !0)
    ])) : P("", !0);
  }
}, Oc = ["data-view", "data-density"], Rc = { class: "dt-head" }, Mc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Nc = ["title", "aria-label", "aria-pressed", "onClick"], jc = {
  key: 0,
  class: "dt-tools dt-primary"
}, qc = { key: 0 }, Dc = ["aria-expanded"], Lc = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, Fc = { class: "dt-form" }, Bc = { key: 0 }, zc = { key: 1 }, Hc = ["checked", "disabled", "onChange"], Wc = ["aria-pressed", "aria-label", "onClick"], Kc = ["disabled", "aria-label", "onClick"], Jc = ["disabled", "aria-label", "onClick"], Gc = { key: 2 }, Xc = {
  key: 3,
  class: "dt-tools"
}, Yc = ["onClick"], Qc = {
  key: 4,
  class: "dt-tools dt-selection"
}, Zc = {
  key: 5,
  class: "dt-cardtools"
}, _c = { key: 0 }, ef = ["disabled", "checked", "indeterminate"], tf = ["value"], lf = ["onClick"], af = {
  key: 6,
  class: "dt-records"
}, nf = ["onClick"], sf = { class: "dt-record-top" }, of = ["type", "name", "aria-label", "checked", "onChange"], uf = { class: "dt-record-title" }, rf = ["aria-expanded", "onClick"], df = {
  key: 1,
  class: "dt-description"
}, cf = ["aria-label", "aria-busy"], ff = ["aria-label"], vf = {
  key: 0,
  style: { width: "48px" }
}, mf = {
  key: 1,
  style: { width: "48px" }
}, hf = {
  key: 0,
  scope: "col"
}, pf = ["disabled", "checked", "indeterminate"], yf = {
  key: 1,
  class: "ck-hidden"
}, gf = {
  key: 1,
  scope: "col"
}, bf = ["aria-sort"], kf = ["onClick", "title"], wf = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], Cf = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, $f = { key: 0 }, Sf = ["onClick"], xf = { key: 0 }, Vf = ["type", "name", "aria-label", "checked", "onChange"], If = { key: 1 }, Pf = ["aria-label", "aria-expanded", "onClick"], Tf = {
  key: 2,
  class: "dt-actions"
}, Uf = { class: "record-actions" }, Af = { key: 0 }, Ef = ["colspan"], Of = {
  key: 8,
  class: "dt-message"
}, Rf = {
  key: 9,
  class: "dt-message"
}, Mf = {
  key: 10,
  class: "dt-message"
}, Nf = {
  key: 11,
  class: "dt-foot"
}, jf = {
  key: 0,
  class: "page-size"
}, qf = ["value"], Df = { "aria-live": "polite" }, Vl = {
  __name: "DataTable",
  props: /* @__PURE__ */ ft({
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
  emits: /* @__PURE__ */ ft(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, a = t;
    function n(Q, K) {
      var O;
      !Q.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((O = window.getSelection()) != null && O.toString()) && a("open", K);
    }
    const i = yt(e, "selected"), s = te(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = T(!1), c = fa(), r = T(1), d = T(l.sizes[0]), h = T(""), p = T({}), g = T([]), y = T(/* @__PURE__ */ new Set()), $ = T(!1), C = T(!1), b = Ul({ rows: [], total: 0 }), U = T(!1), R = T(!1), V = T(0), B = te(() => l.loading || U.value), N = te(
      () => l.error || (R.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), J = (Q) => Q.toLocaleString(l.locale), D = (Q) => Q[l.rowKey], se = te(
      () => l.columns.filter((Q) => Q.filterable !== !1)
    ), ce = te((Q) => {
      const K = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? g.value : [],
        filters: s.value.filters ? { ...p.value } : {}
      };
      return Q && Q.search === K.search && Q.locale === K.locale && JSON.stringify(Q.sort) === JSON.stringify(K.sort) && JSON.stringify(Q.filters) === JSON.stringify(K.filters) ? Q : K;
    }), ge = te(() => s.value.pagination ? d.value : 0);
    Ke(
      [ce, ge],
      () => {
        r.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), Ke(
      () => l.sizes,
      (Q) => {
        Q.includes(d.value) || (d.value = Q[0]);
      }
    ), Ke(
      () => s.value.selection,
      () => i.value = []
    ), Ke(
      () => s.value.multiSort,
      (Q) => {
        Q || (g.value = g.value.slice(0, 1));
      }
    );
    const G = te(
      () => l.loadPage ? b.value.rows : zd(l.rows, l.columns, ce.value)
    ), z = te(
      () => l.loadPage ? b.value.total : G.value.length
    ), L = te(
      () => ge.value ? Math.max(1, Math.ceil(z.value / ge.value)) : 1
    );
    Ke([r], () => y.value.clear()), Ke(L, (Q) => {
      r.value > Q && (r.value = Q);
    });
    const ie = te(
      () => l.loadPage ? G.value : Hd(G.value, r.value, ge.value)
    );
    Ke(ie, (Q) => a("visible", Q), { immediate: !0 }), Ke(
      [() => l.loadPage, ce, r, ge, V],
      async ([Q, K, O, xe], ut, Re) => {
        if (U.value = !1, R.value = !1, !Q) return;
        const tt = new AbortController();
        Re(() => tt.abort()), U.value = !0;
        try {
          const E = await Q(
            {
              ...K,
              sort: JSON.parse(JSON.stringify(K.sort)),
              filters: JSON.parse(JSON.stringify(K.filters)),
              page: O,
              size: xe
            },
            tt.signal
          );
          if (tt.signal.aborted) return;
          if (!Array.isArray(E.rows) || !Number.isSafeInteger(E.total) || E.total < 0)
            throw Error("Invalid page");
          b.value = E, a("loaded", E.total);
        } catch (E) {
          tt.signal.aborted || (R.value = !0, a("load-error", E));
        } finally {
          tt.signal.aborted || (U.value = !1);
        }
      },
      { immediate: !0 }
    );
    function ke() {
      V.value++, a("retry");
    }
    const X = te(() => new Set(i.value)), S = te(
      () => ie.value.filter((Q) => X.value.has(D(Q))).length
    );
    function I(Q) {
      const K = new Set(i.value);
      for (const O of ie.value)
        Q ? K.add(D(O)) : K.delete(D(O));
      i.value = [...K];
    }
    function w(Q, K) {
      const O = D(Q);
      i.value = s.value.selection === "single" ? [O] : K ? [...i.value, O] : i.value.filter((xe) => xe !== O);
    }
    function k(Q) {
      y.value.has(Q) ? y.value.delete(Q) : y.value.add(Q);
    }
    const Z = te(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), De = T(!0);
    function He() {
      try {
        return Z.value ? JSON.parse(localStorage.getItem(Z.value)) : null;
      } catch {
        return De.value = !1, null;
      }
    }
    const Ue = He();
    l.sizes.includes(Ue == null ? void 0 : Ue.size) && (d.value = Ue.size);
    const Pe = T(ka(l.columns, Ue));
    Ke(Z, () => {
      De.value = !0;
      const Q = He();
      Pe.value = ka(l.columns, Q), d.value = l.sizes.includes(Q == null ? void 0 : Q.size) ? Q.size : l.sizes[0];
    }), Ke(
      () => l.columns,
      (Q) => Pe.value = ka(Q, Pe.value)
    );
    const We = T(!1);
    Ke(
      [Pe, d, We],
      ([Q, K, O]) => {
        if (Z.value && !O)
          try {
            localStorage.setItem(Z.value, JSON.stringify({ ...Q, size: K })), De.value = !0;
          } catch {
            De.value = !1;
          }
      },
      { deep: !0 }
    );
    const et = te(
      () => ["density", "hide", "reorder", "pin"].some((Q) => s.value[Q])
    ), he = te(() => new Map(l.columns.map((Q) => [Q.key, Q]))), Y = te(() => s.value.pin ? Pe.value.pin : null), le = te(() => (s.value.reorder ? Pe.value.order : [...he.value.keys()]).filter((K) => !s.value.hide || !Pe.value.hidden.includes(K)).map((K) => he.value.get(K)).sort((K, O) => +(O.key === Y.value) - +(K.key === Y.value))), x = te(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function A(Q, K) {
      const O = Pe.value.order;
      O.splice(Q + K, 0, ...O.splice(Q, 1));
    }
    function j(Q) {
      return s.value.resize ? Pe.value.widths[Q.key] : Q.width || 150;
    }
    function ae(Q, K) {
      Pe.value.widths[Q.key] = Math.max(100, Math.min(600, K));
    }
    function _(Q) {
      return getComputedStyle(Q).direction === "rtl";
    }
    function ee(Q, K) {
      const O = Q.currentTarget, xe = _(O) ? -1 : 1, ut = j(K), Re = Q.clientX;
      O.setPointerCapture(Q.pointerId), We.value = !0, O.onpointermove = (tt) => ae(K, ut + xe * (tt.clientX - Re)), O.onlostpointercapture = () => {
        O.onpointermove = null, We.value = !1;
      };
    }
    function de(Q) {
      return ce.value.sort.find((K) => K.key === Q.key);
    }
    function fe(Q, K) {
      g.value = Wd(
        g.value,
        Q.key,
        s.value.multiSort && (K.shiftKey || o.value)
      );
    }
    function re() {
      const Q = Kd(
        l.loadPage ? ie.value : G.value,
        le.value.filter((O) => O.exportable !== !1)
      ), K = document.createElement("a");
      K.href = URL.createObjectURL(
        new Blob([Q], { type: "text/csv;charset=utf-8" })
      ), K.download = l.title + ".csv", K.click(), setTimeout(() => URL.revokeObjectURL(K.href), 1e3);
    }
    const ne = T(), Ve = T(!1), ye = T(""), we = T(!1), $e = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Ae = te(
      () => l.views.includes(ye.value) ? ye.value : Ve.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Fe;
    Tt(() => {
      l.views.length > 1 && (Fe = new ResizeObserver(
        ([Q]) => Ve.value = Q.contentRect.width < 580
      ), Fe.observe(ne.value));
    }), Gt(() => Fe == null ? void 0 : Fe.disconnect());
    const Ee = te(() => l.imageKey && s.value.images !== !1), st = T("");
    return (Q, K) => (u(), m("section", {
      ref_key: "host",
      ref: ne,
      class: it(["dt", { "dt-more": we.value }]),
      "data-view": Ae.value,
      "data-density": s.value.density ? Pe.value.density : "normal"
    }, [
      v("div", Rc, [
        v("h2", null, [
          W(f(e.title) + " ", 1),
          v("small", null, f(J(z.value)), 1)
        ]),
        e.views.length > 1 ? (u(), m("div", Mc, [
          (u(!0), m(q, null, ue(e.views, (O) => (u(), m("button", {
            type: "button",
            key: O,
            title: $e[O][0],
            "aria-label": $e[O][0],
            "aria-pressed": Ae.value === O,
            onClick: (xe) => ye.value = O
          }, [
            M(ze, {
              name: $e[O][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, f($e[O][0]), 1)
          ], 8, Nc))), 128))
        ])) : P("", !0),
        $t(Q.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || et.value || s.value.csv || s.value.multiSort && s.value.sort ? (u(), m("div", jc, [
        s.value.search ? (u(), ve(Xd, {
          key: 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": K[0] || (K[0] = (O) => h.value = O),
          label: "جست‌وجو در " + e.title
        }, {
          default: oe(() => [
            M(ze, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : P("", !0),
        s.value.filters ? (u(), ve(at, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": C.value,
          onClick: K[1] || (K[1] = (O) => {
            C.value = !C.value, $.value = !1, we.value = !1;
          })
        }, {
          default: oe(() => [
            M(ze, {
              name: "funnel",
              size: 16
            }),
            K[19] || (K[19] = W("فیلتر ", -1)),
            Object.keys(p.value).length ? (u(), m("span", qc, f(J(Object.keys(p.value).length)), 1)) : P("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : P("", !0),
        et.value || s.value.csv || s.value.sort && s.value.multiSort ? (u(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": we.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: K[2] || (K[2] = (O) => {
            we.value = !we.value, $.value = !1, C.value = !1;
          })
        }, [
          M(ze, { name: "ellipsis" })
        ], 8, Dc)) : P("", !0),
        s.value.sort && s.value.multiSort ? be((u(), ve(at, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: K[3] || (K[3] = (O) => o.value = !o.value)
        }, {
          default: oe(() => [
            M(ze, {
              name: "list-filter",
              size: 16
            }),
            K[20] || (K[20] = W("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [$l, we.value]
        ]) : P("", !0),
        et.value ? be((u(), ve(at, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": $.value,
          onClick: K[4] || (K[4] = (O) => {
            $.value = !$.value, C.value = !1;
          })
        }, {
          default: oe(() => [
            M(ze, {
              name: "sliders-horizontal",
              size: 16
            }),
            K[21] || (K[21] = W("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [$l, we.value]
        ]) : P("", !0),
        s.value.csv ? be((u(), ve(at, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: B.value || !!N.value || !ie.value.length,
          onClick: re
        }, {
          default: oe(() => [
            M(ze, {
              name: "download",
              size: 16
            }),
            W(f(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [$l, we.value]
        ]) : P("", !0)
      ])) : P("", !0),
      s.value.filters ? (u(), ve(Ec, {
        key: 1,
        modelValue: C.value,
        "onUpdate:modelValue": K[5] || (K[5] = (O) => C.value = O),
        columns: se.value,
        filters: p.value,
        onApply: K[6] || (K[6] = (O) => p.value = O)
      }, null, 8, ["modelValue", "columns", "filters"])) : P("", !0),
      $.value ? (u(), m("div", Lc, [
        v("div", Fc, [
          s.value.density ? (u(), m("label", Bc, [
            K[23] || (K[23] = W("تراکم ردیف‌ها ", -1)),
            M(Qe, null, {
              default: oe(() => [
                be(v("select", {
                  "onUpdate:modelValue": K[7] || (K[7] = (O) => Pe.value.density = O)
                }, [...K[22] || (K[22] = [
                  v("option", { value: "compact" }, "فشرده", -1),
                  v("option", { value: "normal" }, "معمولی", -1),
                  v("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [nt, Pe.value.density]
                ])
              ]),
              _: 1
            })
          ])) : P("", !0),
          s.value.pin ? (u(), m("p", zc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : P("", !0),
          (u(!0), m(q, null, ue(Pe.value.order, (O, xe) => {
            var ut, Re;
            return u(), m("div", {
              class: "dt-config",
              key: O
            }, [
              v("label", null, [
                s.value.hide ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !Pe.value.hidden.includes(O),
                  disabled: le.value.length === 1 && le.value[0].key === O,
                  onChange: (tt) => Pe.value.hidden = tt.target.checked ? Pe.value.hidden.filter((E) => E !== O) : [...Pe.value.hidden, O]
                }, null, 40, Hc)) : P("", !0),
                W(f((ut = he.value.get(O)) == null ? void 0 : ut.label), 1)
              ]),
              s.value.pin ? (u(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": Pe.value.pin === O,
                "aria-label": "ثابت کردن " + ((Re = he.value.get(O)) == null ? void 0 : Re.label),
                onClick: (tt) => Pe.value.pin = Pe.value.pin === O ? null : O
              }, f(Pe.value.pin === O ? "آزاد" : "ثابت"), 9, Wc)) : P("", !0),
              s.value.reorder ? (u(), m(q, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: xe === 0,
                  "aria-label": "بالا " + O,
                  onClick: (tt) => A(xe, -1)
                }, " ↑", 8, Kc),
                v("button", {
                  type: "button",
                  disabled: xe === Pe.value.order.length - 1,
                  "aria-label": "پایین " + O,
                  onClick: (tt) => A(xe, 1)
                }, " ↓ ", 8, Jc)
              ], 64)) : P("", !0)
            ]);
          }), 128)),
          De.value ? P("", !0) : (u(), m("p", Gc, "ذخیرهٔ محلی در دسترس نیست.")),
          M(at, {
            variant: "outline",
            onClick: K[8] || (K[8] = (O) => {
              Pe.value = H(ka)(l.columns), d.value = e.sizes[0];
            })
          }, {
            default: oe(() => [...K[24] || (K[24] = [
              W("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          M(at, {
            onClick: K[9] || (K[9] = (O) => $.value = !1)
          }, {
            default: oe(() => [...K[25] || (K[25] = [
              W("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : P("", !0),
      Object.keys(ce.value.filters).length ? (u(), m("div", Xc, [
        (u(!0), m(q, null, ue(Object.keys(ce.value.filters), (O) => {
          var xe;
          return u(), m("button", {
            type: "button",
            class: "pill",
            key: O,
            onClick: (ut) => delete p.value[O]
          }, f((xe = he.value.get(O)) == null ? void 0 : xe.label) + " × ", 9, Yc);
        }), 128))
      ])) : P("", !0),
      i.value.length && s.value.selection ? (u(), m("div", Qc, [
        v("strong", null, f(J(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !B.value && !N.value ? $t(Q.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : P("", !0),
        v("button", {
          type: "button",
          onClick: K[10] || (K[10] = (O) => i.value = [])
        }, "لغو انتخاب")
      ])) : P("", !0),
      Ae.value !== "table" ? (u(), m("div", Zc, [
        s.value.selection === "multiple" ? (u(), m("label", _c, [
          v("input", {
            type: "checkbox",
            disabled: B.value || !!N.value || !ie.value.length,
            checked: !!ie.value.length && S.value === ie.value.length,
            indeterminate: S.value > 0 && S.value < ie.value.length,
            onChange: K[11] || (K[11] = (O) => I(O.target.checked))
          }, null, 40, ef),
          K[26] || (K[26] = W(" انتخاب صفحه", -1))
        ])) : P("", !0),
        s.value.sort ? (u(), ve(Qe, { key: 1 }, {
          default: oe(() => [
            be(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": K[12] || (K[12] = (O) => st.value = O),
              onChange: K[13] || (K[13] = (O) => {
                st.value ? fe(he.value.get(st.value), O) : g.value = [], st.value = "";
              })
            }, [
              K[27] || (K[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (u(!0), m(q, null, ue(le.value.filter((O) => O.sortable !== !1), (O) => (u(), m("option", {
                key: O.key,
                value: O.key
              }, f(O.label) + " " + f(de(O) ? de(O).desc ? "↓" : "↑" : ""), 9, tf))), 128))
            ], 544), [
              [nt, st.value]
            ])
          ]),
          _: 1
        })) : P("", !0),
        (u(!0), m(q, null, ue(ce.value.sort, (O) => (u(), m("button", {
          key: O.key,
          type: "button",
          class: "pill",
          onClick: (xe) => fe(he.value.get(O.key), xe)
        }, f(he.value.get(O.key).label) + " " + f(O.desc ? "↓" : "↑"), 9, lf))), 128)),
        ce.value.sort.length ? (u(), m("button", {
          key: 2,
          type: "button",
          onClick: K[14] || (K[14] = (O) => g.value = [])
        }, " پاک کردن ترتیب ")) : P("", !0)
      ])) : P("", !0),
      Ae.value !== "table" && !B.value && !N.value && ie.value.length ? (u(), m("div", af, [
        (u(!0), m(q, null, ue(ie.value, (O) => (u(), m("article", {
          onClick: (xe) => n(xe, O),
          key: D(O),
          class: it({ "dt-chosen": X.value.has(D(O)) })
        }, [
          v("div", sf, [
            s.value.selection ? (u(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: H(c),
              "aria-label": "انتخاب " + D(O),
              checked: X.value.has(D(O)),
              onChange: (xe) => w(O, xe.target.checked)
            }, null, 40, of)) : P("", !0),
            Ee.value ? (u(), ve(Zi, {
              key: 1,
              src: O[e.imageKey],
              alt: O[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : P("", !0),
            v("div", uf, [
              $t(Q.$slots, "heading", { row: O }, () => [
                v("bdi", null, f(O[le.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? $t(Q.$slots, "actions", {
              key: 2,
              row: O
            }) : P("", !0)
          ]),
          v("dl", null, [
            (u(!0), m(q, null, ue(le.value.slice(1), (xe) => (u(), m("div", {
              key: xe.key
            }, [
              v("dt", null, f(xe.label), 1),
              v("dd", null, [
                $t(Q.$slots, "cell-" + xe.key, {
                  row: O,
                  value: O[xe.key]
                }, () => [
                  v("bdi", null, f(xe.format ? xe.format(O[xe.key]) : O[xe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(D(O)),
            onClick: (xe) => k(D(O))
          }, [
            W(f(y.value.has(D(O)) ? "بستن جزئیات" : "جزئیات"), 1),
            M(ze, {
              name: "chevron-down",
              size: 15
            })
          ], 8, rf)) : P("", !0),
          s.value.details && y.value.has(D(O)) ? (u(), m("div", df, [
            $t(Q.$slots, "details", { row: O })
          ])) : P("", !0)
        ], 10, nf))), 128))
      ])) : P("", !0),
      Ae.value === "table" ? (u(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": B.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: it({ "dt-sticky": s.value.sticky }),
          style: wl({
            width: le.value.reduce((O, xe) => O + j(xe), x.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            s.value.selection ? (u(), m("col", vf)) : P("", !0),
            s.value.details ? (u(), m("col", mf)) : P("", !0),
            (u(!0), m(q, null, ue(le.value, (O) => (u(), m("col", {
              key: O.key,
              style: wl({ width: j(O) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (u(), m("col", {
              key: 2,
              style: wl({ width: e.actionWidth + "px" })
            }, null, 4)) : P("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              s.value.selection ? (u(), m("th", hf, [
                s.value.selection === "multiple" ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: B.value || !!N.value || !ie.value.length,
                  checked: !!ie.value.length && S.value === ie.value.length,
                  indeterminate: S.value > 0 && S.value < ie.value.length,
                  onChange: K[15] || (K[15] = (O) => I(O.target.checked))
                }, null, 40, pf)) : (u(), m("span", yf, "انتخاب"))
              ])) : P("", !0),
              s.value.details ? (u(), m("th", gf, [...K[28] || (K[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : P("", !0),
              (u(!0), m(q, null, ue(le.value, (O) => {
                var xe;
                return u(), m("th", {
                  key: O.key,
                  scope: "col",
                  class: it({ "dt-pin": Y.value === O.key }),
                  "aria-sort": de(O) && ((xe = ce.value.sort[0]) == null ? void 0 : xe.key) === O.key ? de(O).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && O.sortable !== !1 ? (u(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (ut) => fe(O, ut),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : O.label
                  }, [
                    W(f(O.label) + " ", 1),
                    v("span", null, f(de(O) ? de(O).desc ? "↓" : "↑" : "") + f(de(O) && g.value.length > 1 ? J(g.value.indexOf(de(O)) + 1) : ""), 1)
                  ], 8, kf)) : (u(), m(q, { key: 1 }, [
                    W(f(O.label), 1)
                  ], 64)),
                  s.value.resize && O.resizable !== !1 ? (u(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + O.label,
                    "aria-valuenow": j(O),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: je((ut) => ee(ut, O), ["prevent"]),
                    onKeydown: [
                      nl(je((ut) => ae(O, j(O) + (_(ut.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      nl(je((ut) => ae(O, j(O) + (_(ut.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, wf)) : P("", !0)
                ], 10, bf);
              }), 128)),
              s.value.actions ? (u(), m("th", Cf, [...K[29] || (K[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : P("", !0)
            ])
          ]),
          !B.value && !N.value ? (u(), m("tbody", $f, [
            (u(!0), m(q, null, ue(ie.value, (O) => (u(), m(q, {
              key: D(O)
            }, [
              v("tr", {
                onClick: (xe) => n(xe, O),
                class: it({ "dt-chosen": X.value.has(D(O)) })
              }, [
                s.value.selection ? (u(), m("td", xf, [
                  v("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: H(c),
                    "aria-label": "انتخاب " + D(O),
                    checked: X.value.has(D(O)),
                    onChange: (xe) => w(O, xe.target.checked)
                  }, null, 40, Vf)
                ])) : P("", !0),
                s.value.details ? (u(), m("td", If, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + D(O),
                    "aria-expanded": y.value.has(D(O)),
                    onClick: (xe) => k(D(O))
                  }, [
                    M(ze, {
                      name: y.value.has(D(O)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Pf)
                ])) : P("", !0),
                (u(!0), m(q, null, ue(le.value, (xe) => (u(), m("td", {
                  key: xe.key,
                  class: it({ "dt-pin": Y.value === xe.key })
                }, [
                  Ee.value && xe.key === le.value[0].key ? (u(), ve(Zi, {
                    key: 0,
                    src: O[e.imageKey],
                    alt: O[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : P("", !0),
                  $t(Q.$slots, "cell-" + xe.key, {
                    row: O,
                    value: O[xe.key]
                  }, () => [
                    v("bdi", null, f(xe.format ? xe.format(O[xe.key]) : O[xe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (u(), m("td", Tf, [
                  v("div", Uf, [
                    $t(Q.$slots, "actions", { row: O })
                  ])
                ])) : P("", !0)
              ], 10, Sf),
              s.value.details && y.value.has(D(O)) ? (u(), m("tr", Af, [
                v("td", {
                  colspan: le.value.length + x.value
                }, [
                  $t(Q.$slots, "details", { row: O })
                ], 8, Ef)
              ])) : P("", !0)
            ], 64))), 128))
          ])) : P("", !0)
        ], 14, ff)
      ], 8, cf)) : P("", !0),
      B.value ? (u(), m("div", Of, [
        M(H(jn), { skeleton: "" }),
        M(H(jn))
      ])) : N.value ? (u(), m("div", Rf, [
        M(H(xl), { tone: "danger" }, {
          default: oe(() => [
            W(f(N.value), 1)
          ]),
          _: 1
        }),
        M(at, {
          size: "sm",
          onClick: ke
        }, {
          default: oe(() => [...K[30] || (K[30] = [
            W("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : ie.value.length ? P("", !0) : (u(), m("div", Mf, [
        M(H(ci), { title: "نتیجه‌ای پیدا نشد" }, {
          default: oe(() => [
            h.value || Object.keys(ce.value.filters).length ? (u(), ve(at, {
              key: 0,
              variant: "soft",
              onClick: K[16] || (K[16] = (O) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: oe(() => [...K[31] || (K[31] = [
                W("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : P("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (u(), m("div", Nf, [
        s.value.size ? (u(), m("label", jf, [
          K[32] || (K[32] = W("ردیف ", -1)),
          M(Qe, null, {
            default: oe(() => [
              be(v("select", {
                "onUpdate:modelValue": K[17] || (K[17] = (O) => d.value = O),
                "aria-label": "تعداد ردیف"
              }, [
                (u(!0), m(q, null, ue(e.sizes, (O) => (u(), m("option", {
                  key: O,
                  value: O
                }, f(J(O)), 9, qf))), 128))
              ], 512), [
                [nt, d.value]
              ])
            ]),
            _: 1
          })
        ])) : P("", !0),
        v("span", Df, f(J(z.value ? (r.value - 1) * d.value + 1 : 0)) + " تا " + f(J(Math.min(r.value * d.value, z.value))) + " از " + f(J(z.value)), 1),
        L.value > 1 ? (u(), ve(H(ma), {
          key: 1,
          total: L.value,
          modelValue: r.value,
          "onUpdate:modelValue": K[18] || (K[18] = (O) => r.value = O),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : P("", !0)
      ])) : P("", !0)
    ], 10, Oc));
  }
}, Lf = ["id", "data-module-id"], Ff = ["data-module-id", "id"], Bf = ["href"], zf = { key: 2 }, Hf = ["href"], Wf = {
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
    return (n, i) => (u(), ve(Vl, {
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
      heading: oe(({ row: s }) => [
        v("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, f(s.name), 9, Lf)
      ]),
      "cell-name": oe(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, f(s.name), 9, Ff)
      ]),
      "cell-pages": oe(({ row: s }) => [
        s.controls.length > 1 ? (u(), ve(Ht, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (u(!0), m(q, { key: 1 }, ue(s.controls, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, Bf))), 128)),
        s.controls.length ? P("", !0) : (u(), m("span", zf, "—"))
      ]),
      "cell-docs": oe(({ row: s }) => [
        (u(!0), m(q, null, ue(s.references, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, Hf))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function Ha(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (l) {
      const a = (l == null ? void 0 : l.status) ?? l;
      if (t >= 2 || !(l instanceof TypeError) && ![408, 502, 503, 504].includes(a)) throw l;
      await new Promise((n) => setTimeout(n, 500 * 2 ** t));
    }
}
async function ml(e, t) {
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
async function fi(e, t) {
  const l = await fetch("/admin/api/me", { cache: "no-store" }), a = l.headers.get("X-Admin-Scope");
  if (!l.ok || !a) throw Error();
  const n = a + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await ml(n);
  return i && Date.now() - i.at > 864e5 ? (await ml(n, null), { key: n }) : { key: n, pending: i };
}
async function Kf(e, t, l) {
  const a = { file: t, params: l, at: Date.now(), id: crypto.randomUUID() };
  return await ml(e, a), a;
}
async function Wa(e, t, l, a, n = !1) {
  const { file: i, params: s, id: o } = t, c = (h, p = 0, g) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(p) }), "POST", g);
  if (n) {
    await c("cancel"), e && await ml(e, null);
    return;
  }
  let { offset: r } = await Ha(() => c("status"));
  for (a(r); r < i.size; ) {
    const h = i.slice(r, r + 1048576), p = await Ha(() => c("append", r, h));
    if (p.offset !== r + h.size) throw Error();
    r = p.offset, a(r);
  }
  const d = await c("finish");
  return e && await ml(e, null), d;
}
const ts = /* @__PURE__ */ new WeakMap();
async function Jf(e, t, l) {
  const a = [];
  for (const n of l) {
    const i = ts.get(n);
    if ((i == null ? void 0 : i.ticket) === t) {
      a.push(i.key);
      continue;
    }
    const s = new URLSearchParams({ id: t, name: n.name }), c = "media:" + (await Ha(() => Je(e + "/tickets/upload?" + s, "post", n))).id;
    ts.set(n, { ticket: t, key: c }), a.push(c);
  }
  return a;
}
function Ao(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const Dn = /* @__PURE__ */ new WeakMap(), Eo = (e) => (t, l, a) => Je(e + "/tickets/upload" + t, l, a ? new File([a], "chunk") : void 0);
async function Gf(e) {
  const { key: t, pending: l } = await fi(!1, e);
  if (l) {
    for (const a of l.jobs) Dn.set(a.file, a);
    return { key: t, ...l };
  }
}
async function ls(e, t) {
  await ml(t.key, null), await Promise.allSettled(t.jobs.filter((l) => !l.asset).map((l) => Wa(null, l, Eo(e), () => {
  }, !0)));
}
async function Xf(e, t, l, a, n) {
  const { key: i } = await fi(!1, t), s = l.map((d) => {
    const h = Dn.get(d);
    if ((h == null ? void 0 : h.params.id) === t) return h;
    const p = { file: d, params: { id: t, name: d.name }, id: crypto.randomUUID() };
    return Dn.set(d, p), p;
  }), o = () => ml(i, { at: Date.now(), jobs: s, text: a });
  await o();
  const c = s.reduce((d, h) => d + h.file.size, 0);
  let r = 0;
  for (const d of s) {
    if (!d.asset) {
      const h = await Wa(null, d, Eo(e), (p) => n(r + p, c));
      d.asset = "media:" + h.id, await o();
    }
    r += d.file.size;
  }
  return { attachments: s.map((d) => d.asset), clear: () => ml(i, null) };
}
const Yf = { class: "wide wallet-order" }, Qf = { class: "op-fields" }, Zf = { key: 0 }, _f = {
  key: 1,
  role: "alert"
}, ev = {
  __name: "WalletOrder",
  props: /* @__PURE__ */ ft(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue"), l = T(""), a = T(""), n = T("");
    return Ke([l, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const s = i.trim().replace(/[۰-۹٠-٩]/g, (o) => o.charCodeAt(0) & 15);
      t.value.phoneNumber !== s && (t.value.phoneNumber = s, t.value.userId = "", a.value = n.value = "");
    }), Ke(l, (i, s, o) => {
      const c = t.value.phoneNumber;
      let r = !1;
      const d = setTimeout(async () => {
        if (/^09\d{9}$/.test(c))
          try {
            const h = await Je("/v1/api/Customer/ByPhone/" + c);
            if (r) return;
            if (!(h != null && h.id)) throw Error();
            t.value.userId = h.id, a.value = [h.companyName, h.firstName, h.lastName].filter(Boolean).join(" ") || c;
          } catch {
            r || (n.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      o(() => {
        r = !0, clearTimeout(d);
      });
    }), (i, s) => (u(), m("div", Yf, [
      v("p", null, f(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      v("div", Qf, [
        M(Ze, {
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
        M(Ze, {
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
      a.value ? (u(), m("strong", Zf, f(a.value) + " · " + f(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + f(e.t("ریال", "IRR")), 1)) : P("", !0),
      n.value ? (u(), m("small", _f, f(n.value), 1)) : P("", !0)
    ]));
  }
}, tv = ["data-relation"], lv = { key: 1 }, av = ["required"], Ta = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ ft(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), a = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), n = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = T([]), o = T(!1), c = T(!1), r = T(1), d = T(1), h = T("");
    let p, g = 0;
    function y(b) {
      var R, V, B, N, J;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const D = t.kind === "Address" ? [b.title, (R = b.city) == null ? void 0 : R.name, b.address] : t.kind === "Phone" ? [b.title, b.number] : [(V = b.item) == null ? void 0 : V.title, (B = b.item) == null ? void 0 : B.code, (N = b.saleType) == null ? void 0 : N.title, b.fee, (J = b.currency) == null ? void 0 : J.title];
        return { value: b.id, label: D.filter((se) => se != null && se !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const D = new Date(b.date || b.createdAt), se = Number.isNaN(D.valueOf()) ? "" : D.toLocaleDateString(t.t("fa-IR", "en")), ce = Number(b.amount ?? b.netPrice ?? b.totalAmount), ge = b.number || b.providerTrackingCode || b.providerPaymentId || String(b.id).slice(-8);
        return { value: b.id, label: [ge, b.provider, se, Number.isFinite(ce) ? ce.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const U = i ? b.displayName || b.name : a ? [b.firstName, b.lastName, b.companyName].filter(Boolean).join(" ") : b.title || b.name;
      return { value: b.id, label: [U, b.code, a && (b.phoneNumber || b.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: b.barcode || "" };
    }
    function $(b = "", U = 1) {
      h.value = b, b = b.trim().replace(/[۰-۹٠-٩]/g, (B) => B.charCodeAt(0) & 15), clearTimeout(p);
      const R = ++g, V = l.value;
      p = setTimeout(async () => {
        c.value = !0;
        try {
          const B = !b || !a && t.kind !== "Item" ? [""] : a ? /^\d/.test(b) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], N = await Promise.all(B.map((se) => Je(n + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + U + (se ? "&" + se + "=" + encodeURIComponent(b) : "")))), J = new Map(N.flatMap((se) => se.items || []).map((se) => [se.id, y(se)])), D = Math.max(1, ...N.map((se) => Math.ceil(se.totalCount / (se.pageSize || 100)) || 1));
          if (V && !J.has(V)) {
            const se = s.value.find((ce) => ce.value === V);
            J.set(V, se || (i ? { value: V, label: t.t("انتخاب قبلی", "Previous selection") } : y(await Je(n + "/" + encodeURIComponent(V)))));
          }
          R === g && (r.value = U, d.value = D, s.value = [...J.values()], o.value = !1);
        } catch {
          R === g && (o.value = !0);
        } finally {
          R === g && (c.value = !1);
        }
      }, b ? 260 : 0);
    }
    function C(b) {
      (a || t.kind === "Item") && $(b);
    }
    return Ke(l, () => {
      (!s.value.length || l.value && !s.value.some((b) => b.value === l.value)) && $();
    }, { immediate: !0 }), Gt(() => {
      clearTimeout(p), g++;
    }), (b, U) => o.value ? (u(), m("label", lv, [
      W(f(e.label), 1),
      be(v("input", {
        "onUpdate:modelValue": U[2] || (U[2] = (R) => l.value = R),
        required: e.required,
        dir: "ltr"
      }, null, 8, av), [
        [Be, l.value]
      ]),
      v("small", null, f(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (u(), m("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      M(Ht, {
        modelValue: l.value,
        "onUpdate:modelValue": U[0] || (U[0] = (R) => l.value = R),
        label: e.label,
        options: s.value,
        loading: c.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: H(a) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: C
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      d.value > 1 ? (u(), ve(H(ma), {
        key: 0,
        "model-value": r.value,
        total: d.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": U[1] || (U[1] = (R) => $(h.value, R))
      }, null, 8, ["model-value", "total", "label", "locale"])) : P("", !0)
    ], 8, tv));
  }
}, nv = {
  key: 0,
  role: "alert"
}, Oo = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ ft(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), a = T([]), n = T(!1), i = T(!1);
    return Ke(() => t.customer, async (s, o, c) => {
      let r = !1;
      if (c(() => {
        r = !0;
      }), o && o !== s && (l.value = ""), a.value = [], i.value = n.value = !1, !!s) {
        n.value = !0;
        try {
          const d = await Je("/v1/api/Customer/" + encodeURIComponent(s));
          if (r) return;
          a.value = (d.addresses || []).map((h) => {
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
      M(Ht, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (c) => l.value = c),
        label: e.t("نشانی مشتری", "Customer address"),
        options: a.value,
        required: e.required,
        loading: n.value,
        searchable: "",
        clearable: "",
        disabled: !e.customer || n.value,
        placeholder: e.t("انتخاب نشانی", "Select address")
      }, null, 8, ["modelValue", "label", "options", "required", "loading", "disabled", "placeholder"]),
      i.value ? (u(), m("small", nv, f(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : P("", !0)
    ]));
  }
}, iv = { class: "invoice-editor wide" }, sv = { class: "op-fields" }, ov = ["min", "required", "name", "onUpdate:modelValue"], uv = { class: "wide" }, rv = { class: "op-fields" }, dv = ["onUpdate:modelValue"], cv = ["onUpdate:modelValue"], fv = ["onClick"], vv = { class: "invoice-totals" }, mv = {
  key: 0,
  role: "alert"
}, hv = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ ft(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var c;
    const t = yt(e, "modelValue"), l = () => ({ quantity: 1, fee: 0, discount: 0 });
    (c = t.value.items) != null && c.length || (t.value.items = [l()]);
    const a = ["quantity", "fee", "discount", "tax", "duty", "addition"], n = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (r) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(r), s = (r) => Number(r.toFixed(6)), o = te(() => t.value.items.some((r) => r.netPrice < 0 || !Number.isSafeInteger(Math.trunc(r.price)) || !Number.isSafeInteger(Math.trunc(r.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return Ke(() => t.value.items, (r) => {
      for (const d of r)
        d.price = s((d.quantity || 0) * (d.fee || 0)), d.netPrice = s(d.price - (d.discount || 0) + (d.tax || 0) + (d.duty || 0) + (d.addition || 0));
      for (const d of n) t.value[d] = s(r.reduce((h, p) => h + (p[d] || 0), 0));
    }, { deep: !0, immediate: !0 }), (r, d) => (u(), m("div", iv, [
      v("div", sv, [
        (u(), m(q, null, ue([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, p]) => M(Ta, {
          key: h,
          kind: p,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : H(At)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (g) => t.value[h] = g
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        M(Oo, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": d[0] || (d[0] = (h) => t.value.addressId = h),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (u(!0), m(q, null, ue(t.value.items, (h, p) => (u(), m("fieldset", {
        key: p,
        class: "op-fields nested-row"
      }, [
        v("legend", null, f(e.t("قلم", "Line")) + " " + f(i(p + 1)), 1),
        M(Ta, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: h.itemId,
          "onUpdate:modelValue": (g) => h.itemId = g
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (u(), m(q, null, ue(a, (g) => v("label", { key: g }, [
          W(f(H(At)(g, e.t)), 1),
          be(v("input", {
            type: "number",
            step: "0.000001",
            min: g === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(g),
            name: g,
            "onUpdate:modelValue": (y) => h[g] = y
          }, null, 8, ov), [
            [
              Be,
              h[g],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        v("details", uv, [
          v("summary", null, f(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          v("div", rv, [
            M(Ta, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: h.stockId,
              "onUpdate:modelValue": (g) => h.stockId = g
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            v("label", null, [
              W(f(H(At)("tracingId", e.t)), 1),
              be(v("input", {
                "onUpdate:modelValue": (g) => h.tracingId = g
              }, null, 8, dv), [
                [Be, h.tracingId]
              ])
            ]),
            v("label", null, [
              W(f(H(At)("secondaryQuantity", e.t)), 1),
              be(v("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (g) => h.secondaryQuantity = g
              }, null, 8, cv), [
                [
                  Be,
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
        }, f(e.t("حذف ردیف", "Remove line")), 9, fv)) : P("", !0)
      ]))), 128)),
      v("button", {
        type: "button",
        class: "link",
        onClick: d[1] || (d[1] = (h) => t.value.items.push(l()))
      }, f(e.t("افزودن ردیف", "Add line")), 1),
      v("div", vv, [
        (u(), m(q, null, ue(n, (h) => v("span", { key: h }, f(H(At)(h, e.t)) + " · " + f(i(t.value[h])), 1)), 64))
      ]),
      o.value ? (u(), m("p", mv, f(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : P("", !0)
    ]));
  }
}, pv = { class: "commerce-doc" }, yv = { class: "paper-title" }, gv = { key: 0 }, bv = ["disabled"], kv = {
  key: 0,
  role: "alert"
}, wv = { class: "paper-meta" }, Cv = { key: 0 }, $v = { key: 0 }, Sv = { scope: "row" }, xv = { key: 0 }, Vv = { key: 1 }, Iv = ["data-label"], Pv = { key: 0 }, Tv = { class: "paper-foot" }, Uv = { class: "paper-note" }, Av = { key: 0 }, Ev = { key: 1 }, Ov = { class: "paper-sign" }, Rv = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, l = t.t("fa-IR", "en"), a = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), n = (N) => N == null ? "—" : a.format(N), i = (N) => N && !isNaN(Date.parse(N)) ? new Date(N).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = T(), c = T(), r = T(!1), d = T({}), h = te(() => t.module === "payment"), p = te(() => t.module === "invoice"), g = te(() => h.value ? t.t("گزارش پرداخت", "Payment report") : p.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), y = te(() => {
      var N, J;
      return (J = (N = o.value) == null ? void 0 : N.addresses) == null ? void 0 : J.find((D) => D.id === t.record.addressId);
    }), $ = te(() => {
      var N, J, D;
      return [(N = o.value) == null ? void 0 : N.companyName, (J = o.value) == null ? void 0 : J.firstName, (D = o.value) == null ? void 0 : D.lastName].filter(Boolean).join(" ");
    }), C = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], b = te(() => C.filter(([N]) => {
      var J;
      return !["tax", "addition", "duty", "discount"].includes(N) || ((J = t.record.items) == null ? void 0 : J.some((D) => Number(D[N])));
    })), U = te(() => C.slice(2).filter(([N]) => t.record[N] != null && (N === "price" || N === "netPrice" || Number(t.record[N])))), R = te(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : p.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    Ke(() => t.record, async (N, J, D) => {
      let se = !1;
      D(() => se = !0), r.value = !0, o.value = c.value = null, d.value = {};
      const ce = (L, ie, ke) => ke && s.has(L) ? Je("/v1/api/" + ie + "/" + encodeURIComponent(ke)).catch(() => null) : null, [ge, G] = await Promise.all([ce("customers", "Customer", N.customerId), ce("inventory", "Currency", N.currencyId)]);
      if (se) return;
      o.value = ge, c.value = G;
      const z = [...new Set((N.items || []).filter((L) => !L.itemTitle && L.itemId).map((L) => L.itemId))];
      for (; z.length && !se; )
        await Promise.all(z.splice(0, 4).map(async (L) => {
          const ie = await ce("inventory", "Item", L);
          se || (d.value[L] = ie);
        }));
      se || (r.value = !1);
    }, { immediate: !0 });
    function V(N) {
      var D;
      const J = N.productCode || ((D = d.value[N.itemId]) == null ? void 0 : D.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(J) ? "" : J;
    }
    function B() {
      window.print();
    }
    return (N, J) => {
      var D, se, ce, ge, G;
      return u(), m("div", pv, [
        v("div", yv, [
          v("strong", null, [
            W(f(g.value) + " ", 1),
            e.record.number != null ? (u(), m("bdi", gv, "#" + f(n(e.record.number)), 1)) : P("", !0)
          ]),
          v("span", null, f(i(e.record.date || e.record.createdAt)), 1),
          v("b", null, f(R.value), 1),
          v("button", {
            type: "button",
            disabled: r.value,
            onClick: B
          }, f(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, bv)
        ]),
        h.value ? (u(), m(q, { key: 0 }, [
          v("p", null, f(e.t("درگاه", "Provider")) + " · " + f(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          v("p", null, [
            W(f(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            v("bdi", null, f(e.record.providerTrackingCode || "—"), 1)
          ]),
          v("strong", null, f(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + f(n(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (u(), m("p", kv, f(e.record.lastOrchestrationError), 1)) : P("", !0)
        ], 64)) : (u(), m(q, { key: 1 }, [
          v("div", wv, [
            v("p", null, [
              W(f(e.t("خریدار", "Buyer")) + " · " + f($.value || "—") + " ", 1),
              v("bdi", null, f((D = o.value) == null ? void 0 : D.phone), 1)
            ]),
            y.value ? (u(), m("p", Cv, [
              W(f((se = y.value.city) == null ? void 0 : se.name) + " " + f(y.value.address) + " ", 1),
              v("bdi", null, f(y.value.postalCode), 1)
            ])) : P("", !0),
            v("p", null, [
              W(f(e.t("واحد پول", "Currency")) + " · " + f(((ce = c.value) == null ? void 0 : ce.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (u(), m("span", $v, " · " + f(e.t("نرخ", "Rate")) + " " + f(n(e.record.rate)), 1)) : P("", !0)
            ])
          ]),
          v("table", null, [
            v("thead", null, [
              v("tr", null, [
                v("th", null, f(e.t("شرح کالا", "Item")), 1),
                (u(!0), m(q, null, ue(b.value, ([z, L, ie]) => (u(), m("th", { key: z }, f(e.t(L, ie)), 1))), 128))
              ])
            ]),
            v("tbody", null, [
              (u(!0), m(q, null, ue(e.record.items, (z, L) => {
                var ie;
                return u(), m("tr", { key: L }, [
                  v("th", Sv, [
                    W(f(n(L + 1)) + " · " + f(z.itemTitle || ((ie = d.value[z.itemId]) == null ? void 0 : ie.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    V(z) ? (u(), m("small", xv, f(V(z)), 1)) : P("", !0),
                    z.secondaryQuantity != null ? (u(), m("small", Vv, f(e.t("تعداد دوم", "Secondary quantity")) + " " + f(n(z.secondaryQuantity)), 1)) : P("", !0)
                  ]),
                  (u(!0), m(q, null, ue(b.value, ([ke, X, S]) => (u(), m("td", {
                    key: ke,
                    "data-label": e.t(X, S)
                  }, f(n(z[ke])), 9, Iv))), 128))
                ]);
              }), 128))
            ])
          ]),
          (ge = e.record.items) != null && ge.length ? P("", !0) : (u(), m("p", Pv, f(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          v("div", Tv, [
            v("div", Uv, [
              v("strong", null, f(e.t("تعداد اقلام", "Lines")) + " · " + f(n(((G = e.record.items) == null ? void 0 : G.length) || 0)), 1),
              e.record.description ? (u(), m("p", Av, f(e.record.description), 1)) : P("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (u(), m("p", Ev, f(e.record.notes), 1)) : P("", !0)
            ]),
            v("dl", null, [
              (u(!0), m(q, null, ue(U.value, ([z, L, ie]) => (u(), m("div", { key: z }, [
                v("dt", null, f(e.t(L, ie)), 1),
                v("dd", null, f(n(e.record[z])), 1)
              ]))), 128))
            ])
          ]),
          v("div", Ov, [
            W(f(e.t("امضای فروشنده", "Seller signature")) + " ", 1),
            v("span", null, f(e.t("امضای خریدار", "Buyer signature")), 1)
          ])
        ], 64))
      ]);
    };
  }
}, Mv = { key: 0 }, Nv = { key: 1 }, jv = {
  key: 0,
  class: "record-group"
}, qv = { key: 2 }, Dv = { key: 3 }, Ln = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const a = Qs("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (u(), m("span", Mv, f("—"))) : Array.isArray(e.value) ? (u(), m("ol", Nv, [
        (u(!0), m(q, null, ue(e.value, (n, i) => (u(), m("li", { key: i }, [
          n && typeof n == "object" ? (u(), m("details", jv, [
            v("summary", null, f(n.title || n.name || n.subject || n.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            M(a, {
              value: n,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (u(), ve(a, {
            key: 1,
            value: n,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (u(), m("dl", qv, [
        (u(!0), m(q, null, ue(e.value, (n, i) => (u(), m(q, { key: i }, [
          v("dt", null, f(H(At)(i, e.t)), 1),
          v("dd", null, [
            M(a, {
              value: n,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (u(), m("bdi", Dv, f(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, Lv = { class: "record-details" }, Fv = ["open"], Bv = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, l = te(() => {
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
    return (a, n) => (u(), m("div", Lv, [
      (u(!0), m(q, null, ue(l.value, (i) => (u(), m("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        v("summary", null, f(i.name), 1),
        M(Ln, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, Fv))), 128))
    ]));
  }
};
function Jt(e, t = !0) {
  const l = document.documentElement.lang === "fa", a = document.activeElement, n = document.createElement("div");
  return document.body.append(n), new Promise((i) => {
    let s = !1;
    function o(d) {
      s || (s = !0, window.removeEventListener("hashchange", c), r.unmount(), n.remove(), a instanceof HTMLElement && a.focus(), i(d));
    }
    const c = () => o(!1), r = ra({ render: () => pe(Kt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": c,
      class: "confirm-action"
    }, () => [pe("p", { dir: "auto" }, e), pe("div", { class: "confirm-buttons" }, [
      pe(at, { variant: "outline", onClick: c }, () => l ? "انصراف" : "Cancel"),
      pe(at, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", c), r.mount(n);
  });
}
const zv = {
  key: 0,
  role: "alert"
}, Hv = {
  key: 1,
  class: "queued-files"
}, Wv = ["disabled", "aria-label", "onClick"], Kv = { class: "write-bar" }, Jv = ["disabled", "aria-label"], Gv = ["disabled", "aria-label", "placeholder"], Xv = ["disabled"], Yv = ["disabled", "aria-label"], Qv = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ ft(["busy", "t"], {
    modelValue: {},
    modelModifiers: {},
    files: {},
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ ft(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const l = e, a = yt(e, "modelValue"), n = yt(e, "files"), i = t, s = T(), o = T("");
    function c() {
      const r = [...n.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", r.length > 5 || r.some((d) => !d.size || d.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      n.value = r;
    }
    return (r, d) => {
      var h;
      return u(), m("form", {
        class: "composer",
        onSubmit: d[3] || (d[3] = je((p) => i("send"), ["prevent"]))
      }, [
        o.value ? (u(), m("p", zv, f(o.value), 1)) : P("", !0),
        (h = n.value) != null && h.length ? (u(), m("div", Hv, [
          (u(!0), m(q, null, ue(n.value, (p, g) => (u(), m("button", {
            type: "button",
            disabled: e.busy,
            key: g,
            "aria-label": e.t("حذف ", "Remove ") + p.name,
            onClick: (y) => {
              n.value = n.value.filter(($, C) => g !== C), o.value = "";
            }
          }, [
            v("bdi", null, f(p.name), 1),
            M(ze, {
              name: "x",
              size: 15
            })
          ], 8, Wv))), 128))
        ])) : P("", !0),
        v("div", Kv, [
          v("button", {
            class: "send-message",
            disabled: e.busy || !a.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            M(ze, { name: "send" })
          ], 8, Jv),
          be(v("textarea", {
            "onUpdate:modelValue": d[0] || (d[0] = (p) => a.value = p),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: d[1] || (d[1] = nl(je((p) => !e.busy && a.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, Gv), [
            [Be, a.value]
          ]),
          v("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: c
          }, null, 40, Xv),
          v("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: d[2] || (d[2] = (p) => s.value.click())
          }, [
            M(ze, { name: "paperclip" })
          ], 8, Yv)
        ])
      ], 32);
    };
  }
}, Zv = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [a, n] of t)
    l[a] = n;
  return l;
}, _v = {
  key: 0,
  role: "alert"
}, em = ["disabled", "onClick", "aria-pressed"], tm = { class: "avatar" }, lm = ["title"], am = ["disabled"], nm = { key: 0 }, im = { key: 0 }, sm = { class: "chat-head" }, om = ["aria-label", "disabled"], um = { class: "avatar" }, rm = ["disabled", "aria-expanded"], dm = ["disabled"], cm = {
  key: 2,
  class: "ticket-routing"
}, fm = {
  key: 0,
  class: "delegate"
}, vm = { value: "" }, mm = ["value"], hm = ["disabled"], pm = ["disabled"], ym = ["disabled"], gm = ["value"], bm = ["value"], km = ["disabled"], wm = { dir: "auto" }, Cm = ["href"], $m = ["datetime"], Sm = { key: 0 }, xm = ["value", "max", "aria-label"], Vm = {
  key: 1,
  class: "resume-media"
}, Im = ["disabled"], Pm = ["disabled"], Tm = { key: 1 }, Um = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = T([]), a = T(), n = T(""), i = T(), s = T(""), o = T(!1), c = T(!1), r = T(!1), d = T(), h = T();
    let p;
    const g = T(), y = T();
    function $() {
      p = g.value, n.value = g.value.text, i.value = g.value.jobs.map((I) => I.file), g.value = void 0;
    }
    async function C() {
      o.value = !0;
      try {
        await ls(t.base, g.value), g.value = void 0;
      } catch (I) {
        B(I);
      } finally {
        o.value = !1;
      }
    }
    const b = document.documentElement.lang === "fa", U = (I) => b && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[I] || I, R = (I) => new Date(I).toLocaleString(b ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), V = (I, w) => t.base + "/tickets/" + I + (w ? "?id=" + encodeURIComponent(w) : ""), B = (I) => s.value = I.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let N = 1, J, D = 0, se;
    Ke(() => t.initial, (I) => {
      l.value = [...(I == null ? void 0 : I.items) || []], N = 1, r.value = l.value.length < ((I == null ? void 0 : I.totalCount) || 0);
    }, { immediate: !0 });
    async function ce() {
      if (!(!r.value || c.value)) {
        c.value = !0;
        try {
          const I = await Je(V("search") + "?preview=1&pageNumber=" + (N + 1) + "&pageSize=20"), w = new Set(l.value.map((k) => k.id));
          l.value.push(...I.items.filter((k) => !w.has(k.id))), r.value = ++N * 20 < I.totalCount;
        } catch (I) {
          B(I);
        } finally {
          c.value = !1;
        }
      }
    }
    async function ge(I, w = !1) {
      var Z, De, He, Ue, Pe, We, et, he;
      if (!w && ((Z = a.value) == null ? void 0 : Z.ticket.id) === I.id || !w && (n.value || (De = i.value) != null && De.length) && !await Jt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const k = ++D;
      try {
        const Y = await Je(V("find", I.id) + "&view=chat");
        if (k !== D) return;
        const le = !w || ((Ue = (He = a.value) == null ? void 0 : He.messages) == null ? void 0 : Ue.length) !== ((Pe = Y.messages) == null ? void 0 : Pe.length);
        if (a.value = Y, Object.assign(I, Y.ticket, { lastText: (et = (We = Y.messages) == null ? void 0 : We.at(-1)) == null ? void 0 : et.text }), I.unread = 0, !w && (G.value = null, n.value = "", i.value = null, s.value = "", g.value = void 0, t.write)) {
          const x = await Gf(I.id).catch(() => null);
          if (k !== D) return;
          x && !n.value && !((he = i.value) != null && he.length) && (g.value = x);
        }
        await zl(), le && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (Y) {
        k === D && B(Y);
      }
    }
    const G = T(null), z = T([]), L = T("");
    async function ie() {
      var w;
      if (G.value) {
        G.value = null;
        return;
      }
      const I = a.value.ticket;
      G.value = { category: I.category, priority: I.priority }, z.value = [], L.value = "";
      try {
        const k = await Je("/admin/api/ticket-assignees");
        G.value && ((w = a.value) == null ? void 0 : w.ticket.id) === I.id && (z.value = k.filter((Z) => Z.id !== I.assigneeId));
      } catch (k) {
        G.value && B(k);
      }
    }
    const ke = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, X = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function S(I, w = "") {
      var Z, De, He;
      if (o.value) return;
      const k = a.value.ticket.id;
      if (!(I !== "reply" && !await Jt(w ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((Z = z.value.find((Ue) => Ue.id === w)) == null ? void 0 : Z.label) + "؟" : t.t(...X[I])))) {
        o.value = !0, s.value = "";
        try {
          const Ue = I === "triage" ? { id: k, ...G.value } : { id: k };
          w && (Ue.assigneeId = w);
          let Pe;
          I === "reply" && (Ue.text = n.value.trim(), (De = i.value) != null && De.length && (Pe = await Xf(t.base, k, i.value, Ue.text, (We, et) => y.value = { n: We, total: et }), Ue.attachments = Pe.attachments)), await Je(V(I), "post", Ue), G.value = null, I === "reply" && (n.value = "", i.value = null, Pe ? await Pe.clear().catch(() => {
          }) : ((He = p == null ? void 0 : p.jobs[0]) == null ? void 0 : He.params.id) === k && await ls(t.base, p).catch(() => {
          }), p = void 0), await ge(l.value.find((We) => We.id === k), !0);
        } catch (Ue) {
          B(Ue);
        } finally {
          o.value = !1, y.value = void 0;
        }
      }
    }
    return Tt(() => {
      J = new IntersectionObserver((I) => {
        I[0].isIntersecting && ce();
      }), J.observe(d.value), se = setInterval(() => {
        var w;
        const I = l.value.find((k) => {
          var Z;
          return k.id === ((Z = a.value) == null ? void 0 : Z.ticket.id);
        });
        (w = h.value) != null && w.getClientRects().length && I && !o.value && !document.hidden && ge(I, !0);
      }, 3e4);
    }), Gt(() => {
      D++, J.disconnect(), clearInterval(se);
    }), (I, w) => (u(), m(q, null, [
      s.value ? (u(), m("p", _v, f(s.value), 1)) : P("", !0),
      v("div", {
        class: it(["inbox", { reading: a.value }])
      }, [
        v("aside", null, [
          (u(!0), m(q, null, ue(l.value, (k) => {
            var Z;
            return u(), m("button", {
              type: "button",
              key: k.id,
              disabled: o.value,
              onClick: (De) => ge(k),
              "aria-pressed": ((Z = a.value) == null ? void 0 : Z.ticket.id) === k.id
            }, [
              v("span", tm, f((k.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, f(k.ownerName || k.subject), 1),
                v("small", null, f(k.lastText || k.subject), 1)
              ]),
              v("span", {
                class: it(["priority", k.priority])
              }, [
                W(f(U(k.priority)), 1),
                k.unread ? (u(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + f(k.unread.toLocaleString(e.t("fa", "en"))), 9, lm)) : P("", !0)
              ], 2)
            ], 8, em);
          }), 128)),
          v("div", {
            ref_key: "sentinel",
            ref: d
          }, [
            r.value ? (u(), m("button", {
              key: 0,
              disabled: c.value,
              onClick: ce
            }, f(e.t("بیشتر", "More")), 9, am)) : P("", !0)
          ], 512),
          l.value.length ? P("", !0) : (u(), m("p", nm, f(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        a.value ? (u(), m("section", im, [
          v("div", sm, [
            v("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: w[0] || (w[0] = (k) => {
                a.value = null, ht(D) ? D.value++ : D++;
              })
            }, [
              M(ze, { name: "chevron-left" })
            ], 8, om),
            v("span", um, f((a.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            v("strong", null, [
              W(f(a.value.ticket.ownerName), 1),
              v("small", null, f(a.value.ticket.subject), 1)
            ]),
            v("span", {
              class: it(["priority", a.value.ticket.priority])
            }, f(U(a.value.ticket.priority)), 3),
            e.write && a.value.ticket.status !== "Closed" ? (u(), m("button", {
              key: 0,
              disabled: o.value,
              "data-routing": "",
              "aria-expanded": !!G.value,
              onClick: ie
            }, f(a.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, rm)) : P("", !0),
            e.write ? (u(), m("button", {
              key: 1,
              disabled: o.value,
              onClick: w[1] || (w[1] = (k) => S(["Closed", "Resolved"].includes(a.value.ticket.status) ? "reopen" : "close"))
            }, f(["Closed", "Resolved"].includes(a.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, dm)) : P("", !0),
            G.value && e.write ? (u(), m("div", cm, [
              z.value.length ? (u(), m("div", fm, [
                v("label", null, [
                  W(f(e.t("مسئول جدید", "New assignee")), 1),
                  M(Qe, null, {
                    default: oe(() => [
                      be(v("select", {
                        "onUpdate:modelValue": w[2] || (w[2] = (k) => L.value = k),
                        name: "assigneeId"
                      }, [
                        v("option", vm, f(e.t("انتخاب همکار", "Select staff")), 1),
                        (u(!0), m(q, null, ue(z.value, (k) => (u(), m("option", {
                          key: k.id,
                          value: k.id
                        }, f(k.label), 9, mm))), 128))
                      ], 512), [
                        [nt, L.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                v("button", {
                  "data-delegate": "",
                  disabled: o.value || !L.value || L.value === a.value.ticket.assigneeId,
                  onClick: w[3] || (w[3] = (k) => S("assign", L.value))
                }, f(e.t("واگذاری", "Assign")), 9, hm)
              ])) : P("", !0),
              a.value.ticket.status !== "Resolved" ? (u(), m("button", {
                key: 1,
                disabled: o.value,
                "data-resolve": "",
                onClick: w[4] || (w[4] = (k) => S("resolve"))
              }, f(e.t("حل شد", "Resolve")), 9, pm)) : P("", !0),
              v("button", {
                disabled: o.value,
                "data-assign": "",
                onClick: w[5] || (w[5] = (k) => S(a.value.ticket.assigneeId ? "release" : "assign"))
              }, f(a.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, ym),
              v("label", null, [
                W(f(e.t("دسته", "Category")), 1),
                M(Qe, null, {
                  default: oe(() => [
                    be(v("select", {
                      name: "category",
                      "onUpdate:modelValue": w[6] || (w[6] = (k) => G.value.category = k)
                    }, [
                      (u(), m(q, null, ue(ke, (k, Z) => v("option", { value: Z }, f(e.t(k, Z)), 9, gm)), 64))
                    ], 512), [
                      [nt, G.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("label", null, [
                W(f(e.t("اولویت", "Priority")), 1),
                M(Qe, null, {
                  default: oe(() => [
                    be(v("select", {
                      name: "priority",
                      "onUpdate:modelValue": w[7] || (w[7] = (k) => G.value.priority = k)
                    }, [
                      (u(), m(q, null, ue(["Low", "Normal", "High", "Urgent"], (k) => v("option", { value: k }, f(U(k)), 9, bm)), 64))
                    ], 512), [
                      [nt, G.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("button", {
                disabled: o.value,
                "data-triage": "",
                onClick: w[8] || (w[8] = (k) => S("triage"))
              }, f(e.t("ذخیره", "Save")), 9, km)
            ])) : P("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (u(!0), m(q, null, ue(a.value.messages, (k) => (u(), m("article", {
              key: k.id,
              class: it({ out: k.author === "Support", note: k.isInternal })
            }, [
              v("b", null, f(k.authorName) + " " + f(k.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", wm, f(k.text), 1),
              (u(!0), m(q, null, ue(H(Ao)(k), (Z, De) => (u(), m("a", {
                key: Z,
                href: V("download", a.value.ticket.id) + "&file=" + encodeURIComponent(Z.slice(6)),
                download: ""
              }, f(e.t("دریافت پیوست", "Download")) + " " + f((De + 1).toLocaleString(e.t("fa", "en"))), 9, Cm))), 128)),
              v("time", {
                datetime: k.postedAtUtc
              }, [
                W(f(R(k.postedAtUtc)), 1),
                k.author === "Support" && !k.isInternal ? (u(), m("span", Sm, " · " + f(k.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : P("", !0)
              ], 8, $m)
            ], 2))), 128))
          ], 512),
          y.value ? (u(), m("progress", {
            key: 0,
            value: y.value.n,
            max: y.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, xm)) : P("", !0),
          g.value ? (u(), m("div", Vm, [
            v("span", null, f(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + f(g.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("پیوست", "files")), 1),
            v("button", {
              disabled: o.value,
              onClick: $
            }, f(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, Im),
            v("button", {
              disabled: o.value,
              onClick: C
            }, f(e.t("حذف پیش‌نویس", "Discard draft")), 9, Pm)
          ])) : e.write && a.value.ticket.status !== "Closed" ? (u(), ve(Qv, {
            key: 2,
            modelValue: n.value,
            "onUpdate:modelValue": w[9] || (w[9] = (k) => n.value = k),
            files: i.value,
            "onUpdate:files": w[10] || (w[10] = (k) => i.value = k),
            busy: o.value,
            t: e.t,
            onSend: w[11] || (w[11] = (k) => S("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : P("", !0)
        ])) : (u(), m("p", Tm, f(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, Am = /* @__PURE__ */ Zv(Um, [["__scopeId", "data-v-4c279c77"]]), Em = ["title", "aria-label"], xt = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (u(), m("button", {
      type: "button",
      class: it(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      M(ze, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, Em));
  }
}, Om = { class: "ck-choice" }, Rm = ["value"], Mm = ["aria-checked", "indeterminate", "role"], cl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ ft({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue");
    return (l, a) => (u(), m("label", Om, [
      e.kind === "radio" ? be((u(), m("input", rl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": a[0] || (a[0] = (n) => t.value = n),
        value: e.option
      }, l.$attrs), null, 16, Rm)), [
        [xo, t.value]
      ]) : be((u(), m("input", rl({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": a[1] || (a[1] = (n) => t.value = n),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Mm)), [
        [Fa, t.value]
      ]),
      $t(l.$slots, "default")
    ]));
  }
}), Fl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, a = t, n = T(!1), i = T(!1);
    let s;
    function o() {
      clearTimeout(s), n.value = i.value = !1, a("dismiss");
    }
    return Ke(() => [l.message, l.duration, l.tone, n.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !n.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), ni(() => clearTimeout(s)), (c, r) => e.message ? (u(), ve(H(xl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: r[0] || (r[0] = (d) => n.value = !0),
      onMouseleave: r[1] || (r[1] = (d) => n.value = !1),
      onFocusin: r[2] || (r[2] = (d) => i.value = !0),
      onFocusout: r[3] || (r[3] = (d) => i.value = !1),
      onKeydown: nl(o, ["esc"])
    }, {
      default: oe(() => [
        W(f(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : P("", !0);
  }
};
async function Fn(e, t) {
  const l = [];
  for (let a = 1; ; a++) {
    const n = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + a, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!n.ok) throw Error();
    const i = await n.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function as(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const Nm = { class: "contacts" }, jm = { class: "op-actions" }, qm = { class: "place-actions" }, Dm = { class: "op-fields" }, Lm = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, a = T(""), n = T(null), i = T([]), s = T(!1), o = T(""), c = T(""), r = te(() => a.value === "Phone"), d = te(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = te(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), p = te(() => h.value.map((C) => ({ key: C, label: At(C, e.t), width: C === "address" ? 280 : 155, format: (b) => typeof b == "boolean" ? b ? e.t("بله", "Yes") : e.t("خیر", "No") : b })));
    function g(C) {
      a.value = C, n.value = null, o.value = c.value = "";
    }
    async function y(C = {}) {
      var b, U;
      if (o.value = c.value = "", n.value = { ...C, cityId: (b = C.city) == null ? void 0 : b.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await Fn("City")).map((R) => {
            var V, B, N;
            return { value: R.id, label: [R.name, (V = R.province) == null ? void 0 : V.name, (N = (B = R.province) == null ? void 0 : B.country) == null ? void 0 : N.name].filter(Boolean).join(" · ") };
          }), (U = C.city) != null && U.id && !i.value.some((R) => R.value === C.city.id) && i.value.push({ value: C.city.id, label: C.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function $(C, b = !1) {
      if (!e.write || s.value || !C || b && !await Jt(e.t("حذف شود؟ ", "Delete? ") + (C.number || C.title || C.address))) return;
      const U = { customerId: e.customer.id };
      for (const R of h.value) U[R] = C[R];
      r.value || (U.cityId = C.cityId), s.value = !0;
      try {
        await Je("/v1/api/" + a.value + (C.id ? "/" + C.id : ""), b ? "delete" : C.id ? "put" : "post", b ? void 0 : Ba(U)), n.value = null, o.value = "", c.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (R) {
        o.value = R.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (C, b) => (u(), m("div", Nm, [
      v("div", jm, [
        M(at, {
          disabled: s.value,
          variant: "outline",
          onClick: b[0] || (b[0] = (U) => g("Phone"))
        }, {
          default: oe(() => {
            var U;
            return [
              W(f(e.t("تلفن‌ها", "Phones")) + " (" + f(((U = e.customer.phones) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        M(at, {
          disabled: s.value,
          variant: "outline",
          onClick: b[1] || (b[1] = (U) => g("Address"))
        }, {
          default: oe(() => {
            var U;
            return [
              W(f(e.t("نشانی‌ها", "Addresses")) + " (" + f(((U = e.customer.addresses) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      n.value ? P("", !0) : (u(), ve(Fl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: b[2] || (b[2] = (U) => o.value = "")
      }, null, 8, ["message"])),
      M(Fl, {
        message: c.value,
        tone: "success",
        duration: 5e3,
        onDismiss: b[3] || (b[3] = (U) => c.value = "")
      }, null, 8, ["message"]),
      a.value && (!n.value || r.value) ? (u(), ve(Vl, {
        key: a.value,
        title: d.value,
        columns: p.value,
        rows: (r.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: oe(() => [
          e.write ? (u(), ve(at, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: b[4] || (b[4] = (U) => y())
          }, {
            default: oe(() => [
              W(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : P("", !0)
        ]),
        actions: oe(({ row: U }) => [
          v("div", qm, [
            M(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (R) => y(U)
            }, null, 8, ["label", "disabled", "onClick"]),
            M(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (R) => $(U, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : P("", !0),
      n.value ? (u(), ve(_s(r.value ? Kt : "div"), rl({ key: 2 }, r.value ? { modelValue: !0, title: d.value } : {}, {
        "onUpdate:modelValue": b[18] || (b[18] = (U) => {
          n.value = null, o.value = "";
        })
      }), {
        default: oe(() => [
          v("form", {
            onSubmit: b[17] || (b[17] = je((U) => $(n.value), ["prevent"]))
          }, [
            o.value ? (u(), ve(H(xl), {
              key: 0,
              tone: "danger"
            }, {
              default: oe(() => [
                W(f(o.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            v("div", Dm, [
              r.value ? (u(), m(q, { key: 0 }, [
                M(Ze, {
                  modelValue: n.value.number,
                  "onUpdate:modelValue": b[5] || (b[5] = (U) => n.value.number = U),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                M(Ze, {
                  modelValue: n.value.type,
                  "onUpdate:modelValue": b[6] || (b[6] = (U) => n.value.type = U),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                M(cl, {
                  modelValue: n.value.isPrimary,
                  "onUpdate:modelValue": b[7] || (b[7] = (U) => n.value.isPrimary = U)
                }, {
                  default: oe(() => [
                    W(f(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (u(), m(q, { key: 1 }, [
                M(Ze, {
                  modelValue: n.value.title,
                  "onUpdate:modelValue": b[8] || (b[8] = (U) => n.value.title = U),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                M(Ht, {
                  modelValue: n.value.cityId,
                  "onUpdate:modelValue": b[9] || (b[9] = (U) => n.value.cityId = U),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                M(Ze, {
                  modelValue: n.value.address,
                  "onUpdate:modelValue": b[10] || (b[10] = (U) => n.value.address = U),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                M(Ze, {
                  modelValue: n.value.postalCode,
                  "onUpdate:modelValue": b[11] || (b[11] = (U) => n.value.postalCode = U),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                M(Ze, {
                  modelValue: n.value.latitude,
                  "onUpdate:modelValue": b[12] || (b[12] = (U) => n.value.latitude = U),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                M(Ze, {
                  modelValue: n.value.longitude,
                  "onUpdate:modelValue": b[13] || (b[13] = (U) => n.value.longitude = U),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                M(cl, {
                  modelValue: n.value.isMain,
                  "onUpdate:modelValue": b[14] || (b[14] = (U) => n.value.isMain = U)
                }, {
                  default: oe(() => [
                    W(f(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              M(Ze, {
                modelValue: n.value.description,
                "onUpdate:modelValue": b[15] || (b[15] = (U) => n.value.description = U),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            M(at, {
              type: "submit",
              busy: s.value
            }, {
              default: oe(() => [
                W(f(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            M(at, {
              variant: "outline",
              disabled: s.value,
              onClick: b[16] || (b[16] = (U) => {
                n.value = null, o.value = "";
              })
            }, {
              default: oe(() => [
                W(f(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : P("", !0)
    ]));
  }
}, Fm = ["multiple", "accept", "disabled"], Bm = ["disabled"], zm = {
  key: 0,
  class: "queued-files"
}, Hm = ["disabled", "onClick", "aria-label"], Wm = ["aria-label", "disabled"], Km = {
  key: 2,
  role: "alert"
}, vi = {
  __name: "DropFile",
  props: /* @__PURE__ */ ft({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), a = T(), n = T(!1), i = T(""), s = document.documentElement.lang === "fa";
    function o(c) {
      if (i.value = "", t.max === 1 && (l.value = null), !(c != null && c.length)) return;
      if (t.max > 1) {
        const d = [...l.value || [], ...c];
        d.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : d.some((h) => !h.size || h.size > (t.limit || (h.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = d, a.value.value = "";
        return;
      }
      const r = c[0];
      c.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((d) => d.startsWith(".") ? r.name.toLowerCase().endsWith(d) : d === r.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : r.size > (t.limit || (r.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = r, a.value.value = "";
    }
    return (c, r) => {
      var d;
      return u(), m("div", {
        class: it(["drop-file", { over: n.value }]),
        onDragover: r[3] || (r[3] = je((h) => n.value = !e.disabled, ["prevent"])),
        onDragleave: r[4] || (r[4] = (h) => n.value = !1),
        onDrop: r[5] || (r[5] = je((h) => {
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
        }, null, 40, Fm),
        v("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: r[1] || (r[1] = (h) => a.value.click())
        }, [
          r[6] || (r[6] = Cr('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          v("span", null, [
            v("strong", null, f(e.max === 1 && l.value ? l.value.name : e.label), 1),
            v("small", null, f(e.max === 1 && l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, Bm),
        e.max > 1 && ((d = l.value) != null && d.length) ? (u(), m("div", zm, [
          (u(!0), m(q, null, ue(l.value, (h, p) => (u(), m("button", {
            key: p,
            type: "button",
            disabled: e.disabled,
            onClick: (g) => l.value = l.value.filter((y, $) => $ !== p),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, f(h.name), 1),
            M(ze, { name: "trash" })
          ], 8, Hm))), 128))
        ])) : P("", !0),
        e.max === 1 && l.value ? (u(), m("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: r[2] || (r[2] = (h) => l.value = null)
        }, [
          M(ze, { name: "trash" })
        ], 8, Wm)) : P("", !0),
        i.value ? (u(), m("small", Km, f(i.value), 1)) : P("", !0)
      ], 34);
    };
  }
}, Jm = { class: "operation-date" }, Gm = ["aria-label", "value", "disabled", "required"], Xm = ["name", "value"], Ym = {
  __name: "OperationDate",
  props: /* @__PURE__ */ ft([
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
    const t = e, l = yt(e, "modelValue"), a = T(""), n = T("");
    Ke(
      l,
      (s) => {
        if (!s || !t.withTime) {
          a.value = s || "", n.value = "";
          return;
        }
        const o = new Date(s);
        if (!Number.isFinite(o.getTime())) return;
        const c = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        a.value = c.slice(0, 10), n.value = c.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(s, o) {
      a.value = s, n.value = s ? o : "", l.value = t.withTime && s ? (/* @__PURE__ */ new Date(s + "T" + (o || "00:00"))).toISOString() : s;
    }
    return (s, o) => (u(), m("div", Jm, [
      M(za, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": a.value,
        "onUpdate:modelValue": o[0] || (o[0] = (c) => i(c, n.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (u(), m("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: n.value,
        disabled: !a.value,
        required: !!a.value,
        onChange: o[1] || (o[1] = (c) => i(a.value, c.target.value))
      }, null, 40, Gm)) : P("", !0),
      v("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, Xm)
    ]));
  }
}, Qm = ["data-array"], Zm = ["checked", "onChange"], _m = ["disabled", "onClick"], eh = ["disabled"], th = {
  key: 1,
  class: "wide"
}, lh = {
  key: 1,
  class: "op-fields"
}, ah = { key: 5 }, nh = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, ih = ["name", "required"], sh = ["value"], oh = ["name", "required"], uh = { value: !0 }, rh = { value: !1 }, dh = ["name", "minlength", "maxlength", "required"], ch = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], Ca = {
  __name: "OpField",
  props: /* @__PURE__ */ ft(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var r, d;
    const t = e, l = new Set((d = (r = document.querySelector("#app")) == null ? void 0 : r.dataset.pages) == null ? void 0 : d.split(/\s+/)), a = te(() => {
      var $;
      if (i.value.type !== "string") return;
      const h = ($ = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : $[1], p = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), g = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : p && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : p && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], y = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[g] || "inventory";
      return l.has(y) ? g : void 0;
    }), n = yt(e, "modelValue"), i = te(() => Nn(t.doc, t.schema) || {}), s = te(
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
    function c() {
      var h;
      n.value = [
        ...n.value || [],
        ((h = Nn(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, p) => {
      var y, $;
      const g = Qs("OpField", !0);
      return i.value.type === "array" ? (u(), m("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        v("legend", null, f(H(At)(e.field, e.t)), 1),
        (y = i.value.items) != null && y.enum ? (u(!0), m(q, { key: 0 }, ue(i.value.items.enum, (C) => {
          var b;
          return u(), m("label", {
            key: C,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (b = n.value) == null ? void 0 : b.includes(C),
              onChange: (U) => n.value = U.target.checked ? [...n.value || [], C] : n.value.filter((R) => R !== C)
            }, null, 40, Zm),
            W(f(C), 1)
          ]);
        }), 128)) : (u(), m(q, { key: 1 }, [
          (u(!0), m(q, null, ue(n.value, (C, b) => (u(), m("fieldset", {
            class: "nested-row",
            key: b
          }, [
            v("legend", null, f(e.t("ردیف", "Row")) + " " + f((b + 1).toLocaleString(e.t("fa", "en"))), 1),
            M(g, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: n.value[b],
              "onUpdate:modelValue": (U) => n.value[b] = U,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            v("button", {
              type: "button",
              class: "link",
              disabled: n.value.length <= (i.value.minItems || 0),
              onClick: (U) => n.value.splice(b, 1)
            }, f(e.t("حذف ردیف", "Remove row")), 9, _m)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: (($ = n.value) == null ? void 0 : $.length) >= i.value.maxItems,
            onClick: c
          }, f(e.t("افزودن ردیف", "Add row")), 9, eh)
        ], 64))
      ], 8, Qm)) : i.value.properties ? (u(), m("fieldset", th, [
        v("legend", null, f(H(At)(e.field, e.t)), 1),
        n.value ? (u(), m("div", lh, [
          (u(!0), m(q, null, ue(i.value.properties, (C, b) => {
            var U;
            return u(), ve(g, {
              key: b,
              field: b,
              customer: i.value.properties.customerId ? n.value.customerId || "" : void 0,
              schema: C,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (U = i.value.required) == null ? void 0 : U.includes(b),
              modelValue: n.value[b],
              "onUpdate:modelValue": (R) => n.value[b] = R
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (u(), m("button", {
          key: 0,
          type: "button",
          onClick: p[0] || (p[0] = (C) => n.value = {})
        }, f(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && H(l).has("customers") && e.customer !== void 0 ? (u(), ve(Oo, {
        key: 2,
        modelValue: n.value,
        "onUpdate:modelValue": p[1] || (p[1] = (C) => n.value = C),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : a.value ? (u(), ve(Ta, {
        field: e.field,
        key: a.value,
        kind: a.value,
        label: H(At)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: n.value,
        "onUpdate:modelValue": p[2] || (p[2] = (C) => n.value = C)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (u(), ve(Ym, {
        key: 4,
        modelValue: n.value,
        "onUpdate:modelValue": p[3] || (p[3] = (C) => n.value = C),
        field: e.field,
        label: H(At)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (u(), m("label", ah, [
        v("span", null, [
          W(f(H(At)(e.field, e.t)), 1),
          e.required ? (u(), m("b", nh, " *")) : P("", !0)
        ]),
        s.value ? (u(), ve(Qe, { key: 0 }, {
          default: oe(() => [
            be(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[4] || (p[4] = (C) => n.value = C),
              required: e.required
            }, [
              p[8] || (p[8] = v("option", { value: "" }, "—", -1)),
              (u(!0), m(q, null, ue(s.value, (C) => (u(), m("option", { value: C }, f(e.t(o[C] || C, C)), 9, sh))), 256))
            ], 8, ih), [
              [nt, n.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (u(), ve(Qe, { key: 1 }, {
          default: oe(() => [
            be(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[5] || (p[5] = (C) => n.value = C),
              required: e.required
            }, [
              p[9] || (p[9] = v("option", { value: "" }, "—", -1)),
              v("option", uh, f(e.t("بله", "Yes")), 1),
              v("option", rh, f(e.t("خیر", "No")), 1)
            ], 8, oh), [
              [nt, n.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? be((u(), m("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": p[6] || (p[6] = (C) => n.value = C),
          required: e.required
        }, null, 8, dh)), [
          [Be, n.value]
        ]) : be((u(), m("input", {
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
          "onUpdate:modelValue": p[7] || (p[7] = (C) => n.value = C)
        }, null, 8, ch)), [
          [Io, n.value]
        ])
      ]));
    };
  }
}, fh = {
  key: 0,
  role: "alert"
}, vh = {
  key: 1,
  class: "team"
}, mh = { class: "op-actions" }, hh = ["disabled"], ph = { class: "op-fields" }, yh = ["disabled"], gh = ["required"], bh = ["value"], kh = ["disabled"], wh = { key: 2 }, Ch = { key: 3 }, $h = ["onClick"], Sh = ["disabled", "onClick"], xh = { key: 4 }, Vh = { class: "op-actions" }, Ih = ["onClick"], Ph = { key: 5 }, Th = { class: "op-actions" }, ns = "/admin/api/team", Uh = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = T(), l = T(), a = T(), n = T(""), i = T(""), s = T(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await Je(ns, "post", h), l.value = a.value = null, n.value = "", t.value = await Je(ns);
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
    function c(h) {
      a.value = { ...h }, n.value = "", l.value = null;
    }
    async function r(h) {
      await Jt(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: h, remove: !0 });
    }
    const d = {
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
    return Tt(() => o()), (h, p) => {
      var g;
      return u(), m(q, null, [
        i.value ? (u(), m("p", fh, f(i.value), 1)) : P("", !0),
        t.value ? (u(), m("div", vh, [
          v("p", null, f(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", mh, [
            v("button", {
              onClick: p[0] || (p[0] = (y) => {
                l.value = { name: "", scopes: [] }, a.value = null, n.value = "";
              })
            }, [
              M(ze, {
                name: "plus",
                size: 16
              }),
              W(f(e.t("نقش جدید", "New role")), 1)
            ]),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: p[1] || (p[1] = (y) => c({ email: "", roleId: "", active: !0 }))
            }, [
              M(ze, {
                name: "plus",
                size: 16
              }),
              W(f(e.t("همکار جدید", "Add staff")), 1)
            ], 8, hh)
          ]),
          l.value ? (u(), m("form", {
            key: 0,
            onSubmit: p[5] || (p[5] = je((y) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              W(f(e.t("نام نقش", "Role name")), 1),
              be(v("input", {
                required: "",
                "onUpdate:modelValue": p[2] || (p[2] = (y) => l.value.name = y),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  Be,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", ph, [
              (u(!0), m(q, null, ue(t.value.available, (y) => (u(), ve(cl, {
                class: "check",
                key: y,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": p[3] || (p[3] = ($) => l.value.scopes = $),
                value: y
              }, {
                default: oe(() => [
                  W(f(e.t(
                    (y.endsWith(".read") ? "خواندن " : "نوشتن ") + (d[y.split(".")[0]] || y),
                    y
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (u(!0), m(q, null, ue(l.value.scopes.filter((y) => !t.value.available.includes(y)), (y) => (u(), m("small", null, f(y) + " · " + f(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              M(ze, {
                name: "badge-check",
                size: 16
              }),
              W(f(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, yh),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[4] || (p[4] = (y) => l.value = null)
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          a.value ? (u(), m("form", {
            key: 1,
            onSubmit: p[11] || (p[11] = je((y) => o({ member: a.value, password: n.value }), ["prevent"]))
          }, [
            v("label", null, [
              W(f(e.t("ایمیل همکار", "Staff email")), 1),
              be(v("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": p[6] || (p[6] = (y) => a.value.email = y)
              }, null, 512), [
                [
                  Be,
                  a.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("label", null, [
              W(f(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              be(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !a.value.id,
                "onUpdate:modelValue": p[7] || (p[7] = (y) => n.value = y)
              }, null, 8, gh), [
                [Be, n.value]
              ])
            ]),
            v("label", null, [
              W(f(e.t("نقش", "Role")), 1),
              M(Qe, null, {
                default: oe(() => [
                  be(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": p[8] || (p[8] = (y) => a.value.roleId = y),
                    required: ""
                  }, [
                    p[12] || (p[12] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, ue(t.value.roles, (y) => (u(), m("option", {
                      value: y.id
                    }, f(y.name), 9, bh))), 256))
                  ], 512), [
                    [nt, a.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            M(cl, {
              kind: "switch",
              modelValue: a.value.active,
              "onUpdate:modelValue": p[9] || (p[9] = (y) => a.value.active = y)
            }, {
              default: oe(() => [
                W(f(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, [
              M(ze, {
                name: "badge-check",
                size: 16
              }),
              W(f(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, kh),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[10] || (p[10] = (y) => {
                a.value = null, n.value = "";
              })
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          !t.value.roles.length && !l.value ? (u(), m("p", wh, f(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : P("", !0),
          t.value.roles.length ? (u(), m("h3", Ch, f(e.t("نقش‌ها", "Roles")), 1)) : P("", !0),
          (u(!0), m(q, null, ue(t.value.roles, (y) => (u(), m("div", {
            key: y.id,
            class: "op-actions"
          }, [
            v("strong", null, f(y.name), 1),
            v("button", {
              class: "link",
              onClick: ($) => {
                l.value = { ...y, scopes: [...y.scopes] }, a.value = null, n.value = "";
              }
            }, [
              M(ze, {
                name: "pencil",
                size: 16
              }),
              W(f(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, $h),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some(($) => $.roleId === y.id),
              onClick: ($) => r(y)
            }, [
              M(ze, {
                name: "trash",
                size: 16
              }),
              W(f(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Sh)
          ]))), 128)),
          t.value.members.length ? (u(), m("h3", xh, f(e.t("همکاران", "Staff")), 1)) : P("", !0),
          (u(!0), m(q, null, ue(t.value.members, (y) => {
            var $;
            return u(), m("div", Vh, [
              v("bdi", null, f(y.email), 1),
              W(f(($ = t.value.roles.find((C) => C.id === y.roleId)) == null ? void 0 : $.name) + " · " + f(y.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (C) => c(y)
              }, [
                M(ze, {
                  name: "pencil",
                  size: 16
                }),
                W(f(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, Ih)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (u(), m("details", Ph, [
            v("summary", null, f(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (u(!0), m(q, null, ue(t.value.events, (y) => {
              var $;
              return u(), m("div", Th, [
                v("time", null, f(new Date(y.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, f(y.actor === "owner" ? e.t("مالک", "Owner") : (($ = t.value.members.find((C) => C.id === y.actor)) == null ? void 0 : $.email) || y.actor), 1),
                v("bdi", null, f(y.operation), 1),
                v("strong", null, f(y.status), 1)
              ]);
            }), 256))
          ])) : P("", !0)
        ])) : P("", !0)
      ], 64);
    };
  }
}, Ah = ["id"], Eh = { key: 0 }, Oh = {
  key: 1,
  class: "session-bar"
}, Rh = { class: "list-tools" }, Mh = {
  key: 0,
  class: "resource-bar"
}, Nh = ["disabled", "aria-label"], jh = { value: "" }, qh = { value: "wallet" }, Dh = { value: "checkout" }, Lh = {
  key: 1,
  class: "resource-bar"
}, Fh = ["value", "disabled", "aria-label"], Bh = ["value"], zh = { class: "op-actions" }, Hh = ["aria-expanded"], Wh = ["disabled"], Kh = { class: "op-actions" }, Jh = ["data-method"], Gh = { class: "action-heading" }, Xh = { key: 0 }, Yh = ["value", "disabled"], Qh = ["value"], Zh = ["disabled"], _h = {
  key: 0,
  class: "wide"
}, ep = {
  key: 1,
  class: "wide",
  role: "status"
}, tp = { key: 0 }, lp = { key: 0 }, ap = { key: 0 }, np = {
  key: 4,
  class: "dt server-footer"
}, ip = { class: "dt-foot" }, sp = {
  key: 0,
  class: "page-size"
}, op = ["disabled"], up = ["value"], rp = { "aria-live": "polite" }, dp = {
  key: 3,
  class: "op-actions"
}, cp = ["onClick"], fp = {
  key: 4,
  role: "status"
}, vp = ["href"], mp = {
  key: 10,
  role: "note"
}, hp = {
  key: 11,
  class: "op-actions"
}, pp = ["data-action", "disabled", "onClick"], Cn = "/v1/api/Receipt/BasedOnInvoice", yp = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var tt;
    const t = e, l = t.t, a = Ul(), n = Ul([]), i = T(""), s = T({}), o = T({}), c = Ul(), r = Ul(), d = T(!1), h = T(""), p = T(""), g = T(!1), y = T(), $ = T(), C = T(), b = document.querySelector("#app").dataset.grants.split(" "), U = b.includes("owner"), R = U || b.includes(t.module + ".write"), V = te(() => n.value.find((E) => E.key === i.value)), B = new Set((tt = document.querySelector("#app").dataset.pages) == null ? void 0 : tt.split(/\s+/)), N = te(() => {
      var E;
      return ((E = V.value) == null ? void 0 : E.path) === "/v1/api/Order/WalletTopUps";
    }), J = te(() => {
      var E;
      return ((E = V.value) == null ? void 0 : E.key) === "post /v1/api/Invoice" && B.has("customers") && B.has("inventory");
    }), D = T(!1), se = T(!1), ce = te(() => n.value.find((E) => E.path === t.home && E.method === "get") || n.value.find((E) => E.method === "get")), ge = te(() => n.value.filter((E) => E.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(E.path))), G = te(() => n.value.filter((E) => E.method === "get" && (t.module === "referral" ? E.path.endsWith("/search") : E.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(E.resource)))), z = te(() => G.value.includes(V.value)), L = T(), ie = te(() => {
      var E;
      return ((E = V.value) == null ? void 0 : E.path) === "/v1/api/Receipt" && V.value.method === "post";
    }), ke = te(() => {
      var E, F;
      return ((E = V.value) == null ? void 0 : E.path) === Cn && ((F = L.value) == null ? void 0 : F.id);
    }), X = te(() => {
      var E, F;
      return Number(((E = o.value) == null ? void 0 : E.discount) || 0) + (((F = o.value) == null ? void 0 : F.drafts) || []).reduce((me, Oe) => me + Number(Oe.amount || 0), 0);
    }), S = te(() => {
      var E;
      return (ke.value || ie.value) && (!((E = o.value.drafts) != null && E.length) || o.value.drafts.some((F) => {
        var me, Oe;
        return !((me = F.number) != null && me.trim()) || !((Oe = F.bankAccountId) != null && Oe.trim()) || !F.date || !(F.amount > 0);
      }) || !o.value.date || ke.value && X.value !== Number(L.value.netPrice) || ie.value && !o.value.customerId && !o.value.phoneNumber);
    }), I = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function w(E) {
      var Oe, Se;
      const F = (Oe = V.value) == null ? void 0 : Oe.path;
      if (!F || V.value.method !== "get") return;
      const me = ((Se = I[F]) == null ? void 0 : Se[E]) || (z.value && F.endsWith("/Paged") ? F.replace("/Paged", E === "put" ? "/{id}" : "") : null);
      return n.value.find((dt) => dt.method === E && dt.path === me);
    }
    const k = te(() => w("put")), Z = te(() => w("post"));
    function De(E) {
      const F = G.value.find((me) => me.key === E);
      !F || d.value || (D.value = !1, Ue.value = void 0, Ee(F), K());
    }
    function He(E, F) {
      Pe();
      const me = Object.values(E.schema.properties || {});
      se.value = E.method !== "get" && !E.binary && E.schema.type !== "array" && me.length + E.params.length <= 5 && !me.some((Oe) => Oe.$ref || ["object", "array"].includes(Oe.type)), Ee(E, F);
    }
    const Ue = T();
    function Pe() {
      var E;
      j.value && ((E = V.value) == null ? void 0 : E.method) === "get" && (Ue.value = { key: i.value, params: { ...s.value } });
    }
    async function We() {
      const E = Re.value;
      try {
        const F = await Je("/v1/api/Customer/" + encodeURIComponent(E.id));
        if (Re.value !== E) return;
        r.value ? r.value = F : c.value = F;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function et() {
      if (d.value) return;
      se.value = D.value = !1;
      const E = Ue.value;
      Ue.value = void 0, E ? (Ee(n.value.find((F) => F.key === E.key)), s.value = E.params, K()) : ce.value && (Ee(ce.value), K());
    }
    const he = te(() => {
      var Se, dt;
      const E = Re.value;
      if (!E) return [];
      const F = E.orderId || (t.module === "order" ? E.id : null), me = E.invoiceId || (t.module === "invoice" ? E.id : null), Oe = E.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          F,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          Oe,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          me,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          F,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((dt = (Se = V.value) == null ? void 0 : Se.resource) != null && dt.endsWith("Customer")) ? E.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([ct, , , Le]) => Le && ct !== t.anchor && document.getElementById(ct));
    });
    let Y;
    function le([E, F, me, Oe]) {
      const Se = document.getElementById(E);
      Se && (location.hash && (location.hash = E), Se.dispatchEvent(
        new CustomEvent("record", { detail: { path: F, key: me, value: Oe } })
      ), Se.scrollIntoView({ block: "start" }));
    }
    function x() {
      if (!Y || d.value) return;
      const { path: E, key: F, value: me } = Y;
      Y = null;
      const Oe = n.value.find((Se) => Se.method === "get" && Se.path === E);
      Oe && (Ee(Oe), s.value[F] = me, K());
    }
    function A(E) {
      d.value || (Y = E.detail, C.value.open ? x() : C.value.open = !0);
    }
    Tt(() => C.value.addEventListener("record", A)), Gt(() => {
      Y = null;
    });
    const j = te(() => {
      const E = c.value;
      return Array.isArray(E) ? E : Array.isArray(E == null ? void 0 : E.items) && !E.id && !E.ticket ? E.items : Array.isArray(E == null ? void 0 : E.keys) ? E.keys : null;
    }), ae = T({}), _ = te(
      () => {
        var E;
        return ((E = j.value) == null ? void 0 : E.map((F, me) => ({
          ...F,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((Oe) => {
            var Se, dt;
            return ((Se = F[Oe]) == null ? void 0 : Se.title) || ((dt = F[Oe]) == null ? void 0 : dt.name);
          }).map((Oe) => [Oe, F[Oe].title || F[Oe].name])),
          ...t.module === "referral" && F.typeId ? { referralType: ae.value[F.typeId] || "—" } : {},
          _idx: me
        }))) || [];
      }
    ), ee = te(() => {
      const E = Array.from(new Set(_.value.flatMap((me) => Object.keys(me)))).filter(
        (me) => me !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(me) || me === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(me)) && _.value.some((Oe) => Oe[me] != null && typeof Oe[me] != "object")
      ), F = [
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
      return [...new Set(F.concat(E))].filter((me) => E.includes(me)).map((me) => {
        var Oe;
        return {
          key: me,
          label: At(me, l),
          width: 150,
          type: typeof ((Oe = _.value.find((Se) => Se[me] != null)) == null ? void 0 : Oe[me]) == "number" ? "number" : "text",
          format: (Se) => Se == null || Se === "" ? "—" : t.module === "licensing" && me === "status" ? l({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[Se] || Se, Se) : t.module === "payment" && me === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[Se] || Se : t.module === "payment" && me === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][Se] || Se : me === "customerType" && [1, 2].includes(Number(Se)) ? Number(Se) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof Se == "boolean" ? Se ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(me) && typeof Se == "string" && Number.isFinite(Date.parse(Se)) ? new Date(Se).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && me === "status" && ["settled", "accrued", "cancelled"].includes(Se) ? l({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[Se], Se) : t.module === "referral" && me === "status" && [1, 2].includes(Se) ? Se === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : Se
        };
      });
    }), de = te(() => {
      var E, F, me;
      return ((me = (F = (E = a.value) == null ? void 0 : E.servers) == null ? void 0 : F[0]) == null ? void 0 : me.url) || "";
    }), fe = te(
      () => n.value.filter(
        (E) => {
          var F, me, Oe, Se, dt, ct, Le, qe, rt, jt;
          return E.path === Cn && ((F = V.value) == null ? void 0 : F.resource) === "Invoice" && V.value.method === "get" && ((me = Re.value) == null ? void 0 : me.id) && !Re.value.isPaid && Re.value.netPrice > 0 || E.resource === ((Oe = V.value) == null ? void 0 : Oe.resource) && E !== V.value && (E.path.includes("{") || E.params.some((Ce) => Ce.name === "id") || ((Se = E.schema.properties) == null ? void 0 : Se.id) || ((dt = E.schema.properties) == null ? void 0 : dt.paymentId)) && !(t.module === "order" && E.path.endsWith((ct = Re.value) != null && ct.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Le = Re.value) == null ? void 0 : Le.status) === "Revoked" && E.method !== "get") && !(t.module === "licensing" && (E.path.endsWith("/resume") && ((qe = Re.value) == null ? void 0 : qe.status) !== "Suspended" || E.path.endsWith("/suspend") && ((rt = Re.value) == null ? void 0 : rt.status) !== "Active")) && !(E.path.startsWith("/attributions/") && ((jt = Re.value) == null ? void 0 : jt.status) !== "accrued") && !E.path.endsWith("/upload") && !E.path.endsWith("/download");
        }
      )
    ), re = T(!1), ne = T({}), Ve = te(() => {
      var E;
      return ((E = V.value) == null ? void 0 : E.method) === "get" ? V.value.params.filter((F) => F.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(F.name)) : [];
    }), ye = te(() => Ve.value.filter((E) => s.value[E.name] != null && s.value[E.name] !== ""));
    function we(E = !1) {
      const F = { ...s.value };
      for (const { name: me } of Ve.value) F[me] = E ? void 0 : ne.value[me];
      Ae.value && (F.pageNumber = 1), s.value = F, re.value = !1, K();
    }
    const $e = te(() => Number(s.value.pageNumber) || 1), Ae = te(
      () => {
        var E;
        return (E = V.value) == null ? void 0 : E.params.some((F) => F.name === "pageNumber");
      }
    ), Fe = te(
      () => {
        var E, F, me;
        return ((E = c.value) == null ? void 0 : E.hasNext) ?? (((F = c.value) == null ? void 0 : F.totalCount) != null ? $e.value * (c.value.pageSize || s.value.pageSize || 20) < c.value.totalCount : ((me = j.value) == null ? void 0 : me.length) >= (s.value.pageSize || 20));
      }
    );
    function Ee(E, F) {
      var me, Oe, Se, dt, ct;
      if (E) {
        L.value = F, i.value = E.key, s.value = t.module === "payment" && E === ce.value ? { purpose: "" } : {}, o.value = E.schema.type === "array" ? [] : {}, c.value = r.value = $.value = y.value = void 0, h.value = p.value = "";
        for (const Le of E.params) {
          const qe = (F == null ? void 0 : F[Le.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Le.name];
          qe != null && (s.value[Le.name] = qe);
        }
        if (ie.value) {
          const Le = /* @__PURE__ */ new Date(), qe = new Date(Le.getTime() - Le.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: qe, idempotencyKey: crypto.randomUUID(), drafts: [{ date: qe }] };
        }
        if ((me = E.schema.properties) != null && me.tenantId && (o.value.tenantId = "local"), F) {
          if (E.method === "put" && !E.path.endsWith("/Status") || E.path === "/licenses/amend")
            for (const Le in E.schema.properties)
              F[Le] != null && (o.value[Le] = JSON.parse(JSON.stringify(F[Le])));
          if (E.method === "put") for (const Le of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (Oe = E.schema.properties) != null && Oe[Le + "Id"] && ((Se = F[Le]) != null && Se.id) && (o.value[Le + "Id"] = F[Le].id);
          if ((dt = E.schema.properties) != null && dt.id && (o.value.id = F.id), E.path === Cn) {
            const Le = /* @__PURE__ */ new Date(), qe = new Date(Le.getTime() - Le.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: F.id, date: qe, discount: 0, drafts: [{ date: qe, amount: F.netPrice }] };
          }
          (ct = E.schema.properties) != null && ct.paymentId && (o.value.paymentId = F.id), E.path === "/tickets/reply" && ($.value = F.id), E.method === "get" && E.params.every((Le) => !Le.required || s.value[Le.name]) && K(), C.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function st(E) {
      if (g.value = E.target.open, !g.value) {
        Ue.value = void 0, se.value = D.value = !1, r.value = c.value = void 0, y.value = null, s.value = {}, o.value = {};
        return;
      }
      if (d.value) return;
      if (!a.value)
        try {
          a.value = await Je("/admin/docs/" + t.module + "/openapi.json"), n.value = cd(a.value, t.module, l, R, U, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (Y) {
        x();
        return;
      }
      const F = n.value.find((me) => me.path === t.home && me.method === "get") || n.value.find((me) => me.method === "get");
      Ee(F), F && await K();
    }
    function Q(E) {
      let F = E.path;
      const me = new URLSearchParams();
      for (const Oe of E.params) {
        const Se = s.value[Oe.name];
        if (Oe.in === "path") {
          if (!Se || [".", ".."].includes(Se) || /[/?#\\]/.test(Se))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          F = F.replace("{" + Oe.name + "}", encodeURIComponent(Se));
        } else Se != null && Se !== "" && me.set(Oe.name, Se);
      }
      return E.path === "/tickets/search" && me.set("preview", "1"), de.value + F + (me.size ? "?" + me : "");
    }
    async function K() {
      var F, me, Oe, Se, dt;
      if (d.value) return;
      const E = V.value;
      if (!S.value) {
        if (E.binary && !y.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(E.method !== "get" && !await Jt(
          [
            E.title,
            N.value ? o.value.phoneNumber : ((F = L.value) == null ? void 0 : F.serialNumber) || ((me = L.value) == null ? void 0 : me.number) || ((Oe = L.value) == null ? void 0 : Oe.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            E.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            E.path.startsWith("/attributions/") && L.value ? l("کمیسیون", "Commission") + " " + Number(L.value.commission).toLocaleString(l("fa", "en")) + " " + (o.value.settlementRef || "") : "",
            ie.value ? X.value.toLocaleString(l("fa", "en")) : "",
            ke.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          E.method === "delete"
        ))) {
          d.value = !0, h.value = p.value = "", c.value = r.value = void 0;
          try {
            let ct = Ba(o.value);
            E.binary && (ct = y.value), E.path === "/tickets/reply" && ((Se = y.value) != null && Se.length) && (ct.attachments = await Jf(de.value, ct.id, y.value));
            const Le = await Je(
              Q(E),
              E.method,
              E.method === "get" ? void 0 : ct
            );
            if (!g.value) return;
            if (c.value = Le, t.module === "referral" && E.path === "/referrers/search" && Je(de.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((qe) => {
              ae.value = Object.fromEntries(((qe == null ? void 0 : qe.items) || []).map((rt) => [rt.id, rt.name]));
            }).catch(() => {
            }), E.method !== "get")
              if (se.value = !1, p.value = l("عملیات انجام شد.", "Saved."), Ue.value && n.value.some((qe) => qe.key === Ue.value.key && (G.value.includes(qe) || I[qe.path]) && qe.resource === E.resource) && ["put", "post"].includes(E.method)) {
                const qe = Ue.value;
                Ue.value = void 0, D.value = !1, Ee(n.value.find((rt) => rt.key === qe.key)), s.value = qe.params, c.value = await Je(Q(V.value)), p.value = l("تغییر ثبت شد.", "Saved.");
              } else if (ie.value) {
                Ee(ce.value);
                try {
                  c.value = await Je(Q(ce.value)), p.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (ke.value) {
                const qe = L.value.id, rt = n.value.find((jt) => jt.method === "get" && jt.path === "/v1/api/Invoice/{id}");
                if (rt) {
                  Ee(rt), s.value.id = qe;
                  try {
                    c.value = await Je(Q(rt)), p.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((dt = L.value) != null && dt.id && (t.module === "order" && E.path.startsWith("/v1/api/Order/{id}") && E.method !== "delete" || t.module === "licensing" && E.path.startsWith("/licenses/"))) {
                const qe = L.value.id, rt = n.value.find((jt) => jt.method === "get" && jt.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (rt) {
                  Ee(rt), s.value.id = qe;
                  try {
                    c.value = await Je(Q(rt)), p.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(E.path) || N.value) && (Le != null && Le.id)) {
                const qe = n.value.find((rt) => rt.method === "get" && rt.path === (N.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (qe) {
                  Ee(qe), s.value.id = Le.id;
                  try {
                    c.value = await Je(Q(qe));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else E.path === "/tickets/reply" ? (Ee(n.value.find((qe) => qe.path === "/tickets/find")), s.value.id = ct.id, c.value = await Je(Q(V.value))) : Le || (Ee(
                n.value.find((qe) => qe.path === t.home && qe.method === "get") || n.value.find((qe) => qe.method === "get")
              ), c.value = await Je(Q(V.value)), p.value = l("تغییر ثبت شد.", "Saved."));
          } catch (ct) {
            h.value = {
              401: l("دوباره وارد شوید.", "Please sign in again."),
              403: l("اجازه این عملیات را ندارید.", "Access denied."),
              404: l("موردی پیدا نشد.", "Not found."),
              409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[ct.status] || ct.message || l("درخواست انجام نشد.", "Request failed.");
          } finally {
            d.value = !1;
          }
        }
      }
    }
    function O(E) {
      s.value.pageNumber = $e.value + E, K();
    }
    function xe(E) {
      Pe(), r.value = j.value[E._idx];
      const F = fe.value.find(
        (me) => me.method === "get" && (me.path.endsWith("/{id}") || me.path.endsWith("/find"))
      );
      F && r.value.id && Ee(F, r.value);
    }
    const ut = te(() => V.value && (V.value !== ce.value && !z.value || !!r.value)), Re = te(
      () => {
        var E, F, me;
        return r.value || ((E = c.value) == null ? void 0 : E.ticket) || ((F = c.value) != null && F.id || (me = c.value) != null && me.code ? c.value : null);
      }
    );
    return (E, F) => {
      var me, Oe, Se, dt, ct, Le, qe, rt, jt;
      return u(), m("details", {
        ref_key: "root",
        ref: C,
        class: "op",
        id: e.anchor,
        onToggle: je(st, ["self"])
      }, [
        v("summary", null, [
          W(f(e.title) + " ", 1),
          H(R) ? P("", !0) : (u(), m("small", Eh, f(H(l)("فقط خواندن", "Read only")), 1)),
          ut.value ? (u(), ve(at, {
            key: 1,
            class: "return-list",
            "icon-label": H(l)("بازگشت به فهرست", "Back to list"),
            disabled: d.value,
            onClick: je(et, ["stop", "prevent"])
          }, {
            default: oe(() => [
              M(ze, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : P("", !0)
        ]),
        g.value ? (u(), m(q, { key: 0 }, [
          e.module === "identity" ? (u(), ve(Uh, {
            key: 0,
            t: H(l)
          }, null, 8, ["t"])) : P("", !0),
          M(Fl, {
            message: h.value,
            tone: "danger",
            onDismiss: F[0] || (F[0] = (Ce) => h.value = "")
          }, null, 8, ["message"]),
          M(Fl, {
            message: p.value,
            tone: "success",
            duration: 5e3,
            onDismiss: F[1] || (F[1] = (Ce) => p.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && V.value === ce.value && !D.value ? (u(), m("div", Oh, [
            v("span", null, f(H(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + f(((me = c.value) == null ? void 0 : me.activeSessions) ?? "–"), 1),
            H(R) && ((Oe = c.value) == null ? void 0 : Oe.activeSessions) > 1 ? (u(), m("button", {
              key: 0,
              onClick: F[2] || (F[2] = (Ce) => He(n.value.find((Ne) => Ne.path === "/admin/api/sessions/others")))
            }, [
              M(ze, { name: "log-out" }),
              W(f(H(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : P("", !0)
          ])) : P("", !0),
          V.value ? (u(), m(q, { key: 2 }, [
            v("div", Rh, [
              e.module === "payment" && V.value === ce.value && !r.value ? (u(), m("div", Mh, [
                M(Qe, null, {
                  default: oe(() => [
                    be(v("select", {
                      "onUpdate:modelValue": F[3] || (F[3] = (Ce) => s.value.purpose = Ce),
                      disabled: d.value,
                      "aria-label": H(l)("نوع پرداخت", "Payment purpose"),
                      onChange: F[4] || (F[4] = (Ce) => O(1 - $e.value))
                    }, [
                      v("option", jh, f(H(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                      v("option", qh, f(H(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                      v("option", Dh, f(H(l)("خرید", "Checkout")), 1)
                    ], 40, Nh), [
                      [nt, s.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              z.value && !r.value ? (u(), m("div", Lh, [
                M(Qe, null, {
                  default: oe(() => [
                    v("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: d.value,
                      "aria-label": H(l)("نوع فهرست", "List type"),
                      onChange: F[5] || (F[5] = (Ce) => De(Ce.target.value))
                    }, [
                      (u(!0), m(q, null, ue(G.value, (Ce) => (u(), m("option", {
                        key: Ce.key,
                        value: Ce.key
                      }, f(Ce.title), 9, Bh))), 128))
                    ], 40, Fh)
                  ]),
                  _: 1
                }),
                Z.value && !ge.value.includes(Z.value) ? (u(), ve(at, {
                  key: 0,
                  class: "add-action",
                  disabled: d.value,
                  onClick: F[6] || (F[6] = (Ce) => He(Z.value))
                }, {
                  default: oe(() => [
                    M(ze, { name: "plus" }),
                    W(f(Z.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : P("", !0)
              ])) : P("", !0),
              v("div", zh, [
                ut.value ? P("", !0) : (u(), m(q, { key: 0 }, [
                  (u(!0), m(q, null, ue(z.value && V.value !== ce.value ? ge.value.filter((Ce) => Ce === Z.value) : ge.value, (Ce) => (u(), ve(at, {
                    class: "add-action",
                    key: Ce.key,
                    disabled: d.value,
                    onClick: (Ne) => He(Ce)
                  }, {
                    default: oe(() => [
                      M(ze, {
                        name: "plus",
                        size: 16
                      }),
                      W(f(Ce.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]))), 128)),
                  v("button", {
                    type: "button",
                    class: "link advanced",
                    "aria-expanded": D.value,
                    onClick: F[7] || (F[7] = (Ce) => D.value = !D.value)
                  }, f(H(l)("عملیات پیشرفته", "Advanced actions")), 9, Hh)
                ], 64))
              ]),
              !ut.value && !D.value && Ve.value.length ? (u(), m("button", {
                key: 2,
                class: "server-filter",
                disabled: d.value,
                onClick: F[8] || (F[8] = (Ce) => {
                  ne.value = { ...s.value }, re.value = !0;
                })
              }, [
                M(ze, { name: "funnel" }),
                W(f(H(l)("فیلتر", "Filter")) + " " + f(ye.value.length || ""), 1)
              ], 8, Wh)) : P("", !0)
            ]),
            re.value ? (u(), ve(Kt, {
              key: 0,
              modelValue: re.value,
              "onUpdate:modelValue": F[11] || (F[11] = (Ce) => re.value = Ce),
              drawer: "",
              title: H(l)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: oe(() => [
                v("form", {
                  class: "server-query",
                  onSubmit: F[10] || (F[10] = je((Ce) => we(), ["prevent"]))
                }, [
                  (u(!0), m(q, null, ue(Ve.value, (Ce) => (u(), ve(Ca, {
                    key: Ce.name,
                    schema: Ce.schema,
                    doc: a.value,
                    field: Ce.name,
                    modelValue: ne.value[Ce.name],
                    "onUpdate:modelValue": (Ne) => ne.value[Ce.name] = Ne,
                    path: V.value.path,
                    t: H(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  v("div", Kh, [
                    M(at, { type: "submit" }, {
                      default: oe(() => [
                        W(f(H(l)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    v("button", {
                      type: "button",
                      class: "link",
                      onClick: F[9] || (F[9] = (Ce) => we(!0))
                    }, f(H(l)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : P("", !0),
            (u(), ve(_s(se.value ? Kt : "div"), rl(se.value ? { modelValue: !0, title: V.value.title } : {}, {
              "onUpdate:modelValue": F[17] || (F[17] = (Ce) => {
                Ce || et();
              })
            }), {
              default: oe(() => {
                var Ce;
                return [
                  se.value && h.value ? (u(), ve(H(xl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: oe(() => [
                      W(f(h.value), 1)
                    ]),
                    _: 1
                  })) : P("", !0),
                  be(v("form", {
                    class: "action-form",
                    "data-method": V.value.method,
                    onSubmit: je(K, ["prevent"])
                  }, [
                    v("div", Gh, [
                      v("strong", null, [
                        W(f(V.value.title) + " ", 1),
                        L.value ? (u(), m("bdi", Xh, f(L.value.serialNumber || L.value.number || L.value.code || L.value.title || L.value.name), 1)) : P("", !0)
                      ]),
                      v("span", null, f(V.value.method === "get" ? H(l)("مشاهده", "Read") : V.value.method === "delete" ? H(l)("حذف", "Delete") : V.value.method === "post" ? H(l)("ثبت یا اجرا", "Submit") : H(l)("ویرایش", "Edit")), 1)
                    ]),
                    be(v("label", null, [
                      W(f(H(l)("عملیات", "Action")), 1),
                      M(Qe, null, {
                        default: oe(() => [
                          v("select", {
                            value: i.value,
                            disabled: d.value,
                            onChange: F[12] || (F[12] = (Ne) => Ee(n.value.find((gt) => gt.key === Ne.target.value)))
                          }, [
                            (u(!0), m(q, null, ue(n.value, (Ne) => (u(), m("option", {
                              key: Ne.key,
                              value: Ne.key
                            }, f(Ne.title), 9, Qh))), 128))
                          ], 40, Yh)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [$l, D.value || !se.value && !j.value && V.value === ce.value]
                    ]),
                    (u(), m("fieldset", {
                      key: i.value,
                      disabled: d.value,
                      class: "op-fields"
                    }, [
                      (u(!0), m(q, null, ue(V.value.params.filter((Ne) => !(L.value && Ne.in === "path") && (!Ae.value || !["pageNumber", "pageSize"].includes(Ne.name))), (Ne) => (u(), ve(Ca, {
                        key: Ne.name,
                        schema: Ne.schema,
                        doc: a.value,
                        field: Ne.name,
                        modelValue: s.value[Ne.name],
                        "onUpdate:modelValue": (gt) => s.value[Ne.name] = gt,
                        required: Ne.required,
                        path: V.value.path,
                        t: H(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      ie.value ? (u(), m("p", _h, f(H(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + f(X.value.toLocaleString(H(l)("fa", "en"))), 1)) : P("", !0),
                      ke.value ? (u(), m("p", ep, [
                        W(f(H(l)("مبلغ فاکتور", "Invoice total")) + " " + f(Number(L.value.netPrice).toLocaleString(H(l)("fa", "en"))) + " · " + f(H(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + f(X.value.toLocaleString(H(l)("fa", "en"))) + " ", 1),
                        S.value ? (u(), m("span", tp, f(H(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : P("", !0)
                      ])) : P("", !0),
                      N.value ? (u(), ve(ev, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": F[13] || (F[13] = (Ne) => o.value = Ne),
                        t: H(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      J.value ? (u(), ve(hv, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": F[14] || (F[14] = (Ne) => o.value = Ne),
                        t: H(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      (u(!0), m(q, null, ue(J.value || N.value ? {} : ke.value ? Object.fromEntries(Object.entries(V.value.schema.properties).filter(([Ne]) => ["drafts", "date", "description", "discount"].includes(Ne))) : V.value.schema.properties, (Ne, gt) => {
                        var yi;
                        return be((u(), ve(Ca, {
                          key: "b" + gt,
                          schema: Ne,
                          doc: a.value,
                          field: gt,
                          customer: V.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[gt],
                          "onUpdate:modelValue": (qo) => o.value[gt] = qo,
                          required: (yi = V.value.schema.required) == null ? void 0 : yi.includes(gt),
                          path: V.value.path,
                          t: H(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [$l, !(ie.value && ["idempotencyKey", "invoiceId"].includes(gt)) && !(L.value && gt === "id" && ["licensing", "referral"].includes(e.module)) && !(Ue.value && V.value.method === "put" && (e.module === "referral" && gt === "id" || e.module === "discount" && gt === "code")) && (V.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(gt))]
                        ]);
                      }), 128)),
                      V.value.schema.type === "array" ? (u(), ve(Ca, {
                        key: 4,
                        schema: V.value.schema,
                        doc: a.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": F[15] || (F[15] = (Ne) => o.value = Ne),
                        path: V.value.path,
                        t: H(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : P("", !0),
                      V.value.binary || V.value.path === "/tickets/reply" ? (u(), ve(vi, {
                        key: 5,
                        modelValue: y.value,
                        "onUpdate:modelValue": F[16] || (F[16] = (Ne) => y.value = Ne),
                        max: V.value.path === "/tickets/reply" ? 5 : 1,
                        limit: V.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: H(l)("پیوست خصوصی", "Private attachment"),
                        disabled: d.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : P("", !0)
                    ], 8, Zh)),
                    V.value.method !== "get" ? (u(), m("small", lp, f(H(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : P("", !0),
                    M(at, {
                      disabled: S.value || (N.value ? !o.value.userId : J.value && (!((Ce = o.value.items) != null && Ce.length) || o.value.items.some((Ne) => Ne.netPrice < 0 || !Ne.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: V.value.method === "delete" ? "danger" : "primary",
                      busy: d.value
                    }, {
                      default: oe(() => [
                        W(f(d.value ? H(l)("در حال اجرا…", "Working…") : V.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, Jh), [
                    [$l, D.value || e.module !== "identity" && (V.value.method !== "get" || !Re.value) && (V.value !== ce.value && !z.value || !j.value && !d.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && V.value === ce.value && j.value && !D.value ? (u(), ve(Am, {
              key: 1,
              initial: c.value,
              base: de.value,
              t: H(l),
              write: H(R)
            }, null, 8, ["initial", "base", "t", "write"])) : j.value && !r.value ? (u(), m(q, { key: 2 }, [
              Ae.value && j.value.length ? (u(), m("small", ap, f(H(l)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : P("", !0),
              ee.value.length ? (u(), ve(Vl, {
                key: i.value + $e.value,
                title: e.title,
                columns: ee.value,
                rows: _.value,
                "row-key": "_idx",
                onOpen: xe,
                views: ["table", "cards"],
                features: { actions: !0, filters: !Ae.value, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !Ae.value, size: !Ae.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: H(l)("fa", "en")
              }, {
                actions: oe(({ row: Ce }) => [
                  k.value ? (u(), ve(xt, {
                    key: 0,
                    icon: "pencil",
                    label: H(l)("ویرایش", "Edit"),
                    disabled: d.value,
                    onClick: (Ne) => He(k.value, j.value[Ce._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : P("", !0),
                  M(xt, {
                    icon: "eye",
                    label: H(l)("جزئیات", "Details"),
                    disabled: d.value,
                    onClick: (Ne) => xe(Ce)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : j.value.length ? (u(), ve(Ln, {
                key: 2,
                value: j.value,
                t: H(l)
              }, null, 8, ["value", "t"])) : (u(), ve(H(ci), {
                key: 3,
                title: H(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              Ae.value ? (u(), m("div", np, [
                v("div", ip, [
                  V.value.params.some((Ce) => Ce.name === "pageSize") ? (u(), m("label", sp, [
                    W(f(H(l)("ردیف", "Rows")) + " ", 1),
                    M(Qe, null, {
                      default: oe(() => [
                        be(v("select", {
                          "onUpdate:modelValue": F[18] || (F[18] = (Ce) => s.value.pageSize = Ce),
                          disabled: d.value,
                          onChange: F[19] || (F[19] = (Ce) => O(1 - $e.value))
                        }, [
                          (u(), m(q, null, ue([10, 20, 50, 100], (Ce) => v("option", {
                            key: Ce,
                            value: Ce
                          }, f(Ce.toLocaleString(H(l)("fa", "en"))), 9, up)), 64))
                        ], 40, op), [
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
                  ])) : P("", !0),
                  v("span", rp, f(H(l)("صفحهٔ ", "Page ")) + f($e.value.toLocaleString(H(l)("fa", "en"))), 1),
                  $e.value > 1 || Fe.value ? (u(), ve(H(ma), {
                    key: 1,
                    "model-value": $e.value,
                    locale: H(l)("fa", "en"),
                    total: Math.max($e.value + +!!Fe.value, Math.ceil((((Se = c.value) == null ? void 0 : Se.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": F[20] || (F[20] = (Ce) => !d.value && O(Ce - $e.value))
                  }, null, 8, ["model-value", "locale", "total"])) : P("", !0)
                ])
              ])) : P("", !0)
            ], 64)) : P("", !0),
            he.value.length ? (u(), m("div", dp, [
              (u(!0), m(q, null, ue(he.value, (Ce) => (u(), m("button", {
                class: "link",
                onClick: (Ne) => le(Ce)
              }, f(Ce[4]), 9, cp))), 256))
            ])) : P("", !0),
            (dt = c.value) != null && dt.token || (ct = c.value) != null && ct.activationKey ? (u(), m("p", fp, f(H(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : P("", !0),
            e.module === "customer" && ((Le = Re.value) != null && Le.id) && ((qe = V.value.resource) != null && qe.endsWith("Customer")) && V.value.method === "get" ? (u(), ve(Lm, {
              key: Re.value.id,
              customer: Re.value,
              write: H(R),
              t: H(l),
              onReload: We
            }, null, 8, ["customer", "write", "t"])) : P("", !0),
            Re.value && V.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Re.value.items) || e.module === "payment" && Re.value.amount != null) ? (u(), ve(Rv, {
              key: 6,
              record: Re.value,
              module: e.module,
              t: H(l)
            }, null, 8, ["record", "module", "t"])) : Re.value && ["customer", "referral", "discount"].includes(e.module) ? (u(), ve(Bv, {
              key: 7,
              record: Re.value,
              types: ae.value,
              module: e.module,
              t: H(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || D.value) && (r.value != null || !j.value && c.value != null) ? (u(), ve(Ln, {
              key: 8,
              value: r.value ?? c.value,
              t: H(l)
            }, null, 8, ["value", "t"])) : P("", !0),
            (rt = c.value) != null && rt.ticket ? (u(!0), m(q, { key: 9 }, ue(c.value.messages, (Ce) => (u(), m(q, null, [
              (u(!0), m(q, null, ue(H(Ao)(Ce), (Ne, gt) => (u(), m("a", {
                key: Ne,
                href: de.value + "/tickets/download?id=" + encodeURIComponent(c.value.ticket.id) + "&file=" + encodeURIComponent(Ne.slice(6)),
                download: ""
              }, f(H(l)("دریافت پیوست", "Download attachment")) + " · " + f(Ce.authorName) + " · " + f(gt + 1), 9, vp))), 128))
            ], 64))), 256)) : P("", !0),
            e.module === "payment" && ((jt = Re.value) == null ? void 0 : jt.status) === 3 && H(R) ? (u(), m("p", mp, f(H(l)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : P("", !0),
            Re.value ? (u(), m("div", hp, [
              (u(!0), m(q, null, ue(fe.value, (Ce) => (u(), m("button", {
                "data-action": Ce.key,
                key: Ce.key,
                disabled: d.value,
                onClick: (Ne) => He(Ce, Re.value)
              }, f(Ce.title), 9, pp))), 128))
            ])) : P("", !0)
          ], 64)) : P("", !0)
        ], 64)) : P("", !0)
      ], 40, Ah);
    };
  }
};
function Vt(e, t, l, a, n) {
  return (i) => () => pe(yp, { module: e, anchor: t, title: i(l, a), home: n, t: i });
}
const gp = Vt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), bp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: gp
}, Symbol.toStringTag, { value: "Module" })), kp = ["id"], wp = { class: "place-actions" }, Cp = { key: 1 }, $p = { key: 1 }, mi = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = T([]), a = T([]), n = T(!1), i = T(""), s = T(""), o = T({}), c = T(!1), r = T(!1), d = te(() => l.value.map(as)), h = te(() => t[e.depth]), p = te(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function g(U, R = "GET", V) {
      const B = await fetch("/v1/api/" + U, { method: R, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: V && JSON.stringify(V) });
      if (!B.ok) throw Error(B.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return R === "GET" ? B.json() : null;
    }
    let y;
    async function $() {
      y == null || y.abort();
      const U = y = new AbortController(), R = e.depth;
      n.value = !0, i.value = "";
      try {
        const [V, B] = await Promise.all([Fn(t[R].api, U.signal), R ? Fn(t[R - 1].api, U.signal) : []]);
        if (U.signal.aborted) return;
        a.value = V.map((N) => ({ ...N, parent: as(N.province || N.country || {}).label })), l.value = B;
      } catch {
        U.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        U === y && (n.value = !1);
      }
    }
    function C(U = {}, R = !1) {
      var V, B;
      i.value = s.value = "", o.value = { ...U, parentId: ((V = U.province) == null ? void 0 : V.id) || ((B = U.country) == null ? void 0 : B.id) }, r.value = R, c.value = !0;
    }
    async function b() {
      var D, se;
      if (n.value) return;
      const { id: U, name: R } = o.value;
      if (!(R != null && R.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: V, code: B } = h.value, N = l.value.find((ce) => ce.id === o.value.parentId);
      if (e.depth && !N && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const J = { name: R.trim(), countryId: e.depth === 1 ? N == null ? void 0 : N.id : (D = N == null ? void 0 : N.country) == null ? void 0 : D.id, provinceId: e.depth === 2 ? N == null ? void 0 : N.id : void 0 };
      B && (J[B] = ((se = o.value[B]) == null ? void 0 : se.trim()) || null), n.value = !0;
      try {
        await g(V + (U ? "/" + U : ""), r.value ? "DELETE" : U ? "PUT" : "POST", r.value ? void 0 : J), c.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (ce) {
        i.value = ce.message;
        return;
      } finally {
        n.value = !1;
      }
      await $();
    }
    return (U, R) => (u(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: R[8] || (R[8] = je((V) => V.target.open && $(), ["self"]))
    }, [
      v("summary", null, f(h.value.title), 1),
      c.value ? P("", !0) : (u(), ve(Fl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: R[0] || (R[0] = (V) => i.value = "")
      }, null, 8, ["message"])),
      M(Fl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: R[1] || (R[1] = (V) => s.value = "")
      }, null, 8, ["message"]),
      (u(), ve(Vl, {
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
        toolbar: oe(() => [
          M(at, {
            class: "add-action",
            disabled: n.value,
            onClick: R[2] || (R[2] = (V) => C())
          }, {
            default: oe(() => [
              W(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: oe(({ row: V }) => [
          v("div", wp, [
            M(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: n.value,
              onClick: (B) => C(V)
            }, null, 8, ["label", "disabled", "onClick"]),
            M(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: n.value,
              onClick: (B) => C(V, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      M(Kt, {
        modelValue: c.value,
        "onUpdate:modelValue": [
          R[6] || (R[6] = (V) => c.value = V),
          R[7] || (R[7] = (V) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: oe(() => [
          v("form", {
            onSubmit: je(b, ["prevent"])
          }, [
            i.value ? (u(), ve(H(xl), {
              key: 0,
              tone: "danger"
            }, {
              default: oe(() => [
                W(f(i.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            r.value ? (u(), m("p", Cp, f(o.value.name) + " · " + f(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (u(), m(q, { key: 2 }, [
              M(Ze, {
                modelValue: o.value.name,
                "onUpdate:modelValue": R[3] || (R[3] = (V) => o.value.name = V),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (u(), ve(Ht, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": R[4] || (R[4] = (V) => o.value.parentId = V),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: d.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : P("", !0),
              e.depth && o.value.id ? (u(), m("small", $p, f(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : P("", !0),
              h.value.code ? (u(), ve(Ze, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": R[5] || (R[5] = (V) => o.value[h.value.code] = V),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : P("", !0)
            ], 64)),
            M(at, {
              type: "submit",
              tone: r.value ? "danger" : "primary",
              busy: n.value
            }, {
              default: oe(() => [
                W(f(r.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, kp));
  }
}, Sp = (e) => () => pe(mi, { t: e, depth: 2, anchor: "cities" }), xp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Sp
}, Symbol.toStringTag, { value: "Module" })), Vp = Vt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Ip = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vp
}, Symbol.toStringTag, { value: "Module" })), Pp = { class: "library" }, Tp = ["data-bytes"], Up = { dir: "ltr" }, Ap = ["max", "value", "aria-label"], Ep = {
  key: 0,
  class: "resume-media"
}, Op = ["max", "value", "aria-label"], Rp = ["disabled"], Mp = ["disabled"], Np = ["disabled"], jp = {
  key: 2,
  class: "file-actions"
}, qp = ["disabled"], Dp = ["disabled"], Lp = ["disabled"], Fp = ["disabled", "aria-pressed"], Bp = ["disabled"], zp = { key: 0 }, Hp = { key: 1 }, Wp = { value: "" }, Kp = {
  key: 3,
  role: "alert"
}, Jp = ["disabled"], Gp = ["aria-label"], Xp = ["aria-pressed", "disabled", "onClick"], Yp = { value: "" }, Qp = ["disabled"], Zp = {
  key: 4,
  role: "alert"
}, _p = { role: "status" }, ey = { class: "media-cards" }, ty = ["aria-pressed", "onClick"], ly = { key: 0 }, ay = ["src", "alt"], ny = { key: 2 }, iy = { key: 5 }, sy = {
  key: 6,
  class: "pair"
}, oy = ["disabled"], uy = ["disabled"], ry = ["src", "alt"], dy = ["href"], cy = {
  key: 1,
  role: "alert"
}, fy = ["disabled"], vy = ["disabled"], Ro = /* @__PURE__ */ Hl({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, a = T([]), n = T([]), i = T(0), s = T(0), o = T(0), c = T(0), r = T(""), d = T(""), h = T(!1), p = T(!1), g = T(""), y = T(""), $ = T(!1), C = T(), b = T(), U = T(""), R = T(!!e.picker), V = (he) => "/media/library/" + he;
    function B(he) {
      return he < 1024 ? he.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        he >= 1073741824 ? he / 1073741824 : he >= 1048576 ? he / 1048576 : he / 1024
      ) + (he >= 1073741824 ? " GiB" : he >= 1048576 ? " MiB" : " KiB");
    }
    async function N(he, Y = "GET", le) {
      const x = await fetch("/api/v1/media" + he, {
        method: Y,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": le instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: le,
        cache: "no-store"
      });
      if (!x.ok) throw x.status;
      if (x.status !== 204) return x.json();
    }
    async function J(he) {
      if (!p.value) {
        p.value = !0, g.value = "", y.value = "";
        try {
          await he();
        } catch (Y) {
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
          g.value = le[Number(Y)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    const D = T([]), se = T(!1), ce = T(""), ge = T(""), G = T(!1), z = te(() => Array.from(new Set(n.value.flatMap((he) => he.split("/").map((Y, le, x) => x.slice(0, le + 1).join("/")))))), L = te(() => z.value.filter((he) => he.split("/").slice(0, -1).join("/") === d.value)), ie = te(() => d.value ? d.value.split("/").map((he, Y, le) => le.slice(0, Y + 1).join("/")) : []);
    function ke(he) {
      d.value = U.value = he, r.value = "", h.value = !1, J(() => w());
    }
    function X(he) {
      if (e.picker) return l("pick", he.id);
      if (!se.value) return We(he);
      D.value = D.value.includes(he) ? D.value.filter((Y) => Y !== he) : [...D.value, he];
    }
    function S(he) {
      g.value = "", ce.value = he, ge.value = he === "rename" ? d.value : he === "create" && d.value ? d.value + "/" : "", G.value = !0;
    }
    function I() {
      J(async () => {
        const he = ce.value === "move";
        await N("?organize=1", "POST", JSON.stringify({
          action: ce.value,
          source: he || ce.value === "create" ? "" : d.value,
          destination: ge.value.trim(),
          files: he ? D.value.map(({ id: Y, revision: le }) => ({ id: Y, revision: le })) : []
        })), d.value = U.value = ce.value === "remove" ? ie.value.at(-2) || "" : ge.value.trim(), G.value = se.value = !1, r.value = "", h.value = !1, await w(), y.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function w(he = 0) {
      const Y = await N(
        "?" + new URLSearchParams({
          q: r.value,
          folder: d.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(he)
        })
      );
      D.value = [], a.value = Y.files, n.value = Y.folders, i.value = Y.used, s.value = Y.quota, o.value = Y.total, c.value = he;
    }
    const k = T(), Z = T(0);
    let De = "";
    function He() {
      location.hash === "#library" && !e.picker && J(() => w());
    }
    Tt(() => window.addEventListener("hashchange", He)), Gt(() => window.removeEventListener("hashchange", He)), Tt(() => J(async () => {
      await w();
      try {
        const he = await fi(e.picker);
        De = he.key, k.value = he.pending;
      } catch {
        De = "";
      }
    }));
    function Ue() {
      J(async () => {
        await Wa(De, k.value, N, () => {
        }, !0), k.value = void 0, b.value = void 0;
      });
    }
    function Pe() {
      var Y;
      const he = ((Y = k.value) == null ? void 0 : Y.file) || b.value;
      he && J(async () => {
        var A;
        const le = ((A = k.value) == null ? void 0 : A.params) || { name: he.name, imageOnly: String(!!e.picker), public: String(R.value), folder: U.value };
        if (!k.value && De && he.size > 0 && he.size <= 67108864 && crypto.randomUUID)
          try {
            k.value = await Kf(De, he, le);
          } catch {
            De = "";
          }
        const x = k.value ? await Wa(De, k.value, N, (j) => Z.value = j) : await Ha(() => N("?" + new URLSearchParams(le), "POST", he));
        k.value = void 0, U.value = le.folder, r.value = "", d.value = U.value, h.value = !1, b.value = void 0, await w(), y.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + x.name, e.picker && x.thumbnail && l("pick", x.id);
      });
    }
    function We(he) {
      g.value = "", C.value = { ...he }, $.value = !0;
    }
    async function et(he = !1) {
      const Y = C.value;
      he && !await Jt(e.t("فایل حذف شود؟ ", "Delete file? ") + Y.name) || J(async () => {
        await N(
          "/" + Y.id,
          he ? "DELETE" : "PUT",
          JSON.stringify({
            name: Y.name,
            folder: Y.folder,
            public: Y.public,
            alt: Y.alt,
            revision: Y.revision
          })
        ), $.value = !1, await w(), y.value = e.t("انجام شد.", "Done.");
      });
    }
    return (he, Y) => (u(), m("div", Pp, [
      v("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        v("strong", null, f(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("span", null, f((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        v("bdi", Up, f(B(i.value)) + " / " + f(B(s.value)), 1),
        v("small", null, f(i.value.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        v("progress", {
          class: it({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, Ap)
      ], 8, Tp),
      k.value ? (u(), m("div", Ep, [
        v("bdi", null, f(k.value.file.name), 1),
        v("span", null, f(k.value.params.folder || e.t("ریشه", "Root")) + " · " + f(k.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        v("progress", {
          max: k.value.file.size,
          value: Z.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, Op),
        v("button", {
          disabled: p.value,
          onClick: Pe
        }, f(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, Rp),
        v("button", {
          disabled: p.value,
          onClick: Ue
        }, f(e.t("لغو", "Cancel")), 9, Mp)
      ])) : (u(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: je(Pe, ["prevent"])
      }, [
        M(vi, {
          modelValue: b.value,
          "onUpdate:modelValue": Y[0] || (Y[0] = (le) => b.value = le),
          disabled: p.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        M(Ze, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: U.value,
          "onUpdate:modelValue": Y[1] || (Y[1] = (le) => U.value = le),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? P("", !0) : (u(), ve(cl, {
          key: 0,
          kind: "switch",
          modelValue: R.value,
          "onUpdate:modelValue": Y[2] || (Y[2] = (le) => R.value = le)
        }, {
          default: oe(() => [
            W(f(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", {
          class: "add-action",
          disabled: p.value || !b.value
        }, f(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Np)
      ], 32)),
      v("small", null, f(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? P("", !0) : (u(), m("div", jp, [
        v("button", {
          class: "add-action",
          disabled: p.value,
          onClick: Y[3] || (Y[3] = (le) => S("create"))
        }, f(e.t("پوشهٔ جدید", "New folder")), 9, qp),
        d.value ? (u(), m("button", {
          key: 0,
          disabled: p.value,
          onClick: Y[4] || (Y[4] = (le) => S("rename"))
        }, f(e.t("تغییر مسیر پوشه", "Rename folder")), 9, Dp)) : P("", !0),
        d.value && !L.value.length && !o.value ? (u(), m("button", {
          key: 1,
          disabled: p.value,
          onClick: Y[5] || (Y[5] = (le) => S("remove"))
        }, f(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, Lp)) : P("", !0),
        v("button", {
          disabled: p.value,
          "aria-pressed": se.value,
          onClick: Y[6] || (Y[6] = (le) => {
            se.value = !se.value, D.value = [];
          })
        }, f(se.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, Fp),
        D.value.length ? (u(), m("button", {
          key: 2,
          disabled: p.value,
          onClick: Y[7] || (Y[7] = (le) => S("move"))
        }, f(e.t("انتقال", "Move")) + " · " + f(D.value.length.toLocaleString(e.t("fa", "en"))), 9, Bp)) : P("", !0)
      ])),
      M(Kt, {
        modelValue: G.value,
        "onUpdate:modelValue": Y[10] || (Y[10] = (le) => G.value = le),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: oe(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: je(I, ["prevent"])
          }, [
            ce.value === "remove" ? (u(), m("p", zp, [
              W(f(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, f(d.value), 1)
            ])) : ce.value === "move" ? (u(), m("label", Hp, [
              W(f(e.t("مقصد", "Destination")), 1),
              M(Qe, null, {
                default: oe(() => [
                  be(v("select", {
                    "onUpdate:modelValue": Y[8] || (Y[8] = (le) => ge.value = le),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    v("option", Wp, f(e.t("ریشه", "Root")), 1),
                    (u(!0), m(q, null, ue(z.value, (le) => (u(), m("option", { key: le }, f(le), 1))), 128))
                  ], 512), [
                    [nt, ge.value]
                  ])
                ]),
                _: 1
              })
            ])) : (u(), ve(Ze, {
              key: 2,
              modelValue: ge.value,
              "onUpdate:modelValue": Y[9] || (Y[9] = (le) => ge.value = le),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            g.value ? (u(), m("p", Kp, f(g.value), 1)) : P("", !0),
            v("button", { disabled: p.value }, f(ce.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, Jp)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      n.value.length ? (u(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (u(!0), m(q, null, ue(["", ...ie.value, ...L.value], (le) => (u(), m("button", {
          type: "button",
          "aria-pressed": d.value === le,
          disabled: p.value,
          onClick: (x) => ke(le)
        }, [
          M(ze, {
            name: "folder-open",
            size: 17
          }),
          W(f(le.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, Xp))), 256))
      ], 8, Gp)) : P("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: Y[15] || (Y[15] = je((le) => J(() => w()), ["prevent"]))
      }, [
        M(Ze, {
          modelValue: r.value,
          "onUpdate:modelValue": Y[11] || (Y[11] = (le) => r.value = le),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          W(f(e.t("پوشه", "Folder")), 1),
          M(Qe, null, {
            default: oe(() => [
              be(v("select", {
                "onUpdate:modelValue": Y[12] || (Y[12] = (le) => d.value = le),
                onChange: Y[13] || (Y[13] = (le) => ke(d.value))
              }, [
                v("option", Yp, f(e.t("همه", "All")), 1),
                (u(!0), m(q, null, ue(z.value, (le) => (u(), m("option", { key: le }, f(le), 1))), 128))
              ], 544), [
                [nt, d.value]
              ])
            ]),
            _: 1
          })
        ]),
        M(cl, {
          modelValue: h.value,
          "onUpdate:modelValue": Y[14] || (Y[14] = (le) => h.value = le)
        }, {
          default: oe(() => [
            W(f(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: p.value }, f(e.t("جست‌وجو در رسانه", "Find media")), 9, Qp)
      ], 32),
      g.value && !$.value && !G.value ? (u(), m("p", Zp, f(g.value), 1)) : P("", !0),
      v("p", _p, f(p.value ? e.t("در حال پردازش…", "Working…") : y.value), 1),
      v("div", ey, [
        (u(!0), m(q, null, ue(a.value, (le) => (u(), m("button", {
          key: le.id,
          type: "button",
          class: "asset",
          "aria-pressed": se.value ? D.value.includes(le) : void 0,
          onClick: (x) => X(le)
        }, [
          se.value ? (u(), m("span", ly, f(D.value.includes(le) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : P("", !0),
          le.thumbnail ? (u(), m("img", {
            key: 1,
            src: V(le.id) + "?thumb=1",
            alt: le.alt,
            loading: "lazy"
          }, null, 8, ay)) : (u(), m("bdi", ny, f(le.mime), 1)),
          Y[25] || (Y[25] = W()),
          v("bdi", null, f(le.name), 1),
          v("small", null, f(le.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + f(B(le.size + le.thumbnail)) + " · " + f(le.references) + " " + f(e.t("ارجاع", "links")), 1)
        ], 8, ty))), 128))
      ]),
      !o.value && !p.value ? (u(), m("p", iy, f(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : P("", !0),
      o.value > 30 ? (u(), m("div", sy, [
        v("button", {
          type: "button",
          disabled: !c.value,
          onClick: Y[16] || (Y[16] = (le) => J(() => w(c.value - 30)))
        }, f(e.t("قبلی", "Previous")), 9, oy),
        v("button", {
          type: "button",
          disabled: c.value + 30 >= o.value,
          onClick: Y[17] || (Y[17] = (le) => J(() => w(c.value + 30)))
        }, f(e.t("بعدی", "Next")), 9, uy)
      ])) : P("", !0),
      M(Kt, {
        modelValue: $.value,
        "onUpdate:modelValue": Y[24] || (Y[24] = (le) => $.value = le),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: oe(() => [
          C.value ? (u(), m("form", {
            key: 0,
            onSubmit: Y[23] || (Y[23] = je((le) => et(), ["prevent"]))
          }, [
            v("bdi", null, f(C.value.id), 1),
            C.value.thumbnail ? (u(), m("img", {
              key: 0,
              src: V(C.value.id) + "?thumb=1",
              alt: C.value.alt
            }, null, 8, ry)) : P("", !0),
            M(Ze, {
              required: "",
              modelValue: C.value.name,
              "onUpdate:modelValue": Y[18] || (Y[18] = (le) => C.value.name = le),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            M(Ze, {
              modelValue: C.value.folder,
              "onUpdate:modelValue": Y[19] || (Y[19] = (le) => C.value.folder = le),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            M(Ze, {
              modelValue: C.value.alt,
              "onUpdate:modelValue": Y[20] || (Y[20] = (le) => C.value.alt = le),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            M(cl, {
              modelValue: C.value.public,
              "onUpdate:modelValue": Y[21] || (Y[21] = (le) => C.value.public = le),
              disabled: !!C.value.references
            }, {
              default: oe(() => [
                W(f(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: V(C.value.id) + "?download=1"
            }, f(e.t("دریافت فایل", "Download")), 9, dy),
            g.value ? (u(), m("p", cy, f(g.value), 1)) : P("", !0),
            v("button", { disabled: p.value }, f(e.t("ذخیرهٔ فایل", "Save file")), 9, fy),
            v("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!C.value.references,
              onClick: Y[22] || (Y[22] = (le) => et(!0))
            }, f(e.t("حذف فایل", "Delete file")), 9, vy)
          ], 32)) : P("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Ka = /* @__PURE__ */ Hl({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = T(!1), a = t, n = document.body.dataset.media !== "false";
    return (i, s) => n ? (u(), m(q, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, f(e.label), 1),
      (u(), ve(Eu, { to: "body" }, [
        M(Kt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: oe(() => [
            l.value ? (u(), ve(Ro, {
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
}), my = ["id"], hy = ["aria-pressed", "onClick"], py = { class: "pub-grid" }, yy = ["placeholder", "aria-label"], gy = { class: "pub-line" }, by = { key: 0 }, ky = ["onClick", "aria-pressed"], wy = ["title"], Cy = {
  key: 0,
  "aria-hidden": "true"
}, $y = ["value"], Sy = { key: 0 }, xy = { key: 0 }, Vy = { class: "pub-line" }, Iy = ["aria-label"], Py = {
  key: 0,
  class: "pub-check"
}, Ty = ["onUpdate:modelValue"], Uy = ["value"], Ay = { class: "pub-line" }, Ey = ["src"], Oy = ["onClick"], Ry = { key: 6 }, My = { class: "pub-line" }, Ny = ["onUpdate:modelValue", "aria-label"], jy = { class: "pub-check" }, qy = ["disabled"], Dy = ["href"], Ly = ["disabled"], Fy = {
  role: "status",
  "aria-live": "polite"
}, Mo = /* @__PURE__ */ Hl({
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
    }, i = T([]), s = T([]), o = T([]), c = T([]), r = T({}), d = T("page"), h = T("header"), p = T(!1), g = T(""), y = T(""), $ = T(""), C = T(""), b = T({}), U = T({}), R = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function V(S) {
      const I = S ? { ...i.value.find((w) => w.id === S.id) || S } : t ? {
        location: h.value,
        kind: "link",
        target: "",
        auto: !1,
        icon: ""
      } : {
        kind: d.value,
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
        ...I
      }, C.value = (I.tags || []).join("، ");
      for (const w of Object.keys(R)) {
        const k = I[w] ? new Date(I[w]) : null, Z = k ? new Date(k.getTime() - k.getTimezoneOffset() * 6e4).toISOString() : "";
        b.value[w] = Z.slice(0, 10), U.value[w] = Z.slice(11, 16) || "00:00";
      }
    }
    V();
    async function B(S, I = "GET", w) {
      const k = await fetch(S, {
        method: I,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: w ? JSON.stringify(w) : void 0
      });
      if (!k.ok)
        throw new Error(
          k.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : k.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return k.status === 204 ? null : k.json();
    }
    async function N(S) {
      if (!p.value) {
        p.value = !0, g.value = "";
        try {
          await S();
        } catch (I) {
          g.value = I.message;
        } finally {
          p.value = !1;
        }
      }
    }
    async function J() {
      const [S, I, w] = await Promise.all([
        B(l),
        B("/api/v1/catalog/taxonomy"),
        t ? B("/api/v1/content") : null
      ]);
      i.value = S, o.value = I.terms, s.value = w || S, await D();
    }
    async function D() {
      const S = await B(
        "/api/v1/catalog/groups?q=" + encodeURIComponent($.value)
      ), I = c.value.filter(
        (w) => {
          var k;
          return r.value.target === w.id || ((k = r.value.products) == null ? void 0 : k.includes(w.id));
        }
      );
      c.value = [
        ...new Map([...I, ...S].map((w) => [w.id, w])).values()
      ];
    }
    function se(S) {
      t ? h.value = S : d.value = S, y.value = "", g.value = "", V();
    }
    const ce = te(
      () => i.value.filter(
        (S) => t ? S.location === h.value : S.kind === d.value
      )
    );
    function ge(S, I) {
      const w = [S.title || S.name];
      let k = S.parent;
      for (; k && w.length < 10; ) {
        const Z = I.find((De) => De.id === k);
        if (!Z) break;
        w.unshift(Z.title || Z.name), k = Z.parent;
      }
      return w.join(" / ");
    }
    const G = te(() => {
      const S = t ? ce.value : i.value.filter((He) => He.kind === "category"), I = /* @__PURE__ */ new Map(), w = new Set(S.map((He) => He.id));
      for (const He of S) {
        const Ue = w.has(He.parent) ? He.parent : "";
        I.has(Ue) || I.set(Ue, []), I.get(Ue).push(He);
      }
      const k = [], Z = /* @__PURE__ */ new Set();
      function De(He, Ue, Pe) {
        for (const We of (I.get(He) || []).sort((et, he) => et.position - he.position || et.title.localeCompare(he.title, "fa"))) {
          if (Z.has(We.id)) continue;
          Z.add(We.id);
          const et = Pe || We.id === r.value.id;
          k.push({ ...We, depth: Ue, omit: et, label: ge(We, S), branch: I.has(We.id) }), De(We.id, Ue + 1, et);
        }
      }
      return De("", 0, !1), k;
    }), z = te(() => G.value.filter((S) => !S.omit)), L = te(() => (t || d.value === "category" ? G.value : ce.value.map((I) => ({ ...I, label: ge(I, i.value), depth: 0 }))).filter((I) => Rt(I.label).includes(Rt(y.value))));
    function ie(S) {
      const I = S === "product" ? c.value : S === "brand" || S === "category" ? o.value.filter((k) => k.kind === S) : s.value.filter(
        (k) => k.kind === (S === "topic" ? "category" : S)
      ), w = I.map((k) => ({ value: k.id, label: ge(k, I) }));
      if (S === "product")
        for (const k of t ? [r.value.target] : r.value.products || [])
          k && !w.some((Z) => Z.value === k) && w.push({
            value: k,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + k.slice(0, 8)
          });
      return w;
    }
    async function ke(S = !1) {
      if (!S && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const I = { ...r.value };
      delete I.label, !(S && !await Jt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && N(async () => {
        if (!t) {
          I.tags = C.value.split(/[,،]/).map((w) => w.trim()).filter(Boolean);
          for (const w of Object.keys(R))
            I[w] = b.value[w] ? (/* @__PURE__ */ new Date(
              b.value[w] + "T" + (U.value[w] || "00:00")
            )).toISOString() : null;
        }
        await B(
          l + (I.id ? "/" + I.id : ""),
          S ? "DELETE" : I.id ? "PUT" : "POST",
          S ? { revision: I.revision } : I
        ), V(), await J(), g.value = S ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function X(S) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[S.kind] + "/" + encodeURIComponent(S.slug);
    }
    return (S, I) => (u(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: I[25] || (I[25] = je((w) => w.target.open && N(J), ["self"]))
    }, [
      v("summary", null, f(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (u(!0), m(q, null, ue(t ? n : a, (w, k) => (u(), m("button", {
          "aria-pressed": k === (t ? h.value : d.value),
          onClick: (Z) => se(String(k))
        }, f(w), 9, hy))), 256))
      ]),
      v("div", py, [
        v("div", null, [
          be(v("input", {
            type: "search",
            "onUpdate:modelValue": I[0] || (I[0] = (w) => y.value = w),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, yy), [
            [Be, y.value]
          ]),
          v("div", gy, [
            v("button", {
              class: "link",
              onClick: I[1] || (I[1] = (w) => V())
            }, f(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: I[2] || (I[2] = (w) => N(J))
            }, f(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !L.value.length && !p.value ? (u(), m("p", by, f(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : P("", !0),
          v("ul", null, [
            (u(!0), m(q, null, ue(L.value, (w) => (u(), m("li", {
              key: w.id,
              class: it({ child: w.depth }),
              style: wl({ paddingInlineStart: Math.min(w.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (k) => V(w),
                "aria-pressed": r.value.id === w.id
              }, [
                v("bdi", {
                  title: w.label
                }, [
                  w.depth ? (u(), m("span", Cy, "↳ ")) : P("", !0),
                  W(f(w.depth && !y.value ? w.title : w.label), 1)
                ], 8, wy),
                v("small", null, f(w.published ? w.start && Date.parse(w.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : w.end && Date.parse(w.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, ky)
            ], 6))), 128))
          ])
        ]),
        (u(), m("form", {
          onSubmit: I[24] || (I[24] = je((w) => ke(), ["prevent"])),
          key: r.value.id || d.value + h.value
        }, [
          v("label", null, [
            W(f(e.t("عنوان", "Title")), 1),
            be(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": I[3] || (I[3] = (w) => r.value.title = w),
              dir: "auto"
            }, null, 512), [
              [Be, r.value.title]
            ])
          ]),
          t ? (u(), m(q, { key: 0 }, [
            v("label", null, [
              W(f(e.t("نوع مقصد", "Destination type")), 1),
              M(Qe, null, {
                default: oe(() => [
                  be(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": I[4] || (I[4] = (w) => r.value.kind = w),
                    onChange: I[5] || (I[5] = (w) => {
                      r.value.target = "", r.value.auto = !1;
                    })
                  }, [
                    (u(), m(q, null, ue(a, (w, k) => v("option", { value: k }, f(w), 9, $y)), 64))
                  ], 544), [
                    [nt, r.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            r.value.kind === "link" ? (u(), m("label", Sy, [
              W(f(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              be(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": I[6] || (I[6] = (w) => r.value.target = w),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Be, r.value.target]
              ])
            ])) : P("", !0)
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("label", null, [
              W(f(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              be(v("input", {
                name: "slug",
                "onUpdate:modelValue": I[7] || (I[7] = (w) => r.value.slug = w),
                dir: "auto"
              }, null, 512), [
                [Be, r.value.slug]
              ])
            ]),
            d.value === "banner" ? (u(), m("label", xy, [
              W(f(e.t("پیوند بنر", "Banner URL")), 1),
              be(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": I[8] || (I[8] = (w) => r.value.link = w)
              }, null, 512), [
                [Be, r.value.link]
              ])
            ])) : (u(), m(q, { key: 1 }, [
              v("label", null, [
                W(f(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                be(v("textarea", {
                  "onUpdate:modelValue": I[9] || (I[9] = (w) => r.value.summary = w),
                  rows: "2"
                }, null, 512), [
                  [Be, r.value.summary]
                ])
              ]),
              v("label", null, [
                W(f(e.t("متن", "Body")), 1),
                be(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": I[10] || (I[10] = (w) => r.value.body = w),
                  rows: "6"
                }, null, 512), [
                  [Be, r.value.body]
                ])
              ])
            ], 64)),
            d.value === "article" ? (u(), m(q, { key: 2 }, [
              v("label", null, [
                W(f(e.t("نویسنده", "Author")), 1),
                be(v("input", {
                  "onUpdate:modelValue": I[11] || (I[11] = (w) => r.value.author = w)
                }, null, 512), [
                  [Be, r.value.author]
                ])
              ]),
              v("label", null, [
                W(f(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                be(v("input", {
                  "onUpdate:modelValue": I[12] || (I[12] = (w) => C.value = w)
                }, null, 512), [
                  [Be, C.value]
                ])
              ])
            ], 64)) : P("", !0)
          ], 64)),
          t || d.value === "category" || d.value === "article" ? (u(), ve(Ht, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": I[13] || (I[13] = (w) => r.value.parent = w),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...z.value.map((w) => ({ label: w.label, value: w.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : P("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(d.value)) ? (u(), m(q, { key: 3 }, [
            v("div", Vy, [
              be(v("input", {
                "onUpdate:modelValue": I[14] || (I[14] = (w) => $.value = w),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: I[15] || (I[15] = nl(je((w) => N(D), ["prevent"]), ["enter"]))
              }, null, 40, Iy), [
                [Be, $.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: I[16] || (I[16] = (w) => N(D))
              }, f(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? P("", !0) : (u(), ve(Ht, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": I[17] || (I[17] = (w) => r.value.products = w),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: ie("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : P("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (u(), m(q, { key: 4 }, [
            M(Ht, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": I[18] || (I[18] = (w) => r.value.target = w),
              options: ie(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (u(), m("label", Py, [
              be(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": I[19] || (I[19] = (w) => r.value.auto = w)
              }, null, 512), [
                [Fa, r.value.auto]
              ]),
              W(f(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : P("", !0)
          ], 64)) : P("", !0),
          !t && d.value === "collection" ? (u(), m(q, { key: 5 }, [
            (u(), m(q, null, ue(["category", "brand"], (w) => v("label", null, [
              W(f(w === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              M(Qe, null, {
                default: oe(() => [
                  be(v("select", {
                    "onUpdate:modelValue": (k) => r.value[w] = k
                  }, [
                    I[26] || (I[26] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, ue(ie(w), (k) => (u(), m("option", {
                      value: k.value
                    }, f(k.label), 9, Uy))), 256))
                  ], 8, Ty), [
                    [nt, r.value[w]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            v("label", null, [
              W(f(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              be(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": I[20] || (I[20] = (w) => r.value.maxPrice = w)
              }, null, 512), [
                [
                  Be,
                  r.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : P("", !0),
          (u(!0), m(q, null, ue(t ? ["image", "icon"] : d.value === "banner" ? ["image", "mobile"] : ["image"], (w) => (u(), m("div", Ay, [
            r.value[w] ? (u(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[w] + "?thumb=1",
              alt: ""
            }, null, 8, Ey)) : P("", !0),
            M(Ka, {
              t: e.t,
              label: w === "icon" ? e.t("انتخاب آیکون", "Pick icon") : w === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (k) => r.value[w] = k
            }, null, 8, ["t", "label", "onPick"]),
            r.value[w] ? (u(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (k) => r.value[w] = ""
            }, f(e.t("برداشتن", "Remove")), 9, Oy)) : P("", !0)
          ]))), 256)),
          v("label", null, [
            W(f(e.t("ترتیب", "Position")), 1),
            be(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": I[21] || (I[21] = (w) => r.value.position = w),
              required: ""
            }, null, 512), [
              [
                Be,
                r.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? P("", !0) : (u(), m("details", Ry, [
            v("summary", null, f(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (u(), m(q, null, ue(R, (w, k) => v("div", My, [
              M(za, {
                modelValue: b.value[k],
                "onUpdate:modelValue": (Z) => b.value[k] = Z,
                label: w,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              be(v("input", {
                type: "time",
                "onUpdate:modelValue": (Z) => U.value[k] = Z,
                "aria-label": w
              }, null, 8, Ny), [
                [Be, U.value[k]]
              ])
            ])), 64))
          ])),
          v("label", jy, [
            be(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": I[22] || (I[22] = (w) => r.value.published = w)
            }, null, 512), [
              [Fa, r.value.published]
            ]),
            W(f(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: p.value }, f(e.t("ذخیره تغییرها", "Save entry")), 9, qy),
          !t && r.value.id && r.value.published && d.value !== "banner" ? (u(), m("a", {
            key: 7,
            href: X(r.value),
            target: "_blank",
            rel: "noopener"
          }, f(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Dy)) : P("", !0),
          r.value.id ? (u(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: p.value,
            onClick: I[23] || (I[23] = (w) => ke(!0))
          }, f(e.t("حذف مورد", "Delete entry")), 9, Ly)) : P("", !0),
          v("p", Fy, f(p.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, my));
  }
}), By = (e) => () => pe(Mo, { t: e, module: "content" }), zy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: By
}, Symbol.toStringTag, { value: "Module" })), Hy = Vt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), Wy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hy
}, Symbol.toStringTag, { value: "Module" })), Ky = Vt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), Jy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ky
}, Symbol.toStringTag, { value: "Module" })), Gy = Vt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), Xy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gy
}, Symbol.toStringTag, { value: "Module" })), Yy = Vt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), Qy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yy
}, Symbol.toStringTag, { value: "Module" })), Zy = (e) => {
  const t = T(!1);
  return () => pe("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    pe("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? pe(Ro, { t: e }) : null
  ]);
}, _y = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zy
}, Symbol.toStringTag, { value: "Module" })), eg = Vt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), tg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eg
}, Symbol.toStringTag, { value: "Module" })), lg = (e) => () => pe(mi, { t: e, depth: 0, anchor: "locations" }), ag = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lg
}, Symbol.toStringTag, { value: "Module" })), ng = Vt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), ig = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ng
}, Symbol.toStringTag, { value: "Module" })), sg = (e) => () => pe(Mo, { t: e, module: "navigation" }), og = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sg
}, Symbol.toStringTag, { value: "Module" })), ug = Vt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), rg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ug
}, Symbol.toStringTag, { value: "Module" })), dg = Vt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), cg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dg
}, Symbol.toStringTag, { value: "Module" })), fg = Vt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), vg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fg
}, Symbol.toStringTag, { value: "Module" })), mg = { class: "place-actions" }, hg = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var g, y;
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
    ], o = new Set((y = (g = document.querySelector("#app")) == null ? void 0 : g.dataset.pages) == null ? void 0 : y.split(/\s+/)), c = T({}), r = T({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function d($, C) {
      location.hash = C + "?item=" + encodeURIComponent($.id);
    }
    async function h($) {
      var U, R;
      const C = $.filter((V) => !(V.id in c.value)).map((V) => V.id);
      if (o.has("popular") && C.length) {
        for (const V of C) c.value[V] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(C.map((V) => ["item", V]))).then((V) => V.ok ? V.json() : null).then((V) => {
          if (V != null && V.counts) for (const B of C) c.value[B] = V.counts[B] ?? 0;
        }).catch(() => {
        });
      }
      const b = new URLSearchParams();
      for (const V of $) !V.photo && !(V.id in r.value) && (r.value[V.id] = null, b.append("preview", V.id));
      if (b.size)
        try {
          const V = await fetch("/api/v1/catalog/variants?" + b);
          if (!V.ok) throw Error();
          for (const B of (await V.json()).rows) r.value[B.item.id] = ((R = (U = B.images) == null ? void 0 : U[0]) == null ? void 0 : R.url) || null;
        } catch {
        }
    }
    const p = te(() => t.rows.map(($) => {
      var C, b;
      return {
        likes: c.value[$.item.id] ?? "—",
        id: $.item.id,
        title: $.item.title,
        code: $.item.code,
        price: $.price / (i ? 10 : 1),
        stock: $.item.totalInventory,
        barcode: $.item.barcode,
        photo: ((b = (C = $.images) == null ? void 0 : C[0]) == null ? void 0 : b.url) || r.value[$.item.id],
        state: $.item.isActive ? $.item.isSellable ? $.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: $
      };
    }));
    return ($, C) => (u(), ve(Vl, {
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
      toolbar: oe(() => [
        M(at, {
          class: "add-action",
          onClick: C[0] || (C[0] = (b) => l())
        }, {
          default: oe(() => [
            W(f(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": oe(({ row: b }) => [
        v("span", {
          class: it(["state-chip", b.source.item.isActive && b.source.item.isSellable && b.stock > 0 ? "success" : "warning"])
        }, f(b.state), 3)
      ]),
      "cell-price": oe(({ value: b }) => [
        W(f(H(n).format(b)), 1)
      ]),
      "cell-stock": oe(({ value: b }) => [
        W(f(H(n).format(b)), 1)
      ]),
      actions: oe(({ row: b }) => [
        v("div", mg, [
          H(o).has("ratings") ? (u(), ve(xt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (U) => d(b, "ratings")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          H(o).has("reviews") ? (u(), ve(xt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (U) => d(b, "reviews")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          M(xt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + b.title,
            onClick: (U) => $.$emit("edit", b.source)
          }, null, 8, ["label", "onClick"]),
          M(xt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + b.title,
            onClick: (U) => $.$emit("remove", b.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function pg(e) {
  const t = T(""), l = T(), a = T([]), n = T([]), i = T(), s = T(""), o = T(!1);
  async function c(g) {
    if (!(o.value || !await Jt(e("این قلم حذف شود؟ ", "Delete this item? ") + g.item.title + " · " + g.item.code))) {
      o.value = !0;
      try {
        const y = await fetch("/v1/api/Item/" + encodeURIComponent(g.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!y.ok) {
          s.value = y.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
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
    const y = await g.json();
    a.value = y.rows, n.value = y.units;
  }
  function d() {
    var y;
    const g = location.hash.slice(1);
    if (g === "products" && (i.value = void 0), g.startsWith("products-edit-")) {
      i.value = a.value.find((C) => C.item.id === g.slice(14)), l.value = void 0, t.value = "";
      const $ = i.value;
      $ && !((y = $.images) != null && y.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent($.item.id)).then((C) => C.json()).then((C) => {
        var b, U, R;
        i.value === $ && (t.value = ((R = (U = (b = C.rows[0]) == null ? void 0 : b.images) == null ? void 0 : U[0]) == null ? void 0 : R.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", d), window.addEventListener("product-created", async () => {
    try {
      await r(), s.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      s.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), r().then(d).catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function h(g) {
    g.preventDefault();
    const y = i.value;
    if (!y || o.value) return;
    const $ = new FormData(g.target), C = (U) => $.get(U) === "" ? null : Number($.get(U)), b = {
      Media: l.value,
      Revision: y.revision,
      Code: $.get("code"),
      Barcode: $.get("barcode") || null,
      IsActive: $.has("active"),
      IsSellable: $.has("sellable"),
      Price: C("price"),
      Stock: C("stock"),
      TaxRate: C("tax"),
      DutyRate: C("duty"),
      PrimaryUnitId: $.get("primary") || null,
      SecondaryUnitId: $.get("secondary") || null,
      UnitsRatio: C("ratio"),
      ConsumerFee: C("consumerFee"),
      Weight: C("weight"),
      Volume: C("volume")
    };
    o.value = !0;
    try {
      const U = await fetch("/api/v1/catalog/variants/" + y.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(b) });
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
    const y = g.item, $ = (V, B, N, J = "number", D = {}) => pe("label", [V, pe("input", { type: J, name: B, value: N, dir: "ltr", min: 0, step: "any", ...D })]), C = (V, B, N) => pe("label", [V, pe(Qe, {}, () => pe("select", { name: B, value: (N == null ? void 0 : N.id) || "" }, [pe("option", { value: "" }, "—"), ...n.value.map((J) => pe("option", { value: J.id }, J.title))]))]), b = (V, B, N) => pe("label", { class: "check" }, [pe("input", { type: "checkbox", name: V, checked: N }), B]);
    return pe("form", { key: y.id, onSubmit: h }, [
      pe("h2", y.title),
      t.value && !((U = l.value) != null && U.length) ? pe("img", { src: t.value, alt: y.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : pe("div", { class: "gallery" }, (l.value ?? ((R = g.images) == null ? void 0 : R.map((V) => V.url)) ?? []).map((V, B, N) => pe("div", { key: V }, [
        pe("img", { src: V, alt: y.title, width: 72, height: 72 }),
        pe("button", { type: "button", class: "link", disabled: B === 0, onClick: () => l.value = [V, ...N.filter((J) => J !== V)] }, e("تصویر اصلی", "Cover")),
        pe("button", { type: "button", class: "link", onClick: () => l.value = N.filter((J) => J !== V) }, e("برداشتن", "Remove"))
      ]))),
      pe(Ka, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (V) => {
        var N;
        const B = l.value ?? ((N = g.images) == null ? void 0 : N.map((J) => J.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...B, "/media/library/" + V]));
      } }),
      pe("div", { class: "pair" }, [$(e("کد کالا", "SKU"), "code", y.code, "text", { required: !0 }), $(e("بارکد", "Barcode"), "barcode", y.barcode, "text")]),
      pe("div", { class: "pair" }, [$(e("قیمت به ریال", "Price in IRR"), "price", g.price, "number", { required: !0, min: 1, step: 1 }), $(e("موجودی", "Stock"), "stock", y.totalInventory, "number", { required: !0, step: 1 })]),
      pe("div", { class: "pair" }, [C(e("واحد اصلی", "Primary unit"), "primary", y.primaryUnit), C(e("واحد دوم", "Secondary unit"), "secondary", y.secondaryUnit)]),
      pe("div", { class: "pair" }, [$(e("وزن", "Weight"), "weight", y.weight), $(e("حجم", "Volume"), "volume", y.volume)]),
      $(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", y.consumerFee),
      $(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", y.unitsRatio),
      pe("div", { class: "pair" }, [$(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", y.taxRate), $(e("نرخ عوارض", "Duty rate"), "duty", y.dutyRate)]),
      pe("div", { class: "pair" }, [b("active", e("فعال", "Active"), y.isActive), b("sellable", e("قابل فروش", "Sellable"), y.isSellable)]),
      pe("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      pe("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => pe("section", { id: "products" }, [
    s.value ? pe("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : pe(hg, { rows: a.value, t: e, onRemove: c, onEdit: (g) => {
      s.value = "", location.hash = "products-edit-" + g.item.id;
    } })
  ]);
}
const yg = "after", gg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pg,
  placement: yg
}, Symbol.toStringTag, { value: "Module" })), bg = (e) => () => pe(mi, { t: e, depth: 1, anchor: "provinces" }), kg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bg
}, Symbol.toStringTag, { value: "Module" })), wg = ["id"], Cg = {
  key: 0,
  class: "subject-heading"
}, $g = ["src"], Sg = ["href"], xg = { href: "#products" }, Vg = {
  key: 1,
  role: "alert"
}, Ig = {
  key: 2,
  role: "status"
}, Pg = { class: "place-actions" }, Tg = { key: 4 }, Ug = {
  key: 0,
  role: "alert"
}, Ag = ["disabled"], No = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), a = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), n = T([]), i = T(!1), s = T(""), o = T(""), c = T(), r = T(""), d = T(!1), h = T(), p = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let g = 0;
    async function y() {
      var V, B;
      const [C, b] = location.hash.slice(1).split("?"), U = ++g;
      if (C !== e.kind) return;
      const R = o.value = new URLSearchParams(b).get("item") || "";
      i.value = !0, s.value = "", n.value = [], c.value = null;
      try {
        const N = await Je(l + "?authors=1&item=" + encodeURIComponent(R)), J = t ? N.reviews : N, D = new Set(J.map((ge) => t ? ge.item : ge.kind === "product" ? ge.key : null).filter(Boolean));
        R && D.add(R);
        const se = new URLSearchParams();
        for (const ge of D) se.append("preview", ge);
        const ce = /* @__PURE__ */ new Map();
        if (se.size) {
          const ge = await Je("/api/v1/catalog/variants?" + se).catch(() => null);
          for (const G of (ge == null ? void 0 : ge.rows) || []) ce.set(G.item.id, { title: G.item.title, code: G.item.code, photo: (B = (V = G.images) == null ? void 0 : V[0]) == null ? void 0 : B.url });
        }
        if (U !== g) return;
        c.value = ce.get(R), n.value = J.map((ge, G) => {
          var z, L, ie, ke;
          return { ...ge, ...ce.get(ge.item || ge.key) || { title: ((L = (z = N.items) == null ? void 0 : z[G]) == null ? void 0 : L.name) || (ge.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((ke = (ie = N.items) == null ? void 0 : ie[G]) == null ? void 0 : ke.code) || "–" }, author: ge.author || e.t("مشتری", "Customer"), score: "★".repeat(ge.stars || 0) };
        }), R || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: J.length }));
      } catch {
        U === g && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        U === g && (i.value = !1);
      }
    }
    async function $(C, b) {
      if (!(i.value || b === !1 && !await Jt(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await Je(l + "/" + C.id, "put", b === void 0 ? { reply: r.value.trim() } : { approve: b }), d.value = !1, await y();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return Tt(() => {
      window.addEventListener("hashchange", y), y();
    }), Gt(() => {
      g++, window.removeEventListener("hashchange", y);
    }), (C, b) => {
      var U, R, V;
      return u(), m("section", { id: e.kind }, [
        v("h2", null, f(H(a)), 1),
        o.value ? (u(), m("div", Cg, [
          (U = c.value) != null && U.photo ? (u(), m("img", {
            key: 0,
            src: c.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, $g)) : P("", !0),
          v("strong", null, f((R = c.value) == null ? void 0 : R.title) + " · " + f((V = c.value) == null ? void 0 : V.code), 1),
          v("a", {
            href: "#" + e.kind
          }, f(e.t("همه", "All")), 9, Sg),
          v("a", xg, f(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : P("", !0),
        s.value && !d.value ? (u(), m("p", Vg, f(s.value), 1)) : i.value ? (u(), m("p", Ig, f(e.t("در حال دریافت…", "Loading…")), 1)) : n.value.length ? (u(), ve(Vl, {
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
          actions: oe(({ row: B }) => [
            v("div", Pg, [
              t ? (u(), ve(xt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (N) => {
                  h.value = B, r.value = B.reply || "", d.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : P("", !0),
              M(xt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (N) => $(B, !0)
              }, null, 8, ["label", "onClick"]),
              M(xt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (N) => $(B, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (u(), m("p", Tg, f(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (u(), ve(Kt, {
          key: 5,
          modelValue: d.value,
          "onUpdate:modelValue": b[2] || (b[2] = (B) => d.value = B),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: oe(() => {
            var B;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: b[1] || (b[1] = je((N) => $(h.value), ["prevent"]))
              }, [
                v("blockquote", null, f((B = h.value) == null ? void 0 : B.text), 1),
                v("label", null, [
                  W(f(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  be(v("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": b[0] || (b[0] = (N) => r.value = N)
                  }, null, 512), [
                    [Be, r.value]
                  ])
                ]),
                s.value ? (u(), m("p", Ug, f(s.value), 1)) : P("", !0),
                v("button", {
                  class: "add-action",
                  disabled: i.value || !r.value.trim()
                }, f(e.t("ثبت پاسخ", "Save reply")), 9, Ag)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : P("", !0)
      ], 8, wg);
    };
  }
}, Eg = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), ve(No, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, Og = (e) => () => pe(Eg, { t: e }), Rg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Og
}, Symbol.toStringTag, { value: "Module" })), Mg = Vt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Ng = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mg
}, Symbol.toStringTag, { value: "Module" })), jg = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), ve(No, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, qg = (e) => () => pe(jg, { t: e }), Dg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: qg
}, Symbol.toStringTag, { value: "Module" })), Lg = Vt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), Fg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lg
}, Symbol.toStringTag, { value: "Module" })), Bg = {
  key: 0,
  class: "resource-bar"
}, zg = ["value", "disabled", "aria-label"], Hg = ["value"], Wg = ["disabled"], Kg = {
  key: 1,
  class: "term-heading"
}, Jg = ["aria-label"], Gg = {
  key: 2,
  role: "alert"
}, Xg = {
  key: 3,
  role: "status"
}, Yg = ["inert"], Qg = { key: 0 }, Zg = { value: "" }, _g = ["disabled", "value"], eb = {
  key: 1,
  class: "pair"
}, tb = {
  key: 0,
  class: "tax-asset"
}, lb = {
  key: 1,
  class: "tax-asset"
}, ab = ["value"], nb = { key: 0 }, ib = { class: "term-actions" }, sb = {
  type: "submit",
  class: "add-action"
}, ob = ["aria-pressed", "onClick"], ub = { key: 0 }, rb = ["value"], db = { key: 0 }, cb = { key: 1 }, fb = ["value"], vb = ["onUpdate:modelValue"], mb = ["value"], hb = ["onUpdate:modelValue", "inputmode"], pb = /* @__PURE__ */ Hl({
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
    ], a = T("category"), n = T([]), i = T([]), s = T(), o = T(""), c = T(!1), r = T(""), d = T(""), h = T(!1), p = T([]), g = T(), y = T(), $ = T(""), C = T(""), b = te(() => {
      const X = [];
      function S(I, w) {
        for (const k of I) {
          const Z = w + k.name;
          X.push({ id: k.id, name: Z }), S(k.children || [], Z + " / ");
        }
      }
      return S(i.value, ""), X;
    }), U = te(() => n.value.filter((X) => X.kind === "brand")), R = te(() => n.value.filter((X) => X.kind === "attribute")), V = te(() => {
      const X = new Map(b.value.map((S) => [S.id, S.name]));
      return n.value.filter((S) => S.kind === a.value).map((S) => {
        var I;
        return {
          id: S.id,
          name: S.name,
          slug: S.slug,
          position: S.position,
          parent: X.get(S.parent || "") || e.t("ریشه", "Root"),
          type: ((I = l.find(([w]) => w === S.type)) == null ? void 0 : I[1]) || "—"
        };
      });
    }), B = te(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...a.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...a.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function N(X) {
      var w;
      const S = new Map(n.value.map((k) => [k.id, k.parent])), I = /* @__PURE__ */ new Set();
      for (; X && !I.has(X); ) {
        if (X === ((w = s.value) == null ? void 0 : w.id)) return !0;
        I.add(X), X = S.get(X) || "";
      }
      return !1;
    }
    async function J(X, S = "GET", I) {
      const w = await fetch("/api/v1/catalog/" + X, {
        method: S,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(I),
        cache: "no-store"
      });
      if (!w.ok) throw w.status;
      if (w.status !== 204) return w.json();
    }
    async function D(X) {
      if (!c.value) {
        c.value = !0, r.value = "", d.value = "";
        try {
          await X();
        } catch (S) {
          d.value = S === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : S === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : S === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          c.value = !1;
        }
      }
    }
    async function se() {
      const X = await J("taxonomy");
      n.value = X.terms, i.value = X.tree, h.value = !0;
    }
    function ce(X = "") {
      var I;
      const S = n.value.find((w) => w.id === X);
      s.value = S ? { ...S, parent: S.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: a.value,
        ...a.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((I = S == null ? void 0 : S.options) == null ? void 0 : I.join(`
`)) || "";
    }
    function ge(X) {
      D(async () => {
        a.value = X, s.value = void 0, g.value = void 0, y.value = void 0, await se(), X === "group" && await L("");
      });
    }
    function G() {
      D(async () => {
        const X = { ...s.value };
        X.kind === "attribute" && (X.options = X.type === "choice" ? o.value.split(/\r?\n/).map((S) => S.trim()).filter(Boolean) : []), await J(X.id ? "terms/" + X.id : "terms", X.id ? "PUT" : "POST", X), s.value = void 0, await se(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function z(X) {
      const S = n.value.find((I) => I.id === X);
      await Jt(e.t("حذف شود؟ ", "Delete? ") + S.name) && D(async () => {
        await J("terms/" + S.id, "DELETE", { revision: S.revision }), s.value = void 0, await se(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function L(X) {
      const S = await J(
        "groups?" + (X ? "after=" + X + "&" : "") + "q=" + encodeURIComponent($.value)
      );
      p.value = S, C.value = X, g.value = void 0, y.value = void 0;
    }
    function ie(X) {
      D(async () => {
        const S = await J("groups/" + X.id);
        g.value = X, y.value = S;
      });
    }
    function ke() {
      D(async () => {
        const X = y.value, S = Object.fromEntries(
          Object.entries(X.values).filter(([, I]) => I == null ? void 0 : I.trim())
        );
        await J("groups/" + g.value.id, "PUT", {
          ...X,
          values: S,
          primary: X.categories.length === 1 ? X.categories[0] : X.categories.length ? X.primary : ""
        }), X.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (X, S) => {
      var I, w;
      return u(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: S[21] || (S[21] = (k) => {
          k.target.open && !h.value && ge("category");
        })
      }, [
        v("summary", null, f(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        s.value ? (u(), m("div", Kg, [
          v("strong", null, f(s.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + f((I = t.find((k) => k[0] === a.value)) == null ? void 0 : I[1]), 1),
          v("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: S[2] || (S[2] = (k) => s.value = void 0)
          }, [
            M(ze, { name: "chevron-left" })
          ], 8, Jg)
        ])) : (u(), m("div", Bg, [
          M(Qe, null, {
            default: oe(() => [
              v("select", {
                class: "resource-list",
                value: a.value,
                disabled: c.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: S[0] || (S[0] = (k) => ge(k.target.value))
              }, [
                (u(), m(q, null, ue(t, ([k, Z]) => v("option", {
                  key: k,
                  value: k
                }, f(Z), 9, Hg)), 64))
              ], 40, zg)
            ]),
            _: 1
          }),
          a.value !== "group" ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: c.value,
            onClick: S[1] || (S[1] = (k) => ce())
          }, [
            M(ze, { name: "plus" }),
            W(f(e.t("افزودن", "Add")), 1)
          ], 8, Wg)) : P("", !0)
        ])),
        d.value ? (u(), m("p", Gg, f(d.value), 1)) : P("", !0),
        r.value ? (u(), m("p", Xg, f(r.value), 1)) : P("", !0),
        h.value ? (u(), m("div", {
          key: 4,
          class: "tax-grid",
          inert: c.value
        }, [
          a.value !== "group" ? (u(), m(q, { key: 0 }, [
            s.value ? (u(), m("form", {
              key: s.value.id,
              class: "term-editor",
              onSubmit: je(G, ["prevent"])
            }, [
              M(Ze, {
                modelValue: s.value.name,
                "onUpdate:modelValue": S[4] || (S[4] = (k) => s.value.name = k),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              M(Ze, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": S[5] || (S[5] = (k) => s.value.slug = k),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              M(Ze, {
                modelValue: s.value.position,
                "onUpdate:modelValue": S[6] || (S[6] = (k) => s.value.position = k),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              a.value === "category" ? (u(), m("label", Qg, [
                W(f(e.t("والد", "Parent")), 1),
                M(Qe, null, {
                  default: oe(() => [
                    be(v("select", {
                      "onUpdate:modelValue": S[7] || (S[7] = (k) => s.value.parent = k)
                    }, [
                      v("option", Zg, f(e.t("ریشه", "Root")), 1),
                      (u(!0), m(q, null, ue(b.value, (k) => (u(), m("option", {
                        key: k.id,
                        disabled: N(k.id),
                        value: k.id
                      }, f(k.name), 9, _g))), 128))
                    ], 512), [
                      [nt, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              a.value !== "attribute" ? (u(), m("div", eb, [
                M(Ze, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": S[8] || (S[8] = (k) => s.value.image = k),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                M(Ze, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": S[9] || (S[9] = (k) => s.value.icon = k),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                M(Ka, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: S[10] || (S[10] = (k) => {
                    s.value && (s.value.image = k);
                  })
                }, null, 8, ["t", "label"]),
                M(Ka, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: S[11] || (S[11] = (k) => {
                    s.value && (s.value.icon = k);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (u(), m("small", tb, "media/taxonomy/" + f(s.value.image) + ".webp", 1)) : P("", !0),
                s.value.icon ? (u(), m("small", lb, "media/icons/" + f(s.value.icon) + ".webp", 1)) : P("", !0)
              ])) : (u(), m(q, { key: 2 }, [
                v("label", null, [
                  W(f(e.t("نوع مقدار", "Value type")), 1),
                  M(Qe, null, {
                    default: oe(() => [
                      be(v("select", {
                        "onUpdate:modelValue": S[12] || (S[12] = (k) => s.value.type = k)
                      }, [
                        (u(), m(q, null, ue(l, ([k, Z]) => v("option", {
                          key: k,
                          value: k
                        }, f(Z), 9, ab)), 64))
                      ], 512), [
                        [nt, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (u(), m("label", nb, [
                  W(f(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  be(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": S[13] || (S[13] = (k) => o.value = k)
                  }, null, 512), [
                    [Be, o.value]
                  ])
                ])) : P("", !0)
              ], 64)),
              v("div", ib, [
                v("button", sb, [
                  M(ze, { name: "check" }),
                  W(f(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (u(), ve(Vl, {
              key: a.value,
              columns: B.value,
              rows: V.value,
              title: (w = t.find((k) => k[0] === a.value)) == null ? void 0 : w[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: S[3] || (S[3] = (k) => ce(k.id))
            }, {
              actions: oe(({ row: k }) => [
                M(xt, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (Z) => ce(k.id)
                }, null, 8, ["label", "onClick"]),
                M(xt, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (Z) => z(k.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: S[15] || (S[15] = je((k) => D(() => L("")), ["prevent"]))
              }, [
                M(Ze, {
                  modelValue: $.value,
                  "onUpdate:modelValue": S[14] || (S[14] = (k) => $.value = k),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, f(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (u(!0), m(q, null, ue(p.value, (k) => {
                  var Z;
                  return u(), m("li", {
                    key: k.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": k.id === ((Z = g.value) == null ? void 0 : Z.id),
                      onClick: (De) => ie(k)
                    }, f(k.name) + " · " + f(k.id), 9, ob)
                  ]);
                }), 128))
              ]),
              p.value.length ? P("", !0) : (u(), m("p", ub, f(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              C.value ? (u(), m("button", {
                key: 1,
                class: "link",
                onClick: S[16] || (S[16] = (k) => D(() => L("")))
              }, f(e.t("از ابتدا", "First page")), 1)) : P("", !0),
              p.value.length === 50 ? (u(), m("button", {
                key: 2,
                onClick: S[17] || (S[17] = (k) => D(() => L(p.value.at(-1).id)))
              }, f(e.t("ادامه", "More")), 1)) : P("", !0)
            ]),
            y.value && g.value ? (u(), m("form", {
              key: 0,
              onSubmit: je(ke, ["prevent"])
            }, [
              v("h2", null, f(g.value.name), 1),
              v("label", null, [
                W(f(e.t("برند", "Brand")), 1),
                M(Qe, null, {
                  default: oe(() => [
                    be(v("select", {
                      "onUpdate:modelValue": S[18] || (S[18] = (k) => y.value.brand = k)
                    }, [
                      S[22] || (S[22] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, ue(U.value, (k) => (u(), m("option", {
                        key: k.id,
                        value: k.id
                      }, f(k.name), 9, rb))), 128))
                    ], 512), [
                      [nt, y.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              b.value.length ? (u(), m("fieldset", db, [
                v("legend", null, f(e.t("دسته‌ها", "Categories")), 1),
                (u(!0), m(q, null, ue(b.value, (k) => (u(), ve(cl, {
                  key: k.id,
                  value: k.id,
                  modelValue: y.value.categories,
                  "onUpdate:modelValue": S[19] || (S[19] = (Z) => y.value.categories = Z)
                }, {
                  default: oe(() => [
                    W(f(k.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : P("", !0),
              y.value.categories.length > 1 ? (u(), m("label", cb, [
                W(f(e.t("دستهٔ اصلی", "Primary category")), 1),
                M(Qe, null, {
                  default: oe(() => [
                    be(v("select", {
                      required: "",
                      "onUpdate:modelValue": S[20] || (S[20] = (k) => y.value.primary = k)
                    }, [
                      (u(!0), m(q, null, ue(b.value.filter(
                        (k) => y.value.categories.includes(k.id)
                      ), (k) => (u(), m("option", {
                        key: k.id,
                        value: k.id
                      }, f(k.name), 9, fb))), 128))
                    ], 512), [
                      [nt, y.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              (u(!0), m(q, null, ue(R.value, (k) => (u(), m("label", {
                key: k.id
              }, [
                W(f(k.name) + " ", 1),
                k.type === "choice" || k.type === "boolean" ? (u(), ve(Qe, { key: 0 }, {
                  default: oe(() => [
                    be(v("select", {
                      "onUpdate:modelValue": (Z) => y.value.values[k.id] = Z
                    }, [
                      S[23] || (S[23] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, ue(k.type === "choice" ? k.options : ["true", "false"], (Z) => (u(), m("option", {
                        key: Z,
                        value: Z
                      }, f(k.type === "boolean" ? Z === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : Z), 9, mb))), 128))
                    ], 8, vb), [
                      [nt, y.value.values[k.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : be((u(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (Z) => y.value.values[k.id] = Z,
                  inputmode: k.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, hb)), [
                  [Be, y.value.values[k.id]]
                ])
              ]))), 128)),
              v("button", null, f(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : P("", !0)
          ], 64))
        ], 8, Yg)) : P("", !0)
      ], 32);
    };
  }
}), yb = (e) => () => pe(pb, { t: e }), gb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yb
}, Symbol.toStringTag, { value: "Module" })), bb = Vt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), kb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bb
}, Symbol.toStringTag, { value: "Module" })), wb = { class: "home-editor" }, Cb = ["disabled"], $b = ["onUpdate:modelValue"], Sb = ["onUpdate:modelValue"], xb = { key: 0 }, Vb = ["onUpdate:modelValue", "required"], Ib = { value: "" }, Pb = ["value"], Tb = ["value"], Ub = ["disabled", "onClick"], Ab = ["disabled", "onClick"], Eb = ["onClick"], Ob = ["disabled", "onClick"], Rb = ["onClick"], Mb = ["value"], Nb = ["disabled"], jb = { role: "status" }, qb = ["disabled"], is = "/api/v1/themes/home", Db = /* @__PURE__ */ Hl({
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
        const [d, h] = await Promise.all([
          fetch(is),
          fetch("/api/v1/content")
        ]);
        if (!d.ok || !h.ok) throw Error();
        l.value = await d.json(), a.value = await h.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function c() {
      s.value = !0;
      try {
        const d = await fetch(is, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(l.value)
        });
        if (d.status === 409) {
          i.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!d.ok || !l.value) throw Error();
        l.value.revision++, i.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        i.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        s.value = !1;
      }
    }
    function r(d, h) {
      const p = l.value.sections;
      p.splice(d + h, 0, p.splice(d, 1)[0]);
    }
    return Tt(o), (d, h) => (u(), m("details", wb, [
      v("summary", null, f(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, f(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (u(), m("form", {
        key: 0,
        onSubmit: je(c, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (u(!0), m(q, null, ue(l.value.sections, (p, g) => (u(), m("div", {
            key: g,
            class: "section-row"
          }, [
            v("strong", null, f(g + 1) + " · " + f(t[p.kind]), 1),
            v("label", null, [
              W(f(e.t("عنوان دلخواه", "Heading")), 1),
              be(v("input", {
                "onUpdate:modelValue": (y) => p.heading = y,
                maxlength: "90"
              }, null, 8, $b), [
                [Be, p.heading]
              ])
            ]),
            v("label", null, [
              W(f(p.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              be(v("input", {
                type: "number",
                "onUpdate:modelValue": (y) => p.limit = y,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Sb), [
                [
                  Be,
                  p.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(p.kind) ? (u(), m("label", xb, [
              W(f(e.t("منبع", "Source")) + " ", 1),
              M(Qe, null, {
                default: oe(() => [
                  be(v("select", {
                    "onUpdate:modelValue": (y) => p.target = y,
                    required: p.kind === "showcase"
                  }, [
                    v("option", Ib, f(p.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (u(!0), m(q, null, ue(a.value.filter(
                      (y) => y.kind === (p.kind === "showcase" ? "collection" : p.kind)
                    ), (y) => (u(), m("option", {
                      key: y.id,
                      value: y.id
                    }, f(y.title), 9, Pb))), 128)),
                    p.target && !a.value.some((y) => y.id === p.target) ? (u(), m("option", {
                      key: 0,
                      value: p.target,
                      disabled: ""
                    }, f(e.t("حذف شده", "Deleted")), 9, Tb)) : P("", !0)
                  ], 8, Vb), [
                    [nt, p.target]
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
                onClick: (y) => r(g, -1)
              }, f(e.t("بالاتر", "Up")), 9, Ub),
              v("button", {
                class: "link",
                type: "button",
                disabled: g === l.value.sections.length - 1,
                onClick: (y) => r(g, 1)
              }, f(e.t("پایین‌تر", "Down")), 9, Ab),
              p.kind !== "products" ? (u(), m(q, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (y) => p.hidden = !p.hidden
                }, f(p.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Eb),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (y) => l.value.sections.splice(g + 1, 0, { ...p })
                }, f(e.t("تکثیر", "Duplicate")), 9, Ob),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (y) => l.value.sections.splice(g, 1)
                }, f(e.t("حذف", "Delete")), 9, Rb)
              ], 64)) : P("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            W(f(e.t("بخش جدید", "New section")), 1),
            M(Qe, null, {
              default: oe(() => [
                be(v("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (p) => n.value = p)
                }, [
                  (u(!0), m(q, null, ue(Object.keys(t).filter((p) => p !== "products"), (p) => (u(), m("option", {
                    key: p,
                    value: p
                  }, f(t[p]), 9, Mb))), 128))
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
            }, f(e.t("افزودن بخش", "Add section")), 9, Nb),
            v("button", null, f(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Cb)
      ], 32)) : P("", !0),
      v("p", jb, f(i.value), 1),
      v("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, f(e.t("بازخوانی", "Reload")), 9, qb)
    ]));
  }
}), Lb = { class: "theme-panel" }, Fb = ["disabled"], Bb = { role: "status" }, zb = { key: 0 }, Hb = ["href"], Wb = ["disabled"], Kb = ["disabled", "onClick"], ss = "/api/v1/themes", Jb = /* @__PURE__ */ Hl({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T(), l = T(!1), a = T(""), n = T(), i = te(() => {
      var r;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((r = t.value) == null ? void 0 : r.themes) ?? []
      ];
    });
    async function s() {
      const r = await fetch(ss);
      if (!r.ok) throw Error();
      t.value = await r.json();
    }
    async function o(r, d) {
      var h;
      if (!l.value) {
        l.value = !0, a.value = "";
        try {
          if (r !== void 0) {
            const p = await fetch(ss + r, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": d ? "application/zip" : "application/json"
              },
              body: d ?? JSON.stringify({ revision: (h = t.value) == null ? void 0 : h.revision })
            });
            if (p.status === 409)
              a.value = d ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (p.status === 400 || p.status === 413)
              a.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (p.ok) a.value = d ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), d && n.value && (n.value = void 0);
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
    function c() {
      const r = n.value;
      r && o("", r);
    }
    return Tt(() => o()), (r, d) => (u(), m("div", Lb, [
      M(Db, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: je(c, ["prevent"])
      }, [
        M(vi, {
          modelValue: n.value,
          "onUpdate:modelValue": d[0] || (d[0] = (h) => n.value = h),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        v("button", {
          class: "add-action",
          disabled: l.value || !n.value
        }, f(e.t("نصب قالب", "Install theme")), 9, Fb)
      ], 32),
      v("p", Bb, f(a.value), 1),
      t.value ? (u(!0), m(q, { key: 0 }, ue(i.value, (h) => (u(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        v("strong", null, [
          v("bdi", null, f(h.name), 1),
          d[3] || (d[3] = W()),
          v("bdi", null, f(h.version), 1)
        ]),
        t.value.active === h.id ? (u(), m("small", zb, f(e.t("فعال", "Active")), 1)) : P("", !0),
        v("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, f(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, Hb),
        t.value.previous === h.id ? (u(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: d[1] || (d[1] = (p) => o("/rollback"))
        }, f(e.t("بازگشت به این نسخه", "Restore this version")), 9, Wb)) : t.value.active !== h.id ? (u(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (p) => o("/" + h.id + "/activate")
        }, f(e.t("فعال‌سازی", "Activate")), 9, Kb)) : P("", !0)
      ]))), 128)) : l.value ? P("", !0) : (u(), m("button", {
        key: 1,
        onClick: d[2] || (d[2] = (h) => o())
      }, f(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), Gb = (e) => {
  const t = T(!1);
  return () => pe("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    pe("summary", e("قالب فروشگاه", "Themes")),
    t.value ? pe(Jb, { t: e }) : null
  ]);
}, Xb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gb
}, Symbol.toStringTag, { value: "Module" })), Yb = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": bp, "./pages/cities.ts": xp, "./pages/connections.ts": Ip, "./pages/content.ts": zy, "./pages/coupons.ts": Wy, "./pages/customers.ts": Jy, "./pages/inventory.ts": Xy, "./pages/invoices.ts": Qy, "./pages/library.ts": _y, "./pages/licenses.ts": tg, "./pages/locations.ts": ag, "./pages/messages.ts": ig, "./pages/navigation.ts": og, "./pages/orders.ts": rg, "./pages/payments.ts": cg, "./pages/popular.ts": vg, "./pages/products.ts": gg, "./pages/provinces.ts": kg, "./pages/ratings.ts": Rg, "./pages/referrals.ts": Ng, "./pages/reviews.ts": Dg, "./pages/support.ts": Fg, "./pages/taxonomy.ts": gb, "./pages/team.ts": kb, "./pages/themes.ts": Xb });
function Qb(e, t) {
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
  for (const c of e) {
    const r = Yb["./pages/" + c + ".ts"];
    if (!r) continue;
    const d = r.placement === "after" ? i : n, h = a[c];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? d.push(Vt(h[0], c, h[1], h[2], h[3])(t)) : d.push(r.default(t));
  }
  return { before: n, after: i };
}
const Zb = { class: "dash-title" }, _b = {
  key: 0,
  role: "status"
}, e1 = {
  key: 0,
  href: "#orders"
}, t1 = { class: "metrics" }, l1 = ["href"], a1 = { class: "plots" }, n1 = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, i1 = ["points"], s1 = ["cx", "cy"], o1 = { class: "ring" }, u1 = { viewBox: "0 0 100 100" }, r1 = ["stroke-dasharray"], d1 = { class: "key" }, c1 = { class: "latest" }, f1 = { href: "#orders" }, v1 = { key: 1 }, m1 = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = T(), a = T(!1), n = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (y) => n.format(y / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), c = te(() => {
      var y;
      return ((y = l.value) == null ? void 0 : y.items) || [];
    }), r = te(() => c.value.filter((y) => y.closed).length), d = te(() => l.value.totalCount > c.value.length), h = te(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        n.format(l.value.totalCount)
      ],
      [
        "wallet",
        d.value ? e.t("مبلغ سفارش‌های اخیر", "Recent order total") : e.t("مبلغ سفارش‌ها", "Order total"),
        s(c.value.reduce((y, $) => y + ($.netPrice ?? $.price), 0))
      ],
      [
        "package",
        d.value ? e.t("باز از سفارش‌های اخیر", "Recent open orders") : e.t("سفارش باز", "Open orders"),
        n.format(c.value.length - r.value)
      ],
      [
        "badge-check",
        d.value ? e.t("بسته از سفارش‌های اخیر", "Recent closed orders") : e.t("سفارش بسته", "Closed orders"),
        n.format(r.value)
      ]
    ]), p = te(() => {
      const y = c.value.slice().reverse().map((C) => C.netPrice ?? C.price), $ = Math.max(1, ...y);
      return y.map((C, b) => [
        y.length === 1 ? 300 : 10 + 580 * b / (y.length - 1),
        140 - 125 * C / $
      ]);
    });
    async function g() {
      a.value = !1;
      try {
        l.value = await Je("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        a.value = !0;
      }
    }
    return Tt(() => {
      e.pages.has("orders") && g();
    }), (y, $) => (u(), m(q, null, [
      v("div", Zb, [
        v("div", null, [
          v("h1", null, [
            W(f(e.t("پیشخوان", "Overview")), 1),
            H(t) ? (u(), m(q, { key: 0 }, [
              $[0] || ($[0] = W(" · ", -1)),
              v("bdi", null, f(H(t)), 1)
            ], 64)) : P("", !0)
          ]),
          e.pages.has("orders") ? (u(), m("small", _b, [
            a.value ? (u(), m(q, { key: 0 }, [
              W(f(e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")), 1)
            ], 64)) : l.value ? c.value.length && d.value ? (u(), m(q, { key: 2 }, [
              W(f(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + f(H(n).format(c.value.length)) + " " + f(e.t("سفارش اخیر از", "latest orders of")) + " " + f(H(n).format(l.value.totalCount)), 1)
            ], 64)) : c.value.length ? (u(), m(q, { key: 3 }, [
              W(f(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : P("", !0) : (u(), m(q, { key: 1 }, [
              W(f(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : P("", !0)
        ]),
        e.pages.has("orders") ? (u(), m("a", e1, [
          W(f(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          M(ze, {
            name: "chevron-left",
            size: 16
          })
        ])) : P("", !0)
      ]),
      a.value ? (u(), m("button", {
        key: 0,
        class: "dash-retry",
        onClick: g
      }, f(e.t("تلاش دوباره", "Retry")), 1)) : l.value ? (u(), m(q, { key: 1 }, [
        v("div", t1, [
          (u(!0), m(q, null, ue(h.value, ([C, b, U]) => (u(), m("article", { key: C }, [
            (u(), m("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + C
              }, null, 8, l1)
            ])),
            v("span", null, f(b), 1),
            v("strong", null, [
              v("bdi", null, f(U), 1)
            ])
          ]))), 128))
        ]),
        c.value.length ? (u(), m(q, { key: 0 }, [
          v("div", a1, [
            v("article", null, [
              v("h2", null, f(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              v("small", null, f(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (u(), m("svg", n1, [
                $[1] || ($[1] = v("path", {
                  d: "M0 15H600M0 77H600M0 140H600",
                  stroke: "var(--line)",
                  "stroke-dasharray": "4 4"
                }, null, -1)),
                v("polyline", {
                  points: p.value.join(" "),
                  fill: "none",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "3"
                }, null, 8, i1),
                (u(!0), m(q, null, ue(p.value, ([C, b]) => (u(), m("circle", {
                  key: C,
                  cx: C,
                  cy: b,
                  r: "5",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, s1))), 128))
              ]))
            ]),
            v("article", null, [
              v("h2", null, f(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              v("div", o1, [
                (u(), m("svg", u1, [
                  $[2] || ($[2] = v("circle", {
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
                    "stroke-dasharray": r.value * 100 / c.value.length + " 100",
                    stroke: "var(--accent)"
                  }, null, 8, r1)
                ])),
                v("b", null, f(H(n).format(c.value.length)), 1)
              ]),
              v("div", d1, f(e.t("باز", "Open")) + " " + f(H(n).format(c.value.length - r.value)) + " · " + f(e.t("بسته", "Closed")) + " " + f(H(n).format(r.value)), 1)
            ])
          ]),
          v("article", c1, [
            v("h2", null, f(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (u(!0), m(q, null, ue([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (C) => (u(), m("th", { key: C }, f(C), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (u(!0), m(q, null, ue(c.value.slice(0, 6), (C) => (u(), m("tr", {
                  key: C.id
                }, [
                  v("td", null, [
                    v("a", f1, [
                      v("bdi", null, f(C.number || C.id.slice(0, 8)), 1)
                    ])
                  ]),
                  v("td", null, f(H(o).format(new Date(C.date))), 1),
                  v("td", null, f(s(C.netPrice ?? C.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: it({ closed: C.closed })
                    }, f(C.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (u(), m("article", v1, f(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : P("", !0)
    ], 64));
  }
}, { mode: hi, unit: h1, name: p1 } = document.body.dataset, gl = hi === "setup", Ut = hi === "admin", ql = T(document.documentElement.lang), Ie = (e, t) => ql.value === "fa" ? e : t, la = T(""), Ja = T(!1), pi = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), bl = T([pi()]), Ga = T(h1 || "IRT");
function Yt(e, t, l = "text", a = {}) {
  return pe("label", [e, pe("input", { name: t, type: l, required: !0, ...a })]);
}
async function Bn(e, t) {
  var l;
  Ja.value = !0, la.value = "";
  try {
    const a = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (a.ok) {
      e.includes("products") ? (bl.value = [pi()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (Ut && a.status === 401) {
      location.reload();
      return;
    }
    la.value = a.status === 429 ? Ie("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : Ut ? Ie("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : Ie("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    la.value = Ie("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Ja.value = !1;
  }
}
function y1(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Ut) {
    const l = bl.value.map((a, n) => ({ Color: t.get("color" + n), Size: t.get("size" + n), Stock: Number(t.get("stock" + n)), Price: Number(t.get("price" + n)) * (Ga.value === "IRT" ? 10 : 1) }));
    return Bn("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  Bn(gl ? "/setup" : "/login", Object.fromEntries(t));
}
function $n(e, t, l, a, n) {
  return pe("label", [e, pe("select", { name: t, value: a, onChange: (i) => n(i.target.value) }, l.map(([i, s]) => pe("option", { value: i }, s)))]);
}
const g1 = () => Ga.value === "IRT" ? Ie("تومان", "Toman") : Ie("ریال", "Rial"), Pl = document.querySelector("#workspace-search");
var os, us;
const kl = new Set((us = (os = document.getElementById("app")) == null ? void 0 : os.dataset.pages) == null ? void 0 : us.trim().split(/\s+/));
var rs, ds;
const Xa = ((ds = (rs = document.getElementById("app")) == null ? void 0 : rs.dataset.grants) == null ? void 0 : ds.split(" ")) || [], b1 = Xa.includes("owner") || Xa.includes("catalog.write");
function jo(e, t = e) {
  const l = [...t.querySelectorAll("article")], a = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), n = l.map((i) => {
    var r;
    const s = [...i.querySelectorAll("a")].map((d) => ({ href: d.getAttribute("href"), text: d.textContent })), o = s.filter((d) => d.href.startsWith("/admin#")), c = s.filter((d) => !o.includes(d));
    return {
      id: i.id,
      name: a.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((r = i.dataset.requires) == null ? void 0 : r.trim().split(/\s+/).filter(Boolean).map((d) => a.get(d) || d).join("، ")) || "—",
      pages: o.map((d) => d.text).join(" "),
      docs: c.map((d) => d.text).join(" "),
      controls: o,
      references: c
    };
  });
  ra(Wf, { rows: n, t: Ie }).mount(e);
}
hi === "guides" ? jo(document.querySelector(".module-index")) : ra({ setup() {
  const e = Qb(kl, Ie);
  return () => [...e.before.map((t) => t()), Ut && (!kl.has("products") || !b1) ? null : pe("form", { id: Ut ? "products-new" : void 0, class: Ut ? "create-product" : "access-form", onSubmit: y1 }, [
    pe("small", gl ? "CARVANAK   /   01" : p1),
    pe("h1", Ut ? Ie("افزودن کالا", "New product") : gl ? Ie("فروشگاه‌تان را بسازید", "Create your store") : Ie("ورود مدیر", "Admin sign in")),
    ...gl ? [
      $n(Ie("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], ql.value, (t) => {
        ql.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Yt(Ie("نام فروشگاه", "Store name"), "Name"),
      pe("div", { class: "pair" }, [$n(Ie("نوع فروشگاه", "Store type"), "Kind", [["physical", Ie("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), $n(Ie("واحد نمایش", "Display currency"), "Unit", [["IRT", Ie("تومان", "Toman")], ["IRR", Ie("ریال", "Rial")]], Ga.value, (t) => Ga.value = t)]),
      Yt(Ie("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...Ut ? [
      pe("a", { href: "#products" }, Ie("بازگشت به کالاها", "Back to products")),
      Yt(Ie("نام کالا", "Product name"), "Name"),
      ...bl.value.map((t, l) => pe("fieldset", { key: l }, [
        pe("legend", Ie("قلم ", "Item ") + (l + 1)),
        pe("div", { class: "pair" }, [Yt(Ie("رنگ", "Color"), "color" + l, "text", { required: !1 }), Yt(Ie("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        pe("div", { class: "pair" }, [Yt(Ie("قیمت", "Price") + " (" + g1() + ")", "price" + l, "number", { min: 1 }), Yt(Ie("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      pe("button", { type: "button", class: "link", disabled: bl.value.length >= 100, onClick: () => bl.value.push(pi()) }, Ie("+ افزودن تنوع", "+ Add variant")),
      bl.value.length > 1 ? pe("button", { type: "button", class: "link", onClick: () => bl.value.pop() }, Ie("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Yt(Ie("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Yt(gl ? Ie("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Ie("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: gl ? "new-password" : "current-password" })],
    la.value ? pe("span", { role: "alert" }, la.value) : null,
    pe("button", { disabled: Ja.value }, Ja.value ? "…" : Ut ? Ie("انتشار کالا", "Publish product") : gl ? Ie("ساخت فروشگاه", "Create store") : Ie("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function zn() {
  const e = location.hash.slice(1);
  if (!Ut || !kl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
Ut && (zn(), window.addEventListener("hashchange", zn));
var cs, fs;
if (Ut) {
  let e = function() {
    g.close(), $.matches ? (s.prepend(y), g.append(i), p.prepend(C)) : (C.remove(), b.after(i), p.prepend(y)), y.setAttribute("aria-expanded", String(!$.matches && !document.body.classList.contains("nav-small")));
  }, t = function(z, L, ie) {
    z.title = ie, z.setAttribute("aria-label", ie), z.classList.add("head-icon"), z.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + L + '"/></svg>';
  }, l = function(z) {
    document.body.classList.toggle("dark", z), N.setAttribute("aria-pressed", String(z)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((L) => {
      const ie = new URL(L.src);
      ie.searchParams.set("mode", z ? "dark" : "light"), L.src = ie.href;
    }), N.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (z ? "sun" : "moon") + '"/></svg>';
  }, a = function(z, L) {
    const ie = document.createElement("a");
    ie.href = L, ie.textContent = z, ce.append(ie);
  }, n = function() {
    const z = location.hash.slice(1), L = ge && /^reference-[a-z]+$/.test(z) ? z.slice(10) : "", ie = L ? "reference" : ["ratings", "reviews"].includes(z.split("?")[0]) ? z.split("?")[0] : z.startsWith("products-edit-") ? "products" : z, ke = [...J.children].find((w) => w.id === ie && ie);
    for (const w of J.children) w.classList.toggle("current-page", w === ke);
    document.body.classList.toggle("focused", !!ke), ce.replaceChildren(), se.replaceChildren();
    const X = ie === "products-new" ? "products" : ie, S = [...i.querySelectorAll("a")].find((w) => w.hash === "#" + X), I = S == null ? void 0 : S.dataset.module;
    if (ke && (a(Ie("پیشخوان", "Overview"), "#overview"), S && a(S.textContent || "", S.hash), ge && I && (a("Scalar", "#reference-" + I), a("OpenAPI", "/admin/docs/" + I + "/openapi.json")), ie === "registry" && G(), L)) {
      a(Ie("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + L + "/openapi.json");
      const w = document.createElement("iframe");
      w.title = "Scalar · " + L, w.src = "/admin/docs/" + L + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), se.append(w);
    }
    window.scrollTo(0, 0), h(ke ? "#" + X : "#overview");
  };
  const i = document.querySelector(".workbar"), s = document.querySelector("body>header"), o = document.createElement("a");
  o.href = "#overview", o.textContent = Ie("پیشخوان", "Overview"), i.prepend(o);
  const c = s.querySelector('a[href="#registry"]'), r = s.querySelector('a[href="#reference-integration"]');
  c && i.append(c), r && i.append(r), (cs = s.querySelector(".brand svg")) == null || cs.remove();
  const d = i.querySelector('a[href="#popular"]');
  d && kl.has("products") && d.remove(), Do();
  const h = $d(i, Pl, Ie, "carvanak.nav.v1"), p = document.createElement("div");
  p.className = "staff-card", i.prepend(p), ra(wd, { t: Ie, owner: Xa.includes("owner") }).mount(p);
  const g = document.createElement("dialog");
  g.className = "nav-drawer", g.setAttribute("aria-label", Ie("منوی مدیریت", "Management menu"));
  const y = document.createElement("button");
  y.type = "button", y.className = "nav-toggle", y.setAttribute("aria-label", Ie("منوی مدیریت", "Management menu")), y.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const $ = matchMedia("(max-width:1050px)"), C = document.createElement("button");
  C.innerHTML = y.innerHTML, C.setAttribute("aria-label", Ie("بستن منو", "Close menu")), C.onclick = () => g.close(), g.append(C);
  const b = document.createComment("workspace");
  i.before(b), document.body.append(g), s.querySelector(".brand").replaceWith(y), e(), $.addEventListener("change", e), y.onclick = () => {
    $.matches ? (g.showModal(), y.setAttribute("aria-expanded", "true")) : y.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, g.onclose = () => {
    $.matches && y.setAttribute("aria-expanded", "false");
  }, g.onclick = (z) => {
    z.target === g && g.close();
  }, Pl.addEventListener("input", () => {
    $.matches && Pl.value && !g.open && (g.showModal(), y.setAttribute("aria-expanded", "true"), g.prepend(Pl.closest(".admin-search")), Pl.focus());
  }), g.addEventListener("close", () => {
    g.querySelector(".admin-search") && s.prepend(Pl.closest(".admin-search"));
  });
  for (const z of i.querySelectorAll("a"))
    z.setAttribute("aria-label", ((fs = z.textContent) == null ? void 0 : fs.trim()) || ""), z.addEventListener("click", () => {
      g.close(), location.hash === z.hash && zn();
    });
  const U = document.createElement("button");
  U.className = "sign-out", U.textContent = Ie("خروج", "Sign out"), U.onclick = async () => {
    U.disabled = !0, await Bn("/logout", {}), U.disabled = !1;
  }, t(U, "log-out", U.textContent);
  const R = s.querySelector('a[href="/"]:not(.brand)');
  if (R && t(R, "globe", R.textContent), kl.has("messages")) {
    const z = document.createElement("a");
    z.href = "#messages", t(z, "bell", Ie("اعلان‌ها", "Notifications")), s.append(z);
    const L = document.createElement("details");
    L.className = "head-queue";
    const ie = document.createElement("summary");
    t(ie, "bell", Ie("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const ke = document.createElement("div");
    ke.append(z), z.textContent = Ie("مدیریت اعلان‌ها", "Manage notifications"), z.className = "", L.append(ie, ke), s.append(L);
    const X = document.createElement("small");
    ie.append(X);
    const S = "/admin/api/me/notices", I = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Map(), k = () => {
      let Z = 0;
      for (const { link: De, title: He, keys: Ue } of w.values()) {
        const Pe = Ue.filter((We) => !I.has(We)).length;
        Z += Pe, De.classList.toggle("pending", Pe > 0), De.textContent = He + " · " + Ue.length.toLocaleString(ql.value) + (Pe ? " · " + Pe.toLocaleString(ql.value) + Ie(" جدید", " new") : Ue.length ? Ie(" · خوانده شده", " · Read") : "");
      }
      X.hidden = !Z, X.textContent = Z.toLocaleString(ql.value), ie.setAttribute("aria-label", Ie("اعلان‌های خوانده‌نشده ", "Unread notifications ") + X.textContent);
    };
    k(), fetch(S, { cache: "no-store" }).then((Z) => Z.ok ? Z.json() : []).then((Z) => {
      for (const De of Z) I.add(De);
      k();
    }).catch(() => {
    });
    for (const [Z, De, He] of [["reviews", "/checkout/api/moderation", Ie("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", Ie("امتیازها", "Ratings")]]) {
      if (!kl.has(Z)) continue;
      const Ue = document.createElement("a");
      Ue.href = "#" + Z, ke.append(Ue);
      const Pe = { link: Ue, title: He, keys: [] };
      w.set(Z, Pe);
      let We = 0;
      async function et() {
        const Y = ++We, le = await fetch(De, { cache: "no-store" });
        if (!le.ok) return;
        const x = await le.json();
        Y === We && (Pe.keys = (x.reviews || x).map((A) => Z + "/" + A.id), k());
      }
      Ue.onclick = async () => {
        const Y = Pe.keys.filter((le) => !I.has(le));
        if (Y.length)
          try {
            (await fetch(S, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: Y }) })).ok && (Y.forEach((x) => I.add(x)), k());
          } catch {
          }
      };
      const he = () => et().catch(() => {
      });
      he(), L.addEventListener("toggle", () => {
        L.open && he();
      }), window.addEventListener(Z + "-count", he);
    }
    ke.onclick = () => L.open = !1, document.addEventListener("pointerdown", (Z) => {
      L.contains(Z.target) || (L.open = !1);
    }), L.onkeydown = (Z) => {
      Z.key === "Escape" && (L.open = !1, ie.focus());
    };
  }
  U.append(document.createTextNode(Ie("خروج", "Sign out"))), i.append(U);
  const V = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const z of i.querySelectorAll("a")) {
    const L = z.hash.slice(1);
    z.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (V[L] || "layers") + '"/></svg>');
  }
  const B = document.querySelector(".admin-search");
  B.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), $.matches ? y.after(B) : s.prepend(B);
  const N = document.createElement("button");
  N.type = "button", N.setAttribute("aria-label", Ie("تغییر روشنایی", "Toggle theme")), N.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(N), ra(m1, { pages: kl, t: Ie }).mount("#overview"), document.addEventListener("click", async (z) => {
    const L = z.target.closest('a[href$="/openapi.json"]');
    if (!(!L || !L.href.startsWith(location.origin + "/admin/docs/"))) {
      z.preventDefault();
      try {
        await navigator.clipboard.writeText(L.href), L.dataset.copied = "true", setTimeout(() => delete L.dataset.copied, 2e3);
      } catch {
        window.prompt(Ie("کپی نشانی", "Copy address"), L.href);
      }
    }
  });
  const J = document.getElementById("app"), D = document.createElement("section");
  D.className = "module-index", D.id = "registry";
  const se = document.createElement("section");
  se.id = "reference";
  const ce = document.createElement("nav");
  ce.className = "page-tools";
  const ge = Xa.includes("owner");
  ge && J.append(D, se), J.before(ce), D.addEventListener("click", (z) => {
    const L = z.target.closest("a");
    L && /^[/]admin[/]docs[/][a-z]+$/.test(L.pathname) && !z.ctrlKey && !z.metaKey && (z.preventDefault(), location.hash = "reference-" + L.pathname.split("/").pop());
  });
  async function G() {
    if (!D.hasChildNodes()) {
      D.textContent = Ie("در حال دریافت…", "Loading…");
      try {
        const z = await fetch("/admin/modules");
        if (!z.ok) throw Error();
        const L = new DOMParser().parseFromString(await z.text(), "text/html").querySelector(".module-index");
        if (!L) throw Error();
        jo(D, L);
      } catch {
        D.textContent = Ie("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  n(), window.addEventListener("hashchange", n);
}
var vs;
Ut && ((vs = document.getElementById("app")) == null || vs.addEventListener("toggle", (e) => {
  var l, a, n;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (a = document.querySelector(".workbar [aria-current]")) == null || a.removeAttribute("aria-current"), (n = document.querySelector('.workbar [href="#overview"]')) == null || n.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
