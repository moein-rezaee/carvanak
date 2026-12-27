function Do() {
  const e = document.createElement("div");
  e.className = "admin-hint", e.setAttribute("aria-hidden", "true"), e.hidden = !0, document.body.append(e);
  let t = null, l;
  function n() {
    clearTimeout(l), e.hidden = !0, t != null && t.dataset.hintTitle && (t.title = t.dataset.hintTitle, delete t.dataset.hintTitle), t = null;
  }
  function a(i) {
    var r;
    const s = (r = i.target) == null ? void 0 : r.closest("button[aria-label],a[aria-label],summary[aria-label],.workbar a[title]");
    if (!s || t === s || !s.querySelector("svg") || s.closest("dialog") || i.type === "focusin" && !s.matches(":focus-visible")) return;
    const o = s.getAttribute("aria-label") || s.title, d = s.closest(".nav-small .workbar");
    !o || !d && (s.closest(".workbar") || s.innerText.trim()) || (n(), t = s, s.title && (s.dataset.hintTitle = s.title, s.removeAttribute("title")), l = window.setTimeout(() => {
      var C;
      if (!s.isConnected) return n();
      e.textContent = o, e.hidden = !1;
      const c = s.getBoundingClientRect(), h = e.offsetWidth, p = e.offsetHeight;
      let g = c.left + (c.width - h) / 2, y = c.top - p - 8;
      if (d) {
        const x = d.getBoundingClientRect();
        g = d.matches(":dir(rtl)") ? x.left - h - 8 : x.right + 8;
        const b = (C = document.querySelector("body > header")) == null ? void 0 : C.getBoundingClientRect();
        y = Math.max(c.top + (c.height - p) / 2, ((b == null ? void 0 : b.bottom) ?? 0) + 4);
      } else s.closest(".workbar") ? (g = c.left > h + 8 ? c.left - h - 8 : c.right + 8, y = c.top + (c.height - p) / 2) : y < 6 && (y = c.bottom + 8);
      e.style.left = Math.max(6, Math.min(g, innerWidth - h - 6)) + "px", e.style.top = Math.max(6, Math.min(y, innerHeight - p - 6)) + "px";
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
  }), document.addEventListener("input", n, !0), document.addEventListener("scroll", n, !0), document.addEventListener("click", n, !0), window.addEventListener("resize", n);
}
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function zn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Xe = {}, Al = [], zt = () => {
}, vs = () => !1, Xa = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Wn = (e) => e.startsWith("onUpdate:"), pt = Object.assign, Hn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, qo = Object.prototype.hasOwnProperty, Qe = (e, t) => qo.call(e, t), Pe = Array.isArray, El = (e) => ra(e) === "[object Map]", Fl = (e) => ra(e) === "[object Set]", yi = (e) => ra(e) === "[object Date]", Ne = (e) => typeof e == "function", ot = (e) => typeof e == "string", qt = (e) => typeof e == "symbol", et = (e) => e !== null && typeof e == "object", ms = (e) => (et(e) || Ne(e)) && Ne(e.then) && Ne(e.catch), hs = Object.prototype.toString, ra = (e) => hs.call(e), Lo = (e) => ra(e).slice(8, -1), ps = (e) => ra(e) === "[object Object]", Kn = (e) => ot(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Gl = /* @__PURE__ */ zn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ya = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, Fo = /-\w/g, Ot = Ya(
  (e) => e.replace(Fo, (t) => t.slice(1).toUpperCase())
), Bo = /\B([A-Z])/g, il = Ya(
  (e) => e.replace(Bo, "-$1").toLowerCase()
), Qa = Ya((e) => e.charAt(0).toUpperCase() + e.slice(1)), rn = Ya(
  (e) => e ? `on${Qa(e)}` : ""
), Pt = (e, t) => !Object.is(e, t), Ca = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, ys = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, Ta = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let gi;
const Za = () => gi || (gi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function rl(e) {
  if (Pe(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = ot(n) ? Ko(n) : rl(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (ot(e) || et(e))
    return e;
}
const zo = /;(?![^(]*\))/g, Wo = /:([^]+)/, Ho = /\/\*[^]*?\*\//g;
function Ko(e) {
  const t = {};
  return e.replace(Ho, "").split(zo).forEach((l) => {
    if (l) {
      const n = l.split(Wo);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function it(e) {
  let t = "";
  if (ot(e))
    t = e;
  else if (Pe(e))
    for (let l = 0; l < e.length; l++) {
      const n = it(e[l]);
      n && (t += n + " ");
    }
  else if (et(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const Jo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Go = /* @__PURE__ */ zn(Jo);
function gs(e) {
  return !!e || e === "";
}
function Xo(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = Sl(e[n], t[n]);
  return l;
}
function Sl(e, t) {
  if (e === t) return !0;
  let l = yi(e), n = yi(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = qt(e), n = qt(t), l || n)
    return e === t;
  if (l = Pe(e), n = Pe(t), l || n)
    return l && n ? Xo(e, t) : !1;
  if (l = et(e), n = et(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), d = t.hasOwnProperty(s);
      if (o && !d || !o && d || !Sl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Jn(e, t) {
  return e.findIndex((l) => Sl(l, t));
}
const bs = (e) => !!(e && e.__v_isRef === !0), f = (e) => ot(e) ? e : e == null ? "" : Pe(e) || et(e) && (e.toString === hs || !Ne(e.toString)) ? bs(e) ? f(e.value) : JSON.stringify(e, ks, 2) : String(e), ks = (e, t) => bs(t) ? ks(e, t.value) : El(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[dn(n, i) + " =>"] = a, l),
    {}
  )
} : Fl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => dn(l))
} : qt(t) ? dn(t) : et(t) && !Pe(t) && !ps(t) ? String(t) : t, dn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    qt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let It;
class Yo {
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
function Qo() {
  return It;
}
let lt;
const cn = /* @__PURE__ */ new WeakSet();
class ws {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, It && It.active && It.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, cn.has(this) && (cn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || $s(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, bi(this), Ss(this);
    const t = lt, l = Dt;
    lt = this, Dt = !0;
    try {
      return this.fn();
    } finally {
      xs(this), lt = t, Dt = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Yn(t);
      this.deps = this.depsTail = void 0, bi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? cn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    $n(this) && this.run();
  }
  get dirty() {
    return $n(this);
  }
}
let Cs = 0, Xl, Yl;
function $s(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Yl, Yl = e;
    return;
  }
  e.next = Xl, Xl = e;
}
function Gn() {
  Cs++;
}
function Xn() {
  if (--Cs > 0)
    return;
  if (Yl) {
    let t = Yl;
    for (Yl = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; Xl; ) {
    let t = Xl;
    for (Xl = void 0; t; ) {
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
function Ss(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function xs(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), Yn(n), Zo(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function $n(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Vs(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Vs(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === la) || (e.globalVersion = la, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !$n(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = lt, n = Dt;
  lt = e, Dt = !0;
  try {
    Ss(e);
    const a = e.fn(e._value);
    (t.version === 0 || Pt(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    lt = l, Dt = n, xs(e), e.flags &= -3;
  }
}
function Yn(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Yn(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function Zo(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let Dt = !0;
const Is = [];
function tl() {
  Is.push(Dt), Dt = !1;
}
function ll() {
  const e = Is.pop();
  Dt = e === void 0 ? !0 : e;
}
function bi(e) {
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
let la = 0;
class _o {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class _a {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!lt || !Dt || lt === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== lt)
      l = this.activeLink = new _o(lt, this), lt.deps ? (l.prevDep = lt.depsTail, lt.depsTail.nextDep = l, lt.depsTail = l) : lt.deps = lt.depsTail = l, Ps(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = lt.depsTail, l.nextDep = void 0, lt.depsTail.nextDep = l, lt.depsTail = l, lt.deps === l && (lt.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, la++, this.notify(t);
  }
  notify(t) {
    Gn();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Xn();
    }
  }
}
function Ps(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        Ps(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const Sn = /* @__PURE__ */ new WeakMap(), Cl = Symbol(
  ""
), xn = Symbol(
  ""
), aa = Symbol(
  ""
);
function bt(e, t, l) {
  if (Dt && lt) {
    let n = Sn.get(e);
    n || Sn.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new _a()), a.map = n, a.key = l), a.track();
  }
}
function Zt(e, t, l, n, a, i) {
  const s = Sn.get(e);
  if (!s) {
    la++;
    return;
  }
  const o = (d) => {
    d && d.trigger();
  };
  if (Gn(), t === "clear")
    s.forEach(o);
  else {
    const d = Pe(e), r = d && Kn(l);
    if (d && l === "length") {
      const c = Number(n);
      s.forEach((h, p) => {
        (p === "length" || p === aa || !qt(p) && p >= c) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), r && o(s.get(aa)), t) {
        case "add":
          d ? r && o(s.get("length")) : (o(s.get(Cl)), El(e) && o(s.get(xn)));
          break;
        case "delete":
          d || (o(s.get(Cl)), El(e) && o(s.get(xn)));
          break;
        case "set":
          El(e) && o(s.get(Cl));
          break;
      }
  }
  Xn();
}
function Il(e) {
  const t = Ye(e);
  return t === e ? t : (bt(t, "iterate", aa), Rt(e) ? t : t.map(vt));
}
function en(e) {
  return bt(e = Ye(e), "iterate", aa), e;
}
const eu = {
  __proto__: null,
  [Symbol.iterator]() {
    return fn(this, Symbol.iterator, vt);
  },
  concat(...e) {
    return Il(this).concat(
      ...e.map((t) => Pe(t) ? Il(t) : t)
    );
  },
  entries() {
    return fn(this, "entries", (e) => (e[1] = vt(e[1]), e));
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
    return vn(this, "includes", e);
  },
  indexOf(...e) {
    return vn(this, "indexOf", e);
  },
  join(e) {
    return Il(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return vn(this, "lastIndexOf", e);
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
    return ki(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ki(this, "reduceRight", e, t);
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
    return fn(this, "values", vt);
  }
};
function fn(e, t, l) {
  const n = en(e), a = n[t]();
  return n !== e && !Rt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const tu = Array.prototype;
function Xt(e, t, l, n, a, i) {
  const s = en(e), o = s !== e && !Rt(e), d = s[t];
  if (d !== tu[t]) {
    const h = d.apply(e, i);
    return o ? vt(h) : h;
  }
  let r = l;
  s !== e && (o ? r = function(h, p) {
    return l.call(this, vt(h), p, e);
  } : l.length > 2 && (r = function(h, p) {
    return l.call(this, h, p, e);
  }));
  const c = d.call(s, r, n);
  return o && a ? a(c) : c;
}
function ki(e, t, l, n) {
  const a = en(e);
  let i = l;
  return a !== e && (Rt(e) ? l.length > 3 && (i = function(s, o, d) {
    return l.call(this, s, o, d, e);
  }) : i = function(s, o, d) {
    return l.call(this, s, vt(o), d, e);
  }), a[t](i, ...n);
}
function vn(e, t, l) {
  const n = Ye(e);
  bt(n, "iterate", aa);
  const a = n[t](...l);
  return (a === -1 || a === !1) && ei(l[0]) ? (l[0] = Ye(l[0]), n[t](...l)) : a;
}
function Wl(e, t, l = []) {
  tl(), Gn();
  const n = Ye(e)[t].apply(e, l);
  return Xn(), ll(), n;
}
const lu = /* @__PURE__ */ zn("__proto__,__v_isRef,__isVue"), Ts = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(qt)
);
function au(e) {
  qt(e) || (e = String(e));
  const t = Ye(this);
  return bt(t, "has", e), t.hasOwnProperty(e);
}
class Us {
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
      return n === (a ? i ? vu : Rs : i ? Os : Es).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = Pe(t);
    if (!a) {
      let d;
      if (s && (d = eu[l]))
        return d;
      if (l === "hasOwnProperty")
        return au;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      ht(t) ? t : n
    );
    if ((qt(l) ? Ts.has(l) : lu(l)) || (a || bt(t, "get", l), i))
      return o;
    if (ht(o)) {
      const d = s && Kn(l) ? o : o.value;
      return a && et(d) ? In(d) : d;
    }
    return et(o) ? a ? In(o) : Zn(o) : o;
  }
}
class As extends Us {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const d = vl(i);
      if (!Rt(n) && !vl(n) && (i = Ye(i), n = Ye(n)), !Pe(t) && ht(i) && !ht(n))
        return d || (i.value = n), !0;
    }
    const s = Pe(t) && Kn(l) ? Number(l) < t.length : Qe(t, l), o = Reflect.set(
      t,
      l,
      n,
      ht(t) ? t : a
    );
    return t === Ye(a) && (s ? Pt(n, i) && Zt(t, "set", l, n) : Zt(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Qe(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && Zt(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!qt(l) || !Ts.has(l)) && bt(t, "has", l), n;
  }
  ownKeys(t) {
    return bt(
      t,
      "iterate",
      Pe(t) ? "length" : Cl
    ), Reflect.ownKeys(t);
  }
}
class nu extends Us {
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
const iu = /* @__PURE__ */ new As(), su = /* @__PURE__ */ new nu(), ou = /* @__PURE__ */ new As(!0);
const Vn = (e) => e, ma = (e) => Reflect.getPrototypeOf(e);
function uu(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Ye(a), s = El(i), o = e === "entries" || e === Symbol.iterator && s, d = e === "keys" && s, r = a[e](...n), c = l ? Vn : t ? Ua : vt;
    return !t && bt(
      i,
      "iterate",
      d ? xn : Cl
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
function ha(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function ru(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Ye(i), o = Ye(a);
      e || (Pt(a, o) && bt(s, "get", a), bt(s, "get", o));
      const { has: d } = ma(s), r = t ? Vn : e ? Ua : vt;
      if (d.call(s, a))
        return r(i.get(a));
      if (d.call(s, o))
        return r(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && bt(Ye(a), "iterate", Cl), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Ye(i), o = Ye(a);
      return e || (Pt(a, o) && bt(s, "has", a), bt(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, d = Ye(o), r = t ? Vn : e ? Ua : vt;
      return !e && bt(d, "iterate", Cl), o.forEach((c, h) => a.call(i, r(c), r(h), s));
    }
  };
  return pt(
    l,
    e ? {
      add: ha("add"),
      set: ha("set"),
      delete: ha("delete"),
      clear: ha("clear")
    } : {
      add(a) {
        !t && !Rt(a) && !vl(a) && (a = Ye(a));
        const i = Ye(this);
        return ma(i).has.call(i, a) || (i.add(a), Zt(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !Rt(i) && !vl(i) && (i = Ye(i));
        const s = Ye(this), { has: o, get: d } = ma(s);
        let r = o.call(s, a);
        r || (a = Ye(a), r = o.call(s, a));
        const c = d.call(s, a);
        return s.set(a, i), r ? Pt(i, c) && Zt(s, "set", a, i) : Zt(s, "add", a, i), this;
      },
      delete(a) {
        const i = Ye(this), { has: s, get: o } = ma(i);
        let d = s.call(i, a);
        d || (a = Ye(a), d = s.call(i, a)), o && o.call(i, a);
        const r = i.delete(a);
        return d && Zt(i, "delete", a, void 0), r;
      },
      clear() {
        const a = Ye(this), i = a.size !== 0, s = a.clear();
        return i && Zt(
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
    l[a] = uu(a, e, t);
  }), l;
}
function Qn(e, t) {
  const l = ru(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Qe(l, a) && a in n ? l : n,
    a,
    i
  );
}
const du = {
  get: /* @__PURE__ */ Qn(!1, !1)
}, cu = {
  get: /* @__PURE__ */ Qn(!1, !0)
}, fu = {
  get: /* @__PURE__ */ Qn(!0, !1)
};
const Es = /* @__PURE__ */ new WeakMap(), Os = /* @__PURE__ */ new WeakMap(), Rs = /* @__PURE__ */ new WeakMap(), vu = /* @__PURE__ */ new WeakMap();
function mu(e) {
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
function hu(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : mu(Lo(e));
}
function Zn(e) {
  return vl(e) ? e : _n(
    e,
    !1,
    iu,
    du,
    Es
  );
}
function pu(e) {
  return _n(
    e,
    !1,
    ou,
    cu,
    Os
  );
}
function In(e) {
  return _n(
    e,
    !0,
    su,
    fu,
    Rs
  );
}
function _n(e, t, l, n, a) {
  if (!et(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = hu(e);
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
function Ol(e) {
  return vl(e) ? Ol(e.__v_raw) : !!(e && e.__v_isReactive);
}
function vl(e) {
  return !!(e && e.__v_isReadonly);
}
function Rt(e) {
  return !!(e && e.__v_isShallow);
}
function ei(e) {
  return e ? !!e.__v_raw : !1;
}
function Ye(e) {
  const t = e && e.__v_raw;
  return t ? Ye(t) : e;
}
function yu(e) {
  return !Qe(e, "__v_skip") && Object.isExtensible(e) && ys(e, "__v_skip", !0), e;
}
const vt = (e) => et(e) ? Zn(e) : e, Ua = (e) => et(e) ? In(e) : e;
function ht(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function T(e) {
  return Ms(e, !1);
}
function Tl(e) {
  return Ms(e, !0);
}
function Ms(e, t) {
  return ht(e) ? e : new gu(e, t);
}
class gu {
  constructor(t, l) {
    this.dep = new _a(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Ye(t), this._value = l ? t : vt(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || Rt(t) || vl(t);
    t = n ? t : Ye(t), Pt(t, l) && (this._rawValue = t, this._value = n ? t : vt(t), this.dep.trigger());
  }
}
function L(e) {
  return ht(e) ? e.value : e;
}
const bu = {
  get: (e, t, l) => t === "__v_raw" ? e : L(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return ht(a) && !ht(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function Ns(e) {
  return Ol(e) ? e : new Proxy(e, bu);
}
class ku {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new _a(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function wu(e) {
  return new ku(e);
}
class Cu {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new _a(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = la - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    lt !== this)
      return $s(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Vs(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function $u(e, t, l = !1) {
  let n, a;
  return Ne(e) ? n = e : (n = e.get, a = e.set), new Cu(n, a, l);
}
const pa = {}, Aa = /* @__PURE__ */ new WeakMap();
let gl;
function Su(e, t = !1, l = gl) {
  if (l) {
    let n = Aa.get(l);
    n || Aa.set(l, n = []), n.push(e);
  }
}
function xu(e, t, l = Xe) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: d } = l, r = (k) => a ? k : Rt(k) || a === !1 || a === 0 ? _t(k, 1) : _t(k);
  let c, h, p, g, y = !1, C = !1;
  if (ht(e) ? (h = () => e.value, y = Rt(e)) : Ol(e) ? (h = () => r(e), y = !0) : Pe(e) ? (C = !0, y = e.some((k) => Ol(k) || Rt(k)), h = () => e.map((k) => {
    if (ht(k))
      return k.value;
    if (Ol(k))
      return r(k);
    if (Ne(k))
      return d ? d(k, 2) : k();
  })) : Ne(e) ? t ? h = d ? () => d(e, 2) : e : h = () => {
    if (p) {
      tl();
      try {
        p();
      } finally {
        ll();
      }
    }
    const k = gl;
    gl = c;
    try {
      return d ? d(e, 3, [g]) : e(g);
    } finally {
      gl = k;
    }
  } : h = zt, t && a) {
    const k = h, D = a === !0 ? 1 / 0 : a;
    h = () => _t(k(), D);
  }
  const x = Qo(), b = () => {
    c.stop(), x && x.active && Hn(x.effects, c);
  };
  if (i && t) {
    const k = t;
    t = (...D) => {
      k(...D), b();
    };
  }
  let U = C ? new Array(e.length).fill(pa) : pa;
  const O = (k) => {
    if (!(!(c.flags & 1) || !c.dirty && !k))
      if (t) {
        const D = c.run();
        if (a || y || (C ? D.some((M, W) => Pt(M, U[W])) : Pt(D, U))) {
          p && p();
          const M = gl;
          gl = c;
          try {
            const W = [
              D,
              // pass undefined as the old value when it's changed for the first time
              U === pa ? void 0 : C && U[0] === pa ? [] : U,
              g
            ];
            U = D, d ? d(t, 3, W) : (
              // @ts-expect-error
              t(...W)
            );
          } finally {
            gl = M;
          }
        }
      } else
        c.run();
  };
  return o && o(O), c = new ws(h), c.scheduler = s ? () => s(O, !1) : O, g = (k) => Su(k, !1, c), p = c.onStop = () => {
    const k = Aa.get(c);
    if (k) {
      if (d)
        d(k, 4);
      else
        for (const D of k) D();
      Aa.delete(c);
    }
  }, t ? n ? O(!0) : U = c.run() : s ? s(O.bind(null, !0), !0) : c.run(), b.pause = c.pause.bind(c), b.resume = c.resume.bind(c), b.stop = b, b;
}
function _t(e, t = 1 / 0, l) {
  if (t <= 0 || !et(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, ht(e))
    _t(e.value, t, l);
  else if (Pe(e))
    for (let n = 0; n < e.length; n++)
      _t(e[n], t, l);
  else if (Fl(e) || El(e))
    e.forEach((n) => {
      _t(n, t, l);
    });
  else if (ps(e)) {
    for (const n in e)
      _t(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && _t(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function da(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    tn(a, t, l);
  }
}
function Ht(e, t, l, n) {
  if (Ne(e)) {
    const a = da(e, t, l, n);
    return a && ms(a) && a.catch((i) => {
      tn(i, t, l);
    }), a;
  }
  if (Pe(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(Ht(e[i], t, l, n));
    return a;
  }
}
function tn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Xe;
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
      tl(), da(i, null, 10, [
        e,
        d,
        r
      ]), ll();
      return;
    }
  }
  Vu(e, l, a, n, s);
}
function Vu(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const St = [];
let Ft = -1;
const Rl = [];
let ol = null, Pl = 0;
const js = /* @__PURE__ */ Promise.resolve();
let Ea = null;
function Bl(e) {
  const t = Ea || js;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Iu(e) {
  let t = Ft + 1, l = St.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = St[n], i = na(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function ti(e) {
  if (!(e.flags & 1)) {
    const t = na(e), l = St[St.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= na(l) ? St.push(e) : St.splice(Iu(t), 0, e), e.flags |= 1, Ds();
  }
}
function Ds() {
  Ea || (Ea = js.then(Ls));
}
function Pu(e) {
  Pe(e) ? Rl.push(...e) : ol && e.id === -1 ? ol.splice(Pl + 1, 0, e) : e.flags & 1 || (Rl.push(e), e.flags |= 1), Ds();
}
function wi(e, t, l = Ft + 1) {
  for (; l < St.length; l++) {
    const n = St[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      St.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function qs(e) {
  if (Rl.length) {
    const t = [...new Set(Rl)].sort(
      (l, n) => na(l) - na(n)
    );
    if (Rl.length = 0, ol) {
      ol.push(...t);
      return;
    }
    for (ol = t, Pl = 0; Pl < ol.length; Pl++) {
      const l = ol[Pl];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    ol = null, Pl = 0;
  }
}
const na = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ls(e) {
  try {
    for (Ft = 0; Ft < St.length; Ft++) {
      const t = St[Ft];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), da(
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
    Ft = -1, St.length = 0, qs(), Ea = null, (St.length || Rl.length) && Ls();
  }
}
let mt = null, Fs = null;
function Oa(e) {
  const t = mt;
  return mt = e, Fs = e && e.type.__scopeId || null, t;
}
function re(e, t = mt, l) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && ja(-1);
    const i = Oa(t);
    let s;
    try {
      s = e(...a);
    } finally {
      Oa(i), n._d && ja(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ke(e, t) {
  if (mt === null)
    return e;
  const l = sn(mt), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, d = Xe] = t[a];
    i && (Ne(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && _t(s), n.push({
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
function pl(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let d = o.dir[n];
    d && (tl(), Ht(d, l, 8, [
      e.el,
      o,
      e,
      t
    ]), ll());
  }
}
const Bs = Symbol("_vte"), Tu = (e) => e.__isTeleport, Ql = (e) => e && (e.disabled || e.disabled === ""), Ci = (e) => e && (e.defer || e.defer === ""), $i = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Si = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Pn = (e, t) => {
  const l = e && e.to;
  return ot(l) ? t ? t(l) : null : l;
}, zs = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, d, r) {
    const {
      mc: c,
      pc: h,
      pbc: p,
      o: { insert: g, querySelector: y, createText: C, createComment: x }
    } = r, b = Ql(t.props);
    let { shapeFlag: U, children: O, dynamicChildren: k } = t;
    if (e == null) {
      const D = t.el = C(""), M = t.anchor = C("");
      g(D, l, n), g(M, l, n);
      const W = (ue, de) => {
        U & 16 && c(
          O,
          ue,
          de,
          a,
          i,
          s,
          o,
          d
        );
      }, F = () => {
        const ue = t.target = Pn(t.props, y), de = Ws(ue, t, C, g);
        ue && (s !== "svg" && $i(ue) ? s = "svg" : s !== "mathml" && Si(ue) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(ue), b || (W(ue, de), $a(t, !1)));
      };
      b && (W(l, M), $a(t, !0)), Ci(t.props) ? (t.el.__isMounted = !1, Ct(() => {
        F(), delete t.el.__isMounted;
      }, i)) : F();
    } else {
      if (Ci(t.props) && e.el.__isMounted === !1) {
        Ct(() => {
          zs.process(
            e,
            t,
            l,
            n,
            a,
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
      const D = t.anchor = e.anchor, M = t.target = e.target, W = t.targetAnchor = e.targetAnchor, F = Ql(e.props), ue = F ? l : M, de = F ? D : W;
      if (s === "svg" || $i(M) ? s = "svg" : (s === "mathml" || Si(M)) && (s = "mathml"), k ? (p(
        e.dynamicChildren,
        k,
        ue,
        a,
        i,
        s,
        o
      ), si(e, t, !0)) : d || h(
        e,
        t,
        ue,
        de,
        a,
        i,
        s,
        o,
        !1
      ), b)
        F ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ya(
          t,
          l,
          D,
          r,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const be = t.target = Pn(
          t.props,
          y
        );
        be && ya(
          t,
          be,
          null,
          r,
          0
        );
      } else F && ya(
        t,
        M,
        W,
        r,
        1
      );
      $a(t, b);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: d,
      targetStart: r,
      targetAnchor: c,
      target: h,
      props: p
    } = e;
    if (h && (a(r), a(c)), i && a(d), s & 16) {
      const g = i || !Ql(p);
      for (let y = 0; y < o.length; y++) {
        const C = o[y];
        n(
          C,
          t,
          l,
          g,
          !!C.dynamicChildren
        );
      }
    }
  },
  move: ya,
  hydrate: Uu
};
function ya(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: d, children: r, props: c } = e, h = i === 2;
  if (h && n(s, t, l), (!h || Ql(c)) && d & 16)
    for (let p = 0; p < r.length; p++)
      a(
        r[p],
        t,
        l,
        2
      );
  h && n(o, t, l);
}
function Uu(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: d, insert: r, createText: c }
}, h) {
  function p(C, x, b, U) {
    x.anchor = h(
      s(C),
      x,
      o(C),
      l,
      n,
      a,
      i
    ), x.targetStart = b, x.targetAnchor = U;
  }
  const g = t.target = Pn(
    t.props,
    d
  ), y = Ql(t.props);
  if (g) {
    const C = g._lpa || g.firstChild;
    if (t.shapeFlag & 16)
      if (y)
        p(
          e,
          t,
          C,
          C && s(C)
        );
      else {
        t.anchor = s(e);
        let x = C;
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
        t.targetAnchor || Ws(g, t, c, r), h(
          C && s(C),
          t,
          g,
          l,
          n,
          a,
          i
        );
      }
    $a(t, y);
  } else y && t.shapeFlag & 16 && p(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Au = zs;
function $a(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function Ws(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[Bs] = i, e && (n(a, e), n(i, e)), i;
}
const Eu = Symbol("_leaveCb");
function li(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, li(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function zl(e, t) {
  return Ne(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    pt({ name: e.name }, t, { setup: e })
  ) : e;
}
function ca() {
  const e = ri();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Hs(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Ra = /* @__PURE__ */ new WeakMap();
function Zl(e, t, l, n, a = !1) {
  if (Pe(e)) {
    e.forEach(
      (y, C) => Zl(
        y,
        t && (Pe(t) ? t[C] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (Ml(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Zl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? sn(n.component) : n.el, s = a ? null : i, { i: o, r: d } = e, r = t && t.r, c = o.refs === Xe ? o.refs = {} : o.refs, h = o.setupState, p = Ye(h), g = h === Xe ? vs : (y) => Qe(p, y);
  if (r != null && r !== d) {
    if (xi(t), ot(r))
      c[r] = null, g(r) && (h[r] = null);
    else if (ht(r)) {
      r.value = null;
      const y = t;
      y.k && (c[y.k] = null);
    }
  }
  if (Ne(d))
    da(d, o, 12, [s, c]);
  else {
    const y = ot(d), C = ht(d);
    if (y || C) {
      const x = () => {
        if (e.f) {
          const b = y ? g(d) ? h[d] : c[d] : d.value;
          if (a)
            Pe(b) && Hn(b, i);
          else if (Pe(b))
            b.includes(i) || b.push(i);
          else if (y)
            c[d] = [i], g(d) && (h[d] = c[d]);
          else {
            const U = [i];
            d.value = U, e.k && (c[e.k] = U);
          }
        } else y ? (c[d] = s, g(d) && (h[d] = s)) : C && (d.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const b = () => {
          x(), Ra.delete(e);
        };
        b.id = -1, Ra.set(e, b), Ct(b, l);
      } else
        xi(e), x();
    }
  }
}
function xi(e) {
  const t = Ra.get(e);
  t && (t.flags |= 8, Ra.delete(e));
}
Za().requestIdleCallback;
Za().cancelIdleCallback;
const Ml = (e) => !!e.type.__asyncLoader, Ks = (e) => e.type.__isKeepAlive;
function Ou(e, t) {
  Js(e, "a", t);
}
function Ru(e, t) {
  Js(e, "da", t);
}
function Js(e, t, l = kt) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (ln(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      Ks(a.parent.vnode) && Mu(n, t, l, a), a = a.parent;
  }
}
function Mu(e, t, l, n) {
  const a = ln(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Gt(() => {
    Hn(n[t], a);
  }, l);
}
function ln(e, t, l = kt, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      tl();
      const o = fa(l), d = Ht(t, l, e, s);
      return o(), ll(), d;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const sl = (e) => (t, l = kt) => {
  (!oa || e === "sp") && ln(e, (...n) => t(...n), l);
}, Nu = sl("bm"), Tt = sl("m"), ju = sl(
  "bu"
), Gs = sl("u"), ai = sl(
  "bum"
), Gt = sl("um"), Du = sl(
  "sp"
), qu = sl("rtg"), Lu = sl("rtc");
function Fu(e, t = kt) {
  ln("ec", e, t);
}
const Xs = "components";
function Ys(e, t) {
  return _s(Xs, e, !0, t) || e;
}
const Qs = Symbol.for("v-ndc");
function Zs(e) {
  return ot(e) ? _s(Xs, e, !1) || e : e || Qs;
}
function _s(e, t, l = !0, n = !1) {
  const a = mt || kt;
  if (a) {
    const i = a.type;
    {
      const o = Tr(
        i,
        !1
      );
      if (o && (o === t || o === Ot(t) || o === Qa(Ot(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      Vi(a[e] || i[e], t) || // global registration
      Vi(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function Vi(e, t) {
  return e && (e[t] || e[Ot(t)] || e[Qa(Ot(t))]);
}
function oe(e, t, l, n) {
  let a;
  const i = l, s = Pe(e);
  if (s || ot(e)) {
    const o = s && Ol(e);
    let d = !1, r = !1;
    o && (d = !Rt(e), r = vl(e), e = en(e)), a = new Array(e.length);
    for (let c = 0, h = e.length; c < h; c++)
      a[c] = t(
        d ? r ? Ua(vt(e[c])) : vt(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let o = 0; o < e; o++)
      a[o] = t(o + 1, o, void 0, i);
  } else if (et(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (o, d) => t(o, d, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let d = 0, r = o.length; d < r; d++) {
        const c = o[d];
        a[d] = t(e[c], c, d, i);
      }
    }
  else
    a = [];
  return a;
}
function $t(e, t, l = {}, n, a) {
  if (mt.ce || mt.parent && Ml(mt.parent) && mt.parent.ce) {
    const r = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), u(), me(
      q,
      null,
      [N("slot", l, n && n())],
      r ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), u();
  const s = i && eo(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, d = me(
    q,
    {
      key: (o && !qt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return d.scopeId && (d.slotScopeIds = [d.scopeId + "-s"]), i && i._c && (i._d = !0), d;
}
function eo(e) {
  return e.some((t) => sa(t) ? !(t.type === al || t.type === q && !eo(t.children)) : !0) ? e : null;
}
const Tn = (e) => e ? ko(e) ? sn(e) : Tn(e.parent) : null, _l = (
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
    $parent: (e) => Tn(e.parent),
    $root: (e) => Tn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => lo(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ti(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Bl.bind(e.proxy)),
    $watch: (e) => dr.bind(e)
  })
), mn = (e, t) => e !== Xe && !e.__isScriptSetup && Qe(e, t), Bu = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: d } = e;
    let r;
    if (t[0] !== "$") {
      const g = s[t];
      if (g !== void 0)
        switch (g) {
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
        if (mn(n, t))
          return s[t] = 1, n[t];
        if (a !== Xe && Qe(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (r = e.propsOptions[0]) && Qe(r, t)
        )
          return s[t] = 3, i[t];
        if (l !== Xe && Qe(l, t))
          return s[t] = 4, l[t];
        Un && (s[t] = 0);
      }
    }
    const c = _l[t];
    let h, p;
    if (c)
      return t === "$attrs" && bt(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Xe && Qe(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      p = d.config.globalProperties, Qe(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return mn(a, t) ? (a[t] = l, !0) : n !== Xe && Qe(n, t) ? (n[t] = l, !0) : Qe(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let d, r;
    return !!(l[o] || e !== Xe && o[0] !== "$" && Qe(e, o) || mn(t, o) || (d = i[0]) && Qe(d, o) || Qe(n, o) || Qe(_l, o) || Qe(a.config.globalProperties, o) || (r = s.__cssModules) && r[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Qe(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function Ma(e) {
  return Pe(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ft(e, t) {
  return !e || !t ? e || t : Pe(e) && Pe(t) ? e.concat(t) : pt({}, Ma(e), Ma(t));
}
let Un = !0;
function zu(e) {
  const t = lo(e), l = e.proxy, n = e.ctx;
  Un = !1, t.beforeCreate && Ii(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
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
    updated: y,
    activated: C,
    deactivated: x,
    beforeDestroy: b,
    beforeUnmount: U,
    destroyed: O,
    unmounted: k,
    render: D,
    renderTracked: M,
    renderTriggered: W,
    errorCaptured: F,
    serverPrefetch: ue,
    // public API
    expose: de,
    inheritAttrs: be,
    // assets
    components: K,
    directives: se,
    filters: le
  } = t;
  if (r && Wu(r, n, null), s)
    for (const J in s) {
      const S = s[J];
      Ne(S) && (n[J] = S.bind(l));
    }
  if (a) {
    const J = a.call(l, l);
    et(J) && (e.data = Zn(J));
  }
  if (Un = !0, i)
    for (const J in i) {
      const S = i[J], I = Ne(S) ? S.bind(l, l) : Ne(S.get) ? S.get.bind(l, l) : zt, $ = !Ne(S) && Ne(S.set) ? S.set.bind(l) : zt, w = te({
        get: I,
        set: $
      });
      Object.defineProperty(n, J, {
        enumerable: !0,
        configurable: !0,
        get: () => w.value,
        set: (Z) => w.value = Z
      });
    }
  if (o)
    for (const J in o)
      to(o[J], n, l, J);
  if (d) {
    const J = Ne(d) ? d.call(l) : d;
    Reflect.ownKeys(J).forEach((S) => {
      Yu(S, J[S]);
    });
  }
  c && Ii(c, e, "c");
  function ie(J, S) {
    Pe(S) ? S.forEach((I) => J(I.bind(l))) : S && J(S.bind(l));
  }
  if (ie(Nu, h), ie(Tt, p), ie(ju, g), ie(Gs, y), ie(Ou, C), ie(Ru, x), ie(Fu, F), ie(Lu, M), ie(qu, W), ie(ai, U), ie(Gt, k), ie(Du, ue), Pe(de))
    if (de.length) {
      const J = e.exposed || (e.exposed = {});
      de.forEach((S) => {
        Object.defineProperty(J, S, {
          get: () => l[S],
          set: (I) => l[S] = I,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  D && e.render === zt && (e.render = D), be != null && (e.inheritAttrs = be), K && (e.components = K), se && (e.directives = se), ue && Hs(e);
}
function Wu(e, t, l = zt) {
  Pe(e) && (e = An(e));
  for (const n in e) {
    const a = e[n];
    let i;
    et(a) ? "default" in a ? i = Sa(
      a.from || n,
      a.default,
      !0
    ) : i = Sa(a.from || n) : i = Sa(a), ht(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function Ii(e, t, l) {
  Ht(
    Pe(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function to(e, t, l, n) {
  let a = n.includes(".") ? mo(l, n) : () => l[n];
  if (ot(e)) {
    const i = t[e];
    Ne(i) && Je(a, i);
  } else if (Ne(e))
    Je(a, e.bind(l));
  else if (et(e))
    if (Pe(e))
      e.forEach((i) => to(i, t, l, n));
    else {
      const i = Ne(e.handler) ? e.handler.bind(l) : t[e.handler];
      Ne(i) && Je(a, i, e);
    }
}
function lo(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let d;
  return o ? d = o : !a.length && !l && !n ? d = t : (d = {}, a.length && a.forEach(
    (r) => Na(d, r, s, !0)
  ), Na(d, t, s)), et(t) && i.set(t, d), d;
}
function Na(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && Na(e, i, l, !0), a && a.forEach(
    (s) => Na(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = Hu[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const Hu = {
  data: Pi,
  props: Ti,
  emits: Ti,
  // objects
  methods: Jl,
  computed: Jl,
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
  components: Jl,
  directives: Jl,
  // watch
  watch: Ju,
  // provide / inject
  provide: Pi,
  inject: Ku
};
function Pi(e, t) {
  return t ? e ? function() {
    return pt(
      Ne(e) ? e.call(this, this) : e,
      Ne(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ku(e, t) {
  return Jl(An(e), An(t));
}
function An(e) {
  if (Pe(e)) {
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
function Jl(e, t) {
  return e ? pt(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ti(e, t) {
  return e ? Pe(e) && Pe(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : pt(
    /* @__PURE__ */ Object.create(null),
    Ma(e),
    Ma(t ?? {})
  ) : t;
}
function Ju(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = pt(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = wt(e[n], t[n]);
  return l;
}
function ao() {
  return {
    app: null,
    config: {
      isNativeTag: vs,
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
let Gu = 0;
function Xu(e, t) {
  return function(n, a = null) {
    Ne(n) || (n = pt({}, n)), a != null && !et(a) && (a = null);
    const i = ao(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let d = !1;
    const r = i.app = {
      _uid: Gu++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: Ar,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...h) {
        return s.has(c) || (c && Ne(c.install) ? (s.add(c), c.install(r, ...h)) : Ne(c) && (s.add(c), c(r, ...h))), r;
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
          const g = r._ceVNode || N(n, a);
          return g.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(g, c, p), d = !0, r._container = c, c.__vue_app__ = r, sn(g.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        d && (Ht(
          o,
          r._instance,
          16
        ), e(null, r._container), delete r._container.__vue_app__);
      },
      provide(c, h) {
        return i.provides[c] = h, r;
      },
      runWithContext(c) {
        const h = Nl;
        Nl = r;
        try {
          return c();
        } finally {
          Nl = h;
        }
      }
    };
    return r;
  };
}
let Nl = null;
function Yu(e, t) {
  if (kt) {
    let l = kt.provides;
    const n = kt.parent && kt.parent.provides;
    n === l && (l = kt.provides = Object.create(n)), l[e] = t;
  }
}
function Sa(e, t, l = !1) {
  const n = ri();
  if (n || Nl) {
    let a = Nl ? Nl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && Ne(t) ? t.call(n && n.proxy) : t;
  }
}
const no = {}, io = () => Object.create(no), so = (e) => Object.getPrototypeOf(e) === no;
function Qu(e, t, l, n = !1) {
  const a = {}, i = io();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), oo(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : pu(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function Zu(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Ye(a), [d] = e.propsOptions;
  let r = !1;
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
        if (an(e.emitsOptions, p))
          continue;
        const g = t[p];
        if (d)
          if (Qe(i, p))
            g !== i[p] && (i[p] = g, r = !0);
          else {
            const y = Ot(p);
            a[y] = En(
              d,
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
    oo(e, t, a, i) && (r = !0);
    let c;
    for (const h in o)
      (!t || // for camelCase
      !Qe(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = il(h)) === h || !Qe(t, c))) && (d ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[c] !== void 0) && (a[h] = En(
        d,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete a[h]);
    if (i !== o)
      for (const h in i)
        (!t || !Qe(t, h)) && (delete i[h], r = !0);
  }
  r && Zt(e.attrs, "set", "");
}
function oo(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let d in t) {
      if (Gl(d))
        continue;
      const r = t[d];
      let c;
      a && Qe(a, c = Ot(d)) ? !i || !i.includes(c) ? l[c] = r : (o || (o = {}))[c] = r : an(e.emitsOptions, d) || (!(d in n) || r !== n[d]) && (n[d] = r, s = !0);
    }
  if (i) {
    const d = Ye(l), r = o || Xe;
    for (let c = 0; c < i.length; c++) {
      const h = i[c];
      l[h] = En(
        a,
        d,
        h,
        r[h],
        e,
        !Qe(r, h)
      );
    }
  }
  return s;
}
function En(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Qe(s, "default");
    if (o && n === void 0) {
      const d = s.default;
      if (s.type !== Function && !s.skipFactory && Ne(d)) {
        const { propsDefaults: r } = a;
        if (l in r)
          n = r[l];
        else {
          const c = fa(a);
          n = r[l] = d.call(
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
    ] && (n === "" || n === il(l)) && (n = !0));
  }
  return n;
}
const _u = /* @__PURE__ */ new WeakMap();
function uo(e, t, l = !1) {
  const n = l ? _u : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let d = !1;
  if (!Ne(e)) {
    const c = (h) => {
      d = !0;
      const [p, g] = uo(h, t, !0);
      pt(s, p), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !d)
    return et(e) && n.set(e, Al), Al;
  if (Pe(i))
    for (let c = 0; c < i.length; c++) {
      const h = Ot(i[c]);
      Ui(h) && (s[h] = Xe);
    }
  else if (i)
    for (const c in i) {
      const h = Ot(c);
      if (Ui(h)) {
        const p = i[c], g = s[h] = Pe(p) || Ne(p) ? { type: p } : pt({}, p), y = g.type;
        let C = !1, x = !0;
        if (Pe(y))
          for (let b = 0; b < y.length; ++b) {
            const U = y[b], O = Ne(U) && U.name;
            if (O === "Boolean") {
              C = !0;
              break;
            } else O === "String" && (x = !1);
          }
        else
          C = Ne(y) && y.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = C, g[
          1
          /* shouldCastTrue */
        ] = x, (C || Qe(g, "default")) && o.push(h);
      }
    }
  const r = [s, o];
  return et(e) && n.set(e, r), r;
}
function Ui(e) {
  return e[0] !== "$" && !Gl(e);
}
const ni = (e) => e === "_" || e === "_ctx" || e === "$stable", ii = (e) => Pe(e) ? e.map(Bt) : [Bt(e)], er = (e, t, l) => {
  if (t._n)
    return t;
  const n = re((...a) => ii(t(...a)), l);
  return n._c = !1, n;
}, ro = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (ni(a)) continue;
    const i = e[a];
    if (Ne(i))
      t[a] = er(a, i, n);
    else if (i != null) {
      const s = ii(i);
      t[a] = () => s;
    }
  }
}, co = (e, t) => {
  const l = ii(t);
  e.slots.default = () => l;
}, fo = (e, t, l) => {
  for (const n in t)
    (l || !ni(n)) && (e[n] = t[n]);
}, tr = (e, t, l) => {
  const n = e.slots = io();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (fo(n, t, l), l && ys(n, "_", a, !0)) : ro(t, n);
  } else t && co(e, t);
}, lr = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Xe;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : fo(a, t, l) : (i = !t.$stable, ro(t, a)), s = t;
  } else t && (co(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !ni(o) && s[o] == null && delete a[o];
}, Ct = yr;
function ar(e) {
  return nr(e);
}
function nr(e, t) {
  const l = Za();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: d,
    setText: r,
    setElementText: c,
    parentNode: h,
    nextSibling: p,
    setScopeId: g = zt,
    insertStaticContent: y
  } = e, C = (V, A, j, ee = null, Y = null, _ = null, fe = void 0, ve = null, ce = !!A.dynamicChildren) => {
    if (V === A)
      return;
    V && !Hl(V, A) && (ee = Fe(V), Z(V, Y, _, !0), V = null), A.patchFlag === -2 && (ce = !1, A.dynamicChildren = null);
    const { type: ae, ref: Ie, shapeFlag: ge } = A;
    switch (ae) {
      case nn:
        x(V, A, j, ee);
        break;
      case al:
        b(V, A, j, ee);
        break;
      case xa:
        V == null && U(A, j, ee, fe);
        break;
      case q:
        K(
          V,
          A,
          j,
          ee,
          Y,
          _,
          fe,
          ve,
          ce
        );
        break;
      default:
        ge & 1 ? D(
          V,
          A,
          j,
          ee,
          Y,
          _,
          fe,
          ve,
          ce
        ) : ge & 6 ? se(
          V,
          A,
          j,
          ee,
          Y,
          _,
          fe,
          ve,
          ce
        ) : (ge & 64 || ge & 128) && ae.process(
          V,
          A,
          j,
          ee,
          Y,
          _,
          fe,
          ve,
          ce,
          Q
        );
    }
    Ie != null && Y ? Zl(Ie, V && V.ref, _, A || V, !A) : Ie == null && V && V.ref != null && Zl(V.ref, null, _, V, !0);
  }, x = (V, A, j, ee) => {
    if (V == null)
      n(
        A.el = o(A.children),
        j,
        ee
      );
    else {
      const Y = A.el = V.el;
      A.children !== V.children && r(Y, A.children);
    }
  }, b = (V, A, j, ee) => {
    V == null ? n(
      A.el = d(A.children || ""),
      j,
      ee
    ) : A.el = V.el;
  }, U = (V, A, j, ee) => {
    [V.el, V.anchor] = y(
      V.children,
      A,
      j,
      ee,
      V.el,
      V.anchor
    );
  }, O = ({ el: V, anchor: A }, j, ee) => {
    let Y;
    for (; V && V !== A; )
      Y = p(V), n(V, j, ee), V = Y;
    n(A, j, ee);
  }, k = ({ el: V, anchor: A }) => {
    let j;
    for (; V && V !== A; )
      j = p(V), a(V), V = j;
    a(A);
  }, D = (V, A, j, ee, Y, _, fe, ve, ce) => {
    A.type === "svg" ? fe = "svg" : A.type === "math" && (fe = "mathml"), V == null ? M(
      A,
      j,
      ee,
      Y,
      _,
      fe,
      ve,
      ce
    ) : ue(
      V,
      A,
      Y,
      _,
      fe,
      ve,
      ce
    );
  }, M = (V, A, j, ee, Y, _, fe, ve) => {
    let ce, ae;
    const { props: Ie, shapeFlag: ge, transition: we, dirs: $e } = V;
    if (ce = V.el = s(
      V.type,
      _,
      Ie && Ie.is,
      Ie
    ), ge & 8 ? c(ce, V.children) : ge & 16 && F(
      V.children,
      ce,
      null,
      ee,
      Y,
      hn(V, _),
      fe,
      ve
    ), $e && pl(V, null, ee, "created"), W(ce, V, V.scopeId, fe, ee), Ie) {
      for (const ze in Ie)
        ze !== "value" && !Gl(ze) && i(ce, ze, null, Ie[ze], _, ee);
      "value" in Ie && i(ce, "value", null, Ie.value, _), (ae = Ie.onVnodeBeforeMount) && Lt(ae, ee, V);
    }
    $e && pl(V, null, ee, "beforeMount");
    const Ae = ir(Y, we);
    Ae && we.beforeEnter(ce), n(ce, A, j), ((ae = Ie && Ie.onVnodeMounted) || Ae || $e) && Ct(() => {
      ae && Lt(ae, ee, V), Ae && we.enter(ce), $e && pl(V, null, ee, "mounted");
    }, Y);
  }, W = (V, A, j, ee, Y) => {
    if (j && g(V, j), ee)
      for (let _ = 0; _ < ee.length; _++)
        g(V, ee[_]);
    if (Y) {
      let _ = Y.subTree;
      if (A === _ || yo(_.type) && (_.ssContent === A || _.ssFallback === A)) {
        const fe = Y.vnode;
        W(
          V,
          fe,
          fe.scopeId,
          fe.slotScopeIds,
          Y.parent
        );
      }
    }
  }, F = (V, A, j, ee, Y, _, fe, ve, ce = 0) => {
    for (let ae = ce; ae < V.length; ae++) {
      const Ie = V[ae] = ve ? ul(V[ae]) : Bt(V[ae]);
      C(
        null,
        Ie,
        A,
        j,
        ee,
        Y,
        _,
        fe,
        ve
      );
    }
  }, ue = (V, A, j, ee, Y, _, fe) => {
    const ve = A.el = V.el;
    let { patchFlag: ce, dynamicChildren: ae, dirs: Ie } = A;
    ce |= V.patchFlag & 16;
    const ge = V.props || Xe, we = A.props || Xe;
    let $e;
    if (j && yl(j, !1), ($e = we.onVnodeBeforeUpdate) && Lt($e, j, A, V), Ie && pl(A, V, j, "beforeUpdate"), j && yl(j, !0), (ge.innerHTML && we.innerHTML == null || ge.textContent && we.textContent == null) && c(ve, ""), ae ? de(
      V.dynamicChildren,
      ae,
      ve,
      j,
      ee,
      hn(A, Y),
      _
    ) : fe || S(
      V,
      A,
      ve,
      null,
      j,
      ee,
      hn(A, Y),
      _,
      !1
    ), ce > 0) {
      if (ce & 16)
        be(ve, ge, we, j, Y);
      else if (ce & 2 && ge.class !== we.class && i(ve, "class", null, we.class, Y), ce & 4 && i(ve, "style", ge.style, we.style, Y), ce & 8) {
        const Ae = A.dynamicProps;
        for (let ze = 0; ze < Ae.length; ze++) {
          const Ee = Ae[ze], st = ge[Ee], X = we[Ee];
          (X !== st || Ee === "value") && i(ve, Ee, st, X, Y, j);
        }
      }
      ce & 1 && V.children !== A.children && c(ve, A.children);
    } else !fe && ae == null && be(ve, ge, we, j, Y);
    (($e = we.onVnodeUpdated) || Ie) && Ct(() => {
      $e && Lt($e, j, A, V), Ie && pl(A, V, j, "updated");
    }, ee);
  }, de = (V, A, j, ee, Y, _, fe) => {
    for (let ve = 0; ve < A.length; ve++) {
      const ce = V[ve], ae = A[ve], Ie = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ce.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ce.type === q || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Hl(ce, ae) || // - In the case of a component, it could contain anything.
        ce.shapeFlag & 198) ? h(ce.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          j
        )
      );
      C(
        ce,
        ae,
        Ie,
        null,
        ee,
        Y,
        _,
        fe,
        !0
      );
    }
  }, be = (V, A, j, ee, Y) => {
    if (A !== j) {
      if (A !== Xe)
        for (const _ in A)
          !Gl(_) && !(_ in j) && i(
            V,
            _,
            A[_],
            null,
            Y,
            ee
          );
      for (const _ in j) {
        if (Gl(_)) continue;
        const fe = j[_], ve = A[_];
        fe !== ve && _ !== "value" && i(V, _, ve, fe, Y, ee);
      }
      "value" in j && i(V, "value", A.value, j.value, Y);
    }
  }, K = (V, A, j, ee, Y, _, fe, ve, ce) => {
    const ae = A.el = V ? V.el : o(""), Ie = A.anchor = V ? V.anchor : o("");
    let { patchFlag: ge, dynamicChildren: we, slotScopeIds: $e } = A;
    $e && (ve = ve ? ve.concat($e) : $e), V == null ? (n(ae, j, ee), n(Ie, j, ee), F(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      A.children || [],
      j,
      Ie,
      Y,
      _,
      fe,
      ve,
      ce
    )) : ge > 0 && ge & 64 && we && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    V.dynamicChildren ? (de(
      V.dynamicChildren,
      we,
      j,
      Y,
      _,
      fe,
      ve
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (A.key != null || Y && A === Y.subTree) && si(
      V,
      A,
      !0
      /* shallow */
    )) : S(
      V,
      A,
      j,
      Ie,
      Y,
      _,
      fe,
      ve,
      ce
    );
  }, se = (V, A, j, ee, Y, _, fe, ve, ce) => {
    A.slotScopeIds = ve, V == null ? A.shapeFlag & 512 ? Y.ctx.activate(
      A,
      j,
      ee,
      fe,
      ce
    ) : le(
      A,
      j,
      ee,
      Y,
      _,
      fe,
      ce
    ) : G(V, A, ce);
  }, le = (V, A, j, ee, Y, _, fe) => {
    const ve = V.component = Sr(
      V,
      ee,
      Y
    );
    if (Ks(V) && (ve.ctx.renderer = Q), xr(ve, !1, fe), ve.asyncDep) {
      if (Y && Y.registerDep(ve, ie, fe), !V.el) {
        const ce = ve.subTree = N(al);
        b(null, ce, A, j), V.placeholder = ce.el;
      }
    } else
      ie(
        ve,
        V,
        A,
        j,
        Y,
        _,
        fe
      );
  }, G = (V, A, j) => {
    const ee = A.component = V.component;
    if (hr(V, A, j))
      if (ee.asyncDep && !ee.asyncResolved) {
        J(ee, A, j);
        return;
      } else
        ee.next = A, ee.update();
    else
      A.el = V.el, ee.vnode = A;
  }, ie = (V, A, j, ee, Y, _, fe) => {
    const ve = () => {
      if (V.isMounted) {
        let { next: ge, bu: we, u: $e, parent: Ae, vnode: ze } = V;
        {
          const R = vo(V);
          if (R) {
            ge && (ge.el = ze.el, J(V, ge, fe)), R.asyncDep.then(() => {
              V.isUnmounted || ve();
            });
            return;
          }
        }
        let Ee = ge, st;
        yl(V, !1), ge ? (ge.el = ze.el, J(V, ge, fe)) : ge = ze, we && Ca(we), (st = ge.props && ge.props.onVnodeBeforeUpdate) && Lt(st, Ae, ge, ze), yl(V, !0);
        const X = Ei(V), H = V.subTree;
        V.subTree = X, C(
          H,
          X,
          // parent may have changed if it's in a teleport
          h(H.el),
          // anchor may have changed if it's in a fragment
          Fe(H),
          V,
          Y,
          _
        ), ge.el = X.el, Ee === null && pr(V, X.el), $e && Ct($e, Y), (st = ge.props && ge.props.onVnodeUpdated) && Ct(
          () => Lt(st, Ae, ge, ze),
          Y
        );
      } else {
        let ge;
        const { el: we, props: $e } = A, { bm: Ae, m: ze, parent: Ee, root: st, type: X } = V, H = Ml(A);
        yl(V, !1), Ae && Ca(Ae), !H && (ge = $e && $e.onVnodeBeforeMount) && Lt(ge, Ee, A), yl(V, !0);
        {
          st.ce && // @ts-expect-error _def is private
          st.ce._def.shadowRoot !== !1 && st.ce._injectChildStyle(X);
          const R = V.subTree = Ei(V);
          C(
            null,
            R,
            j,
            ee,
            V,
            Y,
            _
          ), A.el = R.el;
        }
        if (ze && Ct(ze, Y), !H && (ge = $e && $e.onVnodeMounted)) {
          const R = A;
          Ct(
            () => Lt(ge, Ee, R),
            Y
          );
        }
        (A.shapeFlag & 256 || Ee && Ml(Ee.vnode) && Ee.vnode.shapeFlag & 256) && V.a && Ct(V.a, Y), V.isMounted = !0, A = j = ee = null;
      }
    };
    V.scope.on();
    const ce = V.effect = new ws(ve);
    V.scope.off();
    const ae = V.update = ce.run.bind(ce), Ie = V.job = ce.runIfDirty.bind(ce);
    Ie.i = V, Ie.id = V.uid, ce.scheduler = () => ti(Ie), yl(V, !0), ae();
  }, J = (V, A, j) => {
    A.component = V;
    const ee = V.vnode.props;
    V.vnode = A, V.next = null, Zu(V, A.props, ee, j), lr(V, A.children, j), tl(), wi(V), ll();
  }, S = (V, A, j, ee, Y, _, fe, ve, ce = !1) => {
    const ae = V && V.children, Ie = V ? V.shapeFlag : 0, ge = A.children, { patchFlag: we, shapeFlag: $e } = A;
    if (we > 0) {
      if (we & 128) {
        $(
          ae,
          ge,
          j,
          ee,
          Y,
          _,
          fe,
          ve,
          ce
        );
        return;
      } else if (we & 256) {
        I(
          ae,
          ge,
          j,
          ee,
          Y,
          _,
          fe,
          ve,
          ce
        );
        return;
      }
    }
    $e & 8 ? (Ie & 16 && Te(ae, Y, _), ge !== ae && c(j, ge)) : Ie & 16 ? $e & 16 ? $(
      ae,
      ge,
      j,
      ee,
      Y,
      _,
      fe,
      ve,
      ce
    ) : Te(ae, Y, _, !0) : (Ie & 8 && c(j, ""), $e & 16 && F(
      ge,
      j,
      ee,
      Y,
      _,
      fe,
      ve,
      ce
    ));
  }, I = (V, A, j, ee, Y, _, fe, ve, ce) => {
    V = V || Al, A = A || Al;
    const ae = V.length, Ie = A.length, ge = Math.min(ae, Ie);
    let we;
    for (we = 0; we < ge; we++) {
      const $e = A[we] = ce ? ul(A[we]) : Bt(A[we]);
      C(
        V[we],
        $e,
        j,
        null,
        Y,
        _,
        fe,
        ve,
        ce
      );
    }
    ae > Ie ? Te(
      V,
      Y,
      _,
      !0,
      !1,
      ge
    ) : F(
      A,
      j,
      ee,
      Y,
      _,
      fe,
      ve,
      ce,
      ge
    );
  }, $ = (V, A, j, ee, Y, _, fe, ve, ce) => {
    let ae = 0;
    const Ie = A.length;
    let ge = V.length - 1, we = Ie - 1;
    for (; ae <= ge && ae <= we; ) {
      const $e = V[ae], Ae = A[ae] = ce ? ul(A[ae]) : Bt(A[ae]);
      if (Hl($e, Ae))
        C(
          $e,
          Ae,
          j,
          null,
          Y,
          _,
          fe,
          ve,
          ce
        );
      else
        break;
      ae++;
    }
    for (; ae <= ge && ae <= we; ) {
      const $e = V[ge], Ae = A[we] = ce ? ul(A[we]) : Bt(A[we]);
      if (Hl($e, Ae))
        C(
          $e,
          Ae,
          j,
          null,
          Y,
          _,
          fe,
          ve,
          ce
        );
      else
        break;
      ge--, we--;
    }
    if (ae > ge) {
      if (ae <= we) {
        const $e = we + 1, Ae = $e < Ie ? A[$e].el : ee;
        for (; ae <= we; )
          C(
            null,
            A[ae] = ce ? ul(A[ae]) : Bt(A[ae]),
            j,
            Ae,
            Y,
            _,
            fe,
            ve,
            ce
          ), ae++;
      }
    } else if (ae > we)
      for (; ae <= ge; )
        Z(V[ae], Y, _, !0), ae++;
    else {
      const $e = ae, Ae = ae, ze = /* @__PURE__ */ new Map();
      for (ae = Ae; ae <= we; ae++) {
        const Me = A[ae] = ce ? ul(A[ae]) : Bt(A[ae]);
        Me.key != null && ze.set(Me.key, ae);
      }
      let Ee, st = 0;
      const X = we - Ae + 1;
      let H = !1, R = 0;
      const Ve = new Array(X);
      for (ae = 0; ae < X; ae++) Ve[ae] = 0;
      for (ae = $e; ae <= ge; ae++) {
        const Me = V[ae];
        if (st >= X) {
          Z(Me, Y, _, !0);
          continue;
        }
        let tt;
        if (Me.key != null)
          tt = ze.get(Me.key);
        else
          for (Ee = Ae; Ee <= we; Ee++)
            if (Ve[Ee - Ae] === 0 && Hl(Me, A[Ee])) {
              tt = Ee;
              break;
            }
        tt === void 0 ? Z(Me, Y, _, !0) : (Ve[tt - Ae] = ae + 1, tt >= R ? R = tt : H = !0, C(
          Me,
          A[tt],
          j,
          null,
          Y,
          _,
          fe,
          ve,
          ce
        ), st++);
      }
      const ut = H ? sr(Ve) : Al;
      for (Ee = ut.length - 1, ae = X - 1; ae >= 0; ae--) {
        const Me = Ae + ae, tt = A[Me], E = A[Me + 1], B = Me + 1 < Ie ? (
          // #13559, fallback to el placeholder for unresolved async component
          E.el || E.placeholder
        ) : ee;
        Ve[ae] === 0 ? C(
          null,
          tt,
          j,
          B,
          Y,
          _,
          fe,
          ve,
          ce
        ) : H && (Ee < 0 || ae !== ut[Ee] ? w(tt, j, B, 2) : Ee--);
      }
    }
  }, w = (V, A, j, ee, Y = null) => {
    const { el: _, type: fe, transition: ve, children: ce, shapeFlag: ae } = V;
    if (ae & 6) {
      w(V.component.subTree, A, j, ee);
      return;
    }
    if (ae & 128) {
      V.suspense.move(A, j, ee);
      return;
    }
    if (ae & 64) {
      fe.move(V, A, j, Q);
      return;
    }
    if (fe === q) {
      n(_, A, j);
      for (let ge = 0; ge < ce.length; ge++)
        w(ce[ge], A, j, ee);
      n(V.anchor, A, j);
      return;
    }
    if (fe === xa) {
      O(V, A, j);
      return;
    }
    if (ee !== 2 && ae & 1 && ve)
      if (ee === 0)
        ve.beforeEnter(_), n(_, A, j), Ct(() => ve.enter(_), Y);
      else {
        const { leave: ge, delayLeave: we, afterLeave: $e } = ve, Ae = () => {
          V.ctx.isUnmounted ? a(_) : n(_, A, j);
        }, ze = () => {
          _._isLeaving && _[Eu](
            !0
            /* cancelled */
          ), ge(_, () => {
            Ae(), $e && $e();
          });
        };
        we ? we(_, Ae, ze) : ze();
      }
    else
      n(_, A, j);
  }, Z = (V, A, j, ee = !1, Y = !1) => {
    const {
      type: _,
      props: fe,
      ref: ve,
      children: ce,
      dynamicChildren: ae,
      shapeFlag: Ie,
      patchFlag: ge,
      dirs: we,
      cacheIndex: $e
    } = V;
    if (ge === -2 && (Y = !1), ve != null && (tl(), Zl(ve, null, j, V, !0), ll()), $e != null && (A.renderCache[$e] = void 0), Ie & 256) {
      A.ctx.deactivate(V);
      return;
    }
    const Ae = Ie & 1 && we, ze = !Ml(V);
    let Ee;
    if (ze && (Ee = fe && fe.onVnodeBeforeUnmount) && Lt(Ee, A, V), Ie & 6)
      Oe(V.component, j, ee);
    else {
      if (Ie & 128) {
        V.suspense.unmount(j, ee);
        return;
      }
      Ae && pl(V, null, A, "beforeUnmount"), Ie & 64 ? V.type.remove(
        V,
        A,
        j,
        Q,
        ee
      ) : ae && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !ae.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (_ !== q || ge > 0 && ge & 64) ? Te(
        ae,
        A,
        j,
        !1,
        !0
      ) : (_ === q && ge & 384 || !Y && Ie & 16) && Te(ce, A, j), ee && Le(V);
    }
    (ze && (Ee = fe && fe.onVnodeUnmounted) || Ae) && Ct(() => {
      Ee && Lt(Ee, A, V), Ae && pl(V, null, A, "unmounted");
    }, j);
  }, Le = (V) => {
    const { type: A, el: j, anchor: ee, transition: Y } = V;
    if (A === q) {
      Ue(j, ee);
      return;
    }
    if (A === xa) {
      k(V);
      return;
    }
    const _ = () => {
      a(j), Y && !Y.persisted && Y.afterLeave && Y.afterLeave();
    };
    if (V.shapeFlag & 1 && Y && !Y.persisted) {
      const { leave: fe, delayLeave: ve } = Y, ce = () => fe(j, _);
      ve ? ve(V.el, _, ce) : ce();
    } else
      _();
  }, Ue = (V, A) => {
    let j;
    for (; V !== A; )
      j = p(V), a(V), V = j;
    a(A);
  }, Oe = (V, A, j) => {
    const { bum: ee, scope: Y, job: _, subTree: fe, um: ve, m: ce, a: ae } = V;
    Ai(ce), Ai(ae), ee && Ca(ee), Y.stop(), _ && (_.flags |= 8, Z(fe, V, A, j)), ve && Ct(ve, A), Ct(() => {
      V.isUnmounted = !0;
    }, A);
  }, Te = (V, A, j, ee = !1, Y = !1, _ = 0) => {
    for (let fe = _; fe < V.length; fe++)
      Z(V[fe], A, j, ee, Y);
  }, Fe = (V) => {
    if (V.shapeFlag & 6)
      return Fe(V.component.subTree);
    if (V.shapeFlag & 128)
      return V.suspense.next();
    const A = p(V.anchor || V.el), j = A && A[Bs];
    return j ? p(j) : A;
  };
  let Ke = !1;
  const he = (V, A, j) => {
    V == null ? A._vnode && Z(A._vnode, null, null, !0) : C(
      A._vnode || null,
      V,
      A,
      null,
      null,
      null,
      j
    ), A._vnode = V, Ke || (Ke = !0, wi(), qs(), Ke = !1);
  }, Q = {
    p: C,
    um: Z,
    m: w,
    r: Le,
    mt: le,
    mc: F,
    pc: S,
    pbc: de,
    n: Fe,
    o: e
  };
  return {
    render: he,
    hydrate: void 0,
    createApp: Xu(he)
  };
}
function hn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function yl({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ir(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function si(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (Pe(n) && Pe(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = ul(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && si(s, o)), o.type === nn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === al && !o.el && (o.el = s.el);
    }
}
function sr(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const d = e.length;
  for (n = 0; n < d; n++) {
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
function vo(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : vo(t);
}
function Ai(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const or = Symbol.for("v-scx"), ur = () => Sa(or);
function rr(e, t) {
  return oi(
    e,
    null,
    { flush: "sync" }
  );
}
function Je(e, t, l) {
  return oi(e, t, l);
}
function oi(e, t, l = Xe) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = pt({}, l), d = t && n || !t && i !== "post";
  let r;
  if (oa) {
    if (i === "sync") {
      const g = ur();
      r = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!d) {
      const g = () => {
      };
      return g.stop = zt, g.resume = zt, g.pause = zt, g;
    }
  }
  const c = kt;
  o.call = (g, y, C) => Ht(g, c, y, C);
  let h = !1;
  i === "post" ? o.scheduler = (g) => {
    Ct(g, c && c.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (g, y) => {
    y ? g() : ti(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, c && (g.id = c.uid, g.i = c));
  };
  const p = xu(e, t, o);
  return oa && (r ? r.push(p) : d && p()), p;
}
function dr(e, t, l) {
  const n = this.proxy, a = ot(e) ? e.includes(".") ? mo(n, e) : () => n[e] : e.bind(n, n);
  let i;
  Ne(t) ? i = t : (i = t.handler, l = t);
  const s = fa(this), o = oi(a, i.bind(n), l);
  return s(), o;
}
function mo(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function yt(e, t, l = Xe) {
  const n = ri(), a = Ot(t), i = il(t), s = ho(e, a), o = wu((d, r) => {
    let c, h = Xe, p;
    return rr(() => {
      const g = e[a];
      Pt(c, g) && (c = g, r());
    }), {
      get() {
        return d(), l.get ? l.get(c) : c;
      },
      set(g) {
        const y = l.set ? l.set(g) : g;
        if (!Pt(y, c) && !(h !== Xe && Pt(g, h)))
          return;
        const C = n.vnode.props;
        C && // check if parent has passed v-model
        (t in C || a in C || i in C) && (`onUpdate:${t}` in C || `onUpdate:${a}` in C || `onUpdate:${i}` in C) || (c = g, r()), n.emit(`update:${t}`, y), Pt(g, y) && Pt(g, h) && !Pt(y, p) && r(), h = g, p = y;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let d = 0;
    return {
      next() {
        return d < 2 ? { value: d++ ? s || Xe : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const ho = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ot(t)}Modifiers`] || e[`${il(t)}Modifiers`];
function cr(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Xe;
  let a = l;
  const i = t.startsWith("update:"), s = i && ho(n, t.slice(7));
  s && (s.trim && (a = l.map((c) => ot(c) ? c.trim() : c)), s.number && (a = l.map(Ta)));
  let o, d = n[o = rn(t)] || // also try camelCase event handler (#2249)
  n[o = rn(Ot(t))];
  !d && i && (d = n[o = rn(il(t))]), d && Ht(
    d,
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
    e.emitted[o] = !0, Ht(
      r,
      e,
      6,
      a
    );
  }
}
const fr = /* @__PURE__ */ new WeakMap();
function po(e, t, l = !1) {
  const n = l ? fr : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!Ne(e)) {
    const d = (r) => {
      const c = po(r, t, !0);
      c && (o = !0, pt(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  return !i && !o ? (et(e) && n.set(e, null), null) : (Pe(i) ? i.forEach((d) => s[d] = null) : pt(s, i), et(e) && n.set(e, s), s);
}
function an(e, t) {
  return !e || !Xa(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Qe(e, t[0].toLowerCase() + t.slice(1)) || Qe(e, il(t)) || Qe(e, t));
}
function Ei(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: d,
    render: r,
    renderCache: c,
    props: h,
    data: p,
    setupState: g,
    ctx: y,
    inheritAttrs: C
  } = e, x = Oa(e);
  let b, U;
  try {
    if (l.shapeFlag & 4) {
      const k = a || n, D = k;
      b = Bt(
        r.call(
          D,
          k,
          c,
          h,
          g,
          p,
          y
        )
      ), U = o;
    } else {
      const k = t;
      b = Bt(
        k.length > 1 ? k(
          h,
          { attrs: o, slots: s, emit: d }
        ) : k(
          h,
          null
        )
      ), U = t.props ? o : vr(o);
    }
  } catch (k) {
    ea.length = 0, tn(k, e, 1), b = N(al);
  }
  let O = b;
  if (U && C !== !1) {
    const k = Object.keys(U), { shapeFlag: D } = O;
    k.length && D & 7 && (i && k.some(Wn) && (U = mr(
      U,
      i
    )), O = Dl(O, U, !1, !0));
  }
  return l.dirs && (O = Dl(O, null, !1, !0), O.dirs = O.dirs ? O.dirs.concat(l.dirs) : l.dirs), l.transition && li(O, l.transition), b = O, Oa(x), b;
}
const vr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Xa(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, mr = (e, t) => {
  const l = {};
  for (const n in e)
    (!Wn(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function hr(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: d } = t, r = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && d >= 0) {
    if (d & 1024)
      return !0;
    if (d & 16)
      return n ? Oi(n, s, r) : !!s;
    if (d & 8) {
      const c = t.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        const p = c[h];
        if (s[p] !== n[p] && !an(r, p))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? Oi(n, s, r) : !0 : !!s;
  return !1;
}
function Oi(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (t[i] !== e[i] && !an(l, i))
      return !0;
  }
  return !1;
}
function pr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const yo = (e) => e.__isSuspense;
function yr(e, t) {
  t && t.pendingBranch ? Pe(e) ? t.effects.push(...e) : t.effects.push(e) : Pu(e);
}
const q = Symbol.for("v-fgt"), nn = Symbol.for("v-txt"), al = Symbol.for("v-cmt"), xa = Symbol.for("v-stc"), ea = [];
let Et = null;
function u(e = !1) {
  ea.push(Et = e ? null : []);
}
function gr() {
  ea.pop(), Et = ea[ea.length - 1] || null;
}
let ia = 1;
function ja(e, t = !1) {
  ia += e, e < 0 && Et && t && (Et.hasOnce = !0);
}
function go(e) {
  return e.dynamicChildren = ia > 0 ? Et || Al : null, gr(), ia > 0 && Et && Et.push(e), e;
}
function m(e, t, l, n, a, i) {
  return go(
    v(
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
function me(e, t, l, n, a) {
  return go(
    N(
      e,
      t,
      l,
      n,
      a,
      !0
    )
  );
}
function sa(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Hl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const bo = ({ key: e }) => e ?? null, Va = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? ot(e) || ht(e) || Ne(e) ? { i: mt, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, n = 0, a = null, i = e === q ? 0 : 1, s = !1, o = !1) {
  const d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && bo(t),
    ref: t && Va(t),
    scopeId: Fs,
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
    ctx: mt
  };
  return o ? (ui(d, l), i & 128 && e.normalize(d)) : l && (d.shapeFlag |= ot(l) ? 8 : 16), ia > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  Et && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (d.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  d.patchFlag !== 32 && Et.push(d), d;
}
const N = br;
function br(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === Qs) && (e = al), sa(e)) {
    const o = Dl(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && ui(o, l), ia > 0 && !i && Et && (o.shapeFlag & 6 ? Et[Et.indexOf(e)] = o : Et.push(o)), o.patchFlag = -2, o;
  }
  if (Ur(e) && (e = e.__vccOpts), t) {
    t = kr(t);
    let { class: o, style: d } = t;
    o && !ot(o) && (t.class = it(o)), et(d) && (ei(d) && !Pe(d) && (d = pt({}, d)), t.style = rl(d));
  }
  const s = ot(e) ? 1 : yo(e) ? 128 : Tu(e) ? 64 : et(e) ? 4 : Ne(e) ? 2 : 0;
  return v(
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
function kr(e) {
  return e ? ei(e) || so(e) ? pt({}, e) : e : null;
}
function Dl(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: d } = e, r = t ? dl(a || {}, t) : a, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: r,
    key: r && bo(r),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? Pe(i) ? i.concat(Va(t)) : [i, Va(t)] : Va(t)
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
    transition: d,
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
  return d && n && li(
    c,
    d.clone(c)
  ), c;
}
function z(e = " ", t = 0) {
  return N(nn, null, e, t);
}
function wr(e, t) {
  const l = N(xa, null, e);
  return l.staticCount = t, l;
}
function P(e = "", t = !1) {
  return t ? (u(), me(al, null, e)) : N(al, null, e);
}
function Bt(e) {
  return e == null || typeof e == "boolean" ? N(al) : Pe(e) ? N(
    q,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : sa(e) ? ul(e) : N(nn, null, String(e));
}
function ul(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Dl(e);
}
function ui(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (Pe(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), ui(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !so(t) ? t._ctx = mt : a === 3 && mt && (mt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ne(t) ? (t = { default: t, _ctx: mt }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [z(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function dl(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = it([t.class, n.class]));
      else if (a === "style")
        t.style = rl([t.style, n.style]);
      else if (Xa(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !(Pe(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
      } else a !== "" && (t[a] = n[a]);
  }
  return t;
}
function Lt(e, t, l, n = null) {
  Ht(e, t, 7, [
    l,
    n
  ]);
}
const Cr = ao();
let $r = 0;
function Sr(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || Cr, i = {
    uid: $r++,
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
    scope: new Yo(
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
    propsOptions: uo(n, a),
    emitsOptions: po(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Xe,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Xe,
    data: Xe,
    props: Xe,
    attrs: Xe,
    slots: Xe,
    refs: Xe,
    setupState: Xe,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = cr.bind(null, i), e.ce && e.ce(i), i;
}
let kt = null;
const ri = () => kt || mt;
let Da, On;
{
  const e = Za(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  Da = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => kt = l
  ), On = t(
    "__VUE_SSR_SETTERS__",
    (l) => oa = l
  );
}
const fa = (e) => {
  const t = kt;
  return Da(e), e.scope.on(), () => {
    e.scope.off(), Da(t);
  };
}, Ri = () => {
  kt && kt.scope.off(), Da(null);
};
function ko(e) {
  return e.vnode.shapeFlag & 4;
}
let oa = !1;
function xr(e, t = !1, l = !1) {
  t && On(t);
  const { props: n, children: a } = e.vnode, i = ko(e);
  Qu(e, n, i, t), tr(e, a, l || t);
  const s = i ? Vr(e, t) : void 0;
  return t && On(!1), s;
}
function Vr(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Bu);
  const { setup: n } = l;
  if (n) {
    tl();
    const a = e.setupContext = n.length > 1 ? Pr(e) : null, i = fa(e), s = da(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = ms(s);
    if (ll(), i(), (o || e.sp) && !Ml(e) && Hs(e), o) {
      if (s.then(Ri, Ri), t)
        return s.then((d) => {
          Mi(e, d);
        }).catch((d) => {
          tn(d, e, 0);
        });
      e.asyncDep = s;
    } else
      Mi(e, s);
  } else
    wo(e);
}
function Mi(e, t, l) {
  Ne(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : et(t) && (e.setupState = Ns(t)), wo(e);
}
function wo(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || zt);
  {
    const a = fa(e);
    tl();
    try {
      zu(e);
    } finally {
      ll(), a();
    }
  }
}
const Ir = {
  get(e, t) {
    return bt(e, "get", ""), e[t];
  }
};
function Pr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, Ir),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function sn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Ns(yu(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in _l)
        return _l[l](e);
    },
    has(t, l) {
      return l in t || l in _l;
    }
  })) : e.proxy;
}
function Tr(e, t = !0) {
  return Ne(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ur(e) {
  return Ne(e) && "__vccOpts" in e;
}
const te = (e, t) => $u(e, t, oa);
function ye(e, t, l) {
  try {
    ja(-1);
    const n = arguments.length;
    return n === 2 ? et(t) && !Pe(t) ? sa(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && sa(l) && (l = [l]), N(e, t, l));
  } finally {
    ja(1);
  }
}
const Ar = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Rn;
const Ni = typeof window < "u" && window.trustedTypes;
if (Ni)
  try {
    Rn = /* @__PURE__ */ Ni.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Co = Rn ? (e) => Rn.createHTML(e) : (e) => e, Er = "http://www.w3.org/2000/svg", Or = "http://www.w3.org/1998/Math/MathML", Qt = typeof document < "u" ? document : null, ji = Qt && /* @__PURE__ */ Qt.createElement("template"), Rr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? Qt.createElementNS(Er, e) : t === "mathml" ? Qt.createElementNS(Or, e) : l ? Qt.createElement(e, { is: l }) : Qt.createElement(e);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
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
  insertStaticContent(e, t, l, n, a, i) {
    const s = l ? l.previousSibling : t.lastChild;
    if (a && (a === i || a.nextSibling))
      for (; t.insertBefore(a.cloneNode(!0), l), !(a === i || !(a = a.nextSibling)); )
        ;
    else {
      ji.innerHTML = Co(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = ji.content;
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
}, Mr = Symbol("_vtc");
function Nr(e, t, l) {
  const n = e[Mr];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const qa = Symbol("_vod"), $o = Symbol("_vsh"), $l = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[qa] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : Kl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), Kl(e, !0), n.enter(e)) : n.leave(e, () => {
      Kl(e, !1);
    }) : Kl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Kl(e, t);
  }
};
function Kl(e, t) {
  e.style.display = t ? e[qa] : "none", e[$o] = !t;
}
const jr = Symbol(""), Dr = /(?:^|;)\s*display\s*:/;
function qr(e, t, l) {
  const n = e.style, a = ot(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (ot(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && Ia(n, o, "");
        }
      else
        for (const s in t)
          l[s] == null && Ia(n, s, "");
    for (const s in l)
      s === "display" && (i = !0), Ia(n, s, l[s]);
  } else if (a) {
    if (t !== l) {
      const s = n[jr];
      s && (l += ";" + s), n.cssText = l, i = Dr.test(l);
    }
  } else t && e.removeAttribute("style");
  qa in e && (e[qa] = i ? n.display : "", e[$o] && (n.display = "none"));
}
const Di = /\s*!important$/;
function Ia(e, t, l) {
  if (Pe(l))
    l.forEach((n) => Ia(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = Lr(e, t);
    Di.test(l) ? e.setProperty(
      il(n),
      l.replace(Di, ""),
      "important"
    ) : e[n] = l;
  }
}
const qi = ["Webkit", "Moz", "ms"], pn = {};
function Lr(e, t) {
  const l = pn[t];
  if (l)
    return l;
  let n = Ot(t);
  if (n !== "filter" && n in e)
    return pn[t] = n;
  n = Qa(n);
  for (let a = 0; a < qi.length; a++) {
    const i = qi[a] + n;
    if (i in e)
      return pn[t] = i;
  }
  return t;
}
const Li = "http://www.w3.org/1999/xlink";
function Fi(e, t, l, n, a, i = Go(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(Li, t.slice(6, t.length)) : e.setAttributeNS(Li, t, l) : l == null || i && !gs(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : qt(l) ? String(l) : l
  );
}
function Bi(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? Co(l) : l);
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
    o === "boolean" ? l = gs(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(a || t);
}
function el(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function Fr(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const zi = Symbol("_vei");
function Br(e, t, l, n, a = null) {
  const i = e[zi] || (e[zi] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, d] = zr(t);
    if (n) {
      const r = i[t] = Kr(
        n,
        a
      );
      el(e, o, r, d);
    } else s && (Fr(e, o, s, d), i[t] = void 0);
  }
}
const Wi = /(?:Once|Passive|Capture)$/;
function zr(e) {
  let t;
  if (Wi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Wi); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : il(e.slice(2)), t];
}
let yn = 0;
const Wr = /* @__PURE__ */ Promise.resolve(), Hr = () => yn || (Wr.then(() => yn = 0), yn = Date.now());
function Kr(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    Ht(
      Jr(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = Hr(), l;
}
function Jr(e, t) {
  if (Pe(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (a) => !a._stopped && n && n(a)
    );
  } else
    return t;
}
const Hi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Gr = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? Nr(e, n, s) : t === "style" ? qr(e, l, n) : Xa(t) ? Wn(t) || Br(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Xr(e, t, n, s)) ? (Bi(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Fi(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !ot(n)) ? Bi(e, Ot(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Fi(e, t, n, s));
};
function Xr(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Hi(t) && Ne(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Hi(t) && ot(l) ? !1 : t in e;
}
const ml = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Pe(t) ? (l) => Ca(t, l) : t;
};
function Yr(e) {
  e.target.composing = !0;
}
function Ki(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Mt = Symbol("_assign"), He = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[Mt] = ml(a);
    const i = n || a.props && a.props.type === "number";
    el(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = Ta(o)), e[Mt](o);
    }), l && el(e, "change", () => {
      e.value = e.value.trim();
    }), t || (el(e, "compositionstart", Yr), el(e, "compositionend", Ki), el(e, "change", Ki));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[Mt] = ml(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Ta(e.value) : e.value, d = t ?? "";
    o !== d && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === d) || (e.value = d));
  }
}, La = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[Mt] = ml(l), el(e, "change", () => {
      const n = e._modelValue, a = ql(e), i = e.checked, s = e[Mt];
      if (Pe(n)) {
        const o = Jn(n, a), d = o !== -1;
        if (i && !d)
          s(n.concat(a));
        else if (!i && d) {
          const r = [...n];
          r.splice(o, 1), s(r);
        }
      } else if (Fl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(xo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Ji,
  beforeUpdate(e, t, l) {
    e[Mt] = ml(l), Ji(e, t, l);
  }
};
function Ji(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (Pe(t))
    a = Jn(t, n.props.value) > -1;
  else if (Fl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = Sl(t, xo(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const So = {
  created(e, { value: t }, l) {
    e.checked = Sl(t, l.props.value), e[Mt] = ml(l), el(e, "change", () => {
      e[Mt](ql(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[Mt] = ml(n), t !== l && (e.checked = Sl(t, n.props.value));
  }
}, nt = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = Fl(t);
    el(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? Ta(ql(s)) : ql(s)
      );
      e[Mt](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, Bl(() => {
        e._assigning = !1;
      });
    }), e[Mt] = ml(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Gi(e, t);
  },
  beforeUpdate(e, t, l) {
    e[Mt] = ml(l);
  },
  updated(e, { value: t }) {
    e._assigning || Gi(e, t);
  }
};
function Gi(e, t) {
  const l = e.multiple, n = Pe(t);
  if (!(l && !n && !Fl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = ql(s);
      if (l)
        if (n) {
          const d = typeof o;
          d === "string" || d === "number" ? s.selected = t.some((r) => String(r) === String(o)) : s.selected = Jn(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (Sl(ql(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function ql(e) {
  return "_value" in e ? e._value : e.value;
}
function xo(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const Vo = {
  created(e, t, l) {
    ga(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    ga(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    ga(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    ga(e, t, l, n, "updated");
  }
};
function Qr(e, t) {
  switch (e) {
    case "SELECT":
      return nt;
    case "TEXTAREA":
      return He;
    default:
      switch (t) {
        case "checkbox":
          return La;
        case "radio":
          return So;
        default:
          return He;
      }
  }
}
function ga(e, t, l, n, a) {
  const s = Qr(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const Zr = ["ctrl", "shift", "alt", "meta"], _r = {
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
  exact: (e, t) => Zr.some((l) => e[`${l}Key`] && !t.includes(l))
}, De = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = _r[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, ed = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, nl = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((a) => {
    if (!("key" in a))
      return;
    const i = il(a.key);
    if (t.some(
      (s) => s === i || ed[s] === i
    ))
      return e(a);
  }));
}, td = /* @__PURE__ */ pt({ patchProp: Gr }, Rr);
let Xi;
function ld() {
  return Xi || (Xi = ar(td));
}
const ua = ((...e) => {
  const t = ld().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = nd(n);
    if (!a) return;
    const i = t._component;
    !Ne(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, ad(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function ad(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function nd(e) {
  return ot(e) ? document.querySelector(e) : e;
}
const id = ["aria-labelledby"], sd = { class: "between" }, od = ["id"], Kt = {
  __name: "Overlay",
  props: /* @__PURE__ */ ft({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue"), l = T(), n = ca();
    let a;
    return ai(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Je(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (u(), m("dialog", {
      ref_key: "el",
      ref: l,
      class: it(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": L(n),
      onClose: s[2] || (s[2] = (o) => {
        var d;
        t.value = !1, (d = L(a)) == null || d.focus();
      }),
      onClick: s[3] || (s[3] = De((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", sd, [
          v("h2", { id: L(n) }, f(e.title), 9, od),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = De((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = De(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        $t(i.$slots, "default")
      ])
    ], 42, id));
  }
}, ud = {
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
}, Io = {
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
}, Yi = {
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
}, At = (e, t) => t(ud[e] || Io[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), rd = {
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
function dd(e, t, l, n, a, i) {
  var o, d;
  const s = [];
  for (const [r, c] of Object.entries(e.paths))
    if (!(r === "/admin/api/ticket-assignees" || r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") && t !== "order" || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(r)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !a && r.startsWith("/signing-keys/"))))
      for (const [h, p] of Object.entries(c)) {
        if (!n && h !== "get") continue;
        const g = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((D) => !D.startsWith("{")), y = g[0], C = g.at(-1), x = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], b = l(
          rd[r] || (Yi[C] ? (["keys", "Preferences"].includes(C) ? x + " " : "") + Yi[C] : g.length > 1 ? x + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[C] || C) : x) + " " + (Io[y] || { api: "فروشگاه", media: "رسانه" }[y] || y),
          h.toUpperCase() + " · " + g.join(" / ")
        ), U = ((o = p.requestBody) == null ? void 0 : o.content) || {};
        let O = Mn(e, ((d = U["application/json"]) == null ? void 0 : d.schema) || {});
        if (r === "/attributions/record" && t === "referral") {
          const { purchaseId: D, code: M } = O.properties;
          O = { type: "object", properties: { purchaseId: D, code: M }, required: ["purchaseId", "code"] };
        }
        const k = (p.parameters || []).filter(
          (D) => ["path", "query"].includes(D.in) && !(r === "/tickets/search" && D.name === "preview")
        );
        s.push({
          title: b,
          method: h,
          path: r,
          resource: y,
          params: k,
          schema: O,
          binary: !!p.requestBody && !U["application/json"],
          key: h + " " + r
        });
      }
  return s;
}
function Mn(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function Fa(e) {
  return Array.isArray(e) ? e.map(Fa) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, Fa(l)])
  ) : e;
}
async function Ge(e, t = "get", l) {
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
const cd = ["title", "disabled"], fd = ["src"], vd = { key: 0 }, md = { class: "portrait-editor" }, hd = ["src"], pd = ["disabled"], yd = ["disabled"], gd = {
  key: 0,
  role: "alert"
}, bd = ["disabled"], gn = "/admin/api/me", kd = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = T(), l = T({}), n = T(!1), a = T(!1), i = T("");
    Tt(async () => {
      try {
        t.value = await Ge(gn);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    });
    async function s(d) {
      const r = d.target.files[0];
      if (d.target.value = "", !r) return;
      a.value = !0, i.value = "";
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
        c == null || c.close(), a.value = !1;
      }
    }
    async function o() {
      if (!a.value) {
        a.value = !0;
        try {
          const d = { name: l.value.name.trim(), phone: l.value.phone.replace(/[۰-۹٠-٩]/g, (r) => r.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (d.portrait = l.value.portrait), await Ge(gn, "put", d), t.value = await Ge(gn), n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (d, r) => {
      var c, h, p;
      return u(), m(q, null, [
        v("button", {
          class: "profile-button",
          title: i.value || e.t("نمایهٔ من", "My profile"),
          disabled: !t.value,
          onClick: r[0] || (r[0] = (g) => {
            l.value = { ...t.value }, i.value = "", n.value = !0;
          })
        }, [
          (c = t.value) != null && c.portrait ? (u(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, fd)) : P("", !0),
          v("span", null, [
            v("b", null, f(e.t("کاروانک", "Carvanak")), 1),
            v("small", null, f((h = t.value) == null ? void 0 : h.name), 1),
            (p = t.value) != null && p.phone ? (u(), m("bdi", vd, f(t.value.phone), 1)) : P("", !0)
          ])
        ], 8, cd),
        N(Kt, {
          modelValue: n.value,
          "onUpdate:modelValue": r[5] || (r[5] = (g) => n.value = g),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: re(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: De(o, ["prevent"])
            }, [
              v("div", md, [
                l.value.portrait ? (u(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, hd)) : P("", !0),
                v("input", {
                  hidden: "",
                  ref: "photoInput",
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp",
                  onChange: s
                }, null, 544),
                v("button", {
                  type: "button",
                  disabled: a.value,
                  onClick: r[1] || (r[1] = (g) => d.$refs.photoInput.click())
                }, f(e.t("انتخاب عکس", "Choose photo")), 9, pd),
                l.value.portrait ? (u(), m("button", {
                  key: 1,
                  type: "button",
                  disabled: a.value,
                  onClick: r[2] || (r[2] = (g) => l.value.portrait = "")
                }, f(e.t("حذف عکس", "Remove photo")), 9, yd)) : P("", !0)
              ]),
              v("label", null, [
                z(f(e.t("نام و نام خانوادگی", "Full name")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (g) => l.value.name = g),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [He, l.value.name]
                ])
              ]),
              v("label", null, [
                z(f(e.t("شماره تماس", "Phone")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": r[4] || (r[4] = (g) => l.value.phone = g),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [He, l.value.phone]
                ])
              ]),
              i.value ? (u(), m("p", gd, f(i.value), 1)) : P("", !0),
              v("button", { disabled: a.value }, f(e.t("ذخیره", "Save")), 9, bd)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function jt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
function wd(e, t, l) {
  const n = e.closest(".admin-search"), a = document.createElement("div"), i = document.createElement("div"), s = document.createElement("div");
  a.className = "workspace-results", a.hidden = !0, i.id = "workspace-options", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", l("بخش‌های مدیریت", "Workspaces")), s.className = "search-empty", s.setAttribute("role", "status"), a.append(i, s), n.append(a), e.setAttribute("role", "combobox"), e.setAttribute("aria-autocomplete", "list"), e.setAttribute("aria-expanded", "false"), e.setAttribute("aria-controls", i.id);
  const o = t.map((C) => {
    var O, k, D;
    const x = C.textContent.trim(), b = ((D = (k = (O = C.closest("details")) == null ? void 0 : O.querySelector("summary")) == null ? void 0 : k.firstChild) == null ? void 0 : D.textContent) || "", U = C.hash === "#support" ? "تیکت ticket" : C.hash === "#payments" ? "کیف پول wallet" : "";
    return { link: C, title: x, group: b, terms: [x, b, C.hash.slice(1), U].map(jt) };
  });
  let d = -1, r = [];
  function c() {
    d = -1, a.hidden = !0, e.removeAttribute("aria-activedescendant"), e.setAttribute("aria-expanded", "false");
  }
  function h() {
    e.value = "", c();
  }
  function p(C) {
    var b;
    if (!r.length) return;
    (b = i.children[d]) == null || b.setAttribute("aria-selected", "false"), d = (C + r.length) % r.length;
    const x = i.children[d];
    x.setAttribute("aria-selected", "true"), e.setAttribute("aria-activedescendant", x.id), x.scrollIntoView({ block: "nearest" });
  }
  function g(C) {
    var b;
    const x = (b = r[C]) == null ? void 0 : b.link;
    x && (h(), x.click(), e.blur());
  }
  function y() {
    const C = jt(e.value);
    if (!C) return c();
    r = o.filter((x) => x.terms.some((b) => b.includes(C))).sort((x, b) => Number(b.terms[0].includes(C)) - Number(x.terms[0].includes(C))), i.replaceChildren(), d = -1, e.removeAttribute("aria-activedescendant"), r.forEach(({ title: x, group: b }, U) => {
      const O = document.createElement("div");
      if (O.id = "workspace-option-" + U, O.setAttribute("role", "option"), O.setAttribute("aria-selected", "false"), O.textContent = x, b) {
        const k = document.createElement("small");
        k.textContent = b, O.append(k);
      }
      O.onclick = () => g(U), i.append(O);
    }), s.hidden = r.length > 0, s.textContent = r.length ? "" : l("بخشی پیدا نشد. نام کوتاه‌تری بنویسید.", "No match. Try a shorter name."), a.hidden = !1, a.scrollTop = 0, e.setAttribute("aria-expanded", "true"), p(0);
  }
  a.onmousedown = (C) => C.preventDefault(), e.addEventListener("input", y), e.addEventListener("focus", y), e.addEventListener("blur", c), e.addEventListener("keydown", (C) => {
    if (!C.isComposing) {
      if (C.key === "Escape") {
        C.preventDefault(), h();
        return;
      }
      a.hidden || (C.key === "Enter" && (C.preventDefault(), g(d)), (C.key === "ArrowDown" || C.key === "ArrowUp") && (C.preventDefault(), p(d + (C.key === "ArrowDown" ? 1 : -1))));
    }
  });
  for (const C of t) C.addEventListener("click", h);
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
function $d(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((r) => r.hash !== "#overview"));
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
  for (const [r, c, h] of [...Cd, ["سایر", "Other", ""]]) {
    const p = [...s].filter((U) => !h || h.split(" ").includes(U.hash.slice(1)));
    if (!p.length) continue;
    const g = document.createElement("details"), y = document.createElement("summary");
    g.dataset.group = c, y.textContent = l(r, c);
    const C = document.createElement("small");
    C.className = "nav-count", C.textContent = p.length.toLocaleString(document.documentElement.lang), y.append(C), g.append(y);
    const x = /* @__PURE__ */ new Map(), b = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const U of p) {
      const O = U.dataset.module || "";
      if (c === "Locations" || !b[O] || p.filter((k) => k.dataset.module === O).length < 2) {
        g.append(U);
        continue;
      }
      if (!x.has(O)) {
        const k = document.createElement("details"), D = document.createElement("summary");
        k.dataset.group = c + "-" + O;
        const M = document.createElement("span");
        M.textContent = b[O], M.className = "branch-title", D.append(M), k.append(D), g.append(k), x.set(O, k), i.push(k), k.open = o[k.dataset.group] ?? !0, o[k.dataset.group] = k.open, D.addEventListener("click", () => {
          o[k.dataset.group] = !k.open, d();
        });
      }
      x.get(O).append(U);
    }
    for (const U of p) s.delete(U);
    g.open = o[c] ?? i.length === 0, o[c] = g.open, y.addEventListener("click", () => {
      o[c] = !g.open, d();
    }), i.push(g), e.append(g);
  }
  return wd(t, a, l), function(c) {
    var h;
    for (const p of a)
      if (p.hash === c) {
        p.setAttribute("aria-current", "page");
        const g = p.closest("details");
        if (g) {
          g.open = !0;
          const y = (h = g.parentElement) == null ? void 0 : h.closest("details");
          y && (y.open = !0);
        }
        e.clientHeight && (e.scrollTop += p.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else p.removeAttribute("aria-current");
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
}, Wt = {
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
    const l = e, n = yt(e, "modelValue"), a = t, i = ca(), s = T(), o = T(), d = T(!1), r = T(""), c = T(-1), h = te(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), p = te(
      () => l.options.map(
        (K) => typeof K == "string" ? { value: K, label: K } : K
      )
    ), g = te(
      () => new Map(p.value.map((K) => [K.value, K.label]))
    ), y = te(
      () => p.value.map((K) => {
        const se = l.grouped ? K.group || "سایر" : "";
        return {
          item: K,
          key: se,
          term: jt(K.label + " " + se + " " + (K.keywords || ""))
        };
      })
    ), C = te(() => {
      const K = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const se = jt(r.value);
      for (const { item: G, key: ie, term: J } of y.value)
        J.includes(se) && (K.has(ie) || K.set(ie, []), K.get(ie).push(G));
      let le = 0;
      return Array.from(K, ([G, ie]) => ({
        name: G,
        rows: ie.map((J) => ({ ...J, index: le++ }))
      }));
    }), x = te(() => C.value.flatMap((K) => K.rows)), b = (K) => h.value.includes(K.value), U = (K) => K.disabled || !b(K) && l.multiple && l.max != null && h.value.length >= l.max, O = te(() => x.value.filter((K) => !U(K)));
    function k(K) {
      c.value = K, Bl(
        () => {
          var se, le;
          return (le = (se = s.value) == null ? void 0 : se.querySelector('[data-active="true"]')) == null ? void 0 : le.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function D() {
      var K;
      k(((K = O.value.find(b) || O.value[0]) == null ? void 0 : K.index) ?? -1);
    }
    Je(O, () => {
      d.value && D();
    }), Je(r, (K) => a("search", K)), Je(
      () => l.disabled,
      (K) => {
        K && W();
      }
    );
    function M() {
      l.disabled || d.value || (d.value = !0, D());
    }
    function W() {
      d.value = !1, r.value = "", c.value = -1;
    }
    function F(K) {
      n.value = h.value.filter((se) => se !== K), o.value.focus();
    }
    function ue(K) {
      !K || U(K) || (l.multiple ? (b(K) ? F(K.value) : n.value = [...h.value, K.value], r.value = "") : (n.value = K.value, W()), o.value.focus());
    }
    function de(K) {
      if (K.isComposing) return;
      if (K.key === "Backspace" && l.multiple && !r.value && h.value.length) {
        K.preventDefault(), F(h.value.at(-1));
        return;
      }
      if (K.key === "Escape" && d.value) {
        K.preventDefault(), K.stopPropagation(), W();
        return;
      }
      if (K.key === "Tab") {
        W();
        return;
      }
      if (K.key === "Enter" || !l.searchable && K.key === " ") {
        K.preventDefault(), d.value ? ue(x.value[c.value]) : M();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(K.key) || l.searchable && ["Home", "End"].includes(K.key) && r.value)
        return;
      K.preventDefault();
      const se = O.value, le = d.value;
      if (M(), !se.length) return;
      const G = se.findIndex((J) => J.index === c.value), ie = K.key === "Home" ? 0 : K.key === "End" ? se.length - 1 : le ? (G + (K.key === "ArrowDown" ? 1 : -1) + se.length) % se.length : K.key === "ArrowUp" ? se.length - 1 : Math.max(G, 0);
      k(se[ie].index);
    }
    function be(K) {
      var se;
      !s.value.contains(K.target) && !((se = s.value.closest("dialog")) != null && se.contains(K.target)) && W();
    }
    return Tt(() => document.addEventListener("pointerdown", be)), Gt(() => document.removeEventListener("pointerdown", be)), (K, se) => (u(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: se[5] || (se[5] = (le) => {
        s.value.contains(le.relatedTarget) || W();
      })
    }, [
      v("label", { for: L(i) }, f(e.label), 9, Sd),
      v("div", xd, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((le) => le != null && le !== ""),
          id: L(i),
          "aria-expanded": d.value,
          "aria-controls": L(i) + "-list",
          "aria-activedescendant": d.value && c.value >= 0 ? L(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: d.value && e.searchable ? r.value : e.multiple ? "" : g.value.get(n.value) ?? n.value ?? "",
          placeholder: d.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: de,
          onClick: M,
          onInput: se[0] || (se[0] = (le) => {
            M(), r.value = le.target.value;
          })
        }, null, 40, Vd),
        e.clearable && h.value.length ? (u(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: se[1] || (se[1] = (le) => {
            n.value = e.multiple ? [] : null, W(), o.value.focus();
          })
        }, " × ", 8, Id)) : P("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": d.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: se[2] || (se[2] = De(() => {
          }, ["prevent"])),
          onClick: se[3] || (se[3] = (le) => {
            o.value.focus(), d.value ? W() : M();
          })
        }, [...se[6] || (se[6] = [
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
      ke(v("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: L(i) + "-list",
        onMousedown: se[4] || (se[4] = De(() => {
        }, ["prevent"]))
      }, [
        (u(!0), m(q, null, oe(C.value, (le) => (u(), m("div", {
          key: le.name,
          role: le.name ? "group" : void 0,
          "aria-label": le.name || void 0
        }, [
          le.name ? (u(), m("strong", Ad, f(le.name), 1)) : P("", !0),
          (u(!0), m(q, null, oe(le.rows, (G) => (u(), m("div", {
            key: G.value,
            "data-value": G.value,
            role: "option",
            id: L(i) + "-opt" + G.index,
            "aria-selected": b(G),
            "aria-disabled": !!U(G),
            "data-active": c.value === G.index,
            onClick: (ie) => ue(G)
          }, [
            z(f(G.label), 1),
            v("span", Od, f(b(G) ? "✓" : ""), 1)
          ], 8, Ed))), 128))
        ], 8, Ud))), 128)),
        x.value.length ? P("", !0) : (u(), m("p", Rd, f(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Td), [
        [$l, d.value]
      ]),
      e.multiple && h.value.length ? (u(), m("div", Md, [
        (u(!0), m(q, null, oe(h.value, (le) => (u(), m("span", {
          class: "pill",
          key: le
        }, [
          z(f(g.value.get(le) ?? le), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(le) ?? le),
            onClick: (G) => F(le)
          }, " × ", 8, Nd)
        ]))), 128))
      ])) : P("", !0),
      e.multiple && e.max != null ? (u(), m("small", jd, f(h.value.length) + " از " + f(e.max) + " انتخاب شده", 1)) : P("", !0)
    ], 544));
  }
}, Ze = {
  __name: "SelectBox",
  setup(e) {
    const t = T(), l = Tl([]), n = T(), a = T(""), i = T(!1), s = T(!1);
    let o = "";
    function d() {
      var y, C, x;
      const c = (y = t.value) == null ? void 0 : y.querySelector("select");
      if (!c) return;
      const h = Array.from(c.options, (b, U) => ({ label: b.label, value: U, disabled: b.disabled })), p = JSON.stringify(h);
      p !== o && (l.value = h, o = p), n.value = c.selectedIndex < 0 ? null : c.selectedIndex, i.value = c.disabled, s.value = c.required && !c.value;
      const g = c.closest("label");
      a.value = c.getAttribute("aria-label") || ((x = (C = g == null ? void 0 : g.firstChild) == null ? void 0 : C.textContent) == null ? void 0 : x.trim()) || c.name || "انتخاب";
    }
    function r(c) {
      const h = t.value.querySelector("select");
      h.selectedIndex = c, h.dispatchEvent(new Event("change", { bubbles: !0 })), Bl(d);
    }
    return Tt(d), Gs(d), (c, h) => (u(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      v("span", {
        hidden: "",
        onChange: d,
        onInvalidCapture: h[0] || (h[0] = De((p) => {
          var g;
          return (g = t.value.querySelector("input")) == null ? void 0 : g.focus();
        }, ["prevent"]))
      }, [
        $t(c.$slots, "default")
      ], 32),
      N(Wt, {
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
}, Dd = ["width", "height"], qd = ["innerHTML"], Ld = ["href"], We = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (l, n) => (u(), m("svg", {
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
      L(t) ? (u(), m("g", {
        key: 0,
        innerHTML: L(t)[e.name]
      }, null, 8, qd)) : (u(), m("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Ld))
    ], 8, Dd));
  }
}, Fd = { class: "dt-photo" }, Bd = ["src", "alt"], Qi = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = T(!1);
    return Je(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (u(), m("span", Fd, [
      e.src && !l.value ? (u(), m("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, Bd)) : (u(), me(We, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function zd(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = jt(l), o = t.filter((h) => h.searchable !== !1), d = [];
  for (const { key: h, type: p } of t) {
    const g = n[h];
    if (g != null) {
      if (p === "number" || p === "date") {
        const y = p === "number" ? (C) => Number(
          String(C).replace(/[۰-۹٠-٩]/g, (x) => x.charCodeAt(0) & 15)
        ) : String;
        for (const C of ["min", "max"]) {
          if (g[C] == null || g[C] === "") continue;
          const x = y(g[C]);
          d.push(
            (b) => b[h] != null && b[h] !== "" && (C === "min" ? y(b[h]) >= x : y(b[h]) <= x)
          );
        }
      } else if (Array.isArray(g)) {
        if (g.length) {
          const y = new Set(g);
          d.push((C) => y.has(C[h]));
        }
      } else if (jt(g)) {
        const y = jt(g);
        d.push((C) => jt(C[h]).includes(y));
      }
    }
  }
  const r = s || d.length ? e.filter(
    (h) => d.every((p) => p(h)) && (!s || o.some((p) => jt(h[p.key]).includes(s)))
  ) : e;
  if (!a.length) return r;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return r.slice().sort((h, p) => {
    for (const { key: g, desc: y } of a) {
      const C = h[g], x = p[g];
      if (C == null && x == null) continue;
      if (C == null || x == null) return C == null ? 1 : -1;
      const b = typeof C == "number" && typeof x == "number" ? C - x : c(C, x);
      if (b) return y ? -b : b;
    }
    return 0;
  });
}
function Wd(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function Hd(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function Kd(e, t) {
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
function ba(e, t = {}) {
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
const xl = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
  var a;
  return ye(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && ye(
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
xl.props = { tone: String, toast: Boolean };
xl.emits = ["dismiss"];
const Nn = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ye("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ye("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ye("span", { class: e ? "ck-hidden" : "" }, t)
]);
Nn.props = { skeleton: Boolean, label: String };
const di = ({ title: e }, { slots: t }) => {
  var l, n;
  return ye("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    ye("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
di.props = ["title"];
const va = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (d, r) => ye(
    "button",
    {
      type: "button",
      "aria-label": r || (a === "fa" ? "صفحهٔ " : "Page ") + d.toLocaleString(a),
      disabled: d < 1 || d > t || l && !!r && d === e,
      "aria-current": !r && e === d ? "page" : void 0,
      onClick: () => i("update:modelValue", d)
    },
    r ? ye("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(r) === (a === "fa") ? "rotate(180deg)" : "none" } }, [ye("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(r) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : d.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return ye("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (d, r) => s(o + r)),
    s(e + 1, a === "fa" ? "بعدی" : "Next"),
    l && s(t, a === "fa" ? "آخر" : "Last")
  ]);
};
va.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
va.emits = ["update:modelValue"];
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
    const t = e, l = yt(e, "modelValue"), n = T(l.value);
    let a;
    Je(l, (d) => {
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
    return Gt(() => clearTimeout(a)), (d, r) => (u(), m("label", Jd, [
      $t(d.$slots, "default"),
      ke(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (c) => n.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          nl(De(i, ["prevent"]), ["enter"]),
          nl(De(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Gd), [
        [He, n.value]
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
}, cl = 864e5, Zd = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), _d = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Ul = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function on(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    Zd.formatToParts(e * cl).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const jn = (e) => new Date(e * cl).toISOString().slice(0, 10), ka = (e) => Date.parse(e + "T00:00:00Z") / cl;
function bn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / cl;
}
function ec(e) {
  const { year: t, month: l, date: n } = on(e);
  return Ul(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function un(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / cl;
  return l - on(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Zi = un(1200), _i = un(1600) - 1, kn = (e) => (e % 7 + 12) % 7;
function Po(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function tc(e) {
  const t = Po(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = un(l, n) + a - 1;
  return on(i).month === n ? i : null;
}
const lc = { months: _d, parts: on, start: un, display: ec, parse: tc }, To = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * cl);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / cl;
  },
  display(e) {
    return Ul(jn(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Po(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / cl;
    return To.parts(i).month === n ? i : null;
  }
}, ac = { class: "ck-field" }, nc = ["for"], ic = { class: "ck-date" }, sc = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], oc = ["aria-label", "disabled"], uc = ["id"], rc = ["aria-label"], dc = { class: "between" }, cc = { class: "ck-month" }, fc = ["disabled"], vc = ["value"], mc = ["value", "disabled"], hc = ["value"], pc = ["value"], yc = ["disabled"], gc = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], bc = { class: "ck-actions" }, kc = ["disabled"], Ba = {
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
      () => t.calendar === "gregory" ? To : lc
    ), n = (S) => l.value.parts(S), a = (S, I) => l.value.start(S, I), i = (S) => l.value.display(S), s = (S) => l.value.parse(S), o = te(() => l.value.months), d = yt(e, "modelValue"), r = ca(), c = T(), h = T(), p = T(""), g = T(""), y = T(bn()), C = T(bn()), x = te(
      () => t.min ? Math.max(Zi, ka(t.min)) : Zi
    ), b = te(
      () => t.max ? Math.min(_i, ka(t.max)) : _i
    ), U = te(() => d.value ? ka(d.value) : null), O = te(() => n(y.value)), k = te(() => a(O.value.year, O.value.month)), D = te(
      () => O.value.month === 12 ? a(O.value.year + 1) : a(O.value.year, O.value.month + 1)
    ), M = te(
      () => Array.from(
        { length: Math.max(0, n(b.value).year - n(x.value).year + 1) },
        (S, I) => n(x.value).year + I
      )
    );
    function W(S) {
      return S >= x.value && S <= b.value;
    }
    function F(S = "") {
      var I;
      g.value = S, (I = h.value) == null || I.setCustomValidity(S);
    }
    function ue(S) {
      F(
        S == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : W(S) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Je(
      [d, h, l],
      ([S]) => {
        const I = S ? ka(S) : null;
        p.value = I === null ? "" : Number.isFinite(I) ? i(I) : S, S ? ue(I) : F();
      },
      { immediate: !0 }
    ), Je([x, b], () => ue(s(p.value)));
    function de() {
      const S = s(p.value);
      ue(S), g.value || (d.value = S === null ? "" : jn(S), S !== null && (p.value = i(S)));
    }
    function be(S) {
      W(S) && (d.value = jn(S), p.value = i(S), F(), c.value.close());
    }
    function K() {
      p.value = "", d.value = "", F(), c.value.close(), h.value.focus();
    }
    function se(S, I = !0) {
      y.value = Math.max(x.value, Math.min(b.value, S)), I && Bl(() => {
        var $;
        return ($ = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : $.focus();
      });
    }
    function le() {
      C.value = bn(), c.value.showModal(), se(Number.isFinite(U.value) ? U.value : C.value);
    }
    function G(S, I, $ = !1) {
      const w = I === 12 ? a(S + 1) : a(S, I + 1);
      se(Math.min(a(S, I) + O.value.date - 1, w - 1), $);
    }
    function ie(S, I = !1) {
      const { year: $, month: w } = n(S > 0 ? D.value : k.value - 1);
      G($, w, I);
    }
    function J(S) {
      const I = y.value, $ = getComputedStyle(c.value).direction === "rtl", w = {
        ArrowLeft: $ ? 1 : -1,
        ArrowRight: $ ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -kn(I),
        End: 6 - kn(I)
      }[S.key];
      if (w !== void 0) se(I + w);
      else if (["PageUp", "PageDown"].includes(S.key)) {
        const Z = S.key === "PageUp" ? -1 : 1;
        S.shiftKey ? G(O.value.year + Z, O.value.month, !0) : ie(Z, !0);
      } else return;
      S.preventDefault();
    }
    return (S, I) => (u(), m("div", ac, [
      v("label", { for: L(r) }, f(e.label), 9, nc),
      v("div", ic, [
        ke(v("input", {
          ref_key: "input",
          ref: h,
          id: L(r),
          "onUpdate:modelValue": I[0] || (I[0] = ($) => p.value = $),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": L(r) + "hint",
          onInput: I[1] || (I[1] = ($) => F()),
          onInvalid: I[2] || (I[2] = ($) => ue(s(p.value))),
          onBlur: de,
          onKeydown: [
            nl(De(de, ["prevent"]), ["enter"]),
            nl(De(le, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, sc), [
          [He, p.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || x.value > b.value,
          onClick: le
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
        id: L(r) + "hint",
        "aria-live": "polite",
        class: it({ "ck-error": g.value })
      }, f(g.value || "سال / ماه / روز"), 11, uc),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: I[9] || (I[9] = De(($) => c.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", dc, [
            v("strong", null, f(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: I[3] || (I[3] = ($) => c.value.close())
            }, " × ")
          ]),
          v("div", cc, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: k.value <= x.value,
              onClick: I[4] || (I[4] = ($) => ie(-1))
            }, " ‹ ", 8, fc),
            N(Ze, null, {
              default: re(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: O.value.month,
                  onChange: I[5] || (I[5] = ($) => G(O.value.year, +$.target.value))
                }, [
                  (u(!0), m(q, null, oe(o.value, ($, w) => (u(), m("option", {
                    key: $,
                    value: w + 1,
                    disabled: w + 1 < (O.value.year === n(x.value).year ? n(x.value).month : 1) || w + 1 > (O.value.year === n(b.value).year ? n(b.value).month : 12)
                  }, f($), 9, mc))), 128))
                ], 40, vc)
              ]),
              _: 1
            }),
            N(Ze, null, {
              default: re(() => [
                v("select", {
                  "aria-label": "سال",
                  value: O.value.year,
                  onChange: I[6] || (I[6] = ($) => G(+$.target.value, O.value.month))
                }, [
                  (u(!0), m(q, null, oe(M.value, ($) => (u(), m("option", {
                    key: $,
                    value: $
                  }, f(L(Ul)($)), 9, pc))), 128))
                ], 40, hc)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: D.value > b.value,
              onClick: I[7] || (I[7] = ($) => ie(1))
            }, " › ", 8, yc)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: J
          }, [
            (u(), m(q, null, oe(["ش", "ی", "د", "س", "چ", "پ", "ج"], ($) => v("small", { key: $ }, f($), 1)), 64)),
            (u(!0), m(q, null, oe(L(kn)(k.value), ($) => (u(), m("span", {
              key: "pad" + $
            }))), 128)),
            (u(!0), m(q, null, oe(D.value - k.value, ($) => (u(), m("button", {
              type: "button",
              key: $,
              "aria-label": L(Ul)($) + " " + o.value[O.value.month - 1] + " " + L(Ul)(O.value.year),
              tabindex: k.value + $ - 1 === y.value ? 0 : -1,
              disabled: !W(k.value + $ - 1),
              "aria-current": k.value + $ - 1 === C.value ? "date" : void 0,
              "aria-pressed": k.value + $ - 1 === U.value,
              onClick: (w) => be(k.value + $ - 1)
            }, f(L(Ul)($)), 9, gc))), 128))
          ], 32),
          v("div", bc, [
            v("button", {
              type: "button",
              disabled: !W(C.value),
              onClick: I[8] || (I[8] = ($) => be(C.value))
            }, " امروز", 8, kc),
            e.required ? P("", !0) : (u(), m("button", {
              key: 0,
              type: "button",
              onClick: K
            }, " پاک کردن "))
          ])
        ])
      ], 8, rc)
    ]));
  }
}, wc = { class: "ck-field" }, Cc = ["for"], $c = ["aria-required", "id", "aria-describedby", "aria-invalid"], Sc = ["value"], xc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Vc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Ic = ["id"], Pc = { key: 0 }, _e = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = yt(e, "modelValue"), l = ca();
    return (n, a) => (u(), m("div", wc, [
      v("label", { for: L(l) }, f(e.label), 9, Cc),
      e.options ? (u(), me(Ze, { key: 0 }, {
        default: re(() => [
          ke(v("select", dl(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: L(l),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": L(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (u(!0), m(q, null, oe(e.options, (i) => (u(), m("option", {
              key: i,
              value: i
            }, f(i), 9, Sc))), 128))
          ], 16, $c), [
            [nt, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? ke((u(), m("textarea", dl({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: L(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": L(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, xc)), [
        [He, t.value]
      ]) : ke((u(), m("input", dl({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: L(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": L(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Vc)), [
        [Vo, t.value]
      ]),
      v("small", {
        id: L(l) + "-hint",
        class: it({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        z(f(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (u(), m("span", Pc, f(String(t.value ?? "").length) + " از " + f(n.$attrs.maxlength) + " نویسه", 1)) : P("", !0)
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
    const l = e, n = yt(e, "modelValue"), a = t, i = T({});
    Je(n, (o) => {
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
      a("apply", o), n.value = !1;
    }
    return (o, d) => n.value ? (u(), m("div", Tc, [
      n.value ? (u(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: De(s, ["prevent"])
      }, [
        (u(!0), m(q, null, oe(e.columns, (r) => (u(), m(q, {
          key: r.key
        }, [
          r.options ? (u(), me(Wt, {
            key: 0,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c,
            label: r.label,
            options: r.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : r.type === "date" || r.type === "number" ? (u(), m("fieldset", Uc, [
            v("legend", null, f(r.label), 1),
            r.type === "date" ? (u(), m(q, { key: 0 }, [
              N(Ba, {
                label: "از تاریخ",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              N(Ba, {
                label: "تا تاریخ",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (u(), m(q, { key: 1 }, [
              N(_e, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              N(_e, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (u(), me(_e, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", Ac, [
          N(at, { type: "submit" }, {
            default: re(() => [...d[1] || (d[1] = [
              z("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          N(at, {
            variant: "ghost",
            onClick: d[0] || (d[0] = (r) => {
              a("apply", {}), n.value = !1;
            })
          }, {
            default: re(() => [...d[2] || (d[2] = [
              z("پاک کردن همه", -1)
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
}, Dc = { key: 0 }, qc = ["aria-expanded"], Lc = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, Fc = { class: "dt-form" }, Bc = { key: 0 }, zc = { key: 1 }, Wc = ["checked", "disabled", "onChange"], Hc = ["aria-pressed", "aria-label", "onClick"], Kc = ["disabled", "aria-label", "onClick"], Jc = ["disabled", "aria-label", "onClick"], Gc = { key: 2 }, Xc = {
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
}, Df = ["value"], qf = { "aria-live": "polite" }, Vl = {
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
    const l = e, n = t;
    function a(X, H) {
      var R;
      !X.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((R = window.getSelection()) != null && R.toString()) && n("open", H);
    }
    const i = yt(e, "selected"), s = te(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = T(!1), d = ca(), r = T(1), c = T(l.sizes[0]), h = T(""), p = T({}), g = T([]), y = T(/* @__PURE__ */ new Set()), C = T(!1), x = T(!1), b = Tl({ rows: [], total: 0 }), U = T(!1), O = T(!1), k = T(0), D = te(() => l.loading || U.value), M = te(
      () => l.error || (O.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), W = (X) => X.toLocaleString(l.locale), F = (X) => X[l.rowKey], ue = te(
      () => l.columns.filter((X) => X.filterable !== !1)
    ), de = te((X) => {
      const H = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? g.value : [],
        filters: s.value.filters ? { ...p.value } : {}
      };
      return X && X.search === H.search && X.locale === H.locale && JSON.stringify(X.sort) === JSON.stringify(H.sort) && JSON.stringify(X.filters) === JSON.stringify(H.filters) ? X : H;
    }), be = te(() => s.value.pagination ? c.value : 0);
    Je(
      [de, be],
      () => {
        r.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), Je(
      () => l.sizes,
      (X) => {
        X.includes(c.value) || (c.value = X[0]);
      }
    ), Je(
      () => s.value.selection,
      () => i.value = []
    ), Je(
      () => s.value.multiSort,
      (X) => {
        X || (g.value = g.value.slice(0, 1));
      }
    );
    const K = te(
      () => l.loadPage ? b.value.rows : zd(l.rows, l.columns, de.value)
    ), se = te(
      () => l.loadPage ? b.value.total : K.value.length
    ), le = te(
      () => be.value ? Math.max(1, Math.ceil(se.value / be.value)) : 1
    );
    Je([r], () => y.value.clear()), Je(le, (X) => {
      r.value > X && (r.value = X);
    });
    const G = te(
      () => l.loadPage ? K.value : Wd(K.value, r.value, be.value)
    );
    Je(G, (X) => n("visible", X), { immediate: !0 }), Je(
      [() => l.loadPage, de, r, be, k],
      async ([X, H, R, Ve], ut, Me) => {
        if (U.value = !1, O.value = !1, !X) return;
        const tt = new AbortController();
        Me(() => tt.abort()), U.value = !0;
        try {
          const E = await X(
            {
              ...H,
              sort: JSON.parse(JSON.stringify(H.sort)),
              filters: JSON.parse(JSON.stringify(H.filters)),
              page: R,
              size: Ve
            },
            tt.signal
          );
          if (tt.signal.aborted) return;
          if (!Array.isArray(E.rows) || !Number.isSafeInteger(E.total) || E.total < 0)
            throw Error("Invalid page");
          b.value = E, n("loaded", E.total);
        } catch (E) {
          tt.signal.aborted || (O.value = !0, n("load-error", E));
        } finally {
          tt.signal.aborted || (U.value = !1);
        }
      },
      { immediate: !0 }
    );
    function ie() {
      k.value++, n("retry");
    }
    const J = te(() => new Set(i.value)), S = te(
      () => G.value.filter((X) => J.value.has(F(X))).length
    );
    function I(X) {
      const H = new Set(i.value);
      for (const R of G.value)
        X ? H.add(F(R)) : H.delete(F(R));
      i.value = [...H];
    }
    function $(X, H) {
      const R = F(X);
      i.value = s.value.selection === "single" ? [R] : H ? [...i.value, R] : i.value.filter((Ve) => Ve !== R);
    }
    function w(X) {
      y.value.has(X) ? y.value.delete(X) : y.value.add(X);
    }
    const Z = te(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Le = T(!0);
    function Ue() {
      try {
        return Z.value ? JSON.parse(localStorage.getItem(Z.value)) : null;
      } catch {
        return Le.value = !1, null;
      }
    }
    const Oe = Ue();
    l.sizes.includes(Oe == null ? void 0 : Oe.size) && (c.value = Oe.size);
    const Te = T(ba(l.columns, Oe));
    Je(Z, () => {
      Le.value = !0;
      const X = Ue();
      Te.value = ba(l.columns, X), c.value = l.sizes.includes(X == null ? void 0 : X.size) ? X.size : l.sizes[0];
    }), Je(
      () => l.columns,
      (X) => Te.value = ba(X, Te.value)
    );
    const Fe = T(!1);
    Je(
      [Te, c, Fe],
      ([X, H, R]) => {
        if (Z.value && !R)
          try {
            localStorage.setItem(Z.value, JSON.stringify({ ...X, size: H })), Le.value = !0;
          } catch {
            Le.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ke = te(
      () => ["density", "hide", "reorder", "pin"].some((X) => s.value[X])
    ), he = te(() => new Map(l.columns.map((X) => [X.key, X]))), Q = te(() => s.value.pin ? Te.value.pin : null), ne = te(() => (s.value.reorder ? Te.value.order : [...he.value.keys()]).filter((H) => !s.value.hide || !Te.value.hidden.includes(H)).map((H) => he.value.get(H)).sort((H, R) => +(R.key === Q.value) - +(H.key === Q.value))), V = te(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function A(X, H) {
      const R = Te.value.order;
      R.splice(X + H, 0, ...R.splice(X, 1));
    }
    function j(X) {
      return s.value.resize ? Te.value.widths[X.key] : X.width || 150;
    }
    function ee(X, H) {
      Te.value.widths[X.key] = Math.max(100, Math.min(600, H));
    }
    function Y(X) {
      return getComputedStyle(X).direction === "rtl";
    }
    function _(X, H) {
      const R = X.currentTarget, Ve = Y(R) ? -1 : 1, ut = j(H), Me = X.clientX;
      R.setPointerCapture(X.pointerId), Fe.value = !0, R.onpointermove = (tt) => ee(H, ut + Ve * (tt.clientX - Me)), R.onlostpointercapture = () => {
        R.onpointermove = null, Fe.value = !1;
      };
    }
    function fe(X) {
      return de.value.sort.find((H) => H.key === X.key);
    }
    function ve(X, H) {
      g.value = Hd(
        g.value,
        X.key,
        s.value.multiSort && (H.shiftKey || o.value)
      );
    }
    function ce() {
      const X = Kd(
        l.loadPage ? G.value : K.value,
        ne.value.filter((R) => R.exportable !== !1)
      ), H = document.createElement("a");
      H.href = URL.createObjectURL(
        new Blob([X], { type: "text/csv;charset=utf-8" })
      ), H.download = l.title + ".csv", H.click(), setTimeout(() => URL.revokeObjectURL(H.href), 1e3);
    }
    const ae = T(), Ie = T(!1), ge = T(""), we = T(!1), $e = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Ae = te(
      () => l.views.includes(ge.value) ? ge.value : Ie.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let ze;
    Tt(() => {
      l.views.length > 1 && (ze = new ResizeObserver(
        ([X]) => Ie.value = X.contentRect.width < 580
      ), ze.observe(ae.value));
    }), Gt(() => ze == null ? void 0 : ze.disconnect());
    const Ee = te(() => l.imageKey && s.value.images !== !1), st = T("");
    return (X, H) => (u(), m("section", {
      ref_key: "host",
      ref: ae,
      class: it(["dt", { "dt-more": we.value }]),
      "data-view": Ae.value,
      "data-density": s.value.density ? Te.value.density : "normal"
    }, [
      v("div", Rc, [
        v("h2", null, [
          z(f(e.title) + " ", 1),
          v("small", null, f(W(se.value)), 1)
        ]),
        e.views.length > 1 ? (u(), m("div", Mc, [
          (u(!0), m(q, null, oe(e.views, (R) => (u(), m("button", {
            type: "button",
            key: R,
            title: $e[R][0],
            "aria-label": $e[R][0],
            "aria-pressed": Ae.value === R,
            onClick: (Ve) => ge.value = R
          }, [
            N(We, {
              name: $e[R][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, f($e[R][0]), 1)
          ], 8, Nc))), 128))
        ])) : P("", !0),
        $t(X.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || Ke.value || s.value.csv || s.value.multiSort && s.value.sort ? (u(), m("div", jc, [
        s.value.search ? (u(), me(Xd, {
          key: 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": H[0] || (H[0] = (R) => h.value = R),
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
        s.value.filters ? (u(), me(at, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": x.value,
          onClick: H[1] || (H[1] = (R) => {
            x.value = !x.value, C.value = !1, we.value = !1;
          })
        }, {
          default: re(() => [
            N(We, {
              name: "funnel",
              size: 16
            }),
            H[19] || (H[19] = z("فیلتر ", -1)),
            Object.keys(p.value).length ? (u(), m("span", Dc, f(W(Object.keys(p.value).length)), 1)) : P("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : P("", !0),
        Ke.value || s.value.csv || s.value.sort && s.value.multiSort ? (u(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": we.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: H[2] || (H[2] = (R) => {
            we.value = !we.value, C.value = !1, x.value = !1;
          })
        }, [
          N(We, { name: "ellipsis" })
        ], 8, qc)) : P("", !0),
        s.value.sort && s.value.multiSort ? ke((u(), me(at, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: H[3] || (H[3] = (R) => o.value = !o.value)
        }, {
          default: re(() => [
            N(We, {
              name: "list-filter",
              size: 16
            }),
            H[20] || (H[20] = z("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [$l, we.value]
        ]) : P("", !0),
        Ke.value ? ke((u(), me(at, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": C.value,
          onClick: H[4] || (H[4] = (R) => {
            C.value = !C.value, x.value = !1;
          })
        }, {
          default: re(() => [
            N(We, {
              name: "sliders-horizontal",
              size: 16
            }),
            H[21] || (H[21] = z("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [$l, we.value]
        ]) : P("", !0),
        s.value.csv ? ke((u(), me(at, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: D.value || !!M.value || !G.value.length,
          onClick: ce
        }, {
          default: re(() => [
            N(We, {
              name: "download",
              size: 16
            }),
            z(f(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [$l, we.value]
        ]) : P("", !0)
      ])) : P("", !0),
      s.value.filters ? (u(), me(Ec, {
        key: 1,
        modelValue: x.value,
        "onUpdate:modelValue": H[5] || (H[5] = (R) => x.value = R),
        columns: ue.value,
        filters: p.value,
        onApply: H[6] || (H[6] = (R) => p.value = R)
      }, null, 8, ["modelValue", "columns", "filters"])) : P("", !0),
      C.value ? (u(), m("div", Lc, [
        v("div", Fc, [
          s.value.density ? (u(), m("label", Bc, [
            H[23] || (H[23] = z("تراکم ردیف‌ها ", -1)),
            N(Ze, null, {
              default: re(() => [
                ke(v("select", {
                  "onUpdate:modelValue": H[7] || (H[7] = (R) => Te.value.density = R)
                }, [...H[22] || (H[22] = [
                  v("option", { value: "compact" }, "فشرده", -1),
                  v("option", { value: "normal" }, "معمولی", -1),
                  v("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [nt, Te.value.density]
                ])
              ]),
              _: 1
            })
          ])) : P("", !0),
          s.value.pin ? (u(), m("p", zc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : P("", !0),
          (u(!0), m(q, null, oe(Te.value.order, (R, Ve) => {
            var ut, Me;
            return u(), m("div", {
              class: "dt-config",
              key: R
            }, [
              v("label", null, [
                s.value.hide ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !Te.value.hidden.includes(R),
                  disabled: ne.value.length === 1 && ne.value[0].key === R,
                  onChange: (tt) => Te.value.hidden = tt.target.checked ? Te.value.hidden.filter((E) => E !== R) : [...Te.value.hidden, R]
                }, null, 40, Wc)) : P("", !0),
                z(f((ut = he.value.get(R)) == null ? void 0 : ut.label), 1)
              ]),
              s.value.pin ? (u(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": Te.value.pin === R,
                "aria-label": "ثابت کردن " + ((Me = he.value.get(R)) == null ? void 0 : Me.label),
                onClick: (tt) => Te.value.pin = Te.value.pin === R ? null : R
              }, f(Te.value.pin === R ? "آزاد" : "ثابت"), 9, Hc)) : P("", !0),
              s.value.reorder ? (u(), m(q, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: Ve === 0,
                  "aria-label": "بالا " + R,
                  onClick: (tt) => A(Ve, -1)
                }, " ↑", 8, Kc),
                v("button", {
                  type: "button",
                  disabled: Ve === Te.value.order.length - 1,
                  "aria-label": "پایین " + R,
                  onClick: (tt) => A(Ve, 1)
                }, " ↓ ", 8, Jc)
              ], 64)) : P("", !0)
            ]);
          }), 128)),
          Le.value ? P("", !0) : (u(), m("p", Gc, "ذخیرهٔ محلی در دسترس نیست.")),
          N(at, {
            variant: "outline",
            onClick: H[8] || (H[8] = (R) => {
              Te.value = L(ba)(l.columns), c.value = e.sizes[0];
            })
          }, {
            default: re(() => [...H[24] || (H[24] = [
              z("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          N(at, {
            onClick: H[9] || (H[9] = (R) => C.value = !1)
          }, {
            default: re(() => [...H[25] || (H[25] = [
              z("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : P("", !0),
      Object.keys(de.value.filters).length ? (u(), m("div", Xc, [
        (u(!0), m(q, null, oe(Object.keys(de.value.filters), (R) => {
          var Ve;
          return u(), m("button", {
            type: "button",
            class: "pill",
            key: R,
            onClick: (ut) => delete p.value[R]
          }, f((Ve = he.value.get(R)) == null ? void 0 : Ve.label) + " × ", 9, Yc);
        }), 128))
      ])) : P("", !0),
      i.value.length && s.value.selection ? (u(), m("div", Qc, [
        v("strong", null, f(W(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !D.value && !M.value ? $t(X.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : P("", !0),
        v("button", {
          type: "button",
          onClick: H[10] || (H[10] = (R) => i.value = [])
        }, "لغو انتخاب")
      ])) : P("", !0),
      Ae.value !== "table" ? (u(), m("div", Zc, [
        s.value.selection === "multiple" ? (u(), m("label", _c, [
          v("input", {
            type: "checkbox",
            disabled: D.value || !!M.value || !G.value.length,
            checked: !!G.value.length && S.value === G.value.length,
            indeterminate: S.value > 0 && S.value < G.value.length,
            onChange: H[11] || (H[11] = (R) => I(R.target.checked))
          }, null, 40, ef),
          H[26] || (H[26] = z(" انتخاب صفحه", -1))
        ])) : P("", !0),
        s.value.sort ? (u(), me(Ze, { key: 1 }, {
          default: re(() => [
            ke(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": H[12] || (H[12] = (R) => st.value = R),
              onChange: H[13] || (H[13] = (R) => {
                st.value ? ve(he.value.get(st.value), R) : g.value = [], st.value = "";
              })
            }, [
              H[27] || (H[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (u(!0), m(q, null, oe(ne.value.filter((R) => R.sortable !== !1), (R) => (u(), m("option", {
                key: R.key,
                value: R.key
              }, f(R.label) + " " + f(fe(R) ? fe(R).desc ? "↓" : "↑" : ""), 9, tf))), 128))
            ], 544), [
              [nt, st.value]
            ])
          ]),
          _: 1
        })) : P("", !0),
        (u(!0), m(q, null, oe(de.value.sort, (R) => (u(), m("button", {
          key: R.key,
          type: "button",
          class: "pill",
          onClick: (Ve) => ve(he.value.get(R.key), Ve)
        }, f(he.value.get(R.key).label) + " " + f(R.desc ? "↓" : "↑"), 9, lf))), 128)),
        de.value.sort.length ? (u(), m("button", {
          key: 2,
          type: "button",
          onClick: H[14] || (H[14] = (R) => g.value = [])
        }, " پاک کردن ترتیب ")) : P("", !0)
      ])) : P("", !0),
      Ae.value !== "table" && !D.value && !M.value && G.value.length ? (u(), m("div", af, [
        (u(!0), m(q, null, oe(G.value, (R) => (u(), m("article", {
          onClick: (Ve) => a(Ve, R),
          key: F(R),
          class: it({ "dt-chosen": J.value.has(F(R)) })
        }, [
          v("div", sf, [
            s.value.selection ? (u(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: L(d),
              "aria-label": "انتخاب " + F(R),
              checked: J.value.has(F(R)),
              onChange: (Ve) => $(R, Ve.target.checked)
            }, null, 40, of)) : P("", !0),
            Ee.value ? (u(), me(Qi, {
              key: 1,
              src: R[e.imageKey],
              alt: R[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : P("", !0),
            v("div", uf, [
              $t(X.$slots, "heading", { row: R }, () => [
                v("bdi", null, f(R[ne.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? $t(X.$slots, "actions", {
              key: 2,
              row: R
            }) : P("", !0)
          ]),
          v("dl", null, [
            (u(!0), m(q, null, oe(ne.value.slice(1), (Ve) => (u(), m("div", {
              key: Ve.key
            }, [
              v("dt", null, f(Ve.label), 1),
              v("dd", null, [
                $t(X.$slots, "cell-" + Ve.key, {
                  row: R,
                  value: R[Ve.key]
                }, () => [
                  v("bdi", null, f(Ve.format ? Ve.format(R[Ve.key]) : R[Ve.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(F(R)),
            onClick: (Ve) => w(F(R))
          }, [
            z(f(y.value.has(F(R)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(We, {
              name: "chevron-down",
              size: 15
            })
          ], 8, rf)) : P("", !0),
          s.value.details && y.value.has(F(R)) ? (u(), m("div", df, [
            $t(X.$slots, "details", { row: R })
          ])) : P("", !0)
        ], 10, nf))), 128))
      ])) : P("", !0),
      Ae.value === "table" ? (u(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": D.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: it({ "dt-sticky": s.value.sticky }),
          style: rl({
            width: ne.value.reduce((R, Ve) => R + j(Ve), V.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            s.value.selection ? (u(), m("col", vf)) : P("", !0),
            s.value.details ? (u(), m("col", mf)) : P("", !0),
            (u(!0), m(q, null, oe(ne.value, (R) => (u(), m("col", {
              key: R.key,
              style: rl({ width: j(R) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (u(), m("col", {
              key: 2,
              style: rl({ width: e.actionWidth + "px" })
            }, null, 4)) : P("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              s.value.selection ? (u(), m("th", hf, [
                s.value.selection === "multiple" ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: D.value || !!M.value || !G.value.length,
                  checked: !!G.value.length && S.value === G.value.length,
                  indeterminate: S.value > 0 && S.value < G.value.length,
                  onChange: H[15] || (H[15] = (R) => I(R.target.checked))
                }, null, 40, pf)) : (u(), m("span", yf, "انتخاب"))
              ])) : P("", !0),
              s.value.details ? (u(), m("th", gf, [...H[28] || (H[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : P("", !0),
              (u(!0), m(q, null, oe(ne.value, (R) => {
                var Ve;
                return u(), m("th", {
                  key: R.key,
                  scope: "col",
                  class: it({ "dt-pin": Q.value === R.key }),
                  "aria-sort": fe(R) && ((Ve = de.value.sort[0]) == null ? void 0 : Ve.key) === R.key ? fe(R).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && R.sortable !== !1 ? (u(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (ut) => ve(R, ut),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : R.label
                  }, [
                    z(f(R.label) + " ", 1),
                    v("span", null, f(fe(R) ? fe(R).desc ? "↓" : "↑" : "") + f(fe(R) && g.value.length > 1 ? W(g.value.indexOf(fe(R)) + 1) : ""), 1)
                  ], 8, kf)) : (u(), m(q, { key: 1 }, [
                    z(f(R.label), 1)
                  ], 64)),
                  s.value.resize && R.resizable !== !1 ? (u(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + R.label,
                    "aria-valuenow": j(R),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: De((ut) => _(ut, R), ["prevent"]),
                    onKeydown: [
                      nl(De((ut) => ee(R, j(R) + (Y(ut.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      nl(De((ut) => ee(R, j(R) + (Y(ut.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, wf)) : P("", !0)
                ], 10, bf);
              }), 128)),
              s.value.actions ? (u(), m("th", Cf, [...H[29] || (H[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : P("", !0)
            ])
          ]),
          !D.value && !M.value ? (u(), m("tbody", $f, [
            (u(!0), m(q, null, oe(G.value, (R) => (u(), m(q, {
              key: F(R)
            }, [
              v("tr", {
                onClick: (Ve) => a(Ve, R),
                class: it({ "dt-chosen": J.value.has(F(R)) })
              }, [
                s.value.selection ? (u(), m("td", xf, [
                  v("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: L(d),
                    "aria-label": "انتخاب " + F(R),
                    checked: J.value.has(F(R)),
                    onChange: (Ve) => $(R, Ve.target.checked)
                  }, null, 40, Vf)
                ])) : P("", !0),
                s.value.details ? (u(), m("td", If, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + F(R),
                    "aria-expanded": y.value.has(F(R)),
                    onClick: (Ve) => w(F(R))
                  }, [
                    N(We, {
                      name: y.value.has(F(R)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Pf)
                ])) : P("", !0),
                (u(!0), m(q, null, oe(ne.value, (Ve) => (u(), m("td", {
                  key: Ve.key,
                  class: it({ "dt-pin": Q.value === Ve.key })
                }, [
                  Ee.value && Ve.key === ne.value[0].key ? (u(), me(Qi, {
                    key: 0,
                    src: R[e.imageKey],
                    alt: R[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : P("", !0),
                  $t(X.$slots, "cell-" + Ve.key, {
                    row: R,
                    value: R[Ve.key]
                  }, () => [
                    v("bdi", null, f(Ve.format ? Ve.format(R[Ve.key]) : R[Ve.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (u(), m("td", Tf, [
                  v("div", Uf, [
                    $t(X.$slots, "actions", { row: R })
                  ])
                ])) : P("", !0)
              ], 10, Sf),
              s.value.details && y.value.has(F(R)) ? (u(), m("tr", Af, [
                v("td", {
                  colspan: ne.value.length + V.value
                }, [
                  $t(X.$slots, "details", { row: R })
                ], 8, Ef)
              ])) : P("", !0)
            ], 64))), 128))
          ])) : P("", !0)
        ], 14, ff)
      ], 8, cf)) : P("", !0),
      D.value ? (u(), m("div", Of, [
        N(L(Nn), { skeleton: "" }),
        N(L(Nn))
      ])) : M.value ? (u(), m("div", Rf, [
        N(L(xl), { tone: "danger" }, {
          default: re(() => [
            z(f(M.value), 1)
          ]),
          _: 1
        }),
        N(at, {
          size: "sm",
          onClick: ie
        }, {
          default: re(() => [...H[30] || (H[30] = [
            z("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : G.value.length ? P("", !0) : (u(), m("div", Mf, [
        N(L(di), { title: "نتیجه‌ای پیدا نشد" }, {
          default: re(() => [
            h.value || Object.keys(de.value.filters).length ? (u(), me(at, {
              key: 0,
              variant: "soft",
              onClick: H[16] || (H[16] = (R) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: re(() => [...H[31] || (H[31] = [
                z("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : P("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (u(), m("div", Nf, [
        s.value.size ? (u(), m("label", jf, [
          H[32] || (H[32] = z("ردیف ", -1)),
          N(Ze, null, {
            default: re(() => [
              ke(v("select", {
                "onUpdate:modelValue": H[17] || (H[17] = (R) => c.value = R),
                "aria-label": "تعداد ردیف"
              }, [
                (u(!0), m(q, null, oe(e.sizes, (R) => (u(), m("option", {
                  key: R,
                  value: R
                }, f(W(R)), 9, Df))), 128))
              ], 512), [
                [nt, c.value]
              ])
            ]),
            _: 1
          })
        ])) : P("", !0),
        v("span", qf, f(W(se.value ? (r.value - 1) * c.value + 1 : 0)) + " تا " + f(W(Math.min(r.value * c.value, se.value))) + " از " + f(W(se.value)), 1),
        le.value > 1 ? (u(), me(L(va), {
          key: 1,
          total: le.value,
          modelValue: r.value,
          "onUpdate:modelValue": H[18] || (H[18] = (R) => r.value = R),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : P("", !0)
      ])) : P("", !0)
    ], 10, Oc));
  }
}, Lf = ["id", "data-module-id"], Ff = ["data-module-id", "id"], Bf = ["href"], zf = { key: 2 }, Wf = ["href"], Hf = {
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
    return (a, i) => (u(), me(Vl, {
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
      heading: re(({ row: s }) => [
        v("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, f(s.name), 9, Lf)
      ]),
      "cell-name": re(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, f(s.name), 9, Ff)
      ]),
      "cell-pages": re(({ row: s }) => [
        s.controls.length > 1 ? (u(), me(Wt, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (u(!0), m(q, { key: 1 }, oe(s.controls, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, Bf))), 128)),
        s.controls.length ? P("", !0) : (u(), m("span", zf, "—"))
      ]),
      "cell-docs": re(({ row: s }) => [
        (u(!0), m(q, null, oe(s.references, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, Wf))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function za(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (l) {
      const n = (l == null ? void 0 : l.status) ?? l;
      if (t >= 2 || !(l instanceof TypeError) && ![408, 502, 503, 504].includes(n)) throw l;
      await new Promise((a) => setTimeout(a, 500 * 2 ** t));
    }
}
async function hl(e, t) {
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
async function ci(e, t) {
  const l = await fetch("/admin/api/me", { cache: "no-store" }), n = l.headers.get("X-Admin-Scope");
  if (!l.ok || !n) throw Error();
  const a = n + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await hl(a);
  return i && Date.now() - i.at > 864e5 ? (await hl(a, null), { key: a }) : { key: a, pending: i };
}
async function Kf(e, t, l) {
  const n = { file: t, params: l, at: Date.now(), id: crypto.randomUUID() };
  return await hl(e, n), n;
}
async function Wa(e, t, l, n, a = !1) {
  const { file: i, params: s, id: o } = t, d = (h, p = 0, g) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(p) }), "POST", g);
  if (a) {
    await d("cancel"), e && await hl(e, null);
    return;
  }
  let { offset: r } = await za(() => d("status"));
  for (n(r); r < i.size; ) {
    const h = i.slice(r, r + 1048576), p = await za(() => d("append", r, h));
    if (p.offset !== r + h.size) throw Error();
    r = p.offset, n(r);
  }
  const c = await d("finish");
  return e && await hl(e, null), c;
}
const es = /* @__PURE__ */ new WeakMap();
async function Jf(e, t, l) {
  const n = [];
  for (const a of l) {
    const i = es.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      n.push(i.key);
      continue;
    }
    const s = new URLSearchParams({ id: t, name: a.name }), d = "media:" + (await za(() => Ge(e + "/tickets/upload?" + s, "post", a))).id;
    es.set(a, { ticket: t, key: d }), n.push(d);
  }
  return n;
}
function Uo(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const Dn = /* @__PURE__ */ new WeakMap(), Ao = (e) => (t, l, n) => Ge(e + "/tickets/upload" + t, l, n ? new File([n], "chunk") : void 0);
async function Gf(e) {
  const { key: t, pending: l } = await ci(!1, e);
  if (l) {
    for (const n of l.jobs) Dn.set(n.file, n);
    return { key: t, ...l };
  }
}
async function ts(e, t) {
  await hl(t.key, null), await Promise.allSettled(t.jobs.filter((l) => !l.asset).map((l) => Wa(null, l, Ao(e), () => {
  }, !0)));
}
async function Xf(e, t, l, n, a) {
  const { key: i } = await ci(!1, t), s = l.map((c) => {
    const h = Dn.get(c);
    if ((h == null ? void 0 : h.params.id) === t) return h;
    const p = { file: c, params: { id: t, name: c.name }, id: crypto.randomUUID() };
    return Dn.set(c, p), p;
  }), o = () => hl(i, { at: Date.now(), jobs: s, text: n });
  await o();
  const d = s.reduce((c, h) => c + h.file.size, 0);
  let r = 0;
  for (const c of s) {
    if (!c.asset) {
      const h = await Wa(null, c, Ao(e), (p) => a(r + p, d));
      c.asset = "media:" + h.id, await o();
    }
    r += c.file.size;
  }
  return { attachments: s.map((c) => c.asset), clear: () => hl(i, null) };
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
    const t = yt(e, "modelValue"), l = T(""), n = T(""), a = T("");
    return Je([l, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const s = i.trim().replace(/[۰-۹٠-٩]/g, (o) => o.charCodeAt(0) & 15);
      t.value.phoneNumber !== s && (t.value.phoneNumber = s, t.value.userId = "", n.value = a.value = "");
    }), Je(l, (i, s, o) => {
      const d = t.value.phoneNumber;
      let r = !1;
      const c = setTimeout(async () => {
        if (/^09\d{9}$/.test(d))
          try {
            const h = await Ge("/v1/api/Customer/ByPhone/" + d);
            if (r) return;
            if (!(h != null && h.id)) throw Error();
            t.value.userId = h.id, n.value = [h.companyName, h.firstName, h.lastName].filter(Boolean).join(" ") || d;
          } catch {
            r || (a.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      o(() => {
        r = !0, clearTimeout(c);
      });
    }), (i, s) => (u(), m("div", Yf, [
      v("p", null, f(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      v("div", Qf, [
        N(_e, {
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
        N(_e, {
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
      n.value ? (u(), m("strong", Zf, f(n.value) + " · " + f(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + f(e.t("ریال", "IRR")), 1)) : P("", !0),
      a.value ? (u(), m("small", _f, f(a.value), 1)) : P("", !0)
    ]));
  }
}, tv = ["data-relation"], lv = { key: 1 }, av = ["required"], Pa = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ ft(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), n = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = T([]), o = T(!1), d = T(!1), r = T(1), c = T(1), h = T("");
    let p, g = 0;
    function y(b) {
      var O, k, D, M, W;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const F = t.kind === "Address" ? [b.title, (O = b.city) == null ? void 0 : O.name, b.address] : t.kind === "Phone" ? [b.title, b.number] : [(k = b.item) == null ? void 0 : k.title, (D = b.item) == null ? void 0 : D.code, (M = b.saleType) == null ? void 0 : M.title, b.fee, (W = b.currency) == null ? void 0 : W.title];
        return { value: b.id, label: F.filter((ue) => ue != null && ue !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const F = new Date(b.date || b.createdAt), ue = Number.isNaN(F.valueOf()) ? "" : F.toLocaleDateString(t.t("fa-IR", "en")), de = Number(b.amount ?? b.netPrice ?? b.totalAmount), be = b.number || b.providerTrackingCode || b.providerPaymentId || String(b.id).slice(-8);
        return { value: b.id, label: [be, b.provider, ue, Number.isFinite(de) ? de.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const U = i ? b.displayName || b.name : n ? [b.firstName, b.lastName, b.companyName].filter(Boolean).join(" ") : b.title || b.name;
      return { value: b.id, label: [U, b.code, n && (b.phoneNumber || b.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: b.barcode || "" };
    }
    function C(b = "", U = 1) {
      h.value = b, b = b.trim().replace(/[۰-۹٠-٩]/g, (D) => D.charCodeAt(0) & 15), clearTimeout(p);
      const O = ++g, k = l.value;
      p = setTimeout(async () => {
        d.value = !0;
        try {
          const D = !b || !n && t.kind !== "Item" ? [""] : n ? /^\d/.test(b) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], M = await Promise.all(D.map((ue) => Ge(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + U + (ue ? "&" + ue + "=" + encodeURIComponent(b) : "")))), W = new Map(M.flatMap((ue) => ue.items || []).map((ue) => [ue.id, y(ue)])), F = Math.max(1, ...M.map((ue) => Math.ceil(ue.totalCount / (ue.pageSize || 100)) || 1));
          if (k && !W.has(k)) {
            const ue = s.value.find((de) => de.value === k);
            W.set(k, ue || (i ? { value: k, label: t.t("انتخاب قبلی", "Previous selection") } : y(await Ge(a + "/" + encodeURIComponent(k)))));
          }
          O === g && (r.value = U, c.value = F, s.value = [...W.values()], o.value = !1);
        } catch {
          O === g && (o.value = !0);
        } finally {
          O === g && (d.value = !1);
        }
      }, b ? 260 : 0);
    }
    function x(b) {
      (n || t.kind === "Item") && C(b);
    }
    return Je(l, () => {
      (!s.value.length || l.value && !s.value.some((b) => b.value === l.value)) && C();
    }, { immediate: !0 }), Gt(() => {
      clearTimeout(p), g++;
    }), (b, U) => o.value ? (u(), m("label", lv, [
      z(f(e.label), 1),
      ke(v("input", {
        "onUpdate:modelValue": U[2] || (U[2] = (O) => l.value = O),
        required: e.required,
        dir: "ltr"
      }, null, 8, av), [
        [He, l.value]
      ]),
      v("small", null, f(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (u(), m("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      N(Wt, {
        modelValue: l.value,
        "onUpdate:modelValue": U[0] || (U[0] = (O) => l.value = O),
        label: e.label,
        options: s.value,
        loading: d.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: L(n) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: x
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      c.value > 1 ? (u(), me(L(va), {
        key: 0,
        "model-value": r.value,
        total: c.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": U[1] || (U[1] = (O) => C(h.value, O))
      }, null, 8, ["model-value", "total", "label", "locale"])) : P("", !0)
    ], 8, tv));
  }
}, nv = {
  key: 0,
  role: "alert"
}, Eo = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ ft(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), n = T([]), a = T(!1), i = T(!1);
    return Je(() => t.customer, async (s, o, d) => {
      let r = !1;
      if (d(() => {
        r = !0;
      }), o && o !== s && (l.value = ""), n.value = [], i.value = a.value = !1, !!s) {
        a.value = !0;
        try {
          const c = await Ge("/v1/api/Customer/" + encodeURIComponent(s));
          if (r) return;
          n.value = (c.addresses || []).map((h) => {
            var p;
            return { value: h.id, label: [h.title, (p = h.city) == null ? void 0 : p.name, h.address].filter(Boolean).join(" · ") };
          }), l.value && !n.value.some((h) => h.value === l.value) && n.value.push({ value: l.value, label: t.t("نشانی ثبت‌شدهٔ قبلی", "Previous address") });
        } catch {
          r || (i.value = !0);
        } finally {
          r || (a.value = !1);
        }
      }
    }, { immediate: !0 }), (s, o) => (u(), m("div", null, [
      N(Wt, {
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
    var d;
    const t = yt(e, "modelValue"), l = () => ({ quantity: 1, fee: 0, discount: 0 });
    (d = t.value.items) != null && d.length || (t.value.items = [l()]);
    const n = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (r) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(r), s = (r) => Number(r.toFixed(6)), o = te(() => t.value.items.some((r) => r.netPrice < 0 || !Number.isSafeInteger(Math.trunc(r.price)) || !Number.isSafeInteger(Math.trunc(r.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return Je(() => t.value.items, (r) => {
      for (const c of r)
        c.price = s((c.quantity || 0) * (c.fee || 0)), c.netPrice = s(c.price - (c.discount || 0) + (c.tax || 0) + (c.duty || 0) + (c.addition || 0));
      for (const c of a) t.value[c] = s(r.reduce((h, p) => h + (p[c] || 0), 0));
    }, { deep: !0, immediate: !0 }), (r, c) => (u(), m("div", iv, [
      v("div", sv, [
        (u(), m(q, null, oe([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, p]) => N(Pa, {
          key: h,
          kind: p,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : L(At)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (g) => t.value[h] = g
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        N(Eo, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => t.value.addressId = h),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (u(!0), m(q, null, oe(t.value.items, (h, p) => (u(), m("fieldset", {
        key: p,
        class: "op-fields nested-row"
      }, [
        v("legend", null, f(e.t("قلم", "Line")) + " " + f(i(p + 1)), 1),
        N(Pa, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: h.itemId,
          "onUpdate:modelValue": (g) => h.itemId = g
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (u(), m(q, null, oe(n, (g) => v("label", { key: g }, [
          z(f(L(At)(g, e.t)), 1),
          ke(v("input", {
            type: "number",
            step: "0.000001",
            min: g === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(g),
            name: g,
            "onUpdate:modelValue": (y) => h[g] = y
          }, null, 8, ov), [
            [
              He,
              h[g],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        v("details", uv, [
          v("summary", null, f(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          v("div", rv, [
            N(Pa, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: h.stockId,
              "onUpdate:modelValue": (g) => h.stockId = g
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            v("label", null, [
              z(f(L(At)("tracingId", e.t)), 1),
              ke(v("input", {
                "onUpdate:modelValue": (g) => h.tracingId = g
              }, null, 8, dv), [
                [He, h.tracingId]
              ])
            ]),
            v("label", null, [
              z(f(L(At)("secondaryQuantity", e.t)), 1),
              ke(v("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (g) => h.secondaryQuantity = g
              }, null, 8, cv), [
                [
                  He,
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
        onClick: c[1] || (c[1] = (h) => t.value.items.push(l()))
      }, f(e.t("افزودن ردیف", "Add line")), 1),
      v("div", vv, [
        (u(), m(q, null, oe(a, (h) => v("span", { key: h }, f(L(At)(h, e.t)) + " · " + f(i(t.value[h])), 1)), 64))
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
    const t = e, l = t.t("fa-IR", "en"), n = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), a = (M) => M == null ? "—" : n.format(M), i = (M) => M && !isNaN(Date.parse(M)) ? new Date(M).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = T(), d = T(), r = T(!1), c = T({}), h = te(() => t.module === "payment"), p = te(() => t.module === "invoice"), g = te(() => h.value ? t.t("گزارش پرداخت", "Payment report") : p.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), y = te(() => {
      var M, W;
      return (W = (M = o.value) == null ? void 0 : M.addresses) == null ? void 0 : W.find((F) => F.id === t.record.addressId);
    }), C = te(() => {
      var M, W, F;
      return [(M = o.value) == null ? void 0 : M.companyName, (W = o.value) == null ? void 0 : W.firstName, (F = o.value) == null ? void 0 : F.lastName].filter(Boolean).join(" ");
    }), x = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], b = te(() => x.filter(([M]) => {
      var W;
      return !["tax", "addition", "duty", "discount"].includes(M) || ((W = t.record.items) == null ? void 0 : W.some((F) => Number(F[M])));
    })), U = te(() => x.slice(2).filter(([M]) => t.record[M] != null && (M === "price" || M === "netPrice" || Number(t.record[M])))), O = te(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : p.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    Je(() => t.record, async (M, W, F) => {
      let ue = !1;
      F(() => ue = !0), r.value = !0, o.value = d.value = null, c.value = {};
      const de = (le, G, ie) => ie && s.has(le) ? Ge("/v1/api/" + G + "/" + encodeURIComponent(ie)).catch(() => null) : null, [be, K] = await Promise.all([de("customers", "Customer", M.customerId), de("inventory", "Currency", M.currencyId)]);
      if (ue) return;
      o.value = be, d.value = K;
      const se = [...new Set((M.items || []).filter((le) => !le.itemTitle && le.itemId).map((le) => le.itemId))];
      for (; se.length && !ue; )
        await Promise.all(se.splice(0, 4).map(async (le) => {
          const G = await de("inventory", "Item", le);
          ue || (c.value[le] = G);
        }));
      ue || (r.value = !1);
    }, { immediate: !0 });
    function k(M) {
      var F;
      const W = M.productCode || ((F = c.value[M.itemId]) == null ? void 0 : F.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(W) ? "" : W;
    }
    function D() {
      window.print();
    }
    return (M, W) => {
      var F, ue, de, be, K;
      return u(), m("div", pv, [
        v("div", yv, [
          v("strong", null, [
            z(f(g.value) + " ", 1),
            e.record.number != null ? (u(), m("bdi", gv, "#" + f(a(e.record.number)), 1)) : P("", !0)
          ]),
          v("span", null, f(i(e.record.date || e.record.createdAt)), 1),
          v("b", null, f(O.value), 1),
          v("button", {
            type: "button",
            disabled: r.value,
            onClick: D
          }, f(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, bv)
        ]),
        h.value ? (u(), m(q, { key: 0 }, [
          v("p", null, f(e.t("درگاه", "Provider")) + " · " + f(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          v("p", null, [
            z(f(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            v("bdi", null, f(e.record.providerTrackingCode || "—"), 1)
          ]),
          v("strong", null, f(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + f(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (u(), m("p", kv, f(e.record.lastOrchestrationError), 1)) : P("", !0)
        ], 64)) : (u(), m(q, { key: 1 }, [
          v("div", wv, [
            v("p", null, [
              z(f(e.t("خریدار", "Buyer")) + " · " + f(C.value || "—") + " ", 1),
              v("bdi", null, f((F = o.value) == null ? void 0 : F.phone), 1)
            ]),
            y.value ? (u(), m("p", Cv, [
              z(f((ue = y.value.city) == null ? void 0 : ue.name) + " " + f(y.value.address) + " ", 1),
              v("bdi", null, f(y.value.postalCode), 1)
            ])) : P("", !0),
            v("p", null, [
              z(f(e.t("واحد پول", "Currency")) + " · " + f(((de = d.value) == null ? void 0 : de.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (u(), m("span", $v, " · " + f(e.t("نرخ", "Rate")) + " " + f(a(e.record.rate)), 1)) : P("", !0)
            ])
          ]),
          v("table", null, [
            v("thead", null, [
              v("tr", null, [
                v("th", null, f(e.t("شرح کالا", "Item")), 1),
                (u(!0), m(q, null, oe(b.value, ([se, le, G]) => (u(), m("th", { key: se }, f(e.t(le, G)), 1))), 128))
              ])
            ]),
            v("tbody", null, [
              (u(!0), m(q, null, oe(e.record.items, (se, le) => {
                var G;
                return u(), m("tr", { key: le }, [
                  v("th", Sv, [
                    z(f(a(le + 1)) + " · " + f(se.itemTitle || ((G = c.value[se.itemId]) == null ? void 0 : G.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    k(se) ? (u(), m("small", xv, f(k(se)), 1)) : P("", !0),
                    se.secondaryQuantity != null ? (u(), m("small", Vv, f(e.t("تعداد دوم", "Secondary quantity")) + " " + f(a(se.secondaryQuantity)), 1)) : P("", !0)
                  ]),
                  (u(!0), m(q, null, oe(b.value, ([ie, J, S]) => (u(), m("td", {
                    key: ie,
                    "data-label": e.t(J, S)
                  }, f(a(se[ie])), 9, Iv))), 128))
                ]);
              }), 128))
            ])
          ]),
          (be = e.record.items) != null && be.length ? P("", !0) : (u(), m("p", Pv, f(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          v("div", Tv, [
            v("div", Uv, [
              v("strong", null, f(e.t("تعداد اقلام", "Lines")) + " · " + f(a(((K = e.record.items) == null ? void 0 : K.length) || 0)), 1),
              e.record.description ? (u(), m("p", Av, f(e.record.description), 1)) : P("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (u(), m("p", Ev, f(e.record.notes), 1)) : P("", !0)
            ]),
            v("dl", null, [
              (u(!0), m(q, null, oe(U.value, ([se, le, G]) => (u(), m("div", { key: se }, [
                v("dt", null, f(e.t(le, G)), 1),
                v("dd", null, f(a(e.record[se])), 1)
              ]))), 128))
            ])
          ]),
          v("div", Ov, [
            z(f(e.t("امضای فروشنده", "Seller signature")) + " ", 1),
            v("span", null, f(e.t("امضای خریدار", "Buyer signature")), 1)
          ])
        ], 64))
      ]);
    };
  }
}, Mv = { key: 0 }, Nv = { key: 1 }, jv = {
  key: 0,
  class: "record-group"
}, Dv = { key: 2 }, qv = { key: 3 }, qn = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = Ys("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (u(), m("span", Mv, f("—"))) : Array.isArray(e.value) ? (u(), m("ol", Nv, [
        (u(!0), m(q, null, oe(e.value, (a, i) => (u(), m("li", { key: i }, [
          a && typeof a == "object" ? (u(), m("details", jv, [
            v("summary", null, f(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            N(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (u(), me(n, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (u(), m("dl", Dv, [
        (u(!0), m(q, null, oe(e.value, (a, i) => (u(), m(q, { key: i }, [
          v("dt", null, f(L(At)(i, e.t)), 1),
          v("dd", null, [
            N(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (u(), m("bdi", qv, f(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, Lv = { class: "record-details" }, Fv = ["open"], Bv = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, l = te(() => {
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
    return (n, a) => (u(), m("div", Lv, [
      (u(!0), m(q, null, oe(l.value, (i) => (u(), m("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        v("summary", null, f(i.name), 1),
        N(qn, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, Fv))), 128))
    ]));
  }
};
function Jt(e, t = !0) {
  const l = document.documentElement.lang === "fa", n = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let s = !1;
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", d), r.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(c));
    }
    const d = () => o(!1), r = ua({ render: () => ye(Kt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": d,
      class: "confirm-action"
    }, () => [ye("p", { dir: "auto" }, e), ye("div", { class: "confirm-buttons" }, [
      ye(at, { variant: "outline", onClick: d }, () => l ? "انصراف" : "Cancel"),
      ye(at, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", d), r.mount(a);
  });
}
const zv = {
  key: 0,
  role: "alert"
}, Wv = {
  key: 1,
  class: "queued-files"
}, Hv = ["disabled", "aria-label", "onClick"], Kv = { class: "write-bar" }, Jv = ["disabled", "aria-label"], Gv = ["disabled", "aria-label", "placeholder"], Xv = ["disabled"], Yv = ["disabled", "aria-label"], Qv = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ ft(["busy", "t"], {
    modelValue: {},
    modelModifiers: {},
    files: {},
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ ft(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const l = e, n = yt(e, "modelValue"), a = yt(e, "files"), i = t, s = T(), o = T("");
    function d() {
      const r = [...a.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", r.length > 5 || r.some((c) => !c.size || c.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      a.value = r;
    }
    return (r, c) => {
      var h;
      return u(), m("form", {
        class: "composer",
        onSubmit: c[3] || (c[3] = De((p) => i("send"), ["prevent"]))
      }, [
        o.value ? (u(), m("p", zv, f(o.value), 1)) : P("", !0),
        (h = a.value) != null && h.length ? (u(), m("div", Wv, [
          (u(!0), m(q, null, oe(a.value, (p, g) => (u(), m("button", {
            type: "button",
            disabled: e.busy,
            key: g,
            "aria-label": e.t("حذف ", "Remove ") + p.name,
            onClick: (y) => {
              a.value = a.value.filter((C, x) => g !== x), o.value = "";
            }
          }, [
            v("bdi", null, f(p.name), 1),
            N(We, {
              name: "x",
              size: 15
            })
          ], 8, Hv))), 128))
        ])) : P("", !0),
        v("div", Kv, [
          v("button", {
            class: "send-message",
            disabled: e.busy || !n.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            N(We, { name: "send" })
          ], 8, Jv),
          ke(v("textarea", {
            "onUpdate:modelValue": c[0] || (c[0] = (p) => n.value = p),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: c[1] || (c[1] = nl(De((p) => !e.busy && n.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, Gv), [
            [He, n.value]
          ]),
          v("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: d
          }, null, 40, Xv),
          v("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: c[2] || (c[2] = (p) => s.value.click())
          }, [
            N(We, { name: "paperclip" })
          ], 8, Yv)
        ])
      ], 32);
    };
  }
}, Zv = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [n, a] of t)
    l[n] = a;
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
    const t = e, l = T([]), n = T(), a = T(""), i = T(), s = T(""), o = T(!1), d = T(!1), r = T(!1), c = T(), h = T();
    let p;
    const g = T(), y = T();
    function C() {
      p = g.value, a.value = g.value.text, i.value = g.value.jobs.map((I) => I.file), g.value = void 0;
    }
    async function x() {
      o.value = !0;
      try {
        await ts(t.base, g.value), g.value = void 0;
      } catch (I) {
        D(I);
      } finally {
        o.value = !1;
      }
    }
    const b = document.documentElement.lang === "fa", U = (I) => b && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[I] || I, O = (I) => new Date(I).toLocaleString(b ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), k = (I, $) => t.base + "/tickets/" + I + ($ ? "?id=" + encodeURIComponent($) : ""), D = (I) => s.value = I.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let M = 1, W, F = 0, ue;
    Je(() => t.initial, (I) => {
      l.value = [...(I == null ? void 0 : I.items) || []], M = 1, r.value = l.value.length < ((I == null ? void 0 : I.totalCount) || 0);
    }, { immediate: !0 });
    async function de() {
      if (!(!r.value || d.value)) {
        d.value = !0;
        try {
          const I = await Ge(k("search") + "?preview=1&pageNumber=" + (M + 1) + "&pageSize=20"), $ = new Set(l.value.map((w) => w.id));
          l.value.push(...I.items.filter((w) => !$.has(w.id))), r.value = ++M * 20 < I.totalCount;
        } catch (I) {
          D(I);
        } finally {
          d.value = !1;
        }
      }
    }
    async function be(I, $ = !1) {
      var Z, Le, Ue, Oe, Te, Fe, Ke, he;
      if (!$ && ((Z = n.value) == null ? void 0 : Z.ticket.id) === I.id || !$ && (a.value || (Le = i.value) != null && Le.length) && !await Jt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const w = ++F;
      try {
        const Q = await Ge(k("find", I.id) + "&view=chat");
        if (w !== F) return;
        const ne = !$ || ((Oe = (Ue = n.value) == null ? void 0 : Ue.messages) == null ? void 0 : Oe.length) !== ((Te = Q.messages) == null ? void 0 : Te.length);
        if (n.value = Q, Object.assign(I, Q.ticket, { lastText: (Ke = (Fe = Q.messages) == null ? void 0 : Fe.at(-1)) == null ? void 0 : Ke.text }), I.unread = 0, !$ && (K.value = null, a.value = "", i.value = null, s.value = "", g.value = void 0, t.write)) {
          const V = await Gf(I.id).catch(() => null);
          if (w !== F) return;
          V && !a.value && !((he = i.value) != null && he.length) && (g.value = V);
        }
        await Bl(), ne && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (Q) {
        w === F && D(Q);
      }
    }
    const K = T(null), se = T([]), le = T("");
    async function G() {
      var $;
      if (K.value) {
        K.value = null;
        return;
      }
      const I = n.value.ticket;
      K.value = { category: I.category, priority: I.priority }, se.value = [], le.value = "";
      try {
        const w = await Ge("/admin/api/ticket-assignees");
        K.value && (($ = n.value) == null ? void 0 : $.ticket.id) === I.id && (se.value = w.filter((Z) => Z.id !== I.assigneeId));
      } catch (w) {
        K.value && D(w);
      }
    }
    const ie = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, J = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function S(I, $ = "") {
      var Z, Le, Ue;
      if (o.value) return;
      const w = n.value.ticket.id;
      if (!(I !== "reply" && !await Jt($ ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((Z = se.value.find((Oe) => Oe.id === $)) == null ? void 0 : Z.label) + "؟" : t.t(...J[I])))) {
        o.value = !0, s.value = "";
        try {
          const Oe = I === "triage" ? { id: w, ...K.value } : { id: w };
          $ && (Oe.assigneeId = $);
          let Te;
          I === "reply" && (Oe.text = a.value.trim(), (Le = i.value) != null && Le.length && (Te = await Xf(t.base, w, i.value, Oe.text, (Fe, Ke) => y.value = { n: Fe, total: Ke }), Oe.attachments = Te.attachments)), await Ge(k(I), "post", Oe), K.value = null, I === "reply" && (a.value = "", i.value = null, Te ? await Te.clear().catch(() => {
          }) : ((Ue = p == null ? void 0 : p.jobs[0]) == null ? void 0 : Ue.params.id) === w && await ts(t.base, p).catch(() => {
          }), p = void 0), await be(l.value.find((Fe) => Fe.id === w), !0);
        } catch (Oe) {
          D(Oe);
        } finally {
          o.value = !1, y.value = void 0;
        }
      }
    }
    return Tt(() => {
      W = new IntersectionObserver((I) => {
        I[0].isIntersecting && de();
      }), W.observe(c.value), ue = setInterval(() => {
        var $;
        const I = l.value.find((w) => {
          var Z;
          return w.id === ((Z = n.value) == null ? void 0 : Z.ticket.id);
        });
        ($ = h.value) != null && $.getClientRects().length && I && !o.value && !document.hidden && be(I, !0);
      }, 3e4);
    }), Gt(() => {
      F++, W.disconnect(), clearInterval(ue);
    }), (I, $) => (u(), m(q, null, [
      s.value ? (u(), m("p", _v, f(s.value), 1)) : P("", !0),
      v("div", {
        class: it(["inbox", { reading: n.value }])
      }, [
        v("aside", null, [
          (u(!0), m(q, null, oe(l.value, (w) => {
            var Z;
            return u(), m("button", {
              type: "button",
              key: w.id,
              disabled: o.value,
              onClick: (Le) => be(w),
              "aria-pressed": ((Z = n.value) == null ? void 0 : Z.ticket.id) === w.id
            }, [
              v("span", tm, f((w.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, f(w.ownerName || w.subject), 1),
                v("small", null, f(w.lastText || w.subject), 1)
              ]),
              v("span", {
                class: it(["priority", w.priority])
              }, [
                z(f(U(w.priority)), 1),
                w.unread ? (u(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + f(w.unread.toLocaleString(e.t("fa", "en"))), 9, lm)) : P("", !0)
              ], 2)
            ], 8, em);
          }), 128)),
          v("div", {
            ref_key: "sentinel",
            ref: c
          }, [
            r.value ? (u(), m("button", {
              key: 0,
              disabled: d.value,
              onClick: de
            }, f(e.t("بیشتر", "More")), 9, am)) : P("", !0)
          ], 512),
          l.value.length ? P("", !0) : (u(), m("p", nm, f(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        n.value ? (u(), m("section", im, [
          v("div", sm, [
            v("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: $[0] || ($[0] = (w) => {
                n.value = null, ht(F) ? F.value++ : F++;
              })
            }, [
              N(We, { name: "chevron-left" })
            ], 8, om),
            v("span", um, f((n.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            v("strong", null, [
              z(f(n.value.ticket.ownerName), 1),
              v("small", null, f(n.value.ticket.subject), 1)
            ]),
            v("span", {
              class: it(["priority", n.value.ticket.priority])
            }, f(U(n.value.ticket.priority)), 3),
            e.write && n.value.ticket.status !== "Closed" ? (u(), m("button", {
              key: 0,
              disabled: o.value,
              "data-routing": "",
              "aria-expanded": !!K.value,
              onClick: G
            }, f(n.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, rm)) : P("", !0),
            e.write ? (u(), m("button", {
              key: 1,
              disabled: o.value,
              onClick: $[1] || ($[1] = (w) => S(["Closed", "Resolved"].includes(n.value.ticket.status) ? "reopen" : "close"))
            }, f(["Closed", "Resolved"].includes(n.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, dm)) : P("", !0),
            K.value && e.write ? (u(), m("div", cm, [
              se.value.length ? (u(), m("div", fm, [
                v("label", null, [
                  z(f(e.t("مسئول جدید", "New assignee")), 1),
                  N(Ze, null, {
                    default: re(() => [
                      ke(v("select", {
                        "onUpdate:modelValue": $[2] || ($[2] = (w) => le.value = w),
                        name: "assigneeId"
                      }, [
                        v("option", vm, f(e.t("انتخاب همکار", "Select staff")), 1),
                        (u(!0), m(q, null, oe(se.value, (w) => (u(), m("option", {
                          key: w.id,
                          value: w.id
                        }, f(w.label), 9, mm))), 128))
                      ], 512), [
                        [nt, le.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                v("button", {
                  "data-delegate": "",
                  disabled: o.value || !le.value || le.value === n.value.ticket.assigneeId,
                  onClick: $[3] || ($[3] = (w) => S("assign", le.value))
                }, f(e.t("واگذاری", "Assign")), 9, hm)
              ])) : P("", !0),
              n.value.ticket.status !== "Resolved" ? (u(), m("button", {
                key: 1,
                disabled: o.value,
                "data-resolve": "",
                onClick: $[4] || ($[4] = (w) => S("resolve"))
              }, f(e.t("حل شد", "Resolve")), 9, pm)) : P("", !0),
              v("button", {
                disabled: o.value,
                "data-assign": "",
                onClick: $[5] || ($[5] = (w) => S(n.value.ticket.assigneeId ? "release" : "assign"))
              }, f(n.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, ym),
              v("label", null, [
                z(f(e.t("دسته", "Category")), 1),
                N(Ze, null, {
                  default: re(() => [
                    ke(v("select", {
                      name: "category",
                      "onUpdate:modelValue": $[6] || ($[6] = (w) => K.value.category = w)
                    }, [
                      (u(), m(q, null, oe(ie, (w, Z) => v("option", { value: Z }, f(e.t(w, Z)), 9, gm)), 64))
                    ], 512), [
                      [nt, K.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("label", null, [
                z(f(e.t("اولویت", "Priority")), 1),
                N(Ze, null, {
                  default: re(() => [
                    ke(v("select", {
                      name: "priority",
                      "onUpdate:modelValue": $[7] || ($[7] = (w) => K.value.priority = w)
                    }, [
                      (u(), m(q, null, oe(["Low", "Normal", "High", "Urgent"], (w) => v("option", { value: w }, f(U(w)), 9, bm)), 64))
                    ], 512), [
                      [nt, K.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("button", {
                disabled: o.value,
                "data-triage": "",
                onClick: $[8] || ($[8] = (w) => S("triage"))
              }, f(e.t("ذخیره", "Save")), 9, km)
            ])) : P("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (u(!0), m(q, null, oe(n.value.messages, (w) => (u(), m("article", {
              key: w.id,
              class: it({ out: w.author === "Support", note: w.isInternal })
            }, [
              v("b", null, f(w.authorName) + " " + f(w.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", wm, f(w.text), 1),
              (u(!0), m(q, null, oe(L(Uo)(w), (Z, Le) => (u(), m("a", {
                key: Z,
                href: k("download", n.value.ticket.id) + "&file=" + encodeURIComponent(Z.slice(6)),
                download: ""
              }, f(e.t("دریافت پیوست", "Download")) + " " + f((Le + 1).toLocaleString(e.t("fa", "en"))), 9, Cm))), 128)),
              v("time", {
                datetime: w.postedAtUtc
              }, [
                z(f(O(w.postedAtUtc)), 1),
                w.author === "Support" && !w.isInternal ? (u(), m("span", Sm, " · " + f(w.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : P("", !0)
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
              onClick: C
            }, f(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, Im),
            v("button", {
              disabled: o.value,
              onClick: x
            }, f(e.t("حذف پیش‌نویس", "Discard draft")), 9, Pm)
          ])) : e.write && n.value.ticket.status !== "Closed" ? (u(), me(Qv, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": $[9] || ($[9] = (w) => a.value = w),
            files: i.value,
            "onUpdate:files": $[10] || ($[10] = (w) => i.value = w),
            busy: o.value,
            t: e.t,
            onSend: $[11] || ($[11] = (w) => S("reply"))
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
      N(We, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, Em));
  }
}, Om = { class: "ck-choice" }, Rm = ["value"], Mm = ["aria-checked", "indeterminate", "role"], fl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    return (l, n) => (u(), m("label", Om, [
      e.kind === "radio" ? ke((u(), m("input", dl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, Rm)), [
        [So, t.value]
      ]) : ke((u(), m("input", dl({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Mm)), [
        [La, t.value]
      ]),
      $t(l.$slots, "default")
    ]));
  }
}), Ll = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = T(!1), i = T(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return Je(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), ai(() => clearTimeout(s)), (d, r) => e.message ? (u(), me(L(xl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: r[0] || (r[0] = (c) => a.value = !0),
      onMouseleave: r[1] || (r[1] = (c) => a.value = !1),
      onFocusin: r[2] || (r[2] = (c) => i.value = !0),
      onFocusout: r[3] || (r[3] = (c) => i.value = !1),
      onKeydown: nl(o, ["esc"])
    }, {
      default: re(() => [
        z(f(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : P("", !0);
  }
};
async function Ln(e, t) {
  const l = [];
  for (let n = 1; ; n++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + n, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function ls(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const Nm = { class: "contacts" }, jm = { class: "op-actions" }, Dm = { class: "place-actions" }, qm = { class: "op-fields" }, Lm = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = T(""), a = T(null), i = T([]), s = T(!1), o = T(""), d = T(""), r = te(() => n.value === "Phone"), c = te(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = te(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), p = te(() => h.value.map((x) => ({ key: x, label: At(x, e.t), width: x === "address" ? 280 : 155, format: (b) => typeof b == "boolean" ? b ? e.t("بله", "Yes") : e.t("خیر", "No") : b })));
    function g(x) {
      n.value = x, a.value = null, o.value = d.value = "";
    }
    async function y(x = {}) {
      var b, U;
      if (o.value = d.value = "", a.value = { ...x, cityId: (b = x.city) == null ? void 0 : b.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await Ln("City")).map((O) => {
            var k, D, M;
            return { value: O.id, label: [O.name, (k = O.province) == null ? void 0 : k.name, (M = (D = O.province) == null ? void 0 : D.country) == null ? void 0 : M.name].filter(Boolean).join(" · ") };
          }), (U = x.city) != null && U.id && !i.value.some((O) => O.value === x.city.id) && i.value.push({ value: x.city.id, label: x.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function C(x, b = !1) {
      if (!e.write || s.value || !x || b && !await Jt(e.t("حذف شود؟ ", "Delete? ") + (x.number || x.title || x.address))) return;
      const U = { customerId: e.customer.id };
      for (const O of h.value) U[O] = x[O];
      r.value || (U.cityId = x.cityId), s.value = !0;
      try {
        await Ge("/v1/api/" + n.value + (x.id ? "/" + x.id : ""), b ? "delete" : x.id ? "put" : "post", b ? void 0 : Fa(U)), a.value = null, o.value = "", d.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (O) {
        o.value = O.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (x, b) => (u(), m("div", Nm, [
      v("div", jm, [
        N(at, {
          disabled: s.value,
          variant: "outline",
          onClick: b[0] || (b[0] = (U) => g("Phone"))
        }, {
          default: re(() => {
            var U;
            return [
              z(f(e.t("تلفن‌ها", "Phones")) + " (" + f(((U = e.customer.phones) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        N(at, {
          disabled: s.value,
          variant: "outline",
          onClick: b[1] || (b[1] = (U) => g("Address"))
        }, {
          default: re(() => {
            var U;
            return [
              z(f(e.t("نشانی‌ها", "Addresses")) + " (" + f(((U = e.customer.addresses) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? P("", !0) : (u(), me(Ll, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: b[2] || (b[2] = (U) => o.value = "")
      }, null, 8, ["message"])),
      N(Ll, {
        message: d.value,
        tone: "success",
        duration: 5e3,
        onDismiss: b[3] || (b[3] = (U) => d.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || r.value) ? (u(), me(Vl, {
        key: n.value,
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
          e.write ? (u(), me(at, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: b[4] || (b[4] = (U) => y())
          }, {
            default: re(() => [
              z(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : P("", !0)
        ]),
        actions: re(({ row: U }) => [
          v("div", Dm, [
            N(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (O) => y(U)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (O) => C(U, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : P("", !0),
      a.value ? (u(), me(Zs(r.value ? Kt : "div"), dl({ key: 2 }, r.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": b[18] || (b[18] = (U) => {
          a.value = null, o.value = "";
        })
      }), {
        default: re(() => [
          v("form", {
            onSubmit: b[17] || (b[17] = De((U) => C(a.value), ["prevent"]))
          }, [
            o.value ? (u(), me(L(xl), {
              key: 0,
              tone: "danger"
            }, {
              default: re(() => [
                z(f(o.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            v("div", qm, [
              r.value ? (u(), m(q, { key: 0 }, [
                N(_e, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": b[5] || (b[5] = (U) => a.value.number = U),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                N(_e, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": b[6] || (b[6] = (U) => a.value.type = U),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                N(fl, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": b[7] || (b[7] = (U) => a.value.isPrimary = U)
                }, {
                  default: re(() => [
                    z(f(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (u(), m(q, { key: 1 }, [
                N(_e, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": b[8] || (b[8] = (U) => a.value.title = U),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                N(Wt, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": b[9] || (b[9] = (U) => a.value.cityId = U),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                N(_e, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": b[10] || (b[10] = (U) => a.value.address = U),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                N(_e, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": b[11] || (b[11] = (U) => a.value.postalCode = U),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                N(_e, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": b[12] || (b[12] = (U) => a.value.latitude = U),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                N(_e, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": b[13] || (b[13] = (U) => a.value.longitude = U),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                N(fl, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": b[14] || (b[14] = (U) => a.value.isMain = U)
                }, {
                  default: re(() => [
                    z(f(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              N(_e, {
                modelValue: a.value.description,
                "onUpdate:modelValue": b[15] || (b[15] = (U) => a.value.description = U),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            N(at, {
              type: "submit",
              busy: s.value
            }, {
              default: re(() => [
                z(f(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            N(at, {
              variant: "outline",
              disabled: s.value,
              onClick: b[16] || (b[16] = (U) => {
                a.value = null, o.value = "";
              })
            }, {
              default: re(() => [
                z(f(e.t("انصراف", "Cancel")), 1)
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
}, Wm = ["disabled", "onClick", "aria-label"], Hm = ["aria-label", "disabled"], Km = {
  key: 2,
  role: "alert"
}, fi = {
  __name: "DropFile",
  props: /* @__PURE__ */ ft({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), n = T(), a = T(!1), i = T(""), s = document.documentElement.lang === "fa";
    function o(d) {
      if (i.value = "", t.max === 1 && (l.value = null), !(d != null && d.length)) return;
      if (t.max > 1) {
        const c = [...l.value || [], ...d];
        c.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : c.some((h) => !h.size || h.size > (t.limit || (h.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = c, n.value.value = "";
        return;
      }
      const r = d[0];
      d.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((c) => c.startsWith(".") ? r.name.toLowerCase().endsWith(c) : c === r.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : r.size > (t.limit || (r.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = r, n.value.value = "";
    }
    return (d, r) => {
      var c;
      return u(), m("div", {
        class: it(["drop-file", { over: a.value }]),
        onDragover: r[3] || (r[3] = De((h) => a.value = !e.disabled, ["prevent"])),
        onDragleave: r[4] || (r[4] = (h) => a.value = !1),
        onDrop: r[5] || (r[5] = De((h) => {
          a.value = !1, e.disabled || o(h.dataTransfer.files);
        }, ["prevent"]))
      }, [
        v("input", {
          hidden: "",
          ref_key: "input",
          ref: n,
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
          onClick: r[1] || (r[1] = (h) => n.value.click())
        }, [
          r[6] || (r[6] = wr('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          v("span", null, [
            v("strong", null, f(e.max === 1 && l.value ? l.value.name : e.label), 1),
            v("small", null, f(e.max === 1 && l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, Bm),
        e.max > 1 && ((c = l.value) != null && c.length) ? (u(), m("div", zm, [
          (u(!0), m(q, null, oe(l.value, (h, p) => (u(), m("button", {
            key: p,
            type: "button",
            disabled: e.disabled,
            onClick: (g) => l.value = l.value.filter((y, C) => C !== p),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, f(h.name), 1),
            N(We, { name: "trash" })
          ], 8, Wm))), 128))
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
        ], 8, Hm)) : P("", !0),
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
    const t = e, l = yt(e, "modelValue"), n = T(""), a = T("");
    Je(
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
    return (s, o) => (u(), m("div", Jm, [
      N(Ba, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": n.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => i(d, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (u(), m("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (d) => i(n.value, d.target.value))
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
}, ih = ["name", "required"], sh = ["value"], oh = ["name", "required"], uh = { value: !0 }, rh = { value: !1 }, dh = ["name", "minlength", "maxlength", "required"], ch = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], wa = {
  __name: "OpField",
  props: /* @__PURE__ */ ft(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var r, c;
    const t = e, l = new Set((c = (r = document.querySelector("#app")) == null ? void 0 : r.dataset.pages) == null ? void 0 : c.split(/\s+/)), n = te(() => {
      var C;
      if (i.value.type !== "string") return;
      const h = (C = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : C[1], p = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), g = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : p && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : p && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], y = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[g] || "inventory";
      return l.has(y) ? g : void 0;
    }), a = yt(e, "modelValue"), i = te(() => Mn(t.doc, t.schema) || {}), s = te(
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
        ((h = Mn(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, p) => {
      var y, C;
      const g = Ys("OpField", !0);
      return i.value.type === "array" ? (u(), m("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        v("legend", null, f(L(At)(e.field, e.t)), 1),
        (y = i.value.items) != null && y.enum ? (u(!0), m(q, { key: 0 }, oe(i.value.items.enum, (x) => {
          var b;
          return u(), m("label", {
            key: x,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (b = a.value) == null ? void 0 : b.includes(x),
              onChange: (U) => a.value = U.target.checked ? [...a.value || [], x] : a.value.filter((O) => O !== x)
            }, null, 40, Zm),
            z(f(x), 1)
          ]);
        }), 128)) : (u(), m(q, { key: 1 }, [
          (u(!0), m(q, null, oe(a.value, (x, b) => (u(), m("fieldset", {
            class: "nested-row",
            key: b
          }, [
            v("legend", null, f(e.t("ردیف", "Row")) + " " + f((b + 1).toLocaleString(e.t("fa", "en"))), 1),
            N(g, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[b],
              "onUpdate:modelValue": (U) => a.value[b] = U,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            v("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: (U) => a.value.splice(b, 1)
            }, f(e.t("حذف ردیف", "Remove row")), 9, _m)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: ((C = a.value) == null ? void 0 : C.length) >= i.value.maxItems,
            onClick: d
          }, f(e.t("افزودن ردیف", "Add row")), 9, eh)
        ], 64))
      ], 8, Qm)) : i.value.properties ? (u(), m("fieldset", th, [
        v("legend", null, f(L(At)(e.field, e.t)), 1),
        a.value ? (u(), m("div", lh, [
          (u(!0), m(q, null, oe(i.value.properties, (x, b) => {
            var U;
            return u(), me(g, {
              key: b,
              field: b,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: x,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (U = i.value.required) == null ? void 0 : U.includes(b),
              modelValue: a.value[b],
              "onUpdate:modelValue": (O) => a.value[b] = O
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (u(), m("button", {
          key: 0,
          type: "button",
          onClick: p[0] || (p[0] = (x) => a.value = {})
        }, f(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && L(l).has("customers") && e.customer !== void 0 ? (u(), me(Eo, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": p[1] || (p[1] = (x) => a.value = x),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : n.value ? (u(), me(Pa, {
        field: e.field,
        key: n.value,
        kind: n.value,
        label: L(At)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": p[2] || (p[2] = (x) => a.value = x)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (u(), me(Ym, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": p[3] || (p[3] = (x) => a.value = x),
        field: e.field,
        label: L(At)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (u(), m("label", ah, [
        v("span", null, [
          z(f(L(At)(e.field, e.t)), 1),
          e.required ? (u(), m("b", nh, " *")) : P("", !0)
        ]),
        s.value ? (u(), me(Ze, { key: 0 }, {
          default: re(() => [
            ke(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[4] || (p[4] = (x) => a.value = x),
              required: e.required
            }, [
              p[8] || (p[8] = v("option", { value: "" }, "—", -1)),
              (u(!0), m(q, null, oe(s.value, (x) => (u(), m("option", { value: x }, f(e.t(o[x] || x, x)), 9, sh))), 256))
            ], 8, ih), [
              [nt, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (u(), me(Ze, { key: 1 }, {
          default: re(() => [
            ke(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[5] || (p[5] = (x) => a.value = x),
              required: e.required
            }, [
              p[9] || (p[9] = v("option", { value: "" }, "—", -1)),
              v("option", uh, f(e.t("بله", "Yes")), 1),
              v("option", rh, f(e.t("خیر", "No")), 1)
            ], 8, oh), [
              [nt, a.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? ke((u(), m("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": p[6] || (p[6] = (x) => a.value = x),
          required: e.required
        }, null, 8, dh)), [
          [He, a.value]
        ]) : ke((u(), m("input", {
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
          "onUpdate:modelValue": p[7] || (p[7] = (x) => a.value = x)
        }, null, 8, ch)), [
          [Vo, a.value]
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
}, mh = { class: "op-actions" }, hh = ["disabled"], ph = { class: "op-fields" }, yh = ["disabled"], gh = ["required"], bh = ["value"], kh = ["disabled"], wh = { key: 2 }, Ch = { key: 3 }, $h = ["onClick"], Sh = ["disabled", "onClick"], xh = { key: 4 }, Vh = { class: "op-actions" }, Ih = ["onClick"], Ph = { key: 5 }, Th = { class: "op-actions" }, as = "/admin/api/team", Uh = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = T(), l = T(), n = T(), a = T(""), i = T(""), s = T(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await Ge(as, "post", h), l.value = n.value = null, a.value = "", t.value = await Ge(as);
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
    async function r(h) {
      await Jt(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: h, remove: !0 });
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
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, [
              N(We, {
                name: "plus",
                size: 16
              }),
              z(f(e.t("نقش جدید", "New role")), 1)
            ]),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: p[1] || (p[1] = (y) => d({ email: "", roleId: "", active: !0 }))
            }, [
              N(We, {
                name: "plus",
                size: 16
              }),
              z(f(e.t("همکار جدید", "Add staff")), 1)
            ], 8, hh)
          ]),
          l.value ? (u(), m("form", {
            key: 0,
            onSubmit: p[5] || (p[5] = De((y) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              z(f(e.t("نام نقش", "Role name")), 1),
              ke(v("input", {
                required: "",
                "onUpdate:modelValue": p[2] || (p[2] = (y) => l.value.name = y),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  He,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", ph, [
              (u(!0), m(q, null, oe(t.value.available, (y) => (u(), me(fl, {
                class: "check",
                key: y,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": p[3] || (p[3] = (C) => l.value.scopes = C),
                value: y
              }, {
                default: re(() => [
                  z(f(e.t(
                    (y.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[y.split(".")[0]] || y),
                    y
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (u(!0), m(q, null, oe(l.value.scopes.filter((y) => !t.value.available.includes(y)), (y) => (u(), m("small", null, f(y) + " · " + f(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              N(We, {
                name: "badge-check",
                size: 16
              }),
              z(f(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, yh),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[4] || (p[4] = (y) => l.value = null)
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          n.value ? (u(), m("form", {
            key: 1,
            onSubmit: p[11] || (p[11] = De((y) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            v("label", null, [
              z(f(e.t("ایمیل همکار", "Staff email")), 1),
              ke(v("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": p[6] || (p[6] = (y) => n.value.email = y)
              }, null, 512), [
                [
                  He,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("label", null, [
              z(f(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              ke(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": p[7] || (p[7] = (y) => a.value = y)
              }, null, 8, gh), [
                [He, a.value]
              ])
            ]),
            v("label", null, [
              z(f(e.t("نقش", "Role")), 1),
              N(Ze, null, {
                default: re(() => [
                  ke(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": p[8] || (p[8] = (y) => n.value.roleId = y),
                    required: ""
                  }, [
                    p[12] || (p[12] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, oe(t.value.roles, (y) => (u(), m("option", {
                      value: y.id
                    }, f(y.name), 9, bh))), 256))
                  ], 512), [
                    [nt, n.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            N(fl, {
              kind: "switch",
              modelValue: n.value.active,
              "onUpdate:modelValue": p[9] || (p[9] = (y) => n.value.active = y)
            }, {
              default: re(() => [
                z(f(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, [
              N(We, {
                name: "badge-check",
                size: 16
              }),
              z(f(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, kh),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[10] || (p[10] = (y) => {
                n.value = null, a.value = "";
              })
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          !t.value.roles.length && !l.value ? (u(), m("p", wh, f(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : P("", !0),
          t.value.roles.length ? (u(), m("h3", Ch, f(e.t("نقش‌ها", "Roles")), 1)) : P("", !0),
          (u(!0), m(q, null, oe(t.value.roles, (y) => (u(), m("div", {
            key: y.id,
            class: "op-actions"
          }, [
            v("strong", null, f(y.name), 1),
            v("button", {
              class: "link",
              onClick: (C) => {
                l.value = { ...y, scopes: [...y.scopes] }, n.value = null, a.value = "";
              }
            }, [
              N(We, {
                name: "pencil",
                size: 16
              }),
              z(f(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, $h),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((C) => C.roleId === y.id),
              onClick: (C) => r(y)
            }, [
              N(We, {
                name: "trash",
                size: 16
              }),
              z(f(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Sh)
          ]))), 128)),
          t.value.members.length ? (u(), m("h3", xh, f(e.t("همکاران", "Staff")), 1)) : P("", !0),
          (u(!0), m(q, null, oe(t.value.members, (y) => {
            var C;
            return u(), m("div", Vh, [
              v("bdi", null, f(y.email), 1),
              z(f((C = t.value.roles.find((x) => x.id === y.roleId)) == null ? void 0 : C.name) + " · " + f(y.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (x) => d(y)
              }, [
                N(We, {
                  name: "pencil",
                  size: 16
                }),
                z(f(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, Ih)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (u(), m("details", Ph, [
            v("summary", null, f(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (u(!0), m(q, null, oe(t.value.events, (y) => {
              var C;
              return u(), m("div", Th, [
                v("time", null, f(new Date(y.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, f(y.actor === "owner" ? e.t("مالک", "Owner") : ((C = t.value.members.find((x) => x.id === y.actor)) == null ? void 0 : C.email) || y.actor), 1),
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
}, Nh = ["disabled", "aria-label"], jh = { value: "" }, Dh = { value: "wallet" }, qh = { value: "checkout" }, Lh = {
  key: 1,
  class: "resource-bar"
}, Fh = ["value", "disabled", "aria-label"], Bh = ["value"], zh = { class: "op-actions" }, Wh = ["aria-expanded"], Hh = ["disabled"], Kh = { class: "op-actions" }, Jh = ["data-method"], Gh = { class: "action-heading" }, Xh = { key: 0 }, Yh = ["value", "disabled"], Qh = ["value"], Zh = ["disabled"], _h = {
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
}, pp = ["data-action", "disabled", "onClick"], wn = "/v1/api/Receipt/BasedOnInvoice", yp = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var tt;
    const t = e, l = t.t, n = Tl(), a = Tl([]), i = T(""), s = T({}), o = T({}), d = Tl(), r = Tl(), c = T(!1), h = T(""), p = T(""), g = T(!1), y = T(), C = T(), x = T(), b = document.querySelector("#app").dataset.grants.split(" "), U = b.includes("owner"), O = U || b.includes(t.module + ".write"), k = te(() => a.value.find((E) => E.key === i.value)), D = new Set((tt = document.querySelector("#app").dataset.pages) == null ? void 0 : tt.split(/\s+/)), M = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.path) === "/v1/api/Order/WalletTopUps";
    }), W = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.key) === "post /v1/api/Invoice" && D.has("customers") && D.has("inventory");
    }), F = T(!1), ue = T(!1), de = te(() => a.value.find((E) => E.path === t.home && E.method === "get") || a.value.find((E) => E.method === "get")), be = te(() => a.value.filter((E) => E.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(E.path))), K = te(() => a.value.filter((E) => E.method === "get" && (t.module === "referral" ? E.path.endsWith("/search") : E.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(E.resource)))), se = te(() => K.value.includes(k.value)), le = T(), G = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.path) === "/v1/api/Receipt" && k.value.method === "post";
    }), ie = te(() => {
      var E, B;
      return ((E = k.value) == null ? void 0 : E.path) === wn && ((B = le.value) == null ? void 0 : B.id);
    }), J = te(() => {
      var E, B;
      return Number(((E = o.value) == null ? void 0 : E.discount) || 0) + (((B = o.value) == null ? void 0 : B.drafts) || []).reduce((pe, Re) => pe + Number(Re.amount || 0), 0);
    }), S = te(() => {
      var E;
      return (ie.value || G.value) && (!((E = o.value.drafts) != null && E.length) || o.value.drafts.some((B) => {
        var pe, Re;
        return !((pe = B.number) != null && pe.trim()) || !((Re = B.bankAccountId) != null && Re.trim()) || !B.date || !(B.amount > 0);
      }) || !o.value.date || ie.value && J.value !== Number(le.value.netPrice) || G.value && !o.value.customerId && !o.value.phoneNumber);
    }), I = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function $(E) {
      var Re, Se;
      const B = (Re = k.value) == null ? void 0 : Re.path;
      if (!B || k.value.method !== "get") return;
      const pe = ((Se = I[B]) == null ? void 0 : Se[E]) || (se.value && B.endsWith("/Paged") ? B.replace("/Paged", E === "put" ? "/{id}" : "") : null);
      return a.value.find((dt) => dt.method === E && dt.path === pe);
    }
    const w = te(() => $("put")), Z = te(() => $("post"));
    function Le(E) {
      const B = K.value.find((pe) => pe.key === E);
      !B || c.value || (F.value = !1, Oe.value = void 0, Ee(B), H());
    }
    function Ue(E, B) {
      Te();
      const pe = Object.values(E.schema.properties || {});
      ue.value = E.method !== "get" && !E.binary && E.schema.type !== "array" && pe.length + E.params.length <= 5 && !pe.some((Re) => Re.$ref || ["object", "array"].includes(Re.type)), Ee(E, B);
    }
    const Oe = T();
    function Te() {
      var E;
      j.value && ((E = k.value) == null ? void 0 : E.method) === "get" && (Oe.value = { key: i.value, params: { ...s.value } });
    }
    async function Fe() {
      const E = Me.value;
      try {
        const B = await Ge("/v1/api/Customer/" + encodeURIComponent(E.id));
        if (Me.value !== E) return;
        r.value ? r.value = B : d.value = B;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function Ke() {
      if (c.value) return;
      ue.value = F.value = !1;
      const E = Oe.value;
      Oe.value = void 0, E ? (Ee(a.value.find((B) => B.key === E.key)), s.value = E.params, H()) : de.value && (Ee(de.value), H());
    }
    const he = te(() => {
      var Se, dt;
      const E = Me.value;
      if (!E) return [];
      const B = E.orderId || (t.module === "order" ? E.id : null), pe = E.invoiceId || (t.module === "invoice" ? E.id : null), Re = E.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          B,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          Re,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          pe,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          B,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((dt = (Se = k.value) == null ? void 0 : Se.resource) != null && dt.endsWith("Customer")) ? E.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([ct, , , Be]) => Be && ct !== t.anchor && document.getElementById(ct));
    });
    let Q;
    function ne([E, B, pe, Re]) {
      const Se = document.getElementById(E);
      Se && (location.hash && (location.hash = E), Se.dispatchEvent(
        new CustomEvent("record", { detail: { path: B, key: pe, value: Re } })
      ), Se.scrollIntoView({ block: "start" }));
    }
    function V() {
      if (!Q || c.value) return;
      const { path: E, key: B, value: pe } = Q;
      Q = null;
      const Re = a.value.find((Se) => Se.method === "get" && Se.path === E);
      Re && (Ee(Re), s.value[B] = pe, H());
    }
    function A(E) {
      c.value || (Q = E.detail, x.value.open ? V() : x.value.open = !0);
    }
    Tt(() => x.value.addEventListener("record", A)), Gt(() => {
      Q = null;
    });
    const j = te(() => {
      const E = d.value;
      return Array.isArray(E) ? E : Array.isArray(E == null ? void 0 : E.items) && !E.id && !E.ticket ? E.items : Array.isArray(E == null ? void 0 : E.keys) ? E.keys : null;
    }), ee = T({}), Y = te(
      () => {
        var E;
        return ((E = j.value) == null ? void 0 : E.map((B, pe) => ({
          ...B,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((Re) => {
            var Se, dt;
            return ((Se = B[Re]) == null ? void 0 : Se.title) || ((dt = B[Re]) == null ? void 0 : dt.name);
          }).map((Re) => [Re, B[Re].title || B[Re].name])),
          ...t.module === "referral" && B.typeId ? { referralType: ee.value[B.typeId] || "—" } : {},
          _idx: pe
        }))) || [];
      }
    ), _ = te(() => {
      const E = Array.from(new Set(Y.value.flatMap((pe) => Object.keys(pe)))).filter(
        (pe) => pe !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(pe) || pe === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(pe)) && Y.value.some((Re) => Re[pe] != null && typeof Re[pe] != "object")
      ), B = [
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
      return [...new Set(B.concat(E))].filter((pe) => E.includes(pe)).map((pe) => {
        var Re;
        return {
          key: pe,
          label: At(pe, l),
          width: 150,
          type: typeof ((Re = Y.value.find((Se) => Se[pe] != null)) == null ? void 0 : Re[pe]) == "number" ? "number" : "text",
          format: (Se) => Se == null || Se === "" ? "—" : t.module === "licensing" && pe === "status" ? l({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[Se] || Se, Se) : t.module === "payment" && pe === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[Se] || Se : t.module === "payment" && pe === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][Se] || Se : pe === "customerType" && [1, 2].includes(Number(Se)) ? Number(Se) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof Se == "boolean" ? Se ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(pe) && typeof Se == "string" && Number.isFinite(Date.parse(Se)) ? new Date(Se).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && pe === "status" && ["settled", "accrued", "cancelled"].includes(Se) ? l({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[Se], Se) : t.module === "referral" && pe === "status" && [1, 2].includes(Se) ? Se === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : Se
        };
      });
    }), fe = te(() => {
      var E, B, pe;
      return ((pe = (B = (E = n.value) == null ? void 0 : E.servers) == null ? void 0 : B[0]) == null ? void 0 : pe.url) || "";
    }), ve = te(
      () => a.value.filter(
        (E) => {
          var B, pe, Re, Se, dt, ct, Be, qe, rt, Nt;
          return E.path === wn && ((B = k.value) == null ? void 0 : B.resource) === "Invoice" && k.value.method === "get" && ((pe = Me.value) == null ? void 0 : pe.id) && !Me.value.isPaid && Me.value.netPrice > 0 || E.resource === ((Re = k.value) == null ? void 0 : Re.resource) && E !== k.value && (E.path.includes("{") || E.params.some((Ce) => Ce.name === "id") || ((Se = E.schema.properties) == null ? void 0 : Se.id) || ((dt = E.schema.properties) == null ? void 0 : dt.paymentId)) && !(t.module === "order" && E.path.endsWith((ct = Me.value) != null && ct.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Be = Me.value) == null ? void 0 : Be.status) === "Revoked" && E.method !== "get") && !(t.module === "licensing" && (E.path.endsWith("/resume") && ((qe = Me.value) == null ? void 0 : qe.status) !== "Suspended" || E.path.endsWith("/suspend") && ((rt = Me.value) == null ? void 0 : rt.status) !== "Active")) && !(E.path.startsWith("/attributions/") && ((Nt = Me.value) == null ? void 0 : Nt.status) !== "accrued") && !E.path.endsWith("/upload") && !E.path.endsWith("/download");
        }
      )
    ), ce = T(!1), ae = T({}), Ie = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.method) === "get" ? k.value.params.filter((B) => B.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(B.name)) : [];
    }), ge = te(() => Ie.value.filter((E) => s.value[E.name] != null && s.value[E.name] !== ""));
    function we(E = !1) {
      const B = { ...s.value };
      for (const { name: pe } of Ie.value) B[pe] = E ? void 0 : ae.value[pe];
      Ae.value && (B.pageNumber = 1), s.value = B, ce.value = !1, H();
    }
    const $e = te(() => Number(s.value.pageNumber) || 1), Ae = te(
      () => {
        var E;
        return (E = k.value) == null ? void 0 : E.params.some((B) => B.name === "pageNumber");
      }
    ), ze = te(
      () => {
        var E, B, pe;
        return ((E = d.value) == null ? void 0 : E.hasNext) ?? (((B = d.value) == null ? void 0 : B.totalCount) != null ? $e.value * (d.value.pageSize || s.value.pageSize || 20) < d.value.totalCount : ((pe = j.value) == null ? void 0 : pe.length) >= (s.value.pageSize || 20));
      }
    );
    function Ee(E, B) {
      var pe, Re, Se, dt, ct;
      if (E) {
        le.value = B, i.value = E.key, s.value = t.module === "payment" && E === de.value ? { purpose: "" } : {}, o.value = E.schema.type === "array" ? [] : {}, d.value = r.value = C.value = y.value = void 0, h.value = p.value = "";
        for (const Be of E.params) {
          const qe = (B == null ? void 0 : B[Be.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Be.name];
          qe != null && (s.value[Be.name] = qe);
        }
        if (G.value) {
          const Be = /* @__PURE__ */ new Date(), qe = new Date(Be.getTime() - Be.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: qe, idempotencyKey: crypto.randomUUID(), drafts: [{ date: qe }] };
        }
        if ((pe = E.schema.properties) != null && pe.tenantId && (o.value.tenantId = "local"), B) {
          if (E.method === "put" && !E.path.endsWith("/Status") || E.path === "/licenses/amend")
            for (const Be in E.schema.properties)
              B[Be] != null && (o.value[Be] = JSON.parse(JSON.stringify(B[Be])));
          if (E.method === "put") for (const Be of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (Re = E.schema.properties) != null && Re[Be + "Id"] && ((Se = B[Be]) != null && Se.id) && (o.value[Be + "Id"] = B[Be].id);
          if ((dt = E.schema.properties) != null && dt.id && (o.value.id = B.id), E.path === wn) {
            const Be = /* @__PURE__ */ new Date(), qe = new Date(Be.getTime() - Be.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: B.id, date: qe, discount: 0, drafts: [{ date: qe, amount: B.netPrice }] };
          }
          (ct = E.schema.properties) != null && ct.paymentId && (o.value.paymentId = B.id), E.path === "/tickets/reply" && (C.value = B.id), E.method === "get" && E.params.every((Be) => !Be.required || s.value[Be.name]) && H(), x.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function st(E) {
      if (g.value = E.target.open, !g.value) {
        Oe.value = void 0, ue.value = F.value = !1, r.value = d.value = void 0, y.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!n.value)
        try {
          n.value = await Ge("/admin/docs/" + t.module + "/openapi.json"), a.value = dd(n.value, t.module, l, O, U, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (Q) {
        V();
        return;
      }
      const B = a.value.find((pe) => pe.path === t.home && pe.method === "get") || a.value.find((pe) => pe.method === "get");
      Ee(B), B && await H();
    }
    function X(E) {
      let B = E.path;
      const pe = new URLSearchParams();
      for (const Re of E.params) {
        const Se = s.value[Re.name];
        if (Re.in === "path") {
          if (!Se || [".", ".."].includes(Se) || /[/?#\\]/.test(Se))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          B = B.replace("{" + Re.name + "}", encodeURIComponent(Se));
        } else Se != null && Se !== "" && pe.set(Re.name, Se);
      }
      return E.path === "/tickets/search" && pe.set("preview", "1"), fe.value + B + (pe.size ? "?" + pe : "");
    }
    async function H() {
      var B, pe, Re, Se, dt;
      if (c.value) return;
      const E = k.value;
      if (!S.value) {
        if (E.binary && !y.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(E.method !== "get" && !await Jt(
          [
            E.title,
            M.value ? o.value.phoneNumber : ((B = le.value) == null ? void 0 : B.serialNumber) || ((pe = le.value) == null ? void 0 : pe.number) || ((Re = le.value) == null ? void 0 : Re.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            E.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            E.path.startsWith("/attributions/") && le.value ? l("کمیسیون", "Commission") + " " + Number(le.value.commission).toLocaleString(l("fa", "en")) + " " + (o.value.settlementRef || "") : "",
            G.value ? J.value.toLocaleString(l("fa", "en")) : "",
            ie.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          E.method === "delete"
        ))) {
          c.value = !0, h.value = p.value = "", d.value = r.value = void 0;
          try {
            let ct = Fa(o.value);
            E.binary && (ct = y.value), E.path === "/tickets/reply" && ((Se = y.value) != null && Se.length) && (ct.attachments = await Jf(fe.value, ct.id, y.value));
            const Be = await Ge(
              X(E),
              E.method,
              E.method === "get" ? void 0 : ct
            );
            if (!g.value) return;
            if (d.value = Be, t.module === "referral" && E.path === "/referrers/search" && Ge(fe.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((qe) => {
              ee.value = Object.fromEntries(((qe == null ? void 0 : qe.items) || []).map((rt) => [rt.id, rt.name]));
            }).catch(() => {
            }), E.method !== "get")
              if (ue.value = !1, p.value = l("عملیات انجام شد.", "Saved."), Oe.value && a.value.some((qe) => qe.key === Oe.value.key && (K.value.includes(qe) || I[qe.path]) && qe.resource === E.resource) && ["put", "post"].includes(E.method)) {
                const qe = Oe.value;
                Oe.value = void 0, F.value = !1, Ee(a.value.find((rt) => rt.key === qe.key)), s.value = qe.params, d.value = await Ge(X(k.value)), p.value = l("تغییر ثبت شد.", "Saved.");
              } else if (G.value) {
                Ee(de.value);
                try {
                  d.value = await Ge(X(de.value)), p.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (ie.value) {
                const qe = le.value.id, rt = a.value.find((Nt) => Nt.method === "get" && Nt.path === "/v1/api/Invoice/{id}");
                if (rt) {
                  Ee(rt), s.value.id = qe;
                  try {
                    d.value = await Ge(X(rt)), p.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((dt = le.value) != null && dt.id && (t.module === "order" && E.path.startsWith("/v1/api/Order/{id}") && E.method !== "delete" || t.module === "licensing" && E.path.startsWith("/licenses/"))) {
                const qe = le.value.id, rt = a.value.find((Nt) => Nt.method === "get" && Nt.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (rt) {
                  Ee(rt), s.value.id = qe;
                  try {
                    d.value = await Ge(X(rt)), p.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(E.path) || M.value) && (Be != null && Be.id)) {
                const qe = a.value.find((rt) => rt.method === "get" && rt.path === (M.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (qe) {
                  Ee(qe), s.value.id = Be.id;
                  try {
                    d.value = await Ge(X(qe));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else E.path === "/tickets/reply" ? (Ee(a.value.find((qe) => qe.path === "/tickets/find")), s.value.id = ct.id, d.value = await Ge(X(k.value))) : Be || (Ee(
                a.value.find((qe) => qe.path === t.home && qe.method === "get") || a.value.find((qe) => qe.method === "get")
              ), d.value = await Ge(X(k.value)), p.value = l("تغییر ثبت شد.", "Saved."));
          } catch (ct) {
            h.value = {
              401: l("دوباره وارد شوید.", "Please sign in again."),
              403: l("اجازه این عملیات را ندارید.", "Access denied."),
              404: l("موردی پیدا نشد.", "Not found."),
              409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[ct.status] || ct.message || l("درخواست انجام نشد.", "Request failed.");
          } finally {
            c.value = !1;
          }
        }
      }
    }
    function R(E) {
      s.value.pageNumber = $e.value + E, H();
    }
    function Ve(E) {
      Te(), r.value = j.value[E._idx];
      const B = ve.value.find(
        (pe) => pe.method === "get" && (pe.path.endsWith("/{id}") || pe.path.endsWith("/find"))
      );
      B && r.value.id && Ee(B, r.value);
    }
    const ut = te(() => k.value && (k.value !== de.value && !se.value || !!r.value)), Me = te(
      () => {
        var E, B, pe;
        return r.value || ((E = d.value) == null ? void 0 : E.ticket) || ((B = d.value) != null && B.id || (pe = d.value) != null && pe.code ? d.value : null);
      }
    );
    return (E, B) => {
      var pe, Re, Se, dt, ct, Be, qe, rt, Nt;
      return u(), m("details", {
        ref_key: "root",
        ref: x,
        class: "op",
        id: e.anchor,
        onToggle: De(st, ["self"])
      }, [
        v("summary", null, [
          z(f(e.title) + " ", 1),
          L(O) ? P("", !0) : (u(), m("small", Eh, f(L(l)("فقط خواندن", "Read only")), 1)),
          ut.value ? (u(), me(at, {
            key: 1,
            class: "return-list",
            "icon-label": L(l)("بازگشت به فهرست", "Back to list"),
            disabled: c.value,
            onClick: De(Ke, ["stop", "prevent"])
          }, {
            default: re(() => [
              N(We, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : P("", !0)
        ]),
        g.value ? (u(), m(q, { key: 0 }, [
          e.module === "identity" ? (u(), me(Uh, {
            key: 0,
            t: L(l)
          }, null, 8, ["t"])) : P("", !0),
          N(Ll, {
            message: h.value,
            tone: "danger",
            onDismiss: B[0] || (B[0] = (Ce) => h.value = "")
          }, null, 8, ["message"]),
          N(Ll, {
            message: p.value,
            tone: "success",
            duration: 5e3,
            onDismiss: B[1] || (B[1] = (Ce) => p.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && k.value === de.value && !F.value ? (u(), m("div", Oh, [
            v("span", null, f(L(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + f(((pe = d.value) == null ? void 0 : pe.activeSessions) ?? "–"), 1),
            L(O) && ((Re = d.value) == null ? void 0 : Re.activeSessions) > 1 ? (u(), m("button", {
              key: 0,
              onClick: B[2] || (B[2] = (Ce) => Ue(a.value.find((je) => je.path === "/admin/api/sessions/others")))
            }, [
              N(We, { name: "log-out" }),
              z(f(L(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : P("", !0)
          ])) : P("", !0),
          k.value ? (u(), m(q, { key: 2 }, [
            v("div", Rh, [
              e.module === "payment" && k.value === de.value && !r.value ? (u(), m("div", Mh, [
                N(Ze, null, {
                  default: re(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": B[3] || (B[3] = (Ce) => s.value.purpose = Ce),
                      disabled: c.value,
                      "aria-label": L(l)("نوع پرداخت", "Payment purpose"),
                      onChange: B[4] || (B[4] = (Ce) => R(1 - $e.value))
                    }, [
                      v("option", jh, f(L(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                      v("option", Dh, f(L(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                      v("option", qh, f(L(l)("خرید", "Checkout")), 1)
                    ], 40, Nh), [
                      [nt, s.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              se.value && !r.value ? (u(), m("div", Lh, [
                N(Ze, null, {
                  default: re(() => [
                    v("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: c.value,
                      "aria-label": L(l)("نوع فهرست", "List type"),
                      onChange: B[5] || (B[5] = (Ce) => Le(Ce.target.value))
                    }, [
                      (u(!0), m(q, null, oe(K.value, (Ce) => (u(), m("option", {
                        key: Ce.key,
                        value: Ce.key
                      }, f(Ce.title), 9, Bh))), 128))
                    ], 40, Fh)
                  ]),
                  _: 1
                }),
                Z.value && !be.value.includes(Z.value) ? (u(), me(at, {
                  key: 0,
                  class: "add-action",
                  disabled: c.value,
                  onClick: B[6] || (B[6] = (Ce) => Ue(Z.value))
                }, {
                  default: re(() => [
                    N(We, { name: "plus" }),
                    z(f(Z.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : P("", !0)
              ])) : P("", !0),
              v("div", zh, [
                ut.value ? P("", !0) : (u(), m(q, { key: 0 }, [
                  (u(!0), m(q, null, oe(se.value && k.value !== de.value ? be.value.filter((Ce) => Ce === Z.value) : be.value, (Ce) => (u(), me(at, {
                    class: "add-action",
                    key: Ce.key,
                    disabled: c.value,
                    onClick: (je) => Ue(Ce)
                  }, {
                    default: re(() => [
                      N(We, {
                        name: "plus",
                        size: 16
                      }),
                      z(f(Ce.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]))), 128)),
                  v("button", {
                    type: "button",
                    class: "link advanced",
                    "aria-expanded": F.value,
                    onClick: B[7] || (B[7] = (Ce) => F.value = !F.value)
                  }, f(L(l)("عملیات پیشرفته", "Advanced actions")), 9, Wh)
                ], 64))
              ]),
              !ut.value && !F.value && Ie.value.length ? (u(), m("button", {
                key: 2,
                class: "server-filter",
                disabled: c.value,
                onClick: B[8] || (B[8] = (Ce) => {
                  ae.value = { ...s.value }, ce.value = !0;
                })
              }, [
                N(We, { name: "funnel" }),
                z(f(L(l)("فیلتر", "Filter")) + " " + f(ge.value.length || ""), 1)
              ], 8, Hh)) : P("", !0)
            ]),
            ce.value ? (u(), me(Kt, {
              key: 0,
              modelValue: ce.value,
              "onUpdate:modelValue": B[11] || (B[11] = (Ce) => ce.value = Ce),
              drawer: "",
              title: L(l)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: re(() => [
                v("form", {
                  class: "server-query",
                  onSubmit: B[10] || (B[10] = De((Ce) => we(), ["prevent"]))
                }, [
                  (u(!0), m(q, null, oe(Ie.value, (Ce) => (u(), me(wa, {
                    key: Ce.name,
                    schema: Ce.schema,
                    doc: n.value,
                    field: Ce.name,
                    modelValue: ae.value[Ce.name],
                    "onUpdate:modelValue": (je) => ae.value[Ce.name] = je,
                    path: k.value.path,
                    t: L(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  v("div", Kh, [
                    N(at, { type: "submit" }, {
                      default: re(() => [
                        z(f(L(l)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    v("button", {
                      type: "button",
                      class: "link",
                      onClick: B[9] || (B[9] = (Ce) => we(!0))
                    }, f(L(l)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : P("", !0),
            (u(), me(Zs(ue.value ? Kt : "div"), dl(ue.value ? { modelValue: !0, title: k.value.title } : {}, {
              "onUpdate:modelValue": B[17] || (B[17] = (Ce) => {
                Ce || Ke();
              })
            }), {
              default: re(() => {
                var Ce;
                return [
                  ue.value && h.value ? (u(), me(L(xl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: re(() => [
                      z(f(h.value), 1)
                    ]),
                    _: 1
                  })) : P("", !0),
                  ke(v("form", {
                    class: "action-form",
                    "data-method": k.value.method,
                    onSubmit: De(H, ["prevent"])
                  }, [
                    v("div", Gh, [
                      v("strong", null, [
                        z(f(k.value.title) + " ", 1),
                        le.value ? (u(), m("bdi", Xh, f(le.value.serialNumber || le.value.number || le.value.code || le.value.title || le.value.name), 1)) : P("", !0)
                      ]),
                      v("span", null, f(k.value.method === "get" ? L(l)("مشاهده", "Read") : k.value.method === "delete" ? L(l)("حذف", "Delete") : k.value.method === "post" ? L(l)("ثبت یا اجرا", "Submit") : L(l)("ویرایش", "Edit")), 1)
                    ]),
                    ke(v("label", null, [
                      z(f(L(l)("عملیات", "Action")), 1),
                      N(Ze, null, {
                        default: re(() => [
                          v("select", {
                            value: i.value,
                            disabled: c.value,
                            onChange: B[12] || (B[12] = (je) => Ee(a.value.find((gt) => gt.key === je.target.value)))
                          }, [
                            (u(!0), m(q, null, oe(a.value, (je) => (u(), m("option", {
                              key: je.key,
                              value: je.key
                            }, f(je.title), 9, Qh))), 128))
                          ], 40, Yh)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [$l, F.value || !ue.value && !j.value && k.value === de.value]
                    ]),
                    (u(), m("fieldset", {
                      key: i.value,
                      disabled: c.value,
                      class: "op-fields"
                    }, [
                      (u(!0), m(q, null, oe(k.value.params.filter((je) => !(le.value && je.in === "path") && (!Ae.value || !["pageNumber", "pageSize"].includes(je.name))), (je) => (u(), me(wa, {
                        key: je.name,
                        schema: je.schema,
                        doc: n.value,
                        field: je.name,
                        modelValue: s.value[je.name],
                        "onUpdate:modelValue": (gt) => s.value[je.name] = gt,
                        required: je.required,
                        path: k.value.path,
                        t: L(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      G.value ? (u(), m("p", _h, f(L(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + f(J.value.toLocaleString(L(l)("fa", "en"))), 1)) : P("", !0),
                      ie.value ? (u(), m("p", ep, [
                        z(f(L(l)("مبلغ فاکتور", "Invoice total")) + " " + f(Number(le.value.netPrice).toLocaleString(L(l)("fa", "en"))) + " · " + f(L(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + f(J.value.toLocaleString(L(l)("fa", "en"))) + " ", 1),
                        S.value ? (u(), m("span", tp, f(L(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : P("", !0)
                      ])) : P("", !0),
                      M.value ? (u(), me(ev, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": B[13] || (B[13] = (je) => o.value = je),
                        t: L(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      W.value ? (u(), me(hv, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": B[14] || (B[14] = (je) => o.value = je),
                        t: L(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      (u(!0), m(q, null, oe(W.value || M.value ? {} : ie.value ? Object.fromEntries(Object.entries(k.value.schema.properties).filter(([je]) => ["drafts", "date", "description", "discount"].includes(je))) : k.value.schema.properties, (je, gt) => {
                        var pi;
                        return ke((u(), me(wa, {
                          key: "b" + gt,
                          schema: je,
                          doc: n.value,
                          field: gt,
                          customer: k.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[gt],
                          "onUpdate:modelValue": (jo) => o.value[gt] = jo,
                          required: (pi = k.value.schema.required) == null ? void 0 : pi.includes(gt),
                          path: k.value.path,
                          t: L(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [$l, !(G.value && ["idempotencyKey", "invoiceId"].includes(gt)) && !(le.value && gt === "id" && ["licensing", "referral"].includes(e.module)) && !(Oe.value && k.value.method === "put" && (e.module === "referral" && gt === "id" || e.module === "discount" && gt === "code")) && (k.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(gt))]
                        ]);
                      }), 128)),
                      k.value.schema.type === "array" ? (u(), me(wa, {
                        key: 4,
                        schema: k.value.schema,
                        doc: n.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": B[15] || (B[15] = (je) => o.value = je),
                        path: k.value.path,
                        t: L(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : P("", !0),
                      k.value.binary || k.value.path === "/tickets/reply" ? (u(), me(fi, {
                        key: 5,
                        modelValue: y.value,
                        "onUpdate:modelValue": B[16] || (B[16] = (je) => y.value = je),
                        max: k.value.path === "/tickets/reply" ? 5 : 1,
                        limit: k.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: L(l)("پیوست خصوصی", "Private attachment"),
                        disabled: c.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : P("", !0)
                    ], 8, Zh)),
                    k.value.method !== "get" ? (u(), m("small", lp, f(L(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : P("", !0),
                    N(at, {
                      disabled: S.value || (M.value ? !o.value.userId : W.value && (!((Ce = o.value.items) != null && Ce.length) || o.value.items.some((je) => je.netPrice < 0 || !je.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: k.value.method === "delete" ? "danger" : "primary",
                      busy: c.value
                    }, {
                      default: re(() => [
                        z(f(c.value ? L(l)("در حال اجرا…", "Working…") : k.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, Jh), [
                    [$l, F.value || e.module !== "identity" && (k.value.method !== "get" || !Me.value) && (k.value !== de.value && !se.value || !j.value && !c.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && k.value === de.value && j.value && !F.value ? (u(), me(Am, {
              key: 1,
              initial: d.value,
              base: fe.value,
              t: L(l),
              write: L(O)
            }, null, 8, ["initial", "base", "t", "write"])) : j.value && !r.value ? (u(), m(q, { key: 2 }, [
              Ae.value && j.value.length ? (u(), m("small", ap, f(L(l)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : P("", !0),
              _.value.length ? (u(), me(Vl, {
                key: i.value + $e.value,
                title: e.title,
                columns: _.value,
                rows: Y.value,
                "row-key": "_idx",
                onOpen: Ve,
                views: ["table", "cards"],
                features: { actions: !0, filters: !Ae.value, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !Ae.value, size: !Ae.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: L(l)("fa", "en")
              }, {
                actions: re(({ row: Ce }) => [
                  w.value ? (u(), me(xt, {
                    key: 0,
                    icon: "pencil",
                    label: L(l)("ویرایش", "Edit"),
                    disabled: c.value,
                    onClick: (je) => Ue(w.value, j.value[Ce._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : P("", !0),
                  N(xt, {
                    icon: "eye",
                    label: L(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (je) => Ve(Ce)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : j.value.length ? (u(), me(qn, {
                key: 2,
                value: j.value,
                t: L(l)
              }, null, 8, ["value", "t"])) : (u(), me(L(di), {
                key: 3,
                title: L(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              Ae.value ? (u(), m("div", np, [
                v("div", ip, [
                  k.value.params.some((Ce) => Ce.name === "pageSize") ? (u(), m("label", sp, [
                    z(f(L(l)("ردیف", "Rows")) + " ", 1),
                    N(Ze, null, {
                      default: re(() => [
                        ke(v("select", {
                          "onUpdate:modelValue": B[18] || (B[18] = (Ce) => s.value.pageSize = Ce),
                          disabled: c.value,
                          onChange: B[19] || (B[19] = (Ce) => R(1 - $e.value))
                        }, [
                          (u(), m(q, null, oe([10, 20, 50, 100], (Ce) => v("option", {
                            key: Ce,
                            value: Ce
                          }, f(Ce.toLocaleString(L(l)("fa", "en"))), 9, up)), 64))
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
                  v("span", rp, f(L(l)("صفحهٔ ", "Page ")) + f($e.value.toLocaleString(L(l)("fa", "en"))), 1),
                  $e.value > 1 || ze.value ? (u(), me(L(va), {
                    key: 1,
                    "model-value": $e.value,
                    locale: L(l)("fa", "en"),
                    total: Math.max($e.value + +!!ze.value, Math.ceil((((Se = d.value) == null ? void 0 : Se.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": B[20] || (B[20] = (Ce) => !c.value && R(Ce - $e.value))
                  }, null, 8, ["model-value", "locale", "total"])) : P("", !0)
                ])
              ])) : P("", !0)
            ], 64)) : P("", !0),
            he.value.length ? (u(), m("div", dp, [
              (u(!0), m(q, null, oe(he.value, (Ce) => (u(), m("button", {
                class: "link",
                onClick: (je) => ne(Ce)
              }, f(Ce[4]), 9, cp))), 256))
            ])) : P("", !0),
            (dt = d.value) != null && dt.token || (ct = d.value) != null && ct.activationKey ? (u(), m("p", fp, f(L(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : P("", !0),
            e.module === "customer" && ((Be = Me.value) != null && Be.id) && ((qe = k.value.resource) != null && qe.endsWith("Customer")) && k.value.method === "get" ? (u(), me(Lm, {
              key: Me.value.id,
              customer: Me.value,
              write: L(O),
              t: L(l),
              onReload: Fe
            }, null, 8, ["customer", "write", "t"])) : P("", !0),
            Me.value && k.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Me.value.items) || e.module === "payment" && Me.value.amount != null) ? (u(), me(Rv, {
              key: 6,
              record: Me.value,
              module: e.module,
              t: L(l)
            }, null, 8, ["record", "module", "t"])) : Me.value && ["customer", "referral", "discount"].includes(e.module) ? (u(), me(Bv, {
              key: 7,
              record: Me.value,
              types: ee.value,
              module: e.module,
              t: L(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || F.value) && (r.value != null || !j.value && d.value != null) ? (u(), me(qn, {
              key: 8,
              value: r.value ?? d.value,
              t: L(l)
            }, null, 8, ["value", "t"])) : P("", !0),
            (rt = d.value) != null && rt.ticket ? (u(!0), m(q, { key: 9 }, oe(d.value.messages, (Ce) => (u(), m(q, null, [
              (u(!0), m(q, null, oe(L(Uo)(Ce), (je, gt) => (u(), m("a", {
                key: je,
                href: fe.value + "/tickets/download?id=" + encodeURIComponent(d.value.ticket.id) + "&file=" + encodeURIComponent(je.slice(6)),
                download: ""
              }, f(L(l)("دریافت پیوست", "Download attachment")) + " · " + f(Ce.authorName) + " · " + f(gt + 1), 9, vp))), 128))
            ], 64))), 256)) : P("", !0),
            e.module === "payment" && ((Nt = Me.value) == null ? void 0 : Nt.status) === 3 && L(O) ? (u(), m("p", mp, f(L(l)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : P("", !0),
            Me.value ? (u(), m("div", hp, [
              (u(!0), m(q, null, oe(ve.value, (Ce) => (u(), m("button", {
                "data-action": Ce.key,
                key: Ce.key,
                disabled: c.value,
                onClick: (je) => Ue(Ce, Me.value)
              }, f(Ce.title), 9, pp))), 128))
            ])) : P("", !0)
          ], 64)) : P("", !0)
        ], 64)) : P("", !0)
      ], 40, Ah);
    };
  }
};
function Vt(e, t, l, n, a) {
  return (i) => () => ye(yp, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const gp = Vt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), bp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: gp
}, Symbol.toStringTag, { value: "Module" })), kp = ["id"], wp = { class: "place-actions" }, Cp = { key: 1 }, $p = { key: 1 }, vi = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = T([]), n = T([]), a = T(!1), i = T(""), s = T(""), o = T({}), d = T(!1), r = T(!1), c = te(() => l.value.map(ls)), h = te(() => t[e.depth]), p = te(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function g(U, O = "GET", k) {
      const D = await fetch("/v1/api/" + U, { method: O, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: k && JSON.stringify(k) });
      if (!D.ok) throw Error(D.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return O === "GET" ? D.json() : null;
    }
    let y;
    async function C() {
      y == null || y.abort();
      const U = y = new AbortController(), O = e.depth;
      a.value = !0, i.value = "";
      try {
        const [k, D] = await Promise.all([Ln(t[O].api, U.signal), O ? Ln(t[O - 1].api, U.signal) : []]);
        if (U.signal.aborted) return;
        n.value = k.map((M) => ({ ...M, parent: ls(M.province || M.country || {}).label })), l.value = D;
      } catch {
        U.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        U === y && (a.value = !1);
      }
    }
    function x(U = {}, O = !1) {
      var k, D;
      i.value = s.value = "", o.value = { ...U, parentId: ((k = U.province) == null ? void 0 : k.id) || ((D = U.country) == null ? void 0 : D.id) }, r.value = O, d.value = !0;
    }
    async function b() {
      var F, ue;
      if (a.value) return;
      const { id: U, name: O } = o.value;
      if (!(O != null && O.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: k, code: D } = h.value, M = l.value.find((de) => de.id === o.value.parentId);
      if (e.depth && !M && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const W = { name: O.trim(), countryId: e.depth === 1 ? M == null ? void 0 : M.id : (F = M == null ? void 0 : M.country) == null ? void 0 : F.id, provinceId: e.depth === 2 ? M == null ? void 0 : M.id : void 0 };
      D && (W[D] = ((ue = o.value[D]) == null ? void 0 : ue.trim()) || null), a.value = !0;
      try {
        await g(k + (U ? "/" + U : ""), r.value ? "DELETE" : U ? "PUT" : "POST", r.value ? void 0 : W), d.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (de) {
        i.value = de.message;
        return;
      } finally {
        a.value = !1;
      }
      await C();
    }
    return (U, O) => (u(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: O[8] || (O[8] = De((k) => k.target.open && C(), ["self"]))
    }, [
      v("summary", null, f(h.value.title), 1),
      d.value ? P("", !0) : (u(), me(Ll, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: O[0] || (O[0] = (k) => i.value = "")
      }, null, 8, ["message"])),
      N(Ll, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: O[1] || (O[1] = (k) => s.value = "")
      }, null, 8, ["message"]),
      (u(), me(Vl, {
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
        toolbar: re(() => [
          N(at, {
            class: "add-action",
            disabled: a.value,
            onClick: O[2] || (O[2] = (k) => x())
          }, {
            default: re(() => [
              z(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: re(({ row: k }) => [
          v("div", wp, [
            N(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (D) => x(k)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (D) => x(k, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      N(Kt, {
        modelValue: d.value,
        "onUpdate:modelValue": [
          O[6] || (O[6] = (k) => d.value = k),
          O[7] || (O[7] = (k) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: re(() => [
          v("form", {
            onSubmit: De(b, ["prevent"])
          }, [
            i.value ? (u(), me(L(xl), {
              key: 0,
              tone: "danger"
            }, {
              default: re(() => [
                z(f(i.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            r.value ? (u(), m("p", Cp, f(o.value.name) + " · " + f(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (u(), m(q, { key: 2 }, [
              N(_e, {
                modelValue: o.value.name,
                "onUpdate:modelValue": O[3] || (O[3] = (k) => o.value.name = k),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (u(), me(Wt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": O[4] || (O[4] = (k) => o.value.parentId = k),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : P("", !0),
              e.depth && o.value.id ? (u(), m("small", $p, f(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : P("", !0),
              h.value.code ? (u(), me(_e, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": O[5] || (O[5] = (k) => o.value[h.value.code] = k),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : P("", !0)
            ], 64)),
            N(at, {
              type: "submit",
              tone: r.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: re(() => [
                z(f(r.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, kp));
  }
}, Sp = (e) => () => ye(vi, { t: e, depth: 2, anchor: "cities" }), xp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
}, Dp = ["disabled"], qp = ["disabled"], Lp = ["disabled"], Fp = ["disabled", "aria-pressed"], Bp = ["disabled"], zp = { key: 0 }, Wp = { key: 1 }, Hp = { value: "" }, Kp = {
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
}, fy = ["disabled"], vy = ["disabled"], Oo = /* @__PURE__ */ zl({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = T([]), a = T([]), i = T(0), s = T(0), o = T(0), d = T(0), r = T(""), c = T(""), h = T(!1), p = T(!1), g = T(""), y = T(""), C = T(!1), x = T(), b = T(), U = T(""), O = T(!!e.picker), k = (he) => "/media/library/" + he;
    function D(he) {
      return he < 1024 ? he.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        he >= 1073741824 ? he / 1073741824 : he >= 1048576 ? he / 1048576 : he / 1024
      ) + (he >= 1073741824 ? " GiB" : he >= 1048576 ? " MiB" : " KiB");
    }
    async function M(he, Q = "GET", ne) {
      const V = await fetch("/api/v1/media" + he, {
        method: Q,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": ne instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: ne,
        cache: "no-store"
      });
      if (!V.ok) throw V.status;
      if (V.status !== 204) return V.json();
    }
    async function W(he) {
      if (!p.value) {
        p.value = !0, g.value = "", y.value = "";
        try {
          await he();
        } catch (Q) {
          const ne = {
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
          g.value = ne[Number(Q)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    const F = T([]), ue = T(!1), de = T(""), be = T(""), K = T(!1), se = te(() => Array.from(new Set(a.value.flatMap((he) => he.split("/").map((Q, ne, V) => V.slice(0, ne + 1).join("/")))))), le = te(() => se.value.filter((he) => he.split("/").slice(0, -1).join("/") === c.value)), G = te(() => c.value ? c.value.split("/").map((he, Q, ne) => ne.slice(0, Q + 1).join("/")) : []);
    function ie(he) {
      c.value = U.value = he, r.value = "", h.value = !1, W(() => $());
    }
    function J(he) {
      if (e.picker) return l("pick", he.id);
      if (!ue.value) return Fe(he);
      F.value = F.value.includes(he) ? F.value.filter((Q) => Q !== he) : [...F.value, he];
    }
    function S(he) {
      g.value = "", de.value = he, be.value = he === "rename" ? c.value : he === "create" && c.value ? c.value + "/" : "", K.value = !0;
    }
    function I() {
      W(async () => {
        const he = de.value === "move";
        await M("?organize=1", "POST", JSON.stringify({
          action: de.value,
          source: he || de.value === "create" ? "" : c.value,
          destination: be.value.trim(),
          files: he ? F.value.map(({ id: Q, revision: ne }) => ({ id: Q, revision: ne })) : []
        })), c.value = U.value = de.value === "remove" ? G.value.at(-2) || "" : be.value.trim(), K.value = ue.value = !1, r.value = "", h.value = !1, await $(), y.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function $(he = 0) {
      const Q = await M(
        "?" + new URLSearchParams({
          q: r.value,
          folder: c.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(he)
        })
      );
      F.value = [], n.value = Q.files, a.value = Q.folders, i.value = Q.used, s.value = Q.quota, o.value = Q.total, d.value = he;
    }
    const w = T(), Z = T(0);
    let Le = "";
    function Ue() {
      location.hash === "#library" && !e.picker && W(() => $());
    }
    Tt(() => window.addEventListener("hashchange", Ue)), Gt(() => window.removeEventListener("hashchange", Ue)), Tt(() => W(async () => {
      await $();
      try {
        const he = await ci(e.picker);
        Le = he.key, w.value = he.pending;
      } catch {
        Le = "";
      }
    }));
    function Oe() {
      W(async () => {
        await Wa(Le, w.value, M, () => {
        }, !0), w.value = void 0, b.value = void 0;
      });
    }
    function Te() {
      var Q;
      const he = ((Q = w.value) == null ? void 0 : Q.file) || b.value;
      he && W(async () => {
        var A;
        const ne = ((A = w.value) == null ? void 0 : A.params) || { name: he.name, imageOnly: String(!!e.picker), public: String(O.value), folder: U.value };
        if (!w.value && Le && he.size > 0 && he.size <= 67108864 && crypto.randomUUID)
          try {
            w.value = await Kf(Le, he, ne);
          } catch {
            Le = "";
          }
        const V = w.value ? await Wa(Le, w.value, M, (j) => Z.value = j) : await za(() => M("?" + new URLSearchParams(ne), "POST", he));
        w.value = void 0, U.value = ne.folder, r.value = "", c.value = U.value, h.value = !1, b.value = void 0, await $(), y.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + V.name, e.picker && V.thumbnail && l("pick", V.id);
      });
    }
    function Fe(he) {
      g.value = "", x.value = { ...he }, C.value = !0;
    }
    async function Ke(he = !1) {
      const Q = x.value;
      he && !await Jt(e.t("فایل حذف شود؟ ", "Delete file? ") + Q.name) || W(async () => {
        await M(
          "/" + Q.id,
          he ? "DELETE" : "PUT",
          JSON.stringify({
            name: Q.name,
            folder: Q.folder,
            public: Q.public,
            alt: Q.alt,
            revision: Q.revision
          })
        ), C.value = !1, await $(), y.value = e.t("انجام شد.", "Done.");
      });
    }
    return (he, Q) => (u(), m("div", Pp, [
      v("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        v("strong", null, f(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("span", null, f((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        v("bdi", Up, f(D(i.value)) + " / " + f(D(s.value)), 1),
        v("small", null, f(i.value.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        v("progress", {
          class: it({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, Ap)
      ], 8, Tp),
      w.value ? (u(), m("div", Ep, [
        v("bdi", null, f(w.value.file.name), 1),
        v("span", null, f(w.value.params.folder || e.t("ریشه", "Root")) + " · " + f(w.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        v("progress", {
          max: w.value.file.size,
          value: Z.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, Op),
        v("button", {
          disabled: p.value,
          onClick: Te
        }, f(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, Rp),
        v("button", {
          disabled: p.value,
          onClick: Oe
        }, f(e.t("لغو", "Cancel")), 9, Mp)
      ])) : (u(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: De(Te, ["prevent"])
      }, [
        N(fi, {
          modelValue: b.value,
          "onUpdate:modelValue": Q[0] || (Q[0] = (ne) => b.value = ne),
          disabled: p.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        N(_e, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: U.value,
          "onUpdate:modelValue": Q[1] || (Q[1] = (ne) => U.value = ne),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? P("", !0) : (u(), me(fl, {
          key: 0,
          kind: "switch",
          modelValue: O.value,
          "onUpdate:modelValue": Q[2] || (Q[2] = (ne) => O.value = ne)
        }, {
          default: re(() => [
            z(f(e.t("دسترسی عمومی", "Public")), 1)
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
          onClick: Q[3] || (Q[3] = (ne) => S("create"))
        }, f(e.t("پوشهٔ جدید", "New folder")), 9, Dp),
        c.value ? (u(), m("button", {
          key: 0,
          disabled: p.value,
          onClick: Q[4] || (Q[4] = (ne) => S("rename"))
        }, f(e.t("تغییر مسیر پوشه", "Rename folder")), 9, qp)) : P("", !0),
        c.value && !le.value.length && !o.value ? (u(), m("button", {
          key: 1,
          disabled: p.value,
          onClick: Q[5] || (Q[5] = (ne) => S("remove"))
        }, f(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, Lp)) : P("", !0),
        v("button", {
          disabled: p.value,
          "aria-pressed": ue.value,
          onClick: Q[6] || (Q[6] = (ne) => {
            ue.value = !ue.value, F.value = [];
          })
        }, f(ue.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, Fp),
        F.value.length ? (u(), m("button", {
          key: 2,
          disabled: p.value,
          onClick: Q[7] || (Q[7] = (ne) => S("move"))
        }, f(e.t("انتقال", "Move")) + " · " + f(F.value.length.toLocaleString(e.t("fa", "en"))), 9, Bp)) : P("", !0)
      ])),
      N(Kt, {
        modelValue: K.value,
        "onUpdate:modelValue": Q[10] || (Q[10] = (ne) => K.value = ne),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: re(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: De(I, ["prevent"])
          }, [
            de.value === "remove" ? (u(), m("p", zp, [
              z(f(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, f(c.value), 1)
            ])) : de.value === "move" ? (u(), m("label", Wp, [
              z(f(e.t("مقصد", "Destination")), 1),
              N(Ze, null, {
                default: re(() => [
                  ke(v("select", {
                    "onUpdate:modelValue": Q[8] || (Q[8] = (ne) => be.value = ne),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    v("option", Hp, f(e.t("ریشه", "Root")), 1),
                    (u(!0), m(q, null, oe(se.value, (ne) => (u(), m("option", { key: ne }, f(ne), 1))), 128))
                  ], 512), [
                    [nt, be.value]
                  ])
                ]),
                _: 1
              })
            ])) : (u(), me(_e, {
              key: 2,
              modelValue: be.value,
              "onUpdate:modelValue": Q[9] || (Q[9] = (ne) => be.value = ne),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            g.value ? (u(), m("p", Kp, f(g.value), 1)) : P("", !0),
            v("button", { disabled: p.value }, f(de.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, Jp)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (u(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (u(!0), m(q, null, oe(["", ...G.value, ...le.value], (ne) => (u(), m("button", {
          type: "button",
          "aria-pressed": c.value === ne,
          disabled: p.value,
          onClick: (V) => ie(ne)
        }, [
          N(We, {
            name: "folder-open",
            size: 17
          }),
          z(f(ne.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, Xp))), 256))
      ], 8, Gp)) : P("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: Q[15] || (Q[15] = De((ne) => W(() => $()), ["prevent"]))
      }, [
        N(_e, {
          modelValue: r.value,
          "onUpdate:modelValue": Q[11] || (Q[11] = (ne) => r.value = ne),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          z(f(e.t("پوشه", "Folder")), 1),
          N(Ze, null, {
            default: re(() => [
              ke(v("select", {
                "onUpdate:modelValue": Q[12] || (Q[12] = (ne) => c.value = ne),
                onChange: Q[13] || (Q[13] = (ne) => ie(c.value))
              }, [
                v("option", Yp, f(e.t("همه", "All")), 1),
                (u(!0), m(q, null, oe(se.value, (ne) => (u(), m("option", { key: ne }, f(ne), 1))), 128))
              ], 544), [
                [nt, c.value]
              ])
            ]),
            _: 1
          })
        ]),
        N(fl, {
          modelValue: h.value,
          "onUpdate:modelValue": Q[14] || (Q[14] = (ne) => h.value = ne)
        }, {
          default: re(() => [
            z(f(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: p.value }, f(e.t("جست‌وجو در رسانه", "Find media")), 9, Qp)
      ], 32),
      g.value && !C.value && !K.value ? (u(), m("p", Zp, f(g.value), 1)) : P("", !0),
      v("p", _p, f(p.value ? e.t("در حال پردازش…", "Working…") : y.value), 1),
      v("div", ey, [
        (u(!0), m(q, null, oe(n.value, (ne) => (u(), m("button", {
          key: ne.id,
          type: "button",
          class: "asset",
          "aria-pressed": ue.value ? F.value.includes(ne) : void 0,
          onClick: (V) => J(ne)
        }, [
          ue.value ? (u(), m("span", ly, f(F.value.includes(ne) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : P("", !0),
          ne.thumbnail ? (u(), m("img", {
            key: 1,
            src: k(ne.id) + "?thumb=1",
            alt: ne.alt,
            loading: "lazy"
          }, null, 8, ay)) : (u(), m("bdi", ny, f(ne.mime), 1)),
          Q[25] || (Q[25] = z()),
          v("bdi", null, f(ne.name), 1),
          v("small", null, f(ne.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + f(D(ne.size + ne.thumbnail)) + " · " + f(ne.references) + " " + f(e.t("ارجاع", "links")), 1)
        ], 8, ty))), 128))
      ]),
      !o.value && !p.value ? (u(), m("p", iy, f(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : P("", !0),
      o.value > 30 ? (u(), m("div", sy, [
        v("button", {
          type: "button",
          disabled: !d.value,
          onClick: Q[16] || (Q[16] = (ne) => W(() => $(d.value - 30)))
        }, f(e.t("قبلی", "Previous")), 9, oy),
        v("button", {
          type: "button",
          disabled: d.value + 30 >= o.value,
          onClick: Q[17] || (Q[17] = (ne) => W(() => $(d.value + 30)))
        }, f(e.t("بعدی", "Next")), 9, uy)
      ])) : P("", !0),
      N(Kt, {
        modelValue: C.value,
        "onUpdate:modelValue": Q[24] || (Q[24] = (ne) => C.value = ne),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: re(() => [
          x.value ? (u(), m("form", {
            key: 0,
            onSubmit: Q[23] || (Q[23] = De((ne) => Ke(), ["prevent"]))
          }, [
            v("bdi", null, f(x.value.id), 1),
            x.value.thumbnail ? (u(), m("img", {
              key: 0,
              src: k(x.value.id) + "?thumb=1",
              alt: x.value.alt
            }, null, 8, ry)) : P("", !0),
            N(_e, {
              required: "",
              modelValue: x.value.name,
              "onUpdate:modelValue": Q[18] || (Q[18] = (ne) => x.value.name = ne),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            N(_e, {
              modelValue: x.value.folder,
              "onUpdate:modelValue": Q[19] || (Q[19] = (ne) => x.value.folder = ne),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            N(_e, {
              modelValue: x.value.alt,
              "onUpdate:modelValue": Q[20] || (Q[20] = (ne) => x.value.alt = ne),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            N(fl, {
              modelValue: x.value.public,
              "onUpdate:modelValue": Q[21] || (Q[21] = (ne) => x.value.public = ne),
              disabled: !!x.value.references
            }, {
              default: re(() => [
                z(f(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: k(x.value.id) + "?download=1"
            }, f(e.t("دریافت فایل", "Download")), 9, dy),
            g.value ? (u(), m("p", cy, f(g.value), 1)) : P("", !0),
            v("button", { disabled: p.value }, f(e.t("ذخیرهٔ فایل", "Save file")), 9, fy),
            v("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!x.value.references,
              onClick: Q[22] || (Q[22] = (ne) => Ke(!0))
            }, f(e.t("حذف فایل", "Delete file")), 9, vy)
          ], 32)) : P("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Ha = /* @__PURE__ */ zl({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = T(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (u(), m(q, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, f(e.label), 1),
      (u(), me(Au, { to: "body" }, [
        N(Kt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: re(() => [
            l.value ? (u(), me(Oo, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                n("pick", o), l.value = !1;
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
}, Ty = ["onUpdate:modelValue"], Uy = ["value"], Ay = { class: "pub-line" }, Ey = ["src"], Oy = ["onClick"], Ry = { key: 6 }, My = { class: "pub-line" }, Ny = ["onUpdate:modelValue", "aria-label"], jy = { class: "pub-check" }, Dy = ["disabled"], qy = ["href"], Ly = ["disabled"], Fy = {
  role: "status",
  "aria-live": "polite"
}, Ro = /* @__PURE__ */ zl({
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
    }, i = T([]), s = T([]), o = T([]), d = T([]), r = T({}), c = T("page"), h = T("header"), p = T(!1), g = T(""), y = T(""), C = T(""), x = T(""), b = T({}), U = T({}), O = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function k(S) {
      const I = S ? { ...i.value.find(($) => $.id === S.id) || S } : t ? {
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
        ...I
      }, x.value = (I.tags || []).join("، ");
      for (const $ of Object.keys(O)) {
        const w = I[$] ? new Date(I[$]) : null, Z = w ? new Date(w.getTime() - w.getTimezoneOffset() * 6e4).toISOString() : "";
        b.value[$] = Z.slice(0, 10), U.value[$] = Z.slice(11, 16) || "00:00";
      }
    }
    k();
    async function D(S, I = "GET", $) {
      const w = await fetch(S, {
        method: I,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: $ ? JSON.stringify($) : void 0
      });
      if (!w.ok)
        throw new Error(
          w.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : w.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return w.status === 204 ? null : w.json();
    }
    async function M(S) {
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
    async function W() {
      const [S, I, $] = await Promise.all([
        D(l),
        D("/api/v1/catalog/taxonomy"),
        t ? D("/api/v1/content") : null
      ]);
      i.value = S, o.value = I.terms, s.value = $ || S, await F();
    }
    async function F() {
      const S = await D(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(C.value)
      ), I = d.value.filter(
        ($) => {
          var w;
          return r.value.target === $.id || ((w = r.value.products) == null ? void 0 : w.includes($.id));
        }
      );
      d.value = [
        ...new Map([...I, ...S].map(($) => [$.id, $])).values()
      ];
    }
    function ue(S) {
      t ? h.value = S : c.value = S, y.value = "", g.value = "", k();
    }
    const de = te(
      () => i.value.filter(
        (S) => t ? S.location === h.value : S.kind === c.value
      )
    );
    function be(S, I) {
      const $ = [S.title || S.name];
      let w = S.parent;
      for (; w && $.length < 10; ) {
        const Z = I.find((Le) => Le.id === w);
        if (!Z) break;
        $.unshift(Z.title || Z.name), w = Z.parent;
      }
      return $.join(" / ");
    }
    const K = te(() => {
      const S = t ? de.value : i.value.filter((Ue) => Ue.kind === "category"), I = /* @__PURE__ */ new Map(), $ = new Set(S.map((Ue) => Ue.id));
      for (const Ue of S) {
        const Oe = $.has(Ue.parent) ? Ue.parent : "";
        I.has(Oe) || I.set(Oe, []), I.get(Oe).push(Ue);
      }
      const w = [], Z = /* @__PURE__ */ new Set();
      function Le(Ue, Oe, Te) {
        for (const Fe of (I.get(Ue) || []).sort((Ke, he) => Ke.position - he.position || Ke.title.localeCompare(he.title, "fa"))) {
          if (Z.has(Fe.id)) continue;
          Z.add(Fe.id);
          const Ke = Te || Fe.id === r.value.id;
          w.push({ ...Fe, depth: Oe, omit: Ke, label: be(Fe, S), branch: I.has(Fe.id) }), Le(Fe.id, Oe + 1, Ke);
        }
      }
      return Le("", 0, !1), w;
    }), se = te(() => K.value.filter((S) => !S.omit)), le = te(() => (t || c.value === "category" ? K.value : de.value.map((I) => ({ ...I, label: be(I, i.value), depth: 0 }))).filter((I) => jt(I.label).includes(jt(y.value))));
    function G(S) {
      const I = S === "product" ? d.value : S === "brand" || S === "category" ? o.value.filter((w) => w.kind === S) : s.value.filter(
        (w) => w.kind === (S === "topic" ? "category" : S)
      ), $ = I.map((w) => ({ value: w.id, label: be(w, I) }));
      if (S === "product")
        for (const w of t ? [r.value.target] : r.value.products || [])
          w && !$.some((Z) => Z.value === w) && $.push({
            value: w,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + w.slice(0, 8)
          });
      return $;
    }
    async function ie(S = !1) {
      if (!S && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const I = { ...r.value };
      delete I.label, !(S && !await Jt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && M(async () => {
        if (!t) {
          I.tags = x.value.split(/[,،]/).map(($) => $.trim()).filter(Boolean);
          for (const $ of Object.keys(O))
            I[$] = b.value[$] ? (/* @__PURE__ */ new Date(
              b.value[$] + "T" + (U.value[$] || "00:00")
            )).toISOString() : null;
        }
        await D(
          l + (I.id ? "/" + I.id : ""),
          S ? "DELETE" : I.id ? "PUT" : "POST",
          S ? { revision: I.revision } : I
        ), k(), await W(), g.value = S ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function J(S) {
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
      onToggle: I[25] || (I[25] = De(($) => $.target.open && M(W), ["self"]))
    }, [
      v("summary", null, f(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (u(!0), m(q, null, oe(t ? a : n, ($, w) => (u(), m("button", {
          "aria-pressed": w === (t ? h.value : c.value),
          onClick: (Z) => ue(String(w))
        }, f($), 9, hy))), 256))
      ]),
      v("div", py, [
        v("div", null, [
          ke(v("input", {
            type: "search",
            "onUpdate:modelValue": I[0] || (I[0] = ($) => y.value = $),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, yy), [
            [He, y.value]
          ]),
          v("div", gy, [
            v("button", {
              class: "link",
              onClick: I[1] || (I[1] = ($) => k())
            }, f(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: I[2] || (I[2] = ($) => M(W))
            }, f(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !le.value.length && !p.value ? (u(), m("p", by, f(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : P("", !0),
          v("ul", null, [
            (u(!0), m(q, null, oe(le.value, ($) => (u(), m("li", {
              key: $.id,
              class: it({ child: $.depth }),
              style: rl({ paddingInlineStart: Math.min($.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (w) => k($),
                "aria-pressed": r.value.id === $.id
              }, [
                v("bdi", {
                  title: $.label
                }, [
                  $.depth ? (u(), m("span", Cy, "↳ ")) : P("", !0),
                  z(f($.depth && !y.value ? $.title : $.label), 1)
                ], 8, wy),
                v("small", null, f($.published ? $.start && Date.parse($.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : $.end && Date.parse($.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, ky)
            ], 6))), 128))
          ])
        ]),
        (u(), m("form", {
          onSubmit: I[24] || (I[24] = De(($) => ie(), ["prevent"])),
          key: r.value.id || c.value + h.value
        }, [
          v("label", null, [
            z(f(e.t("عنوان", "Title")), 1),
            ke(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": I[3] || (I[3] = ($) => r.value.title = $),
              dir: "auto"
            }, null, 512), [
              [He, r.value.title]
            ])
          ]),
          t ? (u(), m(q, { key: 0 }, [
            v("label", null, [
              z(f(e.t("نوع مقصد", "Destination type")), 1),
              N(Ze, null, {
                default: re(() => [
                  ke(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": I[4] || (I[4] = ($) => r.value.kind = $),
                    onChange: I[5] || (I[5] = ($) => {
                      r.value.target = "", r.value.auto = !1;
                    })
                  }, [
                    (u(), m(q, null, oe(n, ($, w) => v("option", { value: w }, f($), 9, $y)), 64))
                  ], 544), [
                    [nt, r.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            r.value.kind === "link" ? (u(), m("label", Sy, [
              z(f(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ke(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": I[6] || (I[6] = ($) => r.value.target = $),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [He, r.value.target]
              ])
            ])) : P("", !0)
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("label", null, [
              z(f(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ke(v("input", {
                name: "slug",
                "onUpdate:modelValue": I[7] || (I[7] = ($) => r.value.slug = $),
                dir: "auto"
              }, null, 512), [
                [He, r.value.slug]
              ])
            ]),
            c.value === "banner" ? (u(), m("label", xy, [
              z(f(e.t("پیوند بنر", "Banner URL")), 1),
              ke(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": I[8] || (I[8] = ($) => r.value.link = $)
              }, null, 512), [
                [He, r.value.link]
              ])
            ])) : (u(), m(q, { key: 1 }, [
              v("label", null, [
                z(f(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ke(v("textarea", {
                  "onUpdate:modelValue": I[9] || (I[9] = ($) => r.value.summary = $),
                  rows: "2"
                }, null, 512), [
                  [He, r.value.summary]
                ])
              ]),
              v("label", null, [
                z(f(e.t("متن", "Body")), 1),
                ke(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": I[10] || (I[10] = ($) => r.value.body = $),
                  rows: "6"
                }, null, 512), [
                  [He, r.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (u(), m(q, { key: 2 }, [
              v("label", null, [
                z(f(e.t("نویسنده", "Author")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": I[11] || (I[11] = ($) => r.value.author = $)
                }, null, 512), [
                  [He, r.value.author]
                ])
              ]),
              v("label", null, [
                z(f(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": I[12] || (I[12] = ($) => x.value = $)
                }, null, 512), [
                  [He, x.value]
                ])
              ])
            ], 64)) : P("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (u(), me(Wt, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": I[13] || (I[13] = ($) => r.value.parent = $),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...se.value.map(($) => ({ label: $.label, value: $.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : P("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (u(), m(q, { key: 3 }, [
            v("div", Vy, [
              ke(v("input", {
                "onUpdate:modelValue": I[14] || (I[14] = ($) => C.value = $),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: I[15] || (I[15] = nl(De(($) => M(F), ["prevent"]), ["enter"]))
              }, null, 40, Iy), [
                [He, C.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: I[16] || (I[16] = ($) => M(F))
              }, f(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? P("", !0) : (u(), me(Wt, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": I[17] || (I[17] = ($) => r.value.products = $),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: G("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : P("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (u(), m(q, { key: 4 }, [
            N(Wt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": I[18] || (I[18] = ($) => r.value.target = $),
              options: G(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (u(), m("label", Py, [
              ke(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": I[19] || (I[19] = ($) => r.value.auto = $)
              }, null, 512), [
                [La, r.value.auto]
              ]),
              z(f(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : P("", !0)
          ], 64)) : P("", !0),
          !t && c.value === "collection" ? (u(), m(q, { key: 5 }, [
            (u(), m(q, null, oe(["category", "brand"], ($) => v("label", null, [
              z(f($ === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              N(Ze, null, {
                default: re(() => [
                  ke(v("select", {
                    "onUpdate:modelValue": (w) => r.value[$] = w
                  }, [
                    I[26] || (I[26] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, oe(G($), (w) => (u(), m("option", {
                      value: w.value
                    }, f(w.label), 9, Uy))), 256))
                  ], 8, Ty), [
                    [nt, r.value[$]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            v("label", null, [
              z(f(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              ke(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": I[20] || (I[20] = ($) => r.value.maxPrice = $)
              }, null, 512), [
                [
                  He,
                  r.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : P("", !0),
          (u(!0), m(q, null, oe(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], ($) => (u(), m("div", Ay, [
            r.value[$] ? (u(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[$] + "?thumb=1",
              alt: ""
            }, null, 8, Ey)) : P("", !0),
            N(Ha, {
              t: e.t,
              label: $ === "icon" ? e.t("انتخاب آیکون", "Pick icon") : $ === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (w) => r.value[$] = w
            }, null, 8, ["t", "label", "onPick"]),
            r.value[$] ? (u(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (w) => r.value[$] = ""
            }, f(e.t("برداشتن", "Remove")), 9, Oy)) : P("", !0)
          ]))), 256)),
          v("label", null, [
            z(f(e.t("ترتیب", "Position")), 1),
            ke(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": I[21] || (I[21] = ($) => r.value.position = $),
              required: ""
            }, null, 512), [
              [
                He,
                r.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? P("", !0) : (u(), m("details", Ry, [
            v("summary", null, f(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (u(), m(q, null, oe(O, ($, w) => v("div", My, [
              N(Ba, {
                modelValue: b.value[w],
                "onUpdate:modelValue": (Z) => b.value[w] = Z,
                label: $,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ke(v("input", {
                type: "time",
                "onUpdate:modelValue": (Z) => U.value[w] = Z,
                "aria-label": $
              }, null, 8, Ny), [
                [He, U.value[w]]
              ])
            ])), 64))
          ])),
          v("label", jy, [
            ke(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": I[22] || (I[22] = ($) => r.value.published = $)
            }, null, 512), [
              [La, r.value.published]
            ]),
            z(f(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: p.value }, f(e.t("ذخیره تغییرها", "Save entry")), 9, Dy),
          !t && r.value.id && r.value.published && c.value !== "banner" ? (u(), m("a", {
            key: 7,
            href: J(r.value),
            target: "_blank",
            rel: "noopener"
          }, f(e.t("مشاهده در فروشگاه", "Open storefront")), 9, qy)) : P("", !0),
          r.value.id ? (u(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: p.value,
            onClick: I[23] || (I[23] = ($) => ie(!0))
          }, f(e.t("حذف مورد", "Delete entry")), 9, Ly)) : P("", !0),
          v("p", Fy, f(p.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, my));
  }
}), By = (e) => () => ye(Ro, { t: e, module: "content" }), zy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: By
}, Symbol.toStringTag, { value: "Module" })), Wy = Vt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), Hy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wy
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
  return () => ye("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ye("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ye(Oo, { t: e }) : null
  ]);
}, _y = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zy
}, Symbol.toStringTag, { value: "Module" })), eg = Vt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), tg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eg
}, Symbol.toStringTag, { value: "Module" })), lg = (e) => () => ye(vi, { t: e, depth: 0, anchor: "locations" }), ag = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lg
}, Symbol.toStringTag, { value: "Module" })), ng = Vt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), ig = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ng
}, Symbol.toStringTag, { value: "Module" })), sg = (e) => () => ye(Ro, { t: e, module: "navigation" }), og = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    const n = document.documentElement.lang, a = new Intl.NumberFormat(n), i = document.body.dataset.unit === "IRT", s = [
      { key: "title", label: t.t("نام کالا", "Product"), width: 240 },
      { key: "code", label: t.t("کد کالا", "SKU"), width: 126 },
      { key: "price", label: i ? t.t("قیمت (تومان)", "Price (IRT)") : t.t("قیمت (ریال)", "Price (IRR)"), width: 145 },
      { key: "stock", label: t.t("موجودی", "Stock"), width: 105 },
      { key: "state", label: t.t("وضعیت", "Status"), width: 115 },
      { key: "barcode", label: t.t("بارکد", "Barcode"), width: 130 }
    ], o = new Set((y = (g = document.querySelector("#app")) == null ? void 0 : g.dataset.pages) == null ? void 0 : y.split(/\s+/)), d = T({}), r = T({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function c(C, x) {
      location.hash = x + "?item=" + encodeURIComponent(C.id);
    }
    async function h(C) {
      var U, O;
      const x = C.filter((k) => !(k.id in d.value)).map((k) => k.id);
      if (o.has("popular") && x.length) {
        for (const k of x) d.value[k] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(x.map((k) => ["item", k]))).then((k) => k.ok ? k.json() : null).then((k) => {
          if (k != null && k.counts) for (const D of x) d.value[D] = k.counts[D] ?? 0;
        }).catch(() => {
        });
      }
      const b = new URLSearchParams();
      for (const k of C) !k.photo && !(k.id in r.value) && (r.value[k.id] = null, b.append("preview", k.id));
      if (b.size)
        try {
          const k = await fetch("/api/v1/catalog/variants?" + b);
          if (!k.ok) throw Error();
          for (const D of (await k.json()).rows) r.value[D.item.id] = ((O = (U = D.images) == null ? void 0 : U[0]) == null ? void 0 : O.url) || null;
        } catch {
        }
    }
    const p = te(() => t.rows.map((C) => {
      var x, b;
      return {
        likes: d.value[C.item.id] ?? "—",
        id: C.item.id,
        title: C.item.title,
        code: C.item.code,
        price: C.price / (i ? 10 : 1),
        stock: C.item.totalInventory,
        barcode: C.item.barcode,
        photo: ((b = (x = C.images) == null ? void 0 : x[0]) == null ? void 0 : b.url) || r.value[C.item.id],
        state: C.item.isActive ? C.item.isSellable ? C.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: C
      };
    }));
    return (C, x) => (u(), me(Vl, {
      "action-width": 198,
      onVisible: h,
      rows: p.value,
      columns: s,
      locale: L(n),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: re(() => [
        N(at, {
          class: "add-action",
          onClick: x[0] || (x[0] = (b) => l())
        }, {
          default: re(() => [
            z(f(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": re(({ row: b }) => [
        v("span", {
          class: it(["state-chip", b.source.item.isActive && b.source.item.isSellable && b.stock > 0 ? "success" : "warning"])
        }, f(b.state), 3)
      ]),
      "cell-price": re(({ value: b }) => [
        z(f(L(a).format(b)), 1)
      ]),
      "cell-stock": re(({ value: b }) => [
        z(f(L(a).format(b)), 1)
      ]),
      actions: re(({ row: b }) => [
        v("div", mg, [
          L(o).has("ratings") ? (u(), me(xt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (U) => c(b, "ratings")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          L(o).has("reviews") ? (u(), me(xt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (U) => c(b, "reviews")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          N(xt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + b.title,
            onClick: (U) => C.$emit("edit", b.source)
          }, null, 8, ["label", "onClick"]),
          N(xt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + b.title,
            onClick: (U) => C.$emit("remove", b.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function pg(e) {
  const t = T(""), l = T(), n = T([]), a = T([]), i = T(), s = T(""), o = T(!1);
  async function d(g) {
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
    n.value = y.rows, a.value = y.units;
  }
  function c() {
    var y;
    const g = location.hash.slice(1);
    if (g === "products" && (i.value = void 0), g.startsWith("products-edit-")) {
      i.value = n.value.find((x) => x.item.id === g.slice(14)), l.value = void 0, t.value = "";
      const C = i.value;
      C && !((y = C.images) != null && y.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(C.item.id)).then((x) => x.json()).then((x) => {
        var b, U, O;
        i.value === C && (t.value = ((O = (U = (b = x.rows[0]) == null ? void 0 : b.images) == null ? void 0 : U[0]) == null ? void 0 : O.url) || "");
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
    const y = i.value;
    if (!y || o.value) return;
    const C = new FormData(g.target), x = (U) => C.get(U) === "" ? null : Number(C.get(U)), b = {
      Media: l.value,
      Revision: y.revision,
      Code: C.get("code"),
      Barcode: C.get("barcode") || null,
      IsActive: C.has("active"),
      IsSellable: C.has("sellable"),
      Price: x("price"),
      Stock: x("stock"),
      TaxRate: x("tax"),
      DutyRate: x("duty"),
      PrimaryUnitId: C.get("primary") || null,
      SecondaryUnitId: C.get("secondary") || null,
      UnitsRatio: x("ratio"),
      ConsumerFee: x("consumerFee"),
      Weight: x("weight"),
      Volume: x("volume")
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
    var U, O;
    const y = g.item, C = (k, D, M, W = "number", F = {}) => ye("label", [k, ye("input", { type: W, name: D, value: M, dir: "ltr", min: 0, step: "any", ...F })]), x = (k, D, M) => ye("label", [k, ye(Ze, {}, () => ye("select", { name: D, value: (M == null ? void 0 : M.id) || "" }, [ye("option", { value: "" }, "—"), ...a.value.map((W) => ye("option", { value: W.id }, W.title))]))]), b = (k, D, M) => ye("label", { class: "check" }, [ye("input", { type: "checkbox", name: k, checked: M }), D]);
    return ye("form", { key: y.id, onSubmit: h }, [
      ye("h2", y.title),
      t.value && !((U = l.value) != null && U.length) ? ye("img", { src: t.value, alt: y.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ye("div", { class: "gallery" }, (l.value ?? ((O = g.images) == null ? void 0 : O.map((k) => k.url)) ?? []).map((k, D, M) => ye("div", { key: k }, [
        ye("img", { src: k, alt: y.title, width: 72, height: 72 }),
        ye("button", { type: "button", class: "link", disabled: D === 0, onClick: () => l.value = [k, ...M.filter((W) => W !== k)] }, e("تصویر اصلی", "Cover")),
        ye("button", { type: "button", class: "link", onClick: () => l.value = M.filter((W) => W !== k) }, e("برداشتن", "Remove"))
      ]))),
      ye(Ha, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (k) => {
        var M;
        const D = l.value ?? ((M = g.images) == null ? void 0 : M.map((W) => W.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...D, "/media/library/" + k]));
      } }),
      ye("div", { class: "pair" }, [C(e("کد کالا", "SKU"), "code", y.code, "text", { required: !0 }), C(e("بارکد", "Barcode"), "barcode", y.barcode, "text")]),
      ye("div", { class: "pair" }, [C(e("قیمت به ریال", "Price in IRR"), "price", g.price, "number", { required: !0, min: 1, step: 1 }), C(e("موجودی", "Stock"), "stock", y.totalInventory, "number", { required: !0, step: 1 })]),
      ye("div", { class: "pair" }, [x(e("واحد اصلی", "Primary unit"), "primary", y.primaryUnit), x(e("واحد دوم", "Secondary unit"), "secondary", y.secondaryUnit)]),
      ye("div", { class: "pair" }, [C(e("وزن", "Weight"), "weight", y.weight), C(e("حجم", "Volume"), "volume", y.volume)]),
      C(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", y.consumerFee),
      C(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", y.unitsRatio),
      ye("div", { class: "pair" }, [C(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", y.taxRate), C(e("نرخ عوارض", "Duty rate"), "duty", y.dutyRate)]),
      ye("div", { class: "pair" }, [b("active", e("فعال", "Active"), y.isActive), b("sellable", e("قابل فروش", "Sellable"), y.isSellable)]),
      ye("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ye("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ye("section", { id: "products" }, [
    s.value ? ye("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : ye(hg, { rows: n.value, t: e, onRemove: d, onEdit: (g) => {
      s.value = "", location.hash = "products-edit-" + g.item.id;
    } })
  ]);
}
const yg = "after", gg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pg,
  placement: yg
}, Symbol.toStringTag, { value: "Module" })), bg = (e) => () => ye(vi, { t: e, depth: 1, anchor: "provinces" }), kg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
}, Ag = ["disabled"], Mo = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), n = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = T([]), i = T(!1), s = T(""), o = T(""), d = T(), r = T(""), c = T(!1), h = T(), p = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let g = 0;
    async function y() {
      var k, D;
      const [x, b] = location.hash.slice(1).split("?"), U = ++g;
      if (x !== e.kind) return;
      const O = o.value = new URLSearchParams(b).get("item") || "";
      i.value = !0, s.value = "", a.value = [], d.value = null;
      try {
        const M = await Ge(l + "?authors=1&item=" + encodeURIComponent(O)), W = t ? M.reviews : M, F = new Set(W.map((be) => t ? be.item : be.kind === "product" ? be.key : null).filter(Boolean));
        O && F.add(O);
        const ue = new URLSearchParams();
        for (const be of F) ue.append("preview", be);
        const de = /* @__PURE__ */ new Map();
        if (ue.size) {
          const be = await Ge("/api/v1/catalog/variants?" + ue).catch(() => null);
          for (const K of (be == null ? void 0 : be.rows) || []) de.set(K.item.id, { title: K.item.title, code: K.item.code, photo: (D = (k = K.images) == null ? void 0 : k[0]) == null ? void 0 : D.url });
        }
        if (U !== g) return;
        d.value = de.get(O), a.value = W.map((be, K) => {
          var se, le, G, ie;
          return { ...be, ...de.get(be.item || be.key) || { title: ((le = (se = M.items) == null ? void 0 : se[K]) == null ? void 0 : le.name) || (be.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((ie = (G = M.items) == null ? void 0 : G[K]) == null ? void 0 : ie.code) || "–" }, author: be.author || e.t("مشتری", "Customer"), score: "★".repeat(be.stars || 0) };
        }), O || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: W.length }));
      } catch {
        U === g && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        U === g && (i.value = !1);
      }
    }
    async function C(x, b) {
      if (!(i.value || b === !1 && !await Jt(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await Ge(l + "/" + x.id, "put", b === void 0 ? { reply: r.value.trim() } : { approve: b }), c.value = !1, await y();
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
    }), (x, b) => {
      var U, O, k;
      return u(), m("section", { id: e.kind }, [
        v("h2", null, f(L(n)), 1),
        o.value ? (u(), m("div", Cg, [
          (U = d.value) != null && U.photo ? (u(), m("img", {
            key: 0,
            src: d.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, $g)) : P("", !0),
          v("strong", null, f((O = d.value) == null ? void 0 : O.title) + " · " + f((k = d.value) == null ? void 0 : k.code), 1),
          v("a", {
            href: "#" + e.kind
          }, f(e.t("همه", "All")), 9, Sg),
          v("a", xg, f(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : P("", !0),
        s.value && !c.value ? (u(), m("p", Vg, f(s.value), 1)) : i.value ? (u(), m("p", Ig, f(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (u(), me(Vl, {
          key: 3,
          columns: p,
          rows: a.value,
          title: L(n),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: re(({ row: D }) => [
            v("div", Pg, [
              t ? (u(), me(xt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (M) => {
                  h.value = D, r.value = D.reply || "", c.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : P("", !0),
              N(xt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (M) => C(D, !0)
              }, null, 8, ["label", "onClick"]),
              N(xt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (M) => C(D, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (u(), m("p", Tg, f(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (u(), me(Kt, {
          key: 5,
          modelValue: c.value,
          "onUpdate:modelValue": b[2] || (b[2] = (D) => c.value = D),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: re(() => {
            var D;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: b[1] || (b[1] = De((M) => C(h.value), ["prevent"]))
              }, [
                v("blockquote", null, f((D = h.value) == null ? void 0 : D.text), 1),
                v("label", null, [
                  z(f(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  ke(v("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": b[0] || (b[0] = (M) => r.value = M)
                  }, null, 512), [
                    [He, r.value]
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
    return (t, l) => (u(), me(Mo, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, Og = (e) => () => ye(Eg, { t: e }), Rg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Og
}, Symbol.toStringTag, { value: "Module" })), Mg = Vt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Ng = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mg
}, Symbol.toStringTag, { value: "Module" })), jg = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), me(Mo, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, Dg = (e) => () => ye(jg, { t: e }), qg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dg
}, Symbol.toStringTag, { value: "Module" })), Lg = Vt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), Fg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lg
}, Symbol.toStringTag, { value: "Module" })), Bg = {
  key: 0,
  class: "resource-bar"
}, zg = ["value", "disabled", "aria-label"], Wg = ["value"], Hg = ["disabled"], Kg = {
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
}, ob = ["aria-pressed", "onClick"], ub = { key: 0 }, rb = ["value"], db = { key: 0 }, cb = { key: 1 }, fb = ["value"], vb = ["onUpdate:modelValue"], mb = ["value"], hb = ["onUpdate:modelValue", "inputmode"], pb = /* @__PURE__ */ zl({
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
    ], n = T("category"), a = T([]), i = T([]), s = T(), o = T(""), d = T(!1), r = T(""), c = T(""), h = T(!1), p = T([]), g = T(), y = T(), C = T(""), x = T(""), b = te(() => {
      const J = [];
      function S(I, $) {
        for (const w of I) {
          const Z = $ + w.name;
          J.push({ id: w.id, name: Z }), S(w.children || [], Z + " / ");
        }
      }
      return S(i.value, ""), J;
    }), U = te(() => a.value.filter((J) => J.kind === "brand")), O = te(() => a.value.filter((J) => J.kind === "attribute")), k = te(() => {
      const J = new Map(b.value.map((S) => [S.id, S.name]));
      return a.value.filter((S) => S.kind === n.value).map((S) => {
        var I;
        return {
          id: S.id,
          name: S.name,
          slug: S.slug,
          position: S.position,
          parent: J.get(S.parent || "") || e.t("ریشه", "Root"),
          type: ((I = l.find(([$]) => $ === S.type)) == null ? void 0 : I[1]) || "—"
        };
      });
    }), D = te(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...n.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...n.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function M(J) {
      var $;
      const S = new Map(a.value.map((w) => [w.id, w.parent])), I = /* @__PURE__ */ new Set();
      for (; J && !I.has(J); ) {
        if (J === (($ = s.value) == null ? void 0 : $.id)) return !0;
        I.add(J), J = S.get(J) || "";
      }
      return !1;
    }
    async function W(J, S = "GET", I) {
      const $ = await fetch("/api/v1/catalog/" + J, {
        method: S,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(I),
        cache: "no-store"
      });
      if (!$.ok) throw $.status;
      if ($.status !== 204) return $.json();
    }
    async function F(J) {
      if (!d.value) {
        d.value = !0, r.value = "", c.value = "";
        try {
          await J();
        } catch (S) {
          c.value = S === 409 ? e.t(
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
          d.value = !1;
        }
      }
    }
    async function ue() {
      const J = await W("taxonomy");
      a.value = J.terms, i.value = J.tree, h.value = !0;
    }
    function de(J = "") {
      var I;
      const S = a.value.find(($) => $.id === J);
      s.value = S ? { ...S, parent: S.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((I = S == null ? void 0 : S.options) == null ? void 0 : I.join(`
`)) || "";
    }
    function be(J) {
      F(async () => {
        n.value = J, s.value = void 0, g.value = void 0, y.value = void 0, await ue(), J === "group" && await le("");
      });
    }
    function K() {
      F(async () => {
        const J = { ...s.value };
        J.kind === "attribute" && (J.options = J.type === "choice" ? o.value.split(/\r?\n/).map((S) => S.trim()).filter(Boolean) : []), await W(J.id ? "terms/" + J.id : "terms", J.id ? "PUT" : "POST", J), s.value = void 0, await ue(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function se(J) {
      const S = a.value.find((I) => I.id === J);
      await Jt(e.t("حذف شود؟ ", "Delete? ") + S.name) && F(async () => {
        await W("terms/" + S.id, "DELETE", { revision: S.revision }), s.value = void 0, await ue(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function le(J) {
      const S = await W(
        "groups?" + (J ? "after=" + J + "&" : "") + "q=" + encodeURIComponent(C.value)
      );
      p.value = S, x.value = J, g.value = void 0, y.value = void 0;
    }
    function G(J) {
      F(async () => {
        const S = await W("groups/" + J.id);
        g.value = J, y.value = S;
      });
    }
    function ie() {
      F(async () => {
        const J = y.value, S = Object.fromEntries(
          Object.entries(J.values).filter(([, I]) => I == null ? void 0 : I.trim())
        );
        await W("groups/" + g.value.id, "PUT", {
          ...J,
          values: S,
          primary: J.categories.length === 1 ? J.categories[0] : J.categories.length ? J.primary : ""
        }), J.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (J, S) => {
      var I, $;
      return u(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: S[21] || (S[21] = (w) => {
          w.target.open && !h.value && be("category");
        })
      }, [
        v("summary", null, f(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        s.value ? (u(), m("div", Kg, [
          v("strong", null, f(s.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + f((I = t.find((w) => w[0] === n.value)) == null ? void 0 : I[1]), 1),
          v("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: S[2] || (S[2] = (w) => s.value = void 0)
          }, [
            N(We, { name: "chevron-left" })
          ], 8, Jg)
        ])) : (u(), m("div", Bg, [
          N(Ze, null, {
            default: re(() => [
              v("select", {
                class: "resource-list",
                value: n.value,
                disabled: d.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: S[0] || (S[0] = (w) => be(w.target.value))
              }, [
                (u(), m(q, null, oe(t, ([w, Z]) => v("option", {
                  key: w,
                  value: w
                }, f(Z), 9, Wg)), 64))
              ], 40, zg)
            ]),
            _: 1
          }),
          n.value !== "group" ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: d.value,
            onClick: S[1] || (S[1] = (w) => de())
          }, [
            N(We, { name: "plus" }),
            z(f(e.t("افزودن", "Add")), 1)
          ], 8, Hg)) : P("", !0)
        ])),
        c.value ? (u(), m("p", Gg, f(c.value), 1)) : P("", !0),
        r.value ? (u(), m("p", Xg, f(r.value), 1)) : P("", !0),
        h.value ? (u(), m("div", {
          key: 4,
          class: "tax-grid",
          inert: d.value
        }, [
          n.value !== "group" ? (u(), m(q, { key: 0 }, [
            s.value ? (u(), m("form", {
              key: s.value.id,
              class: "term-editor",
              onSubmit: De(K, ["prevent"])
            }, [
              N(_e, {
                modelValue: s.value.name,
                "onUpdate:modelValue": S[4] || (S[4] = (w) => s.value.name = w),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              N(_e, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": S[5] || (S[5] = (w) => s.value.slug = w),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              N(_e, {
                modelValue: s.value.position,
                "onUpdate:modelValue": S[6] || (S[6] = (w) => s.value.position = w),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (u(), m("label", Qg, [
                z(f(e.t("والد", "Parent")), 1),
                N(Ze, null, {
                  default: re(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": S[7] || (S[7] = (w) => s.value.parent = w)
                    }, [
                      v("option", Zg, f(e.t("ریشه", "Root")), 1),
                      (u(!0), m(q, null, oe(b.value, (w) => (u(), m("option", {
                        key: w.id,
                        disabled: M(w.id),
                        value: w.id
                      }, f(w.name), 9, _g))), 128))
                    ], 512), [
                      [nt, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              n.value !== "attribute" ? (u(), m("div", eb, [
                N(_e, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": S[8] || (S[8] = (w) => s.value.image = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                N(_e, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": S[9] || (S[9] = (w) => s.value.icon = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                N(Ha, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: S[10] || (S[10] = (w) => {
                    s.value && (s.value.image = w);
                  })
                }, null, 8, ["t", "label"]),
                N(Ha, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: S[11] || (S[11] = (w) => {
                    s.value && (s.value.icon = w);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (u(), m("small", tb, "media/taxonomy/" + f(s.value.image) + ".webp", 1)) : P("", !0),
                s.value.icon ? (u(), m("small", lb, "media/icons/" + f(s.value.icon) + ".webp", 1)) : P("", !0)
              ])) : (u(), m(q, { key: 2 }, [
                v("label", null, [
                  z(f(e.t("نوع مقدار", "Value type")), 1),
                  N(Ze, null, {
                    default: re(() => [
                      ke(v("select", {
                        "onUpdate:modelValue": S[12] || (S[12] = (w) => s.value.type = w)
                      }, [
                        (u(), m(q, null, oe(l, ([w, Z]) => v("option", {
                          key: w,
                          value: w
                        }, f(Z), 9, ab)), 64))
                      ], 512), [
                        [nt, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (u(), m("label", nb, [
                  z(f(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  ke(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": S[13] || (S[13] = (w) => o.value = w)
                  }, null, 512), [
                    [He, o.value]
                  ])
                ])) : P("", !0)
              ], 64)),
              v("div", ib, [
                v("button", sb, [
                  N(We, { name: "check" }),
                  z(f(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (u(), me(Vl, {
              key: n.value,
              columns: D.value,
              rows: k.value,
              title: ($ = t.find((w) => w[0] === n.value)) == null ? void 0 : $[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: S[3] || (S[3] = (w) => de(w.id))
            }, {
              actions: re(({ row: w }) => [
                N(xt, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (Z) => de(w.id)
                }, null, 8, ["label", "onClick"]),
                N(xt, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (Z) => se(w.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: S[15] || (S[15] = De((w) => F(() => le("")), ["prevent"]))
              }, [
                N(_e, {
                  modelValue: C.value,
                  "onUpdate:modelValue": S[14] || (S[14] = (w) => C.value = w),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, f(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (u(!0), m(q, null, oe(p.value, (w) => {
                  var Z;
                  return u(), m("li", {
                    key: w.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": w.id === ((Z = g.value) == null ? void 0 : Z.id),
                      onClick: (Le) => G(w)
                    }, f(w.name) + " · " + f(w.id), 9, ob)
                  ]);
                }), 128))
              ]),
              p.value.length ? P("", !0) : (u(), m("p", ub, f(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              x.value ? (u(), m("button", {
                key: 1,
                class: "link",
                onClick: S[16] || (S[16] = (w) => F(() => le("")))
              }, f(e.t("از ابتدا", "First page")), 1)) : P("", !0),
              p.value.length === 50 ? (u(), m("button", {
                key: 2,
                onClick: S[17] || (S[17] = (w) => F(() => le(p.value.at(-1).id)))
              }, f(e.t("ادامه", "More")), 1)) : P("", !0)
            ]),
            y.value && g.value ? (u(), m("form", {
              key: 0,
              onSubmit: De(ie, ["prevent"])
            }, [
              v("h2", null, f(g.value.name), 1),
              v("label", null, [
                z(f(e.t("برند", "Brand")), 1),
                N(Ze, null, {
                  default: re(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": S[18] || (S[18] = (w) => y.value.brand = w)
                    }, [
                      S[22] || (S[22] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, oe(U.value, (w) => (u(), m("option", {
                        key: w.id,
                        value: w.id
                      }, f(w.name), 9, rb))), 128))
                    ], 512), [
                      [nt, y.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              b.value.length ? (u(), m("fieldset", db, [
                v("legend", null, f(e.t("دسته‌ها", "Categories")), 1),
                (u(!0), m(q, null, oe(b.value, (w) => (u(), me(fl, {
                  key: w.id,
                  value: w.id,
                  modelValue: y.value.categories,
                  "onUpdate:modelValue": S[19] || (S[19] = (Z) => y.value.categories = Z)
                }, {
                  default: re(() => [
                    z(f(w.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : P("", !0),
              y.value.categories.length > 1 ? (u(), m("label", cb, [
                z(f(e.t("دستهٔ اصلی", "Primary category")), 1),
                N(Ze, null, {
                  default: re(() => [
                    ke(v("select", {
                      required: "",
                      "onUpdate:modelValue": S[20] || (S[20] = (w) => y.value.primary = w)
                    }, [
                      (u(!0), m(q, null, oe(b.value.filter(
                        (w) => y.value.categories.includes(w.id)
                      ), (w) => (u(), m("option", {
                        key: w.id,
                        value: w.id
                      }, f(w.name), 9, fb))), 128))
                    ], 512), [
                      [nt, y.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              (u(!0), m(q, null, oe(O.value, (w) => (u(), m("label", {
                key: w.id
              }, [
                z(f(w.name) + " ", 1),
                w.type === "choice" || w.type === "boolean" ? (u(), me(Ze, { key: 0 }, {
                  default: re(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": (Z) => y.value.values[w.id] = Z
                    }, [
                      S[23] || (S[23] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, oe(w.type === "choice" ? w.options : ["true", "false"], (Z) => (u(), m("option", {
                        key: Z,
                        value: Z
                      }, f(w.type === "boolean" ? Z === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : Z), 9, mb))), 128))
                    ], 8, vb), [
                      [nt, y.value.values[w.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : ke((u(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (Z) => y.value.values[w.id] = Z,
                  inputmode: w.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, hb)), [
                  [He, y.value.values[w.id]]
                ])
              ]))), 128)),
              v("button", null, f(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : P("", !0)
          ], 64))
        ], 8, Yg)) : P("", !0)
      ], 32);
    };
  }
}), yb = (e) => () => ye(pb, { t: e }), gb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yb
}, Symbol.toStringTag, { value: "Module" })), bb = Vt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), kb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bb
}, Symbol.toStringTag, { value: "Module" })), wb = { class: "home-editor" }, Cb = ["disabled"], $b = ["onUpdate:modelValue"], Sb = ["onUpdate:modelValue"], xb = { key: 0 }, Vb = ["onUpdate:modelValue", "required"], Ib = { value: "" }, Pb = ["value"], Tb = ["value"], Ub = ["disabled", "onClick"], Ab = ["disabled", "onClick"], Eb = ["onClick"], Ob = ["disabled", "onClick"], Rb = ["onClick"], Mb = ["value"], Nb = ["disabled"], jb = { role: "status" }, Db = ["disabled"], ns = "/api/v1/themes/home", qb = /* @__PURE__ */ zl({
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
    }, l = T(), n = T([]), a = T("banner"), i = T(""), s = T(!1);
    async function o() {
      s.value = !0;
      try {
        const [c, h] = await Promise.all([
          fetch(ns),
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
        const c = await fetch(ns, {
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
    return Tt(o), (c, h) => (u(), m("details", wb, [
      v("summary", null, f(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, f(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (u(), m("form", {
        key: 0,
        onSubmit: De(d, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (u(!0), m(q, null, oe(l.value.sections, (p, g) => (u(), m("div", {
            key: g,
            class: "section-row"
          }, [
            v("strong", null, f(g + 1) + " · " + f(t[p.kind]), 1),
            v("label", null, [
              z(f(e.t("عنوان دلخواه", "Heading")), 1),
              ke(v("input", {
                "onUpdate:modelValue": (y) => p.heading = y,
                maxlength: "90"
              }, null, 8, $b), [
                [He, p.heading]
              ])
            ]),
            v("label", null, [
              z(f(p.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ke(v("input", {
                type: "number",
                "onUpdate:modelValue": (y) => p.limit = y,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Sb), [
                [
                  He,
                  p.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(p.kind) ? (u(), m("label", xb, [
              z(f(e.t("منبع", "Source")) + " ", 1),
              N(Ze, null, {
                default: re(() => [
                  ke(v("select", {
                    "onUpdate:modelValue": (y) => p.target = y,
                    required: p.kind === "showcase"
                  }, [
                    v("option", Ib, f(p.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (u(!0), m(q, null, oe(n.value.filter(
                      (y) => y.kind === (p.kind === "showcase" ? "collection" : p.kind)
                    ), (y) => (u(), m("option", {
                      key: y.id,
                      value: y.id
                    }, f(y.title), 9, Pb))), 128)),
                    p.target && !n.value.some((y) => y.id === p.target) ? (u(), m("option", {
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
            z(f(e.t("بخش جدید", "New section")), 1),
            N(Ze, null, {
              default: re(() => [
                ke(v("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (p) => a.value = p)
                }, [
                  (u(!0), m(q, null, oe(Object.keys(t).filter((p) => p !== "products"), (p) => (u(), m("option", {
                    key: p,
                    value: p
                  }, f(t[p]), 9, Mb))), 128))
                ], 512), [
                  [nt, a.value]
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
                kind: a.value,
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
      }, f(e.t("بازخوانی", "Reload")), 9, Db)
    ]));
  }
}), Lb = { class: "theme-panel" }, Fb = ["disabled"], Bb = { role: "status" }, zb = { key: 0 }, Wb = ["href"], Hb = ["disabled"], Kb = ["disabled", "onClick"], is = "/api/v1/themes", Jb = /* @__PURE__ */ zl({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T(), l = T(!1), n = T(""), a = T(), i = te(() => {
      var r;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((r = t.value) == null ? void 0 : r.themes) ?? []
      ];
    });
    async function s() {
      const r = await fetch(is);
      if (!r.ok) throw Error();
      t.value = await r.json();
    }
    async function o(r, c) {
      var h;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (r !== void 0) {
            const p = await fetch(is + r, {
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
      const r = a.value;
      r && o("", r);
    }
    return Tt(() => o()), (r, c) => (u(), m("div", Lb, [
      N(qb, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: De(d, ["prevent"])
      }, [
        N(fi, {
          modelValue: a.value,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => a.value = h),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        v("button", {
          class: "add-action",
          disabled: l.value || !a.value
        }, f(e.t("نصب قالب", "Install theme")), 9, Fb)
      ], 32),
      v("p", Bb, f(n.value), 1),
      t.value ? (u(!0), m(q, { key: 0 }, oe(i.value, (h) => (u(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        v("strong", null, [
          v("bdi", null, f(h.name), 1),
          c[3] || (c[3] = z()),
          v("bdi", null, f(h.version), 1)
        ]),
        t.value.active === h.id ? (u(), m("small", zb, f(e.t("فعال", "Active")), 1)) : P("", !0),
        v("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, f(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, Wb),
        t.value.previous === h.id ? (u(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[1] || (c[1] = (p) => o("/rollback"))
        }, f(e.t("بازگشت به این نسخه", "Restore this version")), 9, Hb)) : t.value.active !== h.id ? (u(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (p) => o("/" + h.id + "/activate")
        }, f(e.t("فعال‌سازی", "Activate")), 9, Kb)) : P("", !0)
      ]))), 128)) : l.value ? P("", !0) : (u(), m("button", {
        key: 1,
        onClick: c[2] || (c[2] = (h) => o())
      }, f(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), Gb = (e) => {
  const t = T(!1);
  return () => ye("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ye("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ye(Jb, { t: e }) : null
  ]);
}, Xb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gb
}, Symbol.toStringTag, { value: "Module" })), Yb = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": bp, "./pages/cities.ts": xp, "./pages/connections.ts": Ip, "./pages/content.ts": zy, "./pages/coupons.ts": Hy, "./pages/customers.ts": Jy, "./pages/inventory.ts": Xy, "./pages/invoices.ts": Qy, "./pages/library.ts": _y, "./pages/licenses.ts": tg, "./pages/locations.ts": ag, "./pages/messages.ts": ig, "./pages/navigation.ts": og, "./pages/orders.ts": rg, "./pages/payments.ts": cg, "./pages/popular.ts": vg, "./pages/products.ts": gg, "./pages/provinces.ts": kg, "./pages/ratings.ts": Rg, "./pages/referrals.ts": Ng, "./pages/reviews.ts": qg, "./pages/support.ts": Fg, "./pages/taxonomy.ts": gb, "./pages/team.ts": kb, "./pages/themes.ts": Xb });
function Qb(e, t) {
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
    const r = Yb["./pages/" + d + ".ts"];
    if (!r) continue;
    const c = r.placement === "after" ? i : a, h = n[d];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? c.push(Vt(h[0], d, h[1], h[2], h[3])(t)) : c.push(r.default(t));
  }
  return { before: a, after: i };
}
const Zb = { class: "dash-title" }, _b = {
  key: 0,
  role: "status"
}, e1 = {
  key: 0,
  href: "#orders"
}, t1 = { class: "metrics" }, l1 = ["href"], a1 = { class: "plots" }, n1 = { class: "order-amounts" }, i1 = { class: "amount-heading" }, s1 = { id: "amount-title" }, o1 = {
  class: "amount-caption",
  "aria-live": "polite"
}, u1 = { class: "amount-plot" }, r1 = {
  class: "amount-scale",
  "aria-hidden": "true"
}, d1 = { key: 0 }, c1 = { key: 1 }, f1 = {
  class: "amount-bars",
  role: "group",
  "aria-labelledby": "amount-title"
}, v1 = ["aria-label", "aria-pressed", "tabindex", "onClick", "onKeydown"], m1 = { class: "ring" }, h1 = {
  "aria-hidden": "true",
  viewBox: "0 0 100 100"
}, p1 = ["stroke-dasharray"], y1 = { class: "order-key" }, g1 = { class: "latest" }, b1 = ["onClick", "aria-label"], k1 = { key: 1 }, w1 = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = T(), n = T(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (k) => a.format(k / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), d = te(() => {
      var k;
      return ((k = l.value) == null ? void 0 : k.items) || [];
    }), r = te(() => d.value.filter((k) => k.closed).length), c = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), h = te(() => l.value.totalCount > d.value.length), p = te(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        h.value ? e.t("مبلغ سفارش‌های اخیر", "Recent order total") : e.t("مبلغ سفارش‌ها", "Order total"),
        s(d.value.reduce((k, D) => k + (D.netPrice ?? D.price), 0))
      ],
      [
        "package",
        h.value ? e.t("باز از سفارش‌های اخیر", "Recent open orders") : e.t("سفارش باز", "Open orders"),
        a.format(d.value.length - r.value)
      ],
      [
        "badge-check",
        h.value ? e.t("بسته از سفارش‌های اخیر", "Recent closed orders") : e.t("سفارش بسته", "Closed orders"),
        a.format(r.value)
      ]
    ]), g = T(0), y = (k) => k.netPrice ?? k.price, C = te(() => Math.max(0, ...d.value.map(y)));
    function x(k, D) {
      return [
        k.number || e.t("سفارش", "Order") + " " + a.format(D + 1),
        o.format(new Date(k.date)),
        s(y(k))
      ].join(" · ");
    }
    function b(k, D) {
      const M = { Home: 0, End: d.value.length - 1 }, W = k.currentTarget.matches(":dir(rtl)");
      M.ArrowRight = D + (W ? -1 : 1), M.ArrowLeft = D + (W ? 1 : -1), Object.hasOwn(M, k.key) && (k.preventDefault(), g.value = Math.max(0, Math.min(d.value.length - 1, M[k.key])), k.currentTarget.parentElement.children[g.value].focus());
    }
    function U(k) {
      var D;
      location.hash = "orders", (D = document.getElementById("orders")) == null || D.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: k }
      }));
    }
    async function O() {
      n.value = !1;
      try {
        l.value = await Ge("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return Tt(() => {
      e.pages.has("orders") && O();
    }), (k, D) => (u(), m(q, null, [
      v("div", Zb, [
        v("div", null, [
          v("h1", null, [
            z(f(e.t("پیشخوان", "Overview")), 1),
            L(t) ? (u(), m(q, { key: 0 }, [
              D[0] || (D[0] = z(" · ", -1)),
              v("bdi", null, f(L(t)), 1)
            ], 64)) : P("", !0)
          ]),
          e.pages.has("orders") ? (u(), m("small", _b, [
            n.value ? (u(), m(q, { key: 0 }, [
              z(f(e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")), 1)
            ], 64)) : l.value ? d.value.length && h.value ? (u(), m(q, { key: 2 }, [
              z(f(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + f(L(a).format(d.value.length)) + " " + f(e.t("سفارش اخیر از", "latest orders of")) + " " + f(L(a).format(l.value.totalCount)), 1)
            ], 64)) : d.value.length ? (u(), m(q, { key: 3 }, [
              z(f(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : P("", !0) : (u(), m(q, { key: 1 }, [
              z(f(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : P("", !0)
        ]),
        e.pages.has("orders") ? (u(), m("a", e1, [
          z(f(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          N(We, {
            name: "chevron-left",
            size: 16
          })
        ])) : P("", !0)
      ]),
      n.value ? (u(), m("button", {
        key: 0,
        class: "dash-retry",
        onClick: O
      }, f(e.t("تلاش دوباره", "Retry")), 1)) : l.value ? (u(), m(q, { key: 1 }, [
        v("div", t1, [
          (u(!0), m(q, null, oe(p.value, ([M, W, F]) => (u(), m("article", { key: M }, [
            (u(), m("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + M
              }, null, 8, l1)
            ])),
            v("span", null, f(W), 1),
            v("strong", null, [
              v("bdi", null, f(F), 1)
            ])
          ]))), 128))
        ]),
        d.value.length ? (u(), m(q, { key: 0 }, [
          v("div", a1, [
            v("article", n1, [
              v("div", i1, [
                v("h2", s1, f(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
                v("strong", null, f(s(y(d.value[g.value]))), 1)
              ]),
              v("div", o1, [
                v("bdi", null, f(d.value[g.value].number || e.t("سفارش", "Order") + " " + L(a).format(g.value + 1)), 1),
                z(" · " + f(L(o).format(new Date(d.value[g.value].date))) + " · " + f(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              v("div", u1, [
                v("div", r1, [
                  v("span", null, f(L(a).format(C.value / (i ? 10 : 1))), 1),
                  C.value ? (u(), m("span", d1, f(L(a).format(C.value / (i ? 20 : 2))), 1)) : P("", !0),
                  C.value ? (u(), m("span", c1, f(L(a).format(0)), 1)) : P("", !0)
                ]),
                v("div", f1, [
                  (u(!0), m(q, null, oe(d.value, (M, W) => (u(), m("button", {
                    key: M.id,
                    type: "button",
                    "aria-label": x(M, W),
                    "aria-pressed": W === g.value,
                    tabindex: W === g.value ? 0 : -1,
                    onClick: (F) => g.value = W,
                    onKeydown: (F) => b(F, W)
                  }, [
                    v("span", {
                      style: rl({ height: (C.value ? y(M) * 100 / C.value : 0) + "%" })
                    }, null, 4),
                    v("small", null, f(L(a).format(W + 1)), 1)
                  ], 40, v1))), 128))
                ])
              ])
            ]),
            v("article", null, [
              v("h2", null, f(e.t("وضعیت سفارش‌ها", "Order breakdown")), 1),
              v("div", m1, [
                (u(), m("svg", h1, [
                  D[1] || (D[1] = v("circle", {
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
                  }, null, 8, p1)
                ])),
                v("b", null, [
                  z(f(L(a).format(d.value.length)) + " ", 1),
                  v("small", null, f(e.t("سفارش", "orders")), 1)
                ])
              ]),
              v("dl", y1, [
                (u(!0), m(q, null, oe([d.value.length - r.value, r.value], (M, W) => (u(), m("div", { key: W }, [
                  v("dt", null, f(W ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  v("dd", null, [
                    z(f(L(a).format(M)) + " ", 1),
                    v("bdi", null, "(" + f(L(c).format(M / d.value.length)) + ")", 1)
                  ])
                ]))), 128))
              ])
            ])
          ]),
          v("article", g1, [
            v("h2", null, f(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (u(!0), m(q, null, oe([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (M) => (u(), m("th", { key: M }, f(M), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (u(!0), m(q, null, oe(d.value.slice(0, 6), (M, W) => (u(), m("tr", {
                  key: M.id
                }, [
                  v("td", null, [
                    v("button", {
                      type: "button",
                      class: "order-link",
                      onClick: (F) => U(M.id),
                      "aria-label": x(M, W)
                    }, [
                      v("bdi", null, f(M.number || e.t("سفارش", "Order") + " " + L(a).format(W + 1)), 1),
                      N(We, {
                        name: "chevron-left",
                        size: 14
                      })
                    ], 8, b1)
                  ]),
                  v("td", null, f(L(o).format(new Date(M.date))), 1),
                  v("td", null, f(s(M.netPrice ?? M.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: it({ closed: M.closed })
                    }, f(M.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (u(), m("article", k1, f(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : P("", !0)
    ], 64));
  }
}, { mode: mi, unit: C1, name: $1 } = document.body.dataset, bl = mi === "setup", Ut = mi === "admin", jl = T(document.documentElement.lang), xe = (e, t) => jl.value === "fa" ? e : t, ta = T(""), Ka = T(!1), hi = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), kl = T([hi()]), Ja = T(C1 || "IRT");
function Yt(e, t, l = "text", n = {}) {
  return ye("label", [e, ye("input", { name: t, type: l, required: !0, ...n })]);
}
async function Fn(e, t) {
  var l;
  Ka.value = !0, ta.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (kl.value = [hi()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (Ut && n.status === 401) {
      location.reload();
      return;
    }
    ta.value = n.status === 429 ? xe("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : Ut ? xe("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : xe("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    ta.value = xe("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Ka.value = !1;
  }
}
function S1(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Ut) {
    const l = kl.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (Ja.value === "IRT" ? 10 : 1) }));
    return Fn("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  Fn(bl ? "/setup" : "/login", Object.fromEntries(t));
}
function Cn(e, t, l, n, a) {
  return ye("label", [e, ye("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => ye("option", { value: i }, s)))]);
}
const x1 = () => Ja.value === "IRT" ? xe("تومان", "Toman") : xe("ریال", "Rial"), V1 = document.querySelector("#workspace-search");
var ss, os;
const wl = new Set((os = (ss = document.getElementById("app")) == null ? void 0 : ss.dataset.pages) == null ? void 0 : os.trim().split(/\s+/));
var us, rs;
const Ga = ((rs = (us = document.getElementById("app")) == null ? void 0 : us.dataset.grants) == null ? void 0 : rs.split(" ")) || [], I1 = Ga.includes("owner") || Ga.includes("catalog.write");
function No(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), a = l.map((i) => {
    var r;
    const s = [...i.querySelectorAll("a")].map((c) => ({ href: c.getAttribute("href"), text: c.textContent })), o = s.filter((c) => c.href.startsWith("/admin#")), d = s.filter((c) => !o.includes(c));
    return {
      id: i.id,
      name: n.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((r = i.dataset.requires) == null ? void 0 : r.trim().split(/\s+/).filter(Boolean).map((c) => n.get(c) || c).join("، ")) || "—",
      pages: o.map((c) => c.text).join(" "),
      docs: d.map((c) => c.text).join(" "),
      controls: o,
      references: d
    };
  });
  ua(Hf, { rows: a, t: xe }).mount(e);
}
mi === "guides" ? No(document.querySelector(".module-index")) : ua({ setup() {
  const e = Qb(wl, xe);
  return () => [...e.before.map((t) => t()), Ut && (!wl.has("products") || !I1) ? null : ye("form", { id: Ut ? "products-new" : void 0, class: Ut ? "create-product" : "access-form", onSubmit: S1 }, [
    ye("small", bl ? "CARVANAK   /   01" : $1),
    ye("h1", Ut ? xe("افزودن کالا", "New product") : bl ? xe("فروشگاه‌تان را بسازید", "Create your store") : xe("ورود مدیر", "Admin sign in")),
    ...bl ? [
      Cn(xe("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], jl.value, (t) => {
        jl.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Yt(xe("نام فروشگاه", "Store name"), "Name"),
      ye("div", { class: "pair" }, [Cn(xe("نوع فروشگاه", "Store type"), "Kind", [["physical", xe("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), Cn(xe("واحد نمایش", "Display currency"), "Unit", [["IRT", xe("تومان", "Toman")], ["IRR", xe("ریال", "Rial")]], Ja.value, (t) => Ja.value = t)]),
      Yt(xe("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...Ut ? [
      ye("a", { href: "#products" }, xe("بازگشت به کالاها", "Back to products")),
      Yt(xe("نام کالا", "Product name"), "Name"),
      ...kl.value.map((t, l) => ye("fieldset", { key: l }, [
        ye("legend", xe("قلم ", "Item ") + (l + 1)),
        ye("div", { class: "pair" }, [Yt(xe("رنگ", "Color"), "color" + l, "text", { required: !1 }), Yt(xe("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        ye("div", { class: "pair" }, [Yt(xe("قیمت", "Price") + " (" + x1() + ")", "price" + l, "number", { min: 1 }), Yt(xe("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      ye("button", { type: "button", class: "link", disabled: kl.value.length >= 100, onClick: () => kl.value.push(hi()) }, xe("+ افزودن تنوع", "+ Add variant")),
      kl.value.length > 1 ? ye("button", { type: "button", class: "link", onClick: () => kl.value.pop() }, xe("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Yt(xe("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Yt(bl ? xe("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : xe("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: bl ? "new-password" : "current-password" })],
    ta.value ? ye("span", { role: "alert" }, ta.value) : null,
    ye("button", { disabled: Ka.value }, Ka.value ? "…" : Ut ? xe("انتشار کالا", "Publish product") : bl ? xe("ساخت فروشگاه", "Create store") : xe("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function Bn() {
  const e = location.hash.slice(1);
  if (!Ut || !wl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
Ut && (Bn(), window.addEventListener("hashchange", Bn));
var ds, cs;
if (Ut) {
  let e = function() {
    document.body.classList.toggle("nav-small", !x.matches && O), C.setAttribute("aria-controls", x.matches ? y.id : s.id), C.setAttribute("aria-expanded", String(x.matches ? y.open : !O)), C.setAttribute("aria-label", x.matches ? xe("باز کردن منو", "Open menu") : O ? xe("گسترش منو", "Expand menu") : xe("جمع کردن منو", "Collapse menu"));
  }, t = function() {
    y.close(), x.matches ? (o.prepend(C), y.append(s), g.prepend(b)) : (b.remove(), U.after(s), g.prepend(C)), e();
  }, l = function(G, ie, J) {
    G.title = J, G.setAttribute("aria-label", J), G.classList.add("head-icon"), G.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + ie + '"/></svg>';
  }, n = function(G) {
    document.body.classList.toggle("dark", G), F.setAttribute("aria-pressed", String(G)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((ie) => {
      const J = new URL(ie.src);
      J.searchParams.set("mode", G ? "dark" : "light"), ie.src = J.href;
    }), F.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (G ? "sun" : "moon") + '"/></svg>';
  }, a = function(G, ie) {
    const J = document.createElement("a");
    J.href = ie, J.textContent = G, K.append(J);
  }, i = function() {
    const G = location.hash.slice(1), ie = se && /^reference-[a-z]+$/.test(G) ? G.slice(10) : "", J = ie ? "reference" : ["ratings", "reviews"].includes(G.split("?")[0]) ? G.split("?")[0] : G.startsWith("products-edit-") ? "products" : G, S = [...ue.children].find((Z) => Z.id === J && J);
    for (const Z of ue.children) Z.classList.toggle("current-page", Z === S);
    document.body.classList.toggle("focused", !!S), K.replaceChildren(), be.replaceChildren();
    const I = J === "products-new" ? "products" : J, $ = [...s.querySelectorAll("a")].find((Z) => Z.hash === "#" + I), w = $ == null ? void 0 : $.dataset.module;
    if (S && (a(xe("پیشخوان", "Overview"), "#overview"), $ && a($.textContent || "", $.hash), se && w && (a("Scalar", "#reference-" + w), a("OpenAPI", "/admin/docs/" + w + "/openapi.json")), J === "registry" && le(), ie)) {
      a(xe("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + ie + "/openapi.json");
      const Z = document.createElement("iframe");
      Z.title = "Scalar · " + ie, Z.src = "/admin/docs/" + ie + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), be.append(Z);
    }
    window.scrollTo(0, 0), p(S ? "#" + I : "#overview");
  };
  const s = document.querySelector(".workbar"), o = document.querySelector("body>header"), d = document.createElement("a");
  d.href = "#overview", d.textContent = xe("پیشخوان", "Overview"), s.prepend(d);
  const r = o.querySelector('a[href="#registry"]'), c = o.querySelector('a[href="#reference-integration"]');
  r && s.append(r), c && s.append(c), (ds = o.querySelector(".brand svg")) == null || ds.remove();
  const h = s.querySelector('a[href="#popular"]');
  h && wl.has("products") && h.remove(), Do();
  const p = $d(s, V1, xe, "carvanak.nav.v1"), g = document.createElement("div");
  g.className = "staff-card", s.prepend(g), ua(kd, { t: xe, owner: Ga.includes("owner") }).mount(g);
  const y = document.createElement("dialog");
  y.className = "nav-drawer", y.id = "management-drawer", s.id || (s.id = "management-links"), y.setAttribute("aria-label", xe("منوی مدیریت", "Management menu"));
  const C = document.createElement("button");
  C.type = "button", C.className = "nav-toggle", C.setAttribute("aria-label", xe("منوی مدیریت", "Management menu")), C.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const x = matchMedia("(max-width:1050px)"), b = document.createElement("button");
  b.type = "button", b.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>', b.setAttribute("aria-label", xe("بستن منو", "Close menu")), b.onclick = () => y.close(), y.append(b);
  const U = document.createComment("workspace");
  s.before(U), document.body.append(y), o.querySelector(".brand").replaceWith(C);
  let O = !1;
  t(), x.addEventListener("change", t), C.onclick = () => {
    x.matches ? (y.showModal(), b.focus()) : O = !O, e();
  }, y.onclose = () => {
    e(), x.matches && !y.open && C.focus({ preventScroll: !0 });
  }, y.onclick = (G) => {
    G.target === y && y.close();
  };
  for (const G of s.querySelectorAll("a"))
    G.setAttribute("aria-label", ((cs = G.textContent) == null ? void 0 : cs.trim()) || ""), G.addEventListener("click", () => {
      y.close(), location.hash === G.hash && Bn();
    });
  const k = document.createElement("button");
  k.className = "sign-out", k.textContent = xe("خروج", "Sign out"), k.onclick = async () => {
    k.disabled = !0, await Fn("/logout", {}), k.disabled = !1;
  }, l(k, "log-out", k.textContent);
  const D = o.querySelector('a[href="/"]:not(.brand)');
  if (D && l(D, "globe", D.textContent), wl.has("messages")) {
    const G = document.createElement("a");
    G.href = "#messages", l(G, "bell", xe("اعلان‌ها", "Notifications")), o.append(G);
    const ie = document.createElement("details");
    ie.className = "head-queue";
    const J = document.createElement("summary");
    l(J, "bell", xe("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const S = document.createElement("div");
    S.append(G), G.textContent = xe("مدیریت اعلان‌ها", "Manage notifications"), G.className = "", ie.append(J, S), o.append(ie);
    const I = document.createElement("small");
    J.append(I);
    const $ = "/admin/api/me/notices", w = /* @__PURE__ */ new Set(), Z = /* @__PURE__ */ new Map(), Le = () => {
      let Ue = 0;
      for (const { link: Oe, title: Te, keys: Fe } of Z.values()) {
        const Ke = Fe.filter((he) => !w.has(he)).length;
        Ue += Ke, Oe.classList.toggle("pending", Ke > 0), Oe.textContent = Te + " · " + Fe.length.toLocaleString(jl.value) + (Ke ? " · " + Ke.toLocaleString(jl.value) + xe(" جدید", " new") : Fe.length ? xe(" · خوانده شده", " · Read") : "");
      }
      I.hidden = !Ue, I.textContent = Ue.toLocaleString(jl.value), J.setAttribute("aria-label", xe("اعلان‌های خوانده‌نشده ", "Unread notifications ") + I.textContent);
    };
    Le(), fetch($, { cache: "no-store" }).then((Ue) => Ue.ok ? Ue.json() : []).then((Ue) => {
      for (const Oe of Ue) w.add(Oe);
      Le();
    }).catch(() => {
    });
    for (const [Ue, Oe, Te] of [["reviews", "/checkout/api/moderation", xe("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", xe("امتیازها", "Ratings")]]) {
      if (!wl.has(Ue)) continue;
      const Fe = document.createElement("a");
      Fe.href = "#" + Ue, S.append(Fe);
      const Ke = { link: Fe, title: Te, keys: [] };
      Z.set(Ue, Ke);
      let he = 0;
      async function Q() {
        const V = ++he, A = await fetch(Oe, { cache: "no-store" });
        if (!A.ok) return;
        const j = await A.json();
        V === he && (Ke.keys = (j.reviews || j).map((ee) => Ue + "/" + ee.id), Le());
      }
      Fe.onclick = async () => {
        const V = Ke.keys.filter((A) => !w.has(A));
        if (V.length)
          try {
            (await fetch($, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: V }) })).ok && (V.forEach((j) => w.add(j)), Le());
          } catch {
          }
      };
      const ne = () => Q().catch(() => {
      });
      ne(), ie.addEventListener("toggle", () => {
        ie.open && ne();
      }), window.addEventListener(Ue + "-count", ne);
    }
    S.onclick = () => ie.open = !1, document.addEventListener("pointerdown", (Ue) => {
      ie.contains(Ue.target) || (ie.open = !1);
    }), ie.onkeydown = (Ue) => {
      Ue.key === "Escape" && (ie.open = !1, J.focus());
    };
  }
  k.append(document.createTextNode(xe("خروج", "Sign out"))), s.append(k);
  const M = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const G of s.querySelectorAll("a")) {
    const ie = G.hash.slice(1);
    G.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (M[ie] || "layers") + '"/></svg>');
  }
  const W = document.querySelector(".admin-search");
  W.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), x.matches ? C.after(W) : o.prepend(W);
  const F = document.createElement("button");
  F.type = "button", F.setAttribute("aria-label", xe("تغییر روشنایی", "Toggle theme")), F.onclick = () => {
    n(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, n(localStorage.getItem("admin-theme") === "dark"), o.append(F), ua(w1, { pages: wl, t: xe }).mount("#overview"), document.addEventListener("click", async (G) => {
    const ie = G.target.closest('a[href$="/openapi.json"]');
    if (!(!ie || !ie.href.startsWith(location.origin + "/admin/docs/"))) {
      G.preventDefault();
      try {
        await navigator.clipboard.writeText(ie.href), ie.dataset.copied = "true", setTimeout(() => delete ie.dataset.copied, 2e3);
      } catch {
        window.prompt(xe("کپی نشانی", "Copy address"), ie.href);
      }
    }
  });
  const ue = document.getElementById("app"), de = document.createElement("section");
  de.className = "module-index", de.id = "registry";
  const be = document.createElement("section");
  be.id = "reference";
  const K = document.createElement("nav");
  K.className = "page-tools";
  const se = Ga.includes("owner");
  se && ue.append(de, be), ue.before(K), de.addEventListener("click", (G) => {
    const ie = G.target.closest("a");
    ie && /^[/]admin[/]docs[/][a-z]+$/.test(ie.pathname) && !G.ctrlKey && !G.metaKey && (G.preventDefault(), location.hash = "reference-" + ie.pathname.split("/").pop());
  });
  async function le() {
    if (!de.hasChildNodes()) {
      de.textContent = xe("در حال دریافت…", "Loading…");
      try {
        const G = await fetch("/admin/modules");
        if (!G.ok) throw Error();
        const ie = new DOMParser().parseFromString(await G.text(), "text/html").querySelector(".module-index");
        if (!ie) throw Error();
        No(de, ie);
      } catch {
        de.textContent = xe("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  i(), window.addEventListener("hashchange", i);
}
var fs;
Ut && ((fs = document.getElementById("app")) == null || fs.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
