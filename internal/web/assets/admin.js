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
    const o = s.getAttribute("aria-label") || s.title, c = s.closest(".nav-small .workbar");
    !o || !c && (s.closest(".workbar") || s.innerText.trim()) || (n(), t = s, s.title && (s.dataset.hintTitle = s.title, s.removeAttribute("title")), l = window.setTimeout(() => {
      var C;
      if (!s.isConnected) return n();
      e.textContent = o, e.hidden = !1;
      const d = s.getBoundingClientRect(), h = e.offsetWidth, p = e.offsetHeight;
      let g = d.left + (d.width - h) / 2, y = d.top - p - 8;
      if (c) {
        const V = c.getBoundingClientRect();
        g = c.matches(":dir(rtl)") ? V.left - h - 8 : V.right + 8;
        const b = (C = document.querySelector("body > header")) == null ? void 0 : C.getBoundingClientRect();
        y = Math.max(d.top + (d.height - p) / 2, ((b == null ? void 0 : b.bottom) ?? 0) + 4);
      } else s.closest(".workbar") ? (g = d.left > h + 8 ? d.left - h - 8 : d.right + 8, y = d.top + (d.height - p) / 2) : y < 6 && (y = d.bottom + 8);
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
function Bn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Ge = {}, Al = [], zt = () => {
}, vs = () => !1, Xa = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), zn = (e) => e.startsWith("onUpdate:"), pt = Object.assign, Wn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, qo = Object.prototype.hasOwnProperty, Ye = (e, t) => qo.call(e, t), Te = Array.isArray, El = (e) => ra(e) === "[object Map]", Fl = (e) => ra(e) === "[object Set]", pi = (e) => ra(e) === "[object Date]", Ne = (e) => typeof e == "function", ot = (e) => typeof e == "string", qt = (e) => typeof e == "symbol", et = (e) => e !== null && typeof e == "object", ms = (e) => (et(e) || Ne(e)) && Ne(e.then) && Ne(e.catch), hs = Object.prototype.toString, ra = (e) => hs.call(e), Lo = (e) => ra(e).slice(8, -1), ps = (e) => ra(e) === "[object Object]", Hn = (e) => ot(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Gl = /* @__PURE__ */ Bn(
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
let yi;
const Za = () => yi || (yi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function rl(e) {
  if (Te(e)) {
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
  else if (Te(e))
    for (let l = 0; l < e.length; l++) {
      const n = it(e[l]);
      n && (t += n + " ");
    }
  else if (et(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const Jo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Go = /* @__PURE__ */ Bn(Jo);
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
  let l = pi(e), n = pi(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = qt(e), n = qt(t), l || n)
    return e === t;
  if (l = Te(e), n = Te(t), l || n)
    return l && n ? Xo(e, t) : !1;
  if (l = et(e), n = et(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), c = t.hasOwnProperty(s);
      if (o && !c || !o && c || !Sl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Kn(e, t) {
  return e.findIndex((l) => Sl(l, t));
}
const bs = (e) => !!(e && e.__v_isRef === !0), f = (e) => ot(e) ? e : e == null ? "" : Te(e) || et(e) && (e.toString === hs || !Ne(e.toString)) ? bs(e) ? f(e.value) : JSON.stringify(e, ks, 2) : String(e), ks = (e, t) => bs(t) ? ks(e, t.value) : El(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[dn(n, i) + " =>"] = a, l),
    {}
  )
} : Fl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => dn(l))
} : qt(t) ? dn(t) : et(t) && !Te(t) && !ps(t) ? String(t) : t, dn = (e, t = "") => {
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
    this.flags |= 2, gi(this), Ss(this);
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
        Xn(t);
      this.deps = this.depsTail = void 0, gi(this), this.onStop && this.onStop(), this.flags &= -2;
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
function Jn() {
  Cs++;
}
function Gn() {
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
    n.version === -1 ? (n === l && (l = a), Xn(n), Zo(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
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
function Xn(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Xn(i, !0);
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
function gi(e) {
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
    Jn();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Gn();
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
  const o = (c) => {
    c && c.trigger();
  };
  if (Jn(), t === "clear")
    s.forEach(o);
  else {
    const c = Te(e), r = c && Hn(l);
    if (c && l === "length") {
      const d = Number(n);
      s.forEach((h, p) => {
        (p === "length" || p === aa || !qt(p) && p >= d) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), r && o(s.get(aa)), t) {
        case "add":
          c ? r && o(s.get("length")) : (o(s.get(Cl)), El(e) && o(s.get(xn)));
          break;
        case "delete":
          c || (o(s.get(Cl)), El(e) && o(s.get(xn)));
          break;
        case "set":
          El(e) && o(s.get(Cl));
          break;
      }
  }
  Gn();
}
function Il(e) {
  const t = Xe(e);
  return t === e ? t : (bt(t, "iterate", aa), Rt(e) ? t : t.map(vt));
}
function en(e) {
  return bt(e = Xe(e), "iterate", aa), e;
}
const eu = {
  __proto__: null,
  [Symbol.iterator]() {
    return fn(this, Symbol.iterator, vt);
  },
  concat(...e) {
    return Il(this).concat(
      ...e.map((t) => Te(t) ? Il(t) : t)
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
    return bi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return bi(this, "reduceRight", e, t);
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
  const s = en(e), o = s !== e && !Rt(e), c = s[t];
  if (c !== tu[t]) {
    const h = c.apply(e, i);
    return o ? vt(h) : h;
  }
  let r = l;
  s !== e && (o ? r = function(h, p) {
    return l.call(this, vt(h), p, e);
  } : l.length > 2 && (r = function(h, p) {
    return l.call(this, h, p, e);
  }));
  const d = c.call(s, r, n);
  return o && a ? a(d) : d;
}
function bi(e, t, l, n) {
  const a = en(e);
  let i = l;
  return a !== e && (Rt(e) ? l.length > 3 && (i = function(s, o, c) {
    return l.call(this, s, o, c, e);
  }) : i = function(s, o, c) {
    return l.call(this, s, vt(o), c, e);
  }), a[t](i, ...n);
}
function vn(e, t, l) {
  const n = Xe(e);
  bt(n, "iterate", aa);
  const a = n[t](...l);
  return (a === -1 || a === !1) && _n(l[0]) ? (l[0] = Xe(l[0]), n[t](...l)) : a;
}
function Wl(e, t, l = []) {
  tl(), Jn();
  const n = Xe(e)[t].apply(e, l);
  return Gn(), ll(), n;
}
const lu = /* @__PURE__ */ Bn("__proto__,__v_isRef,__isVue"), Ts = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(qt)
);
function au(e) {
  qt(e) || (e = String(e));
  const t = Xe(this);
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
    const s = Te(t);
    if (!a) {
      let c;
      if (s && (c = eu[l]))
        return c;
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
      const c = s && Hn(l) ? o : o.value;
      return a && et(c) ? In(c) : c;
    }
    return et(o) ? a ? In(o) : Qn(o) : o;
  }
}
class As extends Us {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const c = vl(i);
      if (!Rt(n) && !vl(n) && (i = Xe(i), n = Xe(n)), !Te(t) && ht(i) && !ht(n))
        return c || (i.value = n), !0;
    }
    const s = Te(t) && Hn(l) ? Number(l) < t.length : Ye(t, l), o = Reflect.set(
      t,
      l,
      n,
      ht(t) ? t : a
    );
    return t === Xe(a) && (s ? Pt(n, i) && Zt(t, "set", l, n) : Zt(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Ye(t, l);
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
      Te(t) ? "length" : Cl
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
    const a = this.__v_raw, i = Xe(a), s = El(i), o = e === "entries" || e === Symbol.iterator && s, c = e === "keys" && s, r = a[e](...n), d = l ? Vn : t ? Ua : vt;
    return !t && bt(
      i,
      "iterate",
      c ? xn : Cl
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
function ha(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function ru(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Xe(i), o = Xe(a);
      e || (Pt(a, o) && bt(s, "get", a), bt(s, "get", o));
      const { has: c } = ma(s), r = t ? Vn : e ? Ua : vt;
      if (c.call(s, a))
        return r(i.get(a));
      if (c.call(s, o))
        return r(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && bt(Xe(a), "iterate", Cl), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Xe(i), o = Xe(a);
      return e || (Pt(a, o) && bt(s, "has", a), bt(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, c = Xe(o), r = t ? Vn : e ? Ua : vt;
      return !e && bt(c, "iterate", Cl), o.forEach((d, h) => a.call(i, r(d), r(h), s));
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
        !t && !Rt(a) && !vl(a) && (a = Xe(a));
        const i = Xe(this);
        return ma(i).has.call(i, a) || (i.add(a), Zt(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !Rt(i) && !vl(i) && (i = Xe(i));
        const s = Xe(this), { has: o, get: c } = ma(s);
        let r = o.call(s, a);
        r || (a = Xe(a), r = o.call(s, a));
        const d = c.call(s, a);
        return s.set(a, i), r ? Pt(i, d) && Zt(s, "set", a, i) : Zt(s, "add", a, i), this;
      },
      delete(a) {
        const i = Xe(this), { has: s, get: o } = ma(i);
        let c = s.call(i, a);
        c || (a = Xe(a), c = s.call(i, a)), o && o.call(i, a);
        const r = i.delete(a);
        return c && Zt(i, "delete", a, void 0), r;
      },
      clear() {
        const a = Xe(this), i = a.size !== 0, s = a.clear();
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
function Yn(e, t) {
  const l = ru(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Ye(l, a) && a in n ? l : n,
    a,
    i
  );
}
const du = {
  get: /* @__PURE__ */ Yn(!1, !1)
}, cu = {
  get: /* @__PURE__ */ Yn(!1, !0)
}, fu = {
  get: /* @__PURE__ */ Yn(!0, !1)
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
function Qn(e) {
  return vl(e) ? e : Zn(
    e,
    !1,
    iu,
    du,
    Es
  );
}
function pu(e) {
  return Zn(
    e,
    !1,
    ou,
    cu,
    Os
  );
}
function In(e) {
  return Zn(
    e,
    !0,
    su,
    fu,
    Rs
  );
}
function Zn(e, t, l, n, a) {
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
function _n(e) {
  return e ? !!e.__v_raw : !1;
}
function Xe(e) {
  const t = e && e.__v_raw;
  return t ? Xe(t) : e;
}
function yu(e) {
  return !Ye(e, "__v_skip") && Object.isExtensible(e) && ys(e, "__v_skip", !0), e;
}
const vt = (e) => et(e) ? Qn(e) : e, Ua = (e) => et(e) ? In(e) : e;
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
    this.dep = new _a(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Xe(t), this._value = l ? t : vt(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || Rt(t) || vl(t);
    t = n ? t : Xe(t), Pt(t, l) && (this._rawValue = t, this._value = n ? t : vt(t), this.dep.trigger());
  }
}
function F(e) {
  return ht(e) ? e.value : e;
}
const bu = {
  get: (e, t, l) => t === "__v_raw" ? e : F(Reflect.get(e, t, l)),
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
function xu(e, t, l = Ge) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: c } = l, r = (k) => a ? k : Rt(k) || a === !1 || a === 0 ? _t(k, 1) : _t(k);
  let d, h, p, g, y = !1, C = !1;
  if (ht(e) ? (h = () => e.value, y = Rt(e)) : Ol(e) ? (h = () => r(e), y = !0) : Te(e) ? (C = !0, y = e.some((k) => Ol(k) || Rt(k)), h = () => e.map((k) => {
    if (ht(k))
      return k.value;
    if (Ol(k))
      return r(k);
    if (Ne(k))
      return c ? c(k, 2) : k();
  })) : Ne(e) ? t ? h = c ? () => c(e, 2) : e : h = () => {
    if (p) {
      tl();
      try {
        p();
      } finally {
        ll();
      }
    }
    const k = gl;
    gl = d;
    try {
      return c ? c(e, 3, [g]) : e(g);
    } finally {
      gl = k;
    }
  } : h = zt, t && a) {
    const k = h, j = a === !0 ? 1 / 0 : a;
    h = () => _t(k(), j);
  }
  const V = Qo(), b = () => {
    d.stop(), V && V.active && Wn(V.effects, d);
  };
  if (i && t) {
    const k = t;
    t = (...j) => {
      k(...j), b();
    };
  }
  let U = C ? new Array(e.length).fill(pa) : pa;
  const O = (k) => {
    if (!(!(d.flags & 1) || !d.dirty && !k))
      if (t) {
        const j = d.run();
        if (a || y || (C ? j.some((M, J) => Pt(M, U[J])) : Pt(j, U))) {
          p && p();
          const M = gl;
          gl = d;
          try {
            const J = [
              j,
              // pass undefined as the old value when it's changed for the first time
              U === pa ? void 0 : C && U[0] === pa ? [] : U,
              g
            ];
            U = j, c ? c(t, 3, J) : (
              // @ts-expect-error
              t(...J)
            );
          } finally {
            gl = M;
          }
        }
      } else
        d.run();
  };
  return o && o(O), d = new ws(h), d.scheduler = s ? () => s(O, !1) : O, g = (k) => Su(k, !1, d), p = d.onStop = () => {
    const k = Aa.get(d);
    if (k) {
      if (c)
        c(k, 4);
      else
        for (const j of k) j();
      Aa.delete(d);
    }
  }, t ? n ? O(!0) : U = d.run() : s ? s(O.bind(null, !0), !0) : d.run(), b.pause = d.pause.bind(d), b.resume = d.resume.bind(d), b.stop = b, b;
}
function _t(e, t = 1 / 0, l) {
  if (t <= 0 || !et(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, ht(e))
    _t(e.value, t, l);
  else if (Te(e))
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
  if (Te(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(Ht(e[i], t, l, n));
    return a;
  }
}
function tn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ge;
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
      tl(), da(i, null, 10, [
        e,
        c,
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
function ei(e) {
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
  Te(e) ? Rl.push(...e) : ol && e.id === -1 ? ol.splice(Pl + 1, 0, e) : e.flags & 1 || (Rl.push(e), e.flags |= 1), Ds();
}
function ki(e, t, l = Ft + 1) {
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
function se(e, t = mt, l) {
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
function be(e, t) {
  if (mt === null)
    return e;
  const l = sn(mt), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, c = Ge] = t[a];
    i && (Ne(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && _t(s), n.push({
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
function pl(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let c = o.dir[n];
    c && (tl(), Ht(c, l, 8, [
      e.el,
      o,
      e,
      t
    ]), ll());
  }
}
const Bs = Symbol("_vte"), Tu = (e) => e.__isTeleport, Ql = (e) => e && (e.disabled || e.disabled === ""), wi = (e) => e && (e.defer || e.defer === ""), Ci = (e) => typeof SVGElement < "u" && e instanceof SVGElement, $i = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Pn = (e, t) => {
  const l = e && e.to;
  return ot(l) ? t ? t(l) : null : l;
}, zs = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, c, r) {
    const {
      mc: d,
      pc: h,
      pbc: p,
      o: { insert: g, querySelector: y, createText: C, createComment: V }
    } = r, b = Ql(t.props);
    let { shapeFlag: U, children: O, dynamicChildren: k } = t;
    if (e == null) {
      const j = t.el = C(""), M = t.anchor = C("");
      g(j, l, n), g(M, l, n);
      const J = (oe, re) => {
        U & 16 && d(
          O,
          oe,
          re,
          a,
          i,
          s,
          o,
          c
        );
      }, B = () => {
        const oe = t.target = Pn(t.props, y), re = Ws(oe, t, C, g);
        oe && (s !== "svg" && Ci(oe) ? s = "svg" : s !== "mathml" && $i(oe) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(oe), b || (J(oe, re), $a(t, !1)));
      };
      b && (J(l, M), $a(t, !0)), wi(t.props) ? (t.el.__isMounted = !1, Ct(() => {
        B(), delete t.el.__isMounted;
      }, i)) : B();
    } else {
      if (wi(t.props) && e.el.__isMounted === !1) {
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
            c,
            r
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const j = t.anchor = e.anchor, M = t.target = e.target, J = t.targetAnchor = e.targetAnchor, B = Ql(e.props), oe = B ? l : M, re = B ? j : J;
      if (s === "svg" || Ci(M) ? s = "svg" : (s === "mathml" || $i(M)) && (s = "mathml"), k ? (p(
        e.dynamicChildren,
        k,
        oe,
        a,
        i,
        s,
        o
      ), ii(e, t, !0)) : c || h(
        e,
        t,
        oe,
        re,
        a,
        i,
        s,
        o,
        !1
      ), b)
        B ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ya(
          t,
          l,
          j,
          r,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ge = t.target = Pn(
          t.props,
          y
        );
        ge && ya(
          t,
          ge,
          null,
          r,
          0
        );
      } else B && ya(
        t,
        M,
        J,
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
      anchor: c,
      targetStart: r,
      targetAnchor: d,
      target: h,
      props: p
    } = e;
    if (h && (a(r), a(d)), i && a(c), s & 16) {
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
  const { el: s, anchor: o, shapeFlag: c, children: r, props: d } = e, h = i === 2;
  if (h && n(s, t, l), (!h || Ql(d)) && c & 16)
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
  o: { nextSibling: s, parentNode: o, querySelector: c, insert: r, createText: d }
}, h) {
  function p(C, V, b, U) {
    V.anchor = h(
      s(C),
      V,
      o(C),
      l,
      n,
      a,
      i
    ), V.targetStart = b, V.targetAnchor = U;
  }
  const g = t.target = Pn(
    t.props,
    c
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
        let V = C;
        for (; V; ) {
          if (V && V.nodeType === 8) {
            if (V.data === "teleport start anchor")
              t.targetStart = V;
            else if (V.data === "teleport anchor") {
              t.targetAnchor = V, g._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          V = s(V);
        }
        t.targetAnchor || Ws(g, t, d, r), h(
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
function ti(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, ti(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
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
  const e = ui();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Hs(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Ra = /* @__PURE__ */ new WeakMap();
function Zl(e, t, l, n, a = !1) {
  if (Te(e)) {
    e.forEach(
      (y, C) => Zl(
        y,
        t && (Te(t) ? t[C] : t),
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
  const i = n.shapeFlag & 4 ? sn(n.component) : n.el, s = a ? null : i, { i: o, r: c } = e, r = t && t.r, d = o.refs === Ge ? o.refs = {} : o.refs, h = o.setupState, p = Xe(h), g = h === Ge ? vs : (y) => Ye(p, y);
  if (r != null && r !== c) {
    if (Si(t), ot(r))
      d[r] = null, g(r) && (h[r] = null);
    else if (ht(r)) {
      r.value = null;
      const y = t;
      y.k && (d[y.k] = null);
    }
  }
  if (Ne(c))
    da(c, o, 12, [s, d]);
  else {
    const y = ot(c), C = ht(c);
    if (y || C) {
      const V = () => {
        if (e.f) {
          const b = y ? g(c) ? h[c] : d[c] : c.value;
          if (a)
            Te(b) && Wn(b, i);
          else if (Te(b))
            b.includes(i) || b.push(i);
          else if (y)
            d[c] = [i], g(c) && (h[c] = d[c]);
          else {
            const U = [i];
            c.value = U, e.k && (d[e.k] = U);
          }
        } else y ? (d[c] = s, g(c) && (h[c] = s)) : C && (c.value = s, e.k && (d[e.k] = s));
      };
      if (s) {
        const b = () => {
          V(), Ra.delete(e);
        };
        b.id = -1, Ra.set(e, b), Ct(b, l);
      } else
        Si(e), V();
    }
  }
}
function Si(e) {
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
    Wn(n[t], a);
  }, l);
}
function ln(e, t, l = kt, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      tl();
      const o = fa(l), c = Ht(t, l, e, s);
      return o(), ll(), c;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const sl = (e) => (t, l = kt) => {
  (!oa || e === "sp") && ln(e, (...n) => t(...n), l);
}, Nu = sl("bm"), Tt = sl("m"), ju = sl(
  "bu"
), Gs = sl("u"), li = sl(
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
      xi(a[e] || i[e], t) || // global registration
      xi(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function xi(e, t) {
  return e && (e[t] || e[Ot(t)] || e[Qa(Ot(t))]);
}
function ie(e, t, l, n) {
  let a;
  const i = l, s = Te(e);
  if (s || ot(e)) {
    const o = s && Ol(e);
    let c = !1, r = !1;
    o && (c = !Rt(e), r = vl(e), e = en(e)), a = new Array(e.length);
    for (let d = 0, h = e.length; d < h; d++)
      a[d] = t(
        c ? r ? Ua(vt(e[d])) : vt(e[d]) : e[d],
        d,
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
        (o, c) => t(o, c, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let c = 0, r = o.length; c < r; c++) {
        const d = o[c];
        a[c] = t(e[d], d, c, i);
      }
    }
  else
    a = [];
  return a;
}
function $t(e, t, l = {}, n, a) {
  if (mt.ce || mt.parent && Ml(mt.parent) && mt.parent.ce) {
    const r = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), u(), ve(
      L,
      null,
      [N("slot", l, n && n())],
      r ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), u();
  const s = i && eo(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, c = ve(
    L,
    {
      key: (o && !qt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), i && i._c && (i._d = !0), c;
}
function eo(e) {
  return e.some((t) => sa(t) ? !(t.type === al || t.type === L && !eo(t.children)) : !0) ? e : null;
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
      ei(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Bl.bind(e.proxy)),
    $watch: (e) => dr.bind(e)
  })
), mn = (e, t) => e !== Ge && !e.__isScriptSetup && Ye(e, t), Bu = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: c } = e;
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
        if (a !== Ge && Ye(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (r = e.propsOptions[0]) && Ye(r, t)
        )
          return s[t] = 3, i[t];
        if (l !== Ge && Ye(l, t))
          return s[t] = 4, l[t];
        Un && (s[t] = 0);
      }
    }
    const d = _l[t];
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
    const { data: n, setupState: a, ctx: i } = e;
    return mn(a, t) ? (a[t] = l, !0) : n !== Ge && Ye(n, t) ? (n[t] = l, !0) : Ye(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let c, r;
    return !!(l[o] || e !== Ge && o[0] !== "$" && Ye(e, o) || mn(t, o) || (c = i[0]) && Ye(c, o) || Ye(n, o) || Ye(_l, o) || Ye(a.config.globalProperties, o) || (r = s.__cssModules) && r[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Ye(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function Ma(e) {
  return Te(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ft(e, t) {
  return !e || !t ? e || t : Te(e) && Te(t) ? e.concat(t) : pt({}, Ma(e), Ma(t));
}
let Un = !0;
function zu(e) {
  const t = lo(e), l = e.proxy, n = e.ctx;
  Un = !1, t.beforeCreate && Vi(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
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
    activated: C,
    deactivated: V,
    beforeDestroy: b,
    beforeUnmount: U,
    destroyed: O,
    unmounted: k,
    render: j,
    renderTracked: M,
    renderTriggered: J,
    errorCaptured: B,
    serverPrefetch: oe,
    // public API
    expose: re,
    inheritAttrs: ge,
    // assets
    components: H,
    directives: ne,
    filters: _
  } = t;
  if (r && Wu(r, n, null), s)
    for (const q in s) {
      const w = s[q];
      Ne(w) && (n[q] = w.bind(l));
    }
  if (a) {
    const q = a.call(l, l);
    et(q) && (e.data = Qn(q));
  }
  if (Un = !0, i)
    for (const q in i) {
      const w = i[q], x = Ne(w) ? w.bind(l, l) : Ne(w.get) ? w.get.bind(l, l) : zt, S = !Ne(w) && Ne(w.set) ? w.set.bind(l) : zt, $ = ee({
        get: x,
        set: S
      });
      Object.defineProperty(n, q, {
        enumerable: !0,
        configurable: !0,
        get: () => $.value,
        set: (ae) => $.value = ae
      });
    }
  if (o)
    for (const q in o)
      to(o[q], n, l, q);
  if (c) {
    const q = Ne(c) ? c.call(l) : c;
    Reflect.ownKeys(q).forEach((w) => {
      Yu(w, q[w]);
    });
  }
  d && Vi(d, e, "c");
  function Ie(q, w) {
    Te(w) ? w.forEach((x) => q(x.bind(l))) : w && q(w.bind(l));
  }
  if (Ie(Nu, h), Ie(Tt, p), Ie(ju, g), Ie(Gs, y), Ie(Ou, C), Ie(Ru, V), Ie(Fu, B), Ie(Lu, M), Ie(qu, J), Ie(li, U), Ie(Gt, k), Ie(Du, oe), Te(re))
    if (re.length) {
      const q = e.exposed || (e.exposed = {});
      re.forEach((w) => {
        Object.defineProperty(q, w, {
          get: () => l[w],
          set: (x) => l[w] = x,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  j && e.render === zt && (e.render = j), ge != null && (e.inheritAttrs = ge), H && (e.components = H), ne && (e.directives = ne), oe && Hs(e);
}
function Wu(e, t, l = zt) {
  Te(e) && (e = An(e));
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
function Vi(e, t, l) {
  Ht(
    Te(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function to(e, t, l, n) {
  let a = n.includes(".") ? mo(l, n) : () => l[n];
  if (ot(e)) {
    const i = t[e];
    Ne(i) && Ke(a, i);
  } else if (Ne(e))
    Ke(a, e.bind(l));
  else if (et(e))
    if (Te(e))
      e.forEach((i) => to(i, t, l, n));
    else {
      const i = Ne(e.handler) ? e.handler.bind(l) : t[e.handler];
      Ne(i) && Ke(a, i, e);
    }
}
function lo(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let c;
  return o ? c = o : !a.length && !l && !n ? c = t : (c = {}, a.length && a.forEach(
    (r) => Na(c, r, s, !0)
  ), Na(c, t, s)), et(t) && i.set(t, c), c;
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
  data: Ii,
  props: Pi,
  emits: Pi,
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
  provide: Ii,
  inject: Ku
};
function Ii(e, t) {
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
function Jl(e, t) {
  return e ? pt(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Pi(e, t) {
  return e ? Te(e) && Te(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : pt(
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
    let c = !1;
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
      set config(d) {
      },
      use(d, ...h) {
        return s.has(d) || (d && Ne(d.install) ? (s.add(d), d.install(r, ...h)) : Ne(d) && (s.add(d), d(r, ...h))), r;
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
          const g = r._ceVNode || N(n, a);
          return g.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(g, d, p), c = !0, r._container = d, d.__vue_app__ = r, sn(g.component);
        }
      },
      onUnmount(d) {
        o.push(d);
      },
      unmount() {
        c && (Ht(
          o,
          r._instance,
          16
        ), e(null, r._container), delete r._container.__vue_app__);
      },
      provide(d, h) {
        return i.provides[d] = h, r;
      },
      runWithContext(d) {
        const h = Nl;
        Nl = r;
        try {
          return d();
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
  const n = ui();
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
  } = e, o = Xe(a), [c] = e.propsOptions;
  let r = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const d = e.vnode.dynamicProps;
      for (let h = 0; h < d.length; h++) {
        let p = d[h];
        if (an(e.emitsOptions, p))
          continue;
        const g = t[p];
        if (c)
          if (Ye(i, p))
            g !== i[p] && (i[p] = g, r = !0);
          else {
            const y = Ot(p);
            a[y] = En(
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
    oo(e, t, a, i) && (r = !0);
    let d;
    for (const h in o)
      (!t || // for camelCase
      !Ye(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = il(h)) === h || !Ye(t, d))) && (c ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[d] !== void 0) && (a[h] = En(
        c,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete a[h]);
    if (i !== o)
      for (const h in i)
        (!t || !Ye(t, h)) && (delete i[h], r = !0);
  }
  r && Zt(e.attrs, "set", "");
}
function oo(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let c in t) {
      if (Gl(c))
        continue;
      const r = t[c];
      let d;
      a && Ye(a, d = Ot(c)) ? !i || !i.includes(d) ? l[d] = r : (o || (o = {}))[d] = r : an(e.emitsOptions, c) || (!(c in n) || r !== n[c]) && (n[c] = r, s = !0);
    }
  if (i) {
    const c = Xe(l), r = o || Ge;
    for (let d = 0; d < i.length; d++) {
      const h = i[d];
      l[h] = En(
        a,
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
function En(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Ye(s, "default");
    if (o && n === void 0) {
      const c = s.default;
      if (s.type !== Function && !s.skipFactory && Ne(c)) {
        const { propsDefaults: r } = a;
        if (l in r)
          n = r[l];
        else {
          const d = fa(a);
          n = r[l] = c.call(
            null,
            t
          ), d();
        }
      } else
        n = c;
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
  let c = !1;
  if (!Ne(e)) {
    const d = (h) => {
      c = !0;
      const [p, g] = uo(h, t, !0);
      pt(s, p), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  if (!i && !c)
    return et(e) && n.set(e, Al), Al;
  if (Te(i))
    for (let d = 0; d < i.length; d++) {
      const h = Ot(i[d]);
      Ti(h) && (s[h] = Ge);
    }
  else if (i)
    for (const d in i) {
      const h = Ot(d);
      if (Ti(h)) {
        const p = i[d], g = s[h] = Te(p) || Ne(p) ? { type: p } : pt({}, p), y = g.type;
        let C = !1, V = !0;
        if (Te(y))
          for (let b = 0; b < y.length; ++b) {
            const U = y[b], O = Ne(U) && U.name;
            if (O === "Boolean") {
              C = !0;
              break;
            } else O === "String" && (V = !1);
          }
        else
          C = Ne(y) && y.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = C, g[
          1
          /* shouldCastTrue */
        ] = V, (C || Ye(g, "default")) && o.push(h);
      }
    }
  const r = [s, o];
  return et(e) && n.set(e, r), r;
}
function Ti(e) {
  return e[0] !== "$" && !Gl(e);
}
const ai = (e) => e === "_" || e === "_ctx" || e === "$stable", ni = (e) => Te(e) ? e.map(Bt) : [Bt(e)], er = (e, t, l) => {
  if (t._n)
    return t;
  const n = se((...a) => ni(t(...a)), l);
  return n._c = !1, n;
}, ro = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (ai(a)) continue;
    const i = e[a];
    if (Ne(i))
      t[a] = er(a, i, n);
    else if (i != null) {
      const s = ni(i);
      t[a] = () => s;
    }
  }
}, co = (e, t) => {
  const l = ni(t);
  e.slots.default = () => l;
}, fo = (e, t, l) => {
  for (const n in t)
    (l || !ai(n)) && (e[n] = t[n]);
}, tr = (e, t, l) => {
  const n = e.slots = io();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (fo(n, t, l), l && ys(n, "_", a, !0)) : ro(t, n);
  } else t && co(e, t);
}, lr = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Ge;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : fo(a, t, l) : (i = !t.$stable, ro(t, a)), s = t;
  } else t && (co(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !ai(o) && s[o] == null && delete a[o];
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
    createComment: c,
    setText: r,
    setElementText: d,
    parentNode: h,
    nextSibling: p,
    setScopeId: g = zt,
    insertStaticContent: y
  } = e, C = (I, A, D, Q = null, X = null, Z = null, de = void 0, ce = null, ue = !!A.dynamicChildren) => {
    if (I === A)
      return;
    I && !Hl(I, A) && (Q = We(I), ae(I, X, Z, !0), I = null), A.patchFlag === -2 && (ue = !1, A.dynamicChildren = null);
    const { type: le, ref: Pe, shapeFlag: ye } = A;
    switch (le) {
      case nn:
        V(I, A, D, Q);
        break;
      case al:
        b(I, A, D, Q);
        break;
      case xa:
        I == null && U(A, D, Q, de);
        break;
      case L:
        H(
          I,
          A,
          D,
          Q,
          X,
          Z,
          de,
          ce,
          ue
        );
        break;
      default:
        ye & 1 ? j(
          I,
          A,
          D,
          Q,
          X,
          Z,
          de,
          ce,
          ue
        ) : ye & 6 ? ne(
          I,
          A,
          D,
          Q,
          X,
          Z,
          de,
          ce,
          ue
        ) : (ye & 64 || ye & 128) && le.process(
          I,
          A,
          D,
          Q,
          X,
          Z,
          de,
          ce,
          ue,
          G
        );
    }
    Pe != null && X ? Zl(Pe, I && I.ref, Z, A || I, !A) : Pe == null && I && I.ref != null && Zl(I.ref, null, Z, I, !0);
  }, V = (I, A, D, Q) => {
    if (I == null)
      n(
        A.el = o(A.children),
        D,
        Q
      );
    else {
      const X = A.el = I.el;
      A.children !== I.children && r(X, A.children);
    }
  }, b = (I, A, D, Q) => {
    I == null ? n(
      A.el = c(A.children || ""),
      D,
      Q
    ) : A.el = I.el;
  }, U = (I, A, D, Q) => {
    [I.el, I.anchor] = y(
      I.children,
      A,
      D,
      Q,
      I.el,
      I.anchor
    );
  }, O = ({ el: I, anchor: A }, D, Q) => {
    let X;
    for (; I && I !== A; )
      X = p(I), n(I, D, Q), I = X;
    n(A, D, Q);
  }, k = ({ el: I, anchor: A }) => {
    let D;
    for (; I && I !== A; )
      D = p(I), a(I), I = D;
    a(A);
  }, j = (I, A, D, Q, X, Z, de, ce, ue) => {
    A.type === "svg" ? de = "svg" : A.type === "math" && (de = "mathml"), I == null ? M(
      A,
      D,
      Q,
      X,
      Z,
      de,
      ce,
      ue
    ) : oe(
      I,
      A,
      X,
      Z,
      de,
      ce,
      ue
    );
  }, M = (I, A, D, Q, X, Z, de, ce) => {
    let ue, le;
    const { props: Pe, shapeFlag: ye, transition: we, dirs: Se } = I;
    if (ue = I.el = s(
      I.type,
      Z,
      Pe && Pe.is,
      Pe
    ), ye & 8 ? d(ue, I.children) : ye & 16 && B(
      I.children,
      ue,
      null,
      Q,
      X,
      hn(I, Z),
      de,
      ce
    ), Se && pl(I, null, Q, "created"), J(ue, I, I.scopeId, de, Q), Pe) {
      for (const ze in Pe)
        ze !== "value" && !Gl(ze) && i(ue, ze, null, Pe[ze], Z, Q);
      "value" in Pe && i(ue, "value", null, Pe.value, Z), (le = Pe.onVnodeBeforeMount) && Lt(le, Q, I);
    }
    Se && pl(I, null, Q, "beforeMount");
    const Ue = ir(X, we);
    Ue && we.beforeEnter(ue), n(ue, A, D), ((le = Pe && Pe.onVnodeMounted) || Ue || Se) && Ct(() => {
      le && Lt(le, Q, I), Ue && we.enter(ue), Se && pl(I, null, Q, "mounted");
    }, X);
  }, J = (I, A, D, Q, X) => {
    if (D && g(I, D), Q)
      for (let Z = 0; Z < Q.length; Z++)
        g(I, Q[Z]);
    if (X) {
      let Z = X.subTree;
      if (A === Z || yo(Z.type) && (Z.ssContent === A || Z.ssFallback === A)) {
        const de = X.vnode;
        J(
          I,
          de,
          de.scopeId,
          de.slotScopeIds,
          X.parent
        );
      }
    }
  }, B = (I, A, D, Q, X, Z, de, ce, ue = 0) => {
    for (let le = ue; le < I.length; le++) {
      const Pe = I[le] = ce ? ul(I[le]) : Bt(I[le]);
      C(
        null,
        Pe,
        A,
        D,
        Q,
        X,
        Z,
        de,
        ce
      );
    }
  }, oe = (I, A, D, Q, X, Z, de) => {
    const ce = A.el = I.el;
    let { patchFlag: ue, dynamicChildren: le, dirs: Pe } = A;
    ue |= I.patchFlag & 16;
    const ye = I.props || Ge, we = A.props || Ge;
    let Se;
    if (D && yl(D, !1), (Se = we.onVnodeBeforeUpdate) && Lt(Se, D, A, I), Pe && pl(A, I, D, "beforeUpdate"), D && yl(D, !0), (ye.innerHTML && we.innerHTML == null || ye.textContent && we.textContent == null) && d(ce, ""), le ? re(
      I.dynamicChildren,
      le,
      ce,
      D,
      Q,
      hn(A, X),
      Z
    ) : de || w(
      I,
      A,
      ce,
      null,
      D,
      Q,
      hn(A, X),
      Z,
      !1
    ), ue > 0) {
      if (ue & 16)
        ge(ce, ye, we, D, X);
      else if (ue & 2 && ye.class !== we.class && i(ce, "class", null, we.class, X), ue & 4 && i(ce, "style", ye.style, we.style, X), ue & 8) {
        const Ue = A.dynamicProps;
        for (let ze = 0; ze < Ue.length; ze++) {
          const Ae = Ue[ze], st = ye[Ae], Y = we[Ae];
          (Y !== st || Ae === "value") && i(ce, Ae, st, Y, X, D);
        }
      }
      ue & 1 && I.children !== A.children && d(ce, A.children);
    } else !de && le == null && ge(ce, ye, we, D, X);
    ((Se = we.onVnodeUpdated) || Pe) && Ct(() => {
      Se && Lt(Se, D, A, I), Pe && pl(A, I, D, "updated");
    }, Q);
  }, re = (I, A, D, Q, X, Z, de) => {
    for (let ce = 0; ce < A.length; ce++) {
      const ue = I[ce], le = A[ce], Pe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ue.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ue.type === L || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Hl(ue, le) || // - In the case of a component, it could contain anything.
        ue.shapeFlag & 198) ? h(ue.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          D
        )
      );
      C(
        ue,
        le,
        Pe,
        null,
        Q,
        X,
        Z,
        de,
        !0
      );
    }
  }, ge = (I, A, D, Q, X) => {
    if (A !== D) {
      if (A !== Ge)
        for (const Z in A)
          !Gl(Z) && !(Z in D) && i(
            I,
            Z,
            A[Z],
            null,
            X,
            Q
          );
      for (const Z in D) {
        if (Gl(Z)) continue;
        const de = D[Z], ce = A[Z];
        de !== ce && Z !== "value" && i(I, Z, ce, de, X, Q);
      }
      "value" in D && i(I, "value", A.value, D.value, X);
    }
  }, H = (I, A, D, Q, X, Z, de, ce, ue) => {
    const le = A.el = I ? I.el : o(""), Pe = A.anchor = I ? I.anchor : o("");
    let { patchFlag: ye, dynamicChildren: we, slotScopeIds: Se } = A;
    Se && (ce = ce ? ce.concat(Se) : Se), I == null ? (n(le, D, Q), n(Pe, D, Q), B(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      A.children || [],
      D,
      Pe,
      X,
      Z,
      de,
      ce,
      ue
    )) : ye > 0 && ye & 64 && we && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    I.dynamicChildren ? (re(
      I.dynamicChildren,
      we,
      D,
      X,
      Z,
      de,
      ce
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (A.key != null || X && A === X.subTree) && ii(
      I,
      A,
      !0
      /* shallow */
    )) : w(
      I,
      A,
      D,
      Pe,
      X,
      Z,
      de,
      ce,
      ue
    );
  }, ne = (I, A, D, Q, X, Z, de, ce, ue) => {
    A.slotScopeIds = ce, I == null ? A.shapeFlag & 512 ? X.ctx.activate(
      A,
      D,
      Q,
      de,
      ue
    ) : _(
      A,
      D,
      Q,
      X,
      Z,
      de,
      ue
    ) : me(I, A, ue);
  }, _ = (I, A, D, Q, X, Z, de) => {
    const ce = I.component = Sr(
      I,
      Q,
      X
    );
    if (Ks(I) && (ce.ctx.renderer = G), xr(ce, !1, de), ce.asyncDep) {
      if (X && X.registerDep(ce, Ie, de), !I.el) {
        const ue = ce.subTree = N(al);
        b(null, ue, A, D), I.placeholder = ue.el;
      }
    } else
      Ie(
        ce,
        I,
        A,
        D,
        X,
        Z,
        de
      );
  }, me = (I, A, D) => {
    const Q = A.component = I.component;
    if (hr(I, A, D))
      if (Q.asyncDep && !Q.asyncResolved) {
        q(Q, A, D);
        return;
      } else
        Q.next = A, Q.update();
    else
      A.el = I.el, Q.vnode = A;
  }, Ie = (I, A, D, Q, X, Z, de) => {
    const ce = () => {
      if (I.isMounted) {
        let { next: ye, bu: we, u: Se, parent: Ue, vnode: ze } = I;
        {
          const R = vo(I);
          if (R) {
            ye && (ye.el = ze.el, q(I, ye, de)), R.asyncDep.then(() => {
              I.isUnmounted || ce();
            });
            return;
          }
        }
        let Ae = ye, st;
        yl(I, !1), ye ? (ye.el = ze.el, q(I, ye, de)) : ye = ze, we && Ca(we), (st = ye.props && ye.props.onVnodeBeforeUpdate) && Lt(st, Ue, ye, ze), yl(I, !0);
        const Y = Ai(I), K = I.subTree;
        I.subTree = Y, C(
          K,
          Y,
          // parent may have changed if it's in a teleport
          h(K.el),
          // anchor may have changed if it's in a fragment
          We(K),
          I,
          X,
          Z
        ), ye.el = Y.el, Ae === null && pr(I, Y.el), Se && Ct(Se, X), (st = ye.props && ye.props.onVnodeUpdated) && Ct(
          () => Lt(st, Ue, ye, ze),
          X
        );
      } else {
        let ye;
        const { el: we, props: Se } = A, { bm: Ue, m: ze, parent: Ae, root: st, type: Y } = I, K = Ml(A);
        yl(I, !1), Ue && Ca(Ue), !K && (ye = Se && Se.onVnodeBeforeMount) && Lt(ye, Ae, A), yl(I, !0);
        {
          st.ce && // @ts-expect-error _def is private
          st.ce._def.shadowRoot !== !1 && st.ce._injectChildStyle(Y);
          const R = I.subTree = Ai(I);
          C(
            null,
            R,
            D,
            Q,
            I,
            X,
            Z
          ), A.el = R.el;
        }
        if (ze && Ct(ze, X), !K && (ye = Se && Se.onVnodeMounted)) {
          const R = A;
          Ct(
            () => Lt(ye, Ae, R),
            X
          );
        }
        (A.shapeFlag & 256 || Ae && Ml(Ae.vnode) && Ae.vnode.shapeFlag & 256) && I.a && Ct(I.a, X), I.isMounted = !0, A = D = Q = null;
      }
    };
    I.scope.on();
    const ue = I.effect = new ws(ce);
    I.scope.off();
    const le = I.update = ue.run.bind(ue), Pe = I.job = ue.runIfDirty.bind(ue);
    Pe.i = I, Pe.id = I.uid, ue.scheduler = () => ei(Pe), yl(I, !0), le();
  }, q = (I, A, D) => {
    A.component = I;
    const Q = I.vnode.props;
    I.vnode = A, I.next = null, Zu(I, A.props, Q, D), lr(I, A.children, D), tl(), ki(I), ll();
  }, w = (I, A, D, Q, X, Z, de, ce, ue = !1) => {
    const le = I && I.children, Pe = I ? I.shapeFlag : 0, ye = A.children, { patchFlag: we, shapeFlag: Se } = A;
    if (we > 0) {
      if (we & 128) {
        S(
          le,
          ye,
          D,
          Q,
          X,
          Z,
          de,
          ce,
          ue
        );
        return;
      } else if (we & 256) {
        x(
          le,
          ye,
          D,
          Q,
          X,
          Z,
          de,
          ce,
          ue
        );
        return;
      }
    }
    Se & 8 ? (Pe & 16 && ke(le, X, Z), ye !== le && d(D, ye)) : Pe & 16 ? Se & 16 ? S(
      le,
      ye,
      D,
      Q,
      X,
      Z,
      de,
      ce,
      ue
    ) : ke(le, X, Z, !0) : (Pe & 8 && d(D, ""), Se & 16 && B(
      ye,
      D,
      Q,
      X,
      Z,
      de,
      ce,
      ue
    ));
  }, x = (I, A, D, Q, X, Z, de, ce, ue) => {
    I = I || Al, A = A || Al;
    const le = I.length, Pe = A.length, ye = Math.min(le, Pe);
    let we;
    for (we = 0; we < ye; we++) {
      const Se = A[we] = ue ? ul(A[we]) : Bt(A[we]);
      C(
        I[we],
        Se,
        D,
        null,
        X,
        Z,
        de,
        ce,
        ue
      );
    }
    le > Pe ? ke(
      I,
      X,
      Z,
      !0,
      !1,
      ye
    ) : B(
      A,
      D,
      Q,
      X,
      Z,
      de,
      ce,
      ue,
      ye
    );
  }, S = (I, A, D, Q, X, Z, de, ce, ue) => {
    let le = 0;
    const Pe = A.length;
    let ye = I.length - 1, we = Pe - 1;
    for (; le <= ye && le <= we; ) {
      const Se = I[le], Ue = A[le] = ue ? ul(A[le]) : Bt(A[le]);
      if (Hl(Se, Ue))
        C(
          Se,
          Ue,
          D,
          null,
          X,
          Z,
          de,
          ce,
          ue
        );
      else
        break;
      le++;
    }
    for (; le <= ye && le <= we; ) {
      const Se = I[ye], Ue = A[we] = ue ? ul(A[we]) : Bt(A[we]);
      if (Hl(Se, Ue))
        C(
          Se,
          Ue,
          D,
          null,
          X,
          Z,
          de,
          ce,
          ue
        );
      else
        break;
      ye--, we--;
    }
    if (le > ye) {
      if (le <= we) {
        const Se = we + 1, Ue = Se < Pe ? A[Se].el : Q;
        for (; le <= we; )
          C(
            null,
            A[le] = ue ? ul(A[le]) : Bt(A[le]),
            D,
            Ue,
            X,
            Z,
            de,
            ce,
            ue
          ), le++;
      }
    } else if (le > we)
      for (; le <= ye; )
        ae(I[le], X, Z, !0), le++;
    else {
      const Se = le, Ue = le, ze = /* @__PURE__ */ new Map();
      for (le = Ue; le <= we; le++) {
        const Re = A[le] = ue ? ul(A[le]) : Bt(A[le]);
        Re.key != null && ze.set(Re.key, le);
      }
      let Ae, st = 0;
      const Y = we - Ue + 1;
      let K = !1, R = 0;
      const Ve = new Array(Y);
      for (le = 0; le < Y; le++) Ve[le] = 0;
      for (le = Se; le <= ye; le++) {
        const Re = I[le];
        if (st >= Y) {
          ae(Re, X, Z, !0);
          continue;
        }
        let tt;
        if (Re.key != null)
          tt = ze.get(Re.key);
        else
          for (Ae = Ue; Ae <= we; Ae++)
            if (Ve[Ae - Ue] === 0 && Hl(Re, A[Ae])) {
              tt = Ae;
              break;
            }
        tt === void 0 ? ae(Re, X, Z, !0) : (Ve[tt - Ue] = le + 1, tt >= R ? R = tt : K = !0, C(
          Re,
          A[tt],
          D,
          null,
          X,
          Z,
          de,
          ce,
          ue
        ), st++);
      }
      const ut = K ? sr(Ve) : Al;
      for (Ae = ut.length - 1, le = Y - 1; le >= 0; le--) {
        const Re = Ue + le, tt = A[Re], E = A[Re + 1], z = Re + 1 < Pe ? (
          // #13559, fallback to el placeholder for unresolved async component
          E.el || E.placeholder
        ) : Q;
        Ve[le] === 0 ? C(
          null,
          tt,
          D,
          z,
          X,
          Z,
          de,
          ce,
          ue
        ) : K && (Ae < 0 || le !== ut[Ae] ? $(tt, D, z, 2) : Ae--);
      }
    }
  }, $ = (I, A, D, Q, X = null) => {
    const { el: Z, type: de, transition: ce, children: ue, shapeFlag: le } = I;
    if (le & 6) {
      $(I.component.subTree, A, D, Q);
      return;
    }
    if (le & 128) {
      I.suspense.move(A, D, Q);
      return;
    }
    if (le & 64) {
      de.move(I, A, D, G);
      return;
    }
    if (de === L) {
      n(Z, A, D);
      for (let ye = 0; ye < ue.length; ye++)
        $(ue[ye], A, D, Q);
      n(I.anchor, A, D);
      return;
    }
    if (de === xa) {
      O(I, A, D);
      return;
    }
    if (Q !== 2 && le & 1 && ce)
      if (Q === 0)
        ce.beforeEnter(Z), n(Z, A, D), Ct(() => ce.enter(Z), X);
      else {
        const { leave: ye, delayLeave: we, afterLeave: Se } = ce, Ue = () => {
          I.ctx.isUnmounted ? a(Z) : n(Z, A, D);
        }, ze = () => {
          Z._isLeaving && Z[Eu](
            !0
            /* cancelled */
          ), ye(Z, () => {
            Ue(), Se && Se();
          });
        };
        we ? we(Z, Ue, ze) : ze();
      }
    else
      n(Z, A, D);
  }, ae = (I, A, D, Q = !1, X = !1) => {
    const {
      type: Z,
      props: de,
      ref: ce,
      children: ue,
      dynamicChildren: le,
      shapeFlag: Pe,
      patchFlag: ye,
      dirs: we,
      cacheIndex: Se
    } = I;
    if (ye === -2 && (X = !1), ce != null && (tl(), Zl(ce, null, D, I, !0), ll()), Se != null && (A.renderCache[Se] = void 0), Pe & 256) {
      A.ctx.deactivate(I);
      return;
    }
    const Ue = Pe & 1 && we, ze = !Ml(I);
    let Ae;
    if (ze && (Ae = de && de.onVnodeBeforeUnmount) && Lt(Ae, A, I), Pe & 6)
      Oe(I.component, D, Q);
    else {
      if (Pe & 128) {
        I.suspense.unmount(D, Q);
        return;
      }
      Ue && pl(I, null, A, "beforeUnmount"), Pe & 64 ? I.type.remove(
        I,
        A,
        D,
        G,
        Q
      ) : le && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !le.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (Z !== L || ye > 0 && ye & 64) ? ke(
        le,
        A,
        D,
        !1,
        !0
      ) : (Z === L && ye & 384 || !X && Pe & 16) && ke(ue, A, D), Q && je(I);
    }
    (ze && (Ae = de && de.onVnodeUnmounted) || Ue) && Ct(() => {
      Ae && Lt(Ae, A, I), Ue && pl(I, null, A, "unmounted");
    }, D);
  }, je = (I) => {
    const { type: A, el: D, anchor: Q, transition: X } = I;
    if (A === L) {
      Me(D, Q);
      return;
    }
    if (A === xa) {
      k(I);
      return;
    }
    const Z = () => {
      a(D), X && !X.persisted && X.afterLeave && X.afterLeave();
    };
    if (I.shapeFlag & 1 && X && !X.persisted) {
      const { leave: de, delayLeave: ce } = X, ue = () => de(D, Z);
      ce ? ce(I.el, Z, ue) : ue();
    } else
      Z();
  }, Me = (I, A) => {
    let D;
    for (; I !== A; )
      D = p(I), a(I), I = D;
    a(A);
  }, Oe = (I, A, D) => {
    const { bum: Q, scope: X, job: Z, subTree: de, um: ce, m: ue, a: le } = I;
    Ui(ue), Ui(le), Q && Ca(Q), X.stop(), Z && (Z.flags |= 8, ae(de, I, A, D)), ce && Ct(ce, A), Ct(() => {
      I.isUnmounted = !0;
    }, A);
  }, ke = (I, A, D, Q = !1, X = !1, Z = 0) => {
    for (let de = Z; de < I.length; de++)
      ae(I[de], A, D, Q, X);
  }, We = (I) => {
    if (I.shapeFlag & 6)
      return We(I.component.subTree);
    if (I.shapeFlag & 128)
      return I.suspense.next();
    const A = p(I.anchor || I.el), D = A && A[Bs];
    return D ? p(D) : A;
  };
  let Ze = !1;
  const fe = (I, A, D) => {
    I == null ? A._vnode && ae(A._vnode, null, null, !0) : C(
      A._vnode || null,
      I,
      A,
      null,
      null,
      null,
      D
    ), A._vnode = I, Ze || (Ze = !0, ki(), qs(), Ze = !1);
  }, G = {
    p: C,
    um: ae,
    m: $,
    r: je,
    mt: _,
    mc: B,
    pc: w,
    pbc: re,
    n: We,
    o: e
  };
  return {
    render: fe,
    hydrate: void 0,
    createApp: Xu(fe)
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
function ii(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (Te(n) && Te(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = ul(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && ii(s, o)), o.type === nn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === al && !o.el && (o.el = s.el);
    }
}
function sr(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const c = e.length;
  for (n = 0; n < c; n++) {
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
function Ui(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const or = Symbol.for("v-scx"), ur = () => Sa(or);
function rr(e, t) {
  return si(
    e,
    null,
    { flush: "sync" }
  );
}
function Ke(e, t, l) {
  return si(e, t, l);
}
function si(e, t, l = Ge) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = pt({}, l), c = t && n || !t && i !== "post";
  let r;
  if (oa) {
    if (i === "sync") {
      const g = ur();
      r = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!c) {
      const g = () => {
      };
      return g.stop = zt, g.resume = zt, g.pause = zt, g;
    }
  }
  const d = kt;
  o.call = (g, y, C) => Ht(g, d, y, C);
  let h = !1;
  i === "post" ? o.scheduler = (g) => {
    Ct(g, d && d.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (g, y) => {
    y ? g() : ei(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, d && (g.id = d.uid, g.i = d));
  };
  const p = xu(e, t, o);
  return oa && (r ? r.push(p) : c && p()), p;
}
function dr(e, t, l) {
  const n = this.proxy, a = ot(e) ? e.includes(".") ? mo(n, e) : () => n[e] : e.bind(n, n);
  let i;
  Ne(t) ? i = t : (i = t.handler, l = t);
  const s = fa(this), o = si(a, i.bind(n), l);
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
function yt(e, t, l = Ge) {
  const n = ui(), a = Ot(t), i = il(t), s = ho(e, a), o = wu((c, r) => {
    let d, h = Ge, p;
    return rr(() => {
      const g = e[a];
      Pt(d, g) && (d = g, r());
    }), {
      get() {
        return c(), l.get ? l.get(d) : d;
      },
      set(g) {
        const y = l.set ? l.set(g) : g;
        if (!Pt(y, d) && !(h !== Ge && Pt(g, h)))
          return;
        const C = n.vnode.props;
        C && // check if parent has passed v-model
        (t in C || a in C || i in C) && (`onUpdate:${t}` in C || `onUpdate:${a}` in C || `onUpdate:${i}` in C) || (d = g, r()), n.emit(`update:${t}`, y), Pt(g, y) && Pt(g, h) && !Pt(y, p) && r(), h = g, p = y;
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
const ho = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ot(t)}Modifiers`] || e[`${il(t)}Modifiers`];
function cr(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Ge;
  let a = l;
  const i = t.startsWith("update:"), s = i && ho(n, t.slice(7));
  s && (s.trim && (a = l.map((d) => ot(d) ? d.trim() : d)), s.number && (a = l.map(Ta)));
  let o, c = n[o = rn(t)] || // also try camelCase event handler (#2249)
  n[o = rn(Ot(t))];
  !c && i && (c = n[o = rn(il(t))]), c && Ht(
    c,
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
    const c = (r) => {
      const d = po(r, t, !0);
      d && (o = !0, pt(s, d));
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !i && !o ? (et(e) && n.set(e, null), null) : (Te(i) ? i.forEach((c) => s[c] = null) : pt(s, i), et(e) && n.set(e, s), s);
}
function an(e, t) {
  return !e || !Xa(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ye(e, t[0].toLowerCase() + t.slice(1)) || Ye(e, il(t)) || Ye(e, t));
}
function Ai(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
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
    inheritAttrs: C
  } = e, V = Oa(e);
  let b, U;
  try {
    if (l.shapeFlag & 4) {
      const k = a || n, j = k;
      b = Bt(
        r.call(
          j,
          k,
          d,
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
          { attrs: o, slots: s, emit: c }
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
    const k = Object.keys(U), { shapeFlag: j } = O;
    k.length && j & 7 && (i && k.some(zn) && (U = mr(
      U,
      i
    )), O = Dl(O, U, !1, !0));
  }
  return l.dirs && (O = Dl(O, null, !1, !0), O.dirs = O.dirs ? O.dirs.concat(l.dirs) : l.dirs), l.transition && ti(O, l.transition), b = O, Oa(V), b;
}
const vr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Xa(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, mr = (e, t) => {
  const l = {};
  for (const n in e)
    (!zn(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function hr(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: c } = t, r = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return n ? Ei(n, s, r) : !!s;
    if (c & 8) {
      const d = t.dynamicProps;
      for (let h = 0; h < d.length; h++) {
        const p = d[h];
        if (s[p] !== n[p] && !an(r, p))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? Ei(n, s, r) : !0 : !!s;
  return !1;
}
function Ei(e, t, l) {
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
  t && t.pendingBranch ? Te(e) ? t.effects.push(...e) : t.effects.push(e) : Pu(e);
}
const L = Symbol.for("v-fgt"), nn = Symbol.for("v-txt"), al = Symbol.for("v-cmt"), xa = Symbol.for("v-stc"), ea = [];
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
function ve(e, t, l, n, a) {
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
function v(e, t = null, l = null, n = 0, a = null, i = e === L ? 0 : 1, s = !1, o = !1) {
  const c = {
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
  return o ? (oi(c, l), i & 128 && e.normalize(c)) : l && (c.shapeFlag |= ot(l) ? 8 : 16), ia > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  Et && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Et.push(c), c;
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
    return l && oi(o, l), ia > 0 && !i && Et && (o.shapeFlag & 6 ? Et[Et.indexOf(e)] = o : Et.push(o)), o.patchFlag = -2, o;
  }
  if (Ur(e) && (e = e.__vccOpts), t) {
    t = kr(t);
    let { class: o, style: c } = t;
    o && !ot(o) && (t.class = it(o)), et(c) && (_n(c) && !Te(c) && (c = pt({}, c)), t.style = rl(c));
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
  return e ? _n(e) || so(e) ? pt({}, e) : e : null;
}
function Dl(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: c } = e, r = t ? dl(a || {}, t) : a, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: r,
    key: r && bo(r),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? Te(i) ? i.concat(Va(t)) : [i, Va(t)] : Va(t)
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
  return c && n && ti(
    d,
    c.clone(d)
  ), d;
}
function W(e = " ", t = 0) {
  return N(nn, null, e, t);
}
function wr(e, t) {
  const l = N(xa, null, e);
  return l.staticCount = t, l;
}
function P(e = "", t = !1) {
  return t ? (u(), ve(al, null, e)) : N(al, null, e);
}
function Bt(e) {
  return e == null || typeof e == "boolean" ? N(al) : Te(e) ? N(
    L,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : sa(e) ? ul(e) : N(nn, null, String(e));
}
function ul(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Dl(e);
}
function oi(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (Te(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), oi(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !so(t) ? t._ctx = mt : a === 3 && mt && (mt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ne(t) ? (t = { default: t, _ctx: mt }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [W(t)]) : l = 8);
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
        s && i !== s && !(Te(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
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
    propsDefaults: Ge,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = cr.bind(null, i), e.ce && e.ce(i), i;
}
let kt = null;
const ui = () => kt || mt;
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
}, Oi = () => {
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
      if (s.then(Oi, Oi), t)
        return s.then((c) => {
          Ri(e, c);
        }).catch((c) => {
          tn(c, e, 0);
        });
      e.asyncDep = s;
    } else
      Ri(e, s);
  } else
    wo(e);
}
function Ri(e, t, l) {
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
const ee = (e, t) => $u(e, t, oa);
function pe(e, t, l) {
  try {
    ja(-1);
    const n = arguments.length;
    return n === 2 ? et(t) && !Te(t) ? sa(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && sa(l) && (l = [l]), N(e, t, l));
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
const Mi = typeof window < "u" && window.trustedTypes;
if (Mi)
  try {
    Rn = /* @__PURE__ */ Mi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Co = Rn ? (e) => Rn.createHTML(e) : (e) => e, Er = "http://www.w3.org/2000/svg", Or = "http://www.w3.org/1998/Math/MathML", Qt = typeof document < "u" ? document : null, Ni = Qt && /* @__PURE__ */ Qt.createElement("template"), Rr = {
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
      Ni.innerHTML = Co(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Ni.content;
      if (n === "svg" || n === "mathml") {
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
const ji = /\s*!important$/;
function Ia(e, t, l) {
  if (Te(l))
    l.forEach((n) => Ia(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = Lr(e, t);
    ji.test(l) ? e.setProperty(
      il(n),
      l.replace(ji, ""),
      "important"
    ) : e[n] = l;
  }
}
const Di = ["Webkit", "Moz", "ms"], pn = {};
function Lr(e, t) {
  const l = pn[t];
  if (l)
    return l;
  let n = Ot(t);
  if (n !== "filter" && n in e)
    return pn[t] = n;
  n = Qa(n);
  for (let a = 0; a < Di.length; a++) {
    const i = Di[a] + n;
    if (i in e)
      return pn[t] = i;
  }
  return t;
}
const qi = "http://www.w3.org/1999/xlink";
function Li(e, t, l, n, a, i = Go(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(qi, t.slice(6, t.length)) : e.setAttributeNS(qi, t, l) : l == null || i && !gs(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : qt(l) ? String(l) : l
  );
}
function Fi(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? Co(l) : l);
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
const Bi = Symbol("_vei");
function Br(e, t, l, n, a = null) {
  const i = e[Bi] || (e[Bi] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, c] = zr(t);
    if (n) {
      const r = i[t] = Kr(
        n,
        a
      );
      el(e, o, r, c);
    } else s && (Fr(e, o, s, c), i[t] = void 0);
  }
}
const zi = /(?:Once|Passive|Capture)$/;
function zr(e) {
  let t;
  if (zi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(zi); )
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
const Wi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Gr = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? Nr(e, n, s) : t === "style" ? qr(e, l, n) : Xa(t) ? zn(t) || Br(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Xr(e, t, n, s)) ? (Fi(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Li(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !ot(n)) ? Fi(e, Ot(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Li(e, t, n, s));
};
function Xr(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Wi(t) && Ne(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Wi(t) && ot(l) ? !1 : t in e;
}
const ml = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Te(t) ? (l) => Ca(t, l) : t;
};
function Yr(e) {
  e.target.composing = !0;
}
function Hi(e) {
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
    }), t || (el(e, "compositionstart", Yr), el(e, "compositionend", Hi), el(e, "change", Hi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[Mt] = ml(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Ta(e.value) : e.value, c = t ?? "";
    o !== c && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === c) || (e.value = c));
  }
}, La = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[Mt] = ml(l), el(e, "change", () => {
      const n = e._modelValue, a = ql(e), i = e.checked, s = e[Mt];
      if (Te(n)) {
        const o = Kn(n, a), c = o !== -1;
        if (i && !c)
          s(n.concat(a));
        else if (!i && c) {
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
  mounted: Ki,
  beforeUpdate(e, t, l) {
    e[Mt] = ml(l), Ki(e, t, l);
  }
};
function Ki(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (Te(t))
    a = Kn(t, n.props.value) > -1;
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
    Ji(e, t);
  },
  beforeUpdate(e, t, l) {
    e[Mt] = ml(l);
  },
  updated(e, { value: t }) {
    e._assigning || Ji(e, t);
  }
};
function Ji(e, t) {
  const l = e.multiple, n = Te(t);
  if (!(l && !n && !Fl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = ql(s);
      if (l)
        if (n) {
          const c = typeof o;
          c === "string" || c === "number" ? s.selected = t.some((r) => String(r) === String(o)) : s.selected = Kn(t, o) > -1;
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
}, qe = (e, t) => {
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
let Gi;
function ld() {
  return Gi || (Gi = ar(td));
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
const id = ["width", "height"], sd = ["innerHTML"], od = ["href"], Fe = {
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
      F(t) ? (u(), m("g", {
        key: 0,
        innerHTML: F(t)[e.name]
      }, null, 8, sd)) : (u(), m("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, od))
    ], 8, id));
  }
}, ud = ["aria-labelledby"], rd = { class: "between" }, dd = ["id"], Kt = {
  __name: "Overlay",
  props: /* @__PURE__ */ ft({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue"), l = T(), n = ca();
    let a;
    return li(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Ke(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (u(), m("dialog", {
      ref_key: "el",
      ref: l,
      class: it(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": F(n),
      onClose: s[2] || (s[2] = (o) => {
        var c;
        t.value = !1, (c = F(a)) == null || c.focus();
      }),
      onClick: s[3] || (s[3] = qe((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", rd, [
          v("h2", { id: F(n) }, f(e.title), 9, dd),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = qe((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = qe(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        $t(i.$slots, "default")
      ])
    ], 42, ud));
  }
}, cd = {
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
}, Xi = {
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
}, At = (e, t) => t(cd[e] || Io[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), fd = {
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
function vd(e, t, l, n, a, i) {
  var o, c;
  const s = [];
  for (const [r, d] of Object.entries(e.paths))
    if (!(r === "/admin/api/ticket-assignees" || r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") && t !== "order" || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(r)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !a && r.startsWith("/signing-keys/"))))
      for (const [h, p] of Object.entries(d)) {
        if (!n && h !== "get") continue;
        const g = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((j) => !j.startsWith("{")), y = g[0], C = g.at(-1), V = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], b = l(
          fd[r] || (Xi[C] ? (["keys", "Preferences"].includes(C) ? V + " " : "") + Xi[C] : g.length > 1 ? V + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[C] || C) : V) + " " + (Io[y] || { api: "فروشگاه", media: "رسانه" }[y] || y),
          h.toUpperCase() + " · " + g.join(" / ")
        ), U = ((o = p.requestBody) == null ? void 0 : o.content) || {};
        let O = Mn(e, ((c = U["application/json"]) == null ? void 0 : c.schema) || {});
        if (r === "/attributions/record" && t === "referral") {
          const { purchaseId: j, code: M } = O.properties;
          O = { type: "object", properties: { purchaseId: j, code: M }, required: ["purchaseId", "code"] };
        }
        const k = (p.parameters || []).filter(
          (j) => ["path", "query"].includes(j.in) && !(r === "/tickets/search" && j.name === "preview")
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
async function Je(e, t = "get", l) {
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
const md = ["aria-label", "disabled"], hd = ["src"], pd = {
  key: 0,
  dir: "ltr"
}, yd = { class: "portrait-editor" }, gd = ["src"], bd = ["disabled"], kd = ["disabled"], wd = {
  key: 0,
  role: "alert"
}, Cd = ["disabled"], gn = "/admin/api/me", $d = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = T(), l = T({}), n = T(!1), a = T(!1), i = T("");
    async function s() {
      i.value = "";
      try {
        t.value = await Je(gn);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    }
    Tt(s);
    async function o(r) {
      const d = r.target.files[0];
      if (r.target.value = "", !d) return;
      a.value = !0, i.value = "";
      let h;
      try {
        if (d.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(d.type)) throw Error();
        h = await createImageBitmap(d);
        const p = document.createElement("canvas"), g = Math.min(h.width, h.height);
        p.width = p.height = 256;
        const y = p.getContext("2d");
        y.fillStyle = "#fff", y.fillRect(0, 0, 256, 256), y.drawImage(h, (h.width - g) / 2, (h.height - g) / 2, g, g, 0, 0, 256, 256), l.value.portrait = p.toDataURL("image/jpeg", 0.88).split(",")[1];
      } catch {
        i.value = e.t("تصویر معتبر تا ۸ مگابایت انتخاب کنید.", "Choose an image up to 8 MiB.");
      } finally {
        h == null || h.close(), a.value = !1;
      }
    }
    async function c() {
      if (!a.value) {
        a.value = !0;
        try {
          const r = { name: (l.value.name || "").trim(), phone: (l.value.phone || "").replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (r.portrait = l.value.portrait), await Je(gn, "put", r), t.value = await Je(gn), n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (r, d) => {
      var h, p, g, y;
      return u(), m(L, null, [
        v("button", {
          class: "profile-button",
          "aria-haspopup": "dialog",
          "aria-label": e.t("نمایهٔ من", "My profile") + " " + (((h = t.value) == null ? void 0 : h.name) || ""),
          disabled: !t.value && !i.value,
          onClick: d[0] || (d[0] = (C) => t.value ? (l.value = { ...t.value }, i.value = "", n.value = !0) : s())
        }, [
          (p = t.value) != null && p.portrait ? (u(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, hd)) : (u(), ve(Fe, {
            key: 1,
            class: "staff-placeholder",
            name: "user-round",
            size: 24
          })),
          v("span", null, [
            v("b", null, f(e.t("کاروانک", "Carvanak")), 1),
            v("small", null, f(((g = t.value) == null ? void 0 : g.name) || (!t.value && i.value ? e.t("تلاش دوباره", "Retry") : e.t("نمایهٔ من", "My profile"))), 1),
            (y = t.value) != null && y.phone ? (u(), m("bdi", pd, f(t.value.phone), 1)) : P("", !0)
          ])
        ], 8, md),
        N(Kt, {
          modelValue: n.value,
          "onUpdate:modelValue": d[5] || (d[5] = (C) => n.value = C),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: se(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: qe(c, ["prevent"])
            }, [
              v("div", yd, [
                l.value.portrait ? (u(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, gd)) : (u(), ve(Fe, {
                  key: 1,
                  class: "staff-placeholder",
                  name: "user-round",
                  size: 32
                })),
                v("input", {
                  hidden: "",
                  ref: "photoInput",
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp",
                  onChange: o
                }, null, 544),
                v("button", {
                  type: "button",
                  disabled: a.value,
                  onClick: d[1] || (d[1] = (C) => r.$refs.photoInput.click())
                }, f(e.t("انتخاب عکس", "Choose photo")), 9, bd),
                l.value.portrait ? (u(), m("button", {
                  key: 2,
                  type: "button",
                  disabled: a.value,
                  onClick: d[2] || (d[2] = (C) => l.value.portrait = "")
                }, f(e.t("حذف عکس", "Remove photo")), 9, kd)) : P("", !0)
              ]),
              v("label", null, [
                W(f(e.t("نام و نام خانوادگی", "Full name")), 1),
                be(v("input", {
                  "onUpdate:modelValue": d[3] || (d[3] = (C) => l.value.name = C),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [He, l.value.name]
                ])
              ]),
              v("label", null, [
                W(f(e.t("شماره تماس", "Phone")), 1),
                be(v("input", {
                  "onUpdate:modelValue": d[4] || (d[4] = (C) => l.value.phone = C),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [He, l.value.phone]
                ])
              ]),
              i.value ? (u(), m("p", wd, f(i.value), 1)) : P("", !0),
              v("button", { disabled: a.value }, f(e.t("ذخیره", "Save")), 9, Cd)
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
function Sd(e, t, l) {
  const n = e.closest(".admin-search"), a = document.createElement("div"), i = document.createElement("div"), s = document.createElement("div");
  a.className = "workspace-results", a.hidden = !0, i.id = "workspace-options", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", l("بخش‌های مدیریت", "Workspaces")), s.className = "search-empty", s.setAttribute("role", "status"), a.append(i, s), n.append(a), e.setAttribute("role", "combobox"), e.setAttribute("aria-autocomplete", "list"), e.setAttribute("aria-expanded", "false"), e.setAttribute("aria-controls", i.id);
  const o = t.map((C) => {
    var O, k, j;
    const V = C.textContent.trim(), b = ((j = (k = (O = C.closest("details")) == null ? void 0 : O.querySelector("summary")) == null ? void 0 : k.firstChild) == null ? void 0 : j.textContent) || "", U = C.hash === "#support" ? "تیکت ticket" : C.hash === "#payments" ? "کیف پول wallet" : "";
    return { link: C, title: V, group: b, terms: [V, b, C.hash.slice(1), U].map(jt) };
  });
  let c = -1, r = [];
  function d() {
    c = -1, a.hidden = !0, e.removeAttribute("aria-activedescendant"), e.setAttribute("aria-expanded", "false");
  }
  function h() {
    e.value = "", d();
  }
  function p(C) {
    var b;
    if (!r.length) return;
    (b = i.children[c]) == null || b.setAttribute("aria-selected", "false"), c = (C + r.length) % r.length;
    const V = i.children[c];
    V.setAttribute("aria-selected", "true"), e.setAttribute("aria-activedescendant", V.id), V.scrollIntoView({ block: "nearest" });
  }
  function g(C) {
    var b;
    const V = (b = r[C]) == null ? void 0 : b.link;
    V && (h(), V.click(), e.blur());
  }
  function y() {
    const C = jt(e.value);
    if (!C) return d();
    r = o.filter((V) => V.terms.some((b) => b.includes(C))).sort((V, b) => Number(b.terms[0].includes(C)) - Number(V.terms[0].includes(C))), i.replaceChildren(), c = -1, e.removeAttribute("aria-activedescendant"), r.forEach(({ title: V, group: b }, U) => {
      const O = document.createElement("div");
      if (O.id = "workspace-option-" + U, O.setAttribute("role", "option"), O.setAttribute("aria-selected", "false"), O.textContent = V, b) {
        const k = document.createElement("small");
        k.textContent = b, O.append(k);
      }
      O.onclick = () => g(U), i.append(O);
    }), s.hidden = r.length > 0, s.textContent = r.length ? "" : l("بخشی پیدا نشد. نام کوتاه‌تری بنویسید.", "No match. Try a shorter name."), a.hidden = !1, a.scrollTop = 0, e.setAttribute("aria-expanded", "true"), p(0);
  }
  a.onmousedown = (C) => C.preventDefault(), e.addEventListener("input", y), e.addEventListener("focus", y), e.addEventListener("blur", d), e.addEventListener("keydown", (C) => {
    if (!C.isComposing) {
      if (C.key === "Escape") {
        C.preventDefault(), h();
        return;
      }
      a.hidden || (C.key === "Enter" && (C.preventDefault(), g(c)), (C.key === "ArrowDown" || C.key === "ArrowUp") && (C.preventDefault(), p(c + (C.key === "ArrowDown" ? 1 : -1))));
    }
  });
  for (const C of t) C.addEventListener("click", h);
}
const xd = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function Vd(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((r) => r.hash !== "#overview"));
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem(n) || "{}") || {};
  } catch {
  }
  function c() {
    try {
      localStorage.setItem(n, JSON.stringify(o));
    } catch {
    }
  }
  for (const [r, d, h] of [...xd, ["سایر", "Other", ""]]) {
    const p = [...s].filter((U) => !h || h.split(" ").includes(U.hash.slice(1)));
    if (!p.length) continue;
    const g = document.createElement("details"), y = document.createElement("summary");
    g.dataset.group = d, y.textContent = l(r, d);
    const C = document.createElement("small");
    C.className = "nav-count", C.textContent = p.length.toLocaleString(document.documentElement.lang), y.append(C), g.append(y);
    const V = /* @__PURE__ */ new Map(), b = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const U of p) {
      const O = U.dataset.module || "";
      if (d === "Locations" || !b[O] || p.filter((k) => k.dataset.module === O).length < 2) {
        g.append(U);
        continue;
      }
      if (!V.has(O)) {
        const k = document.createElement("details"), j = document.createElement("summary");
        k.dataset.group = d + "-" + O;
        const M = document.createElement("span");
        M.textContent = b[O], M.className = "branch-title", j.append(M), k.append(j), g.append(k), V.set(O, k), i.push(k), k.open = o[k.dataset.group] ?? !0, o[k.dataset.group] = k.open, j.addEventListener("click", () => {
          o[k.dataset.group] = !k.open, c();
        });
      }
      V.get(O).append(U);
    }
    for (const U of p) s.delete(U);
    g.open = o[d] ?? i.length === 0, o[d] = g.open, y.addEventListener("click", () => {
      o[d] = !g.open, c();
    }), i.push(g), e.append(g);
  }
  return Sd(t, a, l), function(d) {
    var h;
    for (const p of a)
      if (p.hash === d) {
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
const Id = ["for"], Pd = { class: "ck-entry" }, Td = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Ud = ["disabled"], Ad = ["aria-label", "disabled"], Ed = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Od = ["role", "aria-label"], Rd = { key: 0 }, Md = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], Nd = { "aria-hidden": "true" }, jd = {
  key: 0,
  role: "status"
}, Dd = {
  key: 0,
  class: "ck-chips"
}, qd = ["disabled", "aria-label", "onClick"], Ld = {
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
    const l = e, n = yt(e, "modelValue"), a = t, i = ca(), s = T(), o = T(), c = T(!1), r = T(""), d = T(-1), h = ee(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), p = ee(
      () => l.options.map(
        (H) => typeof H == "string" ? { value: H, label: H } : H
      )
    ), g = ee(
      () => new Map(p.value.map((H) => [H.value, H.label]))
    ), y = ee(
      () => p.value.map((H) => {
        const ne = l.grouped ? H.group || "سایر" : "";
        return {
          item: H,
          key: ne,
          term: jt(H.label + " " + ne + " " + (H.keywords || ""))
        };
      })
    ), C = ee(() => {
      const H = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const ne = jt(r.value);
      for (const { item: me, key: Ie, term: q } of y.value)
        q.includes(ne) && (H.has(Ie) || H.set(Ie, []), H.get(Ie).push(me));
      let _ = 0;
      return Array.from(H, ([me, Ie]) => ({
        name: me,
        rows: Ie.map((q) => ({ ...q, index: _++ }))
      }));
    }), V = ee(() => C.value.flatMap((H) => H.rows)), b = (H) => h.value.includes(H.value), U = (H) => H.disabled || !b(H) && l.multiple && l.max != null && h.value.length >= l.max, O = ee(() => V.value.filter((H) => !U(H)));
    function k(H) {
      d.value = H, Bl(
        () => {
          var ne, _;
          return (_ = (ne = s.value) == null ? void 0 : ne.querySelector('[data-active="true"]')) == null ? void 0 : _.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function j() {
      var H;
      k(((H = O.value.find(b) || O.value[0]) == null ? void 0 : H.index) ?? -1);
    }
    Ke(O, () => {
      c.value && j();
    }), Ke(r, (H) => a("search", H)), Ke(
      () => l.disabled,
      (H) => {
        H && J();
      }
    );
    function M() {
      l.disabled || c.value || (c.value = !0, j());
    }
    function J() {
      c.value = !1, r.value = "", d.value = -1;
    }
    function B(H) {
      n.value = h.value.filter((ne) => ne !== H), o.value.focus();
    }
    function oe(H) {
      !H || U(H) || (l.multiple ? (b(H) ? B(H.value) : n.value = [...h.value, H.value], r.value = "") : (n.value = H.value, J()), o.value.focus());
    }
    function re(H) {
      if (H.isComposing) return;
      if (H.key === "Backspace" && l.multiple && !r.value && h.value.length) {
        H.preventDefault(), B(h.value.at(-1));
        return;
      }
      if (H.key === "Escape" && c.value) {
        H.preventDefault(), H.stopPropagation(), J();
        return;
      }
      if (H.key === "Tab") {
        J();
        return;
      }
      if (H.key === "Enter" || !l.searchable && H.key === " ") {
        H.preventDefault(), c.value ? oe(V.value[d.value]) : M();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(H.key) || l.searchable && ["Home", "End"].includes(H.key) && r.value)
        return;
      H.preventDefault();
      const ne = O.value, _ = c.value;
      if (M(), !ne.length) return;
      const me = ne.findIndex((q) => q.index === d.value), Ie = H.key === "Home" ? 0 : H.key === "End" ? ne.length - 1 : _ ? (me + (H.key === "ArrowDown" ? 1 : -1) + ne.length) % ne.length : H.key === "ArrowUp" ? ne.length - 1 : Math.max(me, 0);
      k(ne[Ie].index);
    }
    function ge(H) {
      var ne;
      !s.value.contains(H.target) && !((ne = s.value.closest("dialog")) != null && ne.contains(H.target)) && J();
    }
    return Tt(() => document.addEventListener("pointerdown", ge)), Gt(() => document.removeEventListener("pointerdown", ge)), (H, ne) => (u(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: ne[5] || (ne[5] = (_) => {
        s.value.contains(_.relatedTarget) || J();
      })
    }, [
      v("label", { for: F(i) }, f(e.label), 9, Id),
      v("div", Pd, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((_) => _ != null && _ !== ""),
          id: F(i),
          "aria-expanded": c.value,
          "aria-controls": F(i) + "-list",
          "aria-activedescendant": c.value && d.value >= 0 ? F(i) + "-opt" + d.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: c.value && e.searchable ? r.value : e.multiple ? "" : g.value.get(n.value) ?? n.value ?? "",
          placeholder: c.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: re,
          onClick: M,
          onInput: ne[0] || (ne[0] = (_) => {
            M(), r.value = _.target.value;
          })
        }, null, 40, Td),
        e.clearable && h.value.length ? (u(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: ne[1] || (ne[1] = (_) => {
            n.value = e.multiple ? [] : null, J(), o.value.focus();
          })
        }, " × ", 8, Ud)) : P("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": c.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: ne[2] || (ne[2] = qe(() => {
          }, ["prevent"])),
          onClick: ne[3] || (ne[3] = (_) => {
            o.value.focus(), c.value ? J() : M();
          })
        }, [...ne[6] || (ne[6] = [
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
        ])], 40, Ad)
      ]),
      be(v("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: F(i) + "-list",
        onMousedown: ne[4] || (ne[4] = qe(() => {
        }, ["prevent"]))
      }, [
        (u(!0), m(L, null, ie(C.value, (_) => (u(), m("div", {
          key: _.name,
          role: _.name ? "group" : void 0,
          "aria-label": _.name || void 0
        }, [
          _.name ? (u(), m("strong", Rd, f(_.name), 1)) : P("", !0),
          (u(!0), m(L, null, ie(_.rows, (me) => (u(), m("div", {
            key: me.value,
            "data-value": me.value,
            role: "option",
            id: F(i) + "-opt" + me.index,
            "aria-selected": b(me),
            "aria-disabled": !!U(me),
            "data-active": d.value === me.index,
            onClick: (Ie) => oe(me)
          }, [
            W(f(me.label), 1),
            v("span", Nd, f(b(me) ? "✓" : ""), 1)
          ], 8, Md))), 128))
        ], 8, Od))), 128)),
        V.value.length ? P("", !0) : (u(), m("p", jd, f(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Ed), [
        [$l, c.value]
      ]),
      e.multiple && h.value.length ? (u(), m("div", Dd, [
        (u(!0), m(L, null, ie(h.value, (_) => (u(), m("span", {
          class: "pill",
          key: _
        }, [
          W(f(g.value.get(_) ?? _), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(_) ?? _),
            onClick: (me) => B(_)
          }, " × ", 8, qd)
        ]))), 128))
      ])) : P("", !0),
      e.multiple && e.max != null ? (u(), m("small", Ld, f(h.value.length) + " از " + f(e.max) + " انتخاب شده", 1)) : P("", !0)
    ], 544));
  }
}, Qe = {
  __name: "SelectBox",
  setup(e) {
    const t = T(), l = Tl([]), n = T(), a = T(""), i = T(!1), s = T(!1);
    let o = "";
    function c() {
      var y, C, V;
      const d = (y = t.value) == null ? void 0 : y.querySelector("select");
      if (!d) return;
      const h = Array.from(d.options, (b, U) => ({ label: b.label, value: U, disabled: b.disabled })), p = JSON.stringify(h);
      p !== o && (l.value = h, o = p), n.value = d.selectedIndex < 0 ? null : d.selectedIndex, i.value = d.disabled, s.value = d.required && !d.value;
      const g = d.closest("label");
      a.value = d.getAttribute("aria-label") || ((V = (C = g == null ? void 0 : g.firstChild) == null ? void 0 : C.textContent) == null ? void 0 : V.trim()) || d.name || "انتخاب";
    }
    function r(d) {
      const h = t.value.querySelector("select");
      h.selectedIndex = d, h.dispatchEvent(new Event("change", { bubbles: !0 })), Bl(c);
    }
    return Tt(c), Gs(c), (d, h) => (u(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      v("span", {
        hidden: "",
        onChange: c,
        onInvalidCapture: h[0] || (h[0] = qe((p) => {
          var g;
          return (g = t.value.querySelector("input")) == null ? void 0 : g.focus();
        }, ["prevent"]))
      }, [
        $t(d.$slots, "default")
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
}, Fd = { class: "dt-photo" }, Bd = ["src", "alt"], Yi = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = T(!1);
    return Ke(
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
      }, null, 40, Bd)) : (u(), ve(Fe, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function zd(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = jt(l), o = t.filter((h) => h.searchable !== !1), c = [];
  for (const { key: h, type: p } of t) {
    const g = n[h];
    if (g != null) {
      if (p === "number" || p === "date") {
        const y = p === "number" ? (C) => Number(
          String(C).replace(/[۰-۹٠-٩]/g, (V) => V.charCodeAt(0) & 15)
        ) : String;
        for (const C of ["min", "max"]) {
          if (g[C] == null || g[C] === "") continue;
          const V = y(g[C]);
          c.push(
            (b) => b[h] != null && b[h] !== "" && (C === "min" ? y(b[h]) >= V : y(b[h]) <= V)
          );
        }
      } else if (Array.isArray(g)) {
        if (g.length) {
          const y = new Set(g);
          c.push((C) => y.has(C[h]));
        }
      } else if (jt(g)) {
        const y = jt(g);
        c.push((C) => jt(C[h]).includes(y));
      }
    }
  }
  const r = s || c.length ? e.filter(
    (h) => c.every((p) => p(h)) && (!s || o.some((p) => jt(h[p.key]).includes(s)))
  ) : e;
  if (!a.length) return r;
  const d = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return r.slice().sort((h, p) => {
    for (const { key: g, desc: y } of a) {
      const C = h[g], V = p[g];
      if (C == null && V == null) continue;
      if (C == null || V == null) return C == null ? 1 : -1;
      const b = typeof C == "number" && typeof V == "number" ? C - V : d(C, V);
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
  return pe(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && pe(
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
const Nn = ({ skeleton: e, label: t = "در حال بارگذاری" }) => pe("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  pe("span", { class: e ? "ck-hidden" : "ck-spin" }),
  pe("span", { class: e ? "ck-hidden" : "" }, t)
]);
Nn.props = { skeleton: Boolean, label: String };
const ri = ({ title: e }, { slots: t }) => {
  var l, n;
  return pe("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    pe("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
ri.props = ["title"];
const va = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (c, r) => pe(
    "button",
    {
      type: "button",
      "aria-label": r || (a === "fa" ? "صفحهٔ " : "Page ") + c.toLocaleString(a),
      disabled: c < 1 || c > t || l && !!r && c === e,
      "aria-current": !r && e === c ? "page" : void 0,
      onClick: () => i("update:modelValue", c)
    },
    r ? pe("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(r) === (a === "fa") ? "rotate(180deg)" : "none" } }, [pe("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(r) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : c.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return pe("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (c, r) => s(o + r)),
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
    Ke(l, (c) => {
      clearTimeout(a), n.value = c;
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
    return Gt(() => clearTimeout(a)), (c, r) => (u(), m("label", Jd, [
      $t(c.$slots, "default"),
      be(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (d) => n.value = d),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          nl(qe(i, ["prevent"]), ["enter"]),
          nl(qe(s, ["prevent"]), ["esc"])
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
const Qi = un(1200), Zi = un(1600) - 1, kn = (e) => (e % 7 + 12) % 7;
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
    const t = e, l = ee(
      () => t.calendar === "gregory" ? To : lc
    ), n = (w) => l.value.parts(w), a = (w, x) => l.value.start(w, x), i = (w) => l.value.display(w), s = (w) => l.value.parse(w), o = ee(() => l.value.months), c = yt(e, "modelValue"), r = ca(), d = T(), h = T(), p = T(""), g = T(""), y = T(bn()), C = T(bn()), V = ee(
      () => t.min ? Math.max(Qi, ka(t.min)) : Qi
    ), b = ee(
      () => t.max ? Math.min(Zi, ka(t.max)) : Zi
    ), U = ee(() => c.value ? ka(c.value) : null), O = ee(() => n(y.value)), k = ee(() => a(O.value.year, O.value.month)), j = ee(
      () => O.value.month === 12 ? a(O.value.year + 1) : a(O.value.year, O.value.month + 1)
    ), M = ee(
      () => Array.from(
        { length: Math.max(0, n(b.value).year - n(V.value).year + 1) },
        (w, x) => n(V.value).year + x
      )
    );
    function J(w) {
      return w >= V.value && w <= b.value;
    }
    function B(w = "") {
      var x;
      g.value = w, (x = h.value) == null || x.setCustomValidity(w);
    }
    function oe(w) {
      B(
        w == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : J(w) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Ke(
      [c, h, l],
      ([w]) => {
        const x = w ? ka(w) : null;
        p.value = x === null ? "" : Number.isFinite(x) ? i(x) : w, w ? oe(x) : B();
      },
      { immediate: !0 }
    ), Ke([V, b], () => oe(s(p.value)));
    function re() {
      const w = s(p.value);
      oe(w), g.value || (c.value = w === null ? "" : jn(w), w !== null && (p.value = i(w)));
    }
    function ge(w) {
      J(w) && (c.value = jn(w), p.value = i(w), B(), d.value.close());
    }
    function H() {
      p.value = "", c.value = "", B(), d.value.close(), h.value.focus();
    }
    function ne(w, x = !0) {
      y.value = Math.max(V.value, Math.min(b.value, w)), x && Bl(() => {
        var S;
        return (S = d.value.querySelector('[tabindex="0"]')) == null ? void 0 : S.focus();
      });
    }
    function _() {
      C.value = bn(), d.value.showModal(), ne(Number.isFinite(U.value) ? U.value : C.value);
    }
    function me(w, x, S = !1) {
      const $ = x === 12 ? a(w + 1) : a(w, x + 1);
      ne(Math.min(a(w, x) + O.value.date - 1, $ - 1), S);
    }
    function Ie(w, x = !1) {
      const { year: S, month: $ } = n(w > 0 ? j.value : k.value - 1);
      me(S, $, x);
    }
    function q(w) {
      const x = y.value, S = getComputedStyle(d.value).direction === "rtl", $ = {
        ArrowLeft: S ? 1 : -1,
        ArrowRight: S ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -kn(x),
        End: 6 - kn(x)
      }[w.key];
      if ($ !== void 0) ne(x + $);
      else if (["PageUp", "PageDown"].includes(w.key)) {
        const ae = w.key === "PageUp" ? -1 : 1;
        w.shiftKey ? me(O.value.year + ae, O.value.month, !0) : Ie(ae, !0);
      } else return;
      w.preventDefault();
    }
    return (w, x) => (u(), m("div", ac, [
      v("label", { for: F(r) }, f(e.label), 9, nc),
      v("div", ic, [
        be(v("input", {
          ref_key: "input",
          ref: h,
          id: F(r),
          "onUpdate:modelValue": x[0] || (x[0] = (S) => p.value = S),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": F(r) + "hint",
          onInput: x[1] || (x[1] = (S) => B()),
          onInvalid: x[2] || (x[2] = (S) => oe(s(p.value))),
          onBlur: re,
          onKeydown: [
            nl(qe(re, ["prevent"]), ["enter"]),
            nl(qe(_, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, sc), [
          [He, p.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || V.value > b.value,
          onClick: _
        }, [...x[10] || (x[10] = [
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
        id: F(r) + "hint",
        "aria-live": "polite",
        class: it({ "ck-error": g.value })
      }, f(g.value || "سال / ماه / روز"), 11, uc),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: d,
        "aria-label": "انتخاب " + e.label,
        onClick: x[9] || (x[9] = qe((S) => d.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", dc, [
            v("strong", null, f(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: x[3] || (x[3] = (S) => d.value.close())
            }, " × ")
          ]),
          v("div", cc, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: k.value <= V.value,
              onClick: x[4] || (x[4] = (S) => Ie(-1))
            }, " ‹ ", 8, fc),
            N(Qe, null, {
              default: se(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: O.value.month,
                  onChange: x[5] || (x[5] = (S) => me(O.value.year, +S.target.value))
                }, [
                  (u(!0), m(L, null, ie(o.value, (S, $) => (u(), m("option", {
                    key: S,
                    value: $ + 1,
                    disabled: $ + 1 < (O.value.year === n(V.value).year ? n(V.value).month : 1) || $ + 1 > (O.value.year === n(b.value).year ? n(b.value).month : 12)
                  }, f(S), 9, mc))), 128))
                ], 40, vc)
              ]),
              _: 1
            }),
            N(Qe, null, {
              default: se(() => [
                v("select", {
                  "aria-label": "سال",
                  value: O.value.year,
                  onChange: x[6] || (x[6] = (S) => me(+S.target.value, O.value.month))
                }, [
                  (u(!0), m(L, null, ie(M.value, (S) => (u(), m("option", {
                    key: S,
                    value: S
                  }, f(F(Ul)(S)), 9, pc))), 128))
                ], 40, hc)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: j.value > b.value,
              onClick: x[7] || (x[7] = (S) => Ie(1))
            }, " › ", 8, yc)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: q
          }, [
            (u(), m(L, null, ie(["ش", "ی", "د", "س", "چ", "پ", "ج"], (S) => v("small", { key: S }, f(S), 1)), 64)),
            (u(!0), m(L, null, ie(F(kn)(k.value), (S) => (u(), m("span", {
              key: "pad" + S
            }))), 128)),
            (u(!0), m(L, null, ie(j.value - k.value, (S) => (u(), m("button", {
              type: "button",
              key: S,
              "aria-label": F(Ul)(S) + " " + o.value[O.value.month - 1] + " " + F(Ul)(O.value.year),
              tabindex: k.value + S - 1 === y.value ? 0 : -1,
              disabled: !J(k.value + S - 1),
              "aria-current": k.value + S - 1 === C.value ? "date" : void 0,
              "aria-pressed": k.value + S - 1 === U.value,
              onClick: ($) => ge(k.value + S - 1)
            }, f(F(Ul)(S)), 9, gc))), 128))
          ], 32),
          v("div", bc, [
            v("button", {
              type: "button",
              disabled: !J(C.value),
              onClick: x[8] || (x[8] = (S) => ge(C.value))
            }, " امروز", 8, kc),
            e.required ? P("", !0) : (u(), m("button", {
              key: 0,
              type: "button",
              onClick: H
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
      v("label", { for: F(l) }, f(e.label), 9, Cc),
      e.options ? (u(), ve(Qe, { key: 0 }, {
        default: se(() => [
          be(v("select", dl(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: F(l),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": F(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (u(!0), m(L, null, ie(e.options, (i) => (u(), m("option", {
              key: i,
              value: i
            }, f(i), 9, Sc))), 128))
          ], 16, $c), [
            [nt, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? be((u(), m("textarea", dl({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: F(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": F(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, xc)), [
        [He, t.value]
      ]) : be((u(), m("input", dl({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: F(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": F(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Vc)), [
        [Vo, t.value]
      ]),
      v("small", {
        id: F(l) + "-hint",
        class: it({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        W(f(e.error || e.help), 1),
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
    Ke(n, (o) => {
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
      a("apply", o), n.value = !1;
    }
    return (o, c) => n.value ? (u(), m("div", Tc, [
      n.value ? (u(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: qe(s, ["prevent"])
      }, [
        (u(!0), m(L, null, ie(e.columns, (r) => (u(), m(L, {
          key: r.key
        }, [
          r.options ? (u(), ve(Wt, {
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
            r.type === "date" ? (u(), m(L, { key: 0 }, [
              N(Ba, {
                label: "از تاریخ",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (d) => i.value[r.key].min = d
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              N(Ba, {
                label: "تا تاریخ",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (d) => i.value[r.key].max = d
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (u(), m(L, { key: 1 }, [
              N(_e, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (d) => i.value[r.key].min = d
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              N(_e, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (d) => i.value[r.key].max = d
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (u(), ve(_e, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (d) => i.value[r.key] = d
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", Ac, [
          N(at, { type: "submit" }, {
            default: se(() => [...c[1] || (c[1] = [
              W("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          N(at, {
            variant: "ghost",
            onClick: c[0] || (c[0] = (r) => {
              a("apply", {}), n.value = !1;
            })
          }, {
            default: se(() => [...c[2] || (c[2] = [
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
    function a(Y, K) {
      var R;
      !Y.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((R = window.getSelection()) != null && R.toString()) && n("open", K);
    }
    const i = yt(e, "selected"), s = ee(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = T(!1), c = ca(), r = T(1), d = T(l.sizes[0]), h = T(""), p = T({}), g = T([]), y = T(/* @__PURE__ */ new Set()), C = T(!1), V = T(!1), b = Tl({ rows: [], total: 0 }), U = T(!1), O = T(!1), k = T(0), j = ee(() => l.loading || U.value), M = ee(
      () => l.error || (O.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), J = (Y) => Y.toLocaleString(l.locale), B = (Y) => Y[l.rowKey], oe = ee(
      () => l.columns.filter((Y) => Y.filterable !== !1)
    ), re = ee((Y) => {
      const K = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? g.value : [],
        filters: s.value.filters ? { ...p.value } : {}
      };
      return Y && Y.search === K.search && Y.locale === K.locale && JSON.stringify(Y.sort) === JSON.stringify(K.sort) && JSON.stringify(Y.filters) === JSON.stringify(K.filters) ? Y : K;
    }), ge = ee(() => s.value.pagination ? d.value : 0);
    Ke(
      [re, ge],
      () => {
        r.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), Ke(
      () => l.sizes,
      (Y) => {
        Y.includes(d.value) || (d.value = Y[0]);
      }
    ), Ke(
      () => s.value.selection,
      () => i.value = []
    ), Ke(
      () => s.value.multiSort,
      (Y) => {
        Y || (g.value = g.value.slice(0, 1));
      }
    );
    const H = ee(
      () => l.loadPage ? b.value.rows : zd(l.rows, l.columns, re.value)
    ), ne = ee(
      () => l.loadPage ? b.value.total : H.value.length
    ), _ = ee(
      () => ge.value ? Math.max(1, Math.ceil(ne.value / ge.value)) : 1
    );
    Ke([r], () => y.value.clear()), Ke(_, (Y) => {
      r.value > Y && (r.value = Y);
    });
    const me = ee(
      () => l.loadPage ? H.value : Wd(H.value, r.value, ge.value)
    );
    Ke(me, (Y) => n("visible", Y), { immediate: !0 }), Ke(
      [() => l.loadPage, re, r, ge, k],
      async ([Y, K, R, Ve], ut, Re) => {
        if (U.value = !1, O.value = !1, !Y) return;
        const tt = new AbortController();
        Re(() => tt.abort()), U.value = !0;
        try {
          const E = await Y(
            {
              ...K,
              sort: JSON.parse(JSON.stringify(K.sort)),
              filters: JSON.parse(JSON.stringify(K.filters)),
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
    function Ie() {
      k.value++, n("retry");
    }
    const q = ee(() => new Set(i.value)), w = ee(
      () => me.value.filter((Y) => q.value.has(B(Y))).length
    );
    function x(Y) {
      const K = new Set(i.value);
      for (const R of me.value)
        Y ? K.add(B(R)) : K.delete(B(R));
      i.value = [...K];
    }
    function S(Y, K) {
      const R = B(Y);
      i.value = s.value.selection === "single" ? [R] : K ? [...i.value, R] : i.value.filter((Ve) => Ve !== R);
    }
    function $(Y) {
      y.value.has(Y) ? y.value.delete(Y) : y.value.add(Y);
    }
    const ae = ee(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), je = T(!0);
    function Me() {
      try {
        return ae.value ? JSON.parse(localStorage.getItem(ae.value)) : null;
      } catch {
        return je.value = !1, null;
      }
    }
    const Oe = Me();
    l.sizes.includes(Oe == null ? void 0 : Oe.size) && (d.value = Oe.size);
    const ke = T(ba(l.columns, Oe));
    Ke(ae, () => {
      je.value = !0;
      const Y = Me();
      ke.value = ba(l.columns, Y), d.value = l.sizes.includes(Y == null ? void 0 : Y.size) ? Y.size : l.sizes[0];
    }), Ke(
      () => l.columns,
      (Y) => ke.value = ba(Y, ke.value)
    );
    const We = T(!1);
    Ke(
      [ke, d, We],
      ([Y, K, R]) => {
        if (ae.value && !R)
          try {
            localStorage.setItem(ae.value, JSON.stringify({ ...Y, size: K })), je.value = !0;
          } catch {
            je.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ze = ee(
      () => ["density", "hide", "reorder", "pin"].some((Y) => s.value[Y])
    ), fe = ee(() => new Map(l.columns.map((Y) => [Y.key, Y]))), G = ee(() => s.value.pin ? ke.value.pin : null), te = ee(() => (s.value.reorder ? ke.value.order : [...fe.value.keys()]).filter((K) => !s.value.hide || !ke.value.hidden.includes(K)).map((K) => fe.value.get(K)).sort((K, R) => +(R.key === G.value) - +(K.key === G.value))), I = ee(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function A(Y, K) {
      const R = ke.value.order;
      R.splice(Y + K, 0, ...R.splice(Y, 1));
    }
    function D(Y) {
      return s.value.resize ? ke.value.widths[Y.key] : Y.width || 150;
    }
    function Q(Y, K) {
      ke.value.widths[Y.key] = Math.max(100, Math.min(600, K));
    }
    function X(Y) {
      return getComputedStyle(Y).direction === "rtl";
    }
    function Z(Y, K) {
      const R = Y.currentTarget, Ve = X(R) ? -1 : 1, ut = D(K), Re = Y.clientX;
      R.setPointerCapture(Y.pointerId), We.value = !0, R.onpointermove = (tt) => Q(K, ut + Ve * (tt.clientX - Re)), R.onlostpointercapture = () => {
        R.onpointermove = null, We.value = !1;
      };
    }
    function de(Y) {
      return re.value.sort.find((K) => K.key === Y.key);
    }
    function ce(Y, K) {
      g.value = Hd(
        g.value,
        Y.key,
        s.value.multiSort && (K.shiftKey || o.value)
      );
    }
    function ue() {
      const Y = Kd(
        l.loadPage ? me.value : H.value,
        te.value.filter((R) => R.exportable !== !1)
      ), K = document.createElement("a");
      K.href = URL.createObjectURL(
        new Blob([Y], { type: "text/csv;charset=utf-8" })
      ), K.download = l.title + ".csv", K.click(), setTimeout(() => URL.revokeObjectURL(K.href), 1e3);
    }
    const le = T(), Pe = T(!1), ye = T(""), we = T(!1), Se = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Ue = ee(
      () => l.views.includes(ye.value) ? ye.value : Pe.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let ze;
    Tt(() => {
      l.views.length > 1 && (ze = new ResizeObserver(
        ([Y]) => Pe.value = Y.contentRect.width < 580
      ), ze.observe(le.value));
    }), Gt(() => ze == null ? void 0 : ze.disconnect());
    const Ae = ee(() => l.imageKey && s.value.images !== !1), st = T("");
    return (Y, K) => (u(), m("section", {
      ref_key: "host",
      ref: le,
      class: it(["dt", { "dt-more": we.value }]),
      "data-view": Ue.value,
      "data-density": s.value.density ? ke.value.density : "normal"
    }, [
      v("div", Rc, [
        v("h2", null, [
          W(f(e.title) + " ", 1),
          v("small", null, f(J(ne.value)), 1)
        ]),
        e.views.length > 1 ? (u(), m("div", Mc, [
          (u(!0), m(L, null, ie(e.views, (R) => (u(), m("button", {
            type: "button",
            key: R,
            title: Se[R][0],
            "aria-label": Se[R][0],
            "aria-pressed": Ue.value === R,
            onClick: (Ve) => ye.value = R
          }, [
            N(Fe, {
              name: Se[R][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, f(Se[R][0]), 1)
          ], 8, Nc))), 128))
        ])) : P("", !0),
        $t(Y.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || Ze.value || s.value.csv || s.value.multiSort && s.value.sort ? (u(), m("div", jc, [
        s.value.search ? (u(), ve(Xd, {
          key: 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": K[0] || (K[0] = (R) => h.value = R),
          label: "جست‌وجو در " + e.title
        }, {
          default: se(() => [
            N(Fe, {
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
          "aria-expanded": V.value,
          onClick: K[1] || (K[1] = (R) => {
            V.value = !V.value, C.value = !1, we.value = !1;
          })
        }, {
          default: se(() => [
            N(Fe, {
              name: "funnel",
              size: 16
            }),
            K[19] || (K[19] = W("فیلتر ", -1)),
            Object.keys(p.value).length ? (u(), m("span", Dc, f(J(Object.keys(p.value).length)), 1)) : P("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : P("", !0),
        Ze.value || s.value.csv || s.value.sort && s.value.multiSort ? (u(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": we.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: K[2] || (K[2] = (R) => {
            we.value = !we.value, C.value = !1, V.value = !1;
          })
        }, [
          N(Fe, { name: "ellipsis" })
        ], 8, qc)) : P("", !0),
        s.value.sort && s.value.multiSort ? be((u(), ve(at, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: K[3] || (K[3] = (R) => o.value = !o.value)
        }, {
          default: se(() => [
            N(Fe, {
              name: "list-filter",
              size: 16
            }),
            K[20] || (K[20] = W("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [$l, we.value]
        ]) : P("", !0),
        Ze.value ? be((u(), ve(at, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": C.value,
          onClick: K[4] || (K[4] = (R) => {
            C.value = !C.value, V.value = !1;
          })
        }, {
          default: se(() => [
            N(Fe, {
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
          disabled: j.value || !!M.value || !me.value.length,
          onClick: ue
        }, {
          default: se(() => [
            N(Fe, {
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
        modelValue: V.value,
        "onUpdate:modelValue": K[5] || (K[5] = (R) => V.value = R),
        columns: oe.value,
        filters: p.value,
        onApply: K[6] || (K[6] = (R) => p.value = R)
      }, null, 8, ["modelValue", "columns", "filters"])) : P("", !0),
      C.value ? (u(), m("div", Lc, [
        v("div", Fc, [
          s.value.density ? (u(), m("label", Bc, [
            K[23] || (K[23] = W("تراکم ردیف‌ها ", -1)),
            N(Qe, null, {
              default: se(() => [
                be(v("select", {
                  "onUpdate:modelValue": K[7] || (K[7] = (R) => ke.value.density = R)
                }, [...K[22] || (K[22] = [
                  v("option", { value: "compact" }, "فشرده", -1),
                  v("option", { value: "normal" }, "معمولی", -1),
                  v("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [nt, ke.value.density]
                ])
              ]),
              _: 1
            })
          ])) : P("", !0),
          s.value.pin ? (u(), m("p", zc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : P("", !0),
          (u(!0), m(L, null, ie(ke.value.order, (R, Ve) => {
            var ut, Re;
            return u(), m("div", {
              class: "dt-config",
              key: R
            }, [
              v("label", null, [
                s.value.hide ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !ke.value.hidden.includes(R),
                  disabled: te.value.length === 1 && te.value[0].key === R,
                  onChange: (tt) => ke.value.hidden = tt.target.checked ? ke.value.hidden.filter((E) => E !== R) : [...ke.value.hidden, R]
                }, null, 40, Wc)) : P("", !0),
                W(f((ut = fe.value.get(R)) == null ? void 0 : ut.label), 1)
              ]),
              s.value.pin ? (u(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": ke.value.pin === R,
                "aria-label": "ثابت کردن " + ((Re = fe.value.get(R)) == null ? void 0 : Re.label),
                onClick: (tt) => ke.value.pin = ke.value.pin === R ? null : R
              }, f(ke.value.pin === R ? "آزاد" : "ثابت"), 9, Hc)) : P("", !0),
              s.value.reorder ? (u(), m(L, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: Ve === 0,
                  "aria-label": "بالا " + R,
                  onClick: (tt) => A(Ve, -1)
                }, " ↑", 8, Kc),
                v("button", {
                  type: "button",
                  disabled: Ve === ke.value.order.length - 1,
                  "aria-label": "پایین " + R,
                  onClick: (tt) => A(Ve, 1)
                }, " ↓ ", 8, Jc)
              ], 64)) : P("", !0)
            ]);
          }), 128)),
          je.value ? P("", !0) : (u(), m("p", Gc, "ذخیرهٔ محلی در دسترس نیست.")),
          N(at, {
            variant: "outline",
            onClick: K[8] || (K[8] = (R) => {
              ke.value = F(ba)(l.columns), d.value = e.sizes[0];
            })
          }, {
            default: se(() => [...K[24] || (K[24] = [
              W("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          N(at, {
            onClick: K[9] || (K[9] = (R) => C.value = !1)
          }, {
            default: se(() => [...K[25] || (K[25] = [
              W("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : P("", !0),
      Object.keys(re.value.filters).length ? (u(), m("div", Xc, [
        (u(!0), m(L, null, ie(Object.keys(re.value.filters), (R) => {
          var Ve;
          return u(), m("button", {
            type: "button",
            class: "pill",
            key: R,
            onClick: (ut) => delete p.value[R]
          }, f((Ve = fe.value.get(R)) == null ? void 0 : Ve.label) + " × ", 9, Yc);
        }), 128))
      ])) : P("", !0),
      i.value.length && s.value.selection ? (u(), m("div", Qc, [
        v("strong", null, f(J(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !j.value && !M.value ? $t(Y.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : P("", !0),
        v("button", {
          type: "button",
          onClick: K[10] || (K[10] = (R) => i.value = [])
        }, "لغو انتخاب")
      ])) : P("", !0),
      Ue.value !== "table" ? (u(), m("div", Zc, [
        s.value.selection === "multiple" ? (u(), m("label", _c, [
          v("input", {
            type: "checkbox",
            disabled: j.value || !!M.value || !me.value.length,
            checked: !!me.value.length && w.value === me.value.length,
            indeterminate: w.value > 0 && w.value < me.value.length,
            onChange: K[11] || (K[11] = (R) => x(R.target.checked))
          }, null, 40, ef),
          K[26] || (K[26] = W(" انتخاب صفحه", -1))
        ])) : P("", !0),
        s.value.sort ? (u(), ve(Qe, { key: 1 }, {
          default: se(() => [
            be(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": K[12] || (K[12] = (R) => st.value = R),
              onChange: K[13] || (K[13] = (R) => {
                st.value ? ce(fe.value.get(st.value), R) : g.value = [], st.value = "";
              })
            }, [
              K[27] || (K[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (u(!0), m(L, null, ie(te.value.filter((R) => R.sortable !== !1), (R) => (u(), m("option", {
                key: R.key,
                value: R.key
              }, f(R.label) + " " + f(de(R) ? de(R).desc ? "↓" : "↑" : ""), 9, tf))), 128))
            ], 544), [
              [nt, st.value]
            ])
          ]),
          _: 1
        })) : P("", !0),
        (u(!0), m(L, null, ie(re.value.sort, (R) => (u(), m("button", {
          key: R.key,
          type: "button",
          class: "pill",
          onClick: (Ve) => ce(fe.value.get(R.key), Ve)
        }, f(fe.value.get(R.key).label) + " " + f(R.desc ? "↓" : "↑"), 9, lf))), 128)),
        re.value.sort.length ? (u(), m("button", {
          key: 2,
          type: "button",
          onClick: K[14] || (K[14] = (R) => g.value = [])
        }, " پاک کردن ترتیب ")) : P("", !0)
      ])) : P("", !0),
      Ue.value !== "table" && !j.value && !M.value && me.value.length ? (u(), m("div", af, [
        (u(!0), m(L, null, ie(me.value, (R) => (u(), m("article", {
          onClick: (Ve) => a(Ve, R),
          key: B(R),
          class: it({ "dt-chosen": q.value.has(B(R)) })
        }, [
          v("div", sf, [
            s.value.selection ? (u(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: F(c),
              "aria-label": "انتخاب " + B(R),
              checked: q.value.has(B(R)),
              onChange: (Ve) => S(R, Ve.target.checked)
            }, null, 40, of)) : P("", !0),
            Ae.value ? (u(), ve(Yi, {
              key: 1,
              src: R[e.imageKey],
              alt: R[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : P("", !0),
            v("div", uf, [
              $t(Y.$slots, "heading", { row: R }, () => [
                v("bdi", null, f(R[te.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? $t(Y.$slots, "actions", {
              key: 2,
              row: R
            }) : P("", !0)
          ]),
          v("dl", null, [
            (u(!0), m(L, null, ie(te.value.slice(1), (Ve) => (u(), m("div", {
              key: Ve.key
            }, [
              v("dt", null, f(Ve.label), 1),
              v("dd", null, [
                $t(Y.$slots, "cell-" + Ve.key, {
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
            "aria-expanded": y.value.has(B(R)),
            onClick: (Ve) => $(B(R))
          }, [
            W(f(y.value.has(B(R)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(Fe, {
              name: "chevron-down",
              size: 15
            })
          ], 8, rf)) : P("", !0),
          s.value.details && y.value.has(B(R)) ? (u(), m("div", df, [
            $t(Y.$slots, "details", { row: R })
          ])) : P("", !0)
        ], 10, nf))), 128))
      ])) : P("", !0),
      Ue.value === "table" ? (u(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": j.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: it({ "dt-sticky": s.value.sticky }),
          style: rl({
            width: te.value.reduce((R, Ve) => R + D(Ve), I.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            s.value.selection ? (u(), m("col", vf)) : P("", !0),
            s.value.details ? (u(), m("col", mf)) : P("", !0),
            (u(!0), m(L, null, ie(te.value, (R) => (u(), m("col", {
              key: R.key,
              style: rl({ width: D(R) + "px" })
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
                  disabled: j.value || !!M.value || !me.value.length,
                  checked: !!me.value.length && w.value === me.value.length,
                  indeterminate: w.value > 0 && w.value < me.value.length,
                  onChange: K[15] || (K[15] = (R) => x(R.target.checked))
                }, null, 40, pf)) : (u(), m("span", yf, "انتخاب"))
              ])) : P("", !0),
              s.value.details ? (u(), m("th", gf, [...K[28] || (K[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : P("", !0),
              (u(!0), m(L, null, ie(te.value, (R) => {
                var Ve;
                return u(), m("th", {
                  key: R.key,
                  scope: "col",
                  class: it({ "dt-pin": G.value === R.key }),
                  "aria-sort": de(R) && ((Ve = re.value.sort[0]) == null ? void 0 : Ve.key) === R.key ? de(R).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && R.sortable !== !1 ? (u(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (ut) => ce(R, ut),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : R.label
                  }, [
                    W(f(R.label) + " ", 1),
                    v("span", null, f(de(R) ? de(R).desc ? "↓" : "↑" : "") + f(de(R) && g.value.length > 1 ? J(g.value.indexOf(de(R)) + 1) : ""), 1)
                  ], 8, kf)) : (u(), m(L, { key: 1 }, [
                    W(f(R.label), 1)
                  ], 64)),
                  s.value.resize && R.resizable !== !1 ? (u(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + R.label,
                    "aria-valuenow": D(R),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: qe((ut) => Z(ut, R), ["prevent"]),
                    onKeydown: [
                      nl(qe((ut) => Q(R, D(R) + (X(ut.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      nl(qe((ut) => Q(R, D(R) + (X(ut.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, wf)) : P("", !0)
                ], 10, bf);
              }), 128)),
              s.value.actions ? (u(), m("th", Cf, [...K[29] || (K[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : P("", !0)
            ])
          ]),
          !j.value && !M.value ? (u(), m("tbody", $f, [
            (u(!0), m(L, null, ie(me.value, (R) => (u(), m(L, {
              key: B(R)
            }, [
              v("tr", {
                onClick: (Ve) => a(Ve, R),
                class: it({ "dt-chosen": q.value.has(B(R)) })
              }, [
                s.value.selection ? (u(), m("td", xf, [
                  v("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: F(c),
                    "aria-label": "انتخاب " + B(R),
                    checked: q.value.has(B(R)),
                    onChange: (Ve) => S(R, Ve.target.checked)
                  }, null, 40, Vf)
                ])) : P("", !0),
                s.value.details ? (u(), m("td", If, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + B(R),
                    "aria-expanded": y.value.has(B(R)),
                    onClick: (Ve) => $(B(R))
                  }, [
                    N(Fe, {
                      name: y.value.has(B(R)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Pf)
                ])) : P("", !0),
                (u(!0), m(L, null, ie(te.value, (Ve) => (u(), m("td", {
                  key: Ve.key,
                  class: it({ "dt-pin": G.value === Ve.key })
                }, [
                  Ae.value && Ve.key === te.value[0].key ? (u(), ve(Yi, {
                    key: 0,
                    src: R[e.imageKey],
                    alt: R[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : P("", !0),
                  $t(Y.$slots, "cell-" + Ve.key, {
                    row: R,
                    value: R[Ve.key]
                  }, () => [
                    v("bdi", null, f(Ve.format ? Ve.format(R[Ve.key]) : R[Ve.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (u(), m("td", Tf, [
                  v("div", Uf, [
                    $t(Y.$slots, "actions", { row: R })
                  ])
                ])) : P("", !0)
              ], 10, Sf),
              s.value.details && y.value.has(B(R)) ? (u(), m("tr", Af, [
                v("td", {
                  colspan: te.value.length + I.value
                }, [
                  $t(Y.$slots, "details", { row: R })
                ], 8, Ef)
              ])) : P("", !0)
            ], 64))), 128))
          ])) : P("", !0)
        ], 14, ff)
      ], 8, cf)) : P("", !0),
      j.value ? (u(), m("div", Of, [
        N(F(Nn), { skeleton: "" }),
        N(F(Nn))
      ])) : M.value ? (u(), m("div", Rf, [
        N(F(xl), { tone: "danger" }, {
          default: se(() => [
            W(f(M.value), 1)
          ]),
          _: 1
        }),
        N(at, {
          size: "sm",
          onClick: Ie
        }, {
          default: se(() => [...K[30] || (K[30] = [
            W("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : me.value.length ? P("", !0) : (u(), m("div", Mf, [
        N(F(ri), { title: "نتیجه‌ای پیدا نشد" }, {
          default: se(() => [
            h.value || Object.keys(re.value.filters).length ? (u(), ve(at, {
              key: 0,
              variant: "soft",
              onClick: K[16] || (K[16] = (R) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: se(() => [...K[31] || (K[31] = [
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
          N(Qe, null, {
            default: se(() => [
              be(v("select", {
                "onUpdate:modelValue": K[17] || (K[17] = (R) => d.value = R),
                "aria-label": "تعداد ردیف"
              }, [
                (u(!0), m(L, null, ie(e.sizes, (R) => (u(), m("option", {
                  key: R,
                  value: R
                }, f(J(R)), 9, Df))), 128))
              ], 512), [
                [nt, d.value]
              ])
            ]),
            _: 1
          })
        ])) : P("", !0),
        v("span", qf, f(J(ne.value ? (r.value - 1) * d.value + 1 : 0)) + " تا " + f(J(Math.min(r.value * d.value, ne.value))) + " از " + f(J(ne.value)), 1),
        _.value > 1 ? (u(), ve(F(va), {
          key: 1,
          total: _.value,
          modelValue: r.value,
          "onUpdate:modelValue": K[18] || (K[18] = (R) => r.value = R),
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
    return (a, i) => (u(), ve(Vl, {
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
      heading: se(({ row: s }) => [
        v("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, f(s.name), 9, Lf)
      ]),
      "cell-name": se(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, f(s.name), 9, Ff)
      ]),
      "cell-pages": se(({ row: s }) => [
        s.controls.length > 1 ? (u(), ve(Wt, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (u(!0), m(L, { key: 1 }, ie(s.controls, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, Bf))), 128)),
        s.controls.length ? P("", !0) : (u(), m("span", zf, "—"))
      ]),
      "cell-docs": se(({ row: s }) => [
        (u(!0), m(L, null, ie(s.references, (o) => (u(), m("a", {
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
async function di(e, t) {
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
  const { file: i, params: s, id: o } = t, c = (h, p = 0, g) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(p) }), "POST", g);
  if (a) {
    await c("cancel"), e && await hl(e, null);
    return;
  }
  let { offset: r } = await za(() => c("status"));
  for (n(r); r < i.size; ) {
    const h = i.slice(r, r + 1048576), p = await za(() => c("append", r, h));
    if (p.offset !== r + h.size) throw Error();
    r = p.offset, n(r);
  }
  const d = await c("finish");
  return e && await hl(e, null), d;
}
const _i = /* @__PURE__ */ new WeakMap();
async function Jf(e, t, l) {
  const n = [];
  for (const a of l) {
    const i = _i.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      n.push(i.key);
      continue;
    }
    const s = new URLSearchParams({ id: t, name: a.name }), c = "media:" + (await za(() => Je(e + "/tickets/upload?" + s, "post", a))).id;
    _i.set(a, { ticket: t, key: c }), n.push(c);
  }
  return n;
}
function Uo(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const Dn = /* @__PURE__ */ new WeakMap(), Ao = (e) => (t, l, n) => Je(e + "/tickets/upload" + t, l, n ? new File([n], "chunk") : void 0);
async function Gf(e) {
  const { key: t, pending: l } = await di(!1, e);
  if (l) {
    for (const n of l.jobs) Dn.set(n.file, n);
    return { key: t, ...l };
  }
}
async function es(e, t) {
  await hl(t.key, null), await Promise.allSettled(t.jobs.filter((l) => !l.asset).map((l) => Wa(null, l, Ao(e), () => {
  }, !0)));
}
async function Xf(e, t, l, n, a) {
  const { key: i } = await di(!1, t), s = l.map((d) => {
    const h = Dn.get(d);
    if ((h == null ? void 0 : h.params.id) === t) return h;
    const p = { file: d, params: { id: t, name: d.name }, id: crypto.randomUUID() };
    return Dn.set(d, p), p;
  }), o = () => hl(i, { at: Date.now(), jobs: s, text: n });
  await o();
  const c = s.reduce((d, h) => d + h.file.size, 0);
  let r = 0;
  for (const d of s) {
    if (!d.asset) {
      const h = await Wa(null, d, Ao(e), (p) => a(r + p, c));
      d.asset = "media:" + h.id, await o();
    }
    r += d.file.size;
  }
  return { attachments: s.map((d) => d.asset), clear: () => hl(i, null) };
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
    return Ke([l, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const s = i.trim().replace(/[۰-۹٠-٩]/g, (o) => o.charCodeAt(0) & 15);
      t.value.phoneNumber !== s && (t.value.phoneNumber = s, t.value.userId = "", n.value = a.value = "");
    }), Ke(l, (i, s, o) => {
      const c = t.value.phoneNumber;
      let r = !1;
      const d = setTimeout(async () => {
        if (/^09\d{9}$/.test(c))
          try {
            const h = await Je("/v1/api/Customer/ByPhone/" + c);
            if (r) return;
            if (!(h != null && h.id)) throw Error();
            t.value.userId = h.id, n.value = [h.companyName, h.firstName, h.lastName].filter(Boolean).join(" ") || c;
          } catch {
            r || (a.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      o(() => {
        r = !0, clearTimeout(d);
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
    const t = e, l = yt(e, "modelValue"), n = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = T([]), o = T(!1), c = T(!1), r = T(1), d = T(1), h = T("");
    let p, g = 0;
    function y(b) {
      var O, k, j, M, J;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const B = t.kind === "Address" ? [b.title, (O = b.city) == null ? void 0 : O.name, b.address] : t.kind === "Phone" ? [b.title, b.number] : [(k = b.item) == null ? void 0 : k.title, (j = b.item) == null ? void 0 : j.code, (M = b.saleType) == null ? void 0 : M.title, b.fee, (J = b.currency) == null ? void 0 : J.title];
        return { value: b.id, label: B.filter((oe) => oe != null && oe !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const B = new Date(b.date || b.createdAt), oe = Number.isNaN(B.valueOf()) ? "" : B.toLocaleDateString(t.t("fa-IR", "en")), re = Number(b.amount ?? b.netPrice ?? b.totalAmount), ge = b.number || b.providerTrackingCode || b.providerPaymentId || String(b.id).slice(-8);
        return { value: b.id, label: [ge, b.provider, oe, Number.isFinite(re) ? re.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const U = i ? b.displayName || b.name : n ? [b.firstName, b.lastName, b.companyName].filter(Boolean).join(" ") : b.title || b.name;
      return { value: b.id, label: [U, b.code, n && (b.phoneNumber || b.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: b.barcode || "" };
    }
    function C(b = "", U = 1) {
      h.value = b, b = b.trim().replace(/[۰-۹٠-٩]/g, (j) => j.charCodeAt(0) & 15), clearTimeout(p);
      const O = ++g, k = l.value;
      p = setTimeout(async () => {
        c.value = !0;
        try {
          const j = !b || !n && t.kind !== "Item" ? [""] : n ? /^\d/.test(b) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], M = await Promise.all(j.map((oe) => Je(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + U + (oe ? "&" + oe + "=" + encodeURIComponent(b) : "")))), J = new Map(M.flatMap((oe) => oe.items || []).map((oe) => [oe.id, y(oe)])), B = Math.max(1, ...M.map((oe) => Math.ceil(oe.totalCount / (oe.pageSize || 100)) || 1));
          if (k && !J.has(k)) {
            const oe = s.value.find((re) => re.value === k);
            J.set(k, oe || (i ? { value: k, label: t.t("انتخاب قبلی", "Previous selection") } : y(await Je(a + "/" + encodeURIComponent(k)))));
          }
          O === g && (r.value = U, d.value = B, s.value = [...J.values()], o.value = !1);
        } catch {
          O === g && (o.value = !0);
        } finally {
          O === g && (c.value = !1);
        }
      }, b ? 260 : 0);
    }
    function V(b) {
      (n || t.kind === "Item") && C(b);
    }
    return Ke(l, () => {
      (!s.value.length || l.value && !s.value.some((b) => b.value === l.value)) && C();
    }, { immediate: !0 }), Gt(() => {
      clearTimeout(p), g++;
    }), (b, U) => o.value ? (u(), m("label", lv, [
      W(f(e.label), 1),
      be(v("input", {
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
        loading: c.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: F(n) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: V
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      d.value > 1 ? (u(), ve(F(va), {
        key: 0,
        "model-value": r.value,
        total: d.value,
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
    return Ke(() => t.customer, async (s, o, c) => {
      let r = !1;
      if (c(() => {
        r = !0;
      }), o && o !== s && (l.value = ""), n.value = [], i.value = a.value = !1, !!s) {
        a.value = !0;
        try {
          const d = await Je("/v1/api/Customer/" + encodeURIComponent(s));
          if (r) return;
          n.value = (d.addresses || []).map((h) => {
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
        "onUpdate:modelValue": o[0] || (o[0] = (c) => l.value = c),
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
    var c;
    const t = yt(e, "modelValue"), l = () => ({ quantity: 1, fee: 0, discount: 0 });
    (c = t.value.items) != null && c.length || (t.value.items = [l()]);
    const n = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (r) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(r), s = (r) => Number(r.toFixed(6)), o = ee(() => t.value.items.some((r) => r.netPrice < 0 || !Number.isSafeInteger(Math.trunc(r.price)) || !Number.isSafeInteger(Math.trunc(r.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return Ke(() => t.value.items, (r) => {
      for (const d of r)
        d.price = s((d.quantity || 0) * (d.fee || 0)), d.netPrice = s(d.price - (d.discount || 0) + (d.tax || 0) + (d.duty || 0) + (d.addition || 0));
      for (const d of a) t.value[d] = s(r.reduce((h, p) => h + (p[d] || 0), 0));
    }, { deep: !0, immediate: !0 }), (r, d) => (u(), m("div", iv, [
      v("div", sv, [
        (u(), m(L, null, ie([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, p]) => N(Pa, {
          key: h,
          kind: p,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : F(At)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (g) => t.value[h] = g
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        N(Eo, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": d[0] || (d[0] = (h) => t.value.addressId = h),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (u(!0), m(L, null, ie(t.value.items, (h, p) => (u(), m("fieldset", {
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
        (u(), m(L, null, ie(n, (g) => v("label", { key: g }, [
          W(f(F(At)(g, e.t)), 1),
          be(v("input", {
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
              W(f(F(At)("tracingId", e.t)), 1),
              be(v("input", {
                "onUpdate:modelValue": (g) => h.tracingId = g
              }, null, 8, dv), [
                [He, h.tracingId]
              ])
            ]),
            v("label", null, [
              W(f(F(At)("secondaryQuantity", e.t)), 1),
              be(v("input", {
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
        onClick: d[1] || (d[1] = (h) => t.value.items.push(l()))
      }, f(e.t("افزودن ردیف", "Add line")), 1),
      v("div", vv, [
        (u(), m(L, null, ie(a, (h) => v("span", { key: h }, f(F(At)(h, e.t)) + " · " + f(i(t.value[h])), 1)), 64))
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
    const t = e, l = t.t("fa-IR", "en"), n = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), a = (M) => M == null ? "—" : n.format(M), i = (M) => M && !isNaN(Date.parse(M)) ? new Date(M).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = T(), c = T(), r = T(!1), d = T({}), h = ee(() => t.module === "payment"), p = ee(() => t.module === "invoice"), g = ee(() => h.value ? t.t("گزارش پرداخت", "Payment report") : p.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), y = ee(() => {
      var M, J;
      return (J = (M = o.value) == null ? void 0 : M.addresses) == null ? void 0 : J.find((B) => B.id === t.record.addressId);
    }), C = ee(() => {
      var M, J, B;
      return [(M = o.value) == null ? void 0 : M.companyName, (J = o.value) == null ? void 0 : J.firstName, (B = o.value) == null ? void 0 : B.lastName].filter(Boolean).join(" ");
    }), V = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], b = ee(() => V.filter(([M]) => {
      var J;
      return !["tax", "addition", "duty", "discount"].includes(M) || ((J = t.record.items) == null ? void 0 : J.some((B) => Number(B[M])));
    })), U = ee(() => V.slice(2).filter(([M]) => t.record[M] != null && (M === "price" || M === "netPrice" || Number(t.record[M])))), O = ee(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : p.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    Ke(() => t.record, async (M, J, B) => {
      let oe = !1;
      B(() => oe = !0), r.value = !0, o.value = c.value = null, d.value = {};
      const re = (_, me, Ie) => Ie && s.has(_) ? Je("/v1/api/" + me + "/" + encodeURIComponent(Ie)).catch(() => null) : null, [ge, H] = await Promise.all([re("customers", "Customer", M.customerId), re("inventory", "Currency", M.currencyId)]);
      if (oe) return;
      o.value = ge, c.value = H;
      const ne = [...new Set((M.items || []).filter((_) => !_.itemTitle && _.itemId).map((_) => _.itemId))];
      for (; ne.length && !oe; )
        await Promise.all(ne.splice(0, 4).map(async (_) => {
          const me = await re("inventory", "Item", _);
          oe || (d.value[_] = me);
        }));
      oe || (r.value = !1);
    }, { immediate: !0 });
    function k(M) {
      var B;
      const J = M.productCode || ((B = d.value[M.itemId]) == null ? void 0 : B.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(J) ? "" : J;
    }
    function j() {
      window.print();
    }
    return (M, J) => {
      var B, oe, re, ge, H;
      return u(), m("div", pv, [
        v("div", yv, [
          v("strong", null, [
            W(f(g.value) + " ", 1),
            e.record.number != null ? (u(), m("bdi", gv, "#" + f(a(e.record.number)), 1)) : P("", !0)
          ]),
          v("span", null, f(i(e.record.date || e.record.createdAt)), 1),
          v("b", null, f(O.value), 1),
          v("button", {
            type: "button",
            disabled: r.value,
            onClick: j
          }, f(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, bv)
        ]),
        h.value ? (u(), m(L, { key: 0 }, [
          v("p", null, f(e.t("درگاه", "Provider")) + " · " + f(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          v("p", null, [
            W(f(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            v("bdi", null, f(e.record.providerTrackingCode || "—"), 1)
          ]),
          v("strong", null, f(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + f(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (u(), m("p", kv, f(e.record.lastOrchestrationError), 1)) : P("", !0)
        ], 64)) : (u(), m(L, { key: 1 }, [
          v("div", wv, [
            v("p", null, [
              W(f(e.t("خریدار", "Buyer")) + " · " + f(C.value || "—") + " ", 1),
              v("bdi", null, f((B = o.value) == null ? void 0 : B.phone), 1)
            ]),
            y.value ? (u(), m("p", Cv, [
              W(f((oe = y.value.city) == null ? void 0 : oe.name) + " " + f(y.value.address) + " ", 1),
              v("bdi", null, f(y.value.postalCode), 1)
            ])) : P("", !0),
            v("p", null, [
              W(f(e.t("واحد پول", "Currency")) + " · " + f(((re = c.value) == null ? void 0 : re.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (u(), m("span", $v, " · " + f(e.t("نرخ", "Rate")) + " " + f(a(e.record.rate)), 1)) : P("", !0)
            ])
          ]),
          v("table", null, [
            v("thead", null, [
              v("tr", null, [
                v("th", null, f(e.t("شرح کالا", "Item")), 1),
                (u(!0), m(L, null, ie(b.value, ([ne, _, me]) => (u(), m("th", { key: ne }, f(e.t(_, me)), 1))), 128))
              ])
            ]),
            v("tbody", null, [
              (u(!0), m(L, null, ie(e.record.items, (ne, _) => {
                var me;
                return u(), m("tr", { key: _ }, [
                  v("th", Sv, [
                    W(f(a(_ + 1)) + " · " + f(ne.itemTitle || ((me = d.value[ne.itemId]) == null ? void 0 : me.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    k(ne) ? (u(), m("small", xv, f(k(ne)), 1)) : P("", !0),
                    ne.secondaryQuantity != null ? (u(), m("small", Vv, f(e.t("تعداد دوم", "Secondary quantity")) + " " + f(a(ne.secondaryQuantity)), 1)) : P("", !0)
                  ]),
                  (u(!0), m(L, null, ie(b.value, ([Ie, q, w]) => (u(), m("td", {
                    key: Ie,
                    "data-label": e.t(q, w)
                  }, f(a(ne[Ie])), 9, Iv))), 128))
                ]);
              }), 128))
            ])
          ]),
          (ge = e.record.items) != null && ge.length ? P("", !0) : (u(), m("p", Pv, f(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          v("div", Tv, [
            v("div", Uv, [
              v("strong", null, f(e.t("تعداد اقلام", "Lines")) + " · " + f(a(((H = e.record.items) == null ? void 0 : H.length) || 0)), 1),
              e.record.description ? (u(), m("p", Av, f(e.record.description), 1)) : P("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (u(), m("p", Ev, f(e.record.notes), 1)) : P("", !0)
            ]),
            v("dl", null, [
              (u(!0), m(L, null, ie(U.value, ([ne, _, me]) => (u(), m("div", { key: ne }, [
                v("dt", null, f(e.t(_, me)), 1),
                v("dd", null, f(a(e.record[ne])), 1)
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
}, Dv = { key: 2 }, qv = { key: 3 }, qn = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = Ys("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (u(), m("span", Mv, f("—"))) : Array.isArray(e.value) ? (u(), m("ol", Nv, [
        (u(!0), m(L, null, ie(e.value, (a, i) => (u(), m("li", { key: i }, [
          a && typeof a == "object" ? (u(), m("details", jv, [
            v("summary", null, f(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            N(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (u(), ve(n, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (u(), m("dl", Dv, [
        (u(!0), m(L, null, ie(e.value, (a, i) => (u(), m(L, { key: i }, [
          v("dt", null, f(F(At)(i, e.t)), 1),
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
    const t = e, l = ee(() => {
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
      (u(!0), m(L, null, ie(l.value, (i) => (u(), m("details", {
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
    function o(d) {
      s || (s = !0, window.removeEventListener("hashchange", c), r.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(d));
    }
    const c = () => o(!1), r = ua({ render: () => pe(Kt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": c,
      class: "confirm-action"
    }, () => [pe("p", { dir: "auto" }, e), pe("div", { class: "confirm-buttons" }, [
      pe(at, { variant: "outline", onClick: c }, () => l ? "انصراف" : "Cancel"),
      pe(at, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", c), r.mount(a);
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
    function c() {
      const r = [...a.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", r.length > 5 || r.some((d) => !d.size || d.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      a.value = r;
    }
    return (r, d) => {
      var h;
      return u(), m("form", {
        class: "composer",
        onSubmit: d[3] || (d[3] = qe((p) => i("send"), ["prevent"]))
      }, [
        o.value ? (u(), m("p", zv, f(o.value), 1)) : P("", !0),
        (h = a.value) != null && h.length ? (u(), m("div", Wv, [
          (u(!0), m(L, null, ie(a.value, (p, g) => (u(), m("button", {
            type: "button",
            disabled: e.busy,
            key: g,
            "aria-label": e.t("حذف ", "Remove ") + p.name,
            onClick: (y) => {
              a.value = a.value.filter((C, V) => g !== V), o.value = "";
            }
          }, [
            v("bdi", null, f(p.name), 1),
            N(Fe, {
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
            N(Fe, { name: "send" })
          ], 8, Jv),
          be(v("textarea", {
            "onUpdate:modelValue": d[0] || (d[0] = (p) => n.value = p),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: d[1] || (d[1] = nl(qe((p) => !e.busy && n.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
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
            onChange: c
          }, null, 40, Xv),
          v("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: d[2] || (d[2] = (p) => s.value.click())
          }, [
            N(Fe, { name: "paperclip" })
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
    const t = e, l = T([]), n = T(), a = T(""), i = T(), s = T(""), o = T(!1), c = T(!1), r = T(!1), d = T(), h = T();
    let p;
    const g = T(), y = T();
    function C() {
      p = g.value, a.value = g.value.text, i.value = g.value.jobs.map((x) => x.file), g.value = void 0;
    }
    async function V() {
      o.value = !0;
      try {
        await es(t.base, g.value), g.value = void 0;
      } catch (x) {
        j(x);
      } finally {
        o.value = !1;
      }
    }
    const b = document.documentElement.lang === "fa", U = (x) => b && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[x] || x, O = (x) => new Date(x).toLocaleString(b ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), k = (x, S) => t.base + "/tickets/" + x + (S ? "?id=" + encodeURIComponent(S) : ""), j = (x) => s.value = x.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let M = 1, J, B = 0, oe;
    Ke(() => t.initial, (x) => {
      l.value = [...(x == null ? void 0 : x.items) || []], M = 1, r.value = l.value.length < ((x == null ? void 0 : x.totalCount) || 0);
    }, { immediate: !0 });
    async function re() {
      if (!(!r.value || c.value)) {
        c.value = !0;
        try {
          const x = await Je(k("search") + "?preview=1&pageNumber=" + (M + 1) + "&pageSize=20"), S = new Set(l.value.map(($) => $.id));
          l.value.push(...x.items.filter(($) => !S.has($.id))), r.value = ++M * 20 < x.totalCount;
        } catch (x) {
          j(x);
        } finally {
          c.value = !1;
        }
      }
    }
    async function ge(x, S = !1) {
      var ae, je, Me, Oe, ke, We, Ze, fe;
      if (!S && ((ae = n.value) == null ? void 0 : ae.ticket.id) === x.id || !S && (a.value || (je = i.value) != null && je.length) && !await Jt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const $ = ++B;
      try {
        const G = await Je(k("find", x.id) + "&view=chat");
        if ($ !== B) return;
        const te = !S || ((Oe = (Me = n.value) == null ? void 0 : Me.messages) == null ? void 0 : Oe.length) !== ((ke = G.messages) == null ? void 0 : ke.length);
        if (n.value = G, Object.assign(x, G.ticket, { lastText: (Ze = (We = G.messages) == null ? void 0 : We.at(-1)) == null ? void 0 : Ze.text }), x.unread = 0, !S && (H.value = null, a.value = "", i.value = null, s.value = "", g.value = void 0, t.write)) {
          const I = await Gf(x.id).catch(() => null);
          if ($ !== B) return;
          I && !a.value && !((fe = i.value) != null && fe.length) && (g.value = I);
        }
        await Bl(), te && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (G) {
        $ === B && j(G);
      }
    }
    const H = T(null), ne = T([]), _ = T("");
    async function me() {
      var S;
      if (H.value) {
        H.value = null;
        return;
      }
      const x = n.value.ticket;
      H.value = { category: x.category, priority: x.priority }, ne.value = [], _.value = "";
      try {
        const $ = await Je("/admin/api/ticket-assignees");
        H.value && ((S = n.value) == null ? void 0 : S.ticket.id) === x.id && (ne.value = $.filter((ae) => ae.id !== x.assigneeId));
      } catch ($) {
        H.value && j($);
      }
    }
    const Ie = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, q = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function w(x, S = "") {
      var ae, je, Me;
      if (o.value) return;
      const $ = n.value.ticket.id;
      if (!(x !== "reply" && !await Jt(S ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((ae = ne.value.find((Oe) => Oe.id === S)) == null ? void 0 : ae.label) + "؟" : t.t(...q[x])))) {
        o.value = !0, s.value = "";
        try {
          const Oe = x === "triage" ? { id: $, ...H.value } : { id: $ };
          S && (Oe.assigneeId = S);
          let ke;
          x === "reply" && (Oe.text = a.value.trim(), (je = i.value) != null && je.length && (ke = await Xf(t.base, $, i.value, Oe.text, (We, Ze) => y.value = { n: We, total: Ze }), Oe.attachments = ke.attachments)), await Je(k(x), "post", Oe), H.value = null, x === "reply" && (a.value = "", i.value = null, ke ? await ke.clear().catch(() => {
          }) : ((Me = p == null ? void 0 : p.jobs[0]) == null ? void 0 : Me.params.id) === $ && await es(t.base, p).catch(() => {
          }), p = void 0), await ge(l.value.find((We) => We.id === $), !0);
        } catch (Oe) {
          j(Oe);
        } finally {
          o.value = !1, y.value = void 0;
        }
      }
    }
    return Tt(() => {
      J = new IntersectionObserver((x) => {
        x[0].isIntersecting && re();
      }), J.observe(d.value), oe = setInterval(() => {
        var S;
        const x = l.value.find(($) => {
          var ae;
          return $.id === ((ae = n.value) == null ? void 0 : ae.ticket.id);
        });
        (S = h.value) != null && S.getClientRects().length && x && !o.value && !document.hidden && ge(x, !0);
      }, 3e4);
    }), Gt(() => {
      B++, J.disconnect(), clearInterval(oe);
    }), (x, S) => (u(), m(L, null, [
      s.value ? (u(), m("p", _v, f(s.value), 1)) : P("", !0),
      v("div", {
        class: it(["inbox", { reading: n.value }])
      }, [
        v("aside", null, [
          (u(!0), m(L, null, ie(l.value, ($) => {
            var ae;
            return u(), m("button", {
              type: "button",
              key: $.id,
              disabled: o.value,
              onClick: (je) => ge($),
              "aria-pressed": ((ae = n.value) == null ? void 0 : ae.ticket.id) === $.id
            }, [
              v("span", tm, f(($.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, f($.ownerName || $.subject), 1),
                v("small", null, f($.lastText || $.subject), 1)
              ]),
              v("span", {
                class: it(["priority", $.priority])
              }, [
                W(f(U($.priority)), 1),
                $.unread ? (u(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + f($.unread.toLocaleString(e.t("fa", "en"))), 9, lm)) : P("", !0)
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
              onClick: re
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
              onClick: S[0] || (S[0] = ($) => {
                n.value = null, ht(B) ? B.value++ : B++;
              })
            }, [
              N(Fe, { name: "chevron-left" })
            ], 8, om),
            v("span", um, f((n.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            v("strong", null, [
              W(f(n.value.ticket.ownerName), 1),
              v("small", null, f(n.value.ticket.subject), 1)
            ]),
            v("span", {
              class: it(["priority", n.value.ticket.priority])
            }, f(U(n.value.ticket.priority)), 3),
            e.write && n.value.ticket.status !== "Closed" ? (u(), m("button", {
              key: 0,
              disabled: o.value,
              "data-routing": "",
              "aria-expanded": !!H.value,
              onClick: me
            }, f(n.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, rm)) : P("", !0),
            e.write ? (u(), m("button", {
              key: 1,
              disabled: o.value,
              onClick: S[1] || (S[1] = ($) => w(["Closed", "Resolved"].includes(n.value.ticket.status) ? "reopen" : "close"))
            }, f(["Closed", "Resolved"].includes(n.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, dm)) : P("", !0),
            H.value && e.write ? (u(), m("div", cm, [
              ne.value.length ? (u(), m("div", fm, [
                v("label", null, [
                  W(f(e.t("مسئول جدید", "New assignee")), 1),
                  N(Qe, null, {
                    default: se(() => [
                      be(v("select", {
                        "onUpdate:modelValue": S[2] || (S[2] = ($) => _.value = $),
                        name: "assigneeId"
                      }, [
                        v("option", vm, f(e.t("انتخاب همکار", "Select staff")), 1),
                        (u(!0), m(L, null, ie(ne.value, ($) => (u(), m("option", {
                          key: $.id,
                          value: $.id
                        }, f($.label), 9, mm))), 128))
                      ], 512), [
                        [nt, _.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                v("button", {
                  "data-delegate": "",
                  disabled: o.value || !_.value || _.value === n.value.ticket.assigneeId,
                  onClick: S[3] || (S[3] = ($) => w("assign", _.value))
                }, f(e.t("واگذاری", "Assign")), 9, hm)
              ])) : P("", !0),
              n.value.ticket.status !== "Resolved" ? (u(), m("button", {
                key: 1,
                disabled: o.value,
                "data-resolve": "",
                onClick: S[4] || (S[4] = ($) => w("resolve"))
              }, f(e.t("حل شد", "Resolve")), 9, pm)) : P("", !0),
              v("button", {
                disabled: o.value,
                "data-assign": "",
                onClick: S[5] || (S[5] = ($) => w(n.value.ticket.assigneeId ? "release" : "assign"))
              }, f(n.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, ym),
              v("label", null, [
                W(f(e.t("دسته", "Category")), 1),
                N(Qe, null, {
                  default: se(() => [
                    be(v("select", {
                      name: "category",
                      "onUpdate:modelValue": S[6] || (S[6] = ($) => H.value.category = $)
                    }, [
                      (u(), m(L, null, ie(Ie, ($, ae) => v("option", { value: ae }, f(e.t($, ae)), 9, gm)), 64))
                    ], 512), [
                      [nt, H.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("label", null, [
                W(f(e.t("اولویت", "Priority")), 1),
                N(Qe, null, {
                  default: se(() => [
                    be(v("select", {
                      name: "priority",
                      "onUpdate:modelValue": S[7] || (S[7] = ($) => H.value.priority = $)
                    }, [
                      (u(), m(L, null, ie(["Low", "Normal", "High", "Urgent"], ($) => v("option", { value: $ }, f(U($)), 9, bm)), 64))
                    ], 512), [
                      [nt, H.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("button", {
                disabled: o.value,
                "data-triage": "",
                onClick: S[8] || (S[8] = ($) => w("triage"))
              }, f(e.t("ذخیره", "Save")), 9, km)
            ])) : P("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (u(!0), m(L, null, ie(n.value.messages, ($) => (u(), m("article", {
              key: $.id,
              class: it({ out: $.author === "Support", note: $.isInternal })
            }, [
              v("b", null, f($.authorName) + " " + f($.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", wm, f($.text), 1),
              (u(!0), m(L, null, ie(F(Uo)($), (ae, je) => (u(), m("a", {
                key: ae,
                href: k("download", n.value.ticket.id) + "&file=" + encodeURIComponent(ae.slice(6)),
                download: ""
              }, f(e.t("دریافت پیوست", "Download")) + " " + f((je + 1).toLocaleString(e.t("fa", "en"))), 9, Cm))), 128)),
              v("time", {
                datetime: $.postedAtUtc
              }, [
                W(f(O($.postedAtUtc)), 1),
                $.author === "Support" && !$.isInternal ? (u(), m("span", Sm, " · " + f($.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : P("", !0)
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
              onClick: V
            }, f(e.t("حذف پیش‌نویس", "Discard draft")), 9, Pm)
          ])) : e.write && n.value.ticket.status !== "Closed" ? (u(), ve(Qv, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": S[9] || (S[9] = ($) => a.value = $),
            files: i.value,
            "onUpdate:files": S[10] || (S[10] = ($) => i.value = $),
            busy: o.value,
            t: e.t,
            onSend: S[11] || (S[11] = ($) => w("reply"))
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
      N(Fe, {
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
      e.kind === "radio" ? be((u(), m("input", dl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, Rm)), [
        [So, t.value]
      ]) : be((u(), m("input", dl({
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
    return Ke(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), li(() => clearTimeout(s)), (c, r) => e.message ? (u(), ve(F(xl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: r[0] || (r[0] = (d) => a.value = !0),
      onMouseleave: r[1] || (r[1] = (d) => a.value = !1),
      onFocusin: r[2] || (r[2] = (d) => i.value = !0),
      onFocusout: r[3] || (r[3] = (d) => i.value = !1),
      onKeydown: nl(o, ["esc"])
    }, {
      default: se(() => [
        W(f(e.message), 1)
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
function ts(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const Nm = { class: "contacts" }, jm = { class: "op-actions" }, Dm = { class: "place-actions" }, qm = { class: "op-fields" }, Lm = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = T(""), a = T(null), i = T([]), s = T(!1), o = T(""), c = T(""), r = ee(() => n.value === "Phone"), d = ee(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = ee(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), p = ee(() => h.value.map((V) => ({ key: V, label: At(V, e.t), width: V === "address" ? 280 : 155, format: (b) => typeof b == "boolean" ? b ? e.t("بله", "Yes") : e.t("خیر", "No") : b })));
    function g(V) {
      n.value = V, a.value = null, o.value = c.value = "";
    }
    async function y(V = {}) {
      var b, U;
      if (o.value = c.value = "", a.value = { ...V, cityId: (b = V.city) == null ? void 0 : b.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await Ln("City")).map((O) => {
            var k, j, M;
            return { value: O.id, label: [O.name, (k = O.province) == null ? void 0 : k.name, (M = (j = O.province) == null ? void 0 : j.country) == null ? void 0 : M.name].filter(Boolean).join(" · ") };
          }), (U = V.city) != null && U.id && !i.value.some((O) => O.value === V.city.id) && i.value.push({ value: V.city.id, label: V.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function C(V, b = !1) {
      if (!e.write || s.value || !V || b && !await Jt(e.t("حذف شود؟ ", "Delete? ") + (V.number || V.title || V.address))) return;
      const U = { customerId: e.customer.id };
      for (const O of h.value) U[O] = V[O];
      r.value || (U.cityId = V.cityId), s.value = !0;
      try {
        await Je("/v1/api/" + n.value + (V.id ? "/" + V.id : ""), b ? "delete" : V.id ? "put" : "post", b ? void 0 : Fa(U)), a.value = null, o.value = "", c.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (O) {
        o.value = O.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (V, b) => (u(), m("div", Nm, [
      v("div", jm, [
        N(at, {
          disabled: s.value,
          variant: "outline",
          onClick: b[0] || (b[0] = (U) => g("Phone"))
        }, {
          default: se(() => {
            var U;
            return [
              W(f(e.t("تلفن‌ها", "Phones")) + " (" + f(((U = e.customer.phones) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        N(at, {
          disabled: s.value,
          variant: "outline",
          onClick: b[1] || (b[1] = (U) => g("Address"))
        }, {
          default: se(() => {
            var U;
            return [
              W(f(e.t("نشانی‌ها", "Addresses")) + " (" + f(((U = e.customer.addresses) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? P("", !0) : (u(), ve(Ll, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: b[2] || (b[2] = (U) => o.value = "")
      }, null, 8, ["message"])),
      N(Ll, {
        message: c.value,
        tone: "success",
        duration: 5e3,
        onDismiss: b[3] || (b[3] = (U) => c.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || r.value) ? (u(), ve(Vl, {
        key: n.value,
        title: d.value,
        columns: p.value,
        rows: (r.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: se(() => [
          e.write ? (u(), ve(at, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: b[4] || (b[4] = (U) => y())
          }, {
            default: se(() => [
              W(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : P("", !0)
        ]),
        actions: se(({ row: U }) => [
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
      a.value ? (u(), ve(Zs(r.value ? Kt : "div"), dl({ key: 2 }, r.value ? { modelValue: !0, title: d.value } : {}, {
        "onUpdate:modelValue": b[18] || (b[18] = (U) => {
          a.value = null, o.value = "";
        })
      }), {
        default: se(() => [
          v("form", {
            onSubmit: b[17] || (b[17] = qe((U) => C(a.value), ["prevent"]))
          }, [
            o.value ? (u(), ve(F(xl), {
              key: 0,
              tone: "danger"
            }, {
              default: se(() => [
                W(f(o.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            v("div", qm, [
              r.value ? (u(), m(L, { key: 0 }, [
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
                  default: se(() => [
                    W(f(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (u(), m(L, { key: 1 }, [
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
                  default: se(() => [
                    W(f(e.t("نشانی اصلی", "Main address")), 1)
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
              default: se(() => [
                W(f(e.t("ذخیره", "Save")), 1)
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
              default: se(() => [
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
}, Wm = ["disabled", "onClick", "aria-label"], Hm = ["aria-label", "disabled"], Km = {
  key: 2,
  role: "alert"
}, ci = {
  __name: "DropFile",
  props: /* @__PURE__ */ ft({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), n = T(), a = T(!1), i = T(""), s = document.documentElement.lang === "fa";
    function o(c) {
      if (i.value = "", t.max === 1 && (l.value = null), !(c != null && c.length)) return;
      if (t.max > 1) {
        const d = [...l.value || [], ...c];
        d.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : d.some((h) => !h.size || h.size > (t.limit || (h.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = d, n.value.value = "";
        return;
      }
      const r = c[0];
      c.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((d) => d.startsWith(".") ? r.name.toLowerCase().endsWith(d) : d === r.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : r.size > (t.limit || (r.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = r, n.value.value = "";
    }
    return (c, r) => {
      var d;
      return u(), m("div", {
        class: it(["drop-file", { over: a.value }]),
        onDragover: r[3] || (r[3] = qe((h) => a.value = !e.disabled, ["prevent"])),
        onDragleave: r[4] || (r[4] = (h) => a.value = !1),
        onDrop: r[5] || (r[5] = qe((h) => {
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
        e.max > 1 && ((d = l.value) != null && d.length) ? (u(), m("div", zm, [
          (u(!0), m(L, null, ie(l.value, (h, p) => (u(), m("button", {
            key: p,
            type: "button",
            disabled: e.disabled,
            onClick: (g) => l.value = l.value.filter((y, C) => C !== p),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, f(h.name), 1),
            N(Fe, { name: "trash" })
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
          N(Fe, { name: "trash" })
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
    Ke(
      l,
      (s) => {
        if (!s || !t.withTime) {
          n.value = s || "", a.value = "";
          return;
        }
        const o = new Date(s);
        if (!Number.isFinite(o.getTime())) return;
        const c = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        n.value = c.slice(0, 10), a.value = c.slice(11, 16);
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
        "onUpdate:modelValue": o[0] || (o[0] = (c) => i(c, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (u(), m("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (c) => i(n.value, c.target.value))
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
    var r, d;
    const t = e, l = new Set((d = (r = document.querySelector("#app")) == null ? void 0 : r.dataset.pages) == null ? void 0 : d.split(/\s+/)), n = ee(() => {
      var C;
      if (i.value.type !== "string") return;
      const h = (C = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : C[1], p = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), g = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : p && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : p && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], y = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[g] || "inventory";
      return l.has(y) ? g : void 0;
    }), a = yt(e, "modelValue"), i = ee(() => Mn(t.doc, t.schema) || {}), s = ee(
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
        v("legend", null, f(F(At)(e.field, e.t)), 1),
        (y = i.value.items) != null && y.enum ? (u(!0), m(L, { key: 0 }, ie(i.value.items.enum, (V) => {
          var b;
          return u(), m("label", {
            key: V,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (b = a.value) == null ? void 0 : b.includes(V),
              onChange: (U) => a.value = U.target.checked ? [...a.value || [], V] : a.value.filter((O) => O !== V)
            }, null, 40, Zm),
            W(f(V), 1)
          ]);
        }), 128)) : (u(), m(L, { key: 1 }, [
          (u(!0), m(L, null, ie(a.value, (V, b) => (u(), m("fieldset", {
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
            onClick: c
          }, f(e.t("افزودن ردیف", "Add row")), 9, eh)
        ], 64))
      ], 8, Qm)) : i.value.properties ? (u(), m("fieldset", th, [
        v("legend", null, f(F(At)(e.field, e.t)), 1),
        a.value ? (u(), m("div", lh, [
          (u(!0), m(L, null, ie(i.value.properties, (V, b) => {
            var U;
            return u(), ve(g, {
              key: b,
              field: b,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: V,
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
          onClick: p[0] || (p[0] = (V) => a.value = {})
        }, f(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && F(l).has("customers") && e.customer !== void 0 ? (u(), ve(Eo, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": p[1] || (p[1] = (V) => a.value = V),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : n.value ? (u(), ve(Pa, {
        field: e.field,
        key: n.value,
        kind: n.value,
        label: F(At)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": p[2] || (p[2] = (V) => a.value = V)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (u(), ve(Ym, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": p[3] || (p[3] = (V) => a.value = V),
        field: e.field,
        label: F(At)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (u(), m("label", ah, [
        v("span", null, [
          W(f(F(At)(e.field, e.t)), 1),
          e.required ? (u(), m("b", nh, " *")) : P("", !0)
        ]),
        s.value ? (u(), ve(Qe, { key: 0 }, {
          default: se(() => [
            be(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[4] || (p[4] = (V) => a.value = V),
              required: e.required
            }, [
              p[8] || (p[8] = v("option", { value: "" }, "—", -1)),
              (u(!0), m(L, null, ie(s.value, (V) => (u(), m("option", { value: V }, f(e.t(o[V] || V, V)), 9, sh))), 256))
            ], 8, ih), [
              [nt, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (u(), ve(Qe, { key: 1 }, {
          default: se(() => [
            be(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[5] || (p[5] = (V) => a.value = V),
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
        })) : ["text", "body", "description", "reason"].includes(e.field) ? be((u(), m("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": p[6] || (p[6] = (V) => a.value = V),
          required: e.required
        }, null, 8, dh)), [
          [He, a.value]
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
          "onUpdate:modelValue": p[7] || (p[7] = (V) => a.value = V)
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
}, mh = { class: "op-actions" }, hh = ["disabled"], ph = { class: "op-fields" }, yh = ["disabled"], gh = ["required"], bh = ["value"], kh = ["disabled"], wh = { key: 2 }, Ch = { key: 3 }, $h = ["onClick"], Sh = ["disabled", "onClick"], xh = { key: 4 }, Vh = { class: "op-actions" }, Ih = ["onClick"], Ph = { key: 5 }, Th = { class: "op-actions" }, ls = "/admin/api/team", Uh = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = T(), l = T(), n = T(), a = T(""), i = T(""), s = T(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await Je(ls, "post", h), l.value = n.value = null, a.value = "", t.value = await Je(ls);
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
      n.value = { ...h }, a.value = "", l.value = null;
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
      return u(), m(L, null, [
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
              N(Fe, {
                name: "plus",
                size: 16
              }),
              W(f(e.t("نقش جدید", "New role")), 1)
            ]),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: p[1] || (p[1] = (y) => c({ email: "", roleId: "", active: !0 }))
            }, [
              N(Fe, {
                name: "plus",
                size: 16
              }),
              W(f(e.t("همکار جدید", "Add staff")), 1)
            ], 8, hh)
          ]),
          l.value ? (u(), m("form", {
            key: 0,
            onSubmit: p[5] || (p[5] = qe((y) => o({ role: l.value }), ["prevent"]))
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
                  He,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", ph, [
              (u(!0), m(L, null, ie(t.value.available, (y) => (u(), ve(fl, {
                class: "check",
                key: y,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": p[3] || (p[3] = (C) => l.value.scopes = C),
                value: y
              }, {
                default: se(() => [
                  W(f(e.t(
                    (y.endsWith(".read") ? "خواندن " : "نوشتن ") + (d[y.split(".")[0]] || y),
                    y
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (u(!0), m(L, null, ie(l.value.scopes.filter((y) => !t.value.available.includes(y)), (y) => (u(), m("small", null, f(y) + " · " + f(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              N(Fe, {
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
          n.value ? (u(), m("form", {
            key: 1,
            onSubmit: p[11] || (p[11] = qe((y) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            v("label", null, [
              W(f(e.t("ایمیل همکار", "Staff email")), 1),
              be(v("input", {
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
              W(f(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              be(v("input", {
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
              W(f(e.t("نقش", "Role")), 1),
              N(Qe, null, {
                default: se(() => [
                  be(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": p[8] || (p[8] = (y) => n.value.roleId = y),
                    required: ""
                  }, [
                    p[12] || (p[12] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(L, null, ie(t.value.roles, (y) => (u(), m("option", {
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
              default: se(() => [
                W(f(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, [
              N(Fe, {
                name: "badge-check",
                size: 16
              }),
              W(f(e.t("ذخیره همکار", "Save staff")), 1)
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
          (u(!0), m(L, null, ie(t.value.roles, (y) => (u(), m("div", {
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
              N(Fe, {
                name: "pencil",
                size: 16
              }),
              W(f(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, $h),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((C) => C.roleId === y.id),
              onClick: (C) => r(y)
            }, [
              N(Fe, {
                name: "trash",
                size: 16
              }),
              W(f(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Sh)
          ]))), 128)),
          t.value.members.length ? (u(), m("h3", xh, f(e.t("همکاران", "Staff")), 1)) : P("", !0),
          (u(!0), m(L, null, ie(t.value.members, (y) => {
            var C;
            return u(), m("div", Vh, [
              v("bdi", null, f(y.email), 1),
              W(f((C = t.value.roles.find((V) => V.id === y.roleId)) == null ? void 0 : C.name) + " · " + f(y.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (V) => c(y)
              }, [
                N(Fe, {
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
            (u(!0), m(L, null, ie(t.value.events, (y) => {
              var C;
              return u(), m("div", Th, [
                v("time", null, f(new Date(y.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, f(y.actor === "owner" ? e.t("مالک", "Owner") : ((C = t.value.members.find((V) => V.id === y.actor)) == null ? void 0 : C.email) || y.actor), 1),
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
    const t = e, l = t.t, n = Tl(), a = Tl([]), i = T(""), s = T({}), o = T({}), c = Tl(), r = Tl(), d = T(!1), h = T(""), p = T(""), g = T(!1), y = T(), C = T(), V = T(), b = document.querySelector("#app").dataset.grants.split(" "), U = b.includes("owner"), O = U || b.includes(t.module + ".write"), k = ee(() => a.value.find((E) => E.key === i.value)), j = new Set((tt = document.querySelector("#app").dataset.pages) == null ? void 0 : tt.split(/\s+/)), M = ee(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.path) === "/v1/api/Order/WalletTopUps";
    }), J = ee(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.key) === "post /v1/api/Invoice" && j.has("customers") && j.has("inventory");
    }), B = T(!1), oe = T(!1), re = ee(() => a.value.find((E) => E.path === t.home && E.method === "get") || a.value.find((E) => E.method === "get")), ge = ee(() => a.value.filter((E) => E.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(E.path))), H = ee(() => a.value.filter((E) => E.method === "get" && (t.module === "referral" ? E.path.endsWith("/search") : E.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(E.resource)))), ne = ee(() => H.value.includes(k.value)), _ = T(), me = ee(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.path) === "/v1/api/Receipt" && k.value.method === "post";
    }), Ie = ee(() => {
      var E, z;
      return ((E = k.value) == null ? void 0 : E.path) === wn && ((z = _.value) == null ? void 0 : z.id);
    }), q = ee(() => {
      var E, z;
      return Number(((E = o.value) == null ? void 0 : E.discount) || 0) + (((z = o.value) == null ? void 0 : z.drafts) || []).reduce((he, Ee) => he + Number(Ee.amount || 0), 0);
    }), w = ee(() => {
      var E;
      return (Ie.value || me.value) && (!((E = o.value.drafts) != null && E.length) || o.value.drafts.some((z) => {
        var he, Ee;
        return !((he = z.number) != null && he.trim()) || !((Ee = z.bankAccountId) != null && Ee.trim()) || !z.date || !(z.amount > 0);
      }) || !o.value.date || Ie.value && q.value !== Number(_.value.netPrice) || me.value && !o.value.customerId && !o.value.phoneNumber);
    }), x = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function S(E) {
      var Ee, xe;
      const z = (Ee = k.value) == null ? void 0 : Ee.path;
      if (!z || k.value.method !== "get") return;
      const he = ((xe = x[z]) == null ? void 0 : xe[E]) || (ne.value && z.endsWith("/Paged") ? z.replace("/Paged", E === "put" ? "/{id}" : "") : null);
      return a.value.find((dt) => dt.method === E && dt.path === he);
    }
    const $ = ee(() => S("put")), ae = ee(() => S("post"));
    function je(E) {
      const z = H.value.find((he) => he.key === E);
      !z || d.value || (B.value = !1, Oe.value = void 0, Ae(z), K());
    }
    function Me(E, z) {
      ke();
      const he = Object.values(E.schema.properties || {});
      oe.value = E.method !== "get" && !E.binary && E.schema.type !== "array" && he.length + E.params.length <= 5 && !he.some((Ee) => Ee.$ref || ["object", "array"].includes(Ee.type)), Ae(E, z);
    }
    const Oe = T();
    function ke() {
      var E;
      D.value && ((E = k.value) == null ? void 0 : E.method) === "get" && (Oe.value = { key: i.value, params: { ...s.value } });
    }
    async function We() {
      const E = Re.value;
      try {
        const z = await Je("/v1/api/Customer/" + encodeURIComponent(E.id));
        if (Re.value !== E) return;
        r.value ? r.value = z : c.value = z;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function Ze() {
      if (d.value) return;
      oe.value = B.value = !1;
      const E = Oe.value;
      Oe.value = void 0, E ? (Ae(a.value.find((z) => z.key === E.key)), s.value = E.params, K()) : re.value && (Ae(re.value), K());
    }
    const fe = ee(() => {
      var xe, dt;
      const E = Re.value;
      if (!E) return [];
      const z = E.orderId || (t.module === "order" ? E.id : null), he = E.invoiceId || (t.module === "invoice" ? E.id : null), Ee = E.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          z,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          Ee,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          he,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          z,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((dt = (xe = k.value) == null ? void 0 : xe.resource) != null && dt.endsWith("Customer")) ? E.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([ct, , , Be]) => Be && ct !== t.anchor && document.getElementById(ct));
    });
    let G;
    function te([E, z, he, Ee]) {
      const xe = document.getElementById(E);
      xe && (location.hash && (location.hash = E), xe.dispatchEvent(
        new CustomEvent("record", { detail: { path: z, key: he, value: Ee } })
      ), xe.scrollIntoView({ block: "start" }));
    }
    function I() {
      if (!G || d.value) return;
      const { path: E, key: z, value: he } = G;
      G = null;
      const Ee = a.value.find((xe) => xe.method === "get" && xe.path === E);
      Ee && (Ae(Ee), s.value[z] = he, K());
    }
    function A(E) {
      d.value || (G = E.detail, V.value.open ? I() : V.value.open = !0);
    }
    Tt(() => V.value.addEventListener("record", A)), Gt(() => {
      G = null;
    });
    const D = ee(() => {
      const E = c.value;
      return Array.isArray(E) ? E : Array.isArray(E == null ? void 0 : E.items) && !E.id && !E.ticket ? E.items : Array.isArray(E == null ? void 0 : E.keys) ? E.keys : null;
    }), Q = T({}), X = ee(
      () => {
        var E;
        return ((E = D.value) == null ? void 0 : E.map((z, he) => ({
          ...z,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((Ee) => {
            var xe, dt;
            return ((xe = z[Ee]) == null ? void 0 : xe.title) || ((dt = z[Ee]) == null ? void 0 : dt.name);
          }).map((Ee) => [Ee, z[Ee].title || z[Ee].name])),
          ...t.module === "referral" && z.typeId ? { referralType: Q.value[z.typeId] || "—" } : {},
          _idx: he
        }))) || [];
      }
    ), Z = ee(() => {
      const E = Array.from(new Set(X.value.flatMap((he) => Object.keys(he)))).filter(
        (he) => he !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(he) || he === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(he)) && X.value.some((Ee) => Ee[he] != null && typeof Ee[he] != "object")
      ), z = [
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
      return [...new Set(z.concat(E))].filter((he) => E.includes(he)).map((he) => {
        var Ee;
        return {
          key: he,
          label: At(he, l),
          width: 150,
          type: typeof ((Ee = X.value.find((xe) => xe[he] != null)) == null ? void 0 : Ee[he]) == "number" ? "number" : "text",
          format: (xe) => xe == null || xe === "" ? "—" : t.module === "licensing" && he === "status" ? l({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[xe] || xe, xe) : t.module === "payment" && he === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[xe] || xe : t.module === "payment" && he === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][xe] || xe : he === "customerType" && [1, 2].includes(Number(xe)) ? Number(xe) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof xe == "boolean" ? xe ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(he) && typeof xe == "string" && Number.isFinite(Date.parse(xe)) ? new Date(xe).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && he === "status" && ["settled", "accrued", "cancelled"].includes(xe) ? l({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[xe], xe) : t.module === "referral" && he === "status" && [1, 2].includes(xe) ? xe === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : xe
        };
      });
    }), de = ee(() => {
      var E, z, he;
      return ((he = (z = (E = n.value) == null ? void 0 : E.servers) == null ? void 0 : z[0]) == null ? void 0 : he.url) || "";
    }), ce = ee(
      () => a.value.filter(
        (E) => {
          var z, he, Ee, xe, dt, ct, Be, Le, rt, Nt;
          return E.path === wn && ((z = k.value) == null ? void 0 : z.resource) === "Invoice" && k.value.method === "get" && ((he = Re.value) == null ? void 0 : he.id) && !Re.value.isPaid && Re.value.netPrice > 0 || E.resource === ((Ee = k.value) == null ? void 0 : Ee.resource) && E !== k.value && (E.path.includes("{") || E.params.some((Ce) => Ce.name === "id") || ((xe = E.schema.properties) == null ? void 0 : xe.id) || ((dt = E.schema.properties) == null ? void 0 : dt.paymentId)) && !(t.module === "order" && E.path.endsWith((ct = Re.value) != null && ct.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Be = Re.value) == null ? void 0 : Be.status) === "Revoked" && E.method !== "get") && !(t.module === "licensing" && (E.path.endsWith("/resume") && ((Le = Re.value) == null ? void 0 : Le.status) !== "Suspended" || E.path.endsWith("/suspend") && ((rt = Re.value) == null ? void 0 : rt.status) !== "Active")) && !(E.path.startsWith("/attributions/") && ((Nt = Re.value) == null ? void 0 : Nt.status) !== "accrued") && !E.path.endsWith("/upload") && !E.path.endsWith("/download");
        }
      )
    ), ue = T(!1), le = T({}), Pe = ee(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.method) === "get" ? k.value.params.filter((z) => z.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(z.name)) : [];
    }), ye = ee(() => Pe.value.filter((E) => s.value[E.name] != null && s.value[E.name] !== ""));
    function we(E = !1) {
      const z = { ...s.value };
      for (const { name: he } of Pe.value) z[he] = E ? void 0 : le.value[he];
      Ue.value && (z.pageNumber = 1), s.value = z, ue.value = !1, K();
    }
    const Se = ee(() => Number(s.value.pageNumber) || 1), Ue = ee(
      () => {
        var E;
        return (E = k.value) == null ? void 0 : E.params.some((z) => z.name === "pageNumber");
      }
    ), ze = ee(
      () => {
        var E, z, he;
        return ((E = c.value) == null ? void 0 : E.hasNext) ?? (((z = c.value) == null ? void 0 : z.totalCount) != null ? Se.value * (c.value.pageSize || s.value.pageSize || 20) < c.value.totalCount : ((he = D.value) == null ? void 0 : he.length) >= (s.value.pageSize || 20));
      }
    );
    function Ae(E, z) {
      var he, Ee, xe, dt, ct;
      if (E) {
        _.value = z, i.value = E.key, s.value = t.module === "payment" && E === re.value ? { purpose: "" } : {}, o.value = E.schema.type === "array" ? [] : {}, c.value = r.value = C.value = y.value = void 0, h.value = p.value = "";
        for (const Be of E.params) {
          const Le = (z == null ? void 0 : z[Be.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Be.name];
          Le != null && (s.value[Be.name] = Le);
        }
        if (me.value) {
          const Be = /* @__PURE__ */ new Date(), Le = new Date(Be.getTime() - Be.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: Le, idempotencyKey: crypto.randomUUID(), drafts: [{ date: Le }] };
        }
        if ((he = E.schema.properties) != null && he.tenantId && (o.value.tenantId = "local"), z) {
          if (E.method === "put" && !E.path.endsWith("/Status") || E.path === "/licenses/amend")
            for (const Be in E.schema.properties)
              z[Be] != null && (o.value[Be] = JSON.parse(JSON.stringify(z[Be])));
          if (E.method === "put") for (const Be of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (Ee = E.schema.properties) != null && Ee[Be + "Id"] && ((xe = z[Be]) != null && xe.id) && (o.value[Be + "Id"] = z[Be].id);
          if ((dt = E.schema.properties) != null && dt.id && (o.value.id = z.id), E.path === wn) {
            const Be = /* @__PURE__ */ new Date(), Le = new Date(Be.getTime() - Be.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: z.id, date: Le, discount: 0, drafts: [{ date: Le, amount: z.netPrice }] };
          }
          (ct = E.schema.properties) != null && ct.paymentId && (o.value.paymentId = z.id), E.path === "/tickets/reply" && (C.value = z.id), E.method === "get" && E.params.every((Be) => !Be.required || s.value[Be.name]) && K(), V.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function st(E) {
      if (g.value = E.target.open, !g.value) {
        Oe.value = void 0, oe.value = B.value = !1, r.value = c.value = void 0, y.value = null, s.value = {}, o.value = {};
        return;
      }
      if (d.value) return;
      if (!n.value)
        try {
          n.value = await Je("/admin/docs/" + t.module + "/openapi.json"), a.value = vd(n.value, t.module, l, O, U, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (G) {
        I();
        return;
      }
      const z = a.value.find((he) => he.path === t.home && he.method === "get") || a.value.find((he) => he.method === "get");
      Ae(z), z && await K();
    }
    function Y(E) {
      let z = E.path;
      const he = new URLSearchParams();
      for (const Ee of E.params) {
        const xe = s.value[Ee.name];
        if (Ee.in === "path") {
          if (!xe || [".", ".."].includes(xe) || /[/?#\\]/.test(xe))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          z = z.replace("{" + Ee.name + "}", encodeURIComponent(xe));
        } else xe != null && xe !== "" && he.set(Ee.name, xe);
      }
      return E.path === "/tickets/search" && he.set("preview", "1"), de.value + z + (he.size ? "?" + he : "");
    }
    async function K() {
      var z, he, Ee, xe, dt;
      if (d.value) return;
      const E = k.value;
      if (!w.value) {
        if (E.binary && !y.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(E.method !== "get" && !await Jt(
          [
            E.title,
            M.value ? o.value.phoneNumber : ((z = _.value) == null ? void 0 : z.serialNumber) || ((he = _.value) == null ? void 0 : he.number) || ((Ee = _.value) == null ? void 0 : Ee.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            E.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            E.path.startsWith("/attributions/") && _.value ? l("کمیسیون", "Commission") + " " + Number(_.value.commission).toLocaleString(l("fa", "en")) + " " + (o.value.settlementRef || "") : "",
            me.value ? q.value.toLocaleString(l("fa", "en")) : "",
            Ie.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          E.method === "delete"
        ))) {
          d.value = !0, h.value = p.value = "", c.value = r.value = void 0;
          try {
            let ct = Fa(o.value);
            E.binary && (ct = y.value), E.path === "/tickets/reply" && ((xe = y.value) != null && xe.length) && (ct.attachments = await Jf(de.value, ct.id, y.value));
            const Be = await Je(
              Y(E),
              E.method,
              E.method === "get" ? void 0 : ct
            );
            if (!g.value) return;
            if (c.value = Be, t.module === "referral" && E.path === "/referrers/search" && Je(de.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((Le) => {
              Q.value = Object.fromEntries(((Le == null ? void 0 : Le.items) || []).map((rt) => [rt.id, rt.name]));
            }).catch(() => {
            }), E.method !== "get")
              if (oe.value = !1, p.value = l("عملیات انجام شد.", "Saved."), Oe.value && a.value.some((Le) => Le.key === Oe.value.key && (H.value.includes(Le) || x[Le.path]) && Le.resource === E.resource) && ["put", "post"].includes(E.method)) {
                const Le = Oe.value;
                Oe.value = void 0, B.value = !1, Ae(a.value.find((rt) => rt.key === Le.key)), s.value = Le.params, c.value = await Je(Y(k.value)), p.value = l("تغییر ثبت شد.", "Saved.");
              } else if (me.value) {
                Ae(re.value);
                try {
                  c.value = await Je(Y(re.value)), p.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (Ie.value) {
                const Le = _.value.id, rt = a.value.find((Nt) => Nt.method === "get" && Nt.path === "/v1/api/Invoice/{id}");
                if (rt) {
                  Ae(rt), s.value.id = Le;
                  try {
                    c.value = await Je(Y(rt)), p.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((dt = _.value) != null && dt.id && (t.module === "order" && E.path.startsWith("/v1/api/Order/{id}") && E.method !== "delete" || t.module === "licensing" && E.path.startsWith("/licenses/"))) {
                const Le = _.value.id, rt = a.value.find((Nt) => Nt.method === "get" && Nt.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (rt) {
                  Ae(rt), s.value.id = Le;
                  try {
                    c.value = await Je(Y(rt)), p.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(E.path) || M.value) && (Be != null && Be.id)) {
                const Le = a.value.find((rt) => rt.method === "get" && rt.path === (M.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (Le) {
                  Ae(Le), s.value.id = Be.id;
                  try {
                    c.value = await Je(Y(Le));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else E.path === "/tickets/reply" ? (Ae(a.value.find((Le) => Le.path === "/tickets/find")), s.value.id = ct.id, c.value = await Je(Y(k.value))) : Be || (Ae(
                a.value.find((Le) => Le.path === t.home && Le.method === "get") || a.value.find((Le) => Le.method === "get")
              ), c.value = await Je(Y(k.value)), p.value = l("تغییر ثبت شد.", "Saved."));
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
    function R(E) {
      s.value.pageNumber = Se.value + E, K();
    }
    function Ve(E) {
      ke(), r.value = D.value[E._idx];
      const z = ce.value.find(
        (he) => he.method === "get" && (he.path.endsWith("/{id}") || he.path.endsWith("/find"))
      );
      z && r.value.id && Ae(z, r.value);
    }
    const ut = ee(() => k.value && (k.value !== re.value && !ne.value || !!r.value)), Re = ee(
      () => {
        var E, z, he;
        return r.value || ((E = c.value) == null ? void 0 : E.ticket) || ((z = c.value) != null && z.id || (he = c.value) != null && he.code ? c.value : null);
      }
    );
    return (E, z) => {
      var he, Ee, xe, dt, ct, Be, Le, rt, Nt;
      return u(), m("details", {
        ref_key: "root",
        ref: V,
        class: "op",
        id: e.anchor,
        onToggle: qe(st, ["self"])
      }, [
        v("summary", null, [
          W(f(e.title) + " ", 1),
          F(O) ? P("", !0) : (u(), m("small", Eh, f(F(l)("فقط خواندن", "Read only")), 1)),
          ut.value ? (u(), ve(at, {
            key: 1,
            class: "return-list",
            "icon-label": F(l)("بازگشت به فهرست", "Back to list"),
            disabled: d.value,
            onClick: qe(Ze, ["stop", "prevent"])
          }, {
            default: se(() => [
              N(Fe, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : P("", !0)
        ]),
        g.value ? (u(), m(L, { key: 0 }, [
          e.module === "identity" ? (u(), ve(Uh, {
            key: 0,
            t: F(l)
          }, null, 8, ["t"])) : P("", !0),
          N(Ll, {
            message: h.value,
            tone: "danger",
            onDismiss: z[0] || (z[0] = (Ce) => h.value = "")
          }, null, 8, ["message"]),
          N(Ll, {
            message: p.value,
            tone: "success",
            duration: 5e3,
            onDismiss: z[1] || (z[1] = (Ce) => p.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && k.value === re.value && !B.value ? (u(), m("div", Oh, [
            v("span", null, f(F(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + f(((he = c.value) == null ? void 0 : he.activeSessions) ?? "–"), 1),
            F(O) && ((Ee = c.value) == null ? void 0 : Ee.activeSessions) > 1 ? (u(), m("button", {
              key: 0,
              onClick: z[2] || (z[2] = (Ce) => Me(a.value.find((De) => De.path === "/admin/api/sessions/others")))
            }, [
              N(Fe, { name: "log-out" }),
              W(f(F(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : P("", !0)
          ])) : P("", !0),
          k.value ? (u(), m(L, { key: 2 }, [
            v("div", Rh, [
              e.module === "payment" && k.value === re.value && !r.value ? (u(), m("div", Mh, [
                N(Qe, null, {
                  default: se(() => [
                    be(v("select", {
                      "onUpdate:modelValue": z[3] || (z[3] = (Ce) => s.value.purpose = Ce),
                      disabled: d.value,
                      "aria-label": F(l)("نوع پرداخت", "Payment purpose"),
                      onChange: z[4] || (z[4] = (Ce) => R(1 - Se.value))
                    }, [
                      v("option", jh, f(F(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                      v("option", Dh, f(F(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                      v("option", qh, f(F(l)("خرید", "Checkout")), 1)
                    ], 40, Nh), [
                      [nt, s.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              ne.value && !r.value ? (u(), m("div", Lh, [
                N(Qe, null, {
                  default: se(() => [
                    v("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: d.value,
                      "aria-label": F(l)("نوع فهرست", "List type"),
                      onChange: z[5] || (z[5] = (Ce) => je(Ce.target.value))
                    }, [
                      (u(!0), m(L, null, ie(H.value, (Ce) => (u(), m("option", {
                        key: Ce.key,
                        value: Ce.key
                      }, f(Ce.title), 9, Bh))), 128))
                    ], 40, Fh)
                  ]),
                  _: 1
                }),
                ae.value && !ge.value.includes(ae.value) ? (u(), ve(at, {
                  key: 0,
                  class: "add-action",
                  disabled: d.value,
                  onClick: z[6] || (z[6] = (Ce) => Me(ae.value))
                }, {
                  default: se(() => [
                    N(Fe, { name: "plus" }),
                    W(f(ae.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : P("", !0)
              ])) : P("", !0),
              v("div", zh, [
                ut.value ? P("", !0) : (u(), m(L, { key: 0 }, [
                  (u(!0), m(L, null, ie(ne.value && k.value !== re.value ? ge.value.filter((Ce) => Ce === ae.value) : ge.value, (Ce) => (u(), ve(at, {
                    class: "add-action",
                    key: Ce.key,
                    disabled: d.value,
                    onClick: (De) => Me(Ce)
                  }, {
                    default: se(() => [
                      N(Fe, {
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
                    "aria-expanded": B.value,
                    onClick: z[7] || (z[7] = (Ce) => B.value = !B.value)
                  }, f(F(l)("عملیات پیشرفته", "Advanced actions")), 9, Wh)
                ], 64))
              ]),
              !ut.value && !B.value && Pe.value.length ? (u(), m("button", {
                key: 2,
                class: "server-filter",
                disabled: d.value,
                onClick: z[8] || (z[8] = (Ce) => {
                  le.value = { ...s.value }, ue.value = !0;
                })
              }, [
                N(Fe, { name: "funnel" }),
                W(f(F(l)("فیلتر", "Filter")) + " " + f(ye.value.length || ""), 1)
              ], 8, Hh)) : P("", !0)
            ]),
            ue.value ? (u(), ve(Kt, {
              key: 0,
              modelValue: ue.value,
              "onUpdate:modelValue": z[11] || (z[11] = (Ce) => ue.value = Ce),
              drawer: "",
              title: F(l)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: se(() => [
                v("form", {
                  class: "server-query",
                  onSubmit: z[10] || (z[10] = qe((Ce) => we(), ["prevent"]))
                }, [
                  (u(!0), m(L, null, ie(Pe.value, (Ce) => (u(), ve(wa, {
                    key: Ce.name,
                    schema: Ce.schema,
                    doc: n.value,
                    field: Ce.name,
                    modelValue: le.value[Ce.name],
                    "onUpdate:modelValue": (De) => le.value[Ce.name] = De,
                    path: k.value.path,
                    t: F(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  v("div", Kh, [
                    N(at, { type: "submit" }, {
                      default: se(() => [
                        W(f(F(l)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    v("button", {
                      type: "button",
                      class: "link",
                      onClick: z[9] || (z[9] = (Ce) => we(!0))
                    }, f(F(l)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : P("", !0),
            (u(), ve(Zs(oe.value ? Kt : "div"), dl(oe.value ? { modelValue: !0, title: k.value.title } : {}, {
              "onUpdate:modelValue": z[17] || (z[17] = (Ce) => {
                Ce || Ze();
              })
            }), {
              default: se(() => {
                var Ce;
                return [
                  oe.value && h.value ? (u(), ve(F(xl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: se(() => [
                      W(f(h.value), 1)
                    ]),
                    _: 1
                  })) : P("", !0),
                  be(v("form", {
                    class: "action-form",
                    "data-method": k.value.method,
                    onSubmit: qe(K, ["prevent"])
                  }, [
                    v("div", Gh, [
                      v("strong", null, [
                        W(f(k.value.title) + " ", 1),
                        _.value ? (u(), m("bdi", Xh, f(_.value.serialNumber || _.value.number || _.value.code || _.value.title || _.value.name), 1)) : P("", !0)
                      ]),
                      v("span", null, f(k.value.method === "get" ? F(l)("مشاهده", "Read") : k.value.method === "delete" ? F(l)("حذف", "Delete") : k.value.method === "post" ? F(l)("ثبت یا اجرا", "Submit") : F(l)("ویرایش", "Edit")), 1)
                    ]),
                    be(v("label", null, [
                      W(f(F(l)("عملیات", "Action")), 1),
                      N(Qe, null, {
                        default: se(() => [
                          v("select", {
                            value: i.value,
                            disabled: d.value,
                            onChange: z[12] || (z[12] = (De) => Ae(a.value.find((gt) => gt.key === De.target.value)))
                          }, [
                            (u(!0), m(L, null, ie(a.value, (De) => (u(), m("option", {
                              key: De.key,
                              value: De.key
                            }, f(De.title), 9, Qh))), 128))
                          ], 40, Yh)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [$l, B.value || !oe.value && !D.value && k.value === re.value]
                    ]),
                    (u(), m("fieldset", {
                      key: i.value,
                      disabled: d.value,
                      class: "op-fields"
                    }, [
                      (u(!0), m(L, null, ie(k.value.params.filter((De) => !(_.value && De.in === "path") && (!Ue.value || !["pageNumber", "pageSize"].includes(De.name))), (De) => (u(), ve(wa, {
                        key: De.name,
                        schema: De.schema,
                        doc: n.value,
                        field: De.name,
                        modelValue: s.value[De.name],
                        "onUpdate:modelValue": (gt) => s.value[De.name] = gt,
                        required: De.required,
                        path: k.value.path,
                        t: F(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      me.value ? (u(), m("p", _h, f(F(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + f(q.value.toLocaleString(F(l)("fa", "en"))), 1)) : P("", !0),
                      Ie.value ? (u(), m("p", ep, [
                        W(f(F(l)("مبلغ فاکتور", "Invoice total")) + " " + f(Number(_.value.netPrice).toLocaleString(F(l)("fa", "en"))) + " · " + f(F(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + f(q.value.toLocaleString(F(l)("fa", "en"))) + " ", 1),
                        w.value ? (u(), m("span", tp, f(F(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : P("", !0)
                      ])) : P("", !0),
                      M.value ? (u(), ve(ev, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": z[13] || (z[13] = (De) => o.value = De),
                        t: F(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      J.value ? (u(), ve(hv, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": z[14] || (z[14] = (De) => o.value = De),
                        t: F(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      (u(!0), m(L, null, ie(J.value || M.value ? {} : Ie.value ? Object.fromEntries(Object.entries(k.value.schema.properties).filter(([De]) => ["drafts", "date", "description", "discount"].includes(De))) : k.value.schema.properties, (De, gt) => {
                        var hi;
                        return be((u(), ve(wa, {
                          key: "b" + gt,
                          schema: De,
                          doc: n.value,
                          field: gt,
                          customer: k.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[gt],
                          "onUpdate:modelValue": (jo) => o.value[gt] = jo,
                          required: (hi = k.value.schema.required) == null ? void 0 : hi.includes(gt),
                          path: k.value.path,
                          t: F(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [$l, !(me.value && ["idempotencyKey", "invoiceId"].includes(gt)) && !(_.value && gt === "id" && ["licensing", "referral"].includes(e.module)) && !(Oe.value && k.value.method === "put" && (e.module === "referral" && gt === "id" || e.module === "discount" && gt === "code")) && (k.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(gt))]
                        ]);
                      }), 128)),
                      k.value.schema.type === "array" ? (u(), ve(wa, {
                        key: 4,
                        schema: k.value.schema,
                        doc: n.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": z[15] || (z[15] = (De) => o.value = De),
                        path: k.value.path,
                        t: F(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : P("", !0),
                      k.value.binary || k.value.path === "/tickets/reply" ? (u(), ve(ci, {
                        key: 5,
                        modelValue: y.value,
                        "onUpdate:modelValue": z[16] || (z[16] = (De) => y.value = De),
                        max: k.value.path === "/tickets/reply" ? 5 : 1,
                        limit: k.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: F(l)("پیوست خصوصی", "Private attachment"),
                        disabled: d.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : P("", !0)
                    ], 8, Zh)),
                    k.value.method !== "get" ? (u(), m("small", lp, f(F(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : P("", !0),
                    N(at, {
                      disabled: w.value || (M.value ? !o.value.userId : J.value && (!((Ce = o.value.items) != null && Ce.length) || o.value.items.some((De) => De.netPrice < 0 || !De.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: k.value.method === "delete" ? "danger" : "primary",
                      busy: d.value
                    }, {
                      default: se(() => [
                        W(f(d.value ? F(l)("در حال اجرا…", "Working…") : k.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, Jh), [
                    [$l, B.value || e.module !== "identity" && (k.value.method !== "get" || !Re.value) && (k.value !== re.value && !ne.value || !D.value && !d.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && k.value === re.value && D.value && !B.value ? (u(), ve(Am, {
              key: 1,
              initial: c.value,
              base: de.value,
              t: F(l),
              write: F(O)
            }, null, 8, ["initial", "base", "t", "write"])) : D.value && !r.value ? (u(), m(L, { key: 2 }, [
              Ue.value && D.value.length ? (u(), m("small", ap, f(F(l)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : P("", !0),
              Z.value.length ? (u(), ve(Vl, {
                key: i.value + Se.value,
                title: e.title,
                columns: Z.value,
                rows: X.value,
                "row-key": "_idx",
                onOpen: Ve,
                views: ["table", "cards"],
                features: { actions: !0, filters: !Ue.value, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !Ue.value, size: !Ue.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: F(l)("fa", "en")
              }, {
                actions: se(({ row: Ce }) => [
                  $.value ? (u(), ve(xt, {
                    key: 0,
                    icon: "pencil",
                    label: F(l)("ویرایش", "Edit"),
                    disabled: d.value,
                    onClick: (De) => Me($.value, D.value[Ce._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : P("", !0),
                  N(xt, {
                    icon: "eye",
                    label: F(l)("جزئیات", "Details"),
                    disabled: d.value,
                    onClick: (De) => Ve(Ce)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : D.value.length ? (u(), ve(qn, {
                key: 2,
                value: D.value,
                t: F(l)
              }, null, 8, ["value", "t"])) : (u(), ve(F(ri), {
                key: 3,
                title: F(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              Ue.value ? (u(), m("div", np, [
                v("div", ip, [
                  k.value.params.some((Ce) => Ce.name === "pageSize") ? (u(), m("label", sp, [
                    W(f(F(l)("ردیف", "Rows")) + " ", 1),
                    N(Qe, null, {
                      default: se(() => [
                        be(v("select", {
                          "onUpdate:modelValue": z[18] || (z[18] = (Ce) => s.value.pageSize = Ce),
                          disabled: d.value,
                          onChange: z[19] || (z[19] = (Ce) => R(1 - Se.value))
                        }, [
                          (u(), m(L, null, ie([10, 20, 50, 100], (Ce) => v("option", {
                            key: Ce,
                            value: Ce
                          }, f(Ce.toLocaleString(F(l)("fa", "en"))), 9, up)), 64))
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
                  v("span", rp, f(F(l)("صفحهٔ ", "Page ")) + f(Se.value.toLocaleString(F(l)("fa", "en"))), 1),
                  Se.value > 1 || ze.value ? (u(), ve(F(va), {
                    key: 1,
                    "model-value": Se.value,
                    locale: F(l)("fa", "en"),
                    total: Math.max(Se.value + +!!ze.value, Math.ceil((((xe = c.value) == null ? void 0 : xe.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": z[20] || (z[20] = (Ce) => !d.value && R(Ce - Se.value))
                  }, null, 8, ["model-value", "locale", "total"])) : P("", !0)
                ])
              ])) : P("", !0)
            ], 64)) : P("", !0),
            fe.value.length ? (u(), m("div", dp, [
              (u(!0), m(L, null, ie(fe.value, (Ce) => (u(), m("button", {
                class: "link",
                onClick: (De) => te(Ce)
              }, f(Ce[4]), 9, cp))), 256))
            ])) : P("", !0),
            (dt = c.value) != null && dt.token || (ct = c.value) != null && ct.activationKey ? (u(), m("p", fp, f(F(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : P("", !0),
            e.module === "customer" && ((Be = Re.value) != null && Be.id) && ((Le = k.value.resource) != null && Le.endsWith("Customer")) && k.value.method === "get" ? (u(), ve(Lm, {
              key: Re.value.id,
              customer: Re.value,
              write: F(O),
              t: F(l),
              onReload: We
            }, null, 8, ["customer", "write", "t"])) : P("", !0),
            Re.value && k.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Re.value.items) || e.module === "payment" && Re.value.amount != null) ? (u(), ve(Rv, {
              key: 6,
              record: Re.value,
              module: e.module,
              t: F(l)
            }, null, 8, ["record", "module", "t"])) : Re.value && ["customer", "referral", "discount"].includes(e.module) ? (u(), ve(Bv, {
              key: 7,
              record: Re.value,
              types: Q.value,
              module: e.module,
              t: F(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || B.value) && (r.value != null || !D.value && c.value != null) ? (u(), ve(qn, {
              key: 8,
              value: r.value ?? c.value,
              t: F(l)
            }, null, 8, ["value", "t"])) : P("", !0),
            (rt = c.value) != null && rt.ticket ? (u(!0), m(L, { key: 9 }, ie(c.value.messages, (Ce) => (u(), m(L, null, [
              (u(!0), m(L, null, ie(F(Uo)(Ce), (De, gt) => (u(), m("a", {
                key: De,
                href: de.value + "/tickets/download?id=" + encodeURIComponent(c.value.ticket.id) + "&file=" + encodeURIComponent(De.slice(6)),
                download: ""
              }, f(F(l)("دریافت پیوست", "Download attachment")) + " · " + f(Ce.authorName) + " · " + f(gt + 1), 9, vp))), 128))
            ], 64))), 256)) : P("", !0),
            e.module === "payment" && ((Nt = Re.value) == null ? void 0 : Nt.status) === 3 && F(O) ? (u(), m("p", mp, f(F(l)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : P("", !0),
            Re.value ? (u(), m("div", hp, [
              (u(!0), m(L, null, ie(ce.value, (Ce) => (u(), m("button", {
                "data-action": Ce.key,
                key: Ce.key,
                disabled: d.value,
                onClick: (De) => Me(Ce, Re.value)
              }, f(Ce.title), 9, pp))), 128))
            ])) : P("", !0)
          ], 64)) : P("", !0)
        ], 64)) : P("", !0)
      ], 40, Ah);
    };
  }
};
function Vt(e, t, l, n, a) {
  return (i) => () => pe(yp, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const gp = Vt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), bp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: gp
}, Symbol.toStringTag, { value: "Module" })), kp = ["id"], wp = { class: "place-actions" }, Cp = { key: 1 }, $p = { key: 1 }, fi = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = T([]), n = T([]), a = T(!1), i = T(""), s = T(""), o = T({}), c = T(!1), r = T(!1), d = ee(() => l.value.map(ts)), h = ee(() => t[e.depth]), p = ee(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function g(U, O = "GET", k) {
      const j = await fetch("/v1/api/" + U, { method: O, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: k && JSON.stringify(k) });
      if (!j.ok) throw Error(j.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return O === "GET" ? j.json() : null;
    }
    let y;
    async function C() {
      y == null || y.abort();
      const U = y = new AbortController(), O = e.depth;
      a.value = !0, i.value = "";
      try {
        const [k, j] = await Promise.all([Ln(t[O].api, U.signal), O ? Ln(t[O - 1].api, U.signal) : []]);
        if (U.signal.aborted) return;
        n.value = k.map((M) => ({ ...M, parent: ts(M.province || M.country || {}).label })), l.value = j;
      } catch {
        U.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        U === y && (a.value = !1);
      }
    }
    function V(U = {}, O = !1) {
      var k, j;
      i.value = s.value = "", o.value = { ...U, parentId: ((k = U.province) == null ? void 0 : k.id) || ((j = U.country) == null ? void 0 : j.id) }, r.value = O, c.value = !0;
    }
    async function b() {
      var B, oe;
      if (a.value) return;
      const { id: U, name: O } = o.value;
      if (!(O != null && O.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: k, code: j } = h.value, M = l.value.find((re) => re.id === o.value.parentId);
      if (e.depth && !M && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const J = { name: O.trim(), countryId: e.depth === 1 ? M == null ? void 0 : M.id : (B = M == null ? void 0 : M.country) == null ? void 0 : B.id, provinceId: e.depth === 2 ? M == null ? void 0 : M.id : void 0 };
      j && (J[j] = ((oe = o.value[j]) == null ? void 0 : oe.trim()) || null), a.value = !0;
      try {
        await g(k + (U ? "/" + U : ""), r.value ? "DELETE" : U ? "PUT" : "POST", r.value ? void 0 : J), c.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (re) {
        i.value = re.message;
        return;
      } finally {
        a.value = !1;
      }
      await C();
    }
    return (U, O) => (u(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: O[8] || (O[8] = qe((k) => k.target.open && C(), ["self"]))
    }, [
      v("summary", null, f(h.value.title), 1),
      c.value ? P("", !0) : (u(), ve(Ll, {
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
      (u(), ve(Vl, {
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
        toolbar: se(() => [
          N(at, {
            class: "add-action",
            disabled: a.value,
            onClick: O[2] || (O[2] = (k) => V())
          }, {
            default: se(() => [
              W(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: se(({ row: k }) => [
          v("div", wp, [
            N(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (j) => V(k)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (j) => V(k, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      N(Kt, {
        modelValue: c.value,
        "onUpdate:modelValue": [
          O[6] || (O[6] = (k) => c.value = k),
          O[7] || (O[7] = (k) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: se(() => [
          v("form", {
            onSubmit: qe(b, ["prevent"])
          }, [
            i.value ? (u(), ve(F(xl), {
              key: 0,
              tone: "danger"
            }, {
              default: se(() => [
                W(f(i.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            r.value ? (u(), m("p", Cp, f(o.value.name) + " · " + f(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (u(), m(L, { key: 2 }, [
              N(_e, {
                modelValue: o.value.name,
                "onUpdate:modelValue": O[3] || (O[3] = (k) => o.value.name = k),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (u(), ve(Wt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": O[4] || (O[4] = (k) => o.value.parentId = k),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: d.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : P("", !0),
              e.depth && o.value.id ? (u(), m("small", $p, f(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : P("", !0),
              h.value.code ? (u(), ve(_e, {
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
              default: se(() => [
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
}, Sp = (e) => () => pe(fi, { t: e, depth: 2, anchor: "cities" }), xp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    const l = t, n = T([]), a = T([]), i = T(0), s = T(0), o = T(0), c = T(0), r = T(""), d = T(""), h = T(!1), p = T(!1), g = T(""), y = T(""), C = T(!1), V = T(), b = T(), U = T(""), O = T(!!e.picker), k = (fe) => "/media/library/" + fe;
    function j(fe) {
      return fe < 1024 ? fe.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        fe >= 1073741824 ? fe / 1073741824 : fe >= 1048576 ? fe / 1048576 : fe / 1024
      ) + (fe >= 1073741824 ? " GiB" : fe >= 1048576 ? " MiB" : " KiB");
    }
    async function M(fe, G = "GET", te) {
      const I = await fetch("/api/v1/media" + fe, {
        method: G,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": te instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: te,
        cache: "no-store"
      });
      if (!I.ok) throw I.status;
      if (I.status !== 204) return I.json();
    }
    async function J(fe) {
      if (!p.value) {
        p.value = !0, g.value = "", y.value = "";
        try {
          await fe();
        } catch (G) {
          const te = {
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
          g.value = te[Number(G)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    const B = T([]), oe = T(!1), re = T(""), ge = T(""), H = T(!1), ne = ee(() => Array.from(new Set(a.value.flatMap((fe) => fe.split("/").map((G, te, I) => I.slice(0, te + 1).join("/")))))), _ = ee(() => ne.value.filter((fe) => fe.split("/").slice(0, -1).join("/") === d.value)), me = ee(() => d.value ? d.value.split("/").map((fe, G, te) => te.slice(0, G + 1).join("/")) : []);
    function Ie(fe) {
      d.value = U.value = fe, r.value = "", h.value = !1, J(() => S());
    }
    function q(fe) {
      if (e.picker) return l("pick", fe.id);
      if (!oe.value) return We(fe);
      B.value = B.value.includes(fe) ? B.value.filter((G) => G !== fe) : [...B.value, fe];
    }
    function w(fe) {
      g.value = "", re.value = fe, ge.value = fe === "rename" ? d.value : fe === "create" && d.value ? d.value + "/" : "", H.value = !0;
    }
    function x() {
      J(async () => {
        const fe = re.value === "move";
        await M("?organize=1", "POST", JSON.stringify({
          action: re.value,
          source: fe || re.value === "create" ? "" : d.value,
          destination: ge.value.trim(),
          files: fe ? B.value.map(({ id: G, revision: te }) => ({ id: G, revision: te })) : []
        })), d.value = U.value = re.value === "remove" ? me.value.at(-2) || "" : ge.value.trim(), H.value = oe.value = !1, r.value = "", h.value = !1, await S(), y.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function S(fe = 0) {
      const G = await M(
        "?" + new URLSearchParams({
          q: r.value,
          folder: d.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(fe)
        })
      );
      B.value = [], n.value = G.files, a.value = G.folders, i.value = G.used, s.value = G.quota, o.value = G.total, c.value = fe;
    }
    const $ = T(), ae = T(0);
    let je = "";
    function Me() {
      location.hash === "#library" && !e.picker && J(() => S());
    }
    Tt(() => window.addEventListener("hashchange", Me)), Gt(() => window.removeEventListener("hashchange", Me)), Tt(() => J(async () => {
      await S();
      try {
        const fe = await di(e.picker);
        je = fe.key, $.value = fe.pending;
      } catch {
        je = "";
      }
    }));
    function Oe() {
      J(async () => {
        await Wa(je, $.value, M, () => {
        }, !0), $.value = void 0, b.value = void 0;
      });
    }
    function ke() {
      var G;
      const fe = ((G = $.value) == null ? void 0 : G.file) || b.value;
      fe && J(async () => {
        var A;
        const te = ((A = $.value) == null ? void 0 : A.params) || { name: fe.name, imageOnly: String(!!e.picker), public: String(O.value), folder: U.value };
        if (!$.value && je && fe.size > 0 && fe.size <= 67108864 && crypto.randomUUID)
          try {
            $.value = await Kf(je, fe, te);
          } catch {
            je = "";
          }
        const I = $.value ? await Wa(je, $.value, M, (D) => ae.value = D) : await za(() => M("?" + new URLSearchParams(te), "POST", fe));
        $.value = void 0, U.value = te.folder, r.value = "", d.value = U.value, h.value = !1, b.value = void 0, await S(), y.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + I.name, e.picker && I.thumbnail && l("pick", I.id);
      });
    }
    function We(fe) {
      g.value = "", V.value = { ...fe }, C.value = !0;
    }
    async function Ze(fe = !1) {
      const G = V.value;
      fe && !await Jt(e.t("فایل حذف شود؟ ", "Delete file? ") + G.name) || J(async () => {
        await M(
          "/" + G.id,
          fe ? "DELETE" : "PUT",
          JSON.stringify({
            name: G.name,
            folder: G.folder,
            public: G.public,
            alt: G.alt,
            revision: G.revision
          })
        ), C.value = !1, await S(), y.value = e.t("انجام شد.", "Done.");
      });
    }
    return (fe, G) => (u(), m("div", Pp, [
      v("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        v("strong", null, f(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("span", null, f((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        v("bdi", Up, f(j(i.value)) + " / " + f(j(s.value)), 1),
        v("small", null, f(i.value.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        v("progress", {
          class: it({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, Ap)
      ], 8, Tp),
      $.value ? (u(), m("div", Ep, [
        v("bdi", null, f($.value.file.name), 1),
        v("span", null, f($.value.params.folder || e.t("ریشه", "Root")) + " · " + f($.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        v("progress", {
          max: $.value.file.size,
          value: ae.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, Op),
        v("button", {
          disabled: p.value,
          onClick: ke
        }, f(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, Rp),
        v("button", {
          disabled: p.value,
          onClick: Oe
        }, f(e.t("لغو", "Cancel")), 9, Mp)
      ])) : (u(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: qe(ke, ["prevent"])
      }, [
        N(ci, {
          modelValue: b.value,
          "onUpdate:modelValue": G[0] || (G[0] = (te) => b.value = te),
          disabled: p.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        N(_e, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: U.value,
          "onUpdate:modelValue": G[1] || (G[1] = (te) => U.value = te),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? P("", !0) : (u(), ve(fl, {
          key: 0,
          kind: "switch",
          modelValue: O.value,
          "onUpdate:modelValue": G[2] || (G[2] = (te) => O.value = te)
        }, {
          default: se(() => [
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
          onClick: G[3] || (G[3] = (te) => w("create"))
        }, f(e.t("پوشهٔ جدید", "New folder")), 9, Dp),
        d.value ? (u(), m("button", {
          key: 0,
          disabled: p.value,
          onClick: G[4] || (G[4] = (te) => w("rename"))
        }, f(e.t("تغییر مسیر پوشه", "Rename folder")), 9, qp)) : P("", !0),
        d.value && !_.value.length && !o.value ? (u(), m("button", {
          key: 1,
          disabled: p.value,
          onClick: G[5] || (G[5] = (te) => w("remove"))
        }, f(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, Lp)) : P("", !0),
        v("button", {
          disabled: p.value,
          "aria-pressed": oe.value,
          onClick: G[6] || (G[6] = (te) => {
            oe.value = !oe.value, B.value = [];
          })
        }, f(oe.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, Fp),
        B.value.length ? (u(), m("button", {
          key: 2,
          disabled: p.value,
          onClick: G[7] || (G[7] = (te) => w("move"))
        }, f(e.t("انتقال", "Move")) + " · " + f(B.value.length.toLocaleString(e.t("fa", "en"))), 9, Bp)) : P("", !0)
      ])),
      N(Kt, {
        modelValue: H.value,
        "onUpdate:modelValue": G[10] || (G[10] = (te) => H.value = te),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: se(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: qe(x, ["prevent"])
          }, [
            re.value === "remove" ? (u(), m("p", zp, [
              W(f(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, f(d.value), 1)
            ])) : re.value === "move" ? (u(), m("label", Wp, [
              W(f(e.t("مقصد", "Destination")), 1),
              N(Qe, null, {
                default: se(() => [
                  be(v("select", {
                    "onUpdate:modelValue": G[8] || (G[8] = (te) => ge.value = te),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    v("option", Hp, f(e.t("ریشه", "Root")), 1),
                    (u(!0), m(L, null, ie(ne.value, (te) => (u(), m("option", { key: te }, f(te), 1))), 128))
                  ], 512), [
                    [nt, ge.value]
                  ])
                ]),
                _: 1
              })
            ])) : (u(), ve(_e, {
              key: 2,
              modelValue: ge.value,
              "onUpdate:modelValue": G[9] || (G[9] = (te) => ge.value = te),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            g.value ? (u(), m("p", Kp, f(g.value), 1)) : P("", !0),
            v("button", { disabled: p.value }, f(re.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, Jp)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (u(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (u(!0), m(L, null, ie(["", ...me.value, ..._.value], (te) => (u(), m("button", {
          type: "button",
          "aria-pressed": d.value === te,
          disabled: p.value,
          onClick: (I) => Ie(te)
        }, [
          N(Fe, {
            name: "folder-open",
            size: 17
          }),
          W(f(te.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, Xp))), 256))
      ], 8, Gp)) : P("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: G[15] || (G[15] = qe((te) => J(() => S()), ["prevent"]))
      }, [
        N(_e, {
          modelValue: r.value,
          "onUpdate:modelValue": G[11] || (G[11] = (te) => r.value = te),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          W(f(e.t("پوشه", "Folder")), 1),
          N(Qe, null, {
            default: se(() => [
              be(v("select", {
                "onUpdate:modelValue": G[12] || (G[12] = (te) => d.value = te),
                onChange: G[13] || (G[13] = (te) => Ie(d.value))
              }, [
                v("option", Yp, f(e.t("همه", "All")), 1),
                (u(!0), m(L, null, ie(ne.value, (te) => (u(), m("option", { key: te }, f(te), 1))), 128))
              ], 544), [
                [nt, d.value]
              ])
            ]),
            _: 1
          })
        ]),
        N(fl, {
          modelValue: h.value,
          "onUpdate:modelValue": G[14] || (G[14] = (te) => h.value = te)
        }, {
          default: se(() => [
            W(f(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: p.value }, f(e.t("جست‌وجو در رسانه", "Find media")), 9, Qp)
      ], 32),
      g.value && !C.value && !H.value ? (u(), m("p", Zp, f(g.value), 1)) : P("", !0),
      v("p", _p, f(p.value ? e.t("در حال پردازش…", "Working…") : y.value), 1),
      v("div", ey, [
        (u(!0), m(L, null, ie(n.value, (te) => (u(), m("button", {
          key: te.id,
          type: "button",
          class: "asset",
          "aria-pressed": oe.value ? B.value.includes(te) : void 0,
          onClick: (I) => q(te)
        }, [
          oe.value ? (u(), m("span", ly, f(B.value.includes(te) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : P("", !0),
          te.thumbnail ? (u(), m("img", {
            key: 1,
            src: k(te.id) + "?thumb=1",
            alt: te.alt,
            loading: "lazy"
          }, null, 8, ay)) : (u(), m("bdi", ny, f(te.mime), 1)),
          G[25] || (G[25] = W()),
          v("bdi", null, f(te.name), 1),
          v("small", null, f(te.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + f(j(te.size + te.thumbnail)) + " · " + f(te.references) + " " + f(e.t("ارجاع", "links")), 1)
        ], 8, ty))), 128))
      ]),
      !o.value && !p.value ? (u(), m("p", iy, f(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : P("", !0),
      o.value > 30 ? (u(), m("div", sy, [
        v("button", {
          type: "button",
          disabled: !c.value,
          onClick: G[16] || (G[16] = (te) => J(() => S(c.value - 30)))
        }, f(e.t("قبلی", "Previous")), 9, oy),
        v("button", {
          type: "button",
          disabled: c.value + 30 >= o.value,
          onClick: G[17] || (G[17] = (te) => J(() => S(c.value + 30)))
        }, f(e.t("بعدی", "Next")), 9, uy)
      ])) : P("", !0),
      N(Kt, {
        modelValue: C.value,
        "onUpdate:modelValue": G[24] || (G[24] = (te) => C.value = te),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: se(() => [
          V.value ? (u(), m("form", {
            key: 0,
            onSubmit: G[23] || (G[23] = qe((te) => Ze(), ["prevent"]))
          }, [
            v("bdi", null, f(V.value.id), 1),
            V.value.thumbnail ? (u(), m("img", {
              key: 0,
              src: k(V.value.id) + "?thumb=1",
              alt: V.value.alt
            }, null, 8, ry)) : P("", !0),
            N(_e, {
              required: "",
              modelValue: V.value.name,
              "onUpdate:modelValue": G[18] || (G[18] = (te) => V.value.name = te),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            N(_e, {
              modelValue: V.value.folder,
              "onUpdate:modelValue": G[19] || (G[19] = (te) => V.value.folder = te),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            N(_e, {
              modelValue: V.value.alt,
              "onUpdate:modelValue": G[20] || (G[20] = (te) => V.value.alt = te),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            N(fl, {
              modelValue: V.value.public,
              "onUpdate:modelValue": G[21] || (G[21] = (te) => V.value.public = te),
              disabled: !!V.value.references
            }, {
              default: se(() => [
                W(f(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: k(V.value.id) + "?download=1"
            }, f(e.t("دریافت فایل", "Download")), 9, dy),
            g.value ? (u(), m("p", cy, f(g.value), 1)) : P("", !0),
            v("button", { disabled: p.value }, f(e.t("ذخیرهٔ فایل", "Save file")), 9, fy),
            v("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!V.value.references,
              onClick: G[22] || (G[22] = (te) => Ze(!0))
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
    return (i, s) => a ? (u(), m(L, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, f(e.label), 1),
      (u(), ve(Au, { to: "body" }, [
        N(Kt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: se(() => [
            l.value ? (u(), ve(Oo, {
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
    }, i = T([]), s = T([]), o = T([]), c = T([]), r = T({}), d = T("page"), h = T("header"), p = T(!1), g = T(""), y = T(""), C = T(""), V = T(""), b = T({}), U = T({}), O = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function k(w) {
      const x = w ? { ...i.value.find((S) => S.id === w.id) || w } : t ? {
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
        ...x
      }, V.value = (x.tags || []).join("، ");
      for (const S of Object.keys(O)) {
        const $ = x[S] ? new Date(x[S]) : null, ae = $ ? new Date($.getTime() - $.getTimezoneOffset() * 6e4).toISOString() : "";
        b.value[S] = ae.slice(0, 10), U.value[S] = ae.slice(11, 16) || "00:00";
      }
    }
    k();
    async function j(w, x = "GET", S) {
      const $ = await fetch(w, {
        method: x,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: S ? JSON.stringify(S) : void 0
      });
      if (!$.ok)
        throw new Error(
          $.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : $.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return $.status === 204 ? null : $.json();
    }
    async function M(w) {
      if (!p.value) {
        p.value = !0, g.value = "";
        try {
          await w();
        } catch (x) {
          g.value = x.message;
        } finally {
          p.value = !1;
        }
      }
    }
    async function J() {
      const [w, x, S] = await Promise.all([
        j(l),
        j("/api/v1/catalog/taxonomy"),
        t ? j("/api/v1/content") : null
      ]);
      i.value = w, o.value = x.terms, s.value = S || w, await B();
    }
    async function B() {
      const w = await j(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(C.value)
      ), x = c.value.filter(
        (S) => {
          var $;
          return r.value.target === S.id || (($ = r.value.products) == null ? void 0 : $.includes(S.id));
        }
      );
      c.value = [
        ...new Map([...x, ...w].map((S) => [S.id, S])).values()
      ];
    }
    function oe(w) {
      t ? h.value = w : d.value = w, y.value = "", g.value = "", k();
    }
    const re = ee(
      () => i.value.filter(
        (w) => t ? w.location === h.value : w.kind === d.value
      )
    );
    function ge(w, x) {
      const S = [w.title || w.name];
      let $ = w.parent;
      for (; $ && S.length < 10; ) {
        const ae = x.find((je) => je.id === $);
        if (!ae) break;
        S.unshift(ae.title || ae.name), $ = ae.parent;
      }
      return S.join(" / ");
    }
    const H = ee(() => {
      const w = t ? re.value : i.value.filter((Me) => Me.kind === "category"), x = /* @__PURE__ */ new Map(), S = new Set(w.map((Me) => Me.id));
      for (const Me of w) {
        const Oe = S.has(Me.parent) ? Me.parent : "";
        x.has(Oe) || x.set(Oe, []), x.get(Oe).push(Me);
      }
      const $ = [], ae = /* @__PURE__ */ new Set();
      function je(Me, Oe, ke) {
        for (const We of (x.get(Me) || []).sort((Ze, fe) => Ze.position - fe.position || Ze.title.localeCompare(fe.title, "fa"))) {
          if (ae.has(We.id)) continue;
          ae.add(We.id);
          const Ze = ke || We.id === r.value.id;
          $.push({ ...We, depth: Oe, omit: Ze, label: ge(We, w), branch: x.has(We.id) }), je(We.id, Oe + 1, Ze);
        }
      }
      return je("", 0, !1), $;
    }), ne = ee(() => H.value.filter((w) => !w.omit)), _ = ee(() => (t || d.value === "category" ? H.value : re.value.map((x) => ({ ...x, label: ge(x, i.value), depth: 0 }))).filter((x) => jt(x.label).includes(jt(y.value))));
    function me(w) {
      const x = w === "product" ? c.value : w === "brand" || w === "category" ? o.value.filter(($) => $.kind === w) : s.value.filter(
        ($) => $.kind === (w === "topic" ? "category" : w)
      ), S = x.map(($) => ({ value: $.id, label: ge($, x) }));
      if (w === "product")
        for (const $ of t ? [r.value.target] : r.value.products || [])
          $ && !S.some((ae) => ae.value === $) && S.push({
            value: $,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + $.slice(0, 8)
          });
      return S;
    }
    async function Ie(w = !1) {
      if (!w && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const x = { ...r.value };
      delete x.label, !(w && !await Jt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && M(async () => {
        if (!t) {
          x.tags = V.value.split(/[,،]/).map((S) => S.trim()).filter(Boolean);
          for (const S of Object.keys(O))
            x[S] = b.value[S] ? (/* @__PURE__ */ new Date(
              b.value[S] + "T" + (U.value[S] || "00:00")
            )).toISOString() : null;
        }
        await j(
          l + (x.id ? "/" + x.id : ""),
          w ? "DELETE" : x.id ? "PUT" : "POST",
          w ? { revision: x.revision } : x
        ), k(), await J(), g.value = w ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function q(w) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[w.kind] + "/" + encodeURIComponent(w.slug);
    }
    return (w, x) => (u(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: x[25] || (x[25] = qe((S) => S.target.open && M(J), ["self"]))
    }, [
      v("summary", null, f(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (u(!0), m(L, null, ie(t ? a : n, (S, $) => (u(), m("button", {
          "aria-pressed": $ === (t ? h.value : d.value),
          onClick: (ae) => oe(String($))
        }, f(S), 9, hy))), 256))
      ]),
      v("div", py, [
        v("div", null, [
          be(v("input", {
            type: "search",
            "onUpdate:modelValue": x[0] || (x[0] = (S) => y.value = S),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, yy), [
            [He, y.value]
          ]),
          v("div", gy, [
            v("button", {
              class: "link",
              onClick: x[1] || (x[1] = (S) => k())
            }, f(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: x[2] || (x[2] = (S) => M(J))
            }, f(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !_.value.length && !p.value ? (u(), m("p", by, f(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : P("", !0),
          v("ul", null, [
            (u(!0), m(L, null, ie(_.value, (S) => (u(), m("li", {
              key: S.id,
              class: it({ child: S.depth }),
              style: rl({ paddingInlineStart: Math.min(S.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: ($) => k(S),
                "aria-pressed": r.value.id === S.id
              }, [
                v("bdi", {
                  title: S.label
                }, [
                  S.depth ? (u(), m("span", Cy, "↳ ")) : P("", !0),
                  W(f(S.depth && !y.value ? S.title : S.label), 1)
                ], 8, wy),
                v("small", null, f(S.published ? S.start && Date.parse(S.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : S.end && Date.parse(S.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, ky)
            ], 6))), 128))
          ])
        ]),
        (u(), m("form", {
          onSubmit: x[24] || (x[24] = qe((S) => Ie(), ["prevent"])),
          key: r.value.id || d.value + h.value
        }, [
          v("label", null, [
            W(f(e.t("عنوان", "Title")), 1),
            be(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": x[3] || (x[3] = (S) => r.value.title = S),
              dir: "auto"
            }, null, 512), [
              [He, r.value.title]
            ])
          ]),
          t ? (u(), m(L, { key: 0 }, [
            v("label", null, [
              W(f(e.t("نوع مقصد", "Destination type")), 1),
              N(Qe, null, {
                default: se(() => [
                  be(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": x[4] || (x[4] = (S) => r.value.kind = S),
                    onChange: x[5] || (x[5] = (S) => {
                      r.value.target = "", r.value.auto = !1;
                    })
                  }, [
                    (u(), m(L, null, ie(n, (S, $) => v("option", { value: $ }, f(S), 9, $y)), 64))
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
                "onUpdate:modelValue": x[6] || (x[6] = (S) => r.value.target = S),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [He, r.value.target]
              ])
            ])) : P("", !0)
          ], 64)) : (u(), m(L, { key: 1 }, [
            v("label", null, [
              W(f(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              be(v("input", {
                name: "slug",
                "onUpdate:modelValue": x[7] || (x[7] = (S) => r.value.slug = S),
                dir: "auto"
              }, null, 512), [
                [He, r.value.slug]
              ])
            ]),
            d.value === "banner" ? (u(), m("label", xy, [
              W(f(e.t("پیوند بنر", "Banner URL")), 1),
              be(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": x[8] || (x[8] = (S) => r.value.link = S)
              }, null, 512), [
                [He, r.value.link]
              ])
            ])) : (u(), m(L, { key: 1 }, [
              v("label", null, [
                W(f(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                be(v("textarea", {
                  "onUpdate:modelValue": x[9] || (x[9] = (S) => r.value.summary = S),
                  rows: "2"
                }, null, 512), [
                  [He, r.value.summary]
                ])
              ]),
              v("label", null, [
                W(f(e.t("متن", "Body")), 1),
                be(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": x[10] || (x[10] = (S) => r.value.body = S),
                  rows: "6"
                }, null, 512), [
                  [He, r.value.body]
                ])
              ])
            ], 64)),
            d.value === "article" ? (u(), m(L, { key: 2 }, [
              v("label", null, [
                W(f(e.t("نویسنده", "Author")), 1),
                be(v("input", {
                  "onUpdate:modelValue": x[11] || (x[11] = (S) => r.value.author = S)
                }, null, 512), [
                  [He, r.value.author]
                ])
              ]),
              v("label", null, [
                W(f(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                be(v("input", {
                  "onUpdate:modelValue": x[12] || (x[12] = (S) => V.value = S)
                }, null, 512), [
                  [He, V.value]
                ])
              ])
            ], 64)) : P("", !0)
          ], 64)),
          t || d.value === "category" || d.value === "article" ? (u(), ve(Wt, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": x[13] || (x[13] = (S) => r.value.parent = S),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...ne.value.map((S) => ({ label: S.label, value: S.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : P("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(d.value)) ? (u(), m(L, { key: 3 }, [
            v("div", Vy, [
              be(v("input", {
                "onUpdate:modelValue": x[14] || (x[14] = (S) => C.value = S),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: x[15] || (x[15] = nl(qe((S) => M(B), ["prevent"]), ["enter"]))
              }, null, 40, Iy), [
                [He, C.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: x[16] || (x[16] = (S) => M(B))
              }, f(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? P("", !0) : (u(), ve(Wt, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": x[17] || (x[17] = (S) => r.value.products = S),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: me("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : P("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (u(), m(L, { key: 4 }, [
            N(Wt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": x[18] || (x[18] = (S) => r.value.target = S),
              options: me(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (u(), m("label", Py, [
              be(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": x[19] || (x[19] = (S) => r.value.auto = S)
              }, null, 512), [
                [La, r.value.auto]
              ]),
              W(f(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : P("", !0)
          ], 64)) : P("", !0),
          !t && d.value === "collection" ? (u(), m(L, { key: 5 }, [
            (u(), m(L, null, ie(["category", "brand"], (S) => v("label", null, [
              W(f(S === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              N(Qe, null, {
                default: se(() => [
                  be(v("select", {
                    "onUpdate:modelValue": ($) => r.value[S] = $
                  }, [
                    x[26] || (x[26] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(L, null, ie(me(S), ($) => (u(), m("option", {
                      value: $.value
                    }, f($.label), 9, Uy))), 256))
                  ], 8, Ty), [
                    [nt, r.value[S]]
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
                "onUpdate:modelValue": x[20] || (x[20] = (S) => r.value.maxPrice = S)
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
          (u(!0), m(L, null, ie(t ? ["image", "icon"] : d.value === "banner" ? ["image", "mobile"] : ["image"], (S) => (u(), m("div", Ay, [
            r.value[S] ? (u(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[S] + "?thumb=1",
              alt: ""
            }, null, 8, Ey)) : P("", !0),
            N(Ha, {
              t: e.t,
              label: S === "icon" ? e.t("انتخاب آیکون", "Pick icon") : S === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: ($) => r.value[S] = $
            }, null, 8, ["t", "label", "onPick"]),
            r.value[S] ? (u(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: ($) => r.value[S] = ""
            }, f(e.t("برداشتن", "Remove")), 9, Oy)) : P("", !0)
          ]))), 256)),
          v("label", null, [
            W(f(e.t("ترتیب", "Position")), 1),
            be(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": x[21] || (x[21] = (S) => r.value.position = S),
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
            (u(), m(L, null, ie(O, (S, $) => v("div", My, [
              N(Ba, {
                modelValue: b.value[$],
                "onUpdate:modelValue": (ae) => b.value[$] = ae,
                label: S,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              be(v("input", {
                type: "time",
                "onUpdate:modelValue": (ae) => U.value[$] = ae,
                "aria-label": S
              }, null, 8, Ny), [
                [He, U.value[$]]
              ])
            ])), 64))
          ])),
          v("label", jy, [
            be(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": x[22] || (x[22] = (S) => r.value.published = S)
            }, null, 512), [
              [La, r.value.published]
            ]),
            W(f(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: p.value }, f(e.t("ذخیره تغییرها", "Save entry")), 9, Dy),
          !t && r.value.id && r.value.published && d.value !== "banner" ? (u(), m("a", {
            key: 7,
            href: q(r.value),
            target: "_blank",
            rel: "noopener"
          }, f(e.t("مشاهده در فروشگاه", "Open storefront")), 9, qy)) : P("", !0),
          r.value.id ? (u(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: p.value,
            onClick: x[23] || (x[23] = (S) => Ie(!0))
          }, f(e.t("حذف مورد", "Delete entry")), 9, Ly)) : P("", !0),
          v("p", Fy, f(p.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, my));
  }
}), By = (e) => () => pe(Ro, { t: e, module: "content" }), zy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
  return () => pe("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    pe("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? pe(Oo, { t: e }) : null
  ]);
}, _y = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zy
}, Symbol.toStringTag, { value: "Module" })), eg = Vt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), tg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eg
}, Symbol.toStringTag, { value: "Module" })), lg = (e) => () => pe(fi, { t: e, depth: 0, anchor: "locations" }), ag = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lg
}, Symbol.toStringTag, { value: "Module" })), ng = Vt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), ig = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ng
}, Symbol.toStringTag, { value: "Module" })), sg = (e) => () => pe(Ro, { t: e, module: "navigation" }), og = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    ], o = new Set((y = (g = document.querySelector("#app")) == null ? void 0 : g.dataset.pages) == null ? void 0 : y.split(/\s+/)), c = T({}), r = T({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function d(C, V) {
      location.hash = V + "?item=" + encodeURIComponent(C.id);
    }
    async function h(C) {
      var U, O;
      const V = C.filter((k) => !(k.id in c.value)).map((k) => k.id);
      if (o.has("popular") && V.length) {
        for (const k of V) c.value[k] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(V.map((k) => ["item", k]))).then((k) => k.ok ? k.json() : null).then((k) => {
          if (k != null && k.counts) for (const j of V) c.value[j] = k.counts[j] ?? 0;
        }).catch(() => {
        });
      }
      const b = new URLSearchParams();
      for (const k of C) !k.photo && !(k.id in r.value) && (r.value[k.id] = null, b.append("preview", k.id));
      if (b.size)
        try {
          const k = await fetch("/api/v1/catalog/variants?" + b);
          if (!k.ok) throw Error();
          for (const j of (await k.json()).rows) r.value[j.item.id] = ((O = (U = j.images) == null ? void 0 : U[0]) == null ? void 0 : O.url) || null;
        } catch {
        }
    }
    const p = ee(() => t.rows.map((C) => {
      var V, b;
      return {
        likes: c.value[C.item.id] ?? "—",
        id: C.item.id,
        title: C.item.title,
        code: C.item.code,
        price: C.price / (i ? 10 : 1),
        stock: C.item.totalInventory,
        barcode: C.item.barcode,
        photo: ((b = (V = C.images) == null ? void 0 : V[0]) == null ? void 0 : b.url) || r.value[C.item.id],
        state: C.item.isActive ? C.item.isSellable ? C.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: C
      };
    }));
    return (C, V) => (u(), ve(Vl, {
      "action-width": 198,
      onVisible: h,
      rows: p.value,
      columns: s,
      locale: F(n),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: se(() => [
        N(at, {
          class: "add-action",
          onClick: V[0] || (V[0] = (b) => l())
        }, {
          default: se(() => [
            W(f(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": se(({ row: b }) => [
        v("span", {
          class: it(["state-chip", b.source.item.isActive && b.source.item.isSellable && b.stock > 0 ? "success" : "warning"])
        }, f(b.state), 3)
      ]),
      "cell-price": se(({ value: b }) => [
        W(f(F(a).format(b)), 1)
      ]),
      "cell-stock": se(({ value: b }) => [
        W(f(F(a).format(b)), 1)
      ]),
      actions: se(({ row: b }) => [
        v("div", mg, [
          F(o).has("ratings") ? (u(), ve(xt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (U) => d(b, "ratings")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          F(o).has("reviews") ? (u(), ve(xt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (U) => d(b, "reviews")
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
    n.value = y.rows, a.value = y.units;
  }
  function d() {
    var y;
    const g = location.hash.slice(1);
    if (g === "products" && (i.value = void 0), g.startsWith("products-edit-")) {
      i.value = n.value.find((V) => V.item.id === g.slice(14)), l.value = void 0, t.value = "";
      const C = i.value;
      C && !((y = C.images) != null && y.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(C.item.id)).then((V) => V.json()).then((V) => {
        var b, U, O;
        i.value === C && (t.value = ((O = (U = (b = V.rows[0]) == null ? void 0 : b.images) == null ? void 0 : U[0]) == null ? void 0 : O.url) || "");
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
    const C = new FormData(g.target), V = (U) => C.get(U) === "" ? null : Number(C.get(U)), b = {
      Media: l.value,
      Revision: y.revision,
      Code: C.get("code"),
      Barcode: C.get("barcode") || null,
      IsActive: C.has("active"),
      IsSellable: C.has("sellable"),
      Price: V("price"),
      Stock: V("stock"),
      TaxRate: V("tax"),
      DutyRate: V("duty"),
      PrimaryUnitId: C.get("primary") || null,
      SecondaryUnitId: C.get("secondary") || null,
      UnitsRatio: V("ratio"),
      ConsumerFee: V("consumerFee"),
      Weight: V("weight"),
      Volume: V("volume")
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
    const y = g.item, C = (k, j, M, J = "number", B = {}) => pe("label", [k, pe("input", { type: J, name: j, value: M, dir: "ltr", min: 0, step: "any", ...B })]), V = (k, j, M) => pe("label", [k, pe(Qe, {}, () => pe("select", { name: j, value: (M == null ? void 0 : M.id) || "" }, [pe("option", { value: "" }, "—"), ...a.value.map((J) => pe("option", { value: J.id }, J.title))]))]), b = (k, j, M) => pe("label", { class: "check" }, [pe("input", { type: "checkbox", name: k, checked: M }), j]);
    return pe("form", { key: y.id, onSubmit: h }, [
      pe("h2", y.title),
      t.value && !((U = l.value) != null && U.length) ? pe("img", { src: t.value, alt: y.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : pe("div", { class: "gallery" }, (l.value ?? ((O = g.images) == null ? void 0 : O.map((k) => k.url)) ?? []).map((k, j, M) => pe("div", { key: k }, [
        pe("img", { src: k, alt: y.title, width: 72, height: 72 }),
        pe("button", { type: "button", class: "link", disabled: j === 0, onClick: () => l.value = [k, ...M.filter((J) => J !== k)] }, e("تصویر اصلی", "Cover")),
        pe("button", { type: "button", class: "link", onClick: () => l.value = M.filter((J) => J !== k) }, e("برداشتن", "Remove"))
      ]))),
      pe(Ha, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (k) => {
        var M;
        const j = l.value ?? ((M = g.images) == null ? void 0 : M.map((J) => J.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...j, "/media/library/" + k]));
      } }),
      pe("div", { class: "pair" }, [C(e("کد کالا", "SKU"), "code", y.code, "text", { required: !0 }), C(e("بارکد", "Barcode"), "barcode", y.barcode, "text")]),
      pe("div", { class: "pair" }, [C(e("قیمت به ریال", "Price in IRR"), "price", g.price, "number", { required: !0, min: 1, step: 1 }), C(e("موجودی", "Stock"), "stock", y.totalInventory, "number", { required: !0, step: 1 })]),
      pe("div", { class: "pair" }, [V(e("واحد اصلی", "Primary unit"), "primary", y.primaryUnit), V(e("واحد دوم", "Secondary unit"), "secondary", y.secondaryUnit)]),
      pe("div", { class: "pair" }, [C(e("وزن", "Weight"), "weight", y.weight), C(e("حجم", "Volume"), "volume", y.volume)]),
      C(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", y.consumerFee),
      C(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", y.unitsRatio),
      pe("div", { class: "pair" }, [C(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", y.taxRate), C(e("نرخ عوارض", "Duty rate"), "duty", y.dutyRate)]),
      pe("div", { class: "pair" }, [b("active", e("فعال", "Active"), y.isActive), b("sellable", e("قابل فروش", "Sellable"), y.isSellable)]),
      pe("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      pe("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => pe("section", { id: "products" }, [
    s.value ? pe("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : pe(hg, { rows: n.value, t: e, onRemove: c, onEdit: (g) => {
      s.value = "", location.hash = "products-edit-" + g.item.id;
    } })
  ]);
}
const yg = "after", gg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pg,
  placement: yg
}, Symbol.toStringTag, { value: "Module" })), bg = (e) => () => pe(fi, { t: e, depth: 1, anchor: "provinces" }), kg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), n = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = T([]), i = T(!1), s = T(""), o = T(""), c = T(), r = T(""), d = T(!1), h = T(), p = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let g = 0;
    async function y() {
      var k, j;
      const [V, b] = location.hash.slice(1).split("?"), U = ++g;
      if (V !== e.kind) return;
      const O = o.value = new URLSearchParams(b).get("item") || "";
      i.value = !0, s.value = "", a.value = [], c.value = null;
      try {
        const M = await Je(l + "?authors=1&item=" + encodeURIComponent(O)), J = t ? M.reviews : M, B = new Set(J.map((ge) => t ? ge.item : ge.kind === "product" ? ge.key : null).filter(Boolean));
        O && B.add(O);
        const oe = new URLSearchParams();
        for (const ge of B) oe.append("preview", ge);
        const re = /* @__PURE__ */ new Map();
        if (oe.size) {
          const ge = await Je("/api/v1/catalog/variants?" + oe).catch(() => null);
          for (const H of (ge == null ? void 0 : ge.rows) || []) re.set(H.item.id, { title: H.item.title, code: H.item.code, photo: (j = (k = H.images) == null ? void 0 : k[0]) == null ? void 0 : j.url });
        }
        if (U !== g) return;
        c.value = re.get(O), a.value = J.map((ge, H) => {
          var ne, _, me, Ie;
          return { ...ge, ...re.get(ge.item || ge.key) || { title: ((_ = (ne = M.items) == null ? void 0 : ne[H]) == null ? void 0 : _.name) || (ge.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((Ie = (me = M.items) == null ? void 0 : me[H]) == null ? void 0 : Ie.code) || "–" }, author: ge.author || e.t("مشتری", "Customer"), score: "★".repeat(ge.stars || 0) };
        }), O || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: J.length }));
      } catch {
        U === g && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        U === g && (i.value = !1);
      }
    }
    async function C(V, b) {
      if (!(i.value || b === !1 && !await Jt(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await Je(l + "/" + V.id, "put", b === void 0 ? { reply: r.value.trim() } : { approve: b }), d.value = !1, await y();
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
    }), (V, b) => {
      var U, O, k;
      return u(), m("section", { id: e.kind }, [
        v("h2", null, f(F(n)), 1),
        o.value ? (u(), m("div", Cg, [
          (U = c.value) != null && U.photo ? (u(), m("img", {
            key: 0,
            src: c.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, $g)) : P("", !0),
          v("strong", null, f((O = c.value) == null ? void 0 : O.title) + " · " + f((k = c.value) == null ? void 0 : k.code), 1),
          v("a", {
            href: "#" + e.kind
          }, f(e.t("همه", "All")), 9, Sg),
          v("a", xg, f(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : P("", !0),
        s.value && !d.value ? (u(), m("p", Vg, f(s.value), 1)) : i.value ? (u(), m("p", Ig, f(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (u(), ve(Vl, {
          key: 3,
          columns: p,
          rows: a.value,
          title: F(n),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: se(({ row: j }) => [
            v("div", Pg, [
              t ? (u(), ve(xt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (M) => {
                  h.value = j, r.value = j.reply || "", d.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : P("", !0),
              N(xt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (M) => C(j, !0)
              }, null, 8, ["label", "onClick"]),
              N(xt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (M) => C(j, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (u(), m("p", Tg, f(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (u(), ve(Kt, {
          key: 5,
          modelValue: d.value,
          "onUpdate:modelValue": b[2] || (b[2] = (j) => d.value = j),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: se(() => {
            var j;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: b[1] || (b[1] = qe((M) => C(h.value), ["prevent"]))
              }, [
                v("blockquote", null, f((j = h.value) == null ? void 0 : j.text), 1),
                v("label", null, [
                  W(f(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  be(v("textarea", {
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
    return (t, l) => (u(), ve(Mo, {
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
    return (t, l) => (u(), ve(Mo, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, Dg = (e) => () => pe(jg, { t: e }), qg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    ], n = T("category"), a = T([]), i = T([]), s = T(), o = T(""), c = T(!1), r = T(""), d = T(""), h = T(!1), p = T([]), g = T(), y = T(), C = T(""), V = T(""), b = ee(() => {
      const q = [];
      function w(x, S) {
        for (const $ of x) {
          const ae = S + $.name;
          q.push({ id: $.id, name: ae }), w($.children || [], ae + " / ");
        }
      }
      return w(i.value, ""), q;
    }), U = ee(() => a.value.filter((q) => q.kind === "brand")), O = ee(() => a.value.filter((q) => q.kind === "attribute")), k = ee(() => {
      const q = new Map(b.value.map((w) => [w.id, w.name]));
      return a.value.filter((w) => w.kind === n.value).map((w) => {
        var x;
        return {
          id: w.id,
          name: w.name,
          slug: w.slug,
          position: w.position,
          parent: q.get(w.parent || "") || e.t("ریشه", "Root"),
          type: ((x = l.find(([S]) => S === w.type)) == null ? void 0 : x[1]) || "—"
        };
      });
    }), j = ee(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...n.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...n.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function M(q) {
      var S;
      const w = new Map(a.value.map(($) => [$.id, $.parent])), x = /* @__PURE__ */ new Set();
      for (; q && !x.has(q); ) {
        if (q === ((S = s.value) == null ? void 0 : S.id)) return !0;
        x.add(q), q = w.get(q) || "";
      }
      return !1;
    }
    async function J(q, w = "GET", x) {
      const S = await fetch("/api/v1/catalog/" + q, {
        method: w,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(x),
        cache: "no-store"
      });
      if (!S.ok) throw S.status;
      if (S.status !== 204) return S.json();
    }
    async function B(q) {
      if (!c.value) {
        c.value = !0, r.value = "", d.value = "";
        try {
          await q();
        } catch (w) {
          d.value = w === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : w === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : w === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          c.value = !1;
        }
      }
    }
    async function oe() {
      const q = await J("taxonomy");
      a.value = q.terms, i.value = q.tree, h.value = !0;
    }
    function re(q = "") {
      var x;
      const w = a.value.find((S) => S.id === q);
      s.value = w ? { ...w, parent: w.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((x = w == null ? void 0 : w.options) == null ? void 0 : x.join(`
`)) || "";
    }
    function ge(q) {
      B(async () => {
        n.value = q, s.value = void 0, g.value = void 0, y.value = void 0, await oe(), q === "group" && await _("");
      });
    }
    function H() {
      B(async () => {
        const q = { ...s.value };
        q.kind === "attribute" && (q.options = q.type === "choice" ? o.value.split(/\r?\n/).map((w) => w.trim()).filter(Boolean) : []), await J(q.id ? "terms/" + q.id : "terms", q.id ? "PUT" : "POST", q), s.value = void 0, await oe(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function ne(q) {
      const w = a.value.find((x) => x.id === q);
      await Jt(e.t("حذف شود؟ ", "Delete? ") + w.name) && B(async () => {
        await J("terms/" + w.id, "DELETE", { revision: w.revision }), s.value = void 0, await oe(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function _(q) {
      const w = await J(
        "groups?" + (q ? "after=" + q + "&" : "") + "q=" + encodeURIComponent(C.value)
      );
      p.value = w, V.value = q, g.value = void 0, y.value = void 0;
    }
    function me(q) {
      B(async () => {
        const w = await J("groups/" + q.id);
        g.value = q, y.value = w;
      });
    }
    function Ie() {
      B(async () => {
        const q = y.value, w = Object.fromEntries(
          Object.entries(q.values).filter(([, x]) => x == null ? void 0 : x.trim())
        );
        await J("groups/" + g.value.id, "PUT", {
          ...q,
          values: w,
          primary: q.categories.length === 1 ? q.categories[0] : q.categories.length ? q.primary : ""
        }), q.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (q, w) => {
      var x, S;
      return u(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: w[21] || (w[21] = ($) => {
          $.target.open && !h.value && ge("category");
        })
      }, [
        v("summary", null, f(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        s.value ? (u(), m("div", Kg, [
          v("strong", null, f(s.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + f((x = t.find(($) => $[0] === n.value)) == null ? void 0 : x[1]), 1),
          v("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: w[2] || (w[2] = ($) => s.value = void 0)
          }, [
            N(Fe, { name: "chevron-left" })
          ], 8, Jg)
        ])) : (u(), m("div", Bg, [
          N(Qe, null, {
            default: se(() => [
              v("select", {
                class: "resource-list",
                value: n.value,
                disabled: c.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: w[0] || (w[0] = ($) => ge($.target.value))
              }, [
                (u(), m(L, null, ie(t, ([$, ae]) => v("option", {
                  key: $,
                  value: $
                }, f(ae), 9, Wg)), 64))
              ], 40, zg)
            ]),
            _: 1
          }),
          n.value !== "group" ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: c.value,
            onClick: w[1] || (w[1] = ($) => re())
          }, [
            N(Fe, { name: "plus" }),
            W(f(e.t("افزودن", "Add")), 1)
          ], 8, Hg)) : P("", !0)
        ])),
        d.value ? (u(), m("p", Gg, f(d.value), 1)) : P("", !0),
        r.value ? (u(), m("p", Xg, f(r.value), 1)) : P("", !0),
        h.value ? (u(), m("div", {
          key: 4,
          class: "tax-grid",
          inert: c.value
        }, [
          n.value !== "group" ? (u(), m(L, { key: 0 }, [
            s.value ? (u(), m("form", {
              key: s.value.id,
              class: "term-editor",
              onSubmit: qe(H, ["prevent"])
            }, [
              N(_e, {
                modelValue: s.value.name,
                "onUpdate:modelValue": w[4] || (w[4] = ($) => s.value.name = $),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              N(_e, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": w[5] || (w[5] = ($) => s.value.slug = $),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              N(_e, {
                modelValue: s.value.position,
                "onUpdate:modelValue": w[6] || (w[6] = ($) => s.value.position = $),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (u(), m("label", Qg, [
                W(f(e.t("والد", "Parent")), 1),
                N(Qe, null, {
                  default: se(() => [
                    be(v("select", {
                      "onUpdate:modelValue": w[7] || (w[7] = ($) => s.value.parent = $)
                    }, [
                      v("option", Zg, f(e.t("ریشه", "Root")), 1),
                      (u(!0), m(L, null, ie(b.value, ($) => (u(), m("option", {
                        key: $.id,
                        disabled: M($.id),
                        value: $.id
                      }, f($.name), 9, _g))), 128))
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
                  "onUpdate:modelValue": w[8] || (w[8] = ($) => s.value.image = $),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                N(_e, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": w[9] || (w[9] = ($) => s.value.icon = $),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                N(Ha, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: w[10] || (w[10] = ($) => {
                    s.value && (s.value.image = $);
                  })
                }, null, 8, ["t", "label"]),
                N(Ha, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: w[11] || (w[11] = ($) => {
                    s.value && (s.value.icon = $);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (u(), m("small", tb, "media/taxonomy/" + f(s.value.image) + ".webp", 1)) : P("", !0),
                s.value.icon ? (u(), m("small", lb, "media/icons/" + f(s.value.icon) + ".webp", 1)) : P("", !0)
              ])) : (u(), m(L, { key: 2 }, [
                v("label", null, [
                  W(f(e.t("نوع مقدار", "Value type")), 1),
                  N(Qe, null, {
                    default: se(() => [
                      be(v("select", {
                        "onUpdate:modelValue": w[12] || (w[12] = ($) => s.value.type = $)
                      }, [
                        (u(), m(L, null, ie(l, ([$, ae]) => v("option", {
                          key: $,
                          value: $
                        }, f(ae), 9, ab)), 64))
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
                    "onUpdate:modelValue": w[13] || (w[13] = ($) => o.value = $)
                  }, null, 512), [
                    [He, o.value]
                  ])
                ])) : P("", !0)
              ], 64)),
              v("div", ib, [
                v("button", sb, [
                  N(Fe, { name: "check" }),
                  W(f(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (u(), ve(Vl, {
              key: n.value,
              columns: j.value,
              rows: k.value,
              title: (S = t.find(($) => $[0] === n.value)) == null ? void 0 : S[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: w[3] || (w[3] = ($) => re($.id))
            }, {
              actions: se(({ row: $ }) => [
                N(xt, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (ae) => re($.id)
                }, null, 8, ["label", "onClick"]),
                N(xt, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (ae) => ne($.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (u(), m(L, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: w[15] || (w[15] = qe(($) => B(() => _("")), ["prevent"]))
              }, [
                N(_e, {
                  modelValue: C.value,
                  "onUpdate:modelValue": w[14] || (w[14] = ($) => C.value = $),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, f(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (u(!0), m(L, null, ie(p.value, ($) => {
                  var ae;
                  return u(), m("li", {
                    key: $.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": $.id === ((ae = g.value) == null ? void 0 : ae.id),
                      onClick: (je) => me($)
                    }, f($.name) + " · " + f($.id), 9, ob)
                  ]);
                }), 128))
              ]),
              p.value.length ? P("", !0) : (u(), m("p", ub, f(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              V.value ? (u(), m("button", {
                key: 1,
                class: "link",
                onClick: w[16] || (w[16] = ($) => B(() => _("")))
              }, f(e.t("از ابتدا", "First page")), 1)) : P("", !0),
              p.value.length === 50 ? (u(), m("button", {
                key: 2,
                onClick: w[17] || (w[17] = ($) => B(() => _(p.value.at(-1).id)))
              }, f(e.t("ادامه", "More")), 1)) : P("", !0)
            ]),
            y.value && g.value ? (u(), m("form", {
              key: 0,
              onSubmit: qe(Ie, ["prevent"])
            }, [
              v("h2", null, f(g.value.name), 1),
              v("label", null, [
                W(f(e.t("برند", "Brand")), 1),
                N(Qe, null, {
                  default: se(() => [
                    be(v("select", {
                      "onUpdate:modelValue": w[18] || (w[18] = ($) => y.value.brand = $)
                    }, [
                      w[22] || (w[22] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(L, null, ie(U.value, ($) => (u(), m("option", {
                        key: $.id,
                        value: $.id
                      }, f($.name), 9, rb))), 128))
                    ], 512), [
                      [nt, y.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              b.value.length ? (u(), m("fieldset", db, [
                v("legend", null, f(e.t("دسته‌ها", "Categories")), 1),
                (u(!0), m(L, null, ie(b.value, ($) => (u(), ve(fl, {
                  key: $.id,
                  value: $.id,
                  modelValue: y.value.categories,
                  "onUpdate:modelValue": w[19] || (w[19] = (ae) => y.value.categories = ae)
                }, {
                  default: se(() => [
                    W(f($.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : P("", !0),
              y.value.categories.length > 1 ? (u(), m("label", cb, [
                W(f(e.t("دستهٔ اصلی", "Primary category")), 1),
                N(Qe, null, {
                  default: se(() => [
                    be(v("select", {
                      required: "",
                      "onUpdate:modelValue": w[20] || (w[20] = ($) => y.value.primary = $)
                    }, [
                      (u(!0), m(L, null, ie(b.value.filter(
                        ($) => y.value.categories.includes($.id)
                      ), ($) => (u(), m("option", {
                        key: $.id,
                        value: $.id
                      }, f($.name), 9, fb))), 128))
                    ], 512), [
                      [nt, y.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              (u(!0), m(L, null, ie(O.value, ($) => (u(), m("label", {
                key: $.id
              }, [
                W(f($.name) + " ", 1),
                $.type === "choice" || $.type === "boolean" ? (u(), ve(Qe, { key: 0 }, {
                  default: se(() => [
                    be(v("select", {
                      "onUpdate:modelValue": (ae) => y.value.values[$.id] = ae
                    }, [
                      w[23] || (w[23] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(L, null, ie($.type === "choice" ? $.options : ["true", "false"], (ae) => (u(), m("option", {
                        key: ae,
                        value: ae
                      }, f($.type === "boolean" ? ae === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : ae), 9, mb))), 128))
                    ], 8, vb), [
                      [nt, y.value.values[$.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : be((u(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (ae) => y.value.values[$.id] = ae,
                  inputmode: $.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, hb)), [
                  [He, y.value.values[$.id]]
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
}, Symbol.toStringTag, { value: "Module" })), wb = { class: "home-editor" }, Cb = ["disabled"], $b = ["onUpdate:modelValue"], Sb = ["onUpdate:modelValue"], xb = { key: 0 }, Vb = ["onUpdate:modelValue", "required"], Ib = { value: "" }, Pb = ["value"], Tb = ["value"], Ub = ["disabled", "onClick"], Ab = ["disabled", "onClick"], Eb = ["onClick"], Ob = ["disabled", "onClick"], Rb = ["onClick"], Mb = ["value"], Nb = ["disabled"], jb = { role: "status" }, Db = ["disabled"], as = "/api/v1/themes/home", qb = /* @__PURE__ */ zl({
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
        const [d, h] = await Promise.all([
          fetch(as),
          fetch("/api/v1/content")
        ]);
        if (!d.ok || !h.ok) throw Error();
        l.value = await d.json(), n.value = await h.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function c() {
      s.value = !0;
      try {
        const d = await fetch(as, {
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
        onSubmit: qe(c, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (u(!0), m(L, null, ie(l.value.sections, (p, g) => (u(), m("div", {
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
                [He, p.heading]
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
                  He,
                  p.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(p.kind) ? (u(), m("label", xb, [
              W(f(e.t("منبع", "Source")) + " ", 1),
              N(Qe, null, {
                default: se(() => [
                  be(v("select", {
                    "onUpdate:modelValue": (y) => p.target = y,
                    required: p.kind === "showcase"
                  }, [
                    v("option", Ib, f(p.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (u(!0), m(L, null, ie(n.value.filter(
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
              p.kind !== "products" ? (u(), m(L, { key: 0 }, [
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
            N(Qe, null, {
              default: se(() => [
                be(v("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (p) => a.value = p)
                }, [
                  (u(!0), m(L, null, ie(Object.keys(t).filter((p) => p !== "products"), (p) => (u(), m("option", {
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
}), Lb = { class: "theme-panel" }, Fb = ["disabled"], Bb = { role: "status" }, zb = { key: 0 }, Wb = ["href"], Hb = ["disabled"], Kb = ["disabled", "onClick"], ns = "/api/v1/themes", Jb = /* @__PURE__ */ zl({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T(), l = T(!1), n = T(""), a = T(), i = ee(() => {
      var r;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((r = t.value) == null ? void 0 : r.themes) ?? []
      ];
    });
    async function s() {
      const r = await fetch(ns);
      if (!r.ok) throw Error();
      t.value = await r.json();
    }
    async function o(r, d) {
      var h;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (r !== void 0) {
            const p = await fetch(ns + r, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": d ? "application/zip" : "application/json"
              },
              body: d ?? JSON.stringify({ revision: (h = t.value) == null ? void 0 : h.revision })
            });
            if (p.status === 409)
              n.value = d ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (p.status === 400 || p.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (p.ok) n.value = d ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), d && a.value && (a.value = void 0);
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
    function c() {
      const r = a.value;
      r && o("", r);
    }
    return Tt(() => o()), (r, d) => (u(), m("div", Lb, [
      N(qb, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: qe(c, ["prevent"])
      }, [
        N(ci, {
          modelValue: a.value,
          "onUpdate:modelValue": d[0] || (d[0] = (h) => a.value = h),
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
      t.value ? (u(!0), m(L, { key: 0 }, ie(i.value, (h) => (u(), m("div", {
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
        }, f(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, Wb),
        t.value.previous === h.id ? (u(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: d[1] || (d[1] = (p) => o("/rollback"))
        }, f(e.t("بازگشت به این نسخه", "Restore this version")), 9, Hb)) : t.value.active !== h.id ? (u(), m("button", {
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
  for (const c of e) {
    const r = Yb["./pages/" + c + ".ts"];
    if (!r) continue;
    const d = r.placement === "after" ? i : a, h = n[c];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? d.push(Vt(h[0], c, h[1], h[2], h[3])(t)) : d.push(r.default(t));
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
    }), c = ee(() => {
      var k;
      return ((k = l.value) == null ? void 0 : k.items) || [];
    }), r = ee(() => c.value.filter((k) => k.closed).length), d = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), h = ee(() => l.value.totalCount > c.value.length), p = ee(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        h.value ? e.t("مبلغ سفارش‌های اخیر", "Recent order total") : e.t("مبلغ سفارش‌ها", "Order total"),
        s(c.value.reduce((k, j) => k + (j.netPrice ?? j.price), 0))
      ],
      [
        "package",
        h.value ? e.t("باز از سفارش‌های اخیر", "Recent open orders") : e.t("سفارش باز", "Open orders"),
        a.format(c.value.length - r.value)
      ],
      [
        "badge-check",
        h.value ? e.t("بسته از سفارش‌های اخیر", "Recent closed orders") : e.t("سفارش بسته", "Closed orders"),
        a.format(r.value)
      ]
    ]), g = T(0), y = (k) => k.netPrice ?? k.price, C = ee(() => Math.max(0, ...c.value.map(y)));
    function V(k, j) {
      return [
        k.number || e.t("سفارش", "Order") + " " + a.format(j + 1),
        o.format(new Date(k.date)),
        s(y(k))
      ].join(" · ");
    }
    function b(k, j) {
      const M = { Home: 0, End: c.value.length - 1 }, J = k.currentTarget.matches(":dir(rtl)");
      M.ArrowRight = j + (J ? -1 : 1), M.ArrowLeft = j + (J ? 1 : -1), Object.hasOwn(M, k.key) && (k.preventDefault(), g.value = Math.max(0, Math.min(c.value.length - 1, M[k.key])), k.currentTarget.parentElement.children[g.value].focus());
    }
    function U(k) {
      var j;
      location.hash = "orders", (j = document.getElementById("orders")) == null || j.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: k }
      }));
    }
    async function O() {
      n.value = !1;
      try {
        l.value = await Je("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return Tt(() => {
      e.pages.has("orders") && O();
    }), (k, j) => (u(), m(L, null, [
      v("div", Zb, [
        v("div", null, [
          v("h1", null, [
            W(f(e.t("پیشخوان", "Overview")), 1),
            F(t) ? (u(), m(L, { key: 0 }, [
              j[0] || (j[0] = W(" · ", -1)),
              v("bdi", null, f(F(t)), 1)
            ], 64)) : P("", !0)
          ]),
          e.pages.has("orders") ? (u(), m("small", _b, [
            n.value ? (u(), m(L, { key: 0 }, [
              W(f(e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")), 1)
            ], 64)) : l.value ? c.value.length && h.value ? (u(), m(L, { key: 2 }, [
              W(f(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + f(F(a).format(c.value.length)) + " " + f(e.t("سفارش اخیر از", "latest orders of")) + " " + f(F(a).format(l.value.totalCount)), 1)
            ], 64)) : c.value.length ? (u(), m(L, { key: 3 }, [
              W(f(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : P("", !0) : (u(), m(L, { key: 1 }, [
              W(f(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : P("", !0)
        ]),
        e.pages.has("orders") ? (u(), m("a", e1, [
          W(f(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          N(Fe, {
            name: "chevron-left",
            size: 16
          })
        ])) : P("", !0)
      ]),
      n.value ? (u(), m("button", {
        key: 0,
        class: "dash-retry",
        onClick: O
      }, f(e.t("تلاش دوباره", "Retry")), 1)) : l.value ? (u(), m(L, { key: 1 }, [
        v("div", t1, [
          (u(!0), m(L, null, ie(p.value, ([M, J, B]) => (u(), m("article", { key: M }, [
            (u(), m("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + M
              }, null, 8, l1)
            ])),
            v("span", null, f(J), 1),
            v("strong", null, [
              v("bdi", null, f(B), 1)
            ])
          ]))), 128))
        ]),
        c.value.length ? (u(), m(L, { key: 0 }, [
          v("div", a1, [
            v("article", n1, [
              v("div", i1, [
                v("h2", s1, f(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
                v("strong", null, f(s(y(c.value[g.value]))), 1)
              ]),
              v("div", o1, [
                v("bdi", null, f(c.value[g.value].number || e.t("سفارش", "Order") + " " + F(a).format(g.value + 1)), 1),
                W(" · " + f(F(o).format(new Date(c.value[g.value].date))) + " · " + f(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              v("div", u1, [
                v("div", r1, [
                  v("span", null, f(F(a).format(C.value / (i ? 10 : 1))), 1),
                  C.value ? (u(), m("span", d1, f(F(a).format(C.value / (i ? 20 : 2))), 1)) : P("", !0),
                  C.value ? (u(), m("span", c1, f(F(a).format(0)), 1)) : P("", !0)
                ]),
                v("div", f1, [
                  (u(!0), m(L, null, ie(c.value, (M, J) => (u(), m("button", {
                    key: M.id,
                    type: "button",
                    "aria-label": V(M, J),
                    "aria-pressed": J === g.value,
                    tabindex: J === g.value ? 0 : -1,
                    onClick: (B) => g.value = J,
                    onKeydown: (B) => b(B, J)
                  }, [
                    v("span", {
                      style: rl({ height: (C.value ? y(M) * 100 / C.value : 0) + "%" })
                    }, null, 4),
                    v("small", null, f(F(a).format(J + 1)), 1)
                  ], 40, v1))), 128))
                ])
              ])
            ]),
            v("article", null, [
              v("h2", null, f(e.t("وضعیت سفارش‌ها", "Order breakdown")), 1),
              v("div", m1, [
                (u(), m("svg", h1, [
                  j[1] || (j[1] = v("circle", {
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
                  }, null, 8, p1)
                ])),
                v("b", null, [
                  W(f(F(a).format(c.value.length)) + " ", 1),
                  v("small", null, f(e.t("سفارش", "orders")), 1)
                ])
              ]),
              v("dl", y1, [
                (u(!0), m(L, null, ie([c.value.length - r.value, r.value], (M, J) => (u(), m("div", { key: J }, [
                  v("dt", null, f(J ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  v("dd", null, [
                    W(f(F(a).format(M)) + " ", 1),
                    v("bdi", null, "(" + f(F(d).format(M / c.value.length)) + ")", 1)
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
                  (u(!0), m(L, null, ie([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (M) => (u(), m("th", { key: M }, f(M), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (u(!0), m(L, null, ie(c.value.slice(0, 6), (M, J) => (u(), m("tr", {
                  key: M.id
                }, [
                  v("td", null, [
                    v("button", {
                      type: "button",
                      class: "order-link",
                      onClick: (B) => U(M.id),
                      "aria-label": V(M, J)
                    }, [
                      v("bdi", null, f(M.number || e.t("سفارش", "Order") + " " + F(a).format(J + 1)), 1),
                      N(Fe, {
                        name: "chevron-left",
                        size: 14
                      })
                    ], 8, b1)
                  ]),
                  v("td", null, f(F(o).format(new Date(M.date))), 1),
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
}, { mode: vi, unit: C1, name: $1 } = document.body.dataset, bl = vi === "setup", Ut = vi === "admin", jl = T(document.documentElement.lang), $e = (e, t) => jl.value === "fa" ? e : t, ta = T(""), Ka = T(!1), mi = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), kl = T([mi()]), Ja = T(C1 || "IRT");
function Yt(e, t, l = "text", n = {}) {
  return pe("label", [e, pe("input", { name: t, type: l, required: !0, ...n })]);
}
async function is(e, t) {
  var l;
  Ka.value = !0, ta.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (kl.value = [mi()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign("/admin");
      return;
    }
    if (Ut && n.status === 401) {
      location.reload();
      return;
    }
    ta.value = n.status === 429 ? $e("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : Ut ? $e("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : $e("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    ta.value = $e("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Ka.value = !1;
  }
}
function S1(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Ut) {
    const l = kl.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (Ja.value === "IRT" ? 10 : 1) }));
    return is("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  is(bl ? "/setup" : "/login", Object.fromEntries(t));
}
function Cn(e, t, l, n, a) {
  return pe("label", [e, pe("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => pe("option", { value: i }, s)))]);
}
const x1 = () => Ja.value === "IRT" ? $e("تومان", "Toman") : $e("ریال", "Rial"), V1 = document.querySelector("#workspace-search");
var ss, os;
const wl = new Set((os = (ss = document.getElementById("app")) == null ? void 0 : ss.dataset.pages) == null ? void 0 : os.trim().split(/\s+/));
var us, rs;
const Ga = ((rs = (us = document.getElementById("app")) == null ? void 0 : us.dataset.grants) == null ? void 0 : rs.split(" ")) || [], I1 = Ga.includes("owner") || Ga.includes("catalog.write");
function No(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), a = l.map((i) => {
    var r;
    const s = [...i.querySelectorAll("a")].map((d) => ({ href: d.getAttribute("href"), text: d.textContent })), o = s.filter((d) => d.href.startsWith("/admin#")), c = s.filter((d) => !o.includes(d));
    return {
      id: i.id,
      name: n.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((r = i.dataset.requires) == null ? void 0 : r.trim().split(/\s+/).filter(Boolean).map((d) => n.get(d) || d).join("، ")) || "—",
      pages: o.map((d) => d.text).join(" "),
      docs: c.map((d) => d.text).join(" "),
      controls: o,
      references: c
    };
  });
  ua(Hf, { rows: a, t: $e }).mount(e);
}
vi === "guides" ? No(document.querySelector(".module-index")) : ua({ setup() {
  const e = Qb(wl, $e);
  return () => [...e.before.map((t) => t()), Ut && (!wl.has("products") || !I1) ? null : pe("form", { id: Ut ? "products-new" : void 0, class: Ut ? "create-product" : "access-form", onSubmit: S1 }, [
    pe("small", bl ? "CARVANAK   /   01" : $1),
    pe("h1", Ut ? $e("افزودن کالا", "New product") : bl ? $e("فروشگاه‌تان را بسازید", "Create your store") : $e("ورود مدیر", "Admin sign in")),
    ...bl ? [
      Cn($e("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], jl.value, (t) => {
        jl.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Yt($e("نام فروشگاه", "Store name"), "Name"),
      pe("div", { class: "pair" }, [Cn($e("نوع فروشگاه", "Store type"), "Kind", [["physical", $e("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), Cn($e("واحد نمایش", "Display currency"), "Unit", [["IRT", $e("تومان", "Toman")], ["IRR", $e("ریال", "Rial")]], Ja.value, (t) => Ja.value = t)]),
      Yt($e("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...Ut ? [
      pe("a", { href: "#products" }, $e("بازگشت به کالاها", "Back to products")),
      Yt($e("نام کالا", "Product name"), "Name"),
      ...kl.value.map((t, l) => pe("fieldset", { key: l }, [
        pe("legend", $e("قلم ", "Item ") + (l + 1)),
        pe("div", { class: "pair" }, [Yt($e("رنگ", "Color"), "color" + l, "text", { required: !1 }), Yt($e("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        pe("div", { class: "pair" }, [Yt($e("قیمت", "Price") + " (" + x1() + ")", "price" + l, "number", { min: 1 }), Yt($e("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      pe("button", { type: "button", class: "link", disabled: kl.value.length >= 100, onClick: () => kl.value.push(mi()) }, $e("+ افزودن تنوع", "+ Add variant")),
      kl.value.length > 1 ? pe("button", { type: "button", class: "link", onClick: () => kl.value.pop() }, $e("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Yt($e("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Yt(bl ? $e("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : $e("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: bl ? "new-password" : "current-password" })],
    ta.value ? pe("span", { role: "alert" }, ta.value) : null,
    pe("button", { disabled: Ka.value }, Ka.value ? "…" : Ut ? $e("انتشار کالا", "Publish product") : bl ? $e("ساخت فروشگاه", "Create store") : $e("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function Fn() {
  const e = location.hash.slice(1);
  if (!Ut || !wl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
Ut && (Fn(), window.addEventListener("hashchange", Fn));
var ds, cs;
if (Ut) {
  let e = function() {
    document.body.classList.toggle("nav-small", !V.matches && O), C.setAttribute("aria-controls", V.matches ? y.id : s.id), C.setAttribute("aria-expanded", String(V.matches ? y.open : !O)), C.setAttribute("aria-label", V.matches ? $e("باز کردن منو", "Open menu") : O ? $e("گسترش منو", "Expand menu") : $e("جمع کردن منو", "Collapse menu"));
  }, t = function() {
    y.close(), V.matches ? (o.prepend(C), y.append(s), g.prepend(b)) : (b.remove(), U.after(s), g.prepend(C)), e();
  }, l = function(q, w, x) {
    q.title = x, q.setAttribute("aria-label", x), q.classList.add("head-icon"), q.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + w + '"/></svg>';
  }, n = function(q) {
    document.body.classList.toggle("dark", q), re.setAttribute("aria-pressed", String(q)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((w) => {
      const x = new URL(w.src);
      x.searchParams.set("mode", q ? "dark" : "light"), w.src = x.href;
    }), re.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (q ? "sun" : "moon") + '"/></svg>';
  }, a = function(q, w) {
    const x = document.createElement("a");
    x.href = w, x.textContent = q, _.append(x);
  }, i = function() {
    const q = location.hash.slice(1), w = me && /^reference-[a-z]+$/.test(q) ? q.slice(10) : "", x = w ? "reference" : ["ratings", "reviews"].includes(q.split("?")[0]) ? q.split("?")[0] : q.startsWith("products-edit-") ? "products" : q, S = [...ge.children].find((Me) => Me.id === x && x);
    for (const Me of ge.children) Me.classList.toggle("current-page", Me === S);
    document.body.classList.toggle("focused", !!S), _.replaceChildren(), ne.replaceChildren();
    const $ = x === "products-new" ? "products" : x, ae = [...s.querySelectorAll("a")].find((Me) => Me.hash === "#" + $), je = ae == null ? void 0 : ae.dataset.module;
    if (S && (a($e("پیشخوان", "Overview"), "#overview"), ae && a(ae.textContent || "", ae.hash), me && je && (a("Scalar", "#reference-" + je), a("OpenAPI", "/admin/docs/" + je + "/openapi.json")), x === "registry" && Ie(), w)) {
      a($e("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + w + "/openapi.json");
      const Me = document.createElement("iframe");
      Me.title = "Scalar · " + w, Me.src = "/admin/docs/" + w + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), ne.append(Me);
    }
    window.scrollTo(0, 0), p(S ? "#" + $ : "#overview");
  };
  const s = document.querySelector(".workbar"), o = document.querySelector("body>header"), c = document.createElement("a");
  c.href = "#overview", c.textContent = $e("پیشخوان", "Overview"), s.prepend(c);
  const r = o.querySelector('a[href="#registry"]'), d = o.querySelector('a[href="#reference-integration"]');
  r && s.append(r), d && s.append(d), (ds = o.querySelector(".brand svg")) == null || ds.remove();
  const h = s.querySelector('a[href="#popular"]');
  h && wl.has("products") && h.remove(), Do();
  const p = Vd(s, V1, $e, "carvanak.nav.v1"), g = document.createElement("div");
  g.className = "staff-card", s.prepend(g), ua($d, { t: $e, owner: Ga.includes("owner") }).mount(g);
  const y = document.createElement("dialog");
  y.className = "nav-drawer", y.id = "management-drawer", s.id || (s.id = "management-links"), y.setAttribute("aria-label", $e("منوی مدیریت", "Management menu"));
  const C = document.createElement("button");
  C.type = "button", C.className = "nav-toggle", C.setAttribute("aria-label", $e("منوی مدیریت", "Management menu")), C.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const V = matchMedia("(max-width:1050px)"), b = document.createElement("button");
  b.type = "button", b.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>', b.setAttribute("aria-label", $e("بستن منو", "Close menu")), b.onclick = () => y.close(), y.append(b);
  const U = document.createComment("workspace");
  s.before(U), document.body.append(y), o.querySelector(".brand").replaceWith(C);
  let O = !1;
  t(), V.addEventListener("change", t), C.onclick = () => {
    V.matches ? (y.showModal(), b.focus()) : O = !O, e();
  }, y.onclose = () => {
    e(), V.matches && !y.open && C.focus({ preventScroll: !0 });
  }, y.onclick = (q) => {
    q.target === y && y.close();
  };
  for (const q of s.querySelectorAll("a"))
    q.setAttribute("aria-label", ((cs = q.textContent) == null ? void 0 : cs.trim()) || ""), q.addEventListener("click", () => {
      y.close(), location.hash === q.hash && Fn();
    });
  const k = document.createElement("button");
  k.className = "sign-out", k.textContent = $e("خروج", "Sign out");
  const j = document.createElement("span");
  j.className = "logout-error", j.setAttribute("role", "alert"), j.hidden = !0, k.onclick = async () => {
    k.disabled = !0, j.hidden = !0;
    try {
      if ((await fetch("/logout", { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: "{}" })).status === 204) {
        location.replace("/admin");
        return;
      }
    } catch {
    }
    k.disabled = !1, j.textContent = $e("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again."), j.hidden = !1;
  }, l(k, "log-out", k.textContent);
  const M = o.querySelector('a[href="/"]:not(.brand)');
  if (M && l(M, "globe", M.textContent), wl.has("messages")) {
    const q = document.createElement("a");
    q.href = "#messages", l(q, "bell", $e("اعلان‌ها", "Notifications")), o.append(q);
    const w = document.createElement("details");
    w.className = "head-queue";
    const x = document.createElement("summary");
    l(x, "bell", $e("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const S = document.createElement("div");
    S.append(q), q.textContent = $e("مدیریت اعلان‌ها", "Manage notifications"), q.className = "", w.append(x, S), o.append(w);
    const $ = document.createElement("small");
    x.append($);
    const ae = "/admin/api/me/notices", je = /* @__PURE__ */ new Set(), Me = /* @__PURE__ */ new Map(), Oe = () => {
      let ke = 0;
      for (const { link: We, title: Ze, keys: fe } of Me.values()) {
        const G = fe.filter((te) => !je.has(te)).length;
        ke += G, We.classList.toggle("pending", G > 0), We.textContent = Ze + " · " + fe.length.toLocaleString(jl.value) + (G ? " · " + G.toLocaleString(jl.value) + $e(" جدید", " new") : fe.length ? $e(" · خوانده شده", " · Read") : "");
      }
      $.hidden = !ke, $.textContent = ke.toLocaleString(jl.value), x.setAttribute("aria-label", $e("اعلان‌های خوانده‌نشده ", "Unread notifications ") + $.textContent);
    };
    Oe(), fetch(ae, { cache: "no-store" }).then((ke) => ke.ok ? ke.json() : []).then((ke) => {
      for (const We of ke) je.add(We);
      Oe();
    }).catch(() => {
    });
    for (const [ke, We, Ze] of [["reviews", "/checkout/api/moderation", $e("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", $e("امتیازها", "Ratings")]]) {
      if (!wl.has(ke)) continue;
      const fe = document.createElement("a");
      fe.href = "#" + ke, S.append(fe);
      const G = { link: fe, title: Ze, keys: [] };
      Me.set(ke, G);
      let te = 0;
      async function I() {
        const D = ++te, Q = await fetch(We, { cache: "no-store" });
        if (!Q.ok) return;
        const X = await Q.json();
        D === te && (G.keys = (X.reviews || X).map((Z) => ke + "/" + Z.id), Oe());
      }
      fe.onclick = async () => {
        const D = G.keys.filter((Q) => !je.has(Q));
        if (D.length)
          try {
            (await fetch(ae, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: D }) })).ok && (D.forEach((X) => je.add(X)), Oe());
          } catch {
          }
      };
      const A = () => I().catch(() => {
      });
      A(), w.addEventListener("toggle", () => {
        w.open && A();
      }), window.addEventListener(ke + "-count", A);
    }
    S.onclick = () => w.open = !1, document.addEventListener("pointerdown", (ke) => {
      w.contains(ke.target) || (w.open = !1);
    }), w.onkeydown = (ke) => {
      ke.key === "Escape" && (w.open = !1, x.focus());
    };
  }
  k.append(document.createTextNode($e("خروج", "Sign out"))), s.append(k, j);
  const J = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const q of s.querySelectorAll("a")) {
    const w = q.hash.slice(1);
    q.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (J[w] || "layers") + '"/></svg>');
  }
  const B = document.querySelector(".admin-search");
  B.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), V.matches ? C.after(B) : o.prepend(B);
  const oe = document.createElement("strong");
  oe.className = "admin-wordmark", oe.textContent = $e("کاروانک", "Carvanak"), B.before(oe);
  const re = document.createElement("button");
  re.type = "button", re.setAttribute("aria-label", $e("تغییر روشنایی", "Toggle theme")), re.onclick = () => {
    n(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, n(localStorage.getItem("admin-theme") === "dark"), o.append(re), ua(w1, { pages: wl, t: $e }).mount("#overview"), document.addEventListener("click", async (q) => {
    const w = q.target.closest('a[href$="/openapi.json"]');
    if (!(!w || !w.href.startsWith(location.origin + "/admin/docs/"))) {
      q.preventDefault();
      try {
        await navigator.clipboard.writeText(w.href), w.dataset.copied = "true", setTimeout(() => delete w.dataset.copied, 2e3);
      } catch {
        window.prompt($e("کپی نشانی", "Copy address"), w.href);
      }
    }
  });
  const ge = document.getElementById("app"), H = document.createElement("section");
  H.className = "module-index", H.id = "registry";
  const ne = document.createElement("section");
  ne.id = "reference";
  const _ = document.createElement("nav");
  _.className = "page-tools";
  const me = Ga.includes("owner");
  me && ge.append(H, ne), ge.before(_), H.addEventListener("click", (q) => {
    const w = q.target.closest("a");
    w && /^[/]admin[/]docs[/][a-z]+$/.test(w.pathname) && !q.ctrlKey && !q.metaKey && (q.preventDefault(), location.hash = "reference-" + w.pathname.split("/").pop());
  });
  async function Ie() {
    if (!H.hasChildNodes()) {
      H.textContent = $e("در حال دریافت…", "Loading…");
      try {
        const q = await fetch("/admin/modules");
        if (!q.ok) throw Error();
        const w = new DOMParser().parseFromString(await q.text(), "text/html").querySelector(".module-index");
        if (!w) throw Error();
        No(H, w);
      } catch {
        H.textContent = $e("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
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
