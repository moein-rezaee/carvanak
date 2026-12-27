function qo() {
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
      let y = c.left + (c.width - h) / 2, g = c.top - p - 8;
      s.closest(".workbar") ? (y = c.left > h + 8 ? c.left - h - 8 : c.right + 8, g = c.top + (c.height - p) / 2) : g < 6 && (g = c.bottom + 8), e.style.left = Math.max(6, Math.min(y, innerWidth - h - 6)) + "px", e.style.top = Math.max(6, Math.min(g, innerHeight - p - 6)) + "px";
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
function Wn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Ge = {}, El = [], zt = () => {
}, ms = () => !1, Ya = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Hn = (e) => e.startsWith("onUpdate:"), pt = Object.assign, Kn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, Lo = Object.prototype.hasOwnProperty, Ye = (e, t) => Lo.call(e, t), Te = Array.isArray, Ol = (e) => da(e) === "[object Map]", Bl = (e) => da(e) === "[object Set]", gi = (e) => da(e) === "[object Date]", Me = (e) => typeof e == "function", ot = (e) => typeof e == "string", qt = (e) => typeof e == "symbol", _e = (e) => e !== null && typeof e == "object", hs = (e) => (_e(e) || Me(e)) && Me(e.then) && Me(e.catch), ps = Object.prototype.toString, da = (e) => ps.call(e), Fo = (e) => da(e).slice(8, -1), ys = (e) => da(e) === "[object Object]", Jn = (e) => ot(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Xl = /* @__PURE__ */ Wn(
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
function rl(e) {
  if (Te(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const a = e[l], n = ot(a) ? Jo(a) : rl(a);
      if (n)
        for (const i in n)
          t[i] = n[i];
    }
    return t;
  } else if (ot(e) || _e(e))
    return e;
}
const Wo = /;(?![^(]*\))/g, Ho = /:([^]+)/, Ko = /\/\*[^]*?\*\//g;
function Jo(e) {
  const t = {};
  return e.replace(Ko, "").split(Wo).forEach((l) => {
    if (l) {
      const a = l.split(Ho);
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
const Go = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Xo = /* @__PURE__ */ Wn(Go);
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
  if (l = qt(e), a = qt(t), l || a)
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
      const o = e.hasOwnProperty(s), d = t.hasOwnProperty(s);
      if (o && !d || !o && d || !Sl(e[s], t[s]))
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
} : qt(t) ? cn(t) : _e(t) && !Te(t) && !ys(t) ? String(t) : t, cn = (e, t = "") => {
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
    const t = lt, l = Dt;
    lt = this, Dt = !0;
    try {
      return this.fn();
    } finally {
      Vs(this), lt = t, Dt = l, this.flags &= -3;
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
  const t = e.dep, l = lt, a = Dt;
  lt = e, Dt = !0;
  try {
    xs(e);
    const n = e.fn(e._value);
    (t.version === 0 || Pt(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
  } catch (n) {
    throw t.version++, n;
  } finally {
    lt = l, Dt = a, Vs(e), e.flags &= -3;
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
let Dt = !0;
const Ps = [];
function tl() {
  Ps.push(Dt), Dt = !1;
}
function ll() {
  const e = Ps.pop();
  Dt = e === void 0 ? !0 : e;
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
    if (!lt || !Dt || lt === this.computed)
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
  if (Dt && lt) {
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
  const o = (d) => {
    d && d.trigger();
  };
  if (Xn(), t === "clear")
    s.forEach(o);
  else {
    const d = Te(e), r = d && Jn(l);
    if (d && l === "length") {
      const c = Number(a);
      s.forEach((h, p) => {
        (p === "length" || p === na || !qt(p) && p >= c) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), r && o(s.get(na)), t) {
        case "add":
          d ? r && o(s.get("length")) : (o(s.get(Cl)), Ol(e) && o(s.get(Vn)));
          break;
        case "delete":
          d || (o(s.get(Cl)), Ol(e) && o(s.get(Vn)));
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
    return Hl(this, "pop");
  },
  push(...e) {
    return Hl(this, "push", e);
  },
  reduce(e, ...t) {
    return wi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return wi(this, "reduceRight", e, t);
  },
  shift() {
    return Hl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Xt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Hl(this, "splice", e);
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
    return Hl(this, "unshift", e);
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
  const s = tn(e), o = s !== e && !Mt(e), d = s[t];
  if (d !== lu[t]) {
    const h = d.apply(e, i);
    return o ? vt(h) : h;
  }
  let r = l;
  s !== e && (o ? r = function(h, p) {
    return l.call(this, vt(h), p, e);
  } : l.length > 2 && (r = function(h, p) {
    return l.call(this, h, p, e);
  }));
  const c = d.call(s, r, a);
  return o && n ? n(c) : c;
}
function wi(e, t, l, a) {
  const n = tn(e);
  let i = l;
  return n !== e && (Mt(e) ? l.length > 3 && (i = function(s, o, d) {
    return l.call(this, s, o, d, e);
  }) : i = function(s, o, d) {
    return l.call(this, s, vt(o), d, e);
  }), n[t](i, ...a);
}
function mn(e, t, l) {
  const a = Xe(e);
  bt(a, "iterate", na);
  const n = a[t](...l);
  return (n === -1 || n === !1) && ti(l[0]) ? (l[0] = Xe(l[0]), a[t](...l)) : n;
}
function Hl(e, t, l = []) {
  tl(), Xn();
  const a = Xe(e)[t].apply(e, l);
  return Yn(), ll(), a;
}
const au = /* @__PURE__ */ Wn("__proto__,__v_isRef,__isVue"), Us = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(qt)
);
function nu(e) {
  qt(e) || (e = String(e));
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
      let d;
      if (s && (d = tu[l]))
        return d;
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
    if ((qt(l) ? Us.has(l) : au(l)) || (n || bt(t, "get", l), i))
      return o;
    if (ht(o)) {
      const d = s && Jn(l) ? o : o.value;
      return n && _e(d) ? Pn(d) : d;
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
      const d = vl(i);
      if (!Mt(a) && !vl(a) && (i = Xe(i), a = Xe(a)), !Te(t) && ht(i) && !ht(a))
        return d || (i.value = a), !0;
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
    return (!qt(l) || !Us.has(l)) && bt(t, "has", l), a;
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
    const n = this.__v_raw, i = Xe(n), s = Ol(i), o = e === "entries" || e === Symbol.iterator && s, d = e === "keys" && s, r = n[e](...a), c = l ? In : t ? Aa : vt;
    return !t && bt(
      i,
      "iterate",
      d ? Vn : Cl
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
      const { has: d } = ha(s), r = t ? In : e ? Aa : vt;
      if (d.call(s, n))
        return r(i.get(n));
      if (d.call(s, o))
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
      const s = this, o = s.__v_raw, d = Xe(o), r = t ? In : e ? Aa : vt;
      return !e && bt(d, "iterate", Cl), o.forEach((c, h) => n.call(i, r(c), r(h), s));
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
        !t && !Mt(n) && !vl(n) && (n = Xe(n));
        const i = Xe(this);
        return ha(i).has.call(i, n) || (i.add(n), Zt(i, "add", n, n)), this;
      },
      set(n, i) {
        !t && !Mt(i) && !vl(i) && (i = Xe(i));
        const s = Xe(this), { has: o, get: d } = ha(s);
        let r = o.call(s, n);
        r || (n = Xe(n), r = o.call(s, n));
        const c = d.call(s, n);
        return s.set(n, i), r ? Pt(i, c) && Zt(s, "set", n, i) : Zt(s, "add", n, i), this;
      },
      delete(n) {
        const i = Xe(this), { has: s, get: o } = ha(i);
        let d = s.call(i, n);
        d || (n = Xe(n), d = s.call(i, n)), o && o.call(i, n);
        const r = i.delete(n);
        return d && Zt(i, "delete", n, void 0), r;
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
  return vl(e) ? e : ei(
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
  return vl(e) ? Rl(e.__v_raw) : !!(e && e.__v_isReactive);
}
function vl(e) {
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
    const l = this._rawValue, a = this.__v_isShallow || Mt(t) || vl(t);
    t = a ? t : Xe(t), Pt(t, l) && (this._rawValue = t, this._value = a ? t : vt(t), this.dep.trigger());
  }
}
function B(e) {
  return ht(e) ? e.value : e;
}
const ku = {
  get: (e, t, l) => t === "__v_raw" ? e : B(Reflect.get(e, t, l)),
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
let gl;
function xu(e, t = !1, l = gl) {
  if (l) {
    let a = Ea.get(l);
    a || Ea.set(l, a = []), a.push(e);
  }
}
function Vu(e, t, l = Ge) {
  const { immediate: a, deep: n, once: i, scheduler: s, augmentJob: o, call: d } = l, r = (k) => n ? k : Mt(k) || n === !1 || n === 0 ? _t(k, 1) : _t(k);
  let c, h, p, y, g = !1, S = !1;
  if (ht(e) ? (h = () => e.value, g = Mt(e)) : Rl(e) ? (h = () => r(e), g = !0) : Te(e) ? (S = !0, g = e.some((k) => Rl(k) || Mt(k)), h = () => e.map((k) => {
    if (ht(k))
      return k.value;
    if (Rl(k))
      return r(k);
    if (Me(k))
      return d ? d(k, 2) : k();
  })) : Me(e) ? t ? h = d ? () => d(e, 2) : e : h = () => {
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
      return d ? d(e, 3, [y]) : e(y);
    } finally {
      gl = k;
    }
  } : h = zt, t && n) {
    const k = h, j = n === !0 ? 1 / 0 : n;
    h = () => _t(k(), j);
  }
  const I = Zo(), b = () => {
    c.stop(), I && I.active && Kn(I.effects, c);
  };
  if (i && t) {
    const k = t;
    t = (...j) => {
      k(...j), b();
    };
  }
  let U = S ? new Array(e.length).fill(ya) : ya;
  const M = (k) => {
    if (!(!(c.flags & 1) || !c.dirty && !k))
      if (t) {
        const j = c.run();
        if (n || g || (S ? j.some((O, L) => Pt(O, U[L])) : Pt(j, U))) {
          p && p();
          const O = gl;
          gl = c;
          try {
            const L = [
              j,
              // pass undefined as the old value when it's changed for the first time
              U === ya ? void 0 : S && U[0] === ya ? [] : U,
              y
            ];
            U = j, d ? d(t, 3, L) : (
              // @ts-expect-error
              t(...L)
            );
          } finally {
            gl = O;
          }
        }
      } else
        c.run();
  };
  return o && o(M), c = new Cs(h), c.scheduler = s ? () => s(M, !1) : M, y = (k) => xu(k, !1, c), p = c.onStop = () => {
    const k = Ea.get(c);
    if (k) {
      if (d)
        d(k, 4);
      else
        for (const j of k) j();
      Ea.delete(c);
    }
  }, t ? a ? M(!0) : U = c.run() : s ? s(M.bind(null, !0), !0) : c.run(), b.pause = c.pause.bind(c), b.resume = c.resume.bind(c), b.stop = b, b;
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
function Ht(e, t, l, a) {
  if (Me(e)) {
    const n = ca(e, t, l, a);
    return n && hs(n) && n.catch((i) => {
      ln(i, t, l);
    }), n;
  }
  if (Te(e)) {
    const n = [];
    for (let i = 0; i < e.length; i++)
      n.push(Ht(e[i], t, l, a));
    return n;
  }
}
function ln(e, t, l, a = !0) {
  const n = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ge;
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
      tl(), ca(i, null, 10, [
        e,
        d,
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
const Ds = /* @__PURE__ */ Promise.resolve();
let Oa = null;
function zl(e) {
  const t = Oa || Ds;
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
    !(e.flags & 2) && t >= ia(l) ? St.push(e) : St.splice(Pu(t), 0, e), e.flags |= 1, qs();
  }
}
function qs() {
  Oa || (Oa = Ds.then(Fs));
}
function Tu(e) {
  Te(e) ? Ml.push(...e) : ol && e.id === -1 ? ol.splice(Tl + 1, 0, e) : e.flags & 1 || (Ml.push(e), e.flags |= 1), qs();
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
function ue(e, t = mt, l) {
  if (!t || e._n)
    return e;
  const a = (...n) => {
    a._d && Da(-1);
    const i = Ra(t);
    let s;
    try {
      s = e(...n);
    } finally {
      Ra(i), a._d && Da(1);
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
    let [i, s, o, d = Ge] = t[n];
    i && (Me(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && _t(s), a.push({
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
function pl(e, t, l, a) {
  const n = e.dirs, i = t && t.dirs;
  for (let s = 0; s < n.length; s++) {
    const o = n[s];
    i && (o.oldValue = i[s].value);
    let d = o.dir[a];
    d && (tl(), Ht(d, l, 8, [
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
}, Ws = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, a, n, i, s, o, d, r) {
    const {
      mc: c,
      pc: h,
      pbc: p,
      o: { insert: y, querySelector: g, createText: S, createComment: I }
    } = r, b = Zl(t.props);
    let { shapeFlag: U, children: M, dynamicChildren: k } = t;
    if (e == null) {
      const j = t.el = S(""), O = t.anchor = S("");
      y(j, l, a), y(O, l, a);
      const L = (se, ce) => {
        U & 16 && c(
          M,
          se,
          ce,
          n,
          i,
          s,
          o,
          d
        );
      }, F = () => {
        const se = t.target = Tn(t.props, g), ce = Hs(se, t, S, y);
        se && (s !== "svg" && Si(se) ? s = "svg" : s !== "mathml" && xi(se) && (s = "mathml"), n && n.isCE && (n.ce._teleportTargets || (n.ce._teleportTargets = /* @__PURE__ */ new Set())).add(se), b || (L(se, ce), Sa(t, !1)));
      };
      b && (L(l, O), Sa(t, !0)), $i(t.props) ? (t.el.__isMounted = !1, Ct(() => {
        F(), delete t.el.__isMounted;
      }, i)) : F();
    } else {
      if ($i(t.props) && e.el.__isMounted === !1) {
        Ct(() => {
          Ws.process(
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
      const j = t.anchor = e.anchor, O = t.target = e.target, L = t.targetAnchor = e.targetAnchor, F = Zl(e.props), se = F ? l : O, ce = F ? j : L;
      if (s === "svg" || Si(O) ? s = "svg" : (s === "mathml" || xi(O)) && (s = "mathml"), k ? (p(
        e.dynamicChildren,
        k,
        se,
        n,
        i,
        s,
        o
      ), oi(e, t, !0)) : d || h(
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
        F ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ga(
          t,
          l,
          j,
          r,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ge = t.target = Tn(
          t.props,
          g
        );
        ge && ga(
          t,
          ge,
          null,
          r,
          0
        );
      } else F && ga(
        t,
        O,
        L,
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
      anchor: d,
      targetStart: r,
      targetAnchor: c,
      target: h,
      props: p
    } = e;
    if (h && (n(r), n(c)), i && n(d), s & 16) {
      const y = i || !Zl(p);
      for (let g = 0; g < o.length; g++) {
        const S = o[g];
        a(
          S,
          t,
          l,
          y,
          !!S.dynamicChildren
        );
      }
    }
  },
  move: ga,
  hydrate: Au
};
function ga(e, t, l, { o: { insert: a }, m: n }, i = 2) {
  i === 0 && a(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: d, children: r, props: c } = e, h = i === 2;
  if (h && a(s, t, l), (!h || Zl(c)) && d & 16)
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
  o: { nextSibling: s, parentNode: o, querySelector: d, insert: r, createText: c }
}, h) {
  function p(S, I, b, U) {
    I.anchor = h(
      s(S),
      I,
      o(S),
      l,
      a,
      n,
      i
    ), I.targetStart = b, I.targetAnchor = U;
  }
  const y = t.target = Tn(
    t.props,
    d
  ), g = Zl(t.props);
  if (y) {
    const S = y._lpa || y.firstChild;
    if (t.shapeFlag & 16)
      if (g)
        p(
          e,
          t,
          S,
          S && s(S)
        );
      else {
        t.anchor = s(e);
        let I = S;
        for (; I; ) {
          if (I && I.nodeType === 8) {
            if (I.data === "teleport start anchor")
              t.targetStart = I;
            else if (I.data === "teleport anchor") {
              t.targetAnchor = I, y._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          I = s(I);
        }
        t.targetAnchor || Hs(y, t, c, r), h(
          S && s(S),
          t,
          y,
          l,
          a,
          n,
          i
        );
      }
    Sa(t, g);
  } else g && t.shapeFlag & 16 && p(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Eu = Ws;
function Sa(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let a, n;
    for (t ? (a = e.el, n = e.anchor) : (a = e.targetStart, n = e.targetAnchor); a && a !== n; )
      a.nodeType === 1 && a.setAttribute("data-v-owner", l.uid), a = a.nextSibling;
    l.ut();
  }
}
function Hs(e, t, l, a) {
  const n = t.targetStart = l(""), i = t.targetAnchor = l("");
  return n[zs] = i, e && (a(n, e), a(i, e)), i;
}
const Ou = Symbol("_leaveCb");
function ai(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, ai(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Wl(e, t) {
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
      (g, S) => _l(
        g,
        t && (Te(t) ? t[S] : t),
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
  const i = a.shapeFlag & 4 ? on(a.component) : a.el, s = n ? null : i, { i: o, r: d } = e, r = t && t.r, c = o.refs === Ge ? o.refs = {} : o.refs, h = o.setupState, p = Xe(h), y = h === Ge ? ms : (g) => Ye(p, g);
  if (r != null && r !== d) {
    if (Vi(t), ot(r))
      c[r] = null, y(r) && (h[r] = null);
    else if (ht(r)) {
      r.value = null;
      const g = t;
      g.k && (c[g.k] = null);
    }
  }
  if (Me(d))
    ca(d, o, 12, [s, c]);
  else {
    const g = ot(d), S = ht(d);
    if (g || S) {
      const I = () => {
        if (e.f) {
          const b = g ? y(d) ? h[d] : c[d] : d.value;
          if (n)
            Te(b) && Kn(b, i);
          else if (Te(b))
            b.includes(i) || b.push(i);
          else if (g)
            c[d] = [i], y(d) && (h[d] = c[d]);
          else {
            const U = [i];
            d.value = U, e.k && (c[e.k] = U);
          }
        } else g ? (c[d] = s, y(d) && (h[d] = s)) : S && (d.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const b = () => {
          I(), Ma.delete(e);
        };
        b.id = -1, Ma.set(e, b), Ct(b, l);
      } else
        Vi(e), I();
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
      const o = va(l), d = Ht(t, l, e, s);
      return o(), ll(), d;
    });
    return a ? n.unshift(i) : n.push(i), i;
  }
}
const sl = (e) => (t, l = kt) => {
  (!ua || e === "sp") && an(e, (...a) => t(...a), l);
}, ju = sl("bm"), Tt = sl("m"), Du = sl(
  "bu"
), Xs = sl("u"), ni = sl(
  "bum"
), Gt = sl("um"), qu = sl(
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
function oe(e, t, l, a) {
  let n;
  const i = l, s = Te(e);
  if (s || ot(e)) {
    const o = s && Rl(e);
    let d = !1, r = !1;
    o && (d = !Mt(e), r = vl(e), e = tn(e)), n = new Array(e.length);
    for (let c = 0, h = e.length; c < h; c++)
      n[c] = t(
        d ? r ? Aa(vt(e[c])) : vt(e[c]) : e[c],
        c,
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
function $t(e, t, l = {}, a, n) {
  if (mt.ce || mt.parent && Nl(mt.parent) && mt.parent.ce) {
    const r = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), u(), ve(
      q,
      null,
      [N("slot", l, a && a())],
      r ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), u();
  const s = i && to(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, d = ve(
    q,
    {
      key: (o && !qt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && a ? "_fb" : "")
    },
    s || (a ? a() : []),
    s && e._ === 1 ? 64 : -2
  );
  return d.scopeId && (d.slotScopeIds = [d.scopeId + "-s"]), i && i._c && (i._d = !0), d;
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
    const { ctx: l, setupState: a, data: n, props: i, accessCache: s, type: o, appContext: d } = e;
    let r;
    if (t[0] !== "$") {
      const y = s[t];
      if (y !== void 0)
        switch (y) {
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
    const c = ea[t];
    let h, p;
    if (c)
      return t === "$attrs" && bt(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Ge && Ye(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      p = d.config.globalProperties, Ye(p, t)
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
    let d, r;
    return !!(l[o] || e !== Ge && o[0] !== "$" && Ye(e, o) || hn(t, o) || (d = i[0]) && Ye(d, o) || Ye(a, o) || Ye(ea, o) || Ye(n.config.globalProperties, o) || (r = s.__cssModules) && r[o]);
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
function Wu(e) {
  const t = ao(e), l = e.proxy, a = e.ctx;
  An = !1, t.beforeCreate && Pi(t.beforeCreate, e, "bc");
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
    beforeUpdate: y,
    updated: g,
    activated: S,
    deactivated: I,
    beforeDestroy: b,
    beforeUnmount: U,
    destroyed: M,
    unmounted: k,
    render: j,
    renderTracked: O,
    renderTriggered: L,
    errorCaptured: F,
    serverPrefetch: se,
    // public API
    expose: ce,
    inheritAttrs: ge,
    // assets
    components: G,
    directives: H,
    filters: z
  } = t;
  if (r && Hu(r, a, null), s)
    for (const X in s) {
      const $ = s[X];
      Me($) && (a[X] = $.bind(l));
    }
  if (n) {
    const X = n.call(l, l);
    _e(X) && (e.data = _n(X));
  }
  if (An = !0, i)
    for (const X in i) {
      const $ = i[X], V = Me($) ? $.bind(l, l) : Me($.get) ? $.get.bind(l, l) : zt, C = !Me($) && Me($.set) ? $.set.bind(l) : zt, w = te({
        get: V,
        set: C
      });
      Object.defineProperty(a, X, {
        enumerable: !0,
        configurable: !0,
        get: () => w.value,
        set: (Z) => w.value = Z
      });
    }
  if (o)
    for (const X in o)
      lo(o[X], a, l, X);
  if (d) {
    const X = Me(d) ? d.call(l) : d;
    Reflect.ownKeys(X).forEach(($) => {
      Qu($, X[$]);
    });
  }
  c && Pi(c, e, "c");
  function ke(X, $) {
    Te($) ? $.forEach((V) => X(V.bind(l))) : $ && X($.bind(l));
  }
  if (ke(ju, h), ke(Tt, p), ke(Du, y), ke(Xs, g), ke(Ru, S), ke(Mu, I), ke(Bu, F), ke(Fu, O), ke(Lu, L), ke(ni, U), ke(Gt, k), ke(qu, se), Te(ce))
    if (ce.length) {
      const X = e.exposed || (e.exposed = {});
      ce.forEach(($) => {
        Object.defineProperty(X, $, {
          get: () => l[$],
          set: (V) => l[$] = V,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  j && e.render === zt && (e.render = j), ge != null && (e.inheritAttrs = ge), G && (e.components = G), H && (e.directives = H), se && Ks(e);
}
function Hu(e, t, l = zt) {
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
  Ht(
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
  let d;
  return o ? d = o : !n.length && !l && !a ? d = t : (d = {}, n.length && n.forEach(
    (r) => ja(d, r, s, !0)
  ), ja(d, t, s)), _e(t) && i.set(t, d), d;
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
    let d = !1;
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
      set config(c) {
      },
      use(c, ...h) {
        return s.has(c) || (c && Me(c.install) ? (s.add(c), c.install(r, ...h)) : Me(c) && (s.add(c), c(r, ...h))), r;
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
          const y = r._ceVNode || N(a, n);
          return y.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(y, c, p), d = !0, r._container = c, c.__vue_app__ = r, on(y.component);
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
        const h = jl;
        jl = r;
        try {
          return c();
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
  } = e, o = Xe(n), [d] = e.propsOptions;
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
        if (nn(e.emitsOptions, p))
          continue;
        const y = t[p];
        if (d)
          if (Ye(i, p))
            y !== i[p] && (i[p] = y, r = !0);
          else {
            const g = Ot(p);
            n[g] = On(
              d,
              o,
              g,
              y,
              e,
              !1
            );
          }
        else
          y !== i[p] && (i[p] = y, r = !0);
      }
    }
  } else {
    uo(e, t, n, i) && (r = !0);
    let c;
    for (const h in o)
      (!t || // for camelCase
      !Ye(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = il(h)) === h || !Ye(t, c))) && (d ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[c] !== void 0) && (n[h] = On(
        d,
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
    for (let d in t) {
      if (Xl(d))
        continue;
      const r = t[d];
      let c;
      n && Ye(n, c = Ot(d)) ? !i || !i.includes(c) ? l[c] = r : (o || (o = {}))[c] = r : nn(e.emitsOptions, d) || (!(d in a) || r !== a[d]) && (a[d] = r, s = !0);
    }
  if (i) {
    const d = Xe(l), r = o || Ge;
    for (let c = 0; c < i.length; c++) {
      const h = i[c];
      l[h] = On(
        n,
        d,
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
      const d = s.default;
      if (s.type !== Function && !s.skipFactory && Me(d)) {
        const { propsDefaults: r } = n;
        if (l in r)
          a = r[l];
        else {
          const c = va(n);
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
  let d = !1;
  if (!Me(e)) {
    const c = (h) => {
      d = !0;
      const [p, y] = ro(h, t, !0);
      pt(s, p), y && o.push(...y);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !d)
    return _e(e) && a.set(e, El), El;
  if (Te(i))
    for (let c = 0; c < i.length; c++) {
      const h = Ot(i[c]);
      Ai(h) && (s[h] = Ge);
    }
  else if (i)
    for (const c in i) {
      const h = Ot(c);
      if (Ai(h)) {
        const p = i[c], y = s[h] = Te(p) || Me(p) ? { type: p } : pt({}, p), g = y.type;
        let S = !1, I = !0;
        if (Te(g))
          for (let b = 0; b < g.length; ++b) {
            const U = g[b], M = Me(U) && U.name;
            if (M === "Boolean") {
              S = !0;
              break;
            } else M === "String" && (I = !1);
          }
        else
          S = Me(g) && g.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = S, y[
          1
          /* shouldCastTrue */
        ] = I, (S || Ye(y, "default")) && o.push(h);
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
  const a = ue((...n) => si(t(...n)), l);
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
    createComment: d,
    setText: r,
    setElementText: c,
    parentNode: h,
    nextSibling: p,
    setScopeId: y = zt,
    insertStaticContent: g
  } = e, S = (x, A, D, ae = null, _ = null, ee = null, de = void 0, fe = null, re = !!A.dynamicChildren) => {
    if (x === A)
      return;
    x && !Kl(x, A) && (ae = He(x), Z(x, _, ee, !0), x = null), A.patchFlag === -2 && (re = !1, A.dynamicChildren = null);
    const { type: ne, ref: Ve, shapeFlag: ye } = A;
    switch (ne) {
      case sn:
        I(x, A, D, ae);
        break;
      case al:
        b(x, A, D, ae);
        break;
      case Va:
        x == null && U(A, D, ae, de);
        break;
      case q:
        G(
          x,
          A,
          D,
          ae,
          _,
          ee,
          de,
          fe,
          re
        );
        break;
      default:
        ye & 1 ? j(
          x,
          A,
          D,
          ae,
          _,
          ee,
          de,
          fe,
          re
        ) : ye & 6 ? H(
          x,
          A,
          D,
          ae,
          _,
          ee,
          de,
          fe,
          re
        ) : (ye & 64 || ye & 128) && ne.process(
          x,
          A,
          D,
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
  }, I = (x, A, D, ae) => {
    if (x == null)
      a(
        A.el = o(A.children),
        D,
        ae
      );
    else {
      const _ = A.el = x.el;
      A.children !== x.children && r(_, A.children);
    }
  }, b = (x, A, D, ae) => {
    x == null ? a(
      A.el = d(A.children || ""),
      D,
      ae
    ) : A.el = x.el;
  }, U = (x, A, D, ae) => {
    [x.el, x.anchor] = g(
      x.children,
      A,
      D,
      ae,
      x.el,
      x.anchor
    );
  }, M = ({ el: x, anchor: A }, D, ae) => {
    let _;
    for (; x && x !== A; )
      _ = p(x), a(x, D, ae), x = _;
    a(A, D, ae);
  }, k = ({ el: x, anchor: A }) => {
    let D;
    for (; x && x !== A; )
      D = p(x), n(x), x = D;
    n(A);
  }, j = (x, A, D, ae, _, ee, de, fe, re) => {
    A.type === "svg" ? de = "svg" : A.type === "math" && (de = "mathml"), x == null ? O(
      A,
      D,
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
  }, O = (x, A, D, ae, _, ee, de, fe) => {
    let re, ne;
    const { props: Ve, shapeFlag: ye, transition: we, dirs: $e } = x;
    if (re = x.el = s(
      x.type,
      ee,
      Ve && Ve.is,
      Ve
    ), ye & 8 ? c(re, x.children) : ye & 16 && F(
      x.children,
      re,
      null,
      ae,
      _,
      pn(x, ee),
      de,
      fe
    ), $e && pl(x, null, ae, "created"), L(re, x, x.scopeId, de, ae), Ve) {
      for (const Fe in Ve)
        Fe !== "value" && !Xl(Fe) && i(re, Fe, null, Ve[Fe], ee, ae);
      "value" in Ve && i(re, "value", null, Ve.value, ee), (ne = Ve.onVnodeBeforeMount) && Lt(ne, ae, x);
    }
    $e && pl(x, null, ae, "beforeMount");
    const Ae = sr(_, we);
    Ae && we.beforeEnter(re), a(re, A, D), ((ne = Ve && Ve.onVnodeMounted) || Ae || $e) && Ct(() => {
      ne && Lt(ne, ae, x), Ae && we.enter(re), $e && pl(x, null, ae, "mounted");
    }, _);
  }, L = (x, A, D, ae, _) => {
    if (D && y(x, D), ae)
      for (let ee = 0; ee < ae.length; ee++)
        y(x, ae[ee]);
    if (_) {
      let ee = _.subTree;
      if (A === ee || go(ee.type) && (ee.ssContent === A || ee.ssFallback === A)) {
        const de = _.vnode;
        L(
          x,
          de,
          de.scopeId,
          de.slotScopeIds,
          _.parent
        );
      }
    }
  }, F = (x, A, D, ae, _, ee, de, fe, re = 0) => {
    for (let ne = re; ne < x.length; ne++) {
      const Ve = x[ne] = fe ? ul(x[ne]) : Bt(x[ne]);
      S(
        null,
        Ve,
        A,
        D,
        ae,
        _,
        ee,
        de,
        fe
      );
    }
  }, se = (x, A, D, ae, _, ee, de) => {
    const fe = A.el = x.el;
    let { patchFlag: re, dynamicChildren: ne, dirs: Ve } = A;
    re |= x.patchFlag & 16;
    const ye = x.props || Ge, we = A.props || Ge;
    let $e;
    if (D && yl(D, !1), ($e = we.onVnodeBeforeUpdate) && Lt($e, D, A, x), Ve && pl(A, x, D, "beforeUpdate"), D && yl(D, !0), (ye.innerHTML && we.innerHTML == null || ye.textContent && we.textContent == null) && c(fe, ""), ne ? ce(
      x.dynamicChildren,
      ne,
      fe,
      D,
      ae,
      pn(A, _),
      ee
    ) : de || $(
      x,
      A,
      fe,
      null,
      D,
      ae,
      pn(A, _),
      ee,
      !1
    ), re > 0) {
      if (re & 16)
        ge(fe, ye, we, D, _);
      else if (re & 2 && ye.class !== we.class && i(fe, "class", null, we.class, _), re & 4 && i(fe, "style", ye.style, we.style, _), re & 8) {
        const Ae = A.dynamicProps;
        for (let Fe = 0; Fe < Ae.length; Fe++) {
          const Ee = Ae[Fe], st = ye[Ee], Q = we[Ee];
          (Q !== st || Ee === "value") && i(fe, Ee, st, Q, _, D);
        }
      }
      re & 1 && x.children !== A.children && c(fe, A.children);
    } else !de && ne == null && ge(fe, ye, we, D, _);
    (($e = we.onVnodeUpdated) || Ve) && Ct(() => {
      $e && Lt($e, D, A, x), Ve && pl(A, x, D, "updated");
    }, ae);
  }, ce = (x, A, D, ae, _, ee, de) => {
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
          D
        )
      );
      S(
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
  }, ge = (x, A, D, ae, _) => {
    if (A !== D) {
      if (A !== Ge)
        for (const ee in A)
          !Xl(ee) && !(ee in D) && i(
            x,
            ee,
            A[ee],
            null,
            _,
            ae
          );
      for (const ee in D) {
        if (Xl(ee)) continue;
        const de = D[ee], fe = A[ee];
        de !== fe && ee !== "value" && i(x, ee, fe, de, _, ae);
      }
      "value" in D && i(x, "value", A.value, D.value, _);
    }
  }, G = (x, A, D, ae, _, ee, de, fe, re) => {
    const ne = A.el = x ? x.el : o(""), Ve = A.anchor = x ? x.anchor : o("");
    let { patchFlag: ye, dynamicChildren: we, slotScopeIds: $e } = A;
    $e && (fe = fe ? fe.concat($e) : $e), x == null ? (a(ne, D, ae), a(Ve, D, ae), F(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      A.children || [],
      D,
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
      D,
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
    )) : $(
      x,
      A,
      D,
      Ve,
      _,
      ee,
      de,
      fe,
      re
    );
  }, H = (x, A, D, ae, _, ee, de, fe, re) => {
    A.slotScopeIds = fe, x == null ? A.shapeFlag & 512 ? _.ctx.activate(
      A,
      D,
      ae,
      de,
      re
    ) : z(
      A,
      D,
      ae,
      _,
      ee,
      de,
      re
    ) : ie(x, A, re);
  }, z = (x, A, D, ae, _, ee, de) => {
    const fe = x.component = xr(
      x,
      ae,
      _
    );
    if (Js(x) && (fe.ctx.renderer = Y), Vr(fe, !1, de), fe.asyncDep) {
      if (_ && _.registerDep(fe, ke, de), !x.el) {
        const re = fe.subTree = N(al);
        b(null, re, A, D), x.placeholder = re.el;
      }
    } else
      ke(
        fe,
        x,
        A,
        D,
        _,
        ee,
        de
      );
  }, ie = (x, A, D) => {
    const ae = A.component = x.component;
    if (pr(x, A, D))
      if (ae.asyncDep && !ae.asyncResolved) {
        X(ae, A, D);
        return;
      } else
        ae.next = A, ae.update();
    else
      A.el = x.el, ae.vnode = A;
  }, ke = (x, A, D, ae, _, ee, de) => {
    const fe = () => {
      if (x.isMounted) {
        let { next: ye, bu: we, u: $e, parent: Ae, vnode: Fe } = x;
        {
          const R = mo(x);
          if (R) {
            ye && (ye.el = Fe.el, X(x, ye, de)), R.asyncDep.then(() => {
              x.isUnmounted || fe();
            });
            return;
          }
        }
        let Ee = ye, st;
        yl(x, !1), ye ? (ye.el = Fe.el, X(x, ye, de)) : ye = Fe, we && $a(we), (st = ye.props && ye.props.onVnodeBeforeUpdate) && Lt(st, Ae, ye, Fe), yl(x, !0);
        const Q = Oi(x), J = x.subTree;
        x.subTree = Q, S(
          J,
          Q,
          // parent may have changed if it's in a teleport
          h(J.el),
          // anchor may have changed if it's in a fragment
          He(J),
          x,
          _,
          ee
        ), ye.el = Q.el, Ee === null && yr(x, Q.el), $e && Ct($e, _), (st = ye.props && ye.props.onVnodeUpdated) && Ct(
          () => Lt(st, Ae, ye, Fe),
          _
        );
      } else {
        let ye;
        const { el: we, props: $e } = A, { bm: Ae, m: Fe, parent: Ee, root: st, type: Q } = x, J = Nl(A);
        yl(x, !1), Ae && $a(Ae), !J && (ye = $e && $e.onVnodeBeforeMount) && Lt(ye, Ee, A), yl(x, !0);
        {
          st.ce && // @ts-expect-error _def is private
          st.ce._def.shadowRoot !== !1 && st.ce._injectChildStyle(Q);
          const R = x.subTree = Oi(x);
          S(
            null,
            R,
            D,
            ae,
            x,
            _,
            ee
          ), A.el = R.el;
        }
        if (Fe && Ct(Fe, _), !J && (ye = $e && $e.onVnodeMounted)) {
          const R = A;
          Ct(
            () => Lt(ye, Ee, R),
            _
          );
        }
        (A.shapeFlag & 256 || Ee && Nl(Ee.vnode) && Ee.vnode.shapeFlag & 256) && x.a && Ct(x.a, _), x.isMounted = !0, A = D = ae = null;
      }
    };
    x.scope.on();
    const re = x.effect = new Cs(fe);
    x.scope.off();
    const ne = x.update = re.run.bind(re), Ve = x.job = re.runIfDirty.bind(re);
    Ve.i = x, Ve.id = x.uid, re.scheduler = () => li(Ve), yl(x, !0), ne();
  }, X = (x, A, D) => {
    A.component = x;
    const ae = x.vnode.props;
    x.vnode = A, x.next = null, _u(x, A.props, ae, D), ar(x, A.children, D), tl(), Ci(x), ll();
  }, $ = (x, A, D, ae, _, ee, de, fe, re = !1) => {
    const ne = x && x.children, Ve = x ? x.shapeFlag : 0, ye = A.children, { patchFlag: we, shapeFlag: $e } = A;
    if (we > 0) {
      if (we & 128) {
        C(
          ne,
          ye,
          D,
          ae,
          _,
          ee,
          de,
          fe,
          re
        );
        return;
      } else if (we & 256) {
        V(
          ne,
          ye,
          D,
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
    $e & 8 ? (Ve & 16 && Pe(ne, _, ee), ye !== ne && c(D, ye)) : Ve & 16 ? $e & 16 ? C(
      ne,
      ye,
      D,
      ae,
      _,
      ee,
      de,
      fe,
      re
    ) : Pe(ne, _, ee, !0) : (Ve & 8 && c(D, ""), $e & 16 && F(
      ye,
      D,
      ae,
      _,
      ee,
      de,
      fe,
      re
    ));
  }, V = (x, A, D, ae, _, ee, de, fe, re) => {
    x = x || El, A = A || El;
    const ne = x.length, Ve = A.length, ye = Math.min(ne, Ve);
    let we;
    for (we = 0; we < ye; we++) {
      const $e = A[we] = re ? ul(A[we]) : Bt(A[we]);
      S(
        x[we],
        $e,
        D,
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
    ) : F(
      A,
      D,
      ae,
      _,
      ee,
      de,
      fe,
      re,
      ye
    );
  }, C = (x, A, D, ae, _, ee, de, fe, re) => {
    let ne = 0;
    const Ve = A.length;
    let ye = x.length - 1, we = Ve - 1;
    for (; ne <= ye && ne <= we; ) {
      const $e = x[ne], Ae = A[ne] = re ? ul(A[ne]) : Bt(A[ne]);
      if (Kl($e, Ae))
        S(
          $e,
          Ae,
          D,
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
        S(
          $e,
          Ae,
          D,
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
          S(
            null,
            A[ne] = re ? ul(A[ne]) : Bt(A[ne]),
            D,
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
      let J = !1, R = 0;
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
        tt === void 0 ? Z(Re, _, ee, !0) : (xe[tt - Ae] = ne + 1, tt >= R ? R = tt : J = !0, S(
          Re,
          A[tt],
          D,
          null,
          _,
          ee,
          de,
          fe,
          re
        ), st++);
      }
      const ut = J ? or(xe) : El;
      for (Ee = ut.length - 1, ne = Q - 1; ne >= 0; ne--) {
        const Re = Ae + ne, tt = A[Re], E = A[Re + 1], W = Re + 1 < Ve ? (
          // #13559, fallback to el placeholder for unresolved async component
          E.el || E.placeholder
        ) : ae;
        xe[ne] === 0 ? S(
          null,
          tt,
          D,
          W,
          _,
          ee,
          de,
          fe,
          re
        ) : J && (Ee < 0 || ne !== ut[Ee] ? w(tt, D, W, 2) : Ee--);
      }
    }
  }, w = (x, A, D, ae, _ = null) => {
    const { el: ee, type: de, transition: fe, children: re, shapeFlag: ne } = x;
    if (ne & 6) {
      w(x.component.subTree, A, D, ae);
      return;
    }
    if (ne & 128) {
      x.suspense.move(A, D, ae);
      return;
    }
    if (ne & 64) {
      de.move(x, A, D, Y);
      return;
    }
    if (de === q) {
      a(ee, A, D);
      for (let ye = 0; ye < re.length; ye++)
        w(re[ye], A, D, ae);
      a(x.anchor, A, D);
      return;
    }
    if (de === Va) {
      M(x, A, D);
      return;
    }
    if (ae !== 2 && ne & 1 && fe)
      if (ae === 0)
        fe.beforeEnter(ee), a(ee, A, D), Ct(() => fe.enter(ee), _);
      else {
        const { leave: ye, delayLeave: we, afterLeave: $e } = fe, Ae = () => {
          x.ctx.isUnmounted ? n(ee) : a(ee, A, D);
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
      a(ee, A, D);
  }, Z = (x, A, D, ae = !1, _ = !1) => {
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
    if (ye === -2 && (_ = !1), fe != null && (tl(), _l(fe, null, D, x, !0), ll()), $e != null && (A.renderCache[$e] = void 0), Ve & 256) {
      A.ctx.deactivate(x);
      return;
    }
    const Ae = Ve & 1 && we, Fe = !Nl(x);
    let Ee;
    if (Fe && (Ee = de && de.onVnodeBeforeUnmount) && Lt(Ee, A, x), Ve & 6)
      Ue(x.component, D, ae);
    else {
      if (Ve & 128) {
        x.suspense.unmount(D, ae);
        return;
      }
      Ae && pl(x, null, A, "beforeUnmount"), Ve & 64 ? x.type.remove(
        x,
        A,
        D,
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
        D,
        !1,
        !0
      ) : (ee === q && ye & 384 || !_ && Ve & 16) && Pe(re, A, D), ae && qe(x);
    }
    (Fe && (Ee = de && de.onVnodeUnmounted) || Ae) && Ct(() => {
      Ee && Lt(Ee, A, x), Ae && pl(x, null, A, "unmounted");
    }, D);
  }, qe = (x) => {
    const { type: A, el: D, anchor: ae, transition: _ } = x;
    if (A === q) {
      We(D, ae);
      return;
    }
    if (A === Va) {
      k(x);
      return;
    }
    const ee = () => {
      n(D), _ && !_.persisted && _.afterLeave && _.afterLeave();
    };
    if (x.shapeFlag & 1 && _ && !_.persisted) {
      const { leave: de, delayLeave: fe } = _, re = () => de(D, ee);
      fe ? fe(x.el, ee, re) : re();
    } else
      ee();
  }, We = (x, A) => {
    let D;
    for (; x !== A; )
      D = p(x), n(x), x = D;
    n(A);
  }, Ue = (x, A, D) => {
    const { bum: ae, scope: _, job: ee, subTree: de, um: fe, m: re, a: ne } = x;
    Ei(re), Ei(ne), ae && $a(ae), _.stop(), ee && (ee.flags |= 8, Z(de, x, A, D)), fe && Ct(fe, A), Ct(() => {
      x.isUnmounted = !0;
    }, A);
  }, Pe = (x, A, D, ae = !1, _ = !1, ee = 0) => {
    for (let de = ee; de < x.length; de++)
      Z(x[de], A, D, ae, _);
  }, He = (x) => {
    if (x.shapeFlag & 6)
      return He(x.component.subTree);
    if (x.shapeFlag & 128)
      return x.suspense.next();
    const A = p(x.anchor || x.el), D = A && A[zs];
    return D ? p(D) : A;
  };
  let et = !1;
  const he = (x, A, D) => {
    x == null ? A._vnode && Z(A._vnode, null, null, !0) : S(
      A._vnode || null,
      x,
      A,
      null,
      null,
      null,
      D
    ), A._vnode = x, et || (et = !0, Ci(), Ls(), et = !1);
  }, Y = {
    p: S,
    um: Z,
    m: w,
    r: qe,
    mt: z,
    mc: F,
    pc: $,
    pbc: ce,
    n: He,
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
function yl({ effect: e, job: t }, l) {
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
  const { immediate: a, deep: n, flush: i, once: s } = l, o = pt({}, l), d = t && a || !t && i !== "post";
  let r;
  if (ua) {
    if (i === "sync") {
      const y = rr();
      r = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!d) {
      const y = () => {
      };
      return y.stop = zt, y.resume = zt, y.pause = zt, y;
    }
  }
  const c = kt;
  o.call = (y, g, S) => Ht(y, c, g, S);
  let h = !1;
  i === "post" ? o.scheduler = (y) => {
    Ct(y, c && c.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (y, g) => {
    g ? y() : li(y);
  }), o.augmentJob = (y) => {
    t && (y.flags |= 4), h && (y.flags |= 2, c && (y.id = c.uid, y.i = c));
  };
  const p = Vu(e, t, o);
  return ua && (r ? r.push(p) : d && p()), p;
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
  const a = di(), n = Ot(t), i = il(t), s = po(e, n), o = Cu((d, r) => {
    let c, h = Ge, p;
    return dr(() => {
      const y = e[n];
      Pt(c, y) && (c = y, r());
    }), {
      get() {
        return d(), l.get ? l.get(c) : c;
      },
      set(y) {
        const g = l.set ? l.set(y) : y;
        if (!Pt(g, c) && !(h !== Ge && Pt(y, h)))
          return;
        const S = a.vnode.props;
        S && // check if parent has passed v-model
        (t in S || n in S || i in S) && (`onUpdate:${t}` in S || `onUpdate:${n}` in S || `onUpdate:${i}` in S) || (c = y, r()), a.emit(`update:${t}`, g), Pt(y, g) && Pt(y, h) && !Pt(g, p) && r(), h = y, p = g;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let d = 0;
    return {
      next() {
        return d < 2 ? { value: d++ ? s || Ge : o, done: !1 } : { done: !0 };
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
  s && (s.trim && (n = l.map((c) => ot(c) ? c.trim() : c)), s.number && (n = l.map(Ua)));
  let o, d = a[o = dn(t)] || // also try camelCase event handler (#2249)
  a[o = dn(Ot(t))];
  !d && i && (d = a[o = dn(il(t))]), d && Ht(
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
    e.emitted[o] = !0, Ht(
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
    const d = (r) => {
      const c = yo(r, t, !0);
      c && (o = !0, pt(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  return !i && !o ? (_e(e) && a.set(e, null), null) : (Te(i) ? i.forEach((d) => s[d] = null) : pt(s, i), _e(e) && a.set(e, s), s);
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
    emit: d,
    render: r,
    renderCache: c,
    props: h,
    data: p,
    setupState: y,
    ctx: g,
    inheritAttrs: S
  } = e, I = Ra(e);
  let b, U;
  try {
    if (l.shapeFlag & 4) {
      const k = n || a, j = k;
      b = Bt(
        r.call(
          j,
          k,
          c,
          h,
          y,
          p,
          g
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
      ), U = t.props ? o : mr(o);
    }
  } catch (k) {
    ta.length = 0, ln(k, e, 1), b = N(al);
  }
  let M = b;
  if (U && S !== !1) {
    const k = Object.keys(U), { shapeFlag: j } = M;
    k.length && j & 7 && (i && k.some(Hn) && (U = hr(
      U,
      i
    )), M = ql(M, U, !1, !0));
  }
  return l.dirs && (M = ql(M, null, !1, !0), M.dirs = M.dirs ? M.dirs.concat(l.dirs) : l.dirs), l.transition && ai(M, l.transition), b = M, Ra(I), b;
}
const mr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Ya(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, hr = (e, t) => {
  const l = {};
  for (const a in e)
    (!Hn(a) || !(a.slice(9) in t)) && (l[a] = e[a]);
  return l;
};
function pr(e, t, l) {
  const { props: a, children: n, component: i } = e, { props: s, children: o, patchFlag: d } = t, r = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && d >= 0) {
    if (d & 1024)
      return !0;
    if (d & 16)
      return a ? Ri(a, s, r) : !!s;
    if (d & 8) {
      const c = t.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        const p = c[h];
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
function Da(e, t = !1) {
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
  const d = {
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
  return o ? (ri(d, l), i & 128 && e.normalize(d)) : l && (d.shapeFlag |= ot(l) ? 8 : 16), sa > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  Et && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (d.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  d.patchFlag !== 32 && Et.push(d), d;
}
const N = kr;
function kr(e, t = null, l = null, a = 0, n = null, i = !1) {
  if ((!e || e === Zs) && (e = al), oa(e)) {
    const o = ql(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && ri(o, l), sa > 0 && !i && Et && (o.shapeFlag & 6 ? Et[Et.indexOf(e)] = o : Et.push(o)), o.patchFlag = -2, o;
  }
  if (Ar(e) && (e = e.__vccOpts), t) {
    t = wr(t);
    let { class: o, style: d } = t;
    o && !ot(o) && (t.class = it(o)), _e(d) && (ti(d) && !Te(d) && (d = pt({}, d)), t.style = rl(d));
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
function ql(e, t, l = !1, a = !1) {
  const { props: n, ref: i, patchFlag: s, children: o, transition: d } = e, r = t ? dl(n || {}, t) : n, c = {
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
    transition: d,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && ql(e.ssContent),
    ssFallback: e.ssFallback && ql(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return d && a && ai(
    c,
    d.clone(c)
  ), c;
}
function K(e = " ", t = 0) {
  return N(sn, null, e, t);
}
function Cr(e, t) {
  const l = N(Va, null, e);
  return l.staticCount = t, l;
}
function P(e = "", t = !1) {
  return t ? (u(), ve(al, null, e)) : N(al, null, e);
}
function Bt(e) {
  return e == null || typeof e == "boolean" ? N(al) : Te(e) ? N(
    q,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : oa(e) ? ul(e) : N(sn, null, String(e));
}
function ul(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ql(e);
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
  else Me(t) ? (t = { default: t, _ctx: mt }, l = 32) : (t = String(t), a & 64 ? (l = 16, t = [K(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function dl(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const a = e[l];
    for (const n in a)
      if (n === "class")
        t.class !== a.class && (t.class = it([t.class, a.class]));
      else if (n === "style")
        t.style = rl([t.style, a.style]);
      else if (Ya(n)) {
        const i = t[n], s = a[n];
        s && i !== s && !(Te(i) && i.includes(s)) && (t[n] = i ? [].concat(i, s) : s);
      } else n !== "" && (t[n] = a[n]);
  }
  return t;
}
function Lt(e, t, l, a = null) {
  Ht(e, t, 7, [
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
let qa, Rn;
{
  const e = _a(), t = (l, a) => {
    let n;
    return (n = e[l]) || (n = e[l] = []), n.push(a), (i) => {
      n.length > 1 ? n.forEach((s) => s(i)) : n[0](i);
    };
  };
  qa = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => kt = l
  ), Rn = t(
    "__VUE_SSR_SETTERS__",
    (l) => ua = l
  );
}
const va = (e) => {
  const t = kt;
  return qa(e), e.scope.on(), () => {
    e.scope.off(), qa(t);
  };
}, Mi = () => {
  kt && kt.scope.off(), qa(null);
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
        return s.then((d) => {
          Ni(e, d);
        }).catch((d) => {
          ln(d, e, 0);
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
      Wu(e);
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
    Da(-1);
    const a = arguments.length;
    return a === 2 ? _e(t) && !Te(t) ? oa(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (a > 3 ? l = Array.prototype.slice.call(arguments, 2) : a === 3 && oa(l) && (l = [l]), N(e, t, l));
  } finally {
    Da(1);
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
const $o = Mn ? (e) => Mn.createHTML(e) : (e) => e, Or = "http://www.w3.org/2000/svg", Rr = "http://www.w3.org/1998/Math/MathML", Qt = typeof document < "u" ? document : null, Di = Qt && /* @__PURE__ */ Qt.createElement("template"), Mr = {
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
      Di.innerHTML = $o(
        a === "svg" ? `<svg>${e}</svg>` : a === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Di.content;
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
const Dr = Symbol(""), qr = /(?:^|;)\s*display\s*:/;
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
      const s = a[Dr];
      s && (l += ";" + s), a.cssText = l, i = qr.test(l);
    }
  } else t && e.removeAttribute("style");
  La in e && (e[La] = i ? a.display : "", e[So] && (a.display = "none"));
}
const qi = /\s*!important$/;
function Pa(e, t, l) {
  if (Te(l))
    l.forEach((a) => Pa(e, t, a));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const a = Fr(e, t);
    qi.test(l) ? e.setProperty(
      il(a),
      l.replace(qi, ""),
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
    i ? "" : qt(l) ? String(l) : l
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
const Wi = Symbol("_vei");
function zr(e, t, l, a, n = null) {
  const i = e[Wi] || (e[Wi] = {}), s = i[t];
  if (a && s)
    s.value = a;
  else {
    const [o, d] = Wr(t);
    if (a) {
      const r = i[t] = Jr(
        a,
        n
      );
      el(e, o, r, d);
    } else s && (Br(e, o, s, d), i[t] = void 0);
  }
}
const Hi = /(?:Once|Passive|Capture)$/;
function Wr(e) {
  let t;
  if (Hi.test(e)) {
    t = {};
    let a;
    for (; a = e.match(Hi); )
      e = e.slice(0, e.length - a[0].length), t[a[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : il(e.slice(2)), t];
}
let gn = 0;
const Hr = /* @__PURE__ */ Promise.resolve(), Kr = () => gn || (Hr.then(() => gn = 0), gn = Date.now());
function Jr(e, t) {
  const l = (a) => {
    if (!a._vts)
      a._vts = Date.now();
    else if (a._vts <= l.attached)
      return;
    Ht(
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
  t === "class" ? jr(e, a, s) : t === "style" ? Lr(e, l, a) : Ya(t) ? Hn(t) || zr(e, t, l, a, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Yr(e, t, a, s)) ? (zi(e, t, a), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Bi(e, t, a, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !ot(a)) ? zi(e, Ot(t), a, i, t) : (t === "true-value" ? e._trueValue = a : t === "false-value" && (e._falseValue = a), Bi(e, t, a, s));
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
const ml = (e) => {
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
const Nt = Symbol("_assign"), ze = {
  created(e, { modifiers: { lazy: t, trim: l, number: a } }, n) {
    e[Nt] = ml(n);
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
    if (e[Nt] = ml(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Ua(e.value) : e.value, d = t ?? "";
    o !== d && (document.activeElement === e && e.type !== "range" && (a && t === l || n && e.value.trim() === d) || (e.value = d));
  }
}, Fa = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[Nt] = ml(l), el(e, "change", () => {
      const a = e._modelValue, n = Ll(e), i = e.checked, s = e[Nt];
      if (Te(a)) {
        const o = Gn(a, n), d = o !== -1;
        if (i && !d)
          s(a.concat(n));
        else if (!i && d) {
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
    e[Nt] = ml(l), Gi(e, t, l);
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
    e.checked = Sl(t, l.props.value), e[Nt] = ml(l), el(e, "change", () => {
      e[Nt](Ll(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, a) {
    e[Nt] = ml(a), t !== l && (e.checked = Sl(t, a.props.value));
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
    }), e[Nt] = ml(a);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Xi(e, t);
  },
  beforeUpdate(e, t, l) {
    e[Nt] = ml(l);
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
          const d = typeof o;
          d === "string" || d === "number" ? s.selected = t.some((r) => String(r) === String(o)) : s.selected = Gn(t, o) > -1;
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
      return ze;
    default:
      switch (t) {
        case "checkbox":
          return Fa;
        case "radio":
          return xo;
        default:
          return ze;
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
      "aria-labelledby": B(a),
      onClose: s[2] || (s[2] = (o) => {
        var d;
        t.value = !1, (d = B(n)) == null || d.focus();
      }),
      onClick: s[3] || (s[3] = je((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", od, [
          v("h2", { id: B(a) }, f(e.title), 9, ud),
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
  var o, d;
  const s = [];
  for (const [r, c] of Object.entries(e.paths))
    if (!(r === "/admin/api/ticket-assignees" || r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") && t !== "order" || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(r)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !n && r.startsWith("/signing-keys/"))))
      for (const [h, p] of Object.entries(c)) {
        if (!a && h !== "get") continue;
        const y = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((j) => !j.startsWith("{")), g = y[0], S = y.at(-1), I = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], b = l(
          dd[r] || (Qi[S] ? (["keys", "Preferences"].includes(S) ? I + " " : "") + Qi[S] : y.length > 1 ? I + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[S] || S) : I) + " " + (Po[g] || { api: "فروشگاه", media: "رسانه" }[g] || g),
          h.toUpperCase() + " · " + y.join(" / ")
        ), U = ((o = p.requestBody) == null ? void 0 : o.content) || {};
        let M = Nn(e, ((d = U["application/json"]) == null ? void 0 : d.schema) || {});
        if (r === "/attributions/record" && t === "referral") {
          const { purchaseId: j, code: O } = M.properties;
          M = { type: "object", properties: { purchaseId: j, code: O }, required: ["purchaseId", "code"] };
        }
        const k = (p.parameters || []).filter(
          (j) => ["path", "query"].includes(j.in) && !(r === "/tickets/search" && j.name === "preview")
        );
        s.push({
          title: b,
          method: h,
          path: r,
          resource: g,
          params: k,
          schema: M,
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
        const y = h.getContext("2d");
        y.fillStyle = "#fff", y.fillRect(0, 0, 256, 256), y.drawImage(c, (c.width - p) / 2, (c.height - p) / 2, p, p, 0, 0, 256, 256), l.value.portrait = h.toDataURL("image/jpeg", 0.88).split(",")[1];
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
          l.value.portrait !== t.value.portrait && (d.portrait = l.value.portrait), await Je(bn, "put", d), t.value = await Je(bn), a.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          n.value = !1;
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
          onClick: r[0] || (r[0] = (y) => {
            l.value = { ...t.value }, i.value = "", a.value = !0;
          })
        }, [
          (c = t.value) != null && c.portrait ? (u(), m("img", {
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
        N(Kt, {
          modelValue: a.value,
          "onUpdate:modelValue": r[5] || (r[5] = (y) => a.value = y),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: ue(() => [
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
                  onClick: r[1] || (r[1] = (y) => d.$refs.photoInput.click())
                }, f(e.t("انتخاب عکس", "Choose photo")), 9, yd),
                l.value.portrait ? (u(), m("button", {
                  key: 1,
                  type: "button",
                  disabled: n.value,
                  onClick: r[2] || (r[2] = (y) => l.value.portrait = "")
                }, f(e.t("حذف عکس", "Remove photo")), 9, gd)) : P("", !0)
              ]),
              v("label", null, [
                K(f(e.t("نام و نام خانوادگی", "Full name")), 1),
                be(v("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (y) => l.value.name = y),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [ze, l.value.name]
                ])
              ]),
              v("label", null, [
                K(f(e.t("شماره تماس", "Phone")), 1),
                be(v("input", {
                  "onUpdate:modelValue": r[4] || (r[4] = (y) => l.value.phone = y),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [ze, l.value.phone]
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
  function d() {
    try {
      localStorage.setItem(a, JSON.stringify(o));
    } catch {
    }
  }
  const r = () => {
    var y, g;
    const p = Rt(t.value);
    for (const S of n) S.hidden = !Rt(S.textContent + " " + S.hash + (S.hash === "#support" ? " تیکت" : "") + " " + (((g = (y = S.closest("details")) == null ? void 0 : y.querySelector("summary")) == null ? void 0 : g.textContent) || "")).includes(p);
    for (const S of i)
      S.hidden = !S.querySelector("a:not([hidden])"), S.open = p ? !S.hidden : !!o[S.dataset.group] || !!S.querySelector("[aria-current]");
    c.textContent = n.some((S) => !S.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [p, y, g] of [...Cd, ["سایر", "Other", ""]]) {
    const S = [...s].filter((j) => !g || g.split(" ").includes(j.hash.slice(1)));
    if (!S.length) continue;
    const I = document.createElement("details"), b = document.createElement("summary");
    I.dataset.group = y, b.textContent = l(p, y);
    const U = document.createElement("small");
    U.className = "nav-count", U.textContent = S.length.toLocaleString(document.documentElement.lang), b.append(U), I.append(b);
    const M = /* @__PURE__ */ new Map(), k = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const j of S) {
      const O = j.dataset.module || "";
      if (y === "Locations" || !k[O] || S.filter((L) => L.dataset.module === O).length < 2) {
        I.append(j);
        continue;
      }
      if (!M.has(O)) {
        const L = document.createElement("details"), F = document.createElement("summary");
        L.dataset.group = y + "-" + O;
        const se = document.createElement("span");
        se.textContent = k[O], se.className = "branch-title", F.append(se), L.append(F), I.append(L), M.set(O, L), i.push(L), L.open = o[L.dataset.group] ?? !0, o[L.dataset.group] = L.open, F.addEventListener("click", () => {
          t.value || (o[L.dataset.group] = !L.open, d());
        });
      }
      M.get(O).append(j);
    }
    for (const j of S) s.delete(j);
    I.open = o[y] ?? i.length === 0, o[y] = I.open, b.addEventListener("click", () => {
      Rt(t.value) || (o[y] = !I.open, d());
    }), i.push(I), e.append(I);
  }
  const c = document.createElement("span");
  c.className = "search-empty", c.setAttribute("role", "status"), e.append(c);
  const h = () => {
    t.value = "", r();
  };
  t.addEventListener("input", r), t.addEventListener("keydown", (p) => {
    var y;
    p.isComposing || (p.key === "Escape" && h(), p.key === "Enter" && ((y = e.querySelector("a:not([hidden])")) == null || y.click()));
  });
  for (const p of n) p.addEventListener("click", h);
  return function(y) {
    var g;
    for (const S of n)
      if (S.hash === y) {
        S.setAttribute("aria-current", "page");
        const I = S.closest("details");
        if (I) {
          I.open = !0;
          const b = (g = I.parentElement) == null ? void 0 : g.closest("details");
          b && (b.open = !0);
        }
        e.clientHeight && (e.scrollTop += S.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else S.removeAttribute("aria-current");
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
    const l = e, a = yt(e, "modelValue"), n = t, i = fa(), s = T(), o = T(), d = T(!1), r = T(""), c = T(-1), h = te(
      () => l.multiple ? a.value ?? [] : a.value == null ? [] : [a.value]
    ), p = te(
      () => l.options.map(
        (G) => typeof G == "string" ? { value: G, label: G } : G
      )
    ), y = te(
      () => new Map(p.value.map((G) => [G.value, G.label]))
    ), g = te(
      () => p.value.map((G) => {
        const H = l.grouped ? G.group || "سایر" : "";
        return {
          item: G,
          key: H,
          term: Rt(G.label + " " + H + " " + (G.keywords || ""))
        };
      })
    ), S = te(() => {
      const G = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const H = Rt(r.value);
      for (const { item: ie, key: ke, term: X } of g.value)
        X.includes(H) && (G.has(ke) || G.set(ke, []), G.get(ke).push(ie));
      let z = 0;
      return Array.from(G, ([ie, ke]) => ({
        name: ie,
        rows: ke.map((X) => ({ ...X, index: z++ }))
      }));
    }), I = te(() => S.value.flatMap((G) => G.rows)), b = (G) => h.value.includes(G.value), U = (G) => G.disabled || !b(G) && l.multiple && l.max != null && h.value.length >= l.max, M = te(() => I.value.filter((G) => !U(G)));
    function k(G) {
      c.value = G, zl(
        () => {
          var H, z;
          return (z = (H = s.value) == null ? void 0 : H.querySelector('[data-active="true"]')) == null ? void 0 : z.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function j() {
      var G;
      k(((G = M.value.find(b) || M.value[0]) == null ? void 0 : G.index) ?? -1);
    }
    Ke(M, () => {
      d.value && j();
    }), Ke(r, (G) => n("search", G)), Ke(
      () => l.disabled,
      (G) => {
        G && L();
      }
    );
    function O() {
      l.disabled || d.value || (d.value = !0, j());
    }
    function L() {
      d.value = !1, r.value = "", c.value = -1;
    }
    function F(G) {
      a.value = h.value.filter((H) => H !== G), o.value.focus();
    }
    function se(G) {
      !G || U(G) || (l.multiple ? (b(G) ? F(G.value) : a.value = [...h.value, G.value], r.value = "") : (a.value = G.value, L()), o.value.focus());
    }
    function ce(G) {
      if (G.isComposing) return;
      if (G.key === "Backspace" && l.multiple && !r.value && h.value.length) {
        G.preventDefault(), F(h.value.at(-1));
        return;
      }
      if (G.key === "Escape" && d.value) {
        G.preventDefault(), G.stopPropagation(), L();
        return;
      }
      if (G.key === "Tab") {
        L();
        return;
      }
      if (G.key === "Enter" || !l.searchable && G.key === " ") {
        G.preventDefault(), d.value ? se(I.value[c.value]) : O();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(G.key) || l.searchable && ["Home", "End"].includes(G.key) && r.value)
        return;
      G.preventDefault();
      const H = M.value, z = d.value;
      if (O(), !H.length) return;
      const ie = H.findIndex((X) => X.index === c.value), ke = G.key === "Home" ? 0 : G.key === "End" ? H.length - 1 : z ? (ie + (G.key === "ArrowDown" ? 1 : -1) + H.length) % H.length : G.key === "ArrowUp" ? H.length - 1 : Math.max(ie, 0);
      k(H[ke].index);
    }
    function ge(G) {
      var H;
      !s.value.contains(G.target) && !((H = s.value.closest("dialog")) != null && H.contains(G.target)) && L();
    }
    return Tt(() => document.addEventListener("pointerdown", ge)), Gt(() => document.removeEventListener("pointerdown", ge)), (G, H) => (u(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: H[5] || (H[5] = (z) => {
        s.value.contains(z.relatedTarget) || L();
      })
    }, [
      v("label", { for: B(i) }, f(e.label), 9, Sd),
      v("div", xd, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((z) => z != null && z !== ""),
          id: B(i),
          "aria-expanded": d.value,
          "aria-controls": B(i) + "-list",
          "aria-activedescendant": d.value && c.value >= 0 ? B(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: d.value && e.searchable ? r.value : e.multiple ? "" : y.value.get(a.value) ?? a.value ?? "",
          placeholder: d.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ce,
          onClick: O,
          onInput: H[0] || (H[0] = (z) => {
            O(), r.value = z.target.value;
          })
        }, null, 40, Vd),
        e.clearable && h.value.length ? (u(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: H[1] || (H[1] = (z) => {
            a.value = e.multiple ? [] : null, L(), o.value.focus();
          })
        }, " × ", 8, Id)) : P("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": d.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: H[2] || (H[2] = je(() => {
          }, ["prevent"])),
          onClick: H[3] || (H[3] = (z) => {
            o.value.focus(), d.value ? L() : O();
          })
        }, [...H[6] || (H[6] = [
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
        id: B(i) + "-list",
        onMousedown: H[4] || (H[4] = je(() => {
        }, ["prevent"]))
      }, [
        (u(!0), m(q, null, oe(S.value, (z) => (u(), m("div", {
          key: z.name,
          role: z.name ? "group" : void 0,
          "aria-label": z.name || void 0
        }, [
          z.name ? (u(), m("strong", Ad, f(z.name), 1)) : P("", !0),
          (u(!0), m(q, null, oe(z.rows, (ie) => (u(), m("div", {
            key: ie.value,
            "data-value": ie.value,
            role: "option",
            id: B(i) + "-opt" + ie.index,
            "aria-selected": b(ie),
            "aria-disabled": !!U(ie),
            "data-active": c.value === ie.index,
            onClick: (ke) => se(ie)
          }, [
            K(f(ie.label), 1),
            v("span", Od, f(b(ie) ? "✓" : ""), 1)
          ], 8, Ed))), 128))
        ], 8, Ud))), 128)),
        I.value.length ? P("", !0) : (u(), m("p", Rd, f(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Td), [
        [$l, d.value]
      ]),
      e.multiple && h.value.length ? (u(), m("div", Md, [
        (u(!0), m(q, null, oe(h.value, (z) => (u(), m("span", {
          class: "pill",
          key: z
        }, [
          K(f(y.value.get(z) ?? z), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (y.value.get(z) ?? z),
            onClick: (ie) => F(z)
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
    function d() {
      var g, S, I;
      const c = (g = t.value) == null ? void 0 : g.querySelector("select");
      if (!c) return;
      const h = Array.from(c.options, (b, U) => ({ label: b.label, value: U, disabled: b.disabled })), p = JSON.stringify(h);
      p !== o && (l.value = h, o = p), a.value = c.selectedIndex < 0 ? null : c.selectedIndex, i.value = c.disabled, s.value = c.required && !c.value;
      const y = c.closest("label");
      n.value = c.getAttribute("aria-label") || ((I = (S = y == null ? void 0 : y.firstChild) == null ? void 0 : S.textContent) == null ? void 0 : I.trim()) || c.name || "انتخاب";
    }
    function r(c) {
      const h = t.value.querySelector("select");
      h.selectedIndex = c, h.dispatchEvent(new Event("change", { bubbles: !0 })), zl(d);
    }
    return Tt(d), Xs(d), (c, h) => (u(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      v("span", {
        hidden: "",
        onChange: d,
        onInvalidCapture: h[0] || (h[0] = je((p) => {
          var y;
          return (y = t.value.querySelector("input")) == null ? void 0 : y.focus();
        }, ["prevent"]))
      }, [
        $t(c.$slots, "default")
      ], 32),
      N(Wt, {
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
}, Dd = ["width", "height"], qd = ["innerHTML"], Ld = ["href"], Be = {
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
      B(t) ? (u(), m("g", {
        key: 0,
        innerHTML: B(t)[e.name]
      }, null, 8, qd)) : (u(), m("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Ld))
    ], 8, Dd));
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
      }, null, 40, Bd)) : (u(), ve(Be, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function zd(e, t, { search: l = "", filters: a = {}, sort: n = [], locale: i = "fa" }) {
  const s = Rt(l), o = t.filter((h) => h.searchable !== !1), d = [];
  for (const { key: h, type: p } of t) {
    const y = a[h];
    if (y != null) {
      if (p === "number" || p === "date") {
        const g = p === "number" ? (S) => Number(
          String(S).replace(/[۰-۹٠-٩]/g, (I) => I.charCodeAt(0) & 15)
        ) : String;
        for (const S of ["min", "max"]) {
          if (y[S] == null || y[S] === "") continue;
          const I = g(y[S]);
          d.push(
            (b) => b[h] != null && b[h] !== "" && (S === "min" ? g(b[h]) >= I : g(b[h]) <= I)
          );
        }
      } else if (Array.isArray(y)) {
        if (y.length) {
          const g = new Set(y);
          d.push((S) => g.has(S[h]));
        }
      } else if (Rt(y)) {
        const g = Rt(y);
        d.push((S) => Rt(S[h]).includes(g));
      }
    }
  }
  const r = s || d.length ? e.filter(
    (h) => d.every((p) => p(h)) && (!s || o.some((p) => Rt(h[p.key]).includes(s)))
  ) : e;
  if (!n.length) return r;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return r.slice().sort((h, p) => {
    for (const { key: y, desc: g } of n) {
      const S = h[y], I = p[y];
      if (S == null && I == null) continue;
      if (S == null || I == null) return S == null ? 1 : -1;
      const b = typeof S == "number" && typeof I == "number" ? S - I : c(S, I);
      if (b) return g ? -b : b;
    }
    return 0;
  });
}
function Wd(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function Hd(e, t, l) {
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
  const s = (d, r) => pe(
    "button",
    {
      type: "button",
      "aria-label": r || (n === "fa" ? "صفحهٔ " : "Page ") + d.toLocaleString(n),
      disabled: d < 1 || d > t || l && !!r && d === e,
      "aria-current": !r && e === d ? "page" : void 0,
      onClick: () => i("update:modelValue", d)
    },
    r ? pe("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(r) === (n === "fa") ? "rotate(180deg)" : "none" } }, [pe("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(r) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : d.toLocaleString(n)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return pe("nav", { class: "ck-pages", "aria-label": a }, [
    l && s(1, n === "fa" ? "اول" : "First"),
    s(e - 1, n === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (d, r) => s(o + r)),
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
    Ke(l, (d) => {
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
    return Gt(() => clearTimeout(n)), (d, r) => (u(), m("label", Jd, [
      $t(d.$slots, "default"),
      be(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (c) => a.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          nl(je(i, ["prevent"]), ["enter"]),
          nl(je(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Gd), [
        [ze, a.value]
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
), Al = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function un(e) {
  const {
    month: t,
    day: l,
    year: a
  } = Object.fromEntries(
    Zd.formatToParts(e * cl).map((n) => [n.type, Number(n.value)])
  );
  return { year: a, month: t, date: l };
}
const Dn = (e) => new Date(e * cl).toISOString().slice(0, 10), wa = (e) => Date.parse(e + "T00:00:00Z") / cl;
function kn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / cl;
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
  const l = Date.UTC(e + 621, 2, 25) / cl;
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
    return Al(Dn(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = To(e);
    if (!t) return null;
    const [l, a, n] = t;
    if (l < 1e3 || a < 1 || a > 12 || n < 1 || n > 31) return null;
    const i = Date.UTC(l, a - 1, n) / cl;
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
    ), a = ($) => l.value.parts($), n = ($, V) => l.value.start($, V), i = ($) => l.value.display($), s = ($) => l.value.parse($), o = te(() => l.value.months), d = yt(e, "modelValue"), r = fa(), c = T(), h = T(), p = T(""), y = T(""), g = T(kn()), S = T(kn()), I = te(
      () => t.min ? Math.max(_i, wa(t.min)) : _i
    ), b = te(
      () => t.max ? Math.min(es, wa(t.max)) : es
    ), U = te(() => d.value ? wa(d.value) : null), M = te(() => a(g.value)), k = te(() => n(M.value.year, M.value.month)), j = te(
      () => M.value.month === 12 ? n(M.value.year + 1) : n(M.value.year, M.value.month + 1)
    ), O = te(
      () => Array.from(
        { length: Math.max(0, a(b.value).year - a(I.value).year + 1) },
        ($, V) => a(I.value).year + V
      )
    );
    function L($) {
      return $ >= I.value && $ <= b.value;
    }
    function F($ = "") {
      var V;
      y.value = $, (V = h.value) == null || V.setCustomValidity($);
    }
    function se($) {
      F(
        $ == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : L($) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Ke(
      [d, h, l],
      ([$]) => {
        const V = $ ? wa($) : null;
        p.value = V === null ? "" : Number.isFinite(V) ? i(V) : $, $ ? se(V) : F();
      },
      { immediate: !0 }
    ), Ke([I, b], () => se(s(p.value)));
    function ce() {
      const $ = s(p.value);
      se($), y.value || (d.value = $ === null ? "" : Dn($), $ !== null && (p.value = i($)));
    }
    function ge($) {
      L($) && (d.value = Dn($), p.value = i($), F(), c.value.close());
    }
    function G() {
      p.value = "", d.value = "", F(), c.value.close(), h.value.focus();
    }
    function H($, V = !0) {
      g.value = Math.max(I.value, Math.min(b.value, $)), V && zl(() => {
        var C;
        return (C = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : C.focus();
      });
    }
    function z() {
      S.value = kn(), c.value.showModal(), H(Number.isFinite(U.value) ? U.value : S.value);
    }
    function ie($, V, C = !1) {
      const w = V === 12 ? n($ + 1) : n($, V + 1);
      H(Math.min(n($, V) + M.value.date - 1, w - 1), C);
    }
    function ke($, V = !1) {
      const { year: C, month: w } = a($ > 0 ? j.value : k.value - 1);
      ie(C, w, V);
    }
    function X($) {
      const V = g.value, C = getComputedStyle(c.value).direction === "rtl", w = {
        ArrowLeft: C ? 1 : -1,
        ArrowRight: C ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -wn(V),
        End: 6 - wn(V)
      }[$.key];
      if (w !== void 0) H(V + w);
      else if (["PageUp", "PageDown"].includes($.key)) {
        const Z = $.key === "PageUp" ? -1 : 1;
        $.shiftKey ? ie(M.value.year + Z, M.value.month, !0) : ke(Z, !0);
      } else return;
      $.preventDefault();
    }
    return ($, V) => (u(), m("div", ac, [
      v("label", { for: B(r) }, f(e.label), 9, nc),
      v("div", ic, [
        be(v("input", {
          ref_key: "input",
          ref: h,
          id: B(r),
          "onUpdate:modelValue": V[0] || (V[0] = (C) => p.value = C),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!y.value,
          "aria-describedby": B(r) + "hint",
          onInput: V[1] || (V[1] = (C) => F()),
          onInvalid: V[2] || (V[2] = (C) => se(s(p.value))),
          onBlur: ce,
          onKeydown: [
            nl(je(ce, ["prevent"]), ["enter"]),
            nl(je(z, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, sc), [
          [ze, p.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || I.value > b.value,
          onClick: z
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
        ])], 8, oc)
      ]),
      v("small", {
        id: B(r) + "hint",
        "aria-live": "polite",
        class: it({ "ck-error": y.value })
      }, f(y.value || "سال / ماه / روز"), 11, uc),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: V[9] || (V[9] = je((C) => c.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", dc, [
            v("strong", null, f(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: V[3] || (V[3] = (C) => c.value.close())
            }, " × ")
          ]),
          v("div", cc, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: k.value <= I.value,
              onClick: V[4] || (V[4] = (C) => ke(-1))
            }, " ‹ ", 8, fc),
            N(Qe, null, {
              default: ue(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: M.value.month,
                  onChange: V[5] || (V[5] = (C) => ie(M.value.year, +C.target.value))
                }, [
                  (u(!0), m(q, null, oe(o.value, (C, w) => (u(), m("option", {
                    key: C,
                    value: w + 1,
                    disabled: w + 1 < (M.value.year === a(I.value).year ? a(I.value).month : 1) || w + 1 > (M.value.year === a(b.value).year ? a(b.value).month : 12)
                  }, f(C), 9, mc))), 128))
                ], 40, vc)
              ]),
              _: 1
            }),
            N(Qe, null, {
              default: ue(() => [
                v("select", {
                  "aria-label": "سال",
                  value: M.value.year,
                  onChange: V[6] || (V[6] = (C) => ie(+C.target.value, M.value.month))
                }, [
                  (u(!0), m(q, null, oe(O.value, (C) => (u(), m("option", {
                    key: C,
                    value: C
                  }, f(B(Al)(C)), 9, pc))), 128))
                ], 40, hc)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: j.value > b.value,
              onClick: V[7] || (V[7] = (C) => ke(1))
            }, " › ", 8, yc)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: X
          }, [
            (u(), m(q, null, oe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (C) => v("small", { key: C }, f(C), 1)), 64)),
            (u(!0), m(q, null, oe(B(wn)(k.value), (C) => (u(), m("span", {
              key: "pad" + C
            }))), 128)),
            (u(!0), m(q, null, oe(j.value - k.value, (C) => (u(), m("button", {
              type: "button",
              key: C,
              "aria-label": B(Al)(C) + " " + o.value[M.value.month - 1] + " " + B(Al)(M.value.year),
              tabindex: k.value + C - 1 === g.value ? 0 : -1,
              disabled: !L(k.value + C - 1),
              "aria-current": k.value + C - 1 === S.value ? "date" : void 0,
              "aria-pressed": k.value + C - 1 === U.value,
              onClick: (w) => ge(k.value + C - 1)
            }, f(B(Al)(C)), 9, gc))), 128))
          ], 32),
          v("div", bc, [
            v("button", {
              type: "button",
              disabled: !L(S.value),
              onClick: V[8] || (V[8] = (C) => ge(S.value))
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
      v("label", { for: B(l) }, f(e.label), 9, Cc),
      e.options ? (u(), ve(Qe, { key: 0 }, {
        default: ue(() => [
          be(v("select", dl(a.$attrs, {
            "aria-required": !!a.$attrs.required || a.$attrs.required === "",
            id: B(l),
            "onUpdate:modelValue": n[0] || (n[0] = (i) => t.value = i),
            "aria-describedby": B(l) + "-hint",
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
      })) : e.multiline ? be((u(), m("textarea", dl({ key: 1 }, a.$attrs, {
        "aria-required": !!a.$attrs.required || a.$attrs.required === "",
        id: B(l),
        "onUpdate:modelValue": n[1] || (n[1] = (i) => t.value = i),
        "aria-describedby": B(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, xc)), [
        [ze, t.value]
      ]) : be((u(), m("input", dl({ key: 2 }, a.$attrs, {
        "aria-required": !!a.$attrs.required || a.$attrs.required === "",
        id: B(l),
        "onUpdate:modelValue": n[2] || (n[2] = (i) => t.value = i),
        "aria-describedby": B(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Vc)), [
        [Io, t.value]
      ]),
      v("small", {
        id: B(l) + "-hint",
        class: it({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        K(f(e.error || e.help), 1),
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
    return (o, d) => a.value ? (u(), m("div", Tc, [
      a.value ? (u(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: je(s, ["prevent"])
      }, [
        (u(!0), m(q, null, oe(e.columns, (r) => (u(), m(q, {
          key: r.key
        }, [
          r.options ? (u(), ve(Wt, {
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
              N(za, {
                label: "از تاریخ",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              N(za, {
                label: "تا تاریخ",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (u(), m(q, { key: 1 }, [
              N(Ze, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              N(Ze, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (u(), ve(Ze, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", Ac, [
          N(at, { type: "submit" }, {
            default: ue(() => [...d[1] || (d[1] = [
              K("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          N(at, {
            variant: "ghost",
            onClick: d[0] || (d[0] = (r) => {
              n("apply", {}), a.value = !1;
            })
          }, {
            default: ue(() => [...d[2] || (d[2] = [
              K("پاک کردن همه", -1)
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
    const l = e, a = t;
    function n(Q, J) {
      var R;
      !Q.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((R = window.getSelection()) != null && R.toString()) && a("open", J);
    }
    const i = yt(e, "selected"), s = te(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = T(!1), d = fa(), r = T(1), c = T(l.sizes[0]), h = T(""), p = T({}), y = T([]), g = T(/* @__PURE__ */ new Set()), S = T(!1), I = T(!1), b = Ul({ rows: [], total: 0 }), U = T(!1), M = T(!1), k = T(0), j = te(() => l.loading || U.value), O = te(
      () => l.error || (M.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), L = (Q) => Q.toLocaleString(l.locale), F = (Q) => Q[l.rowKey], se = te(
      () => l.columns.filter((Q) => Q.filterable !== !1)
    ), ce = te((Q) => {
      const J = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? y.value : [],
        filters: s.value.filters ? { ...p.value } : {}
      };
      return Q && Q.search === J.search && Q.locale === J.locale && JSON.stringify(Q.sort) === JSON.stringify(J.sort) && JSON.stringify(Q.filters) === JSON.stringify(J.filters) ? Q : J;
    }), ge = te(() => s.value.pagination ? c.value : 0);
    Ke(
      [ce, ge],
      () => {
        r.value = 1, g.value.clear();
      },
      { flush: "sync" }
    ), Ke(
      () => l.sizes,
      (Q) => {
        Q.includes(c.value) || (c.value = Q[0]);
      }
    ), Ke(
      () => s.value.selection,
      () => i.value = []
    ), Ke(
      () => s.value.multiSort,
      (Q) => {
        Q || (y.value = y.value.slice(0, 1));
      }
    );
    const G = te(
      () => l.loadPage ? b.value.rows : zd(l.rows, l.columns, ce.value)
    ), H = te(
      () => l.loadPage ? b.value.total : G.value.length
    ), z = te(
      () => ge.value ? Math.max(1, Math.ceil(H.value / ge.value)) : 1
    );
    Ke([r], () => g.value.clear()), Ke(z, (Q) => {
      r.value > Q && (r.value = Q);
    });
    const ie = te(
      () => l.loadPage ? G.value : Wd(G.value, r.value, ge.value)
    );
    Ke(ie, (Q) => a("visible", Q), { immediate: !0 }), Ke(
      [() => l.loadPage, ce, r, ge, k],
      async ([Q, J, R, xe], ut, Re) => {
        if (U.value = !1, M.value = !1, !Q) return;
        const tt = new AbortController();
        Re(() => tt.abort()), U.value = !0;
        try {
          const E = await Q(
            {
              ...J,
              sort: JSON.parse(JSON.stringify(J.sort)),
              filters: JSON.parse(JSON.stringify(J.filters)),
              page: R,
              size: xe
            },
            tt.signal
          );
          if (tt.signal.aborted) return;
          if (!Array.isArray(E.rows) || !Number.isSafeInteger(E.total) || E.total < 0)
            throw Error("Invalid page");
          b.value = E, a("loaded", E.total);
        } catch (E) {
          tt.signal.aborted || (M.value = !0, a("load-error", E));
        } finally {
          tt.signal.aborted || (U.value = !1);
        }
      },
      { immediate: !0 }
    );
    function ke() {
      k.value++, a("retry");
    }
    const X = te(() => new Set(i.value)), $ = te(
      () => ie.value.filter((Q) => X.value.has(F(Q))).length
    );
    function V(Q) {
      const J = new Set(i.value);
      for (const R of ie.value)
        Q ? J.add(F(R)) : J.delete(F(R));
      i.value = [...J];
    }
    function C(Q, J) {
      const R = F(Q);
      i.value = s.value.selection === "single" ? [R] : J ? [...i.value, R] : i.value.filter((xe) => xe !== R);
    }
    function w(Q) {
      g.value.has(Q) ? g.value.delete(Q) : g.value.add(Q);
    }
    const Z = te(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), qe = T(!0);
    function We() {
      try {
        return Z.value ? JSON.parse(localStorage.getItem(Z.value)) : null;
      } catch {
        return qe.value = !1, null;
      }
    }
    const Ue = We();
    l.sizes.includes(Ue == null ? void 0 : Ue.size) && (c.value = Ue.size);
    const Pe = T(ka(l.columns, Ue));
    Ke(Z, () => {
      qe.value = !0;
      const Q = We();
      Pe.value = ka(l.columns, Q), c.value = l.sizes.includes(Q == null ? void 0 : Q.size) ? Q.size : l.sizes[0];
    }), Ke(
      () => l.columns,
      (Q) => Pe.value = ka(Q, Pe.value)
    );
    const He = T(!1);
    Ke(
      [Pe, c, He],
      ([Q, J, R]) => {
        if (Z.value && !R)
          try {
            localStorage.setItem(Z.value, JSON.stringify({ ...Q, size: J })), qe.value = !0;
          } catch {
            qe.value = !1;
          }
      },
      { deep: !0 }
    );
    const et = te(
      () => ["density", "hide", "reorder", "pin"].some((Q) => s.value[Q])
    ), he = te(() => new Map(l.columns.map((Q) => [Q.key, Q]))), Y = te(() => s.value.pin ? Pe.value.pin : null), le = te(() => (s.value.reorder ? Pe.value.order : [...he.value.keys()]).filter((J) => !s.value.hide || !Pe.value.hidden.includes(J)).map((J) => he.value.get(J)).sort((J, R) => +(R.key === Y.value) - +(J.key === Y.value))), x = te(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function A(Q, J) {
      const R = Pe.value.order;
      R.splice(Q + J, 0, ...R.splice(Q, 1));
    }
    function D(Q) {
      return s.value.resize ? Pe.value.widths[Q.key] : Q.width || 150;
    }
    function ae(Q, J) {
      Pe.value.widths[Q.key] = Math.max(100, Math.min(600, J));
    }
    function _(Q) {
      return getComputedStyle(Q).direction === "rtl";
    }
    function ee(Q, J) {
      const R = Q.currentTarget, xe = _(R) ? -1 : 1, ut = D(J), Re = Q.clientX;
      R.setPointerCapture(Q.pointerId), He.value = !0, R.onpointermove = (tt) => ae(J, ut + xe * (tt.clientX - Re)), R.onlostpointercapture = () => {
        R.onpointermove = null, He.value = !1;
      };
    }
    function de(Q) {
      return ce.value.sort.find((J) => J.key === Q.key);
    }
    function fe(Q, J) {
      y.value = Hd(
        y.value,
        Q.key,
        s.value.multiSort && (J.shiftKey || o.value)
      );
    }
    function re() {
      const Q = Kd(
        l.loadPage ? ie.value : G.value,
        le.value.filter((R) => R.exportable !== !1)
      ), J = document.createElement("a");
      J.href = URL.createObjectURL(
        new Blob([Q], { type: "text/csv;charset=utf-8" })
      ), J.download = l.title + ".csv", J.click(), setTimeout(() => URL.revokeObjectURL(J.href), 1e3);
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
    return (Q, J) => (u(), m("section", {
      ref_key: "host",
      ref: ne,
      class: it(["dt", { "dt-more": we.value }]),
      "data-view": Ae.value,
      "data-density": s.value.density ? Pe.value.density : "normal"
    }, [
      v("div", Rc, [
        v("h2", null, [
          K(f(e.title) + " ", 1),
          v("small", null, f(L(H.value)), 1)
        ]),
        e.views.length > 1 ? (u(), m("div", Mc, [
          (u(!0), m(q, null, oe(e.views, (R) => (u(), m("button", {
            type: "button",
            key: R,
            title: $e[R][0],
            "aria-label": $e[R][0],
            "aria-pressed": Ae.value === R,
            onClick: (xe) => ye.value = R
          }, [
            N(Be, {
              name: $e[R][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, f($e[R][0]), 1)
          ], 8, Nc))), 128))
        ])) : P("", !0),
        $t(Q.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || et.value || s.value.csv || s.value.multiSort && s.value.sort ? (u(), m("div", jc, [
        s.value.search ? (u(), ve(Xd, {
          key: 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": J[0] || (J[0] = (R) => h.value = R),
          label: "جست‌وجو در " + e.title
        }, {
          default: ue(() => [
            N(Be, {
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
          "aria-expanded": I.value,
          onClick: J[1] || (J[1] = (R) => {
            I.value = !I.value, S.value = !1, we.value = !1;
          })
        }, {
          default: ue(() => [
            N(Be, {
              name: "funnel",
              size: 16
            }),
            J[19] || (J[19] = K("فیلتر ", -1)),
            Object.keys(p.value).length ? (u(), m("span", Dc, f(L(Object.keys(p.value).length)), 1)) : P("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : P("", !0),
        et.value || s.value.csv || s.value.sort && s.value.multiSort ? (u(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": we.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: J[2] || (J[2] = (R) => {
            we.value = !we.value, S.value = !1, I.value = !1;
          })
        }, [
          N(Be, { name: "ellipsis" })
        ], 8, qc)) : P("", !0),
        s.value.sort && s.value.multiSort ? be((u(), ve(at, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: J[3] || (J[3] = (R) => o.value = !o.value)
        }, {
          default: ue(() => [
            N(Be, {
              name: "list-filter",
              size: 16
            }),
            J[20] || (J[20] = K("چندستونی", -1))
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
          "aria-expanded": S.value,
          onClick: J[4] || (J[4] = (R) => {
            S.value = !S.value, I.value = !1;
          })
        }, {
          default: ue(() => [
            N(Be, {
              name: "sliders-horizontal",
              size: 16
            }),
            J[21] || (J[21] = K("نمایش", -1))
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
          disabled: j.value || !!O.value || !ie.value.length,
          onClick: re
        }, {
          default: ue(() => [
            N(Be, {
              name: "download",
              size: 16
            }),
            K(f(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [$l, we.value]
        ]) : P("", !0)
      ])) : P("", !0),
      s.value.filters ? (u(), ve(Ec, {
        key: 1,
        modelValue: I.value,
        "onUpdate:modelValue": J[5] || (J[5] = (R) => I.value = R),
        columns: se.value,
        filters: p.value,
        onApply: J[6] || (J[6] = (R) => p.value = R)
      }, null, 8, ["modelValue", "columns", "filters"])) : P("", !0),
      S.value ? (u(), m("div", Lc, [
        v("div", Fc, [
          s.value.density ? (u(), m("label", Bc, [
            J[23] || (J[23] = K("تراکم ردیف‌ها ", -1)),
            N(Qe, null, {
              default: ue(() => [
                be(v("select", {
                  "onUpdate:modelValue": J[7] || (J[7] = (R) => Pe.value.density = R)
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
          ])) : P("", !0),
          s.value.pin ? (u(), m("p", zc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : P("", !0),
          (u(!0), m(q, null, oe(Pe.value.order, (R, xe) => {
            var ut, Re;
            return u(), m("div", {
              class: "dt-config",
              key: R
            }, [
              v("label", null, [
                s.value.hide ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !Pe.value.hidden.includes(R),
                  disabled: le.value.length === 1 && le.value[0].key === R,
                  onChange: (tt) => Pe.value.hidden = tt.target.checked ? Pe.value.hidden.filter((E) => E !== R) : [...Pe.value.hidden, R]
                }, null, 40, Wc)) : P("", !0),
                K(f((ut = he.value.get(R)) == null ? void 0 : ut.label), 1)
              ]),
              s.value.pin ? (u(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": Pe.value.pin === R,
                "aria-label": "ثابت کردن " + ((Re = he.value.get(R)) == null ? void 0 : Re.label),
                onClick: (tt) => Pe.value.pin = Pe.value.pin === R ? null : R
              }, f(Pe.value.pin === R ? "آزاد" : "ثابت"), 9, Hc)) : P("", !0),
              s.value.reorder ? (u(), m(q, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: xe === 0,
                  "aria-label": "بالا " + R,
                  onClick: (tt) => A(xe, -1)
                }, " ↑", 8, Kc),
                v("button", {
                  type: "button",
                  disabled: xe === Pe.value.order.length - 1,
                  "aria-label": "پایین " + R,
                  onClick: (tt) => A(xe, 1)
                }, " ↓ ", 8, Jc)
              ], 64)) : P("", !0)
            ]);
          }), 128)),
          qe.value ? P("", !0) : (u(), m("p", Gc, "ذخیرهٔ محلی در دسترس نیست.")),
          N(at, {
            variant: "outline",
            onClick: J[8] || (J[8] = (R) => {
              Pe.value = B(ka)(l.columns), c.value = e.sizes[0];
            })
          }, {
            default: ue(() => [...J[24] || (J[24] = [
              K("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          N(at, {
            onClick: J[9] || (J[9] = (R) => S.value = !1)
          }, {
            default: ue(() => [...J[25] || (J[25] = [
              K("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : P("", !0),
      Object.keys(ce.value.filters).length ? (u(), m("div", Xc, [
        (u(!0), m(q, null, oe(Object.keys(ce.value.filters), (R) => {
          var xe;
          return u(), m("button", {
            type: "button",
            class: "pill",
            key: R,
            onClick: (ut) => delete p.value[R]
          }, f((xe = he.value.get(R)) == null ? void 0 : xe.label) + " × ", 9, Yc);
        }), 128))
      ])) : P("", !0),
      i.value.length && s.value.selection ? (u(), m("div", Qc, [
        v("strong", null, f(L(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !j.value && !O.value ? $t(Q.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : P("", !0),
        v("button", {
          type: "button",
          onClick: J[10] || (J[10] = (R) => i.value = [])
        }, "لغو انتخاب")
      ])) : P("", !0),
      Ae.value !== "table" ? (u(), m("div", Zc, [
        s.value.selection === "multiple" ? (u(), m("label", _c, [
          v("input", {
            type: "checkbox",
            disabled: j.value || !!O.value || !ie.value.length,
            checked: !!ie.value.length && $.value === ie.value.length,
            indeterminate: $.value > 0 && $.value < ie.value.length,
            onChange: J[11] || (J[11] = (R) => V(R.target.checked))
          }, null, 40, ef),
          J[26] || (J[26] = K(" انتخاب صفحه", -1))
        ])) : P("", !0),
        s.value.sort ? (u(), ve(Qe, { key: 1 }, {
          default: ue(() => [
            be(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": J[12] || (J[12] = (R) => st.value = R),
              onChange: J[13] || (J[13] = (R) => {
                st.value ? fe(he.value.get(st.value), R) : y.value = [], st.value = "";
              })
            }, [
              J[27] || (J[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (u(!0), m(q, null, oe(le.value.filter((R) => R.sortable !== !1), (R) => (u(), m("option", {
                key: R.key,
                value: R.key
              }, f(R.label) + " " + f(de(R) ? de(R).desc ? "↓" : "↑" : ""), 9, tf))), 128))
            ], 544), [
              [nt, st.value]
            ])
          ]),
          _: 1
        })) : P("", !0),
        (u(!0), m(q, null, oe(ce.value.sort, (R) => (u(), m("button", {
          key: R.key,
          type: "button",
          class: "pill",
          onClick: (xe) => fe(he.value.get(R.key), xe)
        }, f(he.value.get(R.key).label) + " " + f(R.desc ? "↓" : "↑"), 9, lf))), 128)),
        ce.value.sort.length ? (u(), m("button", {
          key: 2,
          type: "button",
          onClick: J[14] || (J[14] = (R) => y.value = [])
        }, " پاک کردن ترتیب ")) : P("", !0)
      ])) : P("", !0),
      Ae.value !== "table" && !j.value && !O.value && ie.value.length ? (u(), m("div", af, [
        (u(!0), m(q, null, oe(ie.value, (R) => (u(), m("article", {
          onClick: (xe) => n(xe, R),
          key: F(R),
          class: it({ "dt-chosen": X.value.has(F(R)) })
        }, [
          v("div", sf, [
            s.value.selection ? (u(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: B(d),
              "aria-label": "انتخاب " + F(R),
              checked: X.value.has(F(R)),
              onChange: (xe) => C(R, xe.target.checked)
            }, null, 40, of)) : P("", !0),
            Ee.value ? (u(), ve(Zi, {
              key: 1,
              src: R[e.imageKey],
              alt: R[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : P("", !0),
            v("div", uf, [
              $t(Q.$slots, "heading", { row: R }, () => [
                v("bdi", null, f(R[le.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? $t(Q.$slots, "actions", {
              key: 2,
              row: R
            }) : P("", !0)
          ]),
          v("dl", null, [
            (u(!0), m(q, null, oe(le.value.slice(1), (xe) => (u(), m("div", {
              key: xe.key
            }, [
              v("dt", null, f(xe.label), 1),
              v("dd", null, [
                $t(Q.$slots, "cell-" + xe.key, {
                  row: R,
                  value: R[xe.key]
                }, () => [
                  v("bdi", null, f(xe.format ? xe.format(R[xe.key]) : R[xe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": g.value.has(F(R)),
            onClick: (xe) => w(F(R))
          }, [
            K(f(g.value.has(F(R)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(Be, {
              name: "chevron-down",
              size: 15
            })
          ], 8, rf)) : P("", !0),
          s.value.details && g.value.has(F(R)) ? (u(), m("div", df, [
            $t(Q.$slots, "details", { row: R })
          ])) : P("", !0)
        ], 10, nf))), 128))
      ])) : P("", !0),
      Ae.value === "table" ? (u(), m("div", {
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
            width: le.value.reduce((R, xe) => R + D(xe), x.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            s.value.selection ? (u(), m("col", vf)) : P("", !0),
            s.value.details ? (u(), m("col", mf)) : P("", !0),
            (u(!0), m(q, null, oe(le.value, (R) => (u(), m("col", {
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
                  disabled: j.value || !!O.value || !ie.value.length,
                  checked: !!ie.value.length && $.value === ie.value.length,
                  indeterminate: $.value > 0 && $.value < ie.value.length,
                  onChange: J[15] || (J[15] = (R) => V(R.target.checked))
                }, null, 40, pf)) : (u(), m("span", yf, "انتخاب"))
              ])) : P("", !0),
              s.value.details ? (u(), m("th", gf, [...J[28] || (J[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : P("", !0),
              (u(!0), m(q, null, oe(le.value, (R) => {
                var xe;
                return u(), m("th", {
                  key: R.key,
                  scope: "col",
                  class: it({ "dt-pin": Y.value === R.key }),
                  "aria-sort": de(R) && ((xe = ce.value.sort[0]) == null ? void 0 : xe.key) === R.key ? de(R).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && R.sortable !== !1 ? (u(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (ut) => fe(R, ut),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : R.label
                  }, [
                    K(f(R.label) + " ", 1),
                    v("span", null, f(de(R) ? de(R).desc ? "↓" : "↑" : "") + f(de(R) && y.value.length > 1 ? L(y.value.indexOf(de(R)) + 1) : ""), 1)
                  ], 8, kf)) : (u(), m(q, { key: 1 }, [
                    K(f(R.label), 1)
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
                    onPointerdown: je((ut) => ee(ut, R), ["prevent"]),
                    onKeydown: [
                      nl(je((ut) => ae(R, D(R) + (_(ut.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      nl(je((ut) => ae(R, D(R) + (_(ut.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, wf)) : P("", !0)
                ], 10, bf);
              }), 128)),
              s.value.actions ? (u(), m("th", Cf, [...J[29] || (J[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : P("", !0)
            ])
          ]),
          !j.value && !O.value ? (u(), m("tbody", $f, [
            (u(!0), m(q, null, oe(ie.value, (R) => (u(), m(q, {
              key: F(R)
            }, [
              v("tr", {
                onClick: (xe) => n(xe, R),
                class: it({ "dt-chosen": X.value.has(F(R)) })
              }, [
                s.value.selection ? (u(), m("td", xf, [
                  v("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: B(d),
                    "aria-label": "انتخاب " + F(R),
                    checked: X.value.has(F(R)),
                    onChange: (xe) => C(R, xe.target.checked)
                  }, null, 40, Vf)
                ])) : P("", !0),
                s.value.details ? (u(), m("td", If, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + F(R),
                    "aria-expanded": g.value.has(F(R)),
                    onClick: (xe) => w(F(R))
                  }, [
                    N(Be, {
                      name: g.value.has(F(R)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Pf)
                ])) : P("", !0),
                (u(!0), m(q, null, oe(le.value, (xe) => (u(), m("td", {
                  key: xe.key,
                  class: it({ "dt-pin": Y.value === xe.key })
                }, [
                  Ee.value && xe.key === le.value[0].key ? (u(), ve(Zi, {
                    key: 0,
                    src: R[e.imageKey],
                    alt: R[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : P("", !0),
                  $t(Q.$slots, "cell-" + xe.key, {
                    row: R,
                    value: R[xe.key]
                  }, () => [
                    v("bdi", null, f(xe.format ? xe.format(R[xe.key]) : R[xe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (u(), m("td", Tf, [
                  v("div", Uf, [
                    $t(Q.$slots, "actions", { row: R })
                  ])
                ])) : P("", !0)
              ], 10, Sf),
              s.value.details && g.value.has(F(R)) ? (u(), m("tr", Af, [
                v("td", {
                  colspan: le.value.length + x.value
                }, [
                  $t(Q.$slots, "details", { row: R })
                ], 8, Ef)
              ])) : P("", !0)
            ], 64))), 128))
          ])) : P("", !0)
        ], 14, ff)
      ], 8, cf)) : P("", !0),
      j.value ? (u(), m("div", Of, [
        N(B(jn), { skeleton: "" }),
        N(B(jn))
      ])) : O.value ? (u(), m("div", Rf, [
        N(B(xl), { tone: "danger" }, {
          default: ue(() => [
            K(f(O.value), 1)
          ]),
          _: 1
        }),
        N(at, {
          size: "sm",
          onClick: ke
        }, {
          default: ue(() => [...J[30] || (J[30] = [
            K("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : ie.value.length ? P("", !0) : (u(), m("div", Mf, [
        N(B(ci), { title: "نتیجه‌ای پیدا نشد" }, {
          default: ue(() => [
            h.value || Object.keys(ce.value.filters).length ? (u(), ve(at, {
              key: 0,
              variant: "soft",
              onClick: J[16] || (J[16] = (R) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: ue(() => [...J[31] || (J[31] = [
                K("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : P("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (u(), m("div", Nf, [
        s.value.size ? (u(), m("label", jf, [
          J[32] || (J[32] = K("ردیف ", -1)),
          N(Qe, null, {
            default: ue(() => [
              be(v("select", {
                "onUpdate:modelValue": J[17] || (J[17] = (R) => c.value = R),
                "aria-label": "تعداد ردیف"
              }, [
                (u(!0), m(q, null, oe(e.sizes, (R) => (u(), m("option", {
                  key: R,
                  value: R
                }, f(L(R)), 9, Df))), 128))
              ], 512), [
                [nt, c.value]
              ])
            ]),
            _: 1
          })
        ])) : P("", !0),
        v("span", qf, f(L(H.value ? (r.value - 1) * c.value + 1 : 0)) + " تا " + f(L(Math.min(r.value * c.value, H.value))) + " از " + f(L(H.value)), 1),
        z.value > 1 ? (u(), ve(B(ma), {
          key: 1,
          total: z.value,
          modelValue: r.value,
          "onUpdate:modelValue": J[18] || (J[18] = (R) => r.value = R),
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
      heading: ue(({ row: s }) => [
        v("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, f(s.name), 9, Lf)
      ]),
      "cell-name": ue(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, f(s.name), 9, Ff)
      ]),
      "cell-pages": ue(({ row: s }) => [
        s.controls.length > 1 ? (u(), ve(Wt, {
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
      "cell-docs": ue(({ row: s }) => [
        (u(!0), m(q, null, oe(s.references, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, Wf))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function Wa(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (l) {
      const a = (l == null ? void 0 : l.status) ?? l;
      if (t >= 2 || !(l instanceof TypeError) && ![408, 502, 503, 504].includes(a)) throw l;
      await new Promise((n) => setTimeout(n, 500 * 2 ** t));
    }
}
async function hl(e, t) {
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
  const n = a + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await hl(n);
  return i && Date.now() - i.at > 864e5 ? (await hl(n, null), { key: n }) : { key: n, pending: i };
}
async function Kf(e, t, l) {
  const a = { file: t, params: l, at: Date.now(), id: crypto.randomUUID() };
  return await hl(e, a), a;
}
async function Ha(e, t, l, a, n = !1) {
  const { file: i, params: s, id: o } = t, d = (h, p = 0, y) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(p) }), "POST", y);
  if (n) {
    await d("cancel"), e && await hl(e, null);
    return;
  }
  let { offset: r } = await Wa(() => d("status"));
  for (a(r); r < i.size; ) {
    const h = i.slice(r, r + 1048576), p = await Wa(() => d("append", r, h));
    if (p.offset !== r + h.size) throw Error();
    r = p.offset, a(r);
  }
  const c = await d("finish");
  return e && await hl(e, null), c;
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
    const s = new URLSearchParams({ id: t, name: n.name }), d = "media:" + (await Wa(() => Je(e + "/tickets/upload?" + s, "post", n))).id;
    ts.set(n, { ticket: t, key: d }), a.push(d);
  }
  return a;
}
function Ao(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const qn = /* @__PURE__ */ new WeakMap(), Eo = (e) => (t, l, a) => Je(e + "/tickets/upload" + t, l, a ? new File([a], "chunk") : void 0);
async function Gf(e) {
  const { key: t, pending: l } = await fi(!1, e);
  if (l) {
    for (const a of l.jobs) qn.set(a.file, a);
    return { key: t, ...l };
  }
}
async function ls(e, t) {
  await hl(t.key, null), await Promise.allSettled(t.jobs.filter((l) => !l.asset).map((l) => Ha(null, l, Eo(e), () => {
  }, !0)));
}
async function Xf(e, t, l, a, n) {
  const { key: i } = await fi(!1, t), s = l.map((c) => {
    const h = qn.get(c);
    if ((h == null ? void 0 : h.params.id) === t) return h;
    const p = { file: c, params: { id: t, name: c.name }, id: crypto.randomUUID() };
    return qn.set(c, p), p;
  }), o = () => hl(i, { at: Date.now(), jobs: s, text: a });
  await o();
  const d = s.reduce((c, h) => c + h.file.size, 0);
  let r = 0;
  for (const c of s) {
    if (!c.asset) {
      const h = await Ha(null, c, Eo(e), (p) => n(r + p, d));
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
    const t = yt(e, "modelValue"), l = T(""), a = T(""), n = T("");
    return Ke([l, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const s = i.trim().replace(/[۰-۹٠-٩]/g, (o) => o.charCodeAt(0) & 15);
      t.value.phoneNumber !== s && (t.value.phoneNumber = s, t.value.userId = "", a.value = n.value = "");
    }), Ke(l, (i, s, o) => {
      const d = t.value.phoneNumber;
      let r = !1;
      const c = setTimeout(async () => {
        if (/^09\d{9}$/.test(d))
          try {
            const h = await Je("/v1/api/Customer/ByPhone/" + d);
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
    }), (i, s) => (u(), m("div", Yf, [
      v("p", null, f(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      v("div", Qf, [
        N(Ze, {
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
        N(Ze, {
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
    const t = e, l = yt(e, "modelValue"), a = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), n = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = T([]), o = T(!1), d = T(!1), r = T(1), c = T(1), h = T("");
    let p, y = 0;
    function g(b) {
      var M, k, j, O, L;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const F = t.kind === "Address" ? [b.title, (M = b.city) == null ? void 0 : M.name, b.address] : t.kind === "Phone" ? [b.title, b.number] : [(k = b.item) == null ? void 0 : k.title, (j = b.item) == null ? void 0 : j.code, (O = b.saleType) == null ? void 0 : O.title, b.fee, (L = b.currency) == null ? void 0 : L.title];
        return { value: b.id, label: F.filter((se) => se != null && se !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const F = new Date(b.date || b.createdAt), se = Number.isNaN(F.valueOf()) ? "" : F.toLocaleDateString(t.t("fa-IR", "en")), ce = Number(b.amount ?? b.netPrice ?? b.totalAmount), ge = b.number || b.providerTrackingCode || b.providerPaymentId || String(b.id).slice(-8);
        return { value: b.id, label: [ge, b.provider, se, Number.isFinite(ce) ? ce.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const U = i ? b.displayName || b.name : a ? [b.firstName, b.lastName, b.companyName].filter(Boolean).join(" ") : b.title || b.name;
      return { value: b.id, label: [U, b.code, a && (b.phoneNumber || b.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: b.barcode || "" };
    }
    function S(b = "", U = 1) {
      h.value = b, b = b.trim().replace(/[۰-۹٠-٩]/g, (j) => j.charCodeAt(0) & 15), clearTimeout(p);
      const M = ++y, k = l.value;
      p = setTimeout(async () => {
        d.value = !0;
        try {
          const j = !b || !a && t.kind !== "Item" ? [""] : a ? /^\d/.test(b) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], O = await Promise.all(j.map((se) => Je(n + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + U + (se ? "&" + se + "=" + encodeURIComponent(b) : "")))), L = new Map(O.flatMap((se) => se.items || []).map((se) => [se.id, g(se)])), F = Math.max(1, ...O.map((se) => Math.ceil(se.totalCount / (se.pageSize || 100)) || 1));
          if (k && !L.has(k)) {
            const se = s.value.find((ce) => ce.value === k);
            L.set(k, se || (i ? { value: k, label: t.t("انتخاب قبلی", "Previous selection") } : g(await Je(n + "/" + encodeURIComponent(k)))));
          }
          M === y && (r.value = U, c.value = F, s.value = [...L.values()], o.value = !1);
        } catch {
          M === y && (o.value = !0);
        } finally {
          M === y && (d.value = !1);
        }
      }, b ? 260 : 0);
    }
    function I(b) {
      (a || t.kind === "Item") && S(b);
    }
    return Ke(l, () => {
      (!s.value.length || l.value && !s.value.some((b) => b.value === l.value)) && S();
    }, { immediate: !0 }), Gt(() => {
      clearTimeout(p), y++;
    }), (b, U) => o.value ? (u(), m("label", lv, [
      K(f(e.label), 1),
      be(v("input", {
        "onUpdate:modelValue": U[2] || (U[2] = (M) => l.value = M),
        required: e.required,
        dir: "ltr"
      }, null, 8, av), [
        [ze, l.value]
      ]),
      v("small", null, f(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (u(), m("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      N(Wt, {
        modelValue: l.value,
        "onUpdate:modelValue": U[0] || (U[0] = (M) => l.value = M),
        label: e.label,
        options: s.value,
        loading: d.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: B(a) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: I
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      c.value > 1 ? (u(), ve(B(ma), {
        key: 0,
        "model-value": r.value,
        total: c.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": U[1] || (U[1] = (M) => S(h.value, M))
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
    return Ke(() => t.customer, async (s, o, d) => {
      let r = !1;
      if (d(() => {
        r = !0;
      }), o && o !== s && (l.value = ""), a.value = [], i.value = n.value = !1, !!s) {
        n.value = !0;
        try {
          const c = await Je("/v1/api/Customer/" + encodeURIComponent(s));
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
      N(Wt, {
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
    const a = ["quantity", "fee", "discount", "tax", "duty", "addition"], n = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (r) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(r), s = (r) => Number(r.toFixed(6)), o = te(() => t.value.items.some((r) => r.netPrice < 0 || !Number.isSafeInteger(Math.trunc(r.price)) || !Number.isSafeInteger(Math.trunc(r.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return Ke(() => t.value.items, (r) => {
      for (const c of r)
        c.price = s((c.quantity || 0) * (c.fee || 0)), c.netPrice = s(c.price - (c.discount || 0) + (c.tax || 0) + (c.duty || 0) + (c.addition || 0));
      for (const c of n) t.value[c] = s(r.reduce((h, p) => h + (p[c] || 0), 0));
    }, { deep: !0, immediate: !0 }), (r, c) => (u(), m("div", iv, [
      v("div", sv, [
        (u(), m(q, null, oe([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, p]) => N(Ta, {
          key: h,
          kind: p,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : B(At)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (y) => t.value[h] = y
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        N(Oo, {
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
        N(Ta, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: h.itemId,
          "onUpdate:modelValue": (y) => h.itemId = y
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (u(), m(q, null, oe(a, (y) => v("label", { key: y }, [
          K(f(B(At)(y, e.t)), 1),
          be(v("input", {
            type: "number",
            step: "0.000001",
            min: y === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(y),
            name: y,
            "onUpdate:modelValue": (g) => h[y] = g
          }, null, 8, ov), [
            [
              ze,
              h[y],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        v("details", uv, [
          v("summary", null, f(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          v("div", rv, [
            N(Ta, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: h.stockId,
              "onUpdate:modelValue": (y) => h.stockId = y
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            v("label", null, [
              K(f(B(At)("tracingId", e.t)), 1),
              be(v("input", {
                "onUpdate:modelValue": (y) => h.tracingId = y
              }, null, 8, dv), [
                [ze, h.tracingId]
              ])
            ]),
            v("label", null, [
              K(f(B(At)("secondaryQuantity", e.t)), 1),
              be(v("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (y) => h.secondaryQuantity = y
              }, null, 8, cv), [
                [
                  ze,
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
          onClick: (y) => t.value.items.splice(p, 1)
        }, f(e.t("حذف ردیف", "Remove line")), 9, fv)) : P("", !0)
      ]))), 128)),
      v("button", {
        type: "button",
        class: "link",
        onClick: c[1] || (c[1] = (h) => t.value.items.push(l()))
      }, f(e.t("افزودن ردیف", "Add line")), 1),
      v("div", vv, [
        (u(), m(q, null, oe(n, (h) => v("span", { key: h }, f(B(At)(h, e.t)) + " · " + f(i(t.value[h])), 1)), 64))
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
    const t = e, l = t.t("fa-IR", "en"), a = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), n = (O) => O == null ? "—" : a.format(O), i = (O) => O && !isNaN(Date.parse(O)) ? new Date(O).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = T(), d = T(), r = T(!1), c = T({}), h = te(() => t.module === "payment"), p = te(() => t.module === "invoice"), y = te(() => h.value ? t.t("گزارش پرداخت", "Payment report") : p.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), g = te(() => {
      var O, L;
      return (L = (O = o.value) == null ? void 0 : O.addresses) == null ? void 0 : L.find((F) => F.id === t.record.addressId);
    }), S = te(() => {
      var O, L, F;
      return [(O = o.value) == null ? void 0 : O.companyName, (L = o.value) == null ? void 0 : L.firstName, (F = o.value) == null ? void 0 : F.lastName].filter(Boolean).join(" ");
    }), I = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], b = te(() => I.filter(([O]) => {
      var L;
      return !["tax", "addition", "duty", "discount"].includes(O) || ((L = t.record.items) == null ? void 0 : L.some((F) => Number(F[O])));
    })), U = te(() => I.slice(2).filter(([O]) => t.record[O] != null && (O === "price" || O === "netPrice" || Number(t.record[O])))), M = te(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : p.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    Ke(() => t.record, async (O, L, F) => {
      let se = !1;
      F(() => se = !0), r.value = !0, o.value = d.value = null, c.value = {};
      const ce = (z, ie, ke) => ke && s.has(z) ? Je("/v1/api/" + ie + "/" + encodeURIComponent(ke)).catch(() => null) : null, [ge, G] = await Promise.all([ce("customers", "Customer", O.customerId), ce("inventory", "Currency", O.currencyId)]);
      if (se) return;
      o.value = ge, d.value = G;
      const H = [...new Set((O.items || []).filter((z) => !z.itemTitle && z.itemId).map((z) => z.itemId))];
      for (; H.length && !se; )
        await Promise.all(H.splice(0, 4).map(async (z) => {
          const ie = await ce("inventory", "Item", z);
          se || (c.value[z] = ie);
        }));
      se || (r.value = !1);
    }, { immediate: !0 });
    function k(O) {
      var F;
      const L = O.productCode || ((F = c.value[O.itemId]) == null ? void 0 : F.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(L) ? "" : L;
    }
    function j() {
      window.print();
    }
    return (O, L) => {
      var F, se, ce, ge, G;
      return u(), m("div", pv, [
        v("div", yv, [
          v("strong", null, [
            K(f(y.value) + " ", 1),
            e.record.number != null ? (u(), m("bdi", gv, "#" + f(n(e.record.number)), 1)) : P("", !0)
          ]),
          v("span", null, f(i(e.record.date || e.record.createdAt)), 1),
          v("b", null, f(M.value), 1),
          v("button", {
            type: "button",
            disabled: r.value,
            onClick: j
          }, f(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, bv)
        ]),
        h.value ? (u(), m(q, { key: 0 }, [
          v("p", null, f(e.t("درگاه", "Provider")) + " · " + f(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          v("p", null, [
            K(f(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            v("bdi", null, f(e.record.providerTrackingCode || "—"), 1)
          ]),
          v("strong", null, f(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + f(n(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (u(), m("p", kv, f(e.record.lastOrchestrationError), 1)) : P("", !0)
        ], 64)) : (u(), m(q, { key: 1 }, [
          v("div", wv, [
            v("p", null, [
              K(f(e.t("خریدار", "Buyer")) + " · " + f(S.value || "—") + " ", 1),
              v("bdi", null, f((F = o.value) == null ? void 0 : F.phone), 1)
            ]),
            g.value ? (u(), m("p", Cv, [
              K(f((se = g.value.city) == null ? void 0 : se.name) + " " + f(g.value.address) + " ", 1),
              v("bdi", null, f(g.value.postalCode), 1)
            ])) : P("", !0),
            v("p", null, [
              K(f(e.t("واحد پول", "Currency")) + " · " + f(((ce = d.value) == null ? void 0 : ce.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (u(), m("span", $v, " · " + f(e.t("نرخ", "Rate")) + " " + f(n(e.record.rate)), 1)) : P("", !0)
            ])
          ]),
          v("table", null, [
            v("thead", null, [
              v("tr", null, [
                v("th", null, f(e.t("شرح کالا", "Item")), 1),
                (u(!0), m(q, null, oe(b.value, ([H, z, ie]) => (u(), m("th", { key: H }, f(e.t(z, ie)), 1))), 128))
              ])
            ]),
            v("tbody", null, [
              (u(!0), m(q, null, oe(e.record.items, (H, z) => {
                var ie;
                return u(), m("tr", { key: z }, [
                  v("th", Sv, [
                    K(f(n(z + 1)) + " · " + f(H.itemTitle || ((ie = c.value[H.itemId]) == null ? void 0 : ie.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    k(H) ? (u(), m("small", xv, f(k(H)), 1)) : P("", !0),
                    H.secondaryQuantity != null ? (u(), m("small", Vv, f(e.t("تعداد دوم", "Secondary quantity")) + " " + f(n(H.secondaryQuantity)), 1)) : P("", !0)
                  ]),
                  (u(!0), m(q, null, oe(b.value, ([ke, X, $]) => (u(), m("td", {
                    key: ke,
                    "data-label": e.t(X, $)
                  }, f(n(H[ke])), 9, Iv))), 128))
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
              (u(!0), m(q, null, oe(U.value, ([H, z, ie]) => (u(), m("div", { key: H }, [
                v("dt", null, f(e.t(z, ie)), 1),
                v("dd", null, f(n(e.record[H])), 1)
              ]))), 128))
            ])
          ]),
          v("div", Ov, [
            K(f(e.t("امضای فروشنده", "Seller signature")) + " ", 1),
            v("span", null, f(e.t("امضای خریدار", "Buyer signature")), 1)
          ])
        ], 64))
      ]);
    };
  }
}, Mv = { key: 0 }, Nv = { key: 1 }, jv = {
  key: 0,
  class: "record-group"
}, Dv = { key: 2 }, qv = { key: 3 }, Ln = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const a = Qs("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (u(), m("span", Mv, f("—"))) : Array.isArray(e.value) ? (u(), m("ol", Nv, [
        (u(!0), m(q, null, oe(e.value, (n, i) => (u(), m("li", { key: i }, [
          n && typeof n == "object" ? (u(), m("details", jv, [
            v("summary", null, f(n.title || n.name || n.subject || n.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            N(a, {
              value: n,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (u(), ve(a, {
            key: 1,
            value: n,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (u(), m("dl", Dv, [
        (u(!0), m(q, null, oe(e.value, (n, i) => (u(), m(q, { key: i }, [
          v("dt", null, f(B(At)(i, e.t)), 1),
          v("dd", null, [
            N(a, {
              value: n,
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
      (u(!0), m(q, null, oe(l.value, (i) => (u(), m("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        v("summary", null, f(i.name), 1),
        N(Ln, {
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
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", d), r.unmount(), n.remove(), a instanceof HTMLElement && a.focus(), i(c));
    }
    const d = () => o(!1), r = ra({ render: () => pe(Kt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": d,
      class: "confirm-action"
    }, () => [pe("p", { dir: "auto" }, e), pe("div", { class: "confirm-buttons" }, [
      pe(at, { variant: "outline", onClick: d }, () => l ? "انصراف" : "Cancel"),
      pe(at, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", d), r.mount(n);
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
    const l = e, a = yt(e, "modelValue"), n = yt(e, "files"), i = t, s = T(), o = T("");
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
        onSubmit: c[3] || (c[3] = je((p) => i("send"), ["prevent"]))
      }, [
        o.value ? (u(), m("p", zv, f(o.value), 1)) : P("", !0),
        (h = n.value) != null && h.length ? (u(), m("div", Wv, [
          (u(!0), m(q, null, oe(n.value, (p, y) => (u(), m("button", {
            type: "button",
            disabled: e.busy,
            key: y,
            "aria-label": e.t("حذف ", "Remove ") + p.name,
            onClick: (g) => {
              n.value = n.value.filter((S, I) => y !== I), o.value = "";
            }
          }, [
            v("bdi", null, f(p.name), 1),
            N(Be, {
              name: "x",
              size: 15
            })
          ], 8, Hv))), 128))
        ])) : P("", !0),
        v("div", Kv, [
          v("button", {
            class: "send-message",
            disabled: e.busy || !a.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            N(Be, { name: "send" })
          ], 8, Jv),
          be(v("textarea", {
            "onUpdate:modelValue": c[0] || (c[0] = (p) => a.value = p),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: c[1] || (c[1] = nl(je((p) => !e.busy && a.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, Gv), [
            [ze, a.value]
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
            N(Be, { name: "paperclip" })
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
    const t = e, l = T([]), a = T(), n = T(""), i = T(), s = T(""), o = T(!1), d = T(!1), r = T(!1), c = T(), h = T();
    let p;
    const y = T(), g = T();
    function S() {
      p = y.value, n.value = y.value.text, i.value = y.value.jobs.map((V) => V.file), y.value = void 0;
    }
    async function I() {
      o.value = !0;
      try {
        await ls(t.base, y.value), y.value = void 0;
      } catch (V) {
        j(V);
      } finally {
        o.value = !1;
      }
    }
    const b = document.documentElement.lang === "fa", U = (V) => b && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[V] || V, M = (V) => new Date(V).toLocaleString(b ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), k = (V, C) => t.base + "/tickets/" + V + (C ? "?id=" + encodeURIComponent(C) : ""), j = (V) => s.value = V.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let O = 1, L, F = 0, se;
    Ke(() => t.initial, (V) => {
      l.value = [...(V == null ? void 0 : V.items) || []], O = 1, r.value = l.value.length < ((V == null ? void 0 : V.totalCount) || 0);
    }, { immediate: !0 });
    async function ce() {
      if (!(!r.value || d.value)) {
        d.value = !0;
        try {
          const V = await Je(k("search") + "?preview=1&pageNumber=" + (O + 1) + "&pageSize=20"), C = new Set(l.value.map((w) => w.id));
          l.value.push(...V.items.filter((w) => !C.has(w.id))), r.value = ++O * 20 < V.totalCount;
        } catch (V) {
          j(V);
        } finally {
          d.value = !1;
        }
      }
    }
    async function ge(V, C = !1) {
      var Z, qe, We, Ue, Pe, He, et, he;
      if (!C && ((Z = a.value) == null ? void 0 : Z.ticket.id) === V.id || !C && (n.value || (qe = i.value) != null && qe.length) && !await Jt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const w = ++F;
      try {
        const Y = await Je(k("find", V.id) + "&view=chat");
        if (w !== F) return;
        const le = !C || ((Ue = (We = a.value) == null ? void 0 : We.messages) == null ? void 0 : Ue.length) !== ((Pe = Y.messages) == null ? void 0 : Pe.length);
        if (a.value = Y, Object.assign(V, Y.ticket, { lastText: (et = (He = Y.messages) == null ? void 0 : He.at(-1)) == null ? void 0 : et.text }), V.unread = 0, !C && (G.value = null, n.value = "", i.value = null, s.value = "", y.value = void 0, t.write)) {
          const x = await Gf(V.id).catch(() => null);
          if (w !== F) return;
          x && !n.value && !((he = i.value) != null && he.length) && (y.value = x);
        }
        await zl(), le && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (Y) {
        w === F && j(Y);
      }
    }
    const G = T(null), H = T([]), z = T("");
    async function ie() {
      var C;
      if (G.value) {
        G.value = null;
        return;
      }
      const V = a.value.ticket;
      G.value = { category: V.category, priority: V.priority }, H.value = [], z.value = "";
      try {
        const w = await Je("/admin/api/ticket-assignees");
        G.value && ((C = a.value) == null ? void 0 : C.ticket.id) === V.id && (H.value = w.filter((Z) => Z.id !== V.assigneeId));
      } catch (w) {
        G.value && j(w);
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
    async function $(V, C = "") {
      var Z, qe, We;
      if (o.value) return;
      const w = a.value.ticket.id;
      if (!(V !== "reply" && !await Jt(C ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((Z = H.value.find((Ue) => Ue.id === C)) == null ? void 0 : Z.label) + "؟" : t.t(...X[V])))) {
        o.value = !0, s.value = "";
        try {
          const Ue = V === "triage" ? { id: w, ...G.value } : { id: w };
          C && (Ue.assigneeId = C);
          let Pe;
          V === "reply" && (Ue.text = n.value.trim(), (qe = i.value) != null && qe.length && (Pe = await Xf(t.base, w, i.value, Ue.text, (He, et) => g.value = { n: He, total: et }), Ue.attachments = Pe.attachments)), await Je(k(V), "post", Ue), G.value = null, V === "reply" && (n.value = "", i.value = null, Pe ? await Pe.clear().catch(() => {
          }) : ((We = p == null ? void 0 : p.jobs[0]) == null ? void 0 : We.params.id) === w && await ls(t.base, p).catch(() => {
          }), p = void 0), await ge(l.value.find((He) => He.id === w), !0);
        } catch (Ue) {
          j(Ue);
        } finally {
          o.value = !1, g.value = void 0;
        }
      }
    }
    return Tt(() => {
      L = new IntersectionObserver((V) => {
        V[0].isIntersecting && ce();
      }), L.observe(c.value), se = setInterval(() => {
        var C;
        const V = l.value.find((w) => {
          var Z;
          return w.id === ((Z = a.value) == null ? void 0 : Z.ticket.id);
        });
        (C = h.value) != null && C.getClientRects().length && V && !o.value && !document.hidden && ge(V, !0);
      }, 3e4);
    }), Gt(() => {
      F++, L.disconnect(), clearInterval(se);
    }), (V, C) => (u(), m(q, null, [
      s.value ? (u(), m("p", _v, f(s.value), 1)) : P("", !0),
      v("div", {
        class: it(["inbox", { reading: a.value }])
      }, [
        v("aside", null, [
          (u(!0), m(q, null, oe(l.value, (w) => {
            var Z;
            return u(), m("button", {
              type: "button",
              key: w.id,
              disabled: o.value,
              onClick: (qe) => ge(w),
              "aria-pressed": ((Z = a.value) == null ? void 0 : Z.ticket.id) === w.id
            }, [
              v("span", tm, f((w.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, f(w.ownerName || w.subject), 1),
                v("small", null, f(w.lastText || w.subject), 1)
              ]),
              v("span", {
                class: it(["priority", w.priority])
              }, [
                K(f(U(w.priority)), 1),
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
              onClick: C[0] || (C[0] = (w) => {
                a.value = null, ht(F) ? F.value++ : F++;
              })
            }, [
              N(Be, { name: "chevron-left" })
            ], 8, om),
            v("span", um, f((a.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            v("strong", null, [
              K(f(a.value.ticket.ownerName), 1),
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
              onClick: C[1] || (C[1] = (w) => $(["Closed", "Resolved"].includes(a.value.ticket.status) ? "reopen" : "close"))
            }, f(["Closed", "Resolved"].includes(a.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, dm)) : P("", !0),
            G.value && e.write ? (u(), m("div", cm, [
              H.value.length ? (u(), m("div", fm, [
                v("label", null, [
                  K(f(e.t("مسئول جدید", "New assignee")), 1),
                  N(Qe, null, {
                    default: ue(() => [
                      be(v("select", {
                        "onUpdate:modelValue": C[2] || (C[2] = (w) => z.value = w),
                        name: "assigneeId"
                      }, [
                        v("option", vm, f(e.t("انتخاب همکار", "Select staff")), 1),
                        (u(!0), m(q, null, oe(H.value, (w) => (u(), m("option", {
                          key: w.id,
                          value: w.id
                        }, f(w.label), 9, mm))), 128))
                      ], 512), [
                        [nt, z.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                v("button", {
                  "data-delegate": "",
                  disabled: o.value || !z.value || z.value === a.value.ticket.assigneeId,
                  onClick: C[3] || (C[3] = (w) => $("assign", z.value))
                }, f(e.t("واگذاری", "Assign")), 9, hm)
              ])) : P("", !0),
              a.value.ticket.status !== "Resolved" ? (u(), m("button", {
                key: 1,
                disabled: o.value,
                "data-resolve": "",
                onClick: C[4] || (C[4] = (w) => $("resolve"))
              }, f(e.t("حل شد", "Resolve")), 9, pm)) : P("", !0),
              v("button", {
                disabled: o.value,
                "data-assign": "",
                onClick: C[5] || (C[5] = (w) => $(a.value.ticket.assigneeId ? "release" : "assign"))
              }, f(a.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, ym),
              v("label", null, [
                K(f(e.t("دسته", "Category")), 1),
                N(Qe, null, {
                  default: ue(() => [
                    be(v("select", {
                      name: "category",
                      "onUpdate:modelValue": C[6] || (C[6] = (w) => G.value.category = w)
                    }, [
                      (u(), m(q, null, oe(ke, (w, Z) => v("option", { value: Z }, f(e.t(w, Z)), 9, gm)), 64))
                    ], 512), [
                      [nt, G.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("label", null, [
                K(f(e.t("اولویت", "Priority")), 1),
                N(Qe, null, {
                  default: ue(() => [
                    be(v("select", {
                      name: "priority",
                      "onUpdate:modelValue": C[7] || (C[7] = (w) => G.value.priority = w)
                    }, [
                      (u(), m(q, null, oe(["Low", "Normal", "High", "Urgent"], (w) => v("option", { value: w }, f(U(w)), 9, bm)), 64))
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
                onClick: C[8] || (C[8] = (w) => $("triage"))
              }, f(e.t("ذخیره", "Save")), 9, km)
            ])) : P("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (u(!0), m(q, null, oe(a.value.messages, (w) => (u(), m("article", {
              key: w.id,
              class: it({ out: w.author === "Support", note: w.isInternal })
            }, [
              v("b", null, f(w.authorName) + " " + f(w.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", wm, f(w.text), 1),
              (u(!0), m(q, null, oe(B(Ao)(w), (Z, qe) => (u(), m("a", {
                key: Z,
                href: k("download", a.value.ticket.id) + "&file=" + encodeURIComponent(Z.slice(6)),
                download: ""
              }, f(e.t("دریافت پیوست", "Download")) + " " + f((qe + 1).toLocaleString(e.t("fa", "en"))), 9, Cm))), 128)),
              v("time", {
                datetime: w.postedAtUtc
              }, [
                K(f(M(w.postedAtUtc)), 1),
                w.author === "Support" && !w.isInternal ? (u(), m("span", Sm, " · " + f(w.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : P("", !0)
              ], 8, $m)
            ], 2))), 128))
          ], 512),
          g.value ? (u(), m("progress", {
            key: 0,
            value: g.value.n,
            max: g.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, xm)) : P("", !0),
          y.value ? (u(), m("div", Vm, [
            v("span", null, f(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + f(y.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("پیوست", "files")), 1),
            v("button", {
              disabled: o.value,
              onClick: S
            }, f(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, Im),
            v("button", {
              disabled: o.value,
              onClick: I
            }, f(e.t("حذف پیش‌نویس", "Discard draft")), 9, Pm)
          ])) : e.write && a.value.ticket.status !== "Closed" ? (u(), ve(Qv, {
            key: 2,
            modelValue: n.value,
            "onUpdate:modelValue": C[9] || (C[9] = (w) => n.value = w),
            files: i.value,
            "onUpdate:files": C[10] || (C[10] = (w) => i.value = w),
            busy: o.value,
            t: e.t,
            onSend: C[11] || (C[11] = (w) => $("reply"))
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
      N(Be, {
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
    return (l, a) => (u(), m("label", Om, [
      e.kind === "radio" ? be((u(), m("input", dl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": a[0] || (a[0] = (n) => t.value = n),
        value: e.option
      }, l.$attrs), null, 16, Rm)), [
        [xo, t.value]
      ]) : be((u(), m("input", dl({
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
    }, { immediate: !0 }), ni(() => clearTimeout(s)), (d, r) => e.message ? (u(), ve(B(xl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: r[0] || (r[0] = (c) => n.value = !0),
      onMouseleave: r[1] || (r[1] = (c) => n.value = !1),
      onFocusin: r[2] || (r[2] = (c) => i.value = !0),
      onFocusout: r[3] || (r[3] = (c) => i.value = !1),
      onKeydown: nl(o, ["esc"])
    }, {
      default: ue(() => [
        K(f(e.message), 1)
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
const Nm = { class: "contacts" }, jm = { class: "op-actions" }, Dm = { class: "place-actions" }, qm = { class: "op-fields" }, Lm = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, a = T(""), n = T(null), i = T([]), s = T(!1), o = T(""), d = T(""), r = te(() => a.value === "Phone"), c = te(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = te(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), p = te(() => h.value.map((I) => ({ key: I, label: At(I, e.t), width: I === "address" ? 280 : 155, format: (b) => typeof b == "boolean" ? b ? e.t("بله", "Yes") : e.t("خیر", "No") : b })));
    function y(I) {
      a.value = I, n.value = null, o.value = d.value = "";
    }
    async function g(I = {}) {
      var b, U;
      if (o.value = d.value = "", n.value = { ...I, cityId: (b = I.city) == null ? void 0 : b.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await Fn("City")).map((M) => {
            var k, j, O;
            return { value: M.id, label: [M.name, (k = M.province) == null ? void 0 : k.name, (O = (j = M.province) == null ? void 0 : j.country) == null ? void 0 : O.name].filter(Boolean).join(" · ") };
          }), (U = I.city) != null && U.id && !i.value.some((M) => M.value === I.city.id) && i.value.push({ value: I.city.id, label: I.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function S(I, b = !1) {
      if (!e.write || s.value || !I || b && !await Jt(e.t("حذف شود؟ ", "Delete? ") + (I.number || I.title || I.address))) return;
      const U = { customerId: e.customer.id };
      for (const M of h.value) U[M] = I[M];
      r.value || (U.cityId = I.cityId), s.value = !0;
      try {
        await Je("/v1/api/" + a.value + (I.id ? "/" + I.id : ""), b ? "delete" : I.id ? "put" : "post", b ? void 0 : Ba(U)), n.value = null, o.value = "", d.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (M) {
        o.value = M.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (I, b) => (u(), m("div", Nm, [
      v("div", jm, [
        N(at, {
          disabled: s.value,
          variant: "outline",
          onClick: b[0] || (b[0] = (U) => y("Phone"))
        }, {
          default: ue(() => {
            var U;
            return [
              K(f(e.t("تلفن‌ها", "Phones")) + " (" + f(((U = e.customer.phones) == null ? void 0 : U.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        N(at, {
          disabled: s.value,
          variant: "outline",
          onClick: b[1] || (b[1] = (U) => y("Address"))
        }, {
          default: ue(() => {
            var U;
            return [
              K(f(e.t("نشانی‌ها", "Addresses")) + " (" + f(((U = e.customer.addresses) == null ? void 0 : U.length) || 0) + ")", 1)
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
      N(Fl, {
        message: d.value,
        tone: "success",
        duration: 5e3,
        onDismiss: b[3] || (b[3] = (U) => d.value = "")
      }, null, 8, ["message"]),
      a.value && (!n.value || r.value) ? (u(), ve(Vl, {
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
        toolbar: ue(() => [
          e.write ? (u(), ve(at, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: b[4] || (b[4] = (U) => g())
          }, {
            default: ue(() => [
              K(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : P("", !0)
        ]),
        actions: ue(({ row: U }) => [
          v("div", Dm, [
            N(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (M) => g(U)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (M) => S(U, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : P("", !0),
      n.value ? (u(), ve(_s(r.value ? Kt : "div"), dl({ key: 2 }, r.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": b[18] || (b[18] = (U) => {
          n.value = null, o.value = "";
        })
      }), {
        default: ue(() => [
          v("form", {
            onSubmit: b[17] || (b[17] = je((U) => S(n.value), ["prevent"]))
          }, [
            o.value ? (u(), ve(B(xl), {
              key: 0,
              tone: "danger"
            }, {
              default: ue(() => [
                K(f(o.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            v("div", qm, [
              r.value ? (u(), m(q, { key: 0 }, [
                N(Ze, {
                  modelValue: n.value.number,
                  "onUpdate:modelValue": b[5] || (b[5] = (U) => n.value.number = U),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                N(Ze, {
                  modelValue: n.value.type,
                  "onUpdate:modelValue": b[6] || (b[6] = (U) => n.value.type = U),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                N(fl, {
                  modelValue: n.value.isPrimary,
                  "onUpdate:modelValue": b[7] || (b[7] = (U) => n.value.isPrimary = U)
                }, {
                  default: ue(() => [
                    K(f(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (u(), m(q, { key: 1 }, [
                N(Ze, {
                  modelValue: n.value.title,
                  "onUpdate:modelValue": b[8] || (b[8] = (U) => n.value.title = U),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                N(Wt, {
                  modelValue: n.value.cityId,
                  "onUpdate:modelValue": b[9] || (b[9] = (U) => n.value.cityId = U),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                N(Ze, {
                  modelValue: n.value.address,
                  "onUpdate:modelValue": b[10] || (b[10] = (U) => n.value.address = U),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                N(Ze, {
                  modelValue: n.value.postalCode,
                  "onUpdate:modelValue": b[11] || (b[11] = (U) => n.value.postalCode = U),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                N(Ze, {
                  modelValue: n.value.latitude,
                  "onUpdate:modelValue": b[12] || (b[12] = (U) => n.value.latitude = U),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                N(Ze, {
                  modelValue: n.value.longitude,
                  "onUpdate:modelValue": b[13] || (b[13] = (U) => n.value.longitude = U),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                N(fl, {
                  modelValue: n.value.isMain,
                  "onUpdate:modelValue": b[14] || (b[14] = (U) => n.value.isMain = U)
                }, {
                  default: ue(() => [
                    K(f(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              N(Ze, {
                modelValue: n.value.description,
                "onUpdate:modelValue": b[15] || (b[15] = (U) => n.value.description = U),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            N(at, {
              type: "submit",
              busy: s.value
            }, {
              default: ue(() => [
                K(f(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            N(at, {
              variant: "outline",
              disabled: s.value,
              onClick: b[16] || (b[16] = (U) => {
                n.value = null, o.value = "";
              })
            }, {
              default: ue(() => [
                K(f(e.t("انصراف", "Cancel")), 1)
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
}, vi = {
  __name: "DropFile",
  props: /* @__PURE__ */ ft({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), a = T(), n = T(!1), i = T(""), s = document.documentElement.lang === "fa";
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
        e.max > 1 && ((c = l.value) != null && c.length) ? (u(), m("div", zm, [
          (u(!0), m(q, null, oe(l.value, (h, p) => (u(), m("button", {
            key: p,
            type: "button",
            disabled: e.disabled,
            onClick: (y) => l.value = l.value.filter((g, S) => S !== p),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, f(h.name), 1),
            N(Be, { name: "trash" })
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
          N(Be, { name: "trash" })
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
    return (s, o) => (u(), m("div", Jm, [
      N(za, {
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
    var r, c;
    const t = e, l = new Set((c = (r = document.querySelector("#app")) == null ? void 0 : r.dataset.pages) == null ? void 0 : c.split(/\s+/)), a = te(() => {
      var S;
      if (i.value.type !== "string") return;
      const h = (S = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : S[1], p = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), y = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : p && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : p && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], g = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[y] || "inventory";
      return l.has(g) ? y : void 0;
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
    function d() {
      var h;
      n.value = [
        ...n.value || [],
        ((h = Nn(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, p) => {
      var g, S;
      const y = Qs("OpField", !0);
      return i.value.type === "array" ? (u(), m("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        v("legend", null, f(B(At)(e.field, e.t)), 1),
        (g = i.value.items) != null && g.enum ? (u(!0), m(q, { key: 0 }, oe(i.value.items.enum, (I) => {
          var b;
          return u(), m("label", {
            key: I,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (b = n.value) == null ? void 0 : b.includes(I),
              onChange: (U) => n.value = U.target.checked ? [...n.value || [], I] : n.value.filter((M) => M !== I)
            }, null, 40, Zm),
            K(f(I), 1)
          ]);
        }), 128)) : (u(), m(q, { key: 1 }, [
          (u(!0), m(q, null, oe(n.value, (I, b) => (u(), m("fieldset", {
            class: "nested-row",
            key: b
          }, [
            v("legend", null, f(e.t("ردیف", "Row")) + " " + f((b + 1).toLocaleString(e.t("fa", "en"))), 1),
            N(y, {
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
            disabled: ((S = n.value) == null ? void 0 : S.length) >= i.value.maxItems,
            onClick: d
          }, f(e.t("افزودن ردیف", "Add row")), 9, eh)
        ], 64))
      ], 8, Qm)) : i.value.properties ? (u(), m("fieldset", th, [
        v("legend", null, f(B(At)(e.field, e.t)), 1),
        n.value ? (u(), m("div", lh, [
          (u(!0), m(q, null, oe(i.value.properties, (I, b) => {
            var U;
            return u(), ve(y, {
              key: b,
              field: b,
              customer: i.value.properties.customerId ? n.value.customerId || "" : void 0,
              schema: I,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (U = i.value.required) == null ? void 0 : U.includes(b),
              modelValue: n.value[b],
              "onUpdate:modelValue": (M) => n.value[b] = M
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (u(), m("button", {
          key: 0,
          type: "button",
          onClick: p[0] || (p[0] = (I) => n.value = {})
        }, f(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && B(l).has("customers") && e.customer !== void 0 ? (u(), ve(Oo, {
        key: 2,
        modelValue: n.value,
        "onUpdate:modelValue": p[1] || (p[1] = (I) => n.value = I),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : a.value ? (u(), ve(Ta, {
        field: e.field,
        key: a.value,
        kind: a.value,
        label: B(At)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: n.value,
        "onUpdate:modelValue": p[2] || (p[2] = (I) => n.value = I)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (u(), ve(Ym, {
        key: 4,
        modelValue: n.value,
        "onUpdate:modelValue": p[3] || (p[3] = (I) => n.value = I),
        field: e.field,
        label: B(At)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (u(), m("label", ah, [
        v("span", null, [
          K(f(B(At)(e.field, e.t)), 1),
          e.required ? (u(), m("b", nh, " *")) : P("", !0)
        ]),
        s.value ? (u(), ve(Qe, { key: 0 }, {
          default: ue(() => [
            be(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[4] || (p[4] = (I) => n.value = I),
              required: e.required
            }, [
              p[8] || (p[8] = v("option", { value: "" }, "—", -1)),
              (u(!0), m(q, null, oe(s.value, (I) => (u(), m("option", { value: I }, f(e.t(o[I] || I, I)), 9, sh))), 256))
            ], 8, ih), [
              [nt, n.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (u(), ve(Qe, { key: 1 }, {
          default: ue(() => [
            be(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[5] || (p[5] = (I) => n.value = I),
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
          "onUpdate:modelValue": p[6] || (p[6] = (I) => n.value = I),
          required: e.required
        }, null, 8, dh)), [
          [ze, n.value]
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
          "onUpdate:modelValue": p[7] || (p[7] = (I) => n.value = I)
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
    function d(h) {
      a.value = { ...h }, n.value = "", l.value = null;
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
      var y;
      return u(), m(q, null, [
        i.value ? (u(), m("p", fh, f(i.value), 1)) : P("", !0),
        t.value ? (u(), m("div", vh, [
          v("p", null, f(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", mh, [
            v("button", {
              onClick: p[0] || (p[0] = (g) => {
                l.value = { name: "", scopes: [] }, a.value = null, n.value = "";
              })
            }, [
              N(Be, {
                name: "plus",
                size: 16
              }),
              K(f(e.t("نقش جدید", "New role")), 1)
            ]),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: p[1] || (p[1] = (g) => d({ email: "", roleId: "", active: !0 }))
            }, [
              N(Be, {
                name: "plus",
                size: 16
              }),
              K(f(e.t("همکار جدید", "Add staff")), 1)
            ], 8, hh)
          ]),
          l.value ? (u(), m("form", {
            key: 0,
            onSubmit: p[5] || (p[5] = je((g) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              K(f(e.t("نام نقش", "Role name")), 1),
              be(v("input", {
                required: "",
                "onUpdate:modelValue": p[2] || (p[2] = (g) => l.value.name = g),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  ze,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", ph, [
              (u(!0), m(q, null, oe(t.value.available, (g) => (u(), ve(fl, {
                class: "check",
                key: g,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": p[3] || (p[3] = (S) => l.value.scopes = S),
                value: g
              }, {
                default: ue(() => [
                  K(f(e.t(
                    (g.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[g.split(".")[0]] || g),
                    g
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (u(!0), m(q, null, oe(l.value.scopes.filter((g) => !t.value.available.includes(g)), (g) => (u(), m("small", null, f(g) + " · " + f(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              N(Be, {
                name: "badge-check",
                size: 16
              }),
              K(f(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, yh),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[4] || (p[4] = (g) => l.value = null)
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          a.value ? (u(), m("form", {
            key: 1,
            onSubmit: p[11] || (p[11] = je((g) => o({ member: a.value, password: n.value }), ["prevent"]))
          }, [
            v("label", null, [
              K(f(e.t("ایمیل همکار", "Staff email")), 1),
              be(v("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": p[6] || (p[6] = (g) => a.value.email = g)
              }, null, 512), [
                [
                  ze,
                  a.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("label", null, [
              K(f(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              be(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !a.value.id,
                "onUpdate:modelValue": p[7] || (p[7] = (g) => n.value = g)
              }, null, 8, gh), [
                [ze, n.value]
              ])
            ]),
            v("label", null, [
              K(f(e.t("نقش", "Role")), 1),
              N(Qe, null, {
                default: ue(() => [
                  be(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": p[8] || (p[8] = (g) => a.value.roleId = g),
                    required: ""
                  }, [
                    p[12] || (p[12] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, oe(t.value.roles, (g) => (u(), m("option", {
                      value: g.id
                    }, f(g.name), 9, bh))), 256))
                  ], 512), [
                    [nt, a.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            N(fl, {
              kind: "switch",
              modelValue: a.value.active,
              "onUpdate:modelValue": p[9] || (p[9] = (g) => a.value.active = g)
            }, {
              default: ue(() => [
                K(f(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, [
              N(Be, {
                name: "badge-check",
                size: 16
              }),
              K(f(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, kh),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[10] || (p[10] = (g) => {
                a.value = null, n.value = "";
              })
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          !t.value.roles.length && !l.value ? (u(), m("p", wh, f(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : P("", !0),
          t.value.roles.length ? (u(), m("h3", Ch, f(e.t("نقش‌ها", "Roles")), 1)) : P("", !0),
          (u(!0), m(q, null, oe(t.value.roles, (g) => (u(), m("div", {
            key: g.id,
            class: "op-actions"
          }, [
            v("strong", null, f(g.name), 1),
            v("button", {
              class: "link",
              onClick: (S) => {
                l.value = { ...g, scopes: [...g.scopes] }, a.value = null, n.value = "";
              }
            }, [
              N(Be, {
                name: "pencil",
                size: 16
              }),
              K(f(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, $h),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((S) => S.roleId === g.id),
              onClick: (S) => r(g)
            }, [
              N(Be, {
                name: "trash",
                size: 16
              }),
              K(f(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Sh)
          ]))), 128)),
          t.value.members.length ? (u(), m("h3", xh, f(e.t("همکاران", "Staff")), 1)) : P("", !0),
          (u(!0), m(q, null, oe(t.value.members, (g) => {
            var S;
            return u(), m("div", Vh, [
              v("bdi", null, f(g.email), 1),
              K(f((S = t.value.roles.find((I) => I.id === g.roleId)) == null ? void 0 : S.name) + " · " + f(g.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (I) => d(g)
              }, [
                N(Be, {
                  name: "pencil",
                  size: 16
                }),
                K(f(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, Ih)
            ]);
          }), 256)),
          (y = t.value.events) != null && y.length ? (u(), m("details", Ph, [
            v("summary", null, f(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (u(!0), m(q, null, oe(t.value.events, (g) => {
              var S;
              return u(), m("div", Th, [
                v("time", null, f(new Date(g.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, f(g.actor === "owner" ? e.t("مالک", "Owner") : ((S = t.value.members.find((I) => I.id === g.actor)) == null ? void 0 : S.email) || g.actor), 1),
                v("bdi", null, f(g.operation), 1),
                v("strong", null, f(g.status), 1)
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
}, pp = ["data-action", "disabled", "onClick"], Cn = "/v1/api/Receipt/BasedOnInvoice", yp = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var tt;
    const t = e, l = t.t, a = Ul(), n = Ul([]), i = T(""), s = T({}), o = T({}), d = Ul(), r = Ul(), c = T(!1), h = T(""), p = T(""), y = T(!1), g = T(), S = T(), I = T(), b = document.querySelector("#app").dataset.grants.split(" "), U = b.includes("owner"), M = U || b.includes(t.module + ".write"), k = te(() => n.value.find((E) => E.key === i.value)), j = new Set((tt = document.querySelector("#app").dataset.pages) == null ? void 0 : tt.split(/\s+/)), O = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.path) === "/v1/api/Order/WalletTopUps";
    }), L = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.key) === "post /v1/api/Invoice" && j.has("customers") && j.has("inventory");
    }), F = T(!1), se = T(!1), ce = te(() => n.value.find((E) => E.path === t.home && E.method === "get") || n.value.find((E) => E.method === "get")), ge = te(() => n.value.filter((E) => E.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(E.path))), G = te(() => n.value.filter((E) => E.method === "get" && (t.module === "referral" ? E.path.endsWith("/search") : E.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(E.resource)))), H = te(() => G.value.includes(k.value)), z = T(), ie = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.path) === "/v1/api/Receipt" && k.value.method === "post";
    }), ke = te(() => {
      var E, W;
      return ((E = k.value) == null ? void 0 : E.path) === Cn && ((W = z.value) == null ? void 0 : W.id);
    }), X = te(() => {
      var E, W;
      return Number(((E = o.value) == null ? void 0 : E.discount) || 0) + (((W = o.value) == null ? void 0 : W.drafts) || []).reduce((me, Oe) => me + Number(Oe.amount || 0), 0);
    }), $ = te(() => {
      var E;
      return (ke.value || ie.value) && (!((E = o.value.drafts) != null && E.length) || o.value.drafts.some((W) => {
        var me, Oe;
        return !((me = W.number) != null && me.trim()) || !((Oe = W.bankAccountId) != null && Oe.trim()) || !W.date || !(W.amount > 0);
      }) || !o.value.date || ke.value && X.value !== Number(z.value.netPrice) || ie.value && !o.value.customerId && !o.value.phoneNumber);
    }), V = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function C(E) {
      var Oe, Se;
      const W = (Oe = k.value) == null ? void 0 : Oe.path;
      if (!W || k.value.method !== "get") return;
      const me = ((Se = V[W]) == null ? void 0 : Se[E]) || (H.value && W.endsWith("/Paged") ? W.replace("/Paged", E === "put" ? "/{id}" : "") : null);
      return n.value.find((dt) => dt.method === E && dt.path === me);
    }
    const w = te(() => C("put")), Z = te(() => C("post"));
    function qe(E) {
      const W = G.value.find((me) => me.key === E);
      !W || c.value || (F.value = !1, Ue.value = void 0, Ee(W), J());
    }
    function We(E, W) {
      Pe();
      const me = Object.values(E.schema.properties || {});
      se.value = E.method !== "get" && !E.binary && E.schema.type !== "array" && me.length + E.params.length <= 5 && !me.some((Oe) => Oe.$ref || ["object", "array"].includes(Oe.type)), Ee(E, W);
    }
    const Ue = T();
    function Pe() {
      var E;
      D.value && ((E = k.value) == null ? void 0 : E.method) === "get" && (Ue.value = { key: i.value, params: { ...s.value } });
    }
    async function He() {
      const E = Re.value;
      try {
        const W = await Je("/v1/api/Customer/" + encodeURIComponent(E.id));
        if (Re.value !== E) return;
        r.value ? r.value = W : d.value = W;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function et() {
      if (c.value) return;
      se.value = F.value = !1;
      const E = Ue.value;
      Ue.value = void 0, E ? (Ee(n.value.find((W) => W.key === E.key)), s.value = E.params, J()) : ce.value && (Ee(ce.value), J());
    }
    const he = te(() => {
      var Se, dt;
      const E = Re.value;
      if (!E) return [];
      const W = E.orderId || (t.module === "order" ? E.id : null), me = E.invoiceId || (t.module === "invoice" ? E.id : null), Oe = E.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          W,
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
          W,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((dt = (Se = k.value) == null ? void 0 : Se.resource) != null && dt.endsWith("Customer")) ? E.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([ct, , , Le]) => Le && ct !== t.anchor && document.getElementById(ct));
    });
    let Y;
    function le([E, W, me, Oe]) {
      const Se = document.getElementById(E);
      Se && (location.hash && (location.hash = E), Se.dispatchEvent(
        new CustomEvent("record", { detail: { path: W, key: me, value: Oe } })
      ), Se.scrollIntoView({ block: "start" }));
    }
    function x() {
      if (!Y || c.value) return;
      const { path: E, key: W, value: me } = Y;
      Y = null;
      const Oe = n.value.find((Se) => Se.method === "get" && Se.path === E);
      Oe && (Ee(Oe), s.value[W] = me, J());
    }
    function A(E) {
      c.value || (Y = E.detail, I.value.open ? x() : I.value.open = !0);
    }
    Tt(() => I.value.addEventListener("record", A)), Gt(() => {
      Y = null;
    });
    const D = te(() => {
      const E = d.value;
      return Array.isArray(E) ? E : Array.isArray(E == null ? void 0 : E.items) && !E.id && !E.ticket ? E.items : Array.isArray(E == null ? void 0 : E.keys) ? E.keys : null;
    }), ae = T({}), _ = te(
      () => {
        var E;
        return ((E = D.value) == null ? void 0 : E.map((W, me) => ({
          ...W,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((Oe) => {
            var Se, dt;
            return ((Se = W[Oe]) == null ? void 0 : Se.title) || ((dt = W[Oe]) == null ? void 0 : dt.name);
          }).map((Oe) => [Oe, W[Oe].title || W[Oe].name])),
          ...t.module === "referral" && W.typeId ? { referralType: ae.value[W.typeId] || "—" } : {},
          _idx: me
        }))) || [];
      }
    ), ee = te(() => {
      const E = Array.from(new Set(_.value.flatMap((me) => Object.keys(me)))).filter(
        (me) => me !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(me) || me === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(me)) && _.value.some((Oe) => Oe[me] != null && typeof Oe[me] != "object")
      ), W = [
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
      return [...new Set(W.concat(E))].filter((me) => E.includes(me)).map((me) => {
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
      var E, W, me;
      return ((me = (W = (E = a.value) == null ? void 0 : E.servers) == null ? void 0 : W[0]) == null ? void 0 : me.url) || "";
    }), fe = te(
      () => n.value.filter(
        (E) => {
          var W, me, Oe, Se, dt, ct, Le, De, rt, jt;
          return E.path === Cn && ((W = k.value) == null ? void 0 : W.resource) === "Invoice" && k.value.method === "get" && ((me = Re.value) == null ? void 0 : me.id) && !Re.value.isPaid && Re.value.netPrice > 0 || E.resource === ((Oe = k.value) == null ? void 0 : Oe.resource) && E !== k.value && (E.path.includes("{") || E.params.some((Ce) => Ce.name === "id") || ((Se = E.schema.properties) == null ? void 0 : Se.id) || ((dt = E.schema.properties) == null ? void 0 : dt.paymentId)) && !(t.module === "order" && E.path.endsWith((ct = Re.value) != null && ct.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Le = Re.value) == null ? void 0 : Le.status) === "Revoked" && E.method !== "get") && !(t.module === "licensing" && (E.path.endsWith("/resume") && ((De = Re.value) == null ? void 0 : De.status) !== "Suspended" || E.path.endsWith("/suspend") && ((rt = Re.value) == null ? void 0 : rt.status) !== "Active")) && !(E.path.startsWith("/attributions/") && ((jt = Re.value) == null ? void 0 : jt.status) !== "accrued") && !E.path.endsWith("/upload") && !E.path.endsWith("/download");
        }
      )
    ), re = T(!1), ne = T({}), Ve = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.method) === "get" ? k.value.params.filter((W) => W.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(W.name)) : [];
    }), ye = te(() => Ve.value.filter((E) => s.value[E.name] != null && s.value[E.name] !== ""));
    function we(E = !1) {
      const W = { ...s.value };
      for (const { name: me } of Ve.value) W[me] = E ? void 0 : ne.value[me];
      Ae.value && (W.pageNumber = 1), s.value = W, re.value = !1, J();
    }
    const $e = te(() => Number(s.value.pageNumber) || 1), Ae = te(
      () => {
        var E;
        return (E = k.value) == null ? void 0 : E.params.some((W) => W.name === "pageNumber");
      }
    ), Fe = te(
      () => {
        var E, W, me;
        return ((E = d.value) == null ? void 0 : E.hasNext) ?? (((W = d.value) == null ? void 0 : W.totalCount) != null ? $e.value * (d.value.pageSize || s.value.pageSize || 20) < d.value.totalCount : ((me = D.value) == null ? void 0 : me.length) >= (s.value.pageSize || 20));
      }
    );
    function Ee(E, W) {
      var me, Oe, Se, dt, ct;
      if (E) {
        z.value = W, i.value = E.key, s.value = t.module === "payment" && E === ce.value ? { purpose: "" } : {}, o.value = E.schema.type === "array" ? [] : {}, d.value = r.value = S.value = g.value = void 0, h.value = p.value = "";
        for (const Le of E.params) {
          const De = (W == null ? void 0 : W[Le.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Le.name];
          De != null && (s.value[Le.name] = De);
        }
        if (ie.value) {
          const Le = /* @__PURE__ */ new Date(), De = new Date(Le.getTime() - Le.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: De, idempotencyKey: crypto.randomUUID(), drafts: [{ date: De }] };
        }
        if ((me = E.schema.properties) != null && me.tenantId && (o.value.tenantId = "local"), W) {
          if (E.method === "put" && !E.path.endsWith("/Status") || E.path === "/licenses/amend")
            for (const Le in E.schema.properties)
              W[Le] != null && (o.value[Le] = JSON.parse(JSON.stringify(W[Le])));
          if (E.method === "put") for (const Le of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (Oe = E.schema.properties) != null && Oe[Le + "Id"] && ((Se = W[Le]) != null && Se.id) && (o.value[Le + "Id"] = W[Le].id);
          if ((dt = E.schema.properties) != null && dt.id && (o.value.id = W.id), E.path === Cn) {
            const Le = /* @__PURE__ */ new Date(), De = new Date(Le.getTime() - Le.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: W.id, date: De, discount: 0, drafts: [{ date: De, amount: W.netPrice }] };
          }
          (ct = E.schema.properties) != null && ct.paymentId && (o.value.paymentId = W.id), E.path === "/tickets/reply" && (S.value = W.id), E.method === "get" && E.params.every((Le) => !Le.required || s.value[Le.name]) && J(), I.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function st(E) {
      if (y.value = E.target.open, !y.value) {
        Ue.value = void 0, se.value = F.value = !1, r.value = d.value = void 0, g.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!a.value)
        try {
          a.value = await Je("/admin/docs/" + t.module + "/openapi.json"), n.value = cd(a.value, t.module, l, M, U, t.anchor);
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
      const W = n.value.find((me) => me.path === t.home && me.method === "get") || n.value.find((me) => me.method === "get");
      Ee(W), W && await J();
    }
    function Q(E) {
      let W = E.path;
      const me = new URLSearchParams();
      for (const Oe of E.params) {
        const Se = s.value[Oe.name];
        if (Oe.in === "path") {
          if (!Se || [".", ".."].includes(Se) || /[/?#\\]/.test(Se))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          W = W.replace("{" + Oe.name + "}", encodeURIComponent(Se));
        } else Se != null && Se !== "" && me.set(Oe.name, Se);
      }
      return E.path === "/tickets/search" && me.set("preview", "1"), de.value + W + (me.size ? "?" + me : "");
    }
    async function J() {
      var W, me, Oe, Se, dt;
      if (c.value) return;
      const E = k.value;
      if (!$.value) {
        if (E.binary && !g.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(E.method !== "get" && !await Jt(
          [
            E.title,
            O.value ? o.value.phoneNumber : ((W = z.value) == null ? void 0 : W.serialNumber) || ((me = z.value) == null ? void 0 : me.number) || ((Oe = z.value) == null ? void 0 : Oe.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            E.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            E.path.startsWith("/attributions/") && z.value ? l("کمیسیون", "Commission") + " " + Number(z.value.commission).toLocaleString(l("fa", "en")) + " " + (o.value.settlementRef || "") : "",
            ie.value ? X.value.toLocaleString(l("fa", "en")) : "",
            ke.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          E.method === "delete"
        ))) {
          c.value = !0, h.value = p.value = "", d.value = r.value = void 0;
          try {
            let ct = Ba(o.value);
            E.binary && (ct = g.value), E.path === "/tickets/reply" && ((Se = g.value) != null && Se.length) && (ct.attachments = await Jf(de.value, ct.id, g.value));
            const Le = await Je(
              Q(E),
              E.method,
              E.method === "get" ? void 0 : ct
            );
            if (!y.value) return;
            if (d.value = Le, t.module === "referral" && E.path === "/referrers/search" && Je(de.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((De) => {
              ae.value = Object.fromEntries(((De == null ? void 0 : De.items) || []).map((rt) => [rt.id, rt.name]));
            }).catch(() => {
            }), E.method !== "get")
              if (se.value = !1, p.value = l("عملیات انجام شد.", "Saved."), Ue.value && n.value.some((De) => De.key === Ue.value.key && (G.value.includes(De) || V[De.path]) && De.resource === E.resource) && ["put", "post"].includes(E.method)) {
                const De = Ue.value;
                Ue.value = void 0, F.value = !1, Ee(n.value.find((rt) => rt.key === De.key)), s.value = De.params, d.value = await Je(Q(k.value)), p.value = l("تغییر ثبت شد.", "Saved.");
              } else if (ie.value) {
                Ee(ce.value);
                try {
                  d.value = await Je(Q(ce.value)), p.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (ke.value) {
                const De = z.value.id, rt = n.value.find((jt) => jt.method === "get" && jt.path === "/v1/api/Invoice/{id}");
                if (rt) {
                  Ee(rt), s.value.id = De;
                  try {
                    d.value = await Je(Q(rt)), p.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((dt = z.value) != null && dt.id && (t.module === "order" && E.path.startsWith("/v1/api/Order/{id}") && E.method !== "delete" || t.module === "licensing" && E.path.startsWith("/licenses/"))) {
                const De = z.value.id, rt = n.value.find((jt) => jt.method === "get" && jt.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (rt) {
                  Ee(rt), s.value.id = De;
                  try {
                    d.value = await Je(Q(rt)), p.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(E.path) || O.value) && (Le != null && Le.id)) {
                const De = n.value.find((rt) => rt.method === "get" && rt.path === (O.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (De) {
                  Ee(De), s.value.id = Le.id;
                  try {
                    d.value = await Je(Q(De));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else E.path === "/tickets/reply" ? (Ee(n.value.find((De) => De.path === "/tickets/find")), s.value.id = ct.id, d.value = await Je(Q(k.value))) : Le || (Ee(
                n.value.find((De) => De.path === t.home && De.method === "get") || n.value.find((De) => De.method === "get")
              ), d.value = await Je(Q(k.value)), p.value = l("تغییر ثبت شد.", "Saved."));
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
      s.value.pageNumber = $e.value + E, J();
    }
    function xe(E) {
      Pe(), r.value = D.value[E._idx];
      const W = fe.value.find(
        (me) => me.method === "get" && (me.path.endsWith("/{id}") || me.path.endsWith("/find"))
      );
      W && r.value.id && Ee(W, r.value);
    }
    const ut = te(() => k.value && (k.value !== ce.value && !H.value || !!r.value)), Re = te(
      () => {
        var E, W, me;
        return r.value || ((E = d.value) == null ? void 0 : E.ticket) || ((W = d.value) != null && W.id || (me = d.value) != null && me.code ? d.value : null);
      }
    );
    return (E, W) => {
      var me, Oe, Se, dt, ct, Le, De, rt, jt;
      return u(), m("details", {
        ref_key: "root",
        ref: I,
        class: "op",
        id: e.anchor,
        onToggle: je(st, ["self"])
      }, [
        v("summary", null, [
          K(f(e.title) + " ", 1),
          B(M) ? P("", !0) : (u(), m("small", Eh, f(B(l)("فقط خواندن", "Read only")), 1)),
          ut.value ? (u(), ve(at, {
            key: 1,
            class: "return-list",
            "icon-label": B(l)("بازگشت به فهرست", "Back to list"),
            disabled: c.value,
            onClick: je(et, ["stop", "prevent"])
          }, {
            default: ue(() => [
              N(Be, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : P("", !0)
        ]),
        y.value ? (u(), m(q, { key: 0 }, [
          e.module === "identity" ? (u(), ve(Uh, {
            key: 0,
            t: B(l)
          }, null, 8, ["t"])) : P("", !0),
          N(Fl, {
            message: h.value,
            tone: "danger",
            onDismiss: W[0] || (W[0] = (Ce) => h.value = "")
          }, null, 8, ["message"]),
          N(Fl, {
            message: p.value,
            tone: "success",
            duration: 5e3,
            onDismiss: W[1] || (W[1] = (Ce) => p.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && k.value === ce.value && !F.value ? (u(), m("div", Oh, [
            v("span", null, f(B(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + f(((me = d.value) == null ? void 0 : me.activeSessions) ?? "–"), 1),
            B(M) && ((Oe = d.value) == null ? void 0 : Oe.activeSessions) > 1 ? (u(), m("button", {
              key: 0,
              onClick: W[2] || (W[2] = (Ce) => We(n.value.find((Ne) => Ne.path === "/admin/api/sessions/others")))
            }, [
              N(Be, { name: "log-out" }),
              K(f(B(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : P("", !0)
          ])) : P("", !0),
          k.value ? (u(), m(q, { key: 2 }, [
            v("div", Rh, [
              e.module === "payment" && k.value === ce.value && !r.value ? (u(), m("div", Mh, [
                N(Qe, null, {
                  default: ue(() => [
                    be(v("select", {
                      "onUpdate:modelValue": W[3] || (W[3] = (Ce) => s.value.purpose = Ce),
                      disabled: c.value,
                      "aria-label": B(l)("نوع پرداخت", "Payment purpose"),
                      onChange: W[4] || (W[4] = (Ce) => R(1 - $e.value))
                    }, [
                      v("option", jh, f(B(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                      v("option", Dh, f(B(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                      v("option", qh, f(B(l)("خرید", "Checkout")), 1)
                    ], 40, Nh), [
                      [nt, s.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              H.value && !r.value ? (u(), m("div", Lh, [
                N(Qe, null, {
                  default: ue(() => [
                    v("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: c.value,
                      "aria-label": B(l)("نوع فهرست", "List type"),
                      onChange: W[5] || (W[5] = (Ce) => qe(Ce.target.value))
                    }, [
                      (u(!0), m(q, null, oe(G.value, (Ce) => (u(), m("option", {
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
                  disabled: c.value,
                  onClick: W[6] || (W[6] = (Ce) => We(Z.value))
                }, {
                  default: ue(() => [
                    N(Be, { name: "plus" }),
                    K(f(Z.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : P("", !0)
              ])) : P("", !0),
              v("div", zh, [
                ut.value ? P("", !0) : (u(), m(q, { key: 0 }, [
                  (u(!0), m(q, null, oe(H.value && k.value !== ce.value ? ge.value.filter((Ce) => Ce === Z.value) : ge.value, (Ce) => (u(), ve(at, {
                    class: "add-action",
                    key: Ce.key,
                    disabled: c.value,
                    onClick: (Ne) => We(Ce)
                  }, {
                    default: ue(() => [
                      N(Be, {
                        name: "plus",
                        size: 16
                      }),
                      K(f(Ce.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]))), 128)),
                  v("button", {
                    type: "button",
                    class: "link advanced",
                    "aria-expanded": F.value,
                    onClick: W[7] || (W[7] = (Ce) => F.value = !F.value)
                  }, f(B(l)("عملیات پیشرفته", "Advanced actions")), 9, Wh)
                ], 64))
              ]),
              !ut.value && !F.value && Ve.value.length ? (u(), m("button", {
                key: 2,
                class: "server-filter",
                disabled: c.value,
                onClick: W[8] || (W[8] = (Ce) => {
                  ne.value = { ...s.value }, re.value = !0;
                })
              }, [
                N(Be, { name: "funnel" }),
                K(f(B(l)("فیلتر", "Filter")) + " " + f(ye.value.length || ""), 1)
              ], 8, Hh)) : P("", !0)
            ]),
            re.value ? (u(), ve(Kt, {
              key: 0,
              modelValue: re.value,
              "onUpdate:modelValue": W[11] || (W[11] = (Ce) => re.value = Ce),
              drawer: "",
              title: B(l)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: ue(() => [
                v("form", {
                  class: "server-query",
                  onSubmit: W[10] || (W[10] = je((Ce) => we(), ["prevent"]))
                }, [
                  (u(!0), m(q, null, oe(Ve.value, (Ce) => (u(), ve(Ca, {
                    key: Ce.name,
                    schema: Ce.schema,
                    doc: a.value,
                    field: Ce.name,
                    modelValue: ne.value[Ce.name],
                    "onUpdate:modelValue": (Ne) => ne.value[Ce.name] = Ne,
                    path: k.value.path,
                    t: B(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  v("div", Kh, [
                    N(at, { type: "submit" }, {
                      default: ue(() => [
                        K(f(B(l)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    v("button", {
                      type: "button",
                      class: "link",
                      onClick: W[9] || (W[9] = (Ce) => we(!0))
                    }, f(B(l)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : P("", !0),
            (u(), ve(_s(se.value ? Kt : "div"), dl(se.value ? { modelValue: !0, title: k.value.title } : {}, {
              "onUpdate:modelValue": W[17] || (W[17] = (Ce) => {
                Ce || et();
              })
            }), {
              default: ue(() => {
                var Ce;
                return [
                  se.value && h.value ? (u(), ve(B(xl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: ue(() => [
                      K(f(h.value), 1)
                    ]),
                    _: 1
                  })) : P("", !0),
                  be(v("form", {
                    class: "action-form",
                    "data-method": k.value.method,
                    onSubmit: je(J, ["prevent"])
                  }, [
                    v("div", Gh, [
                      v("strong", null, [
                        K(f(k.value.title) + " ", 1),
                        z.value ? (u(), m("bdi", Xh, f(z.value.serialNumber || z.value.number || z.value.code || z.value.title || z.value.name), 1)) : P("", !0)
                      ]),
                      v("span", null, f(k.value.method === "get" ? B(l)("مشاهده", "Read") : k.value.method === "delete" ? B(l)("حذف", "Delete") : k.value.method === "post" ? B(l)("ثبت یا اجرا", "Submit") : B(l)("ویرایش", "Edit")), 1)
                    ]),
                    be(v("label", null, [
                      K(f(B(l)("عملیات", "Action")), 1),
                      N(Qe, null, {
                        default: ue(() => [
                          v("select", {
                            value: i.value,
                            disabled: c.value,
                            onChange: W[12] || (W[12] = (Ne) => Ee(n.value.find((gt) => gt.key === Ne.target.value)))
                          }, [
                            (u(!0), m(q, null, oe(n.value, (Ne) => (u(), m("option", {
                              key: Ne.key,
                              value: Ne.key
                            }, f(Ne.title), 9, Qh))), 128))
                          ], 40, Yh)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [$l, F.value || !se.value && !D.value && k.value === ce.value]
                    ]),
                    (u(), m("fieldset", {
                      key: i.value,
                      disabled: c.value,
                      class: "op-fields"
                    }, [
                      (u(!0), m(q, null, oe(k.value.params.filter((Ne) => !(z.value && Ne.in === "path") && (!Ae.value || !["pageNumber", "pageSize"].includes(Ne.name))), (Ne) => (u(), ve(Ca, {
                        key: Ne.name,
                        schema: Ne.schema,
                        doc: a.value,
                        field: Ne.name,
                        modelValue: s.value[Ne.name],
                        "onUpdate:modelValue": (gt) => s.value[Ne.name] = gt,
                        required: Ne.required,
                        path: k.value.path,
                        t: B(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      ie.value ? (u(), m("p", _h, f(B(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + f(X.value.toLocaleString(B(l)("fa", "en"))), 1)) : P("", !0),
                      ke.value ? (u(), m("p", ep, [
                        K(f(B(l)("مبلغ فاکتور", "Invoice total")) + " " + f(Number(z.value.netPrice).toLocaleString(B(l)("fa", "en"))) + " · " + f(B(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + f(X.value.toLocaleString(B(l)("fa", "en"))) + " ", 1),
                        $.value ? (u(), m("span", tp, f(B(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : P("", !0)
                      ])) : P("", !0),
                      O.value ? (u(), ve(ev, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": W[13] || (W[13] = (Ne) => o.value = Ne),
                        t: B(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      L.value ? (u(), ve(hv, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": W[14] || (W[14] = (Ne) => o.value = Ne),
                        t: B(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      (u(!0), m(q, null, oe(L.value || O.value ? {} : ke.value ? Object.fromEntries(Object.entries(k.value.schema.properties).filter(([Ne]) => ["drafts", "date", "description", "discount"].includes(Ne))) : k.value.schema.properties, (Ne, gt) => {
                        var yi;
                        return be((u(), ve(Ca, {
                          key: "b" + gt,
                          schema: Ne,
                          doc: a.value,
                          field: gt,
                          customer: k.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[gt],
                          "onUpdate:modelValue": (Do) => o.value[gt] = Do,
                          required: (yi = k.value.schema.required) == null ? void 0 : yi.includes(gt),
                          path: k.value.path,
                          t: B(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [$l, !(ie.value && ["idempotencyKey", "invoiceId"].includes(gt)) && !(z.value && gt === "id" && ["licensing", "referral"].includes(e.module)) && !(Ue.value && k.value.method === "put" && (e.module === "referral" && gt === "id" || e.module === "discount" && gt === "code")) && (k.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(gt))]
                        ]);
                      }), 128)),
                      k.value.schema.type === "array" ? (u(), ve(Ca, {
                        key: 4,
                        schema: k.value.schema,
                        doc: a.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": W[15] || (W[15] = (Ne) => o.value = Ne),
                        path: k.value.path,
                        t: B(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : P("", !0),
                      k.value.binary || k.value.path === "/tickets/reply" ? (u(), ve(vi, {
                        key: 5,
                        modelValue: g.value,
                        "onUpdate:modelValue": W[16] || (W[16] = (Ne) => g.value = Ne),
                        max: k.value.path === "/tickets/reply" ? 5 : 1,
                        limit: k.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: B(l)("پیوست خصوصی", "Private attachment"),
                        disabled: c.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : P("", !0)
                    ], 8, Zh)),
                    k.value.method !== "get" ? (u(), m("small", lp, f(B(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : P("", !0),
                    N(at, {
                      disabled: $.value || (O.value ? !o.value.userId : L.value && (!((Ce = o.value.items) != null && Ce.length) || o.value.items.some((Ne) => Ne.netPrice < 0 || !Ne.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: k.value.method === "delete" ? "danger" : "primary",
                      busy: c.value
                    }, {
                      default: ue(() => [
                        K(f(c.value ? B(l)("در حال اجرا…", "Working…") : k.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, Jh), [
                    [$l, F.value || e.module !== "identity" && (k.value.method !== "get" || !Re.value) && (k.value !== ce.value && !H.value || !D.value && !c.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && k.value === ce.value && D.value && !F.value ? (u(), ve(Am, {
              key: 1,
              initial: d.value,
              base: de.value,
              t: B(l),
              write: B(M)
            }, null, 8, ["initial", "base", "t", "write"])) : D.value && !r.value ? (u(), m(q, { key: 2 }, [
              Ae.value && D.value.length ? (u(), m("small", ap, f(B(l)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : P("", !0),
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
                locale: B(l)("fa", "en")
              }, {
                actions: ue(({ row: Ce }) => [
                  w.value ? (u(), ve(xt, {
                    key: 0,
                    icon: "pencil",
                    label: B(l)("ویرایش", "Edit"),
                    disabled: c.value,
                    onClick: (Ne) => We(w.value, D.value[Ce._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : P("", !0),
                  N(xt, {
                    icon: "eye",
                    label: B(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (Ne) => xe(Ce)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : D.value.length ? (u(), ve(Ln, {
                key: 2,
                value: D.value,
                t: B(l)
              }, null, 8, ["value", "t"])) : (u(), ve(B(ci), {
                key: 3,
                title: B(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              Ae.value ? (u(), m("div", np, [
                v("div", ip, [
                  k.value.params.some((Ce) => Ce.name === "pageSize") ? (u(), m("label", sp, [
                    K(f(B(l)("ردیف", "Rows")) + " ", 1),
                    N(Qe, null, {
                      default: ue(() => [
                        be(v("select", {
                          "onUpdate:modelValue": W[18] || (W[18] = (Ce) => s.value.pageSize = Ce),
                          disabled: c.value,
                          onChange: W[19] || (W[19] = (Ce) => R(1 - $e.value))
                        }, [
                          (u(), m(q, null, oe([10, 20, 50, 100], (Ce) => v("option", {
                            key: Ce,
                            value: Ce
                          }, f(Ce.toLocaleString(B(l)("fa", "en"))), 9, up)), 64))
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
                  v("span", rp, f(B(l)("صفحهٔ ", "Page ")) + f($e.value.toLocaleString(B(l)("fa", "en"))), 1),
                  $e.value > 1 || Fe.value ? (u(), ve(B(ma), {
                    key: 1,
                    "model-value": $e.value,
                    locale: B(l)("fa", "en"),
                    total: Math.max($e.value + +!!Fe.value, Math.ceil((((Se = d.value) == null ? void 0 : Se.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": W[20] || (W[20] = (Ce) => !c.value && R(Ce - $e.value))
                  }, null, 8, ["model-value", "locale", "total"])) : P("", !0)
                ])
              ])) : P("", !0)
            ], 64)) : P("", !0),
            he.value.length ? (u(), m("div", dp, [
              (u(!0), m(q, null, oe(he.value, (Ce) => (u(), m("button", {
                class: "link",
                onClick: (Ne) => le(Ce)
              }, f(Ce[4]), 9, cp))), 256))
            ])) : P("", !0),
            (dt = d.value) != null && dt.token || (ct = d.value) != null && ct.activationKey ? (u(), m("p", fp, f(B(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : P("", !0),
            e.module === "customer" && ((Le = Re.value) != null && Le.id) && ((De = k.value.resource) != null && De.endsWith("Customer")) && k.value.method === "get" ? (u(), ve(Lm, {
              key: Re.value.id,
              customer: Re.value,
              write: B(M),
              t: B(l),
              onReload: He
            }, null, 8, ["customer", "write", "t"])) : P("", !0),
            Re.value && k.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Re.value.items) || e.module === "payment" && Re.value.amount != null) ? (u(), ve(Rv, {
              key: 6,
              record: Re.value,
              module: e.module,
              t: B(l)
            }, null, 8, ["record", "module", "t"])) : Re.value && ["customer", "referral", "discount"].includes(e.module) ? (u(), ve(Bv, {
              key: 7,
              record: Re.value,
              types: ae.value,
              module: e.module,
              t: B(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || F.value) && (r.value != null || !D.value && d.value != null) ? (u(), ve(Ln, {
              key: 8,
              value: r.value ?? d.value,
              t: B(l)
            }, null, 8, ["value", "t"])) : P("", !0),
            (rt = d.value) != null && rt.ticket ? (u(!0), m(q, { key: 9 }, oe(d.value.messages, (Ce) => (u(), m(q, null, [
              (u(!0), m(q, null, oe(B(Ao)(Ce), (Ne, gt) => (u(), m("a", {
                key: Ne,
                href: de.value + "/tickets/download?id=" + encodeURIComponent(d.value.ticket.id) + "&file=" + encodeURIComponent(Ne.slice(6)),
                download: ""
              }, f(B(l)("دریافت پیوست", "Download attachment")) + " · " + f(Ce.authorName) + " · " + f(gt + 1), 9, vp))), 128))
            ], 64))), 256)) : P("", !0),
            e.module === "payment" && ((jt = Re.value) == null ? void 0 : jt.status) === 3 && B(M) ? (u(), m("p", mp, f(B(l)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : P("", !0),
            Re.value ? (u(), m("div", hp, [
              (u(!0), m(q, null, oe(fe.value, (Ce) => (u(), m("button", {
                "data-action": Ce.key,
                key: Ce.key,
                disabled: c.value,
                onClick: (Ne) => We(Ce, Re.value)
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
    ], l = T([]), a = T([]), n = T(!1), i = T(""), s = T(""), o = T({}), d = T(!1), r = T(!1), c = te(() => l.value.map(as)), h = te(() => t[e.depth]), p = te(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function y(U, M = "GET", k) {
      const j = await fetch("/v1/api/" + U, { method: M, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: k && JSON.stringify(k) });
      if (!j.ok) throw Error(j.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return M === "GET" ? j.json() : null;
    }
    let g;
    async function S() {
      g == null || g.abort();
      const U = g = new AbortController(), M = e.depth;
      n.value = !0, i.value = "";
      try {
        const [k, j] = await Promise.all([Fn(t[M].api, U.signal), M ? Fn(t[M - 1].api, U.signal) : []]);
        if (U.signal.aborted) return;
        a.value = k.map((O) => ({ ...O, parent: as(O.province || O.country || {}).label })), l.value = j;
      } catch {
        U.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        U === g && (n.value = !1);
      }
    }
    function I(U = {}, M = !1) {
      var k, j;
      i.value = s.value = "", o.value = { ...U, parentId: ((k = U.province) == null ? void 0 : k.id) || ((j = U.country) == null ? void 0 : j.id) }, r.value = M, d.value = !0;
    }
    async function b() {
      var F, se;
      if (n.value) return;
      const { id: U, name: M } = o.value;
      if (!(M != null && M.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: k, code: j } = h.value, O = l.value.find((ce) => ce.id === o.value.parentId);
      if (e.depth && !O && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const L = { name: M.trim(), countryId: e.depth === 1 ? O == null ? void 0 : O.id : (F = O == null ? void 0 : O.country) == null ? void 0 : F.id, provinceId: e.depth === 2 ? O == null ? void 0 : O.id : void 0 };
      j && (L[j] = ((se = o.value[j]) == null ? void 0 : se.trim()) || null), n.value = !0;
      try {
        await y(k + (U ? "/" + U : ""), r.value ? "DELETE" : U ? "PUT" : "POST", r.value ? void 0 : L), d.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (ce) {
        i.value = ce.message;
        return;
      } finally {
        n.value = !1;
      }
      await S();
    }
    return (U, M) => (u(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: M[8] || (M[8] = je((k) => k.target.open && S(), ["self"]))
    }, [
      v("summary", null, f(h.value.title), 1),
      d.value ? P("", !0) : (u(), ve(Fl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: M[0] || (M[0] = (k) => i.value = "")
      }, null, 8, ["message"])),
      N(Fl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: M[1] || (M[1] = (k) => s.value = "")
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
        toolbar: ue(() => [
          N(at, {
            class: "add-action",
            disabled: n.value,
            onClick: M[2] || (M[2] = (k) => I())
          }, {
            default: ue(() => [
              K(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: ue(({ row: k }) => [
          v("div", wp, [
            N(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: n.value,
              onClick: (j) => I(k)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: n.value,
              onClick: (j) => I(k, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      N(Kt, {
        modelValue: d.value,
        "onUpdate:modelValue": [
          M[6] || (M[6] = (k) => d.value = k),
          M[7] || (M[7] = (k) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: ue(() => [
          v("form", {
            onSubmit: je(b, ["prevent"])
          }, [
            i.value ? (u(), ve(B(xl), {
              key: 0,
              tone: "danger"
            }, {
              default: ue(() => [
                K(f(i.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            r.value ? (u(), m("p", Cp, f(o.value.name) + " · " + f(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (u(), m(q, { key: 2 }, [
              N(Ze, {
                modelValue: o.value.name,
                "onUpdate:modelValue": M[3] || (M[3] = (k) => o.value.name = k),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (u(), ve(Wt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": M[4] || (M[4] = (k) => o.value.parentId = k),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : P("", !0),
              e.depth && o.value.id ? (u(), m("small", $p, f(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : P("", !0),
              h.value.code ? (u(), ve(Ze, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": M[5] || (M[5] = (k) => o.value[h.value.code] = k),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : P("", !0)
            ], 64)),
            N(at, {
              type: "submit",
              tone: r.value ? "danger" : "primary",
              busy: n.value
            }, {
              default: ue(() => [
                K(f(r.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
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
}, fy = ["disabled"], vy = ["disabled"], Ro = /* @__PURE__ */ Wl({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, a = T([]), n = T([]), i = T(0), s = T(0), o = T(0), d = T(0), r = T(""), c = T(""), h = T(!1), p = T(!1), y = T(""), g = T(""), S = T(!1), I = T(), b = T(), U = T(""), M = T(!!e.picker), k = (he) => "/media/library/" + he;
    function j(he) {
      return he < 1024 ? he.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        he >= 1073741824 ? he / 1073741824 : he >= 1048576 ? he / 1048576 : he / 1024
      ) + (he >= 1073741824 ? " GiB" : he >= 1048576 ? " MiB" : " KiB");
    }
    async function O(he, Y = "GET", le) {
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
    async function L(he) {
      if (!p.value) {
        p.value = !0, y.value = "", g.value = "";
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
          y.value = le[Number(Y)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    const F = T([]), se = T(!1), ce = T(""), ge = T(""), G = T(!1), H = te(() => Array.from(new Set(n.value.flatMap((he) => he.split("/").map((Y, le, x) => x.slice(0, le + 1).join("/")))))), z = te(() => H.value.filter((he) => he.split("/").slice(0, -1).join("/") === c.value)), ie = te(() => c.value ? c.value.split("/").map((he, Y, le) => le.slice(0, Y + 1).join("/")) : []);
    function ke(he) {
      c.value = U.value = he, r.value = "", h.value = !1, L(() => C());
    }
    function X(he) {
      if (e.picker) return l("pick", he.id);
      if (!se.value) return He(he);
      F.value = F.value.includes(he) ? F.value.filter((Y) => Y !== he) : [...F.value, he];
    }
    function $(he) {
      y.value = "", ce.value = he, ge.value = he === "rename" ? c.value : he === "create" && c.value ? c.value + "/" : "", G.value = !0;
    }
    function V() {
      L(async () => {
        const he = ce.value === "move";
        await O("?organize=1", "POST", JSON.stringify({
          action: ce.value,
          source: he || ce.value === "create" ? "" : c.value,
          destination: ge.value.trim(),
          files: he ? F.value.map(({ id: Y, revision: le }) => ({ id: Y, revision: le })) : []
        })), c.value = U.value = ce.value === "remove" ? ie.value.at(-2) || "" : ge.value.trim(), G.value = se.value = !1, r.value = "", h.value = !1, await C(), g.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function C(he = 0) {
      const Y = await O(
        "?" + new URLSearchParams({
          q: r.value,
          folder: c.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(he)
        })
      );
      F.value = [], a.value = Y.files, n.value = Y.folders, i.value = Y.used, s.value = Y.quota, o.value = Y.total, d.value = he;
    }
    const w = T(), Z = T(0);
    let qe = "";
    function We() {
      location.hash === "#library" && !e.picker && L(() => C());
    }
    Tt(() => window.addEventListener("hashchange", We)), Gt(() => window.removeEventListener("hashchange", We)), Tt(() => L(async () => {
      await C();
      try {
        const he = await fi(e.picker);
        qe = he.key, w.value = he.pending;
      } catch {
        qe = "";
      }
    }));
    function Ue() {
      L(async () => {
        await Ha(qe, w.value, O, () => {
        }, !0), w.value = void 0, b.value = void 0;
      });
    }
    function Pe() {
      var Y;
      const he = ((Y = w.value) == null ? void 0 : Y.file) || b.value;
      he && L(async () => {
        var A;
        const le = ((A = w.value) == null ? void 0 : A.params) || { name: he.name, imageOnly: String(!!e.picker), public: String(M.value), folder: U.value };
        if (!w.value && qe && he.size > 0 && he.size <= 67108864 && crypto.randomUUID)
          try {
            w.value = await Kf(qe, he, le);
          } catch {
            qe = "";
          }
        const x = w.value ? await Ha(qe, w.value, O, (D) => Z.value = D) : await Wa(() => O("?" + new URLSearchParams(le), "POST", he));
        w.value = void 0, U.value = le.folder, r.value = "", c.value = U.value, h.value = !1, b.value = void 0, await C(), g.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + x.name, e.picker && x.thumbnail && l("pick", x.id);
      });
    }
    function He(he) {
      y.value = "", I.value = { ...he }, S.value = !0;
    }
    async function et(he = !1) {
      const Y = I.value;
      he && !await Jt(e.t("فایل حذف شود؟ ", "Delete file? ") + Y.name) || L(async () => {
        await O(
          "/" + Y.id,
          he ? "DELETE" : "PUT",
          JSON.stringify({
            name: Y.name,
            folder: Y.folder,
            public: Y.public,
            alt: Y.alt,
            revision: Y.revision
          })
        ), S.value = !1, await C(), g.value = e.t("انجام شد.", "Done.");
      });
    }
    return (he, Y) => (u(), m("div", Pp, [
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
        N(vi, {
          modelValue: b.value,
          "onUpdate:modelValue": Y[0] || (Y[0] = (le) => b.value = le),
          disabled: p.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        N(Ze, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: U.value,
          "onUpdate:modelValue": Y[1] || (Y[1] = (le) => U.value = le),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? P("", !0) : (u(), ve(fl, {
          key: 0,
          kind: "switch",
          modelValue: M.value,
          "onUpdate:modelValue": Y[2] || (Y[2] = (le) => M.value = le)
        }, {
          default: ue(() => [
            K(f(e.t("دسترسی عمومی", "Public")), 1)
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
          onClick: Y[3] || (Y[3] = (le) => $("create"))
        }, f(e.t("پوشهٔ جدید", "New folder")), 9, Dp),
        c.value ? (u(), m("button", {
          key: 0,
          disabled: p.value,
          onClick: Y[4] || (Y[4] = (le) => $("rename"))
        }, f(e.t("تغییر مسیر پوشه", "Rename folder")), 9, qp)) : P("", !0),
        c.value && !z.value.length && !o.value ? (u(), m("button", {
          key: 1,
          disabled: p.value,
          onClick: Y[5] || (Y[5] = (le) => $("remove"))
        }, f(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, Lp)) : P("", !0),
        v("button", {
          disabled: p.value,
          "aria-pressed": se.value,
          onClick: Y[6] || (Y[6] = (le) => {
            se.value = !se.value, F.value = [];
          })
        }, f(se.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, Fp),
        F.value.length ? (u(), m("button", {
          key: 2,
          disabled: p.value,
          onClick: Y[7] || (Y[7] = (le) => $("move"))
        }, f(e.t("انتقال", "Move")) + " · " + f(F.value.length.toLocaleString(e.t("fa", "en"))), 9, Bp)) : P("", !0)
      ])),
      N(Kt, {
        modelValue: G.value,
        "onUpdate:modelValue": Y[10] || (Y[10] = (le) => G.value = le),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: ue(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: je(V, ["prevent"])
          }, [
            ce.value === "remove" ? (u(), m("p", zp, [
              K(f(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, f(c.value), 1)
            ])) : ce.value === "move" ? (u(), m("label", Wp, [
              K(f(e.t("مقصد", "Destination")), 1),
              N(Qe, null, {
                default: ue(() => [
                  be(v("select", {
                    "onUpdate:modelValue": Y[8] || (Y[8] = (le) => ge.value = le),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    v("option", Hp, f(e.t("ریشه", "Root")), 1),
                    (u(!0), m(q, null, oe(H.value, (le) => (u(), m("option", { key: le }, f(le), 1))), 128))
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
            y.value ? (u(), m("p", Kp, f(y.value), 1)) : P("", !0),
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
        (u(!0), m(q, null, oe(["", ...ie.value, ...z.value], (le) => (u(), m("button", {
          type: "button",
          "aria-pressed": c.value === le,
          disabled: p.value,
          onClick: (x) => ke(le)
        }, [
          N(Be, {
            name: "folder-open",
            size: 17
          }),
          K(f(le.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, Xp))), 256))
      ], 8, Gp)) : P("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: Y[15] || (Y[15] = je((le) => L(() => C()), ["prevent"]))
      }, [
        N(Ze, {
          modelValue: r.value,
          "onUpdate:modelValue": Y[11] || (Y[11] = (le) => r.value = le),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          K(f(e.t("پوشه", "Folder")), 1),
          N(Qe, null, {
            default: ue(() => [
              be(v("select", {
                "onUpdate:modelValue": Y[12] || (Y[12] = (le) => c.value = le),
                onChange: Y[13] || (Y[13] = (le) => ke(c.value))
              }, [
                v("option", Yp, f(e.t("همه", "All")), 1),
                (u(!0), m(q, null, oe(H.value, (le) => (u(), m("option", { key: le }, f(le), 1))), 128))
              ], 544), [
                [nt, c.value]
              ])
            ]),
            _: 1
          })
        ]),
        N(fl, {
          modelValue: h.value,
          "onUpdate:modelValue": Y[14] || (Y[14] = (le) => h.value = le)
        }, {
          default: ue(() => [
            K(f(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: p.value }, f(e.t("جست‌وجو در رسانه", "Find media")), 9, Qp)
      ], 32),
      y.value && !S.value && !G.value ? (u(), m("p", Zp, f(y.value), 1)) : P("", !0),
      v("p", _p, f(p.value ? e.t("در حال پردازش…", "Working…") : g.value), 1),
      v("div", ey, [
        (u(!0), m(q, null, oe(a.value, (le) => (u(), m("button", {
          key: le.id,
          type: "button",
          class: "asset",
          "aria-pressed": se.value ? F.value.includes(le) : void 0,
          onClick: (x) => X(le)
        }, [
          se.value ? (u(), m("span", ly, f(F.value.includes(le) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : P("", !0),
          le.thumbnail ? (u(), m("img", {
            key: 1,
            src: k(le.id) + "?thumb=1",
            alt: le.alt,
            loading: "lazy"
          }, null, 8, ay)) : (u(), m("bdi", ny, f(le.mime), 1)),
          Y[25] || (Y[25] = K()),
          v("bdi", null, f(le.name), 1),
          v("small", null, f(le.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + f(j(le.size + le.thumbnail)) + " · " + f(le.references) + " " + f(e.t("ارجاع", "links")), 1)
        ], 8, ty))), 128))
      ]),
      !o.value && !p.value ? (u(), m("p", iy, f(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : P("", !0),
      o.value > 30 ? (u(), m("div", sy, [
        v("button", {
          type: "button",
          disabled: !d.value,
          onClick: Y[16] || (Y[16] = (le) => L(() => C(d.value - 30)))
        }, f(e.t("قبلی", "Previous")), 9, oy),
        v("button", {
          type: "button",
          disabled: d.value + 30 >= o.value,
          onClick: Y[17] || (Y[17] = (le) => L(() => C(d.value + 30)))
        }, f(e.t("بعدی", "Next")), 9, uy)
      ])) : P("", !0),
      N(Kt, {
        modelValue: S.value,
        "onUpdate:modelValue": Y[24] || (Y[24] = (le) => S.value = le),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: ue(() => [
          I.value ? (u(), m("form", {
            key: 0,
            onSubmit: Y[23] || (Y[23] = je((le) => et(), ["prevent"]))
          }, [
            v("bdi", null, f(I.value.id), 1),
            I.value.thumbnail ? (u(), m("img", {
              key: 0,
              src: k(I.value.id) + "?thumb=1",
              alt: I.value.alt
            }, null, 8, ry)) : P("", !0),
            N(Ze, {
              required: "",
              modelValue: I.value.name,
              "onUpdate:modelValue": Y[18] || (Y[18] = (le) => I.value.name = le),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            N(Ze, {
              modelValue: I.value.folder,
              "onUpdate:modelValue": Y[19] || (Y[19] = (le) => I.value.folder = le),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            N(Ze, {
              modelValue: I.value.alt,
              "onUpdate:modelValue": Y[20] || (Y[20] = (le) => I.value.alt = le),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            N(fl, {
              modelValue: I.value.public,
              "onUpdate:modelValue": Y[21] || (Y[21] = (le) => I.value.public = le),
              disabled: !!I.value.references
            }, {
              default: ue(() => [
                K(f(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: k(I.value.id) + "?download=1"
            }, f(e.t("دریافت فایل", "Download")), 9, dy),
            y.value ? (u(), m("p", cy, f(y.value), 1)) : P("", !0),
            v("button", { disabled: p.value }, f(e.t("ذخیرهٔ فایل", "Save file")), 9, fy),
            v("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!I.value.references,
              onClick: Y[22] || (Y[22] = (le) => et(!0))
            }, f(e.t("حذف فایل", "Delete file")), 9, vy)
          ], 32)) : P("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Ka = /* @__PURE__ */ Wl({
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
        N(Kt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: ue(() => [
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
}, Ty = ["onUpdate:modelValue"], Uy = ["value"], Ay = { class: "pub-line" }, Ey = ["src"], Oy = ["onClick"], Ry = { key: 6 }, My = { class: "pub-line" }, Ny = ["onUpdate:modelValue", "aria-label"], jy = { class: "pub-check" }, Dy = ["disabled"], qy = ["href"], Ly = ["disabled"], Fy = {
  role: "status",
  "aria-live": "polite"
}, Mo = /* @__PURE__ */ Wl({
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
    }, i = T([]), s = T([]), o = T([]), d = T([]), r = T({}), c = T("page"), h = T("header"), p = T(!1), y = T(""), g = T(""), S = T(""), I = T(""), b = T({}), U = T({}), M = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function k($) {
      const V = $ ? { ...i.value.find((C) => C.id === $.id) || $ } : t ? {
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
      }, I.value = (V.tags || []).join("، ");
      for (const C of Object.keys(M)) {
        const w = V[C] ? new Date(V[C]) : null, Z = w ? new Date(w.getTime() - w.getTimezoneOffset() * 6e4).toISOString() : "";
        b.value[C] = Z.slice(0, 10), U.value[C] = Z.slice(11, 16) || "00:00";
      }
    }
    k();
    async function j($, V = "GET", C) {
      const w = await fetch($, {
        method: V,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: C ? JSON.stringify(C) : void 0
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
    async function O($) {
      if (!p.value) {
        p.value = !0, y.value = "";
        try {
          await $();
        } catch (V) {
          y.value = V.message;
        } finally {
          p.value = !1;
        }
      }
    }
    async function L() {
      const [$, V, C] = await Promise.all([
        j(l),
        j("/api/v1/catalog/taxonomy"),
        t ? j("/api/v1/content") : null
      ]);
      i.value = $, o.value = V.terms, s.value = C || $, await F();
    }
    async function F() {
      const $ = await j(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(S.value)
      ), V = d.value.filter(
        (C) => {
          var w;
          return r.value.target === C.id || ((w = r.value.products) == null ? void 0 : w.includes(C.id));
        }
      );
      d.value = [
        ...new Map([...V, ...$].map((C) => [C.id, C])).values()
      ];
    }
    function se($) {
      t ? h.value = $ : c.value = $, g.value = "", y.value = "", k();
    }
    const ce = te(
      () => i.value.filter(
        ($) => t ? $.location === h.value : $.kind === c.value
      )
    );
    function ge($, V) {
      const C = [$.title || $.name];
      let w = $.parent;
      for (; w && C.length < 10; ) {
        const Z = V.find((qe) => qe.id === w);
        if (!Z) break;
        C.unshift(Z.title || Z.name), w = Z.parent;
      }
      return C.join(" / ");
    }
    const G = te(() => {
      const $ = t ? ce.value : i.value.filter((We) => We.kind === "category"), V = /* @__PURE__ */ new Map(), C = new Set($.map((We) => We.id));
      for (const We of $) {
        const Ue = C.has(We.parent) ? We.parent : "";
        V.has(Ue) || V.set(Ue, []), V.get(Ue).push(We);
      }
      const w = [], Z = /* @__PURE__ */ new Set();
      function qe(We, Ue, Pe) {
        for (const He of (V.get(We) || []).sort((et, he) => et.position - he.position || et.title.localeCompare(he.title, "fa"))) {
          if (Z.has(He.id)) continue;
          Z.add(He.id);
          const et = Pe || He.id === r.value.id;
          w.push({ ...He, depth: Ue, omit: et, label: ge(He, $), branch: V.has(He.id) }), qe(He.id, Ue + 1, et);
        }
      }
      return qe("", 0, !1), w;
    }), H = te(() => G.value.filter(($) => !$.omit)), z = te(() => (t || c.value === "category" ? G.value : ce.value.map((V) => ({ ...V, label: ge(V, i.value), depth: 0 }))).filter((V) => Rt(V.label).includes(Rt(g.value))));
    function ie($) {
      const V = $ === "product" ? d.value : $ === "brand" || $ === "category" ? o.value.filter((w) => w.kind === $) : s.value.filter(
        (w) => w.kind === ($ === "topic" ? "category" : $)
      ), C = V.map((w) => ({ value: w.id, label: ge(w, V) }));
      if ($ === "product")
        for (const w of t ? [r.value.target] : r.value.products || [])
          w && !C.some((Z) => Z.value === w) && C.push({
            value: w,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + w.slice(0, 8)
          });
      return C;
    }
    async function ke($ = !1) {
      if (!$ && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        y.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const V = { ...r.value };
      delete V.label, !($ && !await Jt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && O(async () => {
        if (!t) {
          V.tags = I.value.split(/[,،]/).map((C) => C.trim()).filter(Boolean);
          for (const C of Object.keys(M))
            V[C] = b.value[C] ? (/* @__PURE__ */ new Date(
              b.value[C] + "T" + (U.value[C] || "00:00")
            )).toISOString() : null;
        }
        await j(
          l + (V.id ? "/" + V.id : ""),
          $ ? "DELETE" : V.id ? "PUT" : "POST",
          $ ? { revision: V.revision } : V
        ), k(), await L(), y.value = $ ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function X($) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[$.kind] + "/" + encodeURIComponent($.slug);
    }
    return ($, V) => (u(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: V[25] || (V[25] = je((C) => C.target.open && O(L), ["self"]))
    }, [
      v("summary", null, f(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (u(!0), m(q, null, oe(t ? n : a, (C, w) => (u(), m("button", {
          "aria-pressed": w === (t ? h.value : c.value),
          onClick: (Z) => se(String(w))
        }, f(C), 9, hy))), 256))
      ]),
      v("div", py, [
        v("div", null, [
          be(v("input", {
            type: "search",
            "onUpdate:modelValue": V[0] || (V[0] = (C) => g.value = C),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, yy), [
            [ze, g.value]
          ]),
          v("div", gy, [
            v("button", {
              class: "link",
              onClick: V[1] || (V[1] = (C) => k())
            }, f(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: V[2] || (V[2] = (C) => O(L))
            }, f(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !z.value.length && !p.value ? (u(), m("p", by, f(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : P("", !0),
          v("ul", null, [
            (u(!0), m(q, null, oe(z.value, (C) => (u(), m("li", {
              key: C.id,
              class: it({ child: C.depth }),
              style: rl({ paddingInlineStart: Math.min(C.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (w) => k(C),
                "aria-pressed": r.value.id === C.id
              }, [
                v("bdi", {
                  title: C.label
                }, [
                  C.depth ? (u(), m("span", Cy, "↳ ")) : P("", !0),
                  K(f(C.depth && !g.value ? C.title : C.label), 1)
                ], 8, wy),
                v("small", null, f(C.published ? C.start && Date.parse(C.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : C.end && Date.parse(C.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, ky)
            ], 6))), 128))
          ])
        ]),
        (u(), m("form", {
          onSubmit: V[24] || (V[24] = je((C) => ke(), ["prevent"])),
          key: r.value.id || c.value + h.value
        }, [
          v("label", null, [
            K(f(e.t("عنوان", "Title")), 1),
            be(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": V[3] || (V[3] = (C) => r.value.title = C),
              dir: "auto"
            }, null, 512), [
              [ze, r.value.title]
            ])
          ]),
          t ? (u(), m(q, { key: 0 }, [
            v("label", null, [
              K(f(e.t("نوع مقصد", "Destination type")), 1),
              N(Qe, null, {
                default: ue(() => [
                  be(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": V[4] || (V[4] = (C) => r.value.kind = C),
                    onChange: V[5] || (V[5] = (C) => {
                      r.value.target = "", r.value.auto = !1;
                    })
                  }, [
                    (u(), m(q, null, oe(a, (C, w) => v("option", { value: w }, f(C), 9, $y)), 64))
                  ], 544), [
                    [nt, r.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            r.value.kind === "link" ? (u(), m("label", Sy, [
              K(f(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              be(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": V[6] || (V[6] = (C) => r.value.target = C),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [ze, r.value.target]
              ])
            ])) : P("", !0)
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("label", null, [
              K(f(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              be(v("input", {
                name: "slug",
                "onUpdate:modelValue": V[7] || (V[7] = (C) => r.value.slug = C),
                dir: "auto"
              }, null, 512), [
                [ze, r.value.slug]
              ])
            ]),
            c.value === "banner" ? (u(), m("label", xy, [
              K(f(e.t("پیوند بنر", "Banner URL")), 1),
              be(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": V[8] || (V[8] = (C) => r.value.link = C)
              }, null, 512), [
                [ze, r.value.link]
              ])
            ])) : (u(), m(q, { key: 1 }, [
              v("label", null, [
                K(f(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                be(v("textarea", {
                  "onUpdate:modelValue": V[9] || (V[9] = (C) => r.value.summary = C),
                  rows: "2"
                }, null, 512), [
                  [ze, r.value.summary]
                ])
              ]),
              v("label", null, [
                K(f(e.t("متن", "Body")), 1),
                be(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": V[10] || (V[10] = (C) => r.value.body = C),
                  rows: "6"
                }, null, 512), [
                  [ze, r.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (u(), m(q, { key: 2 }, [
              v("label", null, [
                K(f(e.t("نویسنده", "Author")), 1),
                be(v("input", {
                  "onUpdate:modelValue": V[11] || (V[11] = (C) => r.value.author = C)
                }, null, 512), [
                  [ze, r.value.author]
                ])
              ]),
              v("label", null, [
                K(f(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                be(v("input", {
                  "onUpdate:modelValue": V[12] || (V[12] = (C) => I.value = C)
                }, null, 512), [
                  [ze, I.value]
                ])
              ])
            ], 64)) : P("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (u(), ve(Wt, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": V[13] || (V[13] = (C) => r.value.parent = C),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...H.value.map((C) => ({ label: C.label, value: C.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : P("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (u(), m(q, { key: 3 }, [
            v("div", Vy, [
              be(v("input", {
                "onUpdate:modelValue": V[14] || (V[14] = (C) => S.value = C),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: V[15] || (V[15] = nl(je((C) => O(F), ["prevent"]), ["enter"]))
              }, null, 40, Iy), [
                [ze, S.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: V[16] || (V[16] = (C) => O(F))
              }, f(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? P("", !0) : (u(), ve(Wt, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": V[17] || (V[17] = (C) => r.value.products = C),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: ie("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : P("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (u(), m(q, { key: 4 }, [
            N(Wt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": V[18] || (V[18] = (C) => r.value.target = C),
              options: ie(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (u(), m("label", Py, [
              be(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": V[19] || (V[19] = (C) => r.value.auto = C)
              }, null, 512), [
                [Fa, r.value.auto]
              ]),
              K(f(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : P("", !0)
          ], 64)) : P("", !0),
          !t && c.value === "collection" ? (u(), m(q, { key: 5 }, [
            (u(), m(q, null, oe(["category", "brand"], (C) => v("label", null, [
              K(f(C === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              N(Qe, null, {
                default: ue(() => [
                  be(v("select", {
                    "onUpdate:modelValue": (w) => r.value[C] = w
                  }, [
                    V[26] || (V[26] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, oe(ie(C), (w) => (u(), m("option", {
                      value: w.value
                    }, f(w.label), 9, Uy))), 256))
                  ], 8, Ty), [
                    [nt, r.value[C]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            v("label", null, [
              K(f(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              be(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": V[20] || (V[20] = (C) => r.value.maxPrice = C)
              }, null, 512), [
                [
                  ze,
                  r.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : P("", !0),
          (u(!0), m(q, null, oe(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (C) => (u(), m("div", Ay, [
            r.value[C] ? (u(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[C] + "?thumb=1",
              alt: ""
            }, null, 8, Ey)) : P("", !0),
            N(Ka, {
              t: e.t,
              label: C === "icon" ? e.t("انتخاب آیکون", "Pick icon") : C === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (w) => r.value[C] = w
            }, null, 8, ["t", "label", "onPick"]),
            r.value[C] ? (u(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (w) => r.value[C] = ""
            }, f(e.t("برداشتن", "Remove")), 9, Oy)) : P("", !0)
          ]))), 256)),
          v("label", null, [
            K(f(e.t("ترتیب", "Position")), 1),
            be(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": V[21] || (V[21] = (C) => r.value.position = C),
              required: ""
            }, null, 512), [
              [
                ze,
                r.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? P("", !0) : (u(), m("details", Ry, [
            v("summary", null, f(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (u(), m(q, null, oe(M, (C, w) => v("div", My, [
              N(za, {
                modelValue: b.value[w],
                "onUpdate:modelValue": (Z) => b.value[w] = Z,
                label: C,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              be(v("input", {
                type: "time",
                "onUpdate:modelValue": (Z) => U.value[w] = Z,
                "aria-label": C
              }, null, 8, Ny), [
                [ze, U.value[w]]
              ])
            ])), 64))
          ])),
          v("label", jy, [
            be(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": V[22] || (V[22] = (C) => r.value.published = C)
            }, null, 512), [
              [Fa, r.value.published]
            ]),
            K(f(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: p.value }, f(e.t("ذخیره تغییرها", "Save entry")), 9, Dy),
          !t && r.value.id && r.value.published && c.value !== "banner" ? (u(), m("a", {
            key: 7,
            href: X(r.value),
            target: "_blank",
            rel: "noopener"
          }, f(e.t("مشاهده در فروشگاه", "Open storefront")), 9, qy)) : P("", !0),
          r.value.id ? (u(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: p.value,
            onClick: V[23] || (V[23] = (C) => ke(!0))
          }, f(e.t("حذف مورد", "Delete entry")), 9, Ly)) : P("", !0),
          v("p", Fy, f(p.value ? e.t("در حال دریافت…", "Loading…") : y.value), 1)
        ], 32))
      ])
    ], 40, my));
  }
}), By = (e) => () => pe(Mo, { t: e, module: "content" }), zy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    var y, g;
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
    ], o = new Set((g = (y = document.querySelector("#app")) == null ? void 0 : y.dataset.pages) == null ? void 0 : g.split(/\s+/)), d = T({}), r = T({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function c(S, I) {
      location.hash = I + "?item=" + encodeURIComponent(S.id);
    }
    async function h(S) {
      var U, M;
      const I = S.filter((k) => !(k.id in d.value)).map((k) => k.id);
      if (o.has("popular") && I.length) {
        for (const k of I) d.value[k] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(I.map((k) => ["item", k]))).then((k) => k.ok ? k.json() : null).then((k) => {
          if (k != null && k.counts) for (const j of I) d.value[j] = k.counts[j] ?? 0;
        }).catch(() => {
        });
      }
      const b = new URLSearchParams();
      for (const k of S) !k.photo && !(k.id in r.value) && (r.value[k.id] = null, b.append("preview", k.id));
      if (b.size)
        try {
          const k = await fetch("/api/v1/catalog/variants?" + b);
          if (!k.ok) throw Error();
          for (const j of (await k.json()).rows) r.value[j.item.id] = ((M = (U = j.images) == null ? void 0 : U[0]) == null ? void 0 : M.url) || null;
        } catch {
        }
    }
    const p = te(() => t.rows.map((S) => {
      var I, b;
      return {
        likes: d.value[S.item.id] ?? "—",
        id: S.item.id,
        title: S.item.title,
        code: S.item.code,
        price: S.price / (i ? 10 : 1),
        stock: S.item.totalInventory,
        barcode: S.item.barcode,
        photo: ((b = (I = S.images) == null ? void 0 : I[0]) == null ? void 0 : b.url) || r.value[S.item.id],
        state: S.item.isActive ? S.item.isSellable ? S.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: S
      };
    }));
    return (S, I) => (u(), ve(Vl, {
      "action-width": 198,
      onVisible: h,
      rows: p.value,
      columns: s,
      locale: B(a),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: ue(() => [
        N(at, {
          class: "add-action",
          onClick: I[0] || (I[0] = (b) => l())
        }, {
          default: ue(() => [
            K(f(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": ue(({ row: b }) => [
        v("span", {
          class: it(["state-chip", b.source.item.isActive && b.source.item.isSellable && b.stock > 0 ? "success" : "warning"])
        }, f(b.state), 3)
      ]),
      "cell-price": ue(({ value: b }) => [
        K(f(B(n).format(b)), 1)
      ]),
      "cell-stock": ue(({ value: b }) => [
        K(f(B(n).format(b)), 1)
      ]),
      actions: ue(({ row: b }) => [
        v("div", mg, [
          B(o).has("ratings") ? (u(), ve(xt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (U) => c(b, "ratings")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          B(o).has("reviews") ? (u(), ve(xt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (U) => c(b, "reviews")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          N(xt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + b.title,
            onClick: (U) => S.$emit("edit", b.source)
          }, null, 8, ["label", "onClick"]),
          N(xt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + b.title,
            onClick: (U) => S.$emit("remove", b.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function pg(e) {
  const t = T(""), l = T(), a = T([]), n = T([]), i = T(), s = T(""), o = T(!1);
  async function d(y) {
    if (!(o.value || !await Jt(e("این قلم حذف شود؟ ", "Delete this item? ") + y.item.title + " · " + y.item.code))) {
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
    a.value = g.rows, n.value = g.units;
  }
  function c() {
    var g;
    const y = location.hash.slice(1);
    if (y === "products" && (i.value = void 0), y.startsWith("products-edit-")) {
      i.value = a.value.find((I) => I.item.id === y.slice(14)), l.value = void 0, t.value = "";
      const S = i.value;
      S && !((g = S.images) != null && g.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(S.item.id)).then((I) => I.json()).then((I) => {
        var b, U, M;
        i.value === S && (t.value = ((M = (U = (b = I.rows[0]) == null ? void 0 : b.images) == null ? void 0 : U[0]) == null ? void 0 : M.url) || "");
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
  async function h(y) {
    y.preventDefault();
    const g = i.value;
    if (!g || o.value) return;
    const S = new FormData(y.target), I = (U) => S.get(U) === "" ? null : Number(S.get(U)), b = {
      Media: l.value,
      Revision: g.revision,
      Code: S.get("code"),
      Barcode: S.get("barcode") || null,
      IsActive: S.has("active"),
      IsSellable: S.has("sellable"),
      Price: I("price"),
      Stock: I("stock"),
      TaxRate: I("tax"),
      DutyRate: I("duty"),
      PrimaryUnitId: S.get("primary") || null,
      SecondaryUnitId: S.get("secondary") || null,
      UnitsRatio: I("ratio"),
      ConsumerFee: I("consumerFee"),
      Weight: I("weight"),
      Volume: I("volume")
    };
    o.value = !0;
    try {
      const U = await fetch("/api/v1/catalog/variants/" + g.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(b) });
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
  function p(y) {
    var U, M;
    const g = y.item, S = (k, j, O, L = "number", F = {}) => pe("label", [k, pe("input", { type: L, name: j, value: O, dir: "ltr", min: 0, step: "any", ...F })]), I = (k, j, O) => pe("label", [k, pe(Qe, {}, () => pe("select", { name: j, value: (O == null ? void 0 : O.id) || "" }, [pe("option", { value: "" }, "—"), ...n.value.map((L) => pe("option", { value: L.id }, L.title))]))]), b = (k, j, O) => pe("label", { class: "check" }, [pe("input", { type: "checkbox", name: k, checked: O }), j]);
    return pe("form", { key: g.id, onSubmit: h }, [
      pe("h2", g.title),
      t.value && !((U = l.value) != null && U.length) ? pe("img", { src: t.value, alt: g.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : pe("div", { class: "gallery" }, (l.value ?? ((M = y.images) == null ? void 0 : M.map((k) => k.url)) ?? []).map((k, j, O) => pe("div", { key: k }, [
        pe("img", { src: k, alt: g.title, width: 72, height: 72 }),
        pe("button", { type: "button", class: "link", disabled: j === 0, onClick: () => l.value = [k, ...O.filter((L) => L !== k)] }, e("تصویر اصلی", "Cover")),
        pe("button", { type: "button", class: "link", onClick: () => l.value = O.filter((L) => L !== k) }, e("برداشتن", "Remove"))
      ]))),
      pe(Ka, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (k) => {
        var O;
        const j = l.value ?? ((O = y.images) == null ? void 0 : O.map((L) => L.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...j, "/media/library/" + k]));
      } }),
      pe("div", { class: "pair" }, [S(e("کد کالا", "SKU"), "code", g.code, "text", { required: !0 }), S(e("بارکد", "Barcode"), "barcode", g.barcode, "text")]),
      pe("div", { class: "pair" }, [S(e("قیمت به ریال", "Price in IRR"), "price", y.price, "number", { required: !0, min: 1, step: 1 }), S(e("موجودی", "Stock"), "stock", g.totalInventory, "number", { required: !0, step: 1 })]),
      pe("div", { class: "pair" }, [I(e("واحد اصلی", "Primary unit"), "primary", g.primaryUnit), I(e("واحد دوم", "Secondary unit"), "secondary", g.secondaryUnit)]),
      pe("div", { class: "pair" }, [S(e("وزن", "Weight"), "weight", g.weight), S(e("حجم", "Volume"), "volume", g.volume)]),
      S(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", g.consumerFee),
      S(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", g.unitsRatio),
      pe("div", { class: "pair" }, [S(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", g.taxRate), S(e("نرخ عوارض", "Duty rate"), "duty", g.dutyRate)]),
      pe("div", { class: "pair" }, [b("active", e("فعال", "Active"), g.isActive), b("sellable", e("قابل فروش", "Sellable"), g.isSellable)]),
      pe("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      pe("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => pe("section", { id: "products" }, [
    s.value ? pe("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : pe(hg, { rows: a.value, t: e, onRemove: d, onEdit: (y) => {
      s.value = "", location.hash = "products-edit-" + y.item.id;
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
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), a = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), n = T([]), i = T(!1), s = T(""), o = T(""), d = T(), r = T(""), c = T(!1), h = T(), p = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let y = 0;
    async function g() {
      var k, j;
      const [I, b] = location.hash.slice(1).split("?"), U = ++y;
      if (I !== e.kind) return;
      const M = o.value = new URLSearchParams(b).get("item") || "";
      i.value = !0, s.value = "", n.value = [], d.value = null;
      try {
        const O = await Je(l + "?authors=1&item=" + encodeURIComponent(M)), L = t ? O.reviews : O, F = new Set(L.map((ge) => t ? ge.item : ge.kind === "product" ? ge.key : null).filter(Boolean));
        M && F.add(M);
        const se = new URLSearchParams();
        for (const ge of F) se.append("preview", ge);
        const ce = /* @__PURE__ */ new Map();
        if (se.size) {
          const ge = await Je("/api/v1/catalog/variants?" + se).catch(() => null);
          for (const G of (ge == null ? void 0 : ge.rows) || []) ce.set(G.item.id, { title: G.item.title, code: G.item.code, photo: (j = (k = G.images) == null ? void 0 : k[0]) == null ? void 0 : j.url });
        }
        if (U !== y) return;
        d.value = ce.get(M), n.value = L.map((ge, G) => {
          var H, z, ie, ke;
          return { ...ge, ...ce.get(ge.item || ge.key) || { title: ((z = (H = O.items) == null ? void 0 : H[G]) == null ? void 0 : z.name) || (ge.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((ke = (ie = O.items) == null ? void 0 : ie[G]) == null ? void 0 : ke.code) || "–" }, author: ge.author || e.t("مشتری", "Customer"), score: "★".repeat(ge.stars || 0) };
        }), M || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: L.length }));
      } catch {
        U === y && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        U === y && (i.value = !1);
      }
    }
    async function S(I, b) {
      if (!(i.value || b === !1 && !await Jt(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await Je(l + "/" + I.id, "put", b === void 0 ? { reply: r.value.trim() } : { approve: b }), c.value = !1, await g();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return Tt(() => {
      window.addEventListener("hashchange", g), g();
    }), Gt(() => {
      y++, window.removeEventListener("hashchange", g);
    }), (I, b) => {
      var U, M, k;
      return u(), m("section", { id: e.kind }, [
        v("h2", null, f(B(a)), 1),
        o.value ? (u(), m("div", Cg, [
          (U = d.value) != null && U.photo ? (u(), m("img", {
            key: 0,
            src: d.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, $g)) : P("", !0),
          v("strong", null, f((M = d.value) == null ? void 0 : M.title) + " · " + f((k = d.value) == null ? void 0 : k.code), 1),
          v("a", {
            href: "#" + e.kind
          }, f(e.t("همه", "All")), 9, Sg),
          v("a", xg, f(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : P("", !0),
        s.value && !c.value ? (u(), m("p", Vg, f(s.value), 1)) : i.value ? (u(), m("p", Ig, f(e.t("در حال دریافت…", "Loading…")), 1)) : n.value.length ? (u(), ve(Vl, {
          key: 3,
          columns: p,
          rows: n.value,
          title: B(a),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: ue(({ row: j }) => [
            v("div", Pg, [
              t ? (u(), ve(xt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (O) => {
                  h.value = j, r.value = j.reply || "", c.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : P("", !0),
              N(xt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (O) => S(j, !0)
              }, null, 8, ["label", "onClick"]),
              N(xt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (O) => S(j, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (u(), m("p", Tg, f(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (u(), ve(Kt, {
          key: 5,
          modelValue: c.value,
          "onUpdate:modelValue": b[2] || (b[2] = (j) => c.value = j),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: ue(() => {
            var j;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: b[1] || (b[1] = je((O) => S(h.value), ["prevent"]))
              }, [
                v("blockquote", null, f((j = h.value) == null ? void 0 : j.text), 1),
                v("label", null, [
                  K(f(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  be(v("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": b[0] || (b[0] = (O) => r.value = O)
                  }, null, 512), [
                    [ze, r.value]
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
}, ob = ["aria-pressed", "onClick"], ub = { key: 0 }, rb = ["value"], db = { key: 0 }, cb = { key: 1 }, fb = ["value"], vb = ["onUpdate:modelValue"], mb = ["value"], hb = ["onUpdate:modelValue", "inputmode"], pb = /* @__PURE__ */ Wl({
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
    ], a = T("category"), n = T([]), i = T([]), s = T(), o = T(""), d = T(!1), r = T(""), c = T(""), h = T(!1), p = T([]), y = T(), g = T(), S = T(""), I = T(""), b = te(() => {
      const X = [];
      function $(V, C) {
        for (const w of V) {
          const Z = C + w.name;
          X.push({ id: w.id, name: Z }), $(w.children || [], Z + " / ");
        }
      }
      return $(i.value, ""), X;
    }), U = te(() => n.value.filter((X) => X.kind === "brand")), M = te(() => n.value.filter((X) => X.kind === "attribute")), k = te(() => {
      const X = new Map(b.value.map(($) => [$.id, $.name]));
      return n.value.filter(($) => $.kind === a.value).map(($) => {
        var V;
        return {
          id: $.id,
          name: $.name,
          slug: $.slug,
          position: $.position,
          parent: X.get($.parent || "") || e.t("ریشه", "Root"),
          type: ((V = l.find(([C]) => C === $.type)) == null ? void 0 : V[1]) || "—"
        };
      });
    }), j = te(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...a.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...a.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function O(X) {
      var C;
      const $ = new Map(n.value.map((w) => [w.id, w.parent])), V = /* @__PURE__ */ new Set();
      for (; X && !V.has(X); ) {
        if (X === ((C = s.value) == null ? void 0 : C.id)) return !0;
        V.add(X), X = $.get(X) || "";
      }
      return !1;
    }
    async function L(X, $ = "GET", V) {
      const C = await fetch("/api/v1/catalog/" + X, {
        method: $,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(V),
        cache: "no-store"
      });
      if (!C.ok) throw C.status;
      if (C.status !== 204) return C.json();
    }
    async function F(X) {
      if (!d.value) {
        d.value = !0, r.value = "", c.value = "";
        try {
          await X();
        } catch ($) {
          c.value = $ === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : $ === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : $ === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          d.value = !1;
        }
      }
    }
    async function se() {
      const X = await L("taxonomy");
      n.value = X.terms, i.value = X.tree, h.value = !0;
    }
    function ce(X = "") {
      var V;
      const $ = n.value.find((C) => C.id === X);
      s.value = $ ? { ...$, parent: $.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: a.value,
        ...a.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((V = $ == null ? void 0 : $.options) == null ? void 0 : V.join(`
`)) || "";
    }
    function ge(X) {
      F(async () => {
        a.value = X, s.value = void 0, y.value = void 0, g.value = void 0, await se(), X === "group" && await z("");
      });
    }
    function G() {
      F(async () => {
        const X = { ...s.value };
        X.kind === "attribute" && (X.options = X.type === "choice" ? o.value.split(/\r?\n/).map(($) => $.trim()).filter(Boolean) : []), await L(X.id ? "terms/" + X.id : "terms", X.id ? "PUT" : "POST", X), s.value = void 0, await se(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function H(X) {
      const $ = n.value.find((V) => V.id === X);
      await Jt(e.t("حذف شود؟ ", "Delete? ") + $.name) && F(async () => {
        await L("terms/" + $.id, "DELETE", { revision: $.revision }), s.value = void 0, await se(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function z(X) {
      const $ = await L(
        "groups?" + (X ? "after=" + X + "&" : "") + "q=" + encodeURIComponent(S.value)
      );
      p.value = $, I.value = X, y.value = void 0, g.value = void 0;
    }
    function ie(X) {
      F(async () => {
        const $ = await L("groups/" + X.id);
        y.value = X, g.value = $;
      });
    }
    function ke() {
      F(async () => {
        const X = g.value, $ = Object.fromEntries(
          Object.entries(X.values).filter(([, V]) => V == null ? void 0 : V.trim())
        );
        await L("groups/" + y.value.id, "PUT", {
          ...X,
          values: $,
          primary: X.categories.length === 1 ? X.categories[0] : X.categories.length ? X.primary : ""
        }), X.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (X, $) => {
      var V, C;
      return u(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: $[21] || ($[21] = (w) => {
          w.target.open && !h.value && ge("category");
        })
      }, [
        v("summary", null, f(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        s.value ? (u(), m("div", Kg, [
          v("strong", null, f(s.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + f((V = t.find((w) => w[0] === a.value)) == null ? void 0 : V[1]), 1),
          v("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: $[2] || ($[2] = (w) => s.value = void 0)
          }, [
            N(Be, { name: "chevron-left" })
          ], 8, Jg)
        ])) : (u(), m("div", Bg, [
          N(Qe, null, {
            default: ue(() => [
              v("select", {
                class: "resource-list",
                value: a.value,
                disabled: d.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: $[0] || ($[0] = (w) => ge(w.target.value))
              }, [
                (u(), m(q, null, oe(t, ([w, Z]) => v("option", {
                  key: w,
                  value: w
                }, f(Z), 9, Wg)), 64))
              ], 40, zg)
            ]),
            _: 1
          }),
          a.value !== "group" ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: d.value,
            onClick: $[1] || ($[1] = (w) => ce())
          }, [
            N(Be, { name: "plus" }),
            K(f(e.t("افزودن", "Add")), 1)
          ], 8, Hg)) : P("", !0)
        ])),
        c.value ? (u(), m("p", Gg, f(c.value), 1)) : P("", !0),
        r.value ? (u(), m("p", Xg, f(r.value), 1)) : P("", !0),
        h.value ? (u(), m("div", {
          key: 4,
          class: "tax-grid",
          inert: d.value
        }, [
          a.value !== "group" ? (u(), m(q, { key: 0 }, [
            s.value ? (u(), m("form", {
              key: s.value.id,
              class: "term-editor",
              onSubmit: je(G, ["prevent"])
            }, [
              N(Ze, {
                modelValue: s.value.name,
                "onUpdate:modelValue": $[4] || ($[4] = (w) => s.value.name = w),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              N(Ze, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": $[5] || ($[5] = (w) => s.value.slug = w),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              N(Ze, {
                modelValue: s.value.position,
                "onUpdate:modelValue": $[6] || ($[6] = (w) => s.value.position = w),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              a.value === "category" ? (u(), m("label", Qg, [
                K(f(e.t("والد", "Parent")), 1),
                N(Qe, null, {
                  default: ue(() => [
                    be(v("select", {
                      "onUpdate:modelValue": $[7] || ($[7] = (w) => s.value.parent = w)
                    }, [
                      v("option", Zg, f(e.t("ریشه", "Root")), 1),
                      (u(!0), m(q, null, oe(b.value, (w) => (u(), m("option", {
                        key: w.id,
                        disabled: O(w.id),
                        value: w.id
                      }, f(w.name), 9, _g))), 128))
                    ], 512), [
                      [nt, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              a.value !== "attribute" ? (u(), m("div", eb, [
                N(Ze, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": $[8] || ($[8] = (w) => s.value.image = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                N(Ze, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": $[9] || ($[9] = (w) => s.value.icon = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                N(Ka, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: $[10] || ($[10] = (w) => {
                    s.value && (s.value.image = w);
                  })
                }, null, 8, ["t", "label"]),
                N(Ka, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: $[11] || ($[11] = (w) => {
                    s.value && (s.value.icon = w);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (u(), m("small", tb, "media/taxonomy/" + f(s.value.image) + ".webp", 1)) : P("", !0),
                s.value.icon ? (u(), m("small", lb, "media/icons/" + f(s.value.icon) + ".webp", 1)) : P("", !0)
              ])) : (u(), m(q, { key: 2 }, [
                v("label", null, [
                  K(f(e.t("نوع مقدار", "Value type")), 1),
                  N(Qe, null, {
                    default: ue(() => [
                      be(v("select", {
                        "onUpdate:modelValue": $[12] || ($[12] = (w) => s.value.type = w)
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
                  K(f(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  be(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": $[13] || ($[13] = (w) => o.value = w)
                  }, null, 512), [
                    [ze, o.value]
                  ])
                ])) : P("", !0)
              ], 64)),
              v("div", ib, [
                v("button", sb, [
                  N(Be, { name: "check" }),
                  K(f(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (u(), ve(Vl, {
              key: a.value,
              columns: j.value,
              rows: k.value,
              title: (C = t.find((w) => w[0] === a.value)) == null ? void 0 : C[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: $[3] || ($[3] = (w) => ce(w.id))
            }, {
              actions: ue(({ row: w }) => [
                N(xt, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (Z) => ce(w.id)
                }, null, 8, ["label", "onClick"]),
                N(xt, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (Z) => H(w.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: $[15] || ($[15] = je((w) => F(() => z("")), ["prevent"]))
              }, [
                N(Ze, {
                  modelValue: S.value,
                  "onUpdate:modelValue": $[14] || ($[14] = (w) => S.value = w),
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
                      "aria-pressed": w.id === ((Z = y.value) == null ? void 0 : Z.id),
                      onClick: (qe) => ie(w)
                    }, f(w.name) + " · " + f(w.id), 9, ob)
                  ]);
                }), 128))
              ]),
              p.value.length ? P("", !0) : (u(), m("p", ub, f(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              I.value ? (u(), m("button", {
                key: 1,
                class: "link",
                onClick: $[16] || ($[16] = (w) => F(() => z("")))
              }, f(e.t("از ابتدا", "First page")), 1)) : P("", !0),
              p.value.length === 50 ? (u(), m("button", {
                key: 2,
                onClick: $[17] || ($[17] = (w) => F(() => z(p.value.at(-1).id)))
              }, f(e.t("ادامه", "More")), 1)) : P("", !0)
            ]),
            g.value && y.value ? (u(), m("form", {
              key: 0,
              onSubmit: je(ke, ["prevent"])
            }, [
              v("h2", null, f(y.value.name), 1),
              v("label", null, [
                K(f(e.t("برند", "Brand")), 1),
                N(Qe, null, {
                  default: ue(() => [
                    be(v("select", {
                      "onUpdate:modelValue": $[18] || ($[18] = (w) => g.value.brand = w)
                    }, [
                      $[22] || ($[22] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, oe(U.value, (w) => (u(), m("option", {
                        key: w.id,
                        value: w.id
                      }, f(w.name), 9, rb))), 128))
                    ], 512), [
                      [nt, g.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              b.value.length ? (u(), m("fieldset", db, [
                v("legend", null, f(e.t("دسته‌ها", "Categories")), 1),
                (u(!0), m(q, null, oe(b.value, (w) => (u(), ve(fl, {
                  key: w.id,
                  value: w.id,
                  modelValue: g.value.categories,
                  "onUpdate:modelValue": $[19] || ($[19] = (Z) => g.value.categories = Z)
                }, {
                  default: ue(() => [
                    K(f(w.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : P("", !0),
              g.value.categories.length > 1 ? (u(), m("label", cb, [
                K(f(e.t("دستهٔ اصلی", "Primary category")), 1),
                N(Qe, null, {
                  default: ue(() => [
                    be(v("select", {
                      required: "",
                      "onUpdate:modelValue": $[20] || ($[20] = (w) => g.value.primary = w)
                    }, [
                      (u(!0), m(q, null, oe(b.value.filter(
                        (w) => g.value.categories.includes(w.id)
                      ), (w) => (u(), m("option", {
                        key: w.id,
                        value: w.id
                      }, f(w.name), 9, fb))), 128))
                    ], 512), [
                      [nt, g.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              (u(!0), m(q, null, oe(M.value, (w) => (u(), m("label", {
                key: w.id
              }, [
                K(f(w.name) + " ", 1),
                w.type === "choice" || w.type === "boolean" ? (u(), ve(Qe, { key: 0 }, {
                  default: ue(() => [
                    be(v("select", {
                      "onUpdate:modelValue": (Z) => g.value.values[w.id] = Z
                    }, [
                      $[23] || ($[23] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, oe(w.type === "choice" ? w.options : ["true", "false"], (Z) => (u(), m("option", {
                        key: Z,
                        value: Z
                      }, f(w.type === "boolean" ? Z === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : Z), 9, mb))), 128))
                    ], 8, vb), [
                      [nt, g.value.values[w.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : be((u(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (Z) => g.value.values[w.id] = Z,
                  inputmode: w.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, hb)), [
                  [ze, g.value.values[w.id]]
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
}, Symbol.toStringTag, { value: "Module" })), wb = { class: "home-editor" }, Cb = ["disabled"], $b = ["onUpdate:modelValue"], Sb = ["onUpdate:modelValue"], xb = { key: 0 }, Vb = ["onUpdate:modelValue", "required"], Ib = { value: "" }, Pb = ["value"], Tb = ["value"], Ub = ["disabled", "onClick"], Ab = ["disabled", "onClick"], Eb = ["onClick"], Ob = ["disabled", "onClick"], Rb = ["onClick"], Mb = ["value"], Nb = ["disabled"], jb = { role: "status" }, Db = ["disabled"], is = "/api/v1/themes/home", qb = /* @__PURE__ */ Wl({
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
          fetch(is),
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
        const c = await fetch(is, {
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
        onSubmit: je(d, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (u(!0), m(q, null, oe(l.value.sections, (p, y) => (u(), m("div", {
            key: y,
            class: "section-row"
          }, [
            v("strong", null, f(y + 1) + " · " + f(t[p.kind]), 1),
            v("label", null, [
              K(f(e.t("عنوان دلخواه", "Heading")), 1),
              be(v("input", {
                "onUpdate:modelValue": (g) => p.heading = g,
                maxlength: "90"
              }, null, 8, $b), [
                [ze, p.heading]
              ])
            ]),
            v("label", null, [
              K(f(p.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              be(v("input", {
                type: "number",
                "onUpdate:modelValue": (g) => p.limit = g,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Sb), [
                [
                  ze,
                  p.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(p.kind) ? (u(), m("label", xb, [
              K(f(e.t("منبع", "Source")) + " ", 1),
              N(Qe, null, {
                default: ue(() => [
                  be(v("select", {
                    "onUpdate:modelValue": (g) => p.target = g,
                    required: p.kind === "showcase"
                  }, [
                    v("option", Ib, f(p.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (u(!0), m(q, null, oe(a.value.filter(
                      (g) => g.kind === (p.kind === "showcase" ? "collection" : p.kind)
                    ), (g) => (u(), m("option", {
                      key: g.id,
                      value: g.id
                    }, f(g.title), 9, Pb))), 128)),
                    p.target && !a.value.some((g) => g.id === p.target) ? (u(), m("option", {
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
                disabled: !y,
                onClick: (g) => r(y, -1)
              }, f(e.t("بالاتر", "Up")), 9, Ub),
              v("button", {
                class: "link",
                type: "button",
                disabled: y === l.value.sections.length - 1,
                onClick: (g) => r(y, 1)
              }, f(e.t("پایین‌تر", "Down")), 9, Ab),
              p.kind !== "products" ? (u(), m(q, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => p.hidden = !p.hidden
                }, f(p.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Eb),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (g) => l.value.sections.splice(y + 1, 0, { ...p })
                }, f(e.t("تکثیر", "Duplicate")), 9, Ob),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => l.value.sections.splice(y, 1)
                }, f(e.t("حذف", "Delete")), 9, Rb)
              ], 64)) : P("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            K(f(e.t("بخش جدید", "New section")), 1),
            N(Qe, null, {
              default: ue(() => [
                be(v("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (p) => n.value = p)
                }, [
                  (u(!0), m(q, null, oe(Object.keys(t).filter((p) => p !== "products"), (p) => (u(), m("option", {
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
      }, f(e.t("بازخوانی", "Reload")), 9, Db)
    ]));
  }
}), Lb = { class: "theme-panel" }, Fb = ["disabled"], Bb = { role: "status" }, zb = { key: 0 }, Wb = ["href"], Hb = ["disabled"], Kb = ["disabled", "onClick"], ss = "/api/v1/themes", Jb = /* @__PURE__ */ Wl({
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
    async function o(r, c) {
      var h;
      if (!l.value) {
        l.value = !0, a.value = "";
        try {
          if (r !== void 0) {
            const p = await fetch(ss + r, {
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
    return Tt(() => o()), (r, c) => (u(), m("div", Lb, [
      N(qb, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: je(d, ["prevent"])
      }, [
        N(vi, {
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
        }, f(e.t("نصب قالب", "Install theme")), 9, Fb)
      ], 32),
      v("p", Bb, f(a.value), 1),
      t.value ? (u(!0), m(q, { key: 0 }, oe(i.value, (h) => (u(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        v("strong", null, [
          v("bdi", null, f(h.name), 1),
          c[3] || (c[3] = K()),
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
    const r = Yb["./pages/" + d + ".ts"];
    if (!r) continue;
    const c = r.placement === "after" ? i : n, h = a[d];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? c.push(Vt(h[0], d, h[1], h[2], h[3])(t)) : c.push(r.default(t));
  }
  return { before: n, after: i };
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
    const t = document.body.dataset.name, l = T(), a = T(!1), n = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (k) => n.format(k / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), d = te(() => {
      var k;
      return ((k = l.value) == null ? void 0 : k.items) || [];
    }), r = te(() => d.value.filter((k) => k.closed).length), c = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), h = te(() => l.value.totalCount > d.value.length), p = te(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        n.format(l.value.totalCount)
      ],
      [
        "wallet",
        h.value ? e.t("مبلغ سفارش‌های اخیر", "Recent order total") : e.t("مبلغ سفارش‌ها", "Order total"),
        s(d.value.reduce((k, j) => k + (j.netPrice ?? j.price), 0))
      ],
      [
        "package",
        h.value ? e.t("باز از سفارش‌های اخیر", "Recent open orders") : e.t("سفارش باز", "Open orders"),
        n.format(d.value.length - r.value)
      ],
      [
        "badge-check",
        h.value ? e.t("بسته از سفارش‌های اخیر", "Recent closed orders") : e.t("سفارش بسته", "Closed orders"),
        n.format(r.value)
      ]
    ]), y = T(0), g = (k) => k.netPrice ?? k.price, S = te(() => Math.max(0, ...d.value.map(g)));
    function I(k, j) {
      return [
        k.number || e.t("سفارش", "Order") + " " + n.format(j + 1),
        o.format(new Date(k.date)),
        s(g(k))
      ].join(" · ");
    }
    function b(k, j) {
      const O = { Home: 0, End: d.value.length - 1 }, L = k.currentTarget.matches(":dir(rtl)");
      O.ArrowRight = j + (L ? -1 : 1), O.ArrowLeft = j + (L ? 1 : -1), Object.hasOwn(O, k.key) && (k.preventDefault(), y.value = Math.max(0, Math.min(d.value.length - 1, O[k.key])), k.currentTarget.parentElement.children[y.value].focus());
    }
    function U(k) {
      var j;
      location.hash = "orders", (j = document.getElementById("orders")) == null || j.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: k }
      }));
    }
    async function M() {
      a.value = !1;
      try {
        l.value = await Je("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        a.value = !0;
      }
    }
    return Tt(() => {
      e.pages.has("orders") && M();
    }), (k, j) => (u(), m(q, null, [
      v("div", Zb, [
        v("div", null, [
          v("h1", null, [
            K(f(e.t("پیشخوان", "Overview")), 1),
            B(t) ? (u(), m(q, { key: 0 }, [
              j[0] || (j[0] = K(" · ", -1)),
              v("bdi", null, f(B(t)), 1)
            ], 64)) : P("", !0)
          ]),
          e.pages.has("orders") ? (u(), m("small", _b, [
            a.value ? (u(), m(q, { key: 0 }, [
              K(f(e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")), 1)
            ], 64)) : l.value ? d.value.length && h.value ? (u(), m(q, { key: 2 }, [
              K(f(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + f(B(n).format(d.value.length)) + " " + f(e.t("سفارش اخیر از", "latest orders of")) + " " + f(B(n).format(l.value.totalCount)), 1)
            ], 64)) : d.value.length ? (u(), m(q, { key: 3 }, [
              K(f(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : P("", !0) : (u(), m(q, { key: 1 }, [
              K(f(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : P("", !0)
        ]),
        e.pages.has("orders") ? (u(), m("a", e1, [
          K(f(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          N(Be, {
            name: "chevron-left",
            size: 16
          })
        ])) : P("", !0)
      ]),
      a.value ? (u(), m("button", {
        key: 0,
        class: "dash-retry",
        onClick: M
      }, f(e.t("تلاش دوباره", "Retry")), 1)) : l.value ? (u(), m(q, { key: 1 }, [
        v("div", t1, [
          (u(!0), m(q, null, oe(p.value, ([O, L, F]) => (u(), m("article", { key: O }, [
            (u(), m("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + O
              }, null, 8, l1)
            ])),
            v("span", null, f(L), 1),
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
                v("strong", null, f(s(g(d.value[y.value]))), 1)
              ]),
              v("div", o1, [
                v("bdi", null, f(d.value[y.value].number || e.t("سفارش", "Order") + " " + B(n).format(y.value + 1)), 1),
                K(" · " + f(B(o).format(new Date(d.value[y.value].date))) + " · " + f(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              v("div", u1, [
                v("div", r1, [
                  v("span", null, f(B(n).format(S.value / (i ? 10 : 1))), 1),
                  S.value ? (u(), m("span", d1, f(B(n).format(S.value / (i ? 20 : 2))), 1)) : P("", !0),
                  S.value ? (u(), m("span", c1, f(B(n).format(0)), 1)) : P("", !0)
                ]),
                v("div", f1, [
                  (u(!0), m(q, null, oe(d.value, (O, L) => (u(), m("button", {
                    key: O.id,
                    type: "button",
                    "aria-label": I(O, L),
                    "aria-pressed": L === y.value,
                    tabindex: L === y.value ? 0 : -1,
                    onClick: (F) => y.value = L,
                    onKeydown: (F) => b(F, L)
                  }, [
                    v("span", {
                      style: rl({ height: (S.value ? g(O) * 100 / S.value : 0) + "%" })
                    }, null, 4),
                    v("small", null, f(B(n).format(L + 1)), 1)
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
                    "stroke-dasharray": r.value * 100 / d.value.length + " 100",
                    stroke: "var(--accent)"
                  }, null, 8, p1)
                ])),
                v("b", null, [
                  K(f(B(n).format(d.value.length)) + " ", 1),
                  v("small", null, f(e.t("سفارش", "orders")), 1)
                ])
              ]),
              v("dl", y1, [
                (u(!0), m(q, null, oe([d.value.length - r.value, r.value], (O, L) => (u(), m("div", { key: L }, [
                  v("dt", null, f(L ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  v("dd", null, [
                    K(f(B(n).format(O)) + " ", 1),
                    v("bdi", null, "(" + f(B(c).format(O / d.value.length)) + ")", 1)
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
                  ], (O) => (u(), m("th", { key: O }, f(O), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (u(!0), m(q, null, oe(d.value.slice(0, 6), (O, L) => (u(), m("tr", {
                  key: O.id
                }, [
                  v("td", null, [
                    v("button", {
                      type: "button",
                      class: "order-link",
                      onClick: (F) => U(O.id),
                      "aria-label": I(O, L)
                    }, [
                      v("bdi", null, f(O.number || e.t("سفارش", "Order") + " " + B(n).format(L + 1)), 1),
                      N(Be, {
                        name: "chevron-left",
                        size: 14
                      })
                    ], 8, b1)
                  ]),
                  v("td", null, f(B(o).format(new Date(O.date))), 1),
                  v("td", null, f(s(O.netPrice ?? O.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: it({ closed: O.closed })
                    }, f(O.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (u(), m("article", k1, f(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : P("", !0)
    ], 64));
  }
}, { mode: hi, unit: C1, name: $1 } = document.body.dataset, bl = hi === "setup", Ut = hi === "admin", Dl = T(document.documentElement.lang), Ie = (e, t) => Dl.value === "fa" ? e : t, la = T(""), Ja = T(!1), pi = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), kl = T([pi()]), Ga = T(C1 || "IRT");
function Yt(e, t, l = "text", a = {}) {
  return pe("label", [e, pe("input", { name: t, type: l, required: !0, ...a })]);
}
async function Bn(e, t) {
  var l;
  Ja.value = !0, la.value = "";
  try {
    const a = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (a.ok) {
      e.includes("products") ? (kl.value = [pi()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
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
function S1(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Ut) {
    const l = kl.value.map((a, n) => ({ Color: t.get("color" + n), Size: t.get("size" + n), Stock: Number(t.get("stock" + n)), Price: Number(t.get("price" + n)) * (Ga.value === "IRT" ? 10 : 1) }));
    return Bn("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  Bn(bl ? "/setup" : "/login", Object.fromEntries(t));
}
function $n(e, t, l, a, n) {
  return pe("label", [e, pe("select", { name: t, value: a, onChange: (i) => n(i.target.value) }, l.map(([i, s]) => pe("option", { value: i }, s)))]);
}
const x1 = () => Ga.value === "IRT" ? Ie("تومان", "Toman") : Ie("ریال", "Rial"), Pl = document.querySelector("#workspace-search");
var os, us;
const wl = new Set((us = (os = document.getElementById("app")) == null ? void 0 : os.dataset.pages) == null ? void 0 : us.trim().split(/\s+/));
var rs, ds;
const Xa = ((ds = (rs = document.getElementById("app")) == null ? void 0 : rs.dataset.grants) == null ? void 0 : ds.split(" ")) || [], V1 = Xa.includes("owner") || Xa.includes("catalog.write");
function jo(e, t = e) {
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
  ra(Hf, { rows: n, t: Ie }).mount(e);
}
hi === "guides" ? jo(document.querySelector(".module-index")) : ra({ setup() {
  const e = Qb(wl, Ie);
  return () => [...e.before.map((t) => t()), Ut && (!wl.has("products") || !V1) ? null : pe("form", { id: Ut ? "products-new" : void 0, class: Ut ? "create-product" : "access-form", onSubmit: S1 }, [
    pe("small", bl ? "CARVANAK   /   01" : $1),
    pe("h1", Ut ? Ie("افزودن کالا", "New product") : bl ? Ie("فروشگاه‌تان را بسازید", "Create your store") : Ie("ورود مدیر", "Admin sign in")),
    ...bl ? [
      $n(Ie("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Dl.value, (t) => {
        Dl.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Yt(Ie("نام فروشگاه", "Store name"), "Name"),
      pe("div", { class: "pair" }, [$n(Ie("نوع فروشگاه", "Store type"), "Kind", [["physical", Ie("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), $n(Ie("واحد نمایش", "Display currency"), "Unit", [["IRT", Ie("تومان", "Toman")], ["IRR", Ie("ریال", "Rial")]], Ga.value, (t) => Ga.value = t)]),
      Yt(Ie("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...Ut ? [
      pe("a", { href: "#products" }, Ie("بازگشت به کالاها", "Back to products")),
      Yt(Ie("نام کالا", "Product name"), "Name"),
      ...kl.value.map((t, l) => pe("fieldset", { key: l }, [
        pe("legend", Ie("قلم ", "Item ") + (l + 1)),
        pe("div", { class: "pair" }, [Yt(Ie("رنگ", "Color"), "color" + l, "text", { required: !1 }), Yt(Ie("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        pe("div", { class: "pair" }, [Yt(Ie("قیمت", "Price") + " (" + x1() + ")", "price" + l, "number", { min: 1 }), Yt(Ie("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      pe("button", { type: "button", class: "link", disabled: kl.value.length >= 100, onClick: () => kl.value.push(pi()) }, Ie("+ افزودن تنوع", "+ Add variant")),
      kl.value.length > 1 ? pe("button", { type: "button", class: "link", onClick: () => kl.value.pop() }, Ie("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Yt(Ie("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Yt(bl ? Ie("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Ie("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: bl ? "new-password" : "current-password" })],
    la.value ? pe("span", { role: "alert" }, la.value) : null,
    pe("button", { disabled: Ja.value }, Ja.value ? "…" : Ut ? Ie("انتشار کالا", "Publish product") : bl ? Ie("ساخت فروشگاه", "Create store") : Ie("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function zn() {
  const e = location.hash.slice(1);
  if (!Ut || !wl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
Ut && (zn(), window.addEventListener("hashchange", zn));
var cs, fs;
if (Ut) {
  let e = function() {
    y.close(), S.matches ? (s.prepend(g), y.append(i), p.prepend(I)) : (I.remove(), b.after(i), p.prepend(g)), g.setAttribute("aria-expanded", String(!S.matches && !document.body.classList.contains("nav-small")));
  }, t = function(H, z, ie) {
    H.title = ie, H.setAttribute("aria-label", ie), H.classList.add("head-icon"), H.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + z + '"/></svg>';
  }, l = function(H) {
    document.body.classList.toggle("dark", H), O.setAttribute("aria-pressed", String(H)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((z) => {
      const ie = new URL(z.src);
      ie.searchParams.set("mode", H ? "dark" : "light"), z.src = ie.href;
    }), O.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (H ? "sun" : "moon") + '"/></svg>';
  }, a = function(H, z) {
    const ie = document.createElement("a");
    ie.href = z, ie.textContent = H, ce.append(ie);
  }, n = function() {
    const H = location.hash.slice(1), z = ge && /^reference-[a-z]+$/.test(H) ? H.slice(10) : "", ie = z ? "reference" : ["ratings", "reviews"].includes(H.split("?")[0]) ? H.split("?")[0] : H.startsWith("products-edit-") ? "products" : H, ke = [...L.children].find((C) => C.id === ie && ie);
    for (const C of L.children) C.classList.toggle("current-page", C === ke);
    document.body.classList.toggle("focused", !!ke), ce.replaceChildren(), se.replaceChildren();
    const X = ie === "products-new" ? "products" : ie, $ = [...i.querySelectorAll("a")].find((C) => C.hash === "#" + X), V = $ == null ? void 0 : $.dataset.module;
    if (ke && (a(Ie("پیشخوان", "Overview"), "#overview"), $ && a($.textContent || "", $.hash), ge && V && (a("Scalar", "#reference-" + V), a("OpenAPI", "/admin/docs/" + V + "/openapi.json")), ie === "registry" && G(), z)) {
      a(Ie("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + z + "/openapi.json");
      const C = document.createElement("iframe");
      C.title = "Scalar · " + z, C.src = "/admin/docs/" + z + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), se.append(C);
    }
    window.scrollTo(0, 0), h(ke ? "#" + X : "#overview");
  };
  const i = document.querySelector(".workbar"), s = document.querySelector("body>header"), o = document.createElement("a");
  o.href = "#overview", o.textContent = Ie("پیشخوان", "Overview"), i.prepend(o);
  const d = s.querySelector('a[href="#registry"]'), r = s.querySelector('a[href="#reference-integration"]');
  d && i.append(d), r && i.append(r), (cs = s.querySelector(".brand svg")) == null || cs.remove();
  const c = i.querySelector('a[href="#popular"]');
  c && wl.has("products") && c.remove(), qo();
  const h = $d(i, Pl, Ie, "carvanak.nav.v1"), p = document.createElement("div");
  p.className = "staff-card", i.prepend(p), ra(wd, { t: Ie, owner: Xa.includes("owner") }).mount(p);
  const y = document.createElement("dialog");
  y.className = "nav-drawer", y.setAttribute("aria-label", Ie("منوی مدیریت", "Management menu"));
  const g = document.createElement("button");
  g.type = "button", g.className = "nav-toggle", g.setAttribute("aria-label", Ie("منوی مدیریت", "Management menu")), g.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const S = matchMedia("(max-width:1050px)"), I = document.createElement("button");
  I.innerHTML = g.innerHTML, I.setAttribute("aria-label", Ie("بستن منو", "Close menu")), I.onclick = () => y.close(), y.append(I);
  const b = document.createComment("workspace");
  i.before(b), document.body.append(y), s.querySelector(".brand").replaceWith(g), e(), S.addEventListener("change", e), g.onclick = () => {
    S.matches ? (y.showModal(), g.setAttribute("aria-expanded", "true")) : g.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, y.onclose = () => {
    S.matches && g.setAttribute("aria-expanded", "false");
  }, y.onclick = (H) => {
    H.target === y && y.close();
  }, Pl.addEventListener("input", () => {
    S.matches && Pl.value && !y.open && (y.showModal(), g.setAttribute("aria-expanded", "true"), y.prepend(Pl.closest(".admin-search")), Pl.focus());
  }), y.addEventListener("close", () => {
    y.querySelector(".admin-search") && s.prepend(Pl.closest(".admin-search"));
  });
  for (const H of i.querySelectorAll("a"))
    H.setAttribute("aria-label", ((fs = H.textContent) == null ? void 0 : fs.trim()) || ""), H.addEventListener("click", () => {
      y.close(), location.hash === H.hash && zn();
    });
  const U = document.createElement("button");
  U.className = "sign-out", U.textContent = Ie("خروج", "Sign out"), U.onclick = async () => {
    U.disabled = !0, await Bn("/logout", {}), U.disabled = !1;
  }, t(U, "log-out", U.textContent);
  const M = s.querySelector('a[href="/"]:not(.brand)');
  if (M && t(M, "globe", M.textContent), wl.has("messages")) {
    const H = document.createElement("a");
    H.href = "#messages", t(H, "bell", Ie("اعلان‌ها", "Notifications")), s.append(H);
    const z = document.createElement("details");
    z.className = "head-queue";
    const ie = document.createElement("summary");
    t(ie, "bell", Ie("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const ke = document.createElement("div");
    ke.append(H), H.textContent = Ie("مدیریت اعلان‌ها", "Manage notifications"), H.className = "", z.append(ie, ke), s.append(z);
    const X = document.createElement("small");
    ie.append(X);
    const $ = "/admin/api/me/notices", V = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Map(), w = () => {
      let Z = 0;
      for (const { link: qe, title: We, keys: Ue } of C.values()) {
        const Pe = Ue.filter((He) => !V.has(He)).length;
        Z += Pe, qe.classList.toggle("pending", Pe > 0), qe.textContent = We + " · " + Ue.length.toLocaleString(Dl.value) + (Pe ? " · " + Pe.toLocaleString(Dl.value) + Ie(" جدید", " new") : Ue.length ? Ie(" · خوانده شده", " · Read") : "");
      }
      X.hidden = !Z, X.textContent = Z.toLocaleString(Dl.value), ie.setAttribute("aria-label", Ie("اعلان‌های خوانده‌نشده ", "Unread notifications ") + X.textContent);
    };
    w(), fetch($, { cache: "no-store" }).then((Z) => Z.ok ? Z.json() : []).then((Z) => {
      for (const qe of Z) V.add(qe);
      w();
    }).catch(() => {
    });
    for (const [Z, qe, We] of [["reviews", "/checkout/api/moderation", Ie("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", Ie("امتیازها", "Ratings")]]) {
      if (!wl.has(Z)) continue;
      const Ue = document.createElement("a");
      Ue.href = "#" + Z, ke.append(Ue);
      const Pe = { link: Ue, title: We, keys: [] };
      C.set(Z, Pe);
      let He = 0;
      async function et() {
        const Y = ++He, le = await fetch(qe, { cache: "no-store" });
        if (!le.ok) return;
        const x = await le.json();
        Y === He && (Pe.keys = (x.reviews || x).map((A) => Z + "/" + A.id), w());
      }
      Ue.onclick = async () => {
        const Y = Pe.keys.filter((le) => !V.has(le));
        if (Y.length)
          try {
            (await fetch($, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: Y }) })).ok && (Y.forEach((x) => V.add(x)), w());
          } catch {
          }
      };
      const he = () => et().catch(() => {
      });
      he(), z.addEventListener("toggle", () => {
        z.open && he();
      }), window.addEventListener(Z + "-count", he);
    }
    ke.onclick = () => z.open = !1, document.addEventListener("pointerdown", (Z) => {
      z.contains(Z.target) || (z.open = !1);
    }), z.onkeydown = (Z) => {
      Z.key === "Escape" && (z.open = !1, ie.focus());
    };
  }
  U.append(document.createTextNode(Ie("خروج", "Sign out"))), i.append(U);
  const k = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const H of i.querySelectorAll("a")) {
    const z = H.hash.slice(1);
    H.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (k[z] || "layers") + '"/></svg>');
  }
  const j = document.querySelector(".admin-search");
  j.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), S.matches ? g.after(j) : s.prepend(j);
  const O = document.createElement("button");
  O.type = "button", O.setAttribute("aria-label", Ie("تغییر روشنایی", "Toggle theme")), O.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(O), ra(w1, { pages: wl, t: Ie }).mount("#overview"), document.addEventListener("click", async (H) => {
    const z = H.target.closest('a[href$="/openapi.json"]');
    if (!(!z || !z.href.startsWith(location.origin + "/admin/docs/"))) {
      H.preventDefault();
      try {
        await navigator.clipboard.writeText(z.href), z.dataset.copied = "true", setTimeout(() => delete z.dataset.copied, 2e3);
      } catch {
        window.prompt(Ie("کپی نشانی", "Copy address"), z.href);
      }
    }
  });
  const L = document.getElementById("app"), F = document.createElement("section");
  F.className = "module-index", F.id = "registry";
  const se = document.createElement("section");
  se.id = "reference";
  const ce = document.createElement("nav");
  ce.className = "page-tools";
  const ge = Xa.includes("owner");
  ge && L.append(F, se), L.before(ce), F.addEventListener("click", (H) => {
    const z = H.target.closest("a");
    z && /^[/]admin[/]docs[/][a-z]+$/.test(z.pathname) && !H.ctrlKey && !H.metaKey && (H.preventDefault(), location.hash = "reference-" + z.pathname.split("/").pop());
  });
  async function G() {
    if (!F.hasChildNodes()) {
      F.textContent = Ie("در حال دریافت…", "Loading…");
      try {
        const H = await fetch("/admin/modules");
        if (!H.ok) throw Error();
        const z = new DOMParser().parseFromString(await H.text(), "text/html").querySelector(".module-index");
        if (!z) throw Error();
        jo(F, z);
      } catch {
        F.textContent = Ie("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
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
