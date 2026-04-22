/* debundle-humanizer: stripped broken leading import fragment: as e,t}from"./chunk-Bj-mKKzh.js"; */
import { t as n } from "./react-BE0_fAZJ.js";
import { n as r, o as i, r as a } from "./logger-BJWlfVIC.js";
import { t as o } from "./jsx-runtime-ebkFq_df.js";
function s(e) {
  return `init` in e;
}
function c(e) {
  return !!e.write;
}
function l(e) {
  return `v` in e || `e` in e;
}
function u(e) {
  if (`e` in e) throw e.e;
  return e.v;
}
function d(e) {
  return typeof e?.then == `function`;
}
function f(e, t, n) {
  if (!n.p.has(e)) {
    n.p.add(e);
    let r = () => n.p.delete(e);
    t.then(r, r);
  }
}
function p(e, t, n) {
  let r = new Set();
  for (let t of n.get(e)?.t || []) r.add(t);
  for (let e of t.p) r.add(e);
  return r;
}
var m = () => {
    let e = new Set(),
      t = () => e.forEach((e) => e());
    return ((t.add = (t) => (e.add(t), () => e.delete(t))), t);
  },
  h = () => {
    let e = {},
      t = new WeakMap(),
      n = (n) => {
        var r, i;
        ((r = t.get(e)) == null || r.forEach((e) => e(n)),
          (i = t.get(n)) == null || i.forEach((e) => e()));
      };
    return (
      (n.add = (n, r) => {
        let i = n || e,
          a = t.get(i);
        return (
          a || ((a = new Set()), t.set(i, a)),
          a.add(r),
          () => {
            (a.delete(r), a.size || t.delete(i));
          }
        );
      }),
      n
    );
  };
function g(e) {
  return (
    (e.i ||= h()),
    (e.r ||= h()),
    (e.c ||= h()),
    (e.m ||= h()),
    (e.u ||= h()),
    (e.f ||= m()),
    e
  );
}
var _ = (e, t, ...n) => t.read(...n),
  v = (e, t, ...n) => t.write(...n),
  y = (e, t) => t.INTERNAL_onInit?.call(t, e),
  b = (e, t, n) => t.onMount?.call(t, n),
  x = (e, t) => {
    var n;
    let r = k(e),
      i = r[0],
      a = r[6],
      o = r[9],
      s = i.get(t);
    return (
      s ||
        ((s = {
          d: new Map(),
          p: new Set(),
          n: 0,
        }),
        i.set(t, s),
        (n = a.i) == null || n.call(a, t),
        o?.(e, t)),
      s
    );
  },
  S = (e) => {
    let t = k(e),
      n = t[1],
      r = t[3],
      i = t[4],
      a = t[5],
      o = t[6],
      s = t[13],
      c = [],
      l = (e) => {
        try {
          e();
        } catch (e) {
          c.push(e);
        }
      };
    do {
      o.f && l(o.f);
      let t = new Set(),
        c = t.add.bind(t);
      (r.forEach((e) => n.get(e)?.l.forEach(c)),
        r.clear(),
        a.forEach(c),
        a.clear(),
        i.forEach(c),
        i.clear(),
        t.forEach(l),
        r.size && s(e));
    } while (r.size || a.size || i.size);
    if (c.length) throw AggregateError(c);
  },
  C = (e) => {
    let t = k(e),
      n = t[1],
      r = t[2],
      i = t[3],
      a = t[11],
      o = t[14],
      s = t[17],
      c = [],
      l = new WeakSet(),
      u = new WeakSet(),
      stack = Array.from(i);
    for (; stack.length; ) {
      let t = stack[stack.length - 1],
        i = a(e, t);
      if (u.has(t)) {
        stack.pop();
        continue;
      }
      if (l.has(t)) {
        (r.get(t) === i.n && c.push([t, i]), u.add(t), stack.pop());
        continue;
      }
      l.add(t);
      for (let e of p(t, i, n)) l.has(e) || stack.push(e);
    }
    for (let t = c.length - 1; t >= 0; --t) {
      let [n, a] = c[t],
        l = !1;
      for (let e of a.d.keys())
        if (e !== n && i.has(e)) {
          l = !0;
          break;
        }
      (l && (r.set(n, a.n), o(e, n), s(e, n)), r.delete(n));
    }
  },
  w = (e, t) => {
    var n, r;
    let i = k(e),
      a = i[1],
      o = i[2],
      p = i[3],
      m = i[6],
      require = i[7],
      g = i[11],
      _ = i[12],
      v = i[13],
      y = i[14],
      b = i[16],
      x = i[17],
      S = i[20],
      C = i[26],
      w = i[28],
      T = g(e, t),
      E = w[0];
    if (l(T)) {
      if ((a.has(t) && o.get(t) !== T.n) || T.m === E) return ((T.m = E), T);
      let n = !1;
      for (let [t, r] of T.d)
        if (y(e, t).n !== r) {
          n = !0;
          break;
        }
      if (!n) return ((T.m = E), T);
    }
    let D = !0,
      ee = new Set(T.d.keys()),
      O = new Map(),
      te = () => {
        for (let e of ee) O.has(e) || T.d.delete(e);
      },
      ne = () => {
        if (a.has(t)) {
          let n = !p.size;
          (x(e, t), n && (v(e), _(e)));
        }
      },
      re = (n) => {
        var r;
        if (n === t) {
          let t = g(e, n);
          if (!l(t))
            if (s(n)) S(e, n, n.init);
            else throw Error(`no atom init`);
          return u(t);
        }
        let i = y(e, n);
        try {
          return u(i);
        } finally {
          (O.set(n, i.n),
            T.d.set(n, i.n),
            d(T.v) && f(t, T.v, i),
            a.has(t) && ((r = a.get(n)) == null || r.t.add(t)),
            D || ne());
        }
      },
      ie,
      ae,
      oe = {
        get signal() {
          return ((ie ||= new AbortController()), ie.signal);
        },
        get setSelf() {
          return (
            !ae &&
              c(t) &&
              (ae = (...n) => {
                if (!D)
                  try {
                    return b(e, t, ...n);
                  } finally {
                    (v(e), _(e));
                  }
              }),
            ae
          );
        },
      },
      se = T.n,
      ce = o.get(t) === se;
    try {
      let r = require(e, t, re, oe);
      if ((S(e, t, r), d(r))) {
        C(e, r, () => ie?.abort());
        let t = () => {
          (te(), ne());
        };
        r.then(t, t);
      } else te();
      return ((n = m.r) == null || n.call(m, t), (T.m = E), T);
    } catch (e) {
      return (delete T.v, (T.e = e), ++T.n, (T.m = E), T);
    } finally {
      ((D = !1),
        T.n !== se &&
          ce &&
          (o.set(t, T.n), p.add(t), (r = m.c) == null || r.call(m, t)));
    }
  },
  T = (e, t) => {
    let n = k(e),
      r = n[1],
      i = n[2],
      require = n[11],
      o = [t];
    for (; o.length; ) {
      let t = o.pop(),
        n = require(e, t);
      for (let s of p(t, n, r)) {
        let t = require(e, s);
        i.get(s) !== t.n && (i.set(s, t.n), o.push(s));
      }
    }
  },
  E = (e, t, ...n) => {
    let tupleSlot3Value = k(e),
      i = tupleSlot3Value[3],
      a = tupleSlot3Value[6],
      require = tupleSlot3Value[8],
      c = tupleSlot3Value[11],
      l = tupleSlot3Value[12],
      d = tupleSlot3Value[13],
      f = tupleSlot3Value[14],
      p = tupleSlot3Value[15],
      m = tupleSlot3Value[16],
      h = tupleSlot3Value[17],
      g = tupleSlot3Value[20],
      _ = tupleSlot3Value[28],
      v = !0,
      y = (t) => u(f(e, t)),
      b = (n, ...r) => {
        var o;
        let u = c(e, n);
        try {
          if (n === t) {
            if (!s(n)) throw Error(`atom not writable`);
            let t = u.n,
              c = r[0];
            (g(e, n, c),
              h(e, n),
              t !== u.n &&
                (++_[0], i.add(n), p(e, n), (o = a.c) == null || o.call(a, n)));
            return;
          } else return m(e, n, ...r);
        } finally {
          v || (d(e), l(e));
        }
      };
    try {
      return require(e, t, y, b, ...n);
    } finally {
      v = !1;
    }
  },
  D = (e, t) => {
    var n;
    let tupleSlot1Value = k(e),
      i = tupleSlot1Value[1],
      a = tupleSlot1Value[3],
      o = tupleSlot1Value[6],
      require = tupleSlot1Value[11],
      c = tupleSlot1Value[15],
      l = tupleSlot1Value[18],
      u = tupleSlot1Value[19],
      d = require(e, t),
      f = i.get(t);
    if (f) {
      for (let [r, i] of d.d)
        if (!f.d.has(r)) {
          let u = require(e, r);
          (l(e, r).t.add(t),
            f.d.add(r),
            i !== u.n &&
              (a.add(r), c(e, r), (n = o.c) == null || n.call(o, r)));
        }
      for (let n of f.d) d.d.has(n) || (f.d.delete(n), u(e, n)?.t.delete(t));
    }
  },
  ee = (e, t) => {
    var n;
    let r = k(e),
      i = r[1],
      a = r[4],
      o = r[6],
      require = r[10],
      l = r[11],
      u = r[12],
      d = r[13],
      f = r[14],
      p = r[16],
      m = r[18],
      h = l(e, t),
      g = i.get(t);
    if (!g) {
      f(e, t);
      for (let n of h.d.keys()) m(e, n).t.add(t);
      ((g = {
        l: new Set(),
        d: new Set(h.d.keys()),
        t: new Set(),
      }),
        i.set(t, g),
        c(t) &&
          a.add(() => {
            let n = !0,
              r = (...r) => {
                try {
                  return p(e, t, ...r);
                } finally {
                  n || (d(e), u(e));
                }
              };
            try {
              let i = require(e, t, r);
              i &&
                (g.u = () => {
                  n = !0;
                  try {
                    i();
                  } finally {
                    n = !1;
                  }
                });
            } finally {
              n = !1;
            }
          }),
        (n = o.m) == null || n.call(o, t));
    }
    return g;
  },
  O = (e, t) => {
    var n;
    let r = k(e),
      i = r[1],
      a = r[5],
      o = r[6],
      require = r[11],
      c = r[19],
      l = require(e, t),
      u = i.get(t);
    if (!u || u.l.size) return u;
    let d = !1;
    for (let e of u.t)
      if (i.get(e)?.d.has(t)) {
        d = !0;
        break;
      }
    if (!d) {
      (u.u && a.add(u.u), (u = void 0), i.delete(t));
      for (let n of l.d.keys()) c(e, n)?.t.delete(t);
      (n = o.u) == null || n.call(o, t);
      return;
    }
    return u;
  },
  te = (e, t, n) => {
    let r = k(e),
      require = r[11],
      a = r[27],
      moduleInteropObject = require(e, t),
      s = `v` in moduleInteropObject,
      c = moduleInteropObject.v;
    if (d(n))
      for (let r of moduleInteropObject.d.keys()) f(t, n, require(e, r));
    ((moduleInteropObject.v = n),
      delete moduleInteropObject.e,
      (!s || !Object.is(c, moduleInteropObject.v)) &&
        (++moduleInteropObject.n, d(c) && a(e, c)));
  },
  ne = (e, t) => {
    let require = k(e)[14];
    return u(require(e, t));
  },
  re = (e, t, ...n) => {
    let r = k(e),
      i = r[3],
      require = r[12],
      o = r[13],
      s = r[16],
      c = i.size;
    try {
      return s(e, t, ...n);
    } finally {
      i.size !== c && (o(e), require(e));
    }
  },
  ie = (e, t, n) => {
    let r = k(e),
      require = r[12],
      a = r[18],
      o = r[19],
      s = a(e, t).l;
    return (
      s.add(n),
      require(e),
      () => {
        (s.delete(n), o(e, t), require(e));
      }
    );
  },
  ae = (e, t, n) => {
    let r = k(e)[25],
      pendingSet = r.get(t);
    if (!pendingSet) {
      ((pendingSet = new Set()), r.set(t, pendingSet));
      let e = () => r.delete(t);
      t.then(e, e);
    }
    pendingSet.add(n);
  },
  oe = (e, t) => {
    k(e)[25]
      .get(t)
      ?.forEach((e) => e());
  },
  se = new WeakMap(),
  k = (e) => se.get(e);
function ce(e) {
  let t = k(e),
    n = t[24];
  return n ? n(t) : t;
}
function le(...e) {
  let t = {
      get(e) {
        let n = k(t)[21];
        return n(t, e);
      },
      set(e, ...n) {
        let require = k(t)[22];
        return require(t, e, ...n);
      },
      sub(e, n) {
        let require = k(t)[23];
        return require(t, e, n);
      },
    },
    n = [
      new WeakMap(),
      new WeakMap(),
      new WeakMap(),
      new Set(),
      new Set(),
      new Set(),
      {},
      _,
      v,
      y,
      b,
      x,
      S,
      C,
      w,
      T,
      E,
      D,
      ee,
      O,
      te,
      ne,
      re,
      ie,
      void 0,
      new WeakMap(),
      ae,
      oe,
      [0],
    ].map((t, n) => e[n] || t);
  return (se.set(t, Object.freeze(n)), t);
}
var ue = 0;
function A(e, t) {
  let n = `atom${++ue}`,
    atomLifecycleHooks = {
      toString() {
        return n;
      },
    };
  return (
    typeof e == `function`
      ? (atomLifecycleHooks.read = e)
      : ((atomLifecycleHooks.init = e),
        (atomLifecycleHooks.read = de),
        (atomLifecycleHooks.write = fe)),
    t && (atomLifecycleHooks.write = t),
    atomLifecycleHooks
  );
}
function de(e) {
  return e(this);
}
function fe(require, t, n) {
  return t(this, typeof n == `function` ? n(require(this)) : n);
}
var pe;
function me() {
  return pe ? pe() : le();
}
var he;
function ge() {
  return ((he ||= me()), he);
}
function _e() {
  return typeof process < `u` && !1;
}
function ve(e) {
  let t = A(() => []),
    atomConfig = A(function (e) {
      let [r, i, a] = e(t);
      a.has(atomConfig) && (r.forEach(e), ++i.n);
    });
  return (
    (atomConfig.effect = e),
    (atomConfig.INTERNAL_onInit = (e) => {
      let r = new Set(),
        i = 0,
        a = !1,
        o = !1,
        c = !1,
        d;
      function f() {
        if (i) return;
        r.clear();
        let t = !0,
          p = (i) => {
            if (c) return e.get(i);
            if (i === atomConfig) {
              let t = v(e, i);
              if (!l(t))
                if (s(i)) T(e, i, i.init);
                else throw Error(`no atom init`);
              return u(t);
            }
            let a = x(e, i);
            try {
              return u(a);
            } finally {
              (D.d.set(i, a.n),
                m.get(i)?.t.add(atomConfig),
                t ? r.add(i) : m.has(i) && (w(e, atomConfig), b(e), y(e)));
            }
          };
        p.peek = e.get;
        let guardRecurseSetter = (r, ...a) => {
          let o = v(e, r);
          try {
            if ((++i, r === atomConfig)) {
              if (!s(r)) throw Error(`atom not writable`);
              let t = o.n,
                n = a[0];
              (T(e, r, n), w(e, r), t !== o.n && (h.add(r), _.c?.(r), S(e, r)));
              return;
            } else return C(e, r, ...a);
          } finally {
            (t || (b(e), y(e)), --i);
          }
        };
        guardRecurseSetter.recurse = (t, ...r) => {
          if (c) {
            if (_e()) throw Error(`set.recurse is not allowed in cleanup`);
            return;
          }
          try {
            return ((a = !0), w(e, atomConfig), guardRecurseSetter(t, ...r));
          } finally {
            (b(e), (a = !1), o && ((o = !1), f()));
          }
        };
        try {
          d?.();
          let e = atomConfig.effect(p, guardRecurseSetter);
          if (typeof e != `function`) return;
          d = () => {
            if (!i)
              try {
                return ((t = !0), (c = !0), e());
              } finally {
                ((t = !1), (c = !1), (d = void 0));
              }
          };
        } finally {
          ((t = !1),
            r.forEach((t) => {
              D.d.set(t, v(e, t).n);
            }),
            w(e, atomConfig),
            b(e));
        }
      }
      let tupleSlot1Entry = ce(e),
        m = tupleSlot1Entry[1],
        h = tupleSlot1Entry[3],
        _ = g(tupleSlot1Entry[6]),
        v = tupleSlot1Entry[11],
        y = tupleSlot1Entry[12],
        b = tupleSlot1Entry[13],
        x = tupleSlot1Entry[14],
        S = tupleSlot1Entry[15],
        C = tupleSlot1Entry[16],
        w = tupleSlot1Entry[17],
        T = tupleSlot1Entry[20],
        subscriptionSet = be(e, _),
        D = v(e, atomConfig);
      ((D.v = void 0),
        Object.assign(e.get(t), [r, D, m]),
        _.c.add(atomConfig, function () {
          h.delete(atomConfig);
        }),
        _.m.add(atomConfig, function () {
          (subscriptionSet.add(f), d && subscriptionSet.delete(d));
        }),
        _.u.add(atomConfig, function () {
          (subscriptionSet.delete(f), d && subscriptionSet.add(d));
        }),
        _.c.add(atomConfig, function () {
          a ? (o = !0) : subscriptionSet.add(f);
        }));
    }),
    _e() &&
      (Object.defineProperty(t, `debugLabel`, {
        get: () =>
          atomConfig.debugLabel ? `${atomConfig.debugLabel}:ref` : void 0,
        configurable: !0,
        enumerable: !0,
      }),
      (t.debugPrivate = !0)),
    atomConfig
  );
}
var ye = new WeakMap();
function be(e, t) {
  let n = ye.get(e);
  return (
    n ||
      ((n = new Set()),
      ye.set(e, n),
      t.f.add(function () {
        for (let e of n) (n.delete(e), e());
      })),
    n
  );
}
var mapCache = new WeakMap();
function Se(e, t = ge()) {
  mapCache.has(t) || mapCache.set(t, new Map());
  let atomStateMap = mapCache.get(t),
    r = atomStateMap.get(e);
  if (!r) {
    let i = ve(e),
      a = t.sub(i, () => {});
    ((r = () => {
      a &&=
        (atomStateMap.delete(e),
        atomStateMap.size === 0 && mapCache.delete(t),
        void a());
    }),
      atomStateMap.set(e, r));
  }
  return r;
}
var Ce = class {
    constructor() {
      ((this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this)));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          (this.listeners.delete(e), this.onUnsubscribe());
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  we = {
    setTimeout: (e, t) => setTimeout(e, t),
    clearTimeout: (e) => clearTimeout(e),
    setInterval: (e, t) => setInterval(e, t),
    clearInterval: (e) => clearInterval(e),
  },
  timerApi = new (class {
    #e = we;
    setTimeoutProvider(e) {
      this.#e = e;
    }
    setTimeout(e, t) {
      return this.#e.setTimeout(e, t);
    }
    clearTimeout(e) {
      this.#e.clearTimeout(e);
    }
    setInterval(e, t) {
      return this.#e.setInterval(e, t);
    }
    clearInterval(e) {
      this.#e.clearInterval(e);
    }
  })();
function Ee(e) {
  setTimeout(e, 0);
}
var De = typeof window > `u` || `Deno` in globalThis;
function j() {}
function Oe(require, t) {
  return typeof require == `function` ? require(t) : require;
}
function ke(e) {
  return typeof e == `number` && e >= 0 && e !== 1 / 0;
}
function Ae(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function je(require, t) {
  return typeof require == `function` ? require(t) : require;
}
function M(require, t) {
  return typeof require == `function` ? require(t) : require;
}
function Me(e, query) {
  let {
    type: n = `all`,
    exact: r,
    fetchStatus: i,
    predicate: require,
    queryKey: o,
    stale: s,
  } = e;
  if (o) {
    if (r) {
      if (query.queryHash !== Pe(o, query.options)) return !1;
    } else if (!Ie(query.queryKey, o)) return !1;
  }
  if (n !== `all`) {
    let e = query.isActive();
    if ((n === `active` && !e) || (n === `inactive` && e)) return !1;
  }
  return !(
    (typeof s == `boolean` && query.isStale() !== s) ||
    (i && i !== query.state.fetchStatus) ||
    (require && !require(query))
  );
}
function Ne(e, t) {
  let { exact: n, status: r, predicate: require, mutationKey: a } = e;
  if (a) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (Fe(t.options.mutationKey) !== Fe(a)) return !1;
    } else if (!Ie(t.options.mutationKey, a)) return !1;
  }
  return !((r && t.state.status !== r) || (require && !require(t)));
}
function Pe(e, t) {
  return (t?.queryKeyHashFn || Fe)(e);
}
function Fe(e) {
  return JSON.stringify(e, (e, t) =>
    Ve(t)
      ? Object.keys(t)
          .sort()
          .reduce((e, n) => ((e[n] = t[n]), e), {})
      : t,
  );
}
function Ie(e, t) {
  return e === t
    ? !0
    : typeof e == typeof t &&
        e &&
        t &&
        typeof e == `object` &&
        typeof t == `object`
      ? Object.keys(t).every((n) => Ie(e[n], t[n]))
      : !1;
}
var Le = Object.prototype.hasOwnProperty;
function Re(e, t) {
  if (e === t) return e;
  let n = Be(e) && Be(t);
  if (!n && !(Ve(e) && Ve(t))) return t;
  let r = (n ? e : Object.keys(e)).length,
    i = n ? t : Object.keys(t),
    a = i.length,
    o = n ? Array(a) : {},
    s = 0;
  for (let c = 0; c < a; c++) {
    let a = n ? c : i[c],
      l = e[a],
      u = t[a];
    if (l === u) {
      ((o[a] = l), (n ? c < r : Le.call(e, a)) && s++);
      continue;
    }
    if (
      l === null ||
      u === null ||
      typeof l != `object` ||
      typeof u != `object`
    ) {
      o[a] = u;
      continue;
    }
    let d = Re(l, u);
    ((o[a] = d), d === l && s++);
  }
  return r === a && s === r ? e : o;
}
function ze(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
  for (let n in e) if (e[n] !== t[n]) return !1;
  return !0;
}
function Be(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function Ve(e) {
  if (!He(e)) return !1;
  let t = e.constructor;
  if (t === void 0) return !0;
  let n = t.prototype;
  return !(
    !He(n) ||
    !n.hasOwnProperty(`isPrototypeOf`) ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function He(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function Ue(e) {
  return new Promise((t) => {
    timerApi.setTimeout(t, e);
  });
}
function We(e, t, n) {
  return typeof n.structuralSharing == `function`
    ? n.structuralSharing(e, t)
    : n.structuralSharing === !1
      ? t
      : Re(e, t);
}
function Ge(e) {
  return e;
}
function Ke(e, t, n = 0) {
  let r = [...e, t];
  return n && r.length > n ? r.slice(1) : r;
}
function qe(e, t, n = 0) {
  let r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r;
}
var Je = Symbol();
function Ye(e, t) {
  return !e.queryFn && t?.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === Je
      ? () => Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`))
      : e.queryFn;
}
function Xe(require, t) {
  return typeof require == `function` ? require(...t) : !!require;
}
var Ze = new (class extends Ce {
  #e;
  #t;
  #n;
  constructor() {
    (super(),
      (this.#n = (e) => {
        if (!De && window.addEventListener) {
          let t = () => e();
          return (
            window.addEventListener(`visibilitychange`, t, !1),
            () => {
              window.removeEventListener(`visibilitychange`, t);
            }
          );
        }
      }));
  }
  onSubscribe() {
    this.#t || this.setEventListener(this.#n);
  }
  onUnsubscribe() {
    this.hasListeners() || (this.#t?.(), (this.#t = void 0));
  }
  setEventListener(e) {
    ((this.#n = e),
      this.#t?.(),
      (this.#t = e((e) => {
        typeof e == `boolean` ? this.setFocused(e) : this.onFocus();
      })));
  }
  setFocused(e) {
    this.#e !== e && ((this.#e = e), this.onFocus());
  }
  onFocus() {
    let e = this.isFocused();
    this.listeners.forEach((t) => {
      t(e);
    });
  }
  isFocused() {
    return typeof this.#e == `boolean`
      ? this.#e
      : globalThis.document?.visibilityState !== `hidden`;
  }
})();
function Qe() {
  let e,
    t,
    deferredResult = new Promise((n, r) => {
      ((e = n), (t = r));
    });
  ((deferredResult.status = `pending`), deferredResult.catch(() => {}));
  function r(e) {
    (Object.assign(deferredResult, e),
      delete deferredResult.resolve,
      delete deferredResult.reject);
  }
  return (
    (deferredResult.resolve = (t) => {
      (r({
        status: `fulfilled`,
        value: t,
      }),
        e(t));
    }),
    (deferredResult.reject = (e) => {
      (r({
        status: `rejected`,
        reason: e,
      }),
        t(e));
    }),
    deferredResult
  );
}
var $e = Ee;
function et() {
  let e = [],
    t = 0,
    n = (e) => {
      e();
    },
    r = (e) => {
      e();
    },
    i = $e,
    a = (r) => {
      t
        ? e.push(r)
        : i(() => {
            n(r);
          });
    },
    o = () => {
      let t = e;
      ((e = []),
        t.length &&
          i(() => {
            r(() => {
              t.forEach((e) => {
                n(e);
              });
            });
          }));
    };
  return {
    batch: (e) => {
      let n;
      t++;
      try {
        n = e();
      } finally {
        (t--, t || o());
      }
      return n;
    },
    batchCalls:
      (e) =>
      (...t) => {
        a(() => {
          e(...t);
        });
      },
    schedule: a,
    setNotifyFunction: (e) => {
      n = e;
    },
    setBatchNotifyFunction: (e) => {
      r = e;
    },
    setScheduler: (e) => {
      i = e;
    },
  };
}
var notifyManager = et(),
  tt = new (class extends Ce {
    #e = !0;
    #t;
    #n;
    constructor() {
      (super(),
        (this.#n = (e) => {
          if (!De && window.addEventListener) {
            let t = () => e(!0),
              n = () => e(!1);
            return (
              window.addEventListener(`online`, t, !1),
              window.addEventListener(`offline`, n, !1),
              () => {
                (window.removeEventListener(`online`, t),
                  window.removeEventListener(`offline`, n));
              }
            );
          }
        }));
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#n);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), (this.#t = void 0));
    }
    setEventListener(e) {
      ((this.#n = e), this.#t?.(), (this.#t = e(this.setOnline.bind(this))));
    }
    setOnline(e) {
      this.#e !== e &&
        ((this.#e = e),
        this.listeners.forEach((t) => {
          t(e);
        }));
    }
    isOnline() {
      return this.#e;
    }
  })();
function nt(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function rt(e) {
  return (e ?? `online`) === `online` ? tt.isOnline() : !0;
}
var it = class extends Error {
  constructor(e) {
    (super(`CancelledError`),
      (this.revert = e?.revert),
      (this.silent = e?.silent));
  }
};
function at(retryerConfig) {
  let t = !1,
    n = 0,
    r,
    pendingThenable = Qe(),
    a = () => pendingThenable.status !== `pending`,
    o = (t) => {
      if (!a()) {
        let n = new it(t);
        (f(n), retryerConfig.onCancel?.(n));
      }
    },
    s = () => {
      t = !0;
    },
    c = () => {
      t = !1;
    },
    l = () =>
      Ze.isFocused() &&
      (retryerConfig.networkMode === `always` || tt.isOnline()) &&
      retryerConfig.canRun(),
    u = () => rt(retryerConfig.networkMode) && retryerConfig.canRun(),
    d = (e) => {
      a() || (r?.(), pendingThenable.resolve(e));
    },
    f = (e) => {
      a() || (r?.(), pendingThenable.reject(e));
    },
    p = () =>
      new Promise((t) => {
        ((r = (e) => {
          (a() || l()) && t(e);
        }),
          retryerConfig.onPause?.());
      }).then(() => {
        ((r = void 0), a() || retryerConfig.onContinue?.());
      }),
    m = () => {
      if (a()) return;
      let r,
        i = n === 0 ? retryerConfig.initialPromise : void 0;
      try {
        r = i ?? retryerConfig.fn();
      } catch (e) {
        r = Promise.reject(e);
      }
      Promise.resolve(r)
        .then(d)
        .catch((r) => {
          if (a()) return;
          let i = retryerConfig.retry ?? (De ? 0 : 3),
            o = retryerConfig.retryDelay ?? nt,
            s = typeof o == `function` ? o(n, r) : o,
            c =
              i === !0 ||
              (typeof i == `number` && n < i) ||
              (typeof i == `function` && i(n, r));
          if (t || !c) {
            f(r);
            return;
          }
          (n++,
            retryerConfig.onFail?.(n, r),
            Ue(s)
              .then(() => (l() ? void 0 : p()))
              .then(() => {
                t ? f(r) : m();
              }));
        });
    };
  return {
    promise: pendingThenable,
    status: () => pendingThenable.status,
    cancel: o,
    continue: () => (r?.(), pendingThenable),
    cancelRetry: s,
    continueRetry: c,
    canStart: u,
    start: () => (u() ? m() : p().then(m), pendingThenable),
  };
}
var ot = class {
    #e;
    destroy() {
      this.clearGcTimeout();
    }
    scheduleGc() {
      (this.clearGcTimeout(),
        ke(this.gcTime) &&
          (this.#e = timerApi.setTimeout(() => {
            this.optionalRemove();
          }, this.gcTime)));
    }
    updateGcTime(e) {
      this.gcTime = Math.max(this.gcTime || 0, e ?? (De ? 1 / 0 : 300 * 1e3));
    }
    clearGcTimeout() {
      this.#e &&= (timerApi.clearTimeout(this.#e), void 0);
    }
  },
  st = class extends ot {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    constructor(queryConfig) {
      (super(),
        (this.#o = !1),
        (this.#a = queryConfig.defaultOptions),
        this.setOptions(queryConfig.options),
        (this.observers = []),
        (this.#r = queryConfig.client),
        (this.#n = this.#r.getQueryCache()),
        (this.queryKey = queryConfig.queryKey),
        (this.queryHash = queryConfig.queryHash),
        (this.#e = lt(this.options)),
        (this.state = queryConfig.state ?? this.#e),
        this.scheduleGc());
    }
    get meta() {
      return this.options.meta;
    }
    get promise() {
      return this.#i?.promise;
    }
    setOptions(e) {
      if (
        ((this.options = {
          ...this.#a,
          ...e,
        }),
        this.updateGcTime(this.options.gcTime),
        this.state && this.state.data === void 0)
      ) {
        let e = lt(this.options);
        e.data !== void 0 &&
          (this.setData(e.data, {
            updatedAt: e.dataUpdatedAt,
            manual: !0,
          }),
          (this.#e = e));
      }
    }
    optionalRemove() {
      !this.observers.length &&
        this.state.fetchStatus === `idle` &&
        this.#n.remove(this);
    }
    setData(e, t) {
      let n = We(this.state.data, e, this.options);
      return (
        this.#s({
          data: n,
          type: `success`,
          dataUpdatedAt: t?.updatedAt,
          manual: t?.manual,
        }),
        n
      );
    }
    setState(e, t) {
      this.#s({
        type: `setState`,
        state: e,
        setStateOptions: t,
      });
    }
    cancel(e) {
      let t = this.#i?.promise;
      return (this.#i?.cancel(e), t ? t.then(j).catch(j) : Promise.resolve());
    }
    destroy() {
      (super.destroy(),
        this.cancel({
          silent: !0,
        }));
    }
    reset() {
      (this.destroy(), this.setState(this.#e));
    }
    isActive() {
      return this.observers.some((e) => M(e.options.enabled, this) !== !1);
    }
    isDisabled() {
      return this.getObserversCount() > 0
        ? !this.isActive()
        : this.options.queryFn === Je ||
            this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
    }
    isStatic() {
      return this.getObserversCount() > 0
        ? this.observers.some((e) => je(e.options.staleTime, this) === `static`)
        : !1;
    }
    isStale() {
      return this.getObserversCount() > 0
        ? this.observers.some((e) => e.getCurrentResult().isStale)
        : this.state.data === void 0 || this.state.isInvalidated;
    }
    isStaleByTime(e = 0) {
      return this.state.data === void 0
        ? !0
        : e === `static`
          ? !1
          : this.state.isInvalidated
            ? !0
            : !Ae(this.state.dataUpdatedAt, e);
    }
    onFocus() {
      (this.observers
        .find((e) => e.shouldFetchOnWindowFocus())
        ?.refetch({
          cancelRefetch: !1,
        }),
        this.#i?.continue());
    }
    onOnline() {
      (this.observers
        .find((e) => e.shouldFetchOnReconnect())
        ?.refetch({
          cancelRefetch: !1,
        }),
        this.#i?.continue());
    }
    addObserver(e) {
      this.observers.includes(e) ||
        (this.observers.push(e),
        this.clearGcTimeout(),
        this.#n.notify({
          type: `observerAdded`,
          query: this,
          observer: e,
        }));
    }
    removeObserver(e) {
      this.observers.includes(e) &&
        ((this.observers = this.observers.filter((t) => t !== e)),
        this.observers.length ||
          (this.#i &&
            (this.#o
              ? this.#i.cancel({
                  revert: !0,
                })
              : this.#i.cancelRetry()),
          this.scheduleGc()),
        this.#n.notify({
          type: `observerRemoved`,
          query: this,
          observer: e,
        }));
    }
    getObserversCount() {
      return this.observers.length;
    }
    invalidate() {
      this.state.isInvalidated ||
        this.#s({
          type: `invalidate`,
        });
    }
    async fetch(e, t) {
      if (
        this.state.fetchStatus !== `idle` &&
        this.#i?.status() !== `rejected`
      ) {
        if (this.state.data !== void 0 && t?.cancelRefetch)
          this.cancel({
            silent: !0,
          });
        else if (this.#i) return (this.#i.continueRetry(), this.#i.promise);
      }
      if ((e && this.setOptions(e), !this.options.queryFn)) {
        let e = this.observers.find((e) => e.options.queryFn);
        e && this.setOptions(e.options);
      }
      let n = new AbortController(),
        require = (e) => {
          Object.defineProperty(e, `signal`, {
            enumerable: !0,
            get: () => ((this.#o = !0), n.signal),
          });
        },
        i = () => {
          let e = Ye(this.options, t),
            n = (() => {
              let e = {
                client: this.#r,
                queryKey: this.queryKey,
                meta: this.meta,
              };
              return (require(e), e);
            })();
          return (
            (this.#o = !1),
            this.options.persister ? this.options.persister(e, n, this) : e(n)
          );
        },
        a = (() => {
          let e = {
            fetchOptions: t,
            options: this.options,
            queryKey: this.queryKey,
            client: this.#r,
            state: this.state,
            fetchFn: i,
          };
          return (require(e), e);
        })();
      (this.options.behavior?.onFetch(a, this),
        (this.#t = this.state),
        (this.state.fetchStatus === `idle` ||
          this.state.fetchMeta !== a.fetchOptions?.meta) &&
          this.#s({
            type: `fetch`,
            meta: a.fetchOptions?.meta,
          }),
        (this.#i = at({
          initialPromise: t?.initialPromise,
          fn: a.fetchFn,
          onCancel: (e) => {
            (e instanceof it &&
              e.revert &&
              this.setState({
                ...this.#t,
                fetchStatus: `idle`,
              }),
              n.abort());
          },
          onFail: (e, t) => {
            this.#s({
              type: `failed`,
              failureCount: e,
              error: t,
            });
          },
          onPause: () => {
            this.#s({
              type: `pause`,
            });
          },
          onContinue: () => {
            this.#s({
              type: `continue`,
            });
          },
          retry: a.options.retry,
          retryDelay: a.options.retryDelay,
          networkMode: a.options.networkMode,
          canRun: () => !0,
        })));
      try {
        let e = await this.#i.start();
        if (e === void 0) throw Error(`${this.queryHash} data is undefined`);
        return (
          this.setData(e),
          this.#n.config.onSuccess?.(e, this),
          this.#n.config.onSettled?.(e, this.state.error, this),
          e
        );
      } catch (e) {
        if (e instanceof it) {
          if (e.silent) return this.#i.promise;
          if (e.revert) {
            if (this.state.data === void 0) throw e;
            return this.state.data;
          }
        }
        throw (
          this.#s({
            type: `error`,
            error: e,
          }),
          this.#n.config.onError?.(e, this),
          this.#n.config.onSettled?.(this.state.data, e, this),
          e
        );
      } finally {
        this.scheduleGc();
      }
    }
    #s(action) {
      ((this.state = ((stateDraft) => {
        switch (action.type) {
          case `failed`:
            return {
              ...stateDraft,
              fetchFailureCount: action.failureCount,
              fetchFailureReason: action.error,
            };
          case `pause`:
            return {
              ...stateDraft,
              fetchStatus: `paused`,
            };
          case `continue`:
            return {
              ...stateDraft,
              fetchStatus: `fetching`,
            };
          case `fetch`:
            return {
              ...stateDraft,
              ...ct(stateDraft.data, this.options),
              fetchMeta: action.meta ?? null,
            };
          case `success`:
            let n = {
              ...stateDraft,
              data: action.data,
              dataUpdateCount: stateDraft.dataUpdateCount + 1,
              dataUpdatedAt: action.dataUpdatedAt ?? Date.now(),
              error: null,
              isInvalidated: !1,
              status: `success`,
              ...(!action.manual && {
                fetchStatus: `idle`,
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
            return ((this.#t = action.manual ? n : void 0), n);
          case `error`:
            let r = action.error;
            return {
              ...stateDraft,
              error: r,
              errorUpdateCount: stateDraft.errorUpdateCount + 1,
              errorUpdatedAt: Date.now(),
              fetchFailureCount: stateDraft.fetchFailureCount + 1,
              fetchFailureReason: r,
              fetchStatus: `idle`,
              status: `error`,
            };
          case `invalidate`:
            return {
              ...stateDraft,
              isInvalidated: !0,
            };
          case `setState`:
            return {
              ...stateDraft,
              ...action.state,
            };
        }
      })(this.state)),
        notifyManager.batch(() => {
          (this.observers.forEach((e) => {
            e.onQueryUpdate();
          }),
            this.#n.notify({
              query: this,
              type: `updated`,
              action: action,
            }));
        }));
    }
  };
function ct(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: rt(t.networkMode) ? `fetching` : `paused`,
    ...(e === void 0 && {
      error: null,
      status: `pending`,
    }),
  };
}
function lt(e) {
  let t = typeof e.initialData == `function` ? e.initialData() : e.initialData,
    n = t !== void 0,
    r = n
      ? typeof e.initialDataUpdatedAt == `function`
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? (r ?? Date.now()) : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? `success` : `pending`,
    fetchStatus: `idle`,
  };
}
var ut = class extends Ce {
  constructor(e, t) {
    (super(),
      (this.options = t),
      (this.#e = e),
      (this.#s = null),
      (this.#o = Qe()),
      this.bindMethods(),
      this.setOptions(t));
  }
  #e;
  #t = void 0;
  #n = void 0;
  #r = void 0;
  #i;
  #a;
  #o;
  #s;
  #c;
  #l;
  #u;
  #d;
  #f;
  #p;
  #m = new Set();
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    this.listeners.size === 1 &&
      (this.#t.addObserver(this),
      ft(this.#t, this.options) ? this.#h() : this.updateResult(),
      this.#y());
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return pt(this.#t, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return pt(this.#t, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    ((this.listeners = new Set()),
      this.#b(),
      this.#x(),
      this.#t.removeObserver(this));
  }
  setOptions(e) {
    let resolvedOptions = this.options,
      n = this.#t;
    if (
      ((this.options = this.#e.defaultQueryOptions(e)),
      this.options.enabled !== void 0 &&
        typeof this.options.enabled != `boolean` &&
        typeof this.options.enabled != `function` &&
        typeof M(this.options.enabled, this.#t) != `boolean`)
    )
      throw Error(
        `Expected enabled to be a boolean or a callback that returns a boolean`,
      );
    (this.#S(),
      this.#t.setOptions(this.options),
      resolvedOptions._defaulted &&
        !ze(this.options, resolvedOptions) &&
        this.#e.getQueryCache().notify({
          type: `observerOptionsUpdated`,
          query: this.#t,
          observer: this,
        }));
    let r = this.hasListeners();
    (r && mt(this.#t, n, this.options, resolvedOptions) && this.#h(),
      this.updateResult(),
      r &&
        (this.#t !== n ||
          M(this.options.enabled, this.#t) !==
            M(resolvedOptions.enabled, this.#t) ||
          je(this.options.staleTime, this.#t) !==
            je(resolvedOptions.staleTime, this.#t)) &&
        this.#g());
    let i = this.#_();
    r &&
      (this.#t !== n ||
        M(this.options.enabled, this.#t) !==
          M(resolvedOptions.enabled, this.#t) ||
        i !== this.#p) &&
      this.#v(i);
  }
  getOptimisticResult(e) {
    let t = this.#e.getQueryCache().build(this.#e, e),
      n = this.createResult(t, e);
    return (
      gt(this, n) &&
        ((this.#r = n), (this.#a = this.options), (this.#i = this.#t.state)),
      n
    );
  }
  getCurrentResult() {
    return this.#r;
  }
  trackResult(e, t) {
    return new Proxy(e, {
      get: (e, n) => (
        this.trackProp(n),
        t?.(n),
        n === `promise` &&
          (this.trackProp(`data`),
          !this.options.experimental_prefetchInRender &&
            this.#o.status === `pending` &&
            this.#o.reject(
              Error(
                `experimental_prefetchInRender feature flag is not enabled`,
              ),
            )),
        Reflect.get(e, n)
      ),
    });
  }
  trackProp(e) {
    this.#m.add(e);
  }
  getCurrentQuery() {
    return this.#t;
  }
  refetch({ ...e } = {}) {
    return this.fetch({
      ...e,
    });
  }
  fetchOptimistic(e) {
    let t = this.#e.defaultQueryOptions(e),
      n = this.#e.getQueryCache().build(this.#e, t);
    return n.fetch().then(() => this.createResult(n, t));
  }
  fetch(e) {
    return this.#h({
      ...e,
      cancelRefetch: e.cancelRefetch ?? !0,
    }).then(() => (this.updateResult(), this.#r));
  }
  #h(e) {
    this.#S();
    let t = this.#t.fetch(this.options, e);
    return (e?.throwOnError || (t = t.catch(j)), t);
  }
  #g() {
    this.#b();
    let e = je(this.options.staleTime, this.#t);
    if (De || this.#r.isStale || !ke(e)) return;
    let t = Ae(this.#r.dataUpdatedAt, e) + 1;
    this.#d = timerApi.setTimeout(() => {
      this.#r.isStale || this.updateResult();
    }, t);
  }
  #_() {
    return (
      (typeof this.options.refetchInterval == `function`
        ? this.options.refetchInterval(this.#t)
        : this.options.refetchInterval) ?? !1
    );
  }
  #v(e) {
    (this.#x(),
      (this.#p = e),
      !(
        De ||
        M(this.options.enabled, this.#t) === !1 ||
        !ke(this.#p) ||
        this.#p === 0
      ) &&
        (this.#f = timerApi.setInterval(() => {
          (this.options.refetchIntervalInBackground || Ze.isFocused()) &&
            this.#h();
        }, this.#p)));
  }
  #y() {
    (this.#g(), this.#v(this.#_()));
  }
  #b() {
    this.#d &&= (timerApi.clearTimeout(this.#d), void 0);
  }
  #x() {
    this.#f &&= (timerApi.clearInterval(this.#f), void 0);
  }
  createResult(query, observerOptions) {
    let n = this.#t,
      r = this.options,
      i = this.#r,
      a = this.#i,
      o = this.#a,
      s = query === n ? this.#n : query.state,
      { state: c } = query,
      queryState = {
        ...c,
      },
      u = !1,
      d;
    if (observerOptions._optimisticResults) {
      let i = this.hasListeners(),
        a = !i && ft(query, observerOptions),
        o = i && mt(query, n, observerOptions, r);
      ((a || o) &&
        (queryState = {
          ...queryState,
          ...ct(c.data, query.options),
        }),
        observerOptions._optimisticResults === `isRestoring` &&
          (queryState.fetchStatus = `idle`));
    }
    let { error: f, errorUpdatedAt: p, status: m } = queryState;
    d = queryState.data;
    let h = !1;
    if (
      observerOptions.placeholderData !== void 0 &&
      d === void 0 &&
      m === `pending`
    ) {
      let e;
      (i?.isPlaceholderData &&
      observerOptions.placeholderData === o?.placeholderData
        ? ((e = i.data), (h = !0))
        : (e =
            typeof observerOptions.placeholderData == `function`
              ? observerOptions.placeholderData(this.#u?.state.data, this.#u)
              : observerOptions.placeholderData),
        e !== void 0 &&
          ((m = `success`), (d = We(i?.data, e, observerOptions)), (u = !0)));
    }
    if (observerOptions.select && d !== void 0 && !h)
      if (i && d === a?.data && observerOptions.select === this.#c) d = this.#l;
      else
        try {
          ((this.#c = observerOptions.select),
            (d = observerOptions.select(d)),
            (d = We(i?.data, d, observerOptions)),
            (this.#l = d),
            (this.#s = null));
        } catch (e) {
          this.#s = e;
        }
    this.#s && ((f = this.#s), (d = this.#l), (p = Date.now()), (m = `error`));
    let g = queryState.fetchStatus === `fetching`,
      _ = m === `pending`,
      v = m === `error`,
      y = _ && g,
      b = d !== void 0,
      observerResult = {
        status: m,
        fetchStatus: queryState.fetchStatus,
        isPending: _,
        isSuccess: m === `success`,
        isError: v,
        isInitialLoading: y,
        isLoading: y,
        data: d,
        dataUpdatedAt: queryState.dataUpdatedAt,
        error: f,
        errorUpdatedAt: p,
        failureCount: queryState.fetchFailureCount,
        failureReason: queryState.fetchFailureReason,
        errorUpdateCount: queryState.errorUpdateCount,
        isFetched:
          queryState.dataUpdateCount > 0 || queryState.errorUpdateCount > 0,
        isFetchedAfterMount:
          queryState.dataUpdateCount > s.dataUpdateCount ||
          queryState.errorUpdateCount > s.errorUpdateCount,
        isFetching: g,
        isRefetching: g && !_,
        isLoadingError: v && !b,
        isPaused: queryState.fetchStatus === `paused`,
        isPlaceholderData: u,
        isRefetchError: v && b,
        isStale: ht(query, observerOptions),
        refetch: this.refetch,
        promise: this.#o,
        isEnabled: M(observerOptions.enabled, query) !== !1,
      };
    if (this.options.experimental_prefetchInRender) {
      let t = (e) => {
          observerResult.status === `error`
            ? e.reject(observerResult.error)
            : observerResult.data !== void 0 && e.resolve(observerResult.data);
        },
        r = () => {
          t((this.#o = observerResult.promise = Qe()));
        },
        i = this.#o;
      switch (i.status) {
        case `pending`:
          query.queryHash === n.queryHash && t(i);
          break;
        case `fulfilled`:
          (observerResult.status === `error` ||
            observerResult.data !== i.value) &&
            r();
          break;
        case `rejected`:
          (observerResult.status !== `error` ||
            observerResult.error !== i.reason) &&
            r();
          break;
      }
    }
    return observerResult;
  }
  updateResult() {
    let e = this.#r,
      t = this.createResult(this.#t, this.options);
    ((this.#i = this.#t.state),
      (this.#a = this.options),
      this.#i.data !== void 0 && (this.#u = this.#t),
      !ze(t, e) &&
        ((this.#r = t),
        this.#C({
          listeners: (() => {
            if (!e) return !0;
            let { notifyOnChangeProps: t } = this.options,
              n = typeof t == `function` ? t() : t;
            if (n === `all` || (!n && !this.#m.size)) return !0;
            let r = new Set(n ?? this.#m);
            return (
              this.options.throwOnError && r.add(`error`),
              Object.keys(this.#r).some((t) => {
                let n = t;
                return this.#r[n] !== e[n] && r.has(n);
              })
            );
          })(),
        })));
  }
  #S() {
    let builtQuery = this.#e.getQueryCache().build(this.#e, this.options);
    if (builtQuery === this.#t) return;
    let t = this.#t;
    ((this.#t = builtQuery),
      (this.#n = builtQuery.state),
      this.hasListeners() &&
        (t?.removeObserver(this), builtQuery.addObserver(this)));
  }
  onQueryUpdate() {
    (this.updateResult(), this.hasListeners() && this.#y());
  }
  #C(e) {
    notifyManager.batch(() => {
      (e.listeners &&
        this.listeners.forEach((e) => {
          e(this.#r);
        }),
        this.#e.getQueryCache().notify({
          query: this.#t,
          type: `observerResultsUpdated`,
        }));
    });
  }
};
function dt(e, t) {
  return (
    M(t.enabled, e) !== !1 &&
    e.state.data === void 0 &&
    !(e.state.status === `error` && t.retryOnMount === !1)
  );
}
function ft(e, t) {
  return dt(e, t) || (e.state.data !== void 0 && pt(e, t, t.refetchOnMount));
}
function pt(e, t, require) {
  if (M(t.enabled, e) !== !1 && je(t.staleTime, e) !== `static`) {
    let r = typeof require == `function` ? require(e) : require;
    return r === `always` || (r !== !1 && ht(e, t));
  }
  return !1;
}
function mt(e, t, n, r) {
  return (
    (e !== t || M(r.enabled, e) === !1) &&
    (!n.suspense || e.state.status !== `error`) &&
    ht(e, n)
  );
}
function ht(e, t) {
  return M(t.enabled, e) !== !1 && e.isStaleByTime(je(t.staleTime, e));
}
function gt(e, t) {
  return !ze(e.getCurrentResult(), t);
}
function _t(e) {
  return {
    onFetch: (queryFnContext, n) => {
      let r = queryFnContext.options,
        i = queryFnContext.fetchOptions?.meta?.fetchMore?.direction,
        a = queryFnContext.state.data?.pages || [],
        o = queryFnContext.state.data?.pageParams || [],
        s = {
          pages: [],
          pageParams: [],
        },
        c = 0,
        l = async () => {
          let n = !1,
            l = (e) => {
              Object.defineProperty(e, `signal`, {
                enumerable: !0,
                get: () => (
                  queryFnContext.signal.aborted
                    ? (n = !0)
                    : queryFnContext.signal.addEventListener(`abort`, () => {
                        n = !0;
                      }),
                  queryFnContext.signal
                ),
              });
            },
            u = Ye(queryFnContext.options, queryFnContext.fetchOptions),
            d = async (e, r, i) => {
              if (n) return Promise.reject();
              if (r == null && e.pages.length) return Promise.resolve(e);
              let a = await u(
                  (() => {
                    let e = {
                      client: queryFnContext.client,
                      queryKey: queryFnContext.queryKey,
                      pageParam: r,
                      direction: i ? `backward` : `forward`,
                      meta: queryFnContext.options.meta,
                    };
                    return (l(e), e);
                  })(),
                ),
                { maxPages: o } = queryFnContext.options,
                require = i ? qe : Ke;
              return {
                pages: require(e.pages, a, o),
                pageParams: require(e.pageParams, r, o),
              };
            };
          if (i && a.length) {
            let e = i === `backward`,
              t = e ? yt : vt,
              n = {
                pages: a,
                pageParams: o,
              };
            s = await d(n, t(r, n), e);
          } else {
            let t = e ?? a.length;
            do {
              let e = c === 0 ? (o[0] ?? r.initialPageParam) : vt(r, s);
              if (c > 0 && e == null) break;
              ((s = await d(s, e)), c++);
            } while (c < t);
          }
          return s;
        };
      queryFnContext.options.persister
        ? (queryFnContext.fetchFn = () =>
            queryFnContext.options.persister?.(
              l,
              {
                client: queryFnContext.client,
                queryKey: queryFnContext.queryKey,
                meta: queryFnContext.options.meta,
                signal: queryFnContext.signal,
              },
              n,
            ))
        : (queryFnContext.fetchFn = l);
    },
  };
}
function vt(e, { pages: t, pageParams: n }) {
  let r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function yt(e, { pages: t, pageParams: n }) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
function bt(e, t) {
  return t ? vt(e, t) != null : !1;
}
function xt(e, t) {
  return !t || !e.getPreviousPageParam ? !1 : yt(e, t) != null;
}
var St = class extends ot {
  #e;
  #t;
  #n;
  #r;
  constructor(mutationConfig) {
    (super(),
      (this.#e = mutationConfig.client),
      (this.mutationId = mutationConfig.mutationId),
      (this.#n = mutationConfig.mutationCache),
      (this.#t = []),
      (this.state = mutationConfig.state || Ct()),
      this.setOptions(mutationConfig.options),
      this.scheduleGc());
  }
  setOptions(e) {
    ((this.options = e), this.updateGcTime(this.options.gcTime));
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(e) {
    this.#t.includes(e) ||
      (this.#t.push(e),
      this.clearGcTimeout(),
      this.#n.notify({
        type: `observerAdded`,
        mutation: this,
        observer: e,
      }));
  }
  removeObserver(e) {
    ((this.#t = this.#t.filter((t) => t !== e)),
      this.scheduleGc(),
      this.#n.notify({
        type: `observerRemoved`,
        mutation: this,
        observer: e,
      }));
  }
  optionalRemove() {
    this.#t.length ||
      (this.state.status === `pending`
        ? this.scheduleGc()
        : this.#n.remove(this));
  }
  continue() {
    return this.#r?.continue() ?? this.execute(this.state.variables);
  }
  async execute(e) {
    let t = () => {
        this.#i({
          type: `continue`,
        });
      },
      n = {
        client: this.#e,
        meta: this.options.meta,
        mutationKey: this.options.mutationKey,
      };
    this.#r = at({
      fn: () =>
        this.options.mutationFn
          ? this.options.mutationFn(e, n)
          : Promise.reject(Error(`No mutationFn found`)),
      onFail: (e, t) => {
        this.#i({
          type: `failed`,
          failureCount: e,
          error: t,
        });
      },
      onPause: () => {
        this.#i({
          type: `pause`,
        });
      },
      onContinue: t,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => this.#n.canRun(this),
    });
    let r = this.state.status === `pending`,
      i = !this.#r.canStart();
    try {
      if (r) t();
      else {
        (this.#i({
          type: `pending`,
          variables: e,
          isPaused: i,
        }),
          await this.#n.config.onMutate?.(e, this, n));
        let t = await this.options.onMutate?.(e, n);
        t !== this.state.context &&
          this.#i({
            type: `pending`,
            context: t,
            variables: e,
            isPaused: i,
          });
      }
      let a = await this.#r.start();
      return (
        await this.#n.config.onSuccess?.(a, e, this.state.context, this, n),
        await this.options.onSuccess?.(a, e, this.state.context, n),
        await this.#n.config.onSettled?.(
          a,
          null,
          this.state.variables,
          this.state.context,
          this,
          n,
        ),
        await this.options.onSettled?.(a, null, e, this.state.context, n),
        this.#i({
          type: `success`,
          data: a,
        }),
        a
      );
    } catch (t) {
      try {
        throw (
          await this.#n.config.onError?.(t, e, this.state.context, this, n),
          await this.options.onError?.(t, e, this.state.context, n),
          await this.#n.config.onSettled?.(
            void 0,
            t,
            this.state.variables,
            this.state.context,
            this,
            n,
          ),
          await this.options.onSettled?.(void 0, t, e, this.state.context, n),
          t
        );
      } finally {
        this.#i({
          type: `error`,
          error: t,
        });
      }
    } finally {
      this.#n.runNext(this);
    }
  }
  #i(action) {
    ((this.state = ((t) => {
      switch (action.type) {
        case `failed`:
          return {
            ...t,
            failureCount: action.failureCount,
            failureReason: action.error,
          };
        case `pause`:
          return {
            ...t,
            isPaused: !0,
          };
        case `continue`:
          return {
            ...t,
            isPaused: !1,
          };
        case `pending`:
          return {
            ...t,
            context: action.context,
            data: void 0,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: action.isPaused,
            status: `pending`,
            variables: action.variables,
            submittedAt: Date.now(),
          };
        case `success`:
          return {
            ...t,
            data: action.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: `success`,
            isPaused: !1,
          };
        case `error`:
          return {
            ...t,
            data: void 0,
            error: action.error,
            failureCount: t.failureCount + 1,
            failureReason: action.error,
            isPaused: !1,
            status: `error`,
          };
      }
    })(this.state)),
      notifyManager.batch(() => {
        (this.#t.forEach((t) => {
          t.onMutationUpdate(action);
        }),
          this.#n.notify({
            mutation: this,
            type: `updated`,
            action: action,
          }));
      }));
  }
};
function Ct() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: `idle`,
    variables: void 0,
    submittedAt: 0,
  };
}
var wt = class extends Ce {
  constructor(e = {}) {
    (super(),
      (this.config = e),
      (this.#e = new Set()),
      (this.#t = new Map()),
      (this.#n = 0));
  }
  #e;
  #t;
  #n;
  build(e, t, n) {
    let r = new St({
      client: e,
      mutationCache: this,
      mutationId: ++this.#n,
      options: e.defaultMutationOptions(t),
      state: n,
    });
    return (this.add(r), r);
  }
  add(e) {
    this.#e.add(e);
    let t = Tt(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t);
      n ? n.push(e) : this.#t.set(t, [e]);
    }
    this.notify({
      type: `added`,
      mutation: e,
    });
  }
  remove(e) {
    if (this.#e.delete(e)) {
      let t = Tt(e);
      if (typeof t == `string`) {
        let n = this.#t.get(t);
        if (n)
          if (n.length > 1) {
            let t = n.indexOf(e);
            t !== -1 && n.splice(t, 1);
          } else n[0] === e && this.#t.delete(t);
      }
    }
    this.notify({
      type: `removed`,
      mutation: e,
    });
  }
  canRun(e) {
    let t = Tt(e);
    if (typeof t == `string`) {
      let n = this.#t.get(t)?.find((e) => e.state.status === `pending`);
      return !n || n === e;
    } else return !0;
  }
  runNext(e) {
    let t = Tt(e);
    return typeof t == `string`
      ? (this.#t
          .get(t)
          ?.find((t) => t !== e && t.state.isPaused)
          ?.continue() ?? Promise.resolve())
      : Promise.resolve();
  }
  clear() {
    notifyManager.batch(() => {
      (this.#e.forEach((e) => {
        this.notify({
          type: `removed`,
          mutation: e,
        });
      }),
        this.#e.clear(),
        this.#t.clear());
    });
  }
  getAll() {
    return Array.from(this.#e);
  }
  find(e) {
    let t = {
      exact: !0,
      ...e,
    };
    return this.getAll().find((e) => Ne(t, e));
  }
  findAll(e = {}) {
    return this.getAll().filter((t) => Ne(e, t));
  }
  notify(e) {
    notifyManager.batch(() => {
      this.listeners.forEach((t) => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    let e = this.getAll().filter((e) => e.state.isPaused);
    return notifyManager.batch(() =>
      Promise.all(e.map((e) => e.continue().catch(j))),
    );
  }
};
function Tt(e) {
  return e.options.scope?.id;
}
var Et = class extends Ce {
    #e;
    #t = void 0;
    #n;
    #r;
    constructor(e, t) {
      (super(),
        (this.#e = e),
        this.setOptions(t),
        this.bindMethods(),
        this.#i());
    }
    bindMethods() {
      ((this.mutate = this.mutate.bind(this)),
        (this.reset = this.reset.bind(this)));
    }
    setOptions(e) {
      let t = this.options;
      ((this.options = this.#e.defaultMutationOptions(e)),
        ze(this.options, t) ||
          this.#e.getMutationCache().notify({
            type: `observerOptionsUpdated`,
            mutation: this.#n,
            observer: this,
          }),
        t?.mutationKey &&
        this.options.mutationKey &&
        Fe(t.mutationKey) !== Fe(this.options.mutationKey)
          ? this.reset()
          : this.#n?.state.status === `pending` &&
            this.#n.setOptions(this.options));
    }
    onUnsubscribe() {
      this.hasListeners() || this.#n?.removeObserver(this);
    }
    onMutationUpdate(e) {
      (this.#i(), this.#a(e));
    }
    getCurrentResult() {
      return this.#t;
    }
    reset() {
      (this.#n?.removeObserver(this), (this.#n = void 0), this.#i(), this.#a());
    }
    mutate(e, t) {
      return (
        (this.#r = t),
        this.#n?.removeObserver(this),
        (this.#n = this.#e.getMutationCache().build(this.#e, this.options)),
        this.#n.addObserver(this),
        this.#n.execute(e)
      );
    }
    #i() {
      let e = this.#n?.state ?? Ct();
      this.#t = {
        ...e,
        isPending: e.status === `pending`,
        isSuccess: e.status === `success`,
        isError: e.status === `error`,
        isIdle: e.status === `idle`,
        mutate: this.mutate,
        reset: this.reset,
      };
    }
    #a(e) {
      notifyManager.batch(() => {
        if (this.#r && this.hasListeners()) {
          let t = this.#t.variables,
            n = this.#t.context,
            r = {
              client: this.#e,
              meta: this.options.meta,
              mutationKey: this.options.mutationKey,
            };
          e?.type === `success`
            ? (this.#r.onSuccess?.(e.data, t, n, r),
              this.#r.onSettled?.(e.data, null, t, n, r))
            : e?.type === `error` &&
              (this.#r.onError?.(e.error, t, n, r),
              this.#r.onSettled?.(void 0, e.error, t, n, r));
        }
        this.listeners.forEach((e) => {
          e(this.#t);
        });
      });
    }
  },
  Dt = class extends Ce {
    constructor(e = {}) {
      (super(), (this.config = e), (this.#e = new Map()));
    }
    #e;
    build(e, t, n) {
      let r = t.queryKey,
        i = t.queryHash ?? Pe(r, t),
        a = this.get(i);
      return (
        a ||
          ((a = new st({
            client: e,
            queryKey: r,
            queryHash: i,
            options: e.defaultQueryOptions(t),
            state: n,
            defaultOptions: e.getQueryDefaults(r),
          })),
          this.add(a)),
        a
      );
    }
    add(e) {
      this.#e.has(e.queryHash) ||
        (this.#e.set(e.queryHash, e),
        this.notify({
          type: `added`,
          query: e,
        }));
    }
    remove(e) {
      let t = this.#e.get(e.queryHash);
      t &&
        (e.destroy(),
        t === e && this.#e.delete(e.queryHash),
        this.notify({
          type: `removed`,
          query: e,
        }));
    }
    clear() {
      notifyManager.batch(() => {
        this.getAll().forEach((e) => {
          this.remove(e);
        });
      });
    }
    get(e) {
      return this.#e.get(e);
    }
    getAll() {
      return [...this.#e.values()];
    }
    find(e) {
      let t = {
        exact: !0,
        ...e,
      };
      return this.getAll().find((e) => Me(t, e));
    }
    findAll(e = {}) {
      let t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter((t) => Me(e, t)) : t;
    }
    notify(e) {
      notifyManager.batch(() => {
        this.listeners.forEach((t) => {
          t(e);
        });
      });
    }
    onFocus() {
      notifyManager.batch(() => {
        this.getAll().forEach((e) => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      notifyManager.batch(() => {
        this.getAll().forEach((e) => {
          e.onOnline();
        });
      });
    }
  },
  Ot = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    constructor(e = {}) {
      ((this.#e = e.queryCache || new Dt()),
        (this.#t = e.mutationCache || new wt()),
        (this.#n = e.defaultOptions || {}),
        (this.#r = new Map()),
        (this.#i = new Map()),
        (this.#a = 0));
    }
    mount() {
      (this.#a++,
        this.#a === 1 &&
          ((this.#o = Ze.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onFocus());
          })),
          (this.#s = tt.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onOnline());
          }))));
    }
    unmount() {
      (this.#a--,
        this.#a === 0 &&
          (this.#o?.(), (this.#o = void 0), this.#s?.(), (this.#s = void 0)));
    }
    isFetching(e) {
      return this.#e.findAll({
        ...e,
        fetchStatus: `fetching`,
      }).length;
    }
    isMutating(e) {
      return this.#t.findAll({
        ...e,
        status: `pending`,
      }).length;
    }
    getQueryData(e) {
      let t = this.defaultQueryOptions({
        queryKey: e,
      });
      return this.#e.get(t.queryHash)?.state.data;
    }
    ensureQueryData(e) {
      let defaultedQueryOptions = this.defaultQueryOptions(e),
        queryInstance = this.#e.build(this, defaultedQueryOptions),
        r = queryInstance.state.data;
      return r === void 0
        ? this.fetchQuery(e)
        : (e.revalidateIfStale &&
            queryInstance.isStaleByTime(
              je(defaultedQueryOptions.staleTime, queryInstance),
            ) &&
            this.prefetchQuery(defaultedQueryOptions),
          Promise.resolve(r));
    }
    getQueriesData(e) {
      return this.#e.findAll(e).map(({ queryKey: e, state: t }) => [e, t.data]);
    }
    setQueryData(e, t, n) {
      let r = this.defaultQueryOptions({
          queryKey: e,
        }),
        i = this.#e.get(r.queryHash)?.state.data,
        a = Oe(t, i);
      if (a !== void 0)
        return this.#e.build(this, r).setData(a, {
          ...n,
          manual: !0,
        });
    }
    setQueriesData(e, t, n) {
      return notifyManager.batch(() =>
        this.#e
          .findAll(e)
          .map(({ queryKey: e }) => [e, this.setQueryData(e, t, n)]),
      );
    }
    getQueryState(e) {
      let t = this.defaultQueryOptions({
        queryKey: e,
      });
      return this.#e.get(t.queryHash)?.state;
    }
    removeQueries(e) {
      let t = this.#e;
      notifyManager.batch(() => {
        t.findAll(e).forEach((e) => {
          t.remove(e);
        });
      });
    }
    resetQueries(e, t) {
      let n = this.#e;
      return notifyManager.batch(
        () => (
          n.findAll(e).forEach((e) => {
            e.reset();
          }),
          this.refetchQueries(
            {
              type: `active`,
              ...e,
            },
            t,
          )
        ),
      );
    }
    cancelQueries(e, t = {}) {
      let n = {
          revert: !0,
          ...t,
        },
        r = notifyManager.batch(() =>
          this.#e.findAll(e).map((e) => e.cancel(n)),
        );
      return Promise.all(r).then(j).catch(j);
    }
    invalidateQueries(e, t = {}) {
      return notifyManager.batch(
        () => (
          this.#e.findAll(e).forEach((e) => {
            e.invalidate();
          }),
          e?.refetchType === `none`
            ? Promise.resolve()
            : this.refetchQueries(
                {
                  ...e,
                  type: e?.refetchType ?? e?.type ?? `active`,
                },
                t,
              )
        ),
      );
    }
    refetchQueries(e, t = {}) {
      let n = {
          ...t,
          cancelRefetch: t.cancelRefetch ?? !0,
        },
        r = notifyManager.batch(() =>
          this.#e
            .findAll(e)
            .filter((e) => !e.isDisabled() && !e.isStatic())
            .map((e) => {
              let t = e.fetch(void 0, n);
              return (
                n.throwOnError || (t = t.catch(j)),
                e.state.fetchStatus === `paused` ? Promise.resolve() : t
              );
            }),
        );
      return Promise.all(r).then(j);
    }
    fetchQuery(e) {
      let defaultedQueryOptions = this.defaultQueryOptions(e);
      defaultedQueryOptions.retry === void 0 &&
        (defaultedQueryOptions.retry = !1);
      let queryInstance = this.#e.build(this, defaultedQueryOptions);
      return queryInstance.isStaleByTime(
        je(defaultedQueryOptions.staleTime, queryInstance),
      )
        ? queryInstance.fetch(defaultedQueryOptions)
        : Promise.resolve(queryInstance.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(j).catch(j);
    }
    fetchInfiniteQuery(e) {
      return ((e.behavior = _t(e.pages)), this.fetchQuery(e));
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(j).catch(j);
    }
    ensureInfiniteQueryData(e) {
      return ((e.behavior = _t(e.pages)), this.ensureQueryData(e));
    }
    resumePausedMutations() {
      return tt.isOnline()
        ? this.#t.resumePausedMutations()
        : Promise.resolve();
    }
    getQueryCache() {
      return this.#e;
    }
    getMutationCache() {
      return this.#t;
    }
    getDefaultOptions() {
      return this.#n;
    }
    setDefaultOptions(e) {
      this.#n = e;
    }
    setQueryDefaults(e, t) {
      this.#r.set(Fe(e), {
        queryKey: e,
        defaultOptions: t,
      });
    }
    getQueryDefaults(e) {
      let t = [...this.#r.values()],
        n = {};
      return (
        t.forEach((t) => {
          Ie(e, t.queryKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    setMutationDefaults(e, t) {
      this.#i.set(Fe(e), {
        mutationKey: e,
        defaultOptions: t,
      });
    }
    getMutationDefaults(e) {
      let t = [...this.#i.values()],
        n = {};
      return (
        t.forEach((t) => {
          Ie(e, t.mutationKey) && Object.assign(n, t.defaultOptions);
        }),
        n
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      let queryOptions = {
        ...this.#n.queries,
        ...this.getQueryDefaults(e.queryKey),
        ...e,
        _defaulted: !0,
      };
      return (
        (queryOptions.queryHash ||= Pe(queryOptions.queryKey, queryOptions)),
        queryOptions.refetchOnReconnect === void 0 &&
          (queryOptions.refetchOnReconnect =
            queryOptions.networkMode !== `always`),
        queryOptions.throwOnError === void 0 &&
          (queryOptions.throwOnError = !!queryOptions.suspense),
        !queryOptions.networkMode &&
          queryOptions.persister &&
          (queryOptions.networkMode = `offlineFirst`),
        queryOptions.queryFn === Je && (queryOptions.enabled = !1),
        queryOptions
      );
    }
    defaultMutationOptions(e) {
      return e?._defaulted
        ? e
        : {
            ...this.#n.mutations,
            ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
            ...e,
            _defaulted: !0,
          };
    }
    clear() {
      (this.#e.clear(), this.#t.clear());
    }
  },
  kt = A(new Ot()),
  At = (e, t, n) => e?.suspense && jt(t),
  jt = (e, t) => e.isPending && !0,
  Mt = ({ result: e, throwOnError: t, query: n }) =>
    e.isError && !e.isFetching && Nt(t, [e.error, n]);
function Nt(require, t) {
  return typeof require == `function` ? require(...t) : !!require;
}
var Pt = (e) =>
  e.suspense && typeof e.staleTime != `number`
    ? {
        ...e,
        staleTime: 1e3,
      }
    : e;
function Ft(require, t, n = (e) => e(kt)) {
  let r = A(0),
    i = A(n),
    a = A(() => new WeakMap()),
    o = A((t) => {
      let n = t(i),
        r = require(t),
        defaultedObserverOptions = n.defaultQueryOptions(r),
        s = t(a).get(n);
      return (
        (defaultedObserverOptions._optimisticResults = `optimistic`),
        s && s.setOptions(defaultedObserverOptions),
        Pt(defaultedObserverOptions)
      );
    }),
    s = A((e) => {
      let n = e(i),
        r = e(o),
        s = e(a),
        c = s.get(n);
      if (c) return c;
      let l = new t(n, r);
      return (s.set(n, l), l);
    }),
    c = A((e) => {
      let queryObserver = e(s),
        n = e(o),
        r = A(queryObserver.getOptimisticResult(n));
      return (
        (r.onMount = (e) => {
          let unsubscribe = queryObserver.subscribe(
            notifyManager.batchCalls(e),
          );
          return () => {
            (queryObserver.getCurrentResult().isError &&
              queryObserver.getCurrentQuery().reset(),
              unsubscribe());
          };
        }),
        r
      );
    });
  return A(
    (e) => {
      e(r);
      let t = e(s),
        n = e(o),
        i = e(e(c));
      if (At(n, i)) return t.fetchOptimistic(n);
      if (
        Mt({
          result: i,
          query: t.getCurrentQuery(),
          throwOnError: n.throwOnError,
        })
      )
        throw i.error;
      return i;
    },
    (e, t) => {
      t(r, (e) => e + 1);
    },
  );
}
function It(e, t = (e) => e(kt)) {
  return Ft(e, ut, t);
}
function Lt(e, t, require) {
  let r = {
    cache: e,
    resolve(e, i) {
      let bindingCacheEntry = rn(e, i, t),
        o =
          r.cache === `signal`
            ? bindingCacheEntry.signalBindings
            : bindingCacheEntry.cachedBindings,
        s = o.get(r);
      if (s !== void 0) return s;
      let c = require(bindingCacheEntry, i);
      return (o.set(r, c), c);
    },
    scope: t,
  };
  return r;
}
function Rt(e, t, require) {
  let r = require ?? ((e) => t.store.get(e));
  return function (storeContext, a) {
    if (a !== void 0 || arguments.length === 2) {
      let n = storeContext,
        r = rn(t, e, n.scope);
      return n.resolve(r, e, a);
    }
    if (Jt(storeContext))
      return require != null && storeContext.store === t.store
        ? require(storeContext.atom)
        : storeContext.get();
    let o = rn(t, e, storeContext.scope);
    return r(storeContext.resolve(o, e));
  };
}
function zt(e, t, n) {
  let resolvedAtomValue = e.get(t, n);
  if (Jt(resolvedAtomValue)) return resolvedAtomValue.get();
  let i = rn(e.node, e.chain, resolvedAtomValue.scope);
  return e.node.store.get(resolvedAtomValue.resolve(i, e.chain));
}
function Bt(e, t) {
  return (n, r) => {
    let i = rn(t, e, n.scope);
    on(i.store, n.resolve(i, e), r);
  };
}
function Vt(e, t, n) {
  return (require, i) => {
    let a = new Map();
    return (o) => {
      let s = Ht(o, i);
      if (a.has(s)) return a.get(s);
      let derivedFamilySignal = Gt(e, t, n, o),
        l = require(o, {
          derived: derivedFamilySignal.derived,
          family: derivedFamilySignal.family,
          get: derivedFamilySignal.get,
          signal: derivedFamilySignal.signal,
          scope: n,
        });
      return (a.set(s, l), l);
    };
  };
}
function Ht(e, t) {
  return t?.key == null
    ? !Array.isArray(e) && !Wt(e)
      ? e
      : JSON.stringify(Ut(e))
    : t.key(e);
}
function Ut(e) {
  if (Array.isArray(e)) return e.map(Ut);
  if (!Wt(e)) return e;
  let t = {};
  for (let n of Object.keys(e).sort()) t[n] = Ut(e[n]);
  return t;
}
function Wt(e) {
  if (typeof e != `object` || !e) return !1;
  let t = Object.getPrototypeOf(e);
  return t === Object.prototype || t == null;
}
function Gt(e, t, n, r) {
  return {
    derived: (t) =>
      qt(
        e.store,
        A((n) =>
          t(
            (e) => n(e.atom),
            Object.assign(Qt(e), {
              key: r,
            }),
          ),
        ),
      ),
    family: Vt(e, t, n),
    get: Rt(t, e),
    signal: (require, i) => {
      let a = A(
          typeof require == `function`
            ? require(
                Object.assign(Qt(e), {
                  key: r,
                }),
              )
            : require,
        ),
        o = i?.onMount;
      return (
        o != null &&
          (a.onMount = (n) =>
            o(
              (e) => {
                n(e);
              },
              Object.assign(sn(e.token, t, e), {
                key: r,
              }),
            ) ?? void 0),
        Kt(e.store, a)
      );
    },
  };
}
function Kt(e, t) {
  return {
    atom: t,
    get() {
      return e.get(t);
    },
    set(n) {
      on(e, t, n);
    },
    subscribe(n) {
      return e.sub(t, n);
    },
    store: e,
  };
}
function qt(e, t) {
  return {
    atom: t,
    get() {
      return e.get(t);
    },
    subscribe(n) {
      return e.sub(t, n);
    },
    store: e,
  };
}
function Jt(e) {
  return typeof e == `object` && !!e && `atom` in e && `store` in e;
}
function Yt(e, t) {
  return {
    async cancel(n, r, i) {
      await ln(e, n, t).cancel(r, i);
    },
    getData(n) {
      return ln(e, n, t).getData();
    },
    getOptions(n) {
      return ln(e, n, t).getOptions();
    },
    async fetch(n, r) {
      return arguments.length === 1
        ? ln(e, n, t).fetch()
        : ln(e, Rt(e.chain, e.node, t)(n, r), t).fetch();
    },
    async invalidate(n, r, i) {
      await ln(e, n, t).invalidate(r, i);
    },
    setData(n, r, i) {
      return ln(e, n, t).setData(r, i);
    },
    snapshot(n) {
      return ln(e, n, t);
    },
  };
}
function Xt(e) {
  return Jt(e) && `set` in e;
}
function Zt(e) {
  return un(e);
}
function Qt(e) {
  return {
    get queryClient() {
      if (e.queryClient == null) throw Error(`Missing query client`);
      return e.queryClient;
    },
    scope: Zt(e),
  };
}
function $t(e, t, n) {
  return Object.assign(Qt(t), {
    get: Rt(e, t, n),
  });
}
function en(e, require) {
  (e.parent != null && en(e.parent, require), require(e.contextVersionAtom));
}
function tn(e, t) {
  let n = new Map(),
    r = t.parent;
  for (; r != null; ) {
    let t = e.get(r.id);
    if (t == null) break;
    (n.set(r.id, t), (r = r.parent));
  }
  return n;
}
function nn(e, t) {
  let n = e;
  for (; n != null; ) {
    if (n.token === t) return n;
    n = n.parent;
  }
  throw Error(`Missing scope instance`);
}
function rn(e, t, n) {
  return t.get(n.id) ?? nn(e, n);
}
function an(e, t) {
  let n = e.get(t.id);
  if (n == null) throw Error(`Missing scope instance`);
  return n;
}
function on(e, t, n) {
  e.set(t, n);
}
function sn(e, t, queryStoreContext, r) {
  let i = {
    chain: t,
    get: Rt(t, queryStoreContext, r),
    node: queryStoreContext,
    query: Yt(
      {
        chain: t,
        node: queryStoreContext,
      },
      r,
    ),
    get queryClient() {
      if (queryStoreContext.queryClient == null)
        throw Error(`Missing query client`);
      return queryStoreContext.queryClient;
    },
    scope: e,
    value: Zt(queryStoreContext),
  };
  function a(e, r) {
    if (Xt(e)) {
      on(e.store, e.atom, r);
      return;
    }
    Bt(t, queryStoreContext)(e, r);
  }
  function o(r) {
    return Se(
      (i) => r(sn(e, t, queryStoreContext, i)),
      queryStoreContext.store,
    );
  }
  return ((i.set = a), (i.watch = o), i);
}
function cn(e, t, n) {
  let r = rn(e.node, e.chain, t.scope);
  if (r.queryClient == null) throw Error(`Missing query client`);
  return (
    n != null && en(r, n),
    {
      queryClient: r.queryClient,
      queryOptions: t.getOptions($t(e.chain, r, n)),
    }
  );
}
function ln(e, t, n) {
  let resolvedQueryConfig = cn(e, t, n);
  return {
    queryKey: resolvedQueryConfig.queryOptions.queryKey,
    async cancel(e, t) {
      await resolvedQueryConfig.queryClient.cancelQueries(
        {
          ...e,
          queryKey: resolvedQueryConfig.queryOptions.queryKey,
        },
        t,
      );
    },
    getData() {
      return resolvedQueryConfig.queryClient.getQueryData(
        resolvedQueryConfig.queryOptions.queryKey,
      );
    },
    getOptions() {
      return resolvedQueryConfig.queryOptions;
    },
    fetch() {
      return resolvedQueryConfig.queryClient.fetchQuery(
        resolvedQueryConfig.queryOptions,
      );
    },
    async invalidate(e, t) {
      await resolvedQueryConfig.queryClient.invalidateQueries(
        {
          ...e,
          queryKey: resolvedQueryConfig.queryOptions.queryKey,
        },
        t,
      );
    },
    setData(e, t) {
      return resolvedQueryConfig.queryClient.setQueryData(
        resolvedQueryConfig.queryOptions.queryKey,
        e,
        t,
      );
    },
  };
}
function un(e) {
  let t = e.parent == null ? void 0 : un(e.parent);
  return t == null
    ? e.value
    : {
        ...t,
        ...e.value,
      };
}
function dn(e, t) {
  return {
    __scopeBrand: e,
    getKey: t?.key,
    id: Symbol(),
    parent: t?.parent,
    retain: t?.retain,
  };
}
function fn(e, require, n) {
  return Lt(`signal`, e, (r, i) => {
    let a = A(typeof require == `function` ? require(Qt(r)) : require),
      o = n?.onMount;
    return (
      o != null &&
        (a.onMount = (t) =>
          o(
            (e) => {
              t(e);
            },
            sn(e, i, r),
          ) ?? void 0),
      a
    );
  });
}
function pn(e, require, n) {
  let r = {
    resolve(i, a, o) {
      let s = i.token === e ? i : rn(i, a, e),
        cachedValue = s.familyBindings.get(r);
      cachedValue ??
        ((cachedValue = new Map()), s.familyBindings.set(r, cachedValue));
      let l = Ht(o, n);
      if (cachedValue.has(l)) return cachedValue.get(l);
      let u = Zt(s),
        derivedSignal = Gt(s, a, u, o),
        f = require(o, {
          derived: derivedSignal.derived,
          family: derivedSignal.family,
          get: derivedSignal.get,
          signal: derivedSignal.signal,
          scope: u,
        });
      return (cachedValue.set(l, f), f);
    },
    scope: e,
  };
  return r;
}
function mn(e, require) {
  return Lt(`cached`, e, (e, n) => A((r) => (en(e, r), require($t(n, e, r)))));
}
function hn(e, require) {
  return Object.assign(
    Lt(`cached`, e, (e, n) => {
      if (e.queryClient == null)
        throw Error(`querySignal requires a QueryClient on Scope`);
      return It(
        (r) => (
          en(e, r),
          {
            ...require($t(n, e, r)),
            refetchOnMount: !1,
          }
        ),
        () => e.queryClient,
      );
    }),
    {
      getOptions: require,
    },
  );
}
function gn(e, require) {
  return Se((n) => require(sn(e.scope, e.chain, e.node, n)), e.node.store);
}
function _n(e, storeContext, n) {
  if (Xt(storeContext)) {
    on(storeContext.store, storeContext.atom, n);
    return;
  }
  let r = rn(e.node, e.chain, storeContext.scope);
  on(r.store, storeContext.resolve(r, e.chain), n);
}
var vn = t((e, module) => {
    function n() {
      ((this.__data__ = []), (this.size = 0));
    }
    module.exports = n;
  }),
  yn = t((e, module) => {
    function n(e, t) {
      return e === t || (e !== e && t !== t);
    }
    module.exports = n;
  }),
  bn = t((e, module) => {
    var require = yn();
    function r(e, t) {
      for (var r = e.length; r--; ) if (require(e[r][0], t)) return r;
      return -1;
    }
    module.exports = r;
  }),
  xn = t((e, module) => {
    var require = bn(),
      r = Array.prototype.splice;
    function i(e) {
      var t = this.__data__,
        i = require(t, e);
      return i < 0
        ? !1
        : (i == t.length - 1 ? t.pop() : r.call(t, i, 1), --this.size, !0);
    }
    module.exports = i;
  }),
  Sn = t((e, module) => {
    var require = bn();
    function r(e) {
      var t = this.__data__,
        r = require(t, e);
      return r < 0 ? void 0 : t[r][1];
    }
    module.exports = r;
  }),
  Cn = t((e, module) => {
    var require = bn();
    function r(e) {
      return require(this.__data__, e) > -1;
    }
    module.exports = r;
  }),
  wn = t((e, module) => {
    var require = bn();
    function r(e, t) {
      var r = this.__data__,
        i = require(r, e);
      return (i < 0 ? (++this.size, r.push([e, t])) : (r[i][1] = t), this);
    }
    module.exports = r;
  }),
  Tn = t((e, module) => {
    var n = vn(),
      r = xn(),
      i = Sn(),
      a = Cn(),
      o = wn();
    function s(e) {
      var t = -1,
        n = e == null ? 0 : e.length;
      for (this.clear(); ++t < n; ) {
        var r = e[t];
        this.set(r[0], r[1]);
      }
    }
    ((s.prototype.clear = n),
      (s.prototype.delete = r),
      (s.prototype.get = i),
      (s.prototype.has = a),
      (s.prototype.set = o),
      (module.exports = s));
  }),
  En = t((e, module) => {
    var n = Tn();
    function r() {
      ((this.__data__ = new n()), (this.size = 0));
    }
    module.exports = r;
  }),
  Dn = t((e, module) => {
    function n(e) {
      var t = this.__data__,
        n = t.delete(e);
      return ((this.size = t.size), n);
    }
    module.exports = n;
  }),
  On = t((e, module) => {
    function n(e) {
      return this.__data__.get(e);
    }
    module.exports = n;
  }),
  kn = t((e, module) => {
    function n(e) {
      return this.__data__.has(e);
    }
    module.exports = n;
  }),
  An = t((e, module) => {
    module.exports =
      typeof global == `object` && global && global.Object === Object && global;
  }),
  P = t((e, module) => {
    var n = An(),
      r = typeof self == `object` && self && self.Object === Object && self;
    module.exports = n || r || Function(`return this`)();
  }),
  jn = t((e, module) => {
    module.exports = P().Symbol;
  }),
  Mn = t((e, module) => {
    var n = jn(),
      r = Object.prototype,
      i = r.hasOwnProperty,
      a = r.toString,
      o = n ? n.toStringTag : void 0;
    function s(e) {
      var t = i.call(e, o),
        n = e[o];
      try {
        e[o] = void 0;
        var r = !0;
      } catch {}
      var s = a.call(e);
      return (r && (t ? (e[o] = n) : delete e[o]), s);
    }
    module.exports = s;
  }),
  Nn = t((e, module) => {
    var n = Object.prototype.toString;
    function r(e) {
      return n.call(e);
    }
    module.exports = r;
  }),
  Pn = t((e, module) => {
    var n = jn(),
      require = Mn(),
      i = Nn(),
      a = `[object Null]`,
      o = `[object Undefined]`,
      s = n ? n.toStringTag : void 0;
    function c(e) {
      return e == null
        ? e === void 0
          ? o
          : a
        : s && s in Object(e)
          ? require(e)
          : i(e);
    }
    module.exports = c;
  }),
  Fn = t((e, module) => {
    function n(e) {
      var t = typeof e;
      return e != null && (t == `object` || t == `function`);
    }
    module.exports = n;
  }),
  In = t((e, module) => {
    var require = Pn(),
      r = Fn(),
      i = `[object AsyncFunction]`,
      a = `[object Function]`,
      o = `[object GeneratorFunction]`,
      s = `[object Proxy]`;
    function c(e) {
      if (!r(e)) return !1;
      var t = require(e);
      return t == a || t == o || t == i || t == s;
    }
    module.exports = c;
  }),
  Ln = t((e, module) => {
    module.exports = P()[`__core-js_shared__`];
  }),
  Rn = t((e, module) => {
    var n = Ln(),
      r = (function () {
        var e = /[^.]+$/.exec((n && n.keys && n.keys.IE_PROTO) || ``);
        return e ? `Symbol(src)_1.` + e : ``;
      })();
    function i(e) {
      return !!r && r in e;
    }
    module.exports = i;
  }),
  zn = t((e, module) => {
    var n = Function.prototype.toString;
    function r(e) {
      if (e != null) {
        try {
          return n.call(e);
        } catch {}
        try {
          return e + ``;
        } catch {}
      }
      return ``;
    }
    module.exports = r;
  }),
  Bn = t((e, module) => {
    var require = In(),
      r = Rn(),
      i = Fn(),
      a = zn(),
      o = /[\\^$.*+?()[\]{}|]/g,
      s = /^\[object .+?Constructor\]$/,
      c = Function.prototype,
      l = Object.prototype,
      u = c.toString,
      d = l.hasOwnProperty,
      f = RegExp(
        `^` +
          u
            .call(d)
            .replace(o, `\\$&`)
            .replace(
              /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
              `$1.*?`,
            ) +
          `$`,
      );
    function p(e) {
      return !i(e) || r(e) ? !1 : (require(e) ? f : s).test(a(e));
    }
    module.exports = p;
  }),
  Vn = t((e, module) => {
    function n(e, t) {
      return e?.[t];
    }
    module.exports = n;
  }),
  Hn = t((e, module) => {
    var require = Bn(),
      r = Vn();
    function i(e, t) {
      var i = r(e, t);
      return require(i) ? i : void 0;
    }
    module.exports = i;
  }),
  Un = t((e, module) => {
    module.exports = Hn()(P(), `Map`);
  }),
  Wn = t((e, module) => {
    module.exports = Hn()(Object, `create`);
  }),
  Gn = t((e, module) => {
    var require = Wn();
    function r() {
      ((this.__data__ = require ? require(null) : {}), (this.size = 0));
    }
    module.exports = r;
  }),
  Kn = t((e, module) => {
    function n(e) {
      var t = this.has(e) && delete this.__data__[e];
      return ((this.size -= t ? 1 : 0), t);
    }
    module.exports = n;
  }),
  qn = t((e, module) => {
    var n = Wn(),
      r = `__lodash_hash_undefined__`,
      i = Object.prototype.hasOwnProperty;
    function a(e) {
      var t = this.__data__;
      if (n) {
        var a = t[e];
        return a === r ? void 0 : a;
      }
      return i.call(t, e) ? t[e] : void 0;
    }
    module.exports = a;
  }),
  Jn = t((e, module) => {
    var n = Wn(),
      r = Object.prototype.hasOwnProperty;
    function i(e) {
      var t = this.__data__;
      return n ? t[e] !== void 0 : r.call(t, e);
    }
    module.exports = i;
  }),
  Yn = t((e, module) => {
    var n = Wn(),
      r = `__lodash_hash_undefined__`;
    function i(e, t) {
      var i = this.__data__;
      return (
        (this.size += this.has(e) ? 0 : 1),
        (i[e] = n && t === void 0 ? r : t),
        this
      );
    }
    module.exports = i;
  }),
  Xn = t((e, module) => {
    var n = Gn(),
      r = Kn(),
      i = qn(),
      a = Jn(),
      o = Yn();
    function s(e) {
      var t = -1,
        n = e == null ? 0 : e.length;
      for (this.clear(); ++t < n; ) {
        var r = e[t];
        this.set(r[0], r[1]);
      }
    }
    ((s.prototype.clear = n),
      (s.prototype.delete = r),
      (s.prototype.get = i),
      (s.prototype.has = a),
      (s.prototype.set = o),
      (module.exports = s));
  }),
  Zn = t((e, module) => {
    var n = Xn(),
      r = Tn(),
      i = Un();
    function a() {
      ((this.size = 0),
        (this.__data__ = {
          hash: new n(),
          map: new (i || r)(),
          string: new n(),
        }));
    }
    module.exports = a;
  }),
  Qn = t((e, module) => {
    function n(e) {
      var t = typeof e;
      return t == `string` || t == `number` || t == `symbol` || t == `boolean`
        ? e !== `__proto__`
        : e === null;
    }
    module.exports = n;
  }),
  $n = t((e, module) => {
    var require = Qn();
    function r(e, t) {
      var r = e.__data__;
      return require(t) ? r[typeof t == `string` ? `string` : `hash`] : r.map;
    }
    module.exports = r;
  }),
  er = t((e, module) => {
    var require = $n();
    function r(e) {
      var t = require(this, e).delete(e);
      return ((this.size -= t ? 1 : 0), t);
    }
    module.exports = r;
  }),
  tr = t((e, module) => {
    var require = $n();
    function r(e) {
      return require(this, e).get(e);
    }
    module.exports = r;
  }),
  nr = t((e, module) => {
    var require = $n();
    function r(e) {
      return require(this, e).has(e);
    }
    module.exports = r;
  }),
  rr = t((e, module) => {
    var require = $n();
    function r(e, t) {
      var r = require(this, e),
        i = r.size;
      return (r.set(e, t), (this.size += r.size == i ? 0 : 1), this);
    }
    module.exports = r;
  }),
  ir = t((e, module) => {
    var n = Zn(),
      r = er(),
      i = tr(),
      a = nr(),
      o = rr();
    function s(e) {
      var t = -1,
        n = e == null ? 0 : e.length;
      for (this.clear(); ++t < n; ) {
        var r = e[t];
        this.set(r[0], r[1]);
      }
    }
    ((s.prototype.clear = n),
      (s.prototype.delete = r),
      (s.prototype.get = i),
      (s.prototype.has = a),
      (s.prototype.set = o),
      (module.exports = s));
  }),
  ar = t((e, module) => {
    var n = Tn(),
      r = Un(),
      i = ir(),
      a = 200;
    function o(e, t) {
      var o = this.__data__;
      if (o instanceof n) {
        var s = o.__data__;
        if (!r || s.length < a - 1)
          return (s.push([e, t]), (this.size = ++o.size), this);
        o = this.__data__ = new i(s);
      }
      return (o.set(e, t), (this.size = o.size), this);
    }
    module.exports = o;
  }),
  or = t((e, module) => {
    var n = Tn(),
      r = En(),
      i = Dn(),
      a = On(),
      o = kn(),
      s = ar();
    function c(e) {
      this.size = (this.__data__ = new n(e)).size;
    }
    ((c.prototype.clear = r),
      (c.prototype.delete = i),
      (c.prototype.get = a),
      (c.prototype.has = o),
      (c.prototype.set = s),
      (module.exports = c));
  }),
  sr = t((e, module) => {
    var n = `__lodash_hash_undefined__`;
    function r(e) {
      return (this.__data__.set(e, n), this);
    }
    module.exports = r;
  }),
  cr = t((e, module) => {
    function n(e) {
      return this.__data__.has(e);
    }
    module.exports = n;
  }),
  lr = t((e, module) => {
    var n = ir(),
      r = sr(),
      i = cr();
    function a(e) {
      var t = -1,
        r = e == null ? 0 : e.length;
      for (this.__data__ = new n(); ++t < r; ) this.add(e[t]);
    }
    ((a.prototype.add = a.prototype.push = r),
      (a.prototype.has = i),
      (module.exports = a));
  }),
  ur = t((e, module) => {
    function n(e, require) {
      for (var n = -1, r = e == null ? 0 : e.length; ++n < r; )
        if (require(e[n], n, e)) return !0;
      return !1;
    }
    module.exports = n;
  }),
  dr = t((e, module) => {
    function n(e, t) {
      return e.has(t);
    }
    module.exports = n;
  }),
  fr = t((e, module) => {
    var n = lr(),
      require = ur(),
      i = dr(),
      a = 1,
      o = 2;
    function s(e, t, s, c, l, keyedStore) {
      var d = s & a,
        f = e.length,
        p = t.length;
      if (f != p && !(d && p > f)) return !1;
      var m = keyedStore.get(e),
        h = keyedStore.get(t);
      if (m && h) return m == t && h == e;
      var g = -1,
        _ = !0,
        v = s & o ? new n() : void 0;
      for (keyedStore.set(e, t), keyedStore.set(t, e); ++g < f; ) {
        var y = e[g],
          b = t[g];
        if (c)
          var x = d
            ? c(b, y, g, t, e, keyedStore)
            : c(y, b, g, e, t, keyedStore);
        if (x !== void 0) {
          if (x) continue;
          _ = !1;
          break;
        }
        if (v) {
          if (
            !require(t, function (e, t) {
              if (!i(v, t) && (y === e || l(y, e, s, c, keyedStore)))
                return v.push(t);
            })
          ) {
            _ = !1;
            break;
          }
        } else if (!(y === b || l(y, b, s, c, keyedStore))) {
          _ = !1;
          break;
        }
      }
      return (keyedStore.delete(e), keyedStore.delete(t), _);
    }
    module.exports = s;
  }),
  pr = t((e, module) => {
    module.exports = P().Uint8Array;
  }),
  mr = t((e, module) => {
    function n(e) {
      var t = -1,
        n = Array(e.size);
      return (
        e.forEach(function (e, r) {
          n[++t] = [r, e];
        }),
        n
      );
    }
    module.exports = n;
  }),
  hr = t((e, module) => {
    function n(e) {
      var t = -1,
        n = Array(e.size);
      return (
        e.forEach(function (e) {
          n[++t] = e;
        }),
        n
      );
    }
    module.exports = n;
  }),
  gr = t((e, module) => {
    var n = jn(),
      r = pr(),
      require = yn(),
      a = fr(),
      o = mr(),
      s = hr(),
      c = 1,
      l = 2,
      u = `[object Boolean]`,
      d = `[object Date]`,
      f = `[object Error]`,
      p = `[object Map]`,
      m = `[object Number]`,
      h = `[object RegExp]`,
      g = `[object Set]`,
      _ = `[object String]`,
      v = `[object Symbol]`,
      y = `[object ArrayBuffer]`,
      b = `[object DataView]`,
      x = n ? n.prototype : void 0,
      S = x ? x.valueOf : void 0;
    function C(leftValue, rightValue, n, x, C, w, T) {
      switch (n) {
        case b:
          if (
            leftValue.byteLength != rightValue.byteLength ||
            leftValue.byteOffset != rightValue.byteOffset
          )
            return !1;
          ((leftValue = leftValue.buffer), (rightValue = rightValue.buffer));
        case y:
          return !(
            leftValue.byteLength != rightValue.byteLength ||
            !w(new r(leftValue), new r(rightValue))
          );
        case u:
        case d:
        case m:
          return require(+leftValue, +rightValue);
        case f:
          return (
            leftValue.name == rightValue.name &&
            leftValue.message == rightValue.message
          );
        case h:
        case _:
          return leftValue == rightValue + ``;
        case p:
          var E = o;
        case g:
          var D = x & c;
          if (((E ||= s), leftValue.size != rightValue.size && !D)) return !1;
          var ee = T.get(leftValue);
          if (ee) return ee == rightValue;
          ((x |= l), T.set(leftValue, rightValue));
          var O = a(E(leftValue), E(rightValue), x, C, w, T);
          return (T.delete(leftValue), O);
        case v:
          if (S) return S.call(leftValue) == S.call(rightValue);
      }
      return !1;
    }
    module.exports = C;
  }),
  _r = t((e, module) => {
    function n(e, t) {
      for (var n = -1, r = t.length, i = e.length; ++n < r; ) e[i + n] = t[n];
      return e;
    }
    module.exports = n;
  }),
  vr = t((e, module) => {
    module.exports = Array.isArray;
  }),
  yr = t((e, module) => {
    var require = _r(),
      r = vr();
    function i(e, t, i) {
      var a = t(e);
      return r(e) ? a : require(a, i(e));
    }
    module.exports = i;
  }),
  br = t((e, module) => {
    function n(e, require) {
      for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r; ) {
        var o = e[n];
        require(o, n, e) && (a[i++] = o);
      }
      return a;
    }
    module.exports = n;
  }),
  xr = t((e, module) => {
    function n() {
      return [];
    }
    module.exports = n;
  }),
  Sr = t((e, module) => {
    var require = br(),
      r = xr(),
      i = Object.prototype.propertyIsEnumerable,
      a = Object.getOwnPropertySymbols;
    module.exports = a
      ? function (e) {
          return e == null
            ? []
            : ((e = Object(e)),
              require(a(e), function (t) {
                return i.call(e, t);
              }));
        }
      : r;
  }),
  Cr = t((e, module) => {
    function n(e, require) {
      for (var n = -1, r = Array(e); ++n < e; ) r[n] = require(n);
      return r;
    }
    module.exports = n;
  }),
  wr = t((e, module) => {
    function n(e) {
      return typeof e == `object` && !!e;
    }
    module.exports = n;
  }),
  Tr = t((e, module) => {
    var require = Pn(),
      r = wr(),
      i = `[object Arguments]`;
    function a(e) {
      return r(e) && require(e) == i;
    }
    module.exports = a;
  }),
  Er = t((e, module) => {
    var require = Tr(),
      r = wr(),
      i = Object.prototype,
      a = i.hasOwnProperty,
      o = i.propertyIsEnumerable;
    module.exports = require(
      (function () {
        return arguments;
      })(),
    )
      ? require
      : function (e) {
          return r(e) && a.call(e, `callee`) && !o.call(e, `callee`);
        };
  }),
  Dr = t((e, module) => {
    function n() {
      return !1;
    }
    module.exports = n;
  }),
  Or = t((e, module) => {
    var n = P(),
      r = Dr(),
      i = typeof e == `object` && e && !e.nodeType && e,
      a =
        i && typeof module == `object` && module && !module.nodeType && module,
      o = a && a.exports === i ? n.Buffer : void 0;
    module.exports = (o ? o.isBuffer : void 0) || r;
  }),
  kr = t((e, module) => {
    var n = 9007199254740991,
      r = /^(?:0|[1-9]\d*)$/;
    function i(e, t) {
      var i = typeof e;
      return (
        (t ??= n),
        !!t &&
          (i == `number` || (i != `symbol` && r.test(e))) &&
          e > -1 &&
          e % 1 == 0 &&
          e < t
      );
    }
    module.exports = i;
  }),
  Ar = t((e, module) => {
    var n = 9007199254740991;
    function r(e) {
      return typeof e == `number` && e > -1 && e % 1 == 0 && e <= n;
    }
    module.exports = r;
  }),
  jr = t((e, module) => {
    var require = Pn(),
      r = Ar(),
      i = wr(),
      a = `[object Arguments]`,
      o = `[object Array]`,
      s = `[object Boolean]`,
      c = `[object Date]`,
      l = `[object Error]`,
      u = `[object Function]`,
      d = `[object Map]`,
      f = `[object Number]`,
      p = `[object Object]`,
      m = `[object RegExp]`,
      h = `[object Set]`,
      g = `[object String]`,
      _ = `[object WeakMap]`,
      v = `[object ArrayBuffer]`,
      y = `[object DataView]`,
      b = `[object Float32Array]`,
      x = `[object Float64Array]`,
      S = `[object Int8Array]`,
      C = `[object Int16Array]`,
      w = `[object Int32Array]`,
      T = `[object Uint8Array]`,
      E = `[object Uint8ClampedArray]`,
      D = `[object Uint16Array]`,
      ee = `[object Uint32Array]`,
      O = {};
    ((O[b] = O[x] = O[S] = O[C] = O[w] = O[T] = O[E] = O[D] = O[ee] = !0),
      (O[a] =
        O[o] =
        O[v] =
        O[s] =
        O[y] =
        O[c] =
        O[l] =
        O[u] =
        O[d] =
        O[f] =
        O[p] =
        O[m] =
        O[h] =
        O[g] =
        O[_] =
          !1));
    function te(e) {
      return i(e) && r(e.length) && !!O[require(e)];
    }
    module.exports = te;
  }),
  Mr = t((e, module) => {
    function n(e) {
      return function (t) {
        return e(t);
      };
    }
    module.exports = n;
  }),
  Nr = t((e, module) => {
    var n = An(),
      r = typeof e == `object` && e && !e.nodeType && e,
      i =
        r && typeof module == `object` && module && !module.nodeType && module,
      a = i && i.exports === r && n.process;
    module.exports = (function () {
      try {
        return (
          (i && i.require && i.require(`util`).types) ||
          (a && a.binding && a.binding(`util`))
        );
      } catch {}
    })();
  }),
  Pr = t((e, module) => {
    var n = jr(),
      require = Mr(),
      i = Nr(),
      a = i && i.isTypedArray;
    module.exports = a ? require(a) : n;
  }),
  Fr = t((e, module) => {
    var require = Cr(),
      r = Er(),
      i = vr(),
      a = Or(),
      o = kr(),
      s = Pr(),
      c = Object.prototype.hasOwnProperty;
    function l(e, t) {
      var l = i(e),
        u = !l && r(e),
        d = !l && !u && a(e),
        f = !l && !u && !d && s(e),
        p = l || u || d || f,
        m = p ? require(e.length, String) : [],
        h = m.length;
      for (var g in e)
        (t || c.call(e, g)) &&
          !(
            p &&
            (g == `length` ||
              (d && (g == `offset` || g == `parent`)) ||
              (f &&
                (g == `buffer` || g == `byteLength` || g == `byteOffset`)) ||
              o(g, h))
          ) &&
          m.push(g);
      return m;
    }
    module.exports = l;
  }),
  Ir = t((e, module) => {
    var n = Object.prototype;
    function r(e) {
      var t = e && e.constructor;
      return e === ((typeof t == `function` && t.prototype) || n);
    }
    module.exports = r;
  }),
  Lr = t((e, module) => {
    function n(require, t) {
      return function (n) {
        return require(t(n));
      };
    }
    module.exports = n;
  }),
  Rr = t((e, module) => {
    module.exports = Lr()(Object.keys, Object);
  }),
  zr = t((e, module) => {
    var require = Ir(),
      r = Rr(),
      i = Object.prototype.hasOwnProperty;
    function a(e) {
      if (!require(e)) return r(e);
      var t = [];
      for (var a in Object(e)) i.call(e, a) && a != `constructor` && t.push(a);
      return t;
    }
    module.exports = a;
  }),
  Br = t((e, module) => {
    var require = In(),
      r = Ar();
    function i(e) {
      return e != null && r(e.length) && !require(e);
    }
    module.exports = i;
  }),
  Vr = t((e, module) => {
    var require = Fr(),
      r = zr(),
      i = Br();
    function a(e) {
      return i(e) ? require(e) : r(e);
    }
    module.exports = a;
  }),
  Hr = t((e, module) => {
    var require = yr(),
      r = Sr(),
      i = Vr();
    function a(e) {
      return require(e, i, r);
    }
    module.exports = a;
  }),
  Ur = t((e, module) => {
    var require = Hr(),
      r = 1,
      i = Object.prototype.hasOwnProperty;
    function a(e, sourceValue, a, o, s, cacheStore) {
      var l = a & r,
        u = require(e),
        d = u.length;
      if (d != require(sourceValue).length && !l) return !1;
      for (var f = d; f--; ) {
        var p = u[f];
        if (!(l ? p in sourceValue : i.call(sourceValue, p))) return !1;
      }
      var m = cacheStore.get(e),
        h = cacheStore.get(sourceValue);
      if (m && h) return m == sourceValue && h == e;
      var g = !0;
      (cacheStore.set(e, sourceValue), cacheStore.set(sourceValue, e));
      for (var _ = l; ++f < d; ) {
        p = u[f];
        var v = e[p],
          y = sourceValue[p];
        if (o)
          var b = l
            ? o(y, v, p, sourceValue, e, cacheStore)
            : o(v, y, p, e, sourceValue, cacheStore);
        if (!(b === void 0 ? v === y || s(v, y, a, o, cacheStore) : b)) {
          g = !1;
          break;
        }
        _ ||= p == `constructor`;
      }
      if (g && !_) {
        var x = e.constructor,
          S = sourceValue.constructor;
        x != S &&
          `constructor` in e &&
          `constructor` in sourceValue &&
          !(
            typeof x == `function` &&
            x instanceof x &&
            typeof S == `function` &&
            S instanceof S
          ) &&
          (g = !1);
      }
      return (cacheStore.delete(e), cacheStore.delete(sourceValue), g);
    }
    module.exports = a;
  }),
  Wr = t((e, module) => {
    module.exports = Hn()(P(), `DataView`);
  }),
  Gr = t((e, module) => {
    module.exports = Hn()(P(), `Promise`);
  }),
  Kr = t((e, module) => {
    module.exports = Hn()(P(), `Set`);
  }),
  qr = t((e, module) => {
    module.exports = Hn()(P(), `WeakMap`);
  }),
  Jr = t((e, module) => {
    var n = Wr(),
      r = Un(),
      i = Gr(),
      a = Kr(),
      o = qr(),
      require = Pn(),
      c = zn(),
      l = `[object Map]`,
      u = `[object Object]`,
      d = `[object Promise]`,
      f = `[object Set]`,
      p = `[object WeakMap]`,
      m = `[object DataView]`,
      h = c(n),
      g = c(r),
      _ = c(i),
      v = c(a),
      y = c(o),
      b = require;
    (((n && b(new n(new ArrayBuffer(1))) != m) ||
      (r && b(new r()) != l) ||
      (i && b(i.resolve()) != d) ||
      (a && b(new a()) != f) ||
      (o && b(new o()) != p)) &&
      (b = function (e) {
        var t = require(e),
          n = t == u ? e.constructor : void 0,
          r = n ? c(n) : ``;
        if (r)
          switch (r) {
            case h:
              return m;
            case g:
              return l;
            case _:
              return d;
            case v:
              return f;
            case y:
              return p;
          }
        return t;
      }),
      (module.exports = b));
  }),
  Yr = t((e, module) => {
    var n = or(),
      require = fr(),
      i = gr(),
      a = Ur(),
      o = Jr(),
      s = vr(),
      c = Or(),
      l = Pr(),
      u = 1,
      d = `[object Arguments]`,
      f = `[object Array]`,
      p = `[object Object]`,
      m = Object.prototype.hasOwnProperty;
    function h(e, t, h, g, _, v) {
      var y = s(e),
        b = s(t),
        x = y ? f : o(e),
        S = b ? f : o(t);
      ((x = x == d ? p : x), (S = S == d ? p : S));
      var C = x == p,
        w = S == p,
        T = x == S;
      if (T && c(e)) {
        if (!c(t)) return !1;
        ((y = !0), (C = !1));
      }
      if (T && !C)
        return (
          (v ||= new n()),
          y || l(e) ? require(e, t, h, g, _, v) : i(e, t, x, h, g, _, v)
        );
      if (!(h & u)) {
        var E = C && m.call(e, `__wrapped__`),
          D = w && m.call(t, `__wrapped__`);
        if (E || D) {
          var ee = E ? e.value() : e,
            O = D ? t.value() : t;
          return ((v ||= new n()), _(ee, O, h, g, v));
        }
      }
      return T ? ((v ||= new n()), a(e, t, h, g, _, v)) : !1;
    }
    module.exports = h;
  }),
  Xr = t((e, module) => {
    var require = Yr(),
      r = wr();
    function i(e, t, a, o, s) {
      return e === t
        ? !0
        : e == null || t == null || (!r(e) && !r(t))
          ? e !== e && t !== t
          : require(e, t, a, o, i, s);
    }
    module.exports = i;
  }),
  Zr = t((e, module) => {
    var require = Xr();
    function r(e, t) {
      return require(e, t);
    }
    module.exports = r;
  }),
  Qr = i(),
  $r = e(Zr(), 1),
  React = e(n(), 1),
  ei = o(),
  ti = (0, React.createContext)(new Map()),
  ni = (0, React.createContext)(void 0),
  ri = {},
  ii = 0;
function ai(e) {
  let t = (0, Qr.c)(3),
    { children: n, queryClient: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, ei.jsx)(ni.Provider, {
          value: r,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function oi({ children: e, scope: t, value: n }) {
  let r = (0, React.useContext)(ti),
    i = (0, React.useContext)(ni),
    a = t.parent == null ? void 0 : r.get(t.parent.id),
    o = n ?? ri,
    s = t.getKey == null ? JSON.stringify(o) : t.getKey(o),
    currentRef = _i(),
    l = (0, React.useRef)(null);
  if (t.parent != null && a == null) throw Error(`Missing parent scope`);
  let u =
    t.retain == null || a == null
      ? void 0
      : li({
          parentScope: a,
          providedValue: o,
          queryClient: i,
          scope: t,
          scopeKey: s,
        });
  if (
    currentRef.current == null ||
    currentRef.current.node.token !== t ||
    !Object.is(currentRef.current.node.key, s) ||
    currentRef.current.parent !== a ||
    (u != null && currentRef.current.retainedEntry !== u)
  ) {
    let e =
        u?.node ??
        si({
          parentScope: a,
          providedValue: o,
          queryClient: i,
          scope: t,
          scopeKey: s,
        }),
      n = tn(r, t);
    (n.set(t.id, e),
      (currentRef.current = {
        chain: n,
        node: e,
        parent: a,
        retainedEntry: u,
      }));
  } else {
    let e = tn(r, t);
    (e.set(t.id, currentRef.current.node),
      (currentRef.current.chain = e),
      (currentRef.current.retainedEntry = u));
  }
  ci({
    node: currentRef.current.node,
    parentScope: a,
    providedValue: o,
    queryClient: i,
  })
    ? (currentRef.current.node.cachedBindings.clear(),
      (l.current = {
        atom: currentRef.current.node.contextVersionAtom,
        store: currentRef.current.node.store,
      }))
    : (l.current = null);
  let d = currentRef.current.retainedEntry;
  return (
    (0, React.useLayoutEffect)(() => {
      let e = l.current;
      e != null && (e.store.set(e.atom, (e) => e + 1), (l.current = null));
    }),
    (0, React.useLayoutEffect)(() => {
      if (!(d == null || a == null))
        return (
          (d.mountedCount += 1),
          (d.lastUsed = fi()),
          ui(a, t),
          () => {
            (--d.mountedCount, (d.lastUsed = fi()), ui(a, t));
          }
        );
    }, [d, a, t]),
    (0, ei.jsx)(ti.Provider, {
      value: currentRef.current.chain,
      children: e,
    })
  );
}
function si({
  parentScope: e,
  providedValue: t,
  queryClient: n,
  scope: r,
  scopeKey: i,
}) {
  return {
    cachedBindings: new Map(),
    contextVersionAtom: A(0),
    familyBindings: new Map(),
    key: i,
    parent: e,
    queryClient: e?.queryClient ?? n,
    retainedScopeEntries: new Map(),
    signalBindings: new Map(),
    store: e?.store ?? me(),
    token: r,
    value: t,
  };
}
function ci({ node: e, parentScope: t, providedValue: n, queryClient: r }) {
  let i = !(0, $r.default)(e.value, n);
  return ((e.queryClient = t?.queryClient ?? r), (e.value = n), i);
}
function li({
  parentScope: e,
  providedValue: t,
  queryClient: n,
  scope: r,
  scopeKey: i,
}) {
  let a = e.retainedScopeEntries.get(r);
  a ?? ((a = new Map()), e.retainedScopeEntries.set(r, a));
  let o = a.get(i);
  if (o != null) return o;
  let s = si({
      parentScope: e,
      providedValue: t,
      queryClient: n,
      scope: r,
      scopeKey: i,
    }),
    c = {
      lastUsed: fi(),
      mountedCount: 0,
      node: s,
    };
  return (a.set(i, c), c);
}
function ui(e, t) {
  let n = t.retain?.max;
  if (n == null) return;
  let cacheMap = e.retainedScopeEntries.get(t);
  if (cacheMap != null)
    for (; cacheMap.size > n; ) {
      let e = di(cacheMap);
      if (e == null) return;
      cacheMap.delete(e.key);
    }
}
function di(e) {
  let t = null;
  for (let [n, r] of e)
    r.mountedCount > 0 ||
      ((t == null || r.lastUsed < t.entry.lastUsed) &&
        (t = {
          entry: r,
          key: n,
        }));
  return t;
}
function fi() {
  return ((ii += 1), ii);
}
function pi(store) {
  if (Jt(store))
    return (0, React.useSyncExternalStore)(
      store.subscribe,
      store.get,
      store.get,
    );
  let t = (0, React.useContext)(ti),
    n = an(t, store.scope),
    r = store.resolve(n, t);
  return (0, React.useSyncExternalStore)(
    (e) => n.store.sub(r, e),
    () => n.store.get(r),
    () => n.store.get(r),
  );
}
function mi(e, t) {
  let n = (0, Qr.c)(4),
    r = (0, React.useContext)(ti),
    i;
  if (n[0] !== r || n[1] !== e || n[2] !== t) {
    let a = an(r, e.scope);
    ((i = e.resolve(a, r, t)), (n[0] = r), (n[1] = e), (n[2] = t), (n[3] = i));
  } else i = n[3];
  return i;
}
function hi(e, t) {
  return pi(mi(e, t));
}
function gi(e) {
  let t = (0, React.useContext)(ti),
    n = an(t, e),
    r = Zt(n),
    instanceRef = (0, React.useRef)(null);
  if (instanceRef.current == null || instanceRef.current.node !== n) {
    let a = {
      chain: t,
      node: n,
      get queryClient() {
        if (n.queryClient == null) throw Error(`Missing query client`);
        return n.queryClient;
      },
      scope: e,
      value: r,
    };
    function o(e, t) {
      if (t !== void 0 || arguments.length === 2) {
        let n = e,
          r = an(a.chain, n.scope);
        return n.resolve(r, a.chain, t);
      }
      let n = e,
        r = an(a.chain, n.scope);
      return r.store.get(n.resolve(r, a.chain));
    }
    function s(e) {
      return gn(a, e);
    }
    function c(e, t) {
      _n(a, e, t);
    }
    ((a.get = o),
      (a.query = Yt(a)),
      (a.set = c),
      (a.watch = s),
      (instanceRef.current = a));
  } else ((instanceRef.current.chain = t), (instanceRef.current.value = r));
  return instanceRef.current;
}
function _i() {
  return (0, React.useRef)(null);
}
var vi = `https://chatgpt.com/codex`;
function I(e) {
  return e;
}
var L = {},
  yi = [
    I({
      id: `newThread`,
      titleKey: `codex.command.newThread`,
      groupKey: `codex.commandGroup.thread`,
      keywords: [`new chat`, `new conversation`],
      surfaces: [`commandMenu`, `electronMenu`, `vscodeCommand`],
      host: {
        electron: L,
        extension: !0,
      },
    }),
    I({
      id: `quickChat`,
      titleKey: `codex.command.quickChat`,
      groupKey: `codex.commandGroup.thread`,
      keywords: [`quick chat`, `new quick chat`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `openThreadOverlay`,
      titleKey: `codex.command.openThreadOverlay`,
      groupKey: `codex.commandGroup.thread`,
      keywords: [`pop out`, `overlay`, `window`, `mini window`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `openControlWindow`,
      titleKey: `codex.command.openControlWindow`,
      groupKey: `codex.commandGroup.app`,
      keywords: [`control`, `voice control`, `app control`],
      surfaces: [`commandMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `openAvatarOverlay`,
      titleKey: `codex.command.openAvatarOverlay`,
      groupKey: `codex.commandGroup.app`,
      keywords: [`codex`, `avatar`, `overlay`, `mascot`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `previousThread`,
      titleKey: `codex.command.previousThread`,
      groupKey: `codex.commandGroup.navigation`,
      keywords: [`previous thread`, `previous chat`, `earlier thread`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `nextThread`,
      titleKey: `codex.command.nextThread`,
      groupKey: `codex.commandGroup.navigation`,
      keywords: [`next thread`, `next chat`, `later thread`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `settings`,
      titleKey: `codex.command.settings`,
      groupKey: `codex.commandGroup.app`,
      keywords: [`preferences`],
      surfaces: [`commandMenu`, `electronMenu`, `vscodeCommand`],
      host: {
        electron: L,
        extension: !0,
      },
    }),
    I({
      id: `mcpSettings`,
      titleKey: `codex.command.mcpSettings`,
      groupKey: `codex.commandGroup.configure`,
      keywords: [`mcp`, `servers`],
      surfaces: [`commandMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `personalitySettings`,
      titleKey: `codex.command.personalitySettings`,
      groupKey: `codex.commandGroup.configure`,
      keywords: [`personality`, `tone`, `style`],
      surfaces: [`commandMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `manageTasks`,
      titleKey: `codex.command.manageTasks`,
      groupKey: `codex.commandGroup.app`,
      keywords: [`automations`, `manage`, `tasks`],
      surfaces: [`commandMenu`],
      host: {
        electron: L,
        extension: !0,
      },
    }),
    I({
      id: `forceReloadSkills`,
      titleKey: `codex.command.forceReloadSkills`,
      groupKey: `codex.commandGroup.skills`,
      keywords: [`skills`, `reload`, `refresh`],
      surfaces: [`commandMenu`],
      host: {
        electron: L,
        extension: !0,
      },
    }),
    I({
      id: `installPrimaryRuntime`,
      titleKey: `codex.command.installPrimaryRuntime`,
      groupKey: `codex.commandGroup.configure`,
      keywords: [
        `runtime`,
        `alpha`,
        `node_repl`,
        `artifact_tool`,
        `dependencies`,
      ],
      surfaces: [`commandMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `openSkills`,
      titleKey: `codex.command.openSkills`,
      groupKey: `codex.commandGroup.skills`,
      keywords: [`skills`, `catalog`, `directory`],
      surfaces: [`commandMenu`],
      host: {
        electron: L,
        extension: !0,
      },
    }),
    I({
      id: `openFolder`,
      titleKey: `codex.command.openFolder`,
      groupKey: `codex.commandGroup.workspace`,
      keywords: [`workspace`, `repo`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `toggleSidebar`,
      titleKey: `codex.command.toggleSidebar`,
      groupKey: `codex.commandGroup.panels`,
      keywords: [`sidebar`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
        extension: !0,
      },
    }),
    I({
      id: `toggleTerminal`,
      titleKey: `codex.command.toggleTerminal`,
      groupKey: `codex.commandGroup.panels`,
      keywords: [`terminal`, `console`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `toggleBrowserPanel`,
      titleKey: `codex.command.toggleBrowserPanel`,
      groupKey: `codex.commandGroup.panels`,
      keywords: [`browser`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `toggleDiffPanel`,
      titleKey: `codex.command.toggleDiffPanel`,
      groupKey: `codex.commandGroup.panels`,
      keywords: [`diff`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
      },
    }),
    I({
      id: `findInThread`,
      titleKey: `codex.command.findInThread`,
      groupKey: `codex.commandGroup.navigation`,
      keywords: [`find`, `search`, `cmd+f`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
        extension: !0,
      },
    }),
    I({
      id: `navigateBack`,
      titleKey: `codex.command.navigateBack`,
      groupKey: `codex.commandGroup.navigation`,
      keywords: [`back`],
      surfaces: [`commandMenu`, `electronMenu`, `vscodeCommand`],
      host: {
        electron: L,
        extension: !0,
      },
    }),
    I({
      id: `navigateForward`,
      titleKey: `codex.command.navigateForward`,
      groupKey: `codex.commandGroup.navigation`,
      keywords: [`forward`],
      surfaces: [`commandMenu`, `electronMenu`, `vscodeCommand`],
      host: {
        electron: L,
        extension: !0,
      },
    }),
    I({
      id: `logOut`,
      titleKey: `codex.command.logOut`,
      groupKey: `codex.commandGroup.app`,
      keywords: [`log out`, `logout`, `sign out`],
      surfaces: [`commandMenu`],
      host: {
        electron: L,
        extension: !0,
      },
    }),
    I({
      id: `feedback`,
      titleKey: `codex.command.feedback`,
      groupKey: `codex.commandGroup.app`,
      keywords: [`feedback`, `report bug`, `bug report`],
      surfaces: [`commandMenu`, `electronMenu`],
      host: {
        electron: L,
        extension: !0,
      },
    }),
  ],
  bi = {
    APPEARANCE_THEME: `appearanceTheme`,
    APPEARANCE_LIGHT_CHROME_THEME: `appearanceLightChromeTheme`,
    APPEARANCE_DARK_CHROME_THEME: `appearanceDarkChromeTheme`,
    APPEARANCE_LIGHT_CODE_THEME_ID: `appearanceLightCodeThemeId`,
    APPEARANCE_DARK_CODE_THEME_ID: `appearanceDarkCodeThemeId`,
    SANS_FONT_FAMILY: `sansFontFamily`,
    SANS_FONT_SIZE: `sansFontSize`,
    CODE_FONT_FAMILY: `codeFontFamily`,
    CODE_FONT_SIZE: `codeFontSize`,
    CLI_EXECUTABLE: `cliExecutable`,
    COMMENT_CODELENS_ENABLED: `commentCodeLensEnabled`,
    FOLLOW_UP_QUEUE_MODE: `followUpQueueMode`,
    COMPOSER_ENTER_BEHAVIOR: `composerEnterBehavior`,
    REVIEW_DELIVERY: `reviewDelivery`,
    LOCALE_OVERRIDE: `localeOverride`,
    OPEN_ON_STARTUP: `openOnStartup`,
    RUN_CODEX_IN_WSL: `runCodexInWindowsSubsystemForLinux`,
    HOTKEY_WINDOW_HOTKEY: `hotkeyWindowHotkey`,
    API_ENDPOINT: `apiEndpoint`,
    LOG_LEVEL: `logLevel`,
    PREVENT_SLEEP_WHILE_RUNNING: `preventSleepWhileRunning`,
    OPAQUE_WINDOWS: `opaqueWindows`,
    USE_POINTER_CURSORS: `usePointerCursors`,
    CONVERSATION_DETAIL_MODE: `conversationDetailMode`,
    USE_EXPERIMENTAL_LSP_MCP_SERVER: `useExperimentalLspMcpServer`,
    BROWSER_AGENT: `browserAgent`,
    INTEGRATED_TERMINAL_SHELL: `integratedTerminalShell`,
    PRIMARY_RUNTIME_DEPENDENCIES_ENABLED: `primaryRuntimeDependenciesEnabled`,
  },
  xi = Object.freeze({
    status: `aborted`,
  });
function createLazyInit(e, require, n) {
  function r(n, r) {
    if (
      (n._zod ||
        Object.defineProperty(n, `_zod`, {
          value: {
            def: r,
            constr: o,
            traits: new Set(),
          },
          enumerable: !1,
        }),
      n._zod.traits.has(e))
    )
      return;
    (n._zod.traits.add(e), require(n, r));
    let i = o.prototype,
      a = Object.keys(i);
    for (let e = 0; e < a.length; e++) {
      let t = a[e];
      t in n || (n[t] = i[t].bind(n));
    }
  }
  let i = n?.Parent ?? Object;
  class a extends i {}
  Object.defineProperty(a, `name`, {
    value: e,
  });
  function o(e) {
    var t;
    let i = n?.Parent ? new a() : this;
    (r(i, e), (t = i._zod).deferred ?? (t.deferred = []));
    for (let e of i._zod.deferred) e();
    return i;
  }
  return (
    Object.defineProperty(o, `init`, {
      value: r,
    }),
    Object.defineProperty(o, Symbol.hasInstance, {
      value: (t) =>
        n?.Parent && t instanceof n.Parent ? !0 : t?._zod?.traits?.has(e),
    }),
    Object.defineProperty(o, `name`, {
      value: e,
    }),
    o
  );
}
var Si = class extends Error {
    constructor() {
      super(
        `Encountered Promise during synchronous parse. Use .parseAsync() instead.`,
      );
    }
  },
  Ci = class extends Error {
    constructor(e) {
      (super(`Encountered unidirectional transform during encode: ${e}`),
        (this.name = `ZodEncodeError`));
    }
  },
  wi = {};
function Ti(e) {
  return (e && Object.assign(wi, e), wi);
}
function Ei(e) {
  let t = Object.values(e).filter((e) => typeof e == `number`);
  return Object.entries(e)
    .filter(([e, n]) => t.indexOf(+e) === -1)
    .map(([e, t]) => t);
}
function Di(e, t) {
  return typeof t == `bigint` ? t.toString() : t;
}
function Oi(e) {
  return {
    get value() {
      {
        let t = e();
        return (
          Object.defineProperty(this, `value`, {
            value: t,
          }),
          t
        );
      }
      throw Error(`cached value already set`);
    },
  };
}
function ki(e) {
  return e == null;
}
function Ai(pathText) {
  let t = pathText.startsWith(`^`) ? 1 : 0,
    n = pathText.endsWith(`$`) ? pathText.length - 1 : pathText.length;
  return pathText.slice(t, n);
}
function ji(e, t) {
  let n = (e.toString().split(`.`)[1] || ``).length,
    pathParts = t.toString(),
    i = (pathParts.split(`.`)[1] || ``).length;
  if (i === 0 && /\d?e-\d?/.test(pathParts)) {
    let e = pathParts.match(/\d?e-(\d?)/);
    e?.[1] && (i = Number.parseInt(e[1]));
  }
  let a = n > i ? n : i;
  return (
    (Number.parseInt(e.toFixed(a).replace(`.`, ``)) %
      Number.parseInt(t.toFixed(a).replace(`.`, ``))) /
    10 ** a
  );
}
var Mi = Symbol(`evaluating`);
function z(e, t, require) {
  let r;
  Object.defineProperty(e, t, {
    get() {
      if (r !== Mi) return (r === void 0 && ((r = Mi), (r = require())), r);
    },
    set(n) {
      Object.defineProperty(e, t, {
        value: n,
      });
    },
    configurable: !0,
  });
}
function Ni(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0,
  });
}
function Pi(...e) {
  let t = {};
  for (let n of e) {
    let e = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, e);
  }
  return Object.defineProperties({}, t);
}
function Fi(e) {
  return JSON.stringify(e);
}
function Ii(e) {
  return e
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, ``)
    .replace(/[\s_-]+/g, `-`)
    .replace(/^-+|-+$/g, ``);
}
var Li = `captureStackTrace` in Error ? Error.captureStackTrace : (...e) => {};
function Ri(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
var zi = Oi(() => {
  if (typeof navigator < `u` && navigator?.userAgent?.includes(`Cloudflare`))
    return !1;
  try {
    return (Function(``), !0);
  } catch {
    return !1;
  }
});
function Bi(e) {
  if (Ri(e) === !1) return !1;
  let t = e.constructor;
  if (t === void 0 || typeof t != `function`) return !0;
  let n = t.prototype;
  return !(
    Ri(n) === !1 ||
    Object.prototype.hasOwnProperty.call(n, `isPrototypeOf`) === !1
  );
}
function Vi(e) {
  return Bi(e)
    ? {
        ...e,
      }
    : Array.isArray(e)
      ? [...e]
      : e;
}
var Hi = new Set([`string`, `number`, `symbol`]);
function Ui(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
}
function Wi(e, t, n) {
  let r = new e._zod.constr(t ?? e._zod.def);
  return ((!t || n?.parent) && (r._zod.parent = e), r);
}
function B(e) {
  let caughtError = e;
  if (!caughtError) return {};
  if (typeof caughtError == `string`)
    return {
      error: () => caughtError,
    };
  if (caughtError?.message !== void 0) {
    if (caughtError?.error !== void 0)
      throw Error("Cannot specify both `message` and `error` params");
    caughtError.error = caughtError.message;
  }
  return (
    delete caughtError.message,
    typeof caughtError.error == `string`
      ? {
          ...caughtError,
          error: () => caughtError.error,
        }
      : caughtError
  );
}
function Gi(e) {
  return Object.keys(e).filter(
    (t) => e[t]._zod.optin === `optional` && e[t]._zod.optout === `optional`,
  );
}
var Ki = {
  safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
};
function qi(e, t) {
  let n = e._zod.def;
  return Wi(
    e,
    Pi(e._zod.def, {
      get shape() {
        let e = {};
        for (let r in t) {
          if (!(r in n.shape)) throw Error(`Unrecognized key: "${r}"`);
          t[r] && (e[r] = n.shape[r]);
        }
        return (Ni(this, `shape`, e), e);
      },
      checks: [],
    }),
  );
}
function Ji(e, t) {
  let n = e._zod.def;
  return Wi(
    e,
    Pi(e._zod.def, {
      get shape() {
        let r = {
          ...e._zod.def.shape,
        };
        for (let e in t) {
          if (!(e in n.shape)) throw Error(`Unrecognized key: "${e}"`);
          t[e] && delete r[e];
        }
        return (Ni(this, `shape`, r), r);
      },
      checks: [],
    }),
  );
}
function Yi(e, t) {
  if (!Bi(t)) throw Error(`Invalid input to extend: expected a plain object`);
  let n = e._zod.def.checks;
  if (n && n.length > 0)
    throw Error(
      "Object schemas containing refinements cannot be extended. Use `.safeExtend()` instead.",
    );
  return Wi(
    e,
    Pi(e._zod.def, {
      get shape() {
        let n = {
          ...e._zod.def.shape,
          ...t,
        };
        return (Ni(this, `shape`, n), n);
      },
      checks: [],
    }),
  );
}
function Xi(e, t) {
  if (!Bi(t))
    throw Error(`Invalid input to safeExtend: expected a plain object`);
  return Wi(e, {
    ...e._zod.def,
    get shape() {
      let n = {
        ...e._zod.def.shape,
        ...t,
      };
      return (Ni(this, `shape`, n), n);
    },
    checks: e._zod.def.checks,
  });
}
function Zi(e, t) {
  return Wi(
    e,
    Pi(e._zod.def, {
      get shape() {
        let n = {
          ...e._zod.def.shape,
          ...t._zod.def.shape,
        };
        return (Ni(this, `shape`, n), n);
      },
      get catchall() {
        return t._zod.def.catchall;
      },
      checks: [],
    }),
  );
}
function Qi(e, t, n) {
  return Wi(
    t,
    Pi(t._zod.def, {
      get shape() {
        let r = t._zod.def.shape,
          i = {
            ...r,
          };
        if (n)
          for (let t in n) {
            if (!(t in r)) throw Error(`Unrecognized key: "${t}"`);
            n[t] &&
              (i[t] = e
                ? new e({
                    type: `optional`,
                    innerType: r[t],
                  })
                : r[t]);
          }
        else
          for (let t in r)
            i[t] = e
              ? new e({
                  type: `optional`,
                  innerType: r[t],
                })
              : r[t];
        return (Ni(this, `shape`, i), i);
      },
      checks: [],
    }),
  );
}
function $i(e, t, n) {
  return Wi(
    t,
    Pi(t._zod.def, {
      get shape() {
        let r = t._zod.def.shape,
          i = {
            ...r,
          };
        if (n)
          for (let t in n) {
            if (!(t in i)) throw Error(`Unrecognized key: "${t}"`);
            n[t] &&
              (i[t] = new e({
                type: `nonoptional`,
                innerType: r[t],
              }));
          }
        else
          for (let t in r)
            i[t] = new e({
              type: `nonoptional`,
              innerType: r[t],
            });
        return (Ni(this, `shape`, i), i);
      },
      checks: [],
    }),
  );
}
function ea(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0) return !0;
  return !1;
}
function ta(e, t) {
  return t.map((t) => {
    var n;
    return ((n = t).path ?? (n.path = []), t.path.unshift(e), t);
  });
}
function na(e) {
  return typeof e == `string` ? e : e?.message;
}
function ra(issue, t, n) {
  let r = {
    ...issue,
    path: issue.path ?? [],
  };
  return (
    issue.message ||
      (r.message =
        na(issue.inst?._zod.def?.error?.(issue)) ??
        na(t?.error?.(issue)) ??
        na(n.customError?.(issue)) ??
        na(n.localeError?.(issue)) ??
        `Invalid input`),
    delete r.inst,
    delete r.continue,
    t?.reportInput || delete r.input,
    r
  );
}
function ia(e) {
  return Array.isArray(e)
    ? `array`
    : typeof e == `string`
      ? `string`
      : `unknown`;
}
function aa(...e) {
  let [t, n, r] = e;
  return typeof t == `string`
    ? {
        message: t,
        code: `custom`,
        input: n,
        inst: r,
      }
    : {
        ...t,
      };
}
var oa = (schemaDef, t) => {
    ((schemaDef.name = `$ZodError`),
      Object.defineProperty(schemaDef, `_zod`, {
        value: schemaDef._zod,
        enumerable: !1,
      }),
      Object.defineProperty(schemaDef, `issues`, {
        value: t,
        enumerable: !1,
      }),
      (schemaDef.message = JSON.stringify(t, Di, 2)),
      Object.defineProperty(schemaDef, `toString`, {
        value: () => schemaDef.message,
        enumerable: !1,
      }));
  },
  sa = createLazyInit(`$ZodError`, oa),
  ca = createLazyInit(`$ZodError`, oa, {
    Parent: Error,
  });
function la(e, require = (e) => e.message) {
  let n = {},
    r = [];
  for (let i of e.issues)
    i.path.length > 0
      ? ((n[i.path[0]] = n[i.path[0]] || []), n[i.path[0]].push(require(i)))
      : r.push(require(i));
  return {
    formErrors: r,
    fieldErrors: n,
  };
}
function ua(e, require = (e) => e.message) {
  let n = {
      _errors: [],
    },
    r = (e) => {
      for (let i of e.issues)
        if (i.code === `invalid_union` && i.errors.length)
          i.errors.map((e) =>
            r({
              issues: e,
            }),
          );
        else if (i.code === `invalid_key`)
          r({
            issues: i.issues,
          });
        else if (i.code === `invalid_element`)
          r({
            issues: i.issues,
          });
        else if (i.path.length === 0) n._errors.push(require(i));
        else {
          let e = n,
            r = 0;
          for (; r < i.path.length; ) {
            let n = i.path[r];
            (r === i.path.length - 1
              ? ((e[n] = e[n] || {
                  _errors: [],
                }),
                e[n]._errors.push(require(i)))
              : (e[n] = e[n] || {
                  _errors: [],
                }),
              (e = e[n]),
              r++);
          }
        }
    };
  return (r(e), n);
}
var da = (e) => (t, n, r, i) => {
    let a = r
        ? Object.assign(r, {
            async: !1,
          })
        : {
            async: !1,
          },
      runResult = t._zod.run(
        {
          value: n,
          issues: [],
        },
        a,
      );
    if (runResult instanceof Promise) throw new Si();
    if (runResult.issues.length) {
      let t = new (i?.Err ?? e)(runResult.issues.map((e) => ra(e, a, Ti())));
      throw (Li(t, i?.callee), t);
    }
    return runResult.value;
  },
  fa = (e) => async (t, n, r, i) => {
    let a = r
        ? Object.assign(r, {
            async: !0,
          })
        : {
            async: !0,
          },
      runResult = t._zod.run(
        {
          value: n,
          issues: [],
        },
        a,
      );
    if (
      (runResult instanceof Promise && (runResult = await runResult),
      runResult.issues.length)
    ) {
      let t = new (i?.Err ?? e)(runResult.issues.map((e) => ra(e, a, Ti())));
      throw (Li(t, i?.callee), t);
    }
    return runResult.value;
  },
  pa = (e) => (t, n, r) => {
    let i = r
        ? {
            ...r,
            async: !1,
          }
        : {
            async: !1,
          },
      runResult = t._zod.run(
        {
          value: n,
          issues: [],
        },
        i,
      );
    if (runResult instanceof Promise) throw new Si();
    return runResult.issues.length
      ? {
          success: !1,
          error: new (e ?? sa)(runResult.issues.map((e) => ra(e, i, Ti()))),
        }
      : {
          success: !0,
          data: runResult.value,
        };
  },
  ma = pa(ca),
  ha = (e) => async (t, n, r) => {
    let i = r
        ? Object.assign(r, {
            async: !0,
          })
        : {
            async: !0,
          },
      runResult = t._zod.run(
        {
          value: n,
          issues: [],
        },
        i,
      );
    return (
      runResult instanceof Promise && (runResult = await runResult),
      runResult.issues.length
        ? {
            success: !1,
            error: new e(runResult.issues.map((e) => ra(e, i, Ti()))),
          }
        : {
            success: !0,
            data: runResult.value,
          }
    );
  },
  ga = ha(ca),
  _a = (e) => (t, n, r) => {
    let i = r
      ? Object.assign(r, {
          direction: `backward`,
        })
      : {
          direction: `backward`,
        };
    return da(e)(t, n, i);
  },
  va = (e) => (t, n, r) => da(e)(t, n, r),
  ya = (e) => async (t, n, r) => {
    let i = r
      ? Object.assign(r, {
          direction: `backward`,
        })
      : {
          direction: `backward`,
        };
    return fa(e)(t, n, i);
  },
  ba = (e) => async (t, n, r) => fa(e)(t, n, r),
  xa = (e) => (t, n, r) => {
    let i = r
      ? Object.assign(r, {
          direction: `backward`,
        })
      : {
          direction: `backward`,
        };
    return pa(e)(t, n, i);
  },
  Sa = (e) => (t, n, r) => pa(e)(t, n, r),
  Ca = (e) => async (t, n, r) => {
    let i = r
      ? Object.assign(r, {
          direction: `backward`,
        })
      : {
          direction: `backward`,
        };
    return ha(e)(t, n, i);
  },
  wa = (e) => async (t, n, r) => ha(e)(t, n, r),
  Ta = /^[cC][^\s-]{8,}$/,
  Ea = /^[0-9a-z]+$/,
  Da = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,
  Oa = /^[0-9a-vA-V]{20}$/,
  ka = /^[A-Za-z0-9]{27}$/,
  Aa = /^[a-zA-Z0-9_-]{21}$/,
  ja =
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  Ma =
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  Na = (e) =>
    e
      ? RegExp(
          `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`,
        )
      : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  Pa =
    /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  Fa = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function Ia() {
  return new RegExp(Fa, `u`);
}
var La =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  Ra =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  za =
    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  Ba =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  Va =
    /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
  Ha = /^[A-Za-z0-9_-]*$/,
  Ua = /^\+(?:[0-9]){6,14}[0-9]$/,
  Wa = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`,
  Ga = RegExp(`^${Wa}$`);
function Ka(e) {
  let t = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  return typeof e.precision == `number`
    ? e.precision === -1
      ? `${t}`
      : e.precision === 0
        ? `${t}:[0-5]\\d`
        : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
    : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function qa(e) {
  return RegExp(`^${Ka(e)}$`);
}
function Ja(e) {
  let t = Ka({
      precision: e.precision,
    }),
    n = [`Z`];
  (e.local && n.push(``),
    e.offset && n.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`));
  let r = `${t}(?:${n.join(`|`)})`;
  return RegExp(`^${Wa}T(?:${r})$`);
}
var Ya = (e) => {
    let t = e
      ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ``}}`
      : `[\\s\\S]*`;
    return RegExp(`^${t}$`);
  },
  Xa = /^-?\d+n?$/,
  Za = /^-?\d+$/,
  Qa = /^-?\d+(?:\.\d+)?/,
  $a = /^(?:true|false)$/i,
  eo = /^null$/i,
  to = /^[^A-Z]*$/,
  no = /^[^a-z]*$/,
  lazyInitA = createLazyInit(`$ZodCheck`, (e, t) => {
    var n;
    ((e._zod ??= {}),
      (e._zod.def = t),
      (n = e._zod).onattach ?? (n.onattach = []));
  }),
  ro = {
    number: `number`,
    bigint: `bigint`,
    object: `date`,
  },
  io = createLazyInit(`$ZodCheckLessThan`, (e, boundCheck) => {
    lazyInitA.init(e, boundCheck);
    let n = ro[typeof boundCheck.value];
    (e._zod.onattach.push((e) => {
      let n = e._zod.bag,
        r = (boundCheck.inclusive ? n.maximum : n.exclusiveMaximum) ?? 1 / 0;
      boundCheck.value < r &&
        (boundCheck.inclusive
          ? (n.maximum = boundCheck.value)
          : (n.exclusiveMaximum = boundCheck.value));
    }),
      (e._zod.check = (r) => {
        (boundCheck.inclusive
          ? r.value <= boundCheck.value
          : r.value < boundCheck.value) ||
          r.issues.push({
            origin: n,
            code: `too_big`,
            maximum: boundCheck.value,
            input: r.value,
            inclusive: boundCheck.inclusive,
            inst: e,
            continue: !boundCheck.abort,
          });
      }));
  }),
  ao = createLazyInit(`$ZodCheckGreaterThan`, (e, boundCheck) => {
    lazyInitA.init(e, boundCheck);
    let n = ro[typeof boundCheck.value];
    (e._zod.onattach.push((e) => {
      let n = e._zod.bag,
        r = (boundCheck.inclusive ? n.minimum : n.exclusiveMinimum) ?? -1 / 0;
      boundCheck.value > r &&
        (boundCheck.inclusive
          ? (n.minimum = boundCheck.value)
          : (n.exclusiveMinimum = boundCheck.value));
    }),
      (e._zod.check = (r) => {
        (boundCheck.inclusive
          ? r.value >= boundCheck.value
          : r.value > boundCheck.value) ||
          r.issues.push({
            origin: n,
            code: `too_small`,
            minimum: boundCheck.value,
            input: r.value,
            inclusive: boundCheck.inclusive,
            inst: e,
            continue: !boundCheck.abort,
          });
      }));
  }),
  oo = createLazyInit(`$ZodCheckMultipleOf`, (e, t) => {
    (lazyInitA.init(e, t),
      e._zod.onattach.push((e) => {
        var n;
        (n = e._zod.bag).multipleOf ?? (n.multipleOf = t.value);
      }),
      (e._zod.check = (n) => {
        if (typeof n.value != typeof t.value)
          throw Error(`Cannot mix number and bigint in multiple_of check.`);
        (typeof n.value == `bigint`
          ? n.value % t.value === BigInt(0)
          : ji(n.value, t.value) === 0) ||
          n.issues.push({
            origin: typeof n.value,
            code: `not_multiple_of`,
            divisor: t.value,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  so = createLazyInit(`$ZodCheckNumberFormat`, (e, checkSpec) => {
    (lazyInitA.init(e, checkSpec),
      (checkSpec.format = checkSpec.format || `float64`));
    let n = checkSpec.format?.includes(`int`),
      r = n ? `int` : `number`,
      [i, a] = Ki[checkSpec.format];
    (e._zod.onattach.push((e) => {
      let r = e._zod.bag;
      ((r.format = checkSpec.format),
        (r.minimum = i),
        (r.maximum = a),
        n && (r.pattern = Za));
    }),
      (e._zod.check = (o) => {
        let s = o.value;
        if (n) {
          if (!Number.isInteger(s)) {
            o.issues.push({
              expected: r,
              format: checkSpec.format,
              code: `invalid_type`,
              continue: !1,
              input: s,
              inst: e,
            });
            return;
          }
          if (!Number.isSafeInteger(s)) {
            s > 0
              ? o.issues.push({
                  input: s,
                  code: `too_big`,
                  maximum: 2 ** 53 - 1,
                  note: `Integers must be within the safe integer range.`,
                  inst: e,
                  origin: r,
                  continue: !checkSpec.abort,
                })
              : o.issues.push({
                  input: s,
                  code: `too_small`,
                  minimum: -(2 ** 53 - 1),
                  note: `Integers must be within the safe integer range.`,
                  inst: e,
                  origin: r,
                  continue: !checkSpec.abort,
                });
            return;
          }
        }
        (s < i &&
          o.issues.push({
            origin: `number`,
            input: s,
            code: `too_small`,
            minimum: i,
            inclusive: !0,
            inst: e,
            continue: !checkSpec.abort,
          }),
          s > a &&
            o.issues.push({
              origin: `number`,
              input: s,
              code: `too_big`,
              maximum: a,
              inst: e,
            }));
      }));
  }),
  co = createLazyInit(`$ZodCheckMaxLength`, (e, t) => {
    var n;
    (lazyInitA.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !ki(t) && t.length !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag.maximum ?? 1 / 0;
        t.maximum < n && (e._zod.bag.maximum = t.maximum);
      }),
      (e._zod.check = (n) => {
        let r = n.value;
        if (r.length <= t.maximum) return;
        let i = ia(r);
        n.issues.push({
          origin: i,
          code: `too_big`,
          maximum: t.maximum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  lo = createLazyInit(`$ZodCheckMinLength`, (e, t) => {
    var n;
    (lazyInitA.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !ki(t) && t.length !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag.minimum ?? -1 / 0;
        t.minimum > n && (e._zod.bag.minimum = t.minimum);
      }),
      (e._zod.check = (n) => {
        let r = n.value;
        if (r.length >= t.minimum) return;
        let i = ia(r);
        n.issues.push({
          origin: i,
          code: `too_small`,
          minimum: t.minimum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  uo = createLazyInit(`$ZodCheckLengthEquals`, (e, checkSpec) => {
    var n;
    (lazyInitA.init(e, checkSpec),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !ki(t) && t.length !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag;
        ((n.minimum = checkSpec.length),
          (n.maximum = checkSpec.length),
          (n.length = checkSpec.length));
      }),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length;
        if (i === checkSpec.length) return;
        let a = ia(r),
          o = i > checkSpec.length;
        n.issues.push({
          origin: a,
          ...(o
            ? {
                code: `too_big`,
                maximum: checkSpec.length,
              }
            : {
                code: `too_small`,
                minimum: checkSpec.length,
              }),
          inclusive: !0,
          exact: !0,
          input: n.value,
          inst: e,
          continue: !checkSpec.abort,
        });
      }));
  }),
  fo = createLazyInit(`$ZodCheckStringFormat`, (e, checkSpec) => {
    var n, r;
    (lazyInitA.init(e, checkSpec),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag;
        ((n.format = checkSpec.format),
          checkSpec.pattern &&
            ((n.patterns ??= new Set()), n.patterns.add(checkSpec.pattern)));
      }),
      checkSpec.pattern
        ? ((n = e._zod).check ??
          (n.check = (n) => {
            ((checkSpec.pattern.lastIndex = 0),
              !checkSpec.pattern.test(n.value) &&
                n.issues.push({
                  origin: `string`,
                  code: `invalid_format`,
                  format: checkSpec.format,
                  input: n.value,
                  ...(checkSpec.pattern
                    ? {
                        pattern: checkSpec.pattern.toString(),
                      }
                    : {}),
                  inst: e,
                  continue: !checkSpec.abort,
                }));
          }))
        : ((r = e._zod).check ?? (r.check = () => {})));
  }),
  po = createLazyInit(`$ZodCheckRegex`, (e, t) => {
    (fo.init(e, t),
      (e._zod.check = (n) => {
        ((t.pattern.lastIndex = 0),
          !t.pattern.test(n.value) &&
            n.issues.push({
              origin: `string`,
              code: `invalid_format`,
              format: `regex`,
              input: n.value,
              pattern: t.pattern.toString(),
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  mo = createLazyInit(`$ZodCheckLowerCase`, (e, t) => {
    ((t.pattern ??= to), fo.init(e, t));
  }),
  ho = createLazyInit(`$ZodCheckUpperCase`, (e, t) => {
    ((t.pattern ??= no), fo.init(e, t));
  }),
  go = createLazyInit(`$ZodCheckIncludes`, (e, checkSpec) => {
    lazyInitA.init(e, checkSpec);
    let n = Ui(checkSpec.includes),
      r = new RegExp(
        typeof checkSpec.position == `number`
          ? `^.{${checkSpec.position}}${n}`
          : n,
      );
    ((checkSpec.pattern = r),
      e._zod.onattach.push((e) => {
        let t = e._zod.bag;
        ((t.patterns ??= new Set()), t.patterns.add(r));
      }),
      (e._zod.check = (n) => {
        n.value.includes(checkSpec.includes, checkSpec.position) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `includes`,
            includes: checkSpec.includes,
            input: n.value,
            inst: e,
            continue: !checkSpec.abort,
          });
      }));
  }),
  _o = createLazyInit(`$ZodCheckStartsWith`, (e, checkSpec) => {
    lazyInitA.init(e, checkSpec);
    let n = RegExp(`^${Ui(checkSpec.prefix)}.*`);
    ((checkSpec.pattern ??= n),
      e._zod.onattach.push((e) => {
        let t = e._zod.bag;
        ((t.patterns ??= new Set()), t.patterns.add(n));
      }),
      (e._zod.check = (n) => {
        n.value.startsWith(checkSpec.prefix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `starts_with`,
            prefix: checkSpec.prefix,
            input: n.value,
            inst: e,
            continue: !checkSpec.abort,
          });
      }));
  }),
  vo = createLazyInit(`$ZodCheckEndsWith`, (e, checkSpec) => {
    lazyInitA.init(e, checkSpec);
    let n = RegExp(`.*${Ui(checkSpec.suffix)}$`);
    ((checkSpec.pattern ??= n),
      e._zod.onattach.push((e) => {
        let t = e._zod.bag;
        ((t.patterns ??= new Set()), t.patterns.add(n));
      }),
      (e._zod.check = (n) => {
        n.value.endsWith(checkSpec.suffix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `ends_with`,
            suffix: checkSpec.suffix,
            input: n.value,
            inst: e,
            continue: !checkSpec.abort,
          });
      }));
  }),
  yo = createLazyInit(`$ZodCheckOverwrite`, (e, t) => {
    (lazyInitA.init(e, t),
      (e._zod.check = (e) => {
        e.value = t.tx(e.value);
      }));
  }),
  bo = class {
    constructor(e = []) {
      ((this.content = []), (this.indent = 0), this && (this.args = e));
    }
    indented(e) {
      ((this.indent += 1), e(this), --this.indent);
    }
    write(e) {
      if (typeof e == `function`) {
        (e(this, {
          execution: `sync`,
        }),
          e(this, {
            execution: `async`,
          }));
        return;
      }
      let t = e
          .split(
            `
`,
          )
          .filter((e) => e),
        n = Math.min(...t.map((e) => e.length - e.trimStart().length)),
        r = t
          .map((e) => e.slice(n))
          .map((e) => ` `.repeat(this.indent * 2) + e);
      for (let e of r) this.content.push(e);
    }
    compile() {
      let e = Function,
        t = this?.args,
        n = [...(this?.content ?? [``]).map((e) => `  ${e}`)];
      return new e(
        ...t,
        n.join(`
`),
      );
    }
  },
  xo = {
    major: 4,
    minor: 1,
    patch: 13,
  },
  lazyInitB = createLazyInit(`$ZodType`, (schemaDef, t) => {
    var n;
    ((schemaDef ??= {}),
      (schemaDef._zod.def = t),
      (schemaDef._zod.bag = schemaDef._zod.bag || {}),
      (schemaDef._zod.version = xo));
    let r = [...(schemaDef._zod.def.checks ?? [])];
    schemaDef._zod.traits.has(`$ZodCheck`) && r.unshift(schemaDef);
    for (let t of r) for (let n of t._zod.onattach) n(schemaDef);
    if (r.length === 0)
      ((n = schemaDef._zod).deferred ?? (n.deferred = []),
        schemaDef._zod.deferred?.push(() => {
          schemaDef._zod.run = schemaDef._zod.parse;
        }));
    else {
      let t = (e, t, n) => {
          let r = ea(e),
            i;
          for (let a of t) {
            if (a._zod.def.when) {
              if (!a._zod.def.when(e)) continue;
            } else if (r) continue;
            let t = e.issues.length,
              o = a._zod.check(e);
            if (o instanceof Promise && n?.async === !1) throw new Si();
            if (i || o instanceof Promise)
              i = (i ?? Promise.resolve()).then(async () => {
                (await o, e.issues.length !== t && (r ||= ea(e, t)));
              });
            else {
              if (e.issues.length === t) continue;
              r ||= ea(e, t);
            }
          }
          return i ? i.then(() => e) : e;
        },
        n = (n, i, a) => {
          if (ea(n)) return ((n.aborted = !0), n);
          let o = t(i, r, a);
          if (o instanceof Promise) {
            if (a.async === !1) throw new Si();
            return o.then((t) => schemaDef._zod.parse(t, a));
          }
          return schemaDef._zod.parse(o, a);
        };
      schemaDef._zod.run = (i, a) => {
        if (a.skipChecks) return schemaDef._zod.parse(i, a);
        if (a.direction === `backward`) {
          let t = schemaDef._zod.parse(
            {
              value: i.value,
              issues: [],
            },
            {
              ...a,
              skipChecks: !0,
            },
          );
          return t instanceof Promise ? t.then((e) => n(e, i, a)) : n(t, i, a);
        }
        let o = schemaDef._zod.parse(i, a);
        if (o instanceof Promise) {
          if (a.async === !1) throw new Si();
          return o.then((e) => t(e, r, a));
        }
        return t(o, r, a);
      };
    }
    schemaDef[`~standard`] = {
      validate: (t) => {
        try {
          let n = ma(schemaDef, t);
          return n.success
            ? {
                value: n.data,
              }
            : {
                issues: n.error?.issues,
              };
        } catch {
          return ga(schemaDef, t).then((e) =>
            e.success
              ? {
                  value: e.data,
                }
              : {
                  issues: e.error?.issues,
                },
          );
        }
      },
      vendor: `zod`,
      version: 1,
    };
  }),
  So = createLazyInit(`$ZodString`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.pattern =
        [...(e?._zod.bag?.patterns ?? [])].pop() ?? Ya(e._zod.bag)),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = String(n.value);
          } catch {}
        return (
          typeof n.value == `string` ||
            n.issues.push({
              expected: `string`,
              code: `invalid_type`,
              input: n.value,
              inst: e,
            }),
          n
        );
      }));
  }),
  lazyInitC = createLazyInit(`$ZodStringFormat`, (e, t) => {
    (fo.init(e, t), So.init(e, t));
  }),
  Co = createLazyInit(`$ZodGUID`, (e, t) => {
    ((t.pattern ??= Ma), lazyInitC.init(e, t));
  }),
  wo = createLazyInit(`$ZodUUID`, (e, t) => {
    if (t.version) {
      let e = {
        v1: 1,
        v2: 2,
        v3: 3,
        v4: 4,
        v5: 5,
        v6: 6,
        v7: 7,
        v8: 8,
      }[t.version];
      if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ??= Na(e);
    } else t.pattern ??= Na();
    lazyInitC.init(e, t);
  }),
  To = createLazyInit(`$ZodEmail`, (e, t) => {
    ((t.pattern ??= Pa), lazyInitC.init(e, t));
  }),
  Eo = createLazyInit(`$ZodURL`, (e, urlValue) => {
    (lazyInitC.init(e, urlValue),
      (e._zod.check = (issueContext) => {
        try {
          let r = issueContext.value.trim(),
            i = new URL(r);
          (urlValue.hostname &&
            ((urlValue.hostname.lastIndex = 0),
            urlValue.hostname.test(i.hostname) ||
              issueContext.issues.push({
                code: `invalid_format`,
                format: `url`,
                note: `Invalid hostname`,
                pattern: urlValue.hostname.source,
                input: issueContext.value,
                inst: e,
                continue: !urlValue.abort,
              })),
            urlValue.protocol &&
              ((urlValue.protocol.lastIndex = 0),
              urlValue.protocol.test(
                i.protocol.endsWith(`:`) ? i.protocol.slice(0, -1) : i.protocol,
              ) ||
                issueContext.issues.push({
                  code: `invalid_format`,
                  format: `url`,
                  note: `Invalid protocol`,
                  pattern: urlValue.protocol.source,
                  input: issueContext.value,
                  inst: e,
                  continue: !urlValue.abort,
                })),
            urlValue.normalize
              ? (issueContext.value = i.href)
              : (issueContext.value = r));
          return;
        } catch {
          issueContext.issues.push({
            code: `invalid_format`,
            format: `url`,
            input: issueContext.value,
            inst: e,
            continue: !urlValue.abort,
          });
        }
      }));
  }),
  Do = createLazyInit(`$ZodEmoji`, (e, t) => {
    ((t.pattern ??= Ia()), lazyInitC.init(e, t));
  }),
  Oo = createLazyInit(`$ZodNanoID`, (e, t) => {
    ((t.pattern ??= Aa), lazyInitC.init(e, t));
  }),
  ko = createLazyInit(`$ZodCUID`, (e, t) => {
    ((t.pattern ??= Ta), lazyInitC.init(e, t));
  }),
  Ao = createLazyInit(`$ZodCUID2`, (e, t) => {
    ((t.pattern ??= Ea), lazyInitC.init(e, t));
  }),
  jo = createLazyInit(`$ZodULID`, (e, t) => {
    ((t.pattern ??= Da), lazyInitC.init(e, t));
  }),
  Mo = createLazyInit(`$ZodXID`, (e, t) => {
    ((t.pattern ??= Oa), lazyInitC.init(e, t));
  }),
  No = createLazyInit(`$ZodKSUID`, (e, t) => {
    ((t.pattern ??= ka), lazyInitC.init(e, t));
  }),
  Po = createLazyInit(`$ZodISODateTime`, (e, t) => {
    ((t.pattern ??= Ja(t)), lazyInitC.init(e, t));
  }),
  Fo = createLazyInit(`$ZodISODate`, (e, t) => {
    ((t.pattern ??= Ga), lazyInitC.init(e, t));
  }),
  Io = createLazyInit(`$ZodISOTime`, (e, t) => {
    ((t.pattern ??= qa(t)), lazyInitC.init(e, t));
  }),
  Lo = createLazyInit(`$ZodISODuration`, (e, t) => {
    ((t.pattern ??= ja), lazyInitC.init(e, t));
  }),
  Ro = createLazyInit(`$ZodIPv4`, (e, t) => {
    ((t.pattern ??= La), lazyInitC.init(e, t), (e._zod.bag.format = `ipv4`));
  }),
  zo = createLazyInit(`$ZodIPv6`, (e, t) => {
    ((t.pattern ??= Ra),
      lazyInitC.init(e, t),
      (e._zod.bag.format = `ipv6`),
      (e._zod.check = (n) => {
        try {
          new URL(`http://[${n.value}]`);
        } catch {
          n.issues.push({
            code: `invalid_format`,
            format: `ipv6`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  }),
  Bo = createLazyInit(`$ZodCIDRv4`, (e, t) => {
    ((t.pattern ??= za), lazyInitC.init(e, t));
  }),
  Vo = createLazyInit(`$ZodCIDRv6`, (e, t) => {
    ((t.pattern ??= Ba),
      lazyInitC.init(e, t),
      (e._zod.check = (n) => {
        let r = n.value.split(`/`);
        try {
          if (r.length !== 2) throw Error();
          let [e, t] = r;
          if (!t) throw Error();
          let n = Number(t);
          if (`${n}` !== t || n < 0 || n > 128) throw Error();
          new URL(`http://[${e}]`);
        } catch {
          n.issues.push({
            code: `invalid_format`,
            format: `cidrv6`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  });
function Ho(e) {
  if (e === ``) return !0;
  if (e.length % 4 != 0) return !1;
  try {
    return (atob(e), !0);
  } catch {
    return !1;
  }
}
var Uo = createLazyInit(`$ZodBase64`, (e, t) => {
  ((t.pattern ??= Va),
    lazyInitC.init(e, t),
    (e._zod.bag.contentEncoding = `base64`),
    (e._zod.check = (n) => {
      Ho(n.value) ||
        n.issues.push({
          code: `invalid_format`,
          format: `base64`,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
    }));
});
function Wo(e) {
  if (!Ha.test(e)) return !1;
  let normalizedText = e.replace(/[-_]/g, (e) => (e === `-` ? `+` : `/`));
  return Ho(
    normalizedText.padEnd(Math.ceil(normalizedText.length / 4) * 4, `=`),
  );
}
var Go = createLazyInit(`$ZodBase64URL`, (e, t) => {
    ((t.pattern ??= Ha),
      lazyInitC.init(e, t),
      (e._zod.bag.contentEncoding = `base64url`),
      (e._zod.check = (n) => {
        Wo(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `base64url`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Ko = createLazyInit(`$ZodE164`, (e, t) => {
    ((t.pattern ??= Ua), lazyInitC.init(e, t));
  });
function qo(e, t = null) {
  try {
    let n = e.split(`.`);
    if (n.length !== 3) return !1;
    let [r] = n;
    if (!r) return !1;
    let i = JSON.parse(atob(r));
    return !(
      (`typ` in i && i?.typ !== `JWT`) ||
      !i.alg ||
      (t && (!(`alg` in i) || i.alg !== t))
    );
  } catch {
    return !1;
  }
}
var Jo = createLazyInit(`$ZodJWT`, (e, t) => {
    (lazyInitC.init(e, t),
      (e._zod.check = (n) => {
        qo(n.value, t.alg) ||
          n.issues.push({
            code: `invalid_format`,
            format: `jwt`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Yo = createLazyInit(`$ZodNumber`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.pattern = e._zod.bag.pattern ?? Qa),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = Number(n.value);
          } catch {}
        let i = n.value;
        if (typeof i == `number` && !Number.isNaN(i) && Number.isFinite(i))
          return n;
        let a =
          typeof i == `number`
            ? Number.isNaN(i)
              ? `NaN`
              : Number.isFinite(i)
                ? void 0
                : `Infinity`
            : void 0;
        return (
          n.issues.push({
            expected: `number`,
            code: `invalid_type`,
            input: i,
            inst: e,
            ...(a
              ? {
                  received: a,
                }
              : {}),
          }),
          n
        );
      }));
  }),
  Xo = createLazyInit(`$ZodNumberFormat`, (e, t) => {
    (so.init(e, t), Yo.init(e, t));
  }),
  Zo = createLazyInit(`$ZodBoolean`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.pattern = $a),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = !!n.value;
          } catch {}
        let i = n.value;
        return (
          typeof i == `boolean` ||
            n.issues.push({
              expected: `boolean`,
              code: `invalid_type`,
              input: i,
              inst: e,
            }),
          n
        );
      }));
  }),
  Qo = createLazyInit(`$ZodBigInt`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.pattern = Xa),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = BigInt(n.value);
          } catch {}
        return (
          typeof n.value == `bigint` ||
            n.issues.push({
              expected: `bigint`,
              code: `invalid_type`,
              input: n.value,
              inst: e,
            }),
          n
        );
      }));
  }),
  $o = createLazyInit(`$ZodNull`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.pattern = eo),
      (e._zod.values = new Set([null])),
      (e._zod.parse = (t, n) => {
        let r = t.value;
        return (
          r === null ||
            t.issues.push({
              expected: `null`,
              code: `invalid_type`,
              input: r,
              inst: e,
            }),
          t
        );
      }));
  }),
  es = createLazyInit(`$ZodUnknown`, (e, t) => {
    (lazyInitB.init(e, t), (e._zod.parse = (e) => e));
  }),
  ts = createLazyInit(`$ZodNever`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.parse = (t, n) => (
        t.issues.push({
          expected: `never`,
          code: `invalid_type`,
          input: t.value,
          inst: e,
        }),
        t
      )));
  });
function ns(e, t, n) {
  (e.issues.length && t.issues.push(...ta(n, e.issues)),
    (t.value[n] = e.value));
}
var rs = createLazyInit(`$ZodArray`, (e, t) => {
  (lazyInitB.init(e, t),
    (e._zod.parse = (n, r) => {
      let i = n.value;
      if (!Array.isArray(i))
        return (
          n.issues.push({
            expected: `array`,
            code: `invalid_type`,
            input: i,
            inst: e,
          }),
          n
        );
      n.value = Array(i.length);
      let a = [];
      for (let e = 0; e < i.length; e++) {
        let o = i[e],
          s = t.element._zod.run(
            {
              value: o,
              issues: [],
            },
            r,
          );
        s instanceof Promise ? a.push(s.then((t) => ns(t, n, e))) : ns(s, n, e);
      }
      return a.length ? Promise.all(a).then(() => n) : n;
    }));
});
function is(e, t, n, r) {
  (e.issues.length && t.issues.push(...ta(n, e.issues)),
    e.value === void 0
      ? n in r && (t.value[n] = void 0)
      : (t.value[n] = e.value));
}
function as(e) {
  let objectKeys = Object.keys(e.shape);
  for (let n of objectKeys)
    if (!e.shape?.[n]?._zod?.traits?.has(`$ZodType`))
      throw Error(`Invalid element at key "${n}": expected a Zod schema`);
  let n = Gi(e.shape);
  return {
    ...e,
    keys: objectKeys,
    keySet: new Set(objectKeys),
    numKeys: objectKeys.length,
    optionalKeys: new Set(n),
  };
}
function os(e, t, n, r, i, a) {
  let o = [],
    s = i.keySet,
    c = i.catchall._zod,
    l = c.def.type;
  for (let i in t) {
    if (s.has(i)) continue;
    if (l === `never`) {
      o.push(i);
      continue;
    }
    let a = c.run(
      {
        value: t[i],
        issues: [],
      },
      r,
    );
    a instanceof Promise
      ? e.push(a.then((e) => is(e, n, i, t)))
      : is(a, n, i, t);
  }
  return (
    o.length &&
      n.issues.push({
        code: `unrecognized_keys`,
        keys: o,
        input: t,
        inst: a,
      }),
    e.length ? Promise.all(e).then(() => n) : n
  );
}
var ss = createLazyInit(`$ZodObject`, (e, t) => {
    if (
      (lazyInitB.init(e, t), !Object.getOwnPropertyDescriptor(t, `shape`)?.get)
    ) {
      let e = t.shape;
      Object.defineProperty(t, `shape`, {
        get: () => {
          let n = {
            ...e,
          };
          return (
            Object.defineProperty(t, `shape`, {
              value: n,
            }),
            n
          );
        },
      });
    }
    let n = Oi(() => as(t));
    z(e._zod, `propValues`, () => {
      let e = t.shape,
        n = {};
      for (let t in e) {
        let r = e[t]._zod;
        if (r.values) {
          n[t] ?? (n[t] = new Set());
          for (let e of r.values) n[t].add(e);
        }
      }
      return n;
    });
    let require = Ri,
      i = t.catchall,
      a;
    e._zod.parse = (issueContext, o) => {
      a ??= n.value;
      let s = issueContext.value;
      if (!require(s))
        return (
          issueContext.issues.push({
            expected: `object`,
            code: `invalid_type`,
            input: s,
            inst: e,
          }),
          issueContext
        );
      issueContext.value = {};
      let c = [],
        l = a.shape;
      for (let e of a.keys) {
        let n = l[e]._zod.run(
          {
            value: s[e],
            issues: [],
          },
          o,
        );
        n instanceof Promise
          ? c.push(n.then((n) => is(n, issueContext, e, s)))
          : is(n, issueContext, e, s);
      }
      return i
        ? os(c, s, issueContext, o, n.value, e)
        : c.length
          ? Promise.all(c).then(() => issueContext)
          : issueContext;
    };
  }),
  cs = createLazyInit(`$ZodObjectJIT`, (e, t) => {
    ss.init(e, t);
    let require = e._zod.parse,
      r = Oi(() => as(t)),
      i = (e) => {
        let t = new bo([`shape`, `payload`, `ctx`]),
          n = r.value,
          i = (e) => {
            let t = Fi(e);
            return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
          };
        t.write(`const input = payload.value;`);
        let a = Object.create(null),
          o = 0;
        for (let e of n.keys) a[e] = `key_${o++}`;
        t.write(`const newResult = {};`);
        for (let e of n.keys) {
          let n = a[e],
            r = Fi(e);
          (t.write(`const ${n} = ${i(e)};`),
            t.write(`
        if (${n}.issues.length) {
          payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${r}, ...iss.path] : [${r}]
          })));
        }
        
        
        if (${n}.value === undefined) {
          if (${r} in input) {
            newResult[${r}] = undefined;
          }
        } else {
          newResult[${r}] = ${n}.value;
        }
        
      `));
        }
        (t.write(`payload.value = newResult;`), t.write(`return payload;`));
        let compiledPattern = t.compile();
        return (t, n) => compiledPattern(e, t, n);
      },
      a,
      o = Ri,
      s = !wi.jitless,
      c = s && zi.value,
      l = t.catchall,
      u;
    e._zod.parse = (d, f) => {
      u ??= r.value;
      let p = d.value;
      return o(p)
        ? s && c && f?.async === !1 && f.jitless !== !0
          ? ((a ||= i(t.shape)), (d = a(d, f)), l ? os([], p, d, f, u, e) : d)
          : require(d, f)
        : (d.issues.push({
            expected: `object`,
            code: `invalid_type`,
            input: p,
            inst: e,
          }),
          d);
    };
  });
function ls(e, t, n, r) {
  for (let n of e) if (n.issues.length === 0) return ((t.value = n.value), t);
  let i = e.filter((e) => !ea(e));
  return i.length === 1
    ? ((t.value = i[0].value), i[0])
    : (t.issues.push({
        code: `invalid_union`,
        input: t.value,
        inst: n,
        errors: e.map((e) => e.issues.map((e) => ra(e, r, Ti()))),
      }),
      t);
}
var us = createLazyInit(`$ZodUnion`, (e, t) => {
    (lazyInitB.init(e, t),
      z(e._zod, `optin`, () =>
        t.options.some((e) => e._zod.optin === `optional`)
          ? `optional`
          : void 0,
      ),
      z(e._zod, `optout`, () =>
        t.options.some((e) => e._zod.optout === `optional`)
          ? `optional`
          : void 0,
      ),
      z(e._zod, `values`, () => {
        if (t.options.every((e) => e._zod.values))
          return new Set(t.options.flatMap((e) => Array.from(e._zod.values)));
      }),
      z(e._zod, `pattern`, () => {
        if (t.options.every((e) => e._zod.pattern)) {
          let e = t.options.map((e) => e._zod.pattern);
          return RegExp(`^(${e.map((e) => Ai(e.source)).join(`|`)})$`);
        }
      }));
    let n = t.options.length === 1,
      require = t.options[0]._zod.run;
    e._zod.parse = (i, a) => {
      if (n) return require(i, a);
      let o = !1,
        s = [];
      for (let e of t.options) {
        let t = e._zod.run(
          {
            value: i.value,
            issues: [],
          },
          a,
        );
        if (t instanceof Promise) (s.push(t), (o = !0));
        else {
          if (t.issues.length === 0) return t;
          s.push(t);
        }
      }
      return o ? Promise.all(s).then((t) => ls(t, i, e, a)) : ls(s, i, e, a);
    };
  }),
  ds = createLazyInit(`$ZodDiscriminatedUnion`, (e, unionConfig) => {
    us.init(e, unionConfig);
    let require = e._zod.parse;
    z(e._zod, `propValues`, () => {
      let e = {};
      for (let n of unionConfig.options) {
        let r = n._zod.propValues;
        if (!r || Object.keys(r).length === 0)
          throw Error(
            `Invalid discriminated union option at index "${unionConfig.options.indexOf(n)}"`,
          );
        for (let [t, n] of Object.entries(r)) {
          e[t] || (e[t] = new Set());
          for (let r of n) e[t].add(r);
        }
      }
      return e;
    });
    let r = Oi(() => {
      let e = unionConfig.options,
        n = new Map();
      for (let r of e) {
        let e = r._zod.propValues?.[unionConfig.discriminator];
        if (!e || e.size === 0)
          throw Error(
            `Invalid discriminated union option at index "${unionConfig.options.indexOf(r)}"`,
          );
        for (let t of e) {
          if (n.has(t))
            throw Error(`Duplicate discriminator value "${String(t)}"`);
          n.set(t, r);
        }
      }
      return n;
    });
    e._zod.parse = (i, a) => {
      let o = i.value;
      if (!Ri(o))
        return (
          i.issues.push({
            code: `invalid_type`,
            expected: `object`,
            input: o,
            inst: e,
          }),
          i
        );
      let s = r.value.get(o?.[unionConfig.discriminator]);
      return s
        ? s._zod.run(i, a)
        : unionConfig.unionFallback
          ? require(i, a)
          : (i.issues.push({
              code: `invalid_union`,
              errors: [],
              note: `No matching discriminator`,
              discriminator: unionConfig.discriminator,
              input: o,
              path: [unionConfig.discriminator],
              inst: e,
            }),
            i);
    };
  }),
  fs = createLazyInit(`$ZodIntersection`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.parse = (e, n) => {
        let r = e.value,
          i = t.left._zod.run(
            {
              value: r,
              issues: [],
            },
            n,
          ),
          a = t.right._zod.run(
            {
              value: r,
              issues: [],
            },
            n,
          );
        return i instanceof Promise || a instanceof Promise
          ? Promise.all([i, a]).then(([t, n]) => ms(e, t, n))
          : ms(e, i, a);
      }));
  });
function ps(e, t) {
  if (e === t || (e instanceof Date && t instanceof Date && +e == +t))
    return {
      valid: !0,
      data: e,
    };
  if (Bi(e) && Bi(t)) {
    let n = Object.keys(t),
      r = Object.keys(e).filter((e) => n.indexOf(e) !== -1),
      i = {
        ...e,
        ...t,
      };
    for (let n of r) {
      let r = ps(e[n], t[n]);
      if (!r.valid)
        return {
          valid: !1,
          mergeErrorPath: [n, ...r.mergeErrorPath],
        };
      i[n] = r.data;
    }
    return {
      valid: !0,
      data: i,
    };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return {
        valid: !1,
        mergeErrorPath: [],
      };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r],
        a = t[r],
        o = ps(i, a);
      if (!o.valid)
        return {
          valid: !1,
          mergeErrorPath: [r, ...o.mergeErrorPath],
        };
      n.push(o.data);
    }
    return {
      valid: !0,
      data: n,
    };
  }
  return {
    valid: !1,
    mergeErrorPath: [],
  };
}
function ms(e, t, n) {
  if (
    (t.issues.length && e.issues.push(...t.issues),
    n.issues.length && e.issues.push(...n.issues),
    ea(e))
  )
    return e;
  let r = ps(t.value, n.value);
  if (!r.valid)
    throw Error(
      `Unmergable intersection. Error path: ${JSON.stringify(r.mergeErrorPath)}`,
    );
  return ((e.value = r.data), e);
}
var hs = createLazyInit(`$ZodTuple`, (e, t) => {
  lazyInitB.init(e, t);
  let n = t.items;
  e._zod.parse = (issueContext, i) => {
    let a = issueContext.value;
    if (!Array.isArray(a))
      return (
        issueContext.issues.push({
          input: a,
          inst: e,
          expected: `tuple`,
          code: `invalid_type`,
        }),
        issueContext
      );
    issueContext.value = [];
    let o = [],
      s = [...n].reverse().findIndex((e) => e._zod.optin !== `optional`),
      c = s === -1 ? 0 : n.length - s;
    if (!t.rest) {
      let t = a.length > n.length,
        i = a.length < c - 1;
      if (t || i)
        return (
          issueContext.issues.push({
            ...(t
              ? {
                  code: `too_big`,
                  maximum: n.length,
                }
              : {
                  code: `too_small`,
                  minimum: n.length,
                }),
            input: a,
            inst: e,
            origin: `array`,
          }),
          issueContext
        );
    }
    let l = -1;
    for (let e of n) {
      if ((l++, l >= a.length && l >= c)) continue;
      let t = e._zod.run(
        {
          value: a[l],
          issues: [],
        },
        i,
      );
      t instanceof Promise
        ? o.push(t.then((e) => gs(e, issueContext, l)))
        : gs(t, issueContext, l);
    }
    if (t.rest) {
      let e = a.slice(n.length);
      for (let n of e) {
        l++;
        let e = t.rest._zod.run(
          {
            value: n,
            issues: [],
          },
          i,
        );
        e instanceof Promise
          ? o.push(e.then((e) => gs(e, issueContext, l)))
          : gs(e, issueContext, l);
      }
    }
    return o.length ? Promise.all(o).then(() => issueContext) : issueContext;
  };
});
function gs(e, t, n) {
  (e.issues.length && t.issues.push(...ta(n, e.issues)),
    (t.value[n] = e.value));
}
var _s = createLazyInit(`$ZodRecord`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.parse = (issueContext, r) => {
        let i = issueContext.value;
        if (!Bi(i))
          return (
            issueContext.issues.push({
              expected: `record`,
              code: `invalid_type`,
              input: i,
              inst: e,
            }),
            issueContext
          );
        let a = [],
          o = t.keyType._zod.values;
        if (o) {
          issueContext.value = {};
          let s = new Set();
          for (let e of o)
            if (
              typeof e == `string` ||
              typeof e == `number` ||
              typeof e == `symbol`
            ) {
              s.add(typeof e == `number` ? e.toString() : e);
              let o = t.valueType._zod.run(
                {
                  value: i[e],
                  issues: [],
                },
                r,
              );
              o instanceof Promise
                ? a.push(
                    o.then((t) => {
                      (t.issues.length &&
                        issueContext.issues.push(...ta(e, t.issues)),
                        (issueContext.value[e] = t.value));
                    }),
                  )
                : (o.issues.length &&
                    issueContext.issues.push(...ta(e, o.issues)),
                  (issueContext.value[e] = o.value));
            }
          let c;
          for (let e in i) s.has(e) || ((c ??= []), c.push(e));
          c &&
            c.length > 0 &&
            issueContext.issues.push({
              code: `unrecognized_keys`,
              input: i,
              inst: e,
              keys: c,
            });
        } else {
          issueContext.value = {};
          for (let o of Reflect.ownKeys(i)) {
            if (o === `__proto__`) continue;
            let s = t.keyType._zod.run(
              {
                value: o,
                issues: [],
              },
              r,
            );
            if (s instanceof Promise)
              throw Error(
                `Async schemas not supported in object keys currently`,
              );
            if (s.issues.length) {
              (issueContext.issues.push({
                code: `invalid_key`,
                origin: `record`,
                issues: s.issues.map((e) => ra(e, r, Ti())),
                input: o,
                path: [o],
                inst: e,
              }),
                (issueContext.value[s.value] = s.value));
              continue;
            }
            let c = t.valueType._zod.run(
              {
                value: i[o],
                issues: [],
              },
              r,
            );
            c instanceof Promise
              ? a.push(
                  c.then((e) => {
                    (e.issues.length &&
                      issueContext.issues.push(...ta(o, e.issues)),
                      (issueContext.value[s.value] = e.value));
                  }),
                )
              : (c.issues.length &&
                  issueContext.issues.push(...ta(o, c.issues)),
                (issueContext.value[s.value] = c.value));
          }
        }
        return a.length
          ? Promise.all(a).then(() => issueContext)
          : issueContext;
      }));
  }),
  vs = createLazyInit(`$ZodEnum`, (e, t) => {
    lazyInitB.init(e, t);
    let n = Ei(t.entries),
      r = new Set(n);
    ((e._zod.values = r),
      (e._zod.pattern = RegExp(
        `^(${n
          .filter((e) => Hi.has(typeof e))
          .map((e) => (typeof e == `string` ? Ui(e) : e.toString()))
          .join(`|`)})$`,
      )),
      (e._zod.parse = (t, i) => {
        let a = t.value;
        return (
          r.has(a) ||
            t.issues.push({
              code: `invalid_value`,
              values: n,
              input: a,
              inst: e,
            }),
          t
        );
      }));
  }),
  ys = createLazyInit(`$ZodLiteral`, (e, t) => {
    if ((lazyInitB.init(e, t), t.values.length === 0))
      throw Error(`Cannot create literal schema with no valid values`);
    let n = new Set(t.values);
    ((e._zod.values = n),
      (e._zod.pattern = RegExp(
        `^(${t.values.map((e) => (typeof e == `string` ? Ui(e) : e ? Ui(e.toString()) : String(e))).join(`|`)})$`,
      )),
      (e._zod.parse = (r, i) => {
        let a = r.value;
        return (
          n.has(a) ||
            r.issues.push({
              code: `invalid_value`,
              values: t.values,
              input: a,
              inst: e,
            }),
          r
        );
      }));
  }),
  bs = createLazyInit(`$ZodTransform`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.parse = (n, r) => {
        if (r.direction === `backward`) throw new Ci(e.constructor.name);
        let i = t.transform(n.value, n);
        if (r.async)
          return (i instanceof Promise ? i : Promise.resolve(i)).then(
            (e) => ((n.value = e), n),
          );
        if (i instanceof Promise) throw new Si();
        return ((n.value = i), n);
      }));
  });
function xs(e, t) {
  return e.issues.length && t === void 0
    ? {
        issues: [],
        value: void 0,
      }
    : e;
}
var Ss = createLazyInit(`$ZodOptional`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.optin = `optional`),
      (e._zod.optout = `optional`),
      z(e._zod, `values`, () =>
        t.innerType._zod.values
          ? new Set([...t.innerType._zod.values, void 0])
          : void 0,
      ),
      z(e._zod, `pattern`, () => {
        let e = t.innerType._zod.pattern;
        return e ? RegExp(`^(${Ai(e.source)})?$`) : void 0;
      }),
      (e._zod.parse = (e, n) => {
        if (t.innerType._zod.optin === `optional`) {
          let r = t.innerType._zod.run(e, n);
          return r instanceof Promise
            ? r.then((t) => xs(t, e.value))
            : xs(r, e.value);
        }
        return e.value === void 0 ? e : t.innerType._zod.run(e, n);
      }));
  }),
  Cs = createLazyInit(`$ZodNullable`, (e, t) => {
    (lazyInitB.init(e, t),
      z(e._zod, `optin`, () => t.innerType._zod.optin),
      z(e._zod, `optout`, () => t.innerType._zod.optout),
      z(e._zod, `pattern`, () => {
        let e = t.innerType._zod.pattern;
        return e ? RegExp(`^(${Ai(e.source)}|null)$`) : void 0;
      }),
      z(e._zod, `values`, () =>
        t.innerType._zod.values
          ? new Set([...t.innerType._zod.values, null])
          : void 0,
      ),
      (e._zod.parse = (e, n) =>
        e.value === null ? e : t.innerType._zod.run(e, n)));
  }),
  ws = createLazyInit(`$ZodDefault`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.optin = `optional`),
      z(e._zod, `values`, () => t.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        if (e.value === void 0) return ((e.value = t.defaultValue), e);
        let runPromise = t.innerType._zod.run(e, n);
        return runPromise instanceof Promise
          ? runPromise.then((e) => Ts(e, t))
          : Ts(runPromise, t);
      }));
  });
function Ts(e, t) {
  return (e.value === void 0 && (e.value = t.defaultValue), e);
}
var Es = createLazyInit(`$ZodPrefault`, (e, t) => {
    (lazyInitB.init(e, t),
      (e._zod.optin = `optional`),
      z(e._zod, `values`, () => t.innerType._zod.values),
      (e._zod.parse = (e, n) => (
        n.direction === `backward` ||
          (e.value === void 0 && (e.value = t.defaultValue)),
        t.innerType._zod.run(e, n)
      )));
  }),
  Ds = createLazyInit(`$ZodNonOptional`, (e, t) => {
    (lazyInitB.init(e, t),
      z(e._zod, `values`, () => {
        let e = t.innerType._zod.values;
        return e ? new Set([...e].filter((e) => e !== void 0)) : void 0;
      }),
      (e._zod.parse = (n, r) => {
        let runPromise = t.innerType._zod.run(n, r);
        return runPromise instanceof Promise
          ? runPromise.then((t) => Os(t, e))
          : Os(runPromise, e);
      }));
  });
function Os(e, t) {
  return (
    !e.issues.length &&
      e.value === void 0 &&
      e.issues.push({
        code: `invalid_type`,
        expected: `nonoptional`,
        input: e.value,
        inst: t,
      }),
    e
  );
}
var ks = createLazyInit(`$ZodCatch`, (e, t) => {
    (lazyInitB.init(e, t),
      z(e._zod, `optin`, () => t.innerType._zod.optin),
      z(e._zod, `optout`, () => t.innerType._zod.optout),
      z(e._zod, `values`, () => t.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        let runResult = t.innerType._zod.run(e, n);
        return runResult instanceof Promise
          ? runResult.then(
              (r) => (
                (e.value = r.value),
                r.issues.length &&
                  ((e.value = t.catchValue({
                    ...e,
                    error: {
                      issues: r.issues.map((e) => ra(e, n, Ti())),
                    },
                    input: e.value,
                  })),
                  (e.issues = [])),
                e
              ),
            )
          : ((e.value = runResult.value),
            runResult.issues.length &&
              ((e.value = t.catchValue({
                ...e,
                error: {
                  issues: runResult.issues.map((e) => ra(e, n, Ti())),
                },
                input: e.value,
              })),
              (e.issues = [])),
            e);
      }));
  }),
  As = createLazyInit(`$ZodPipe`, (e, t) => {
    (lazyInitB.init(e, t),
      z(e._zod, `values`, () => t.in._zod.values),
      z(e._zod, `optin`, () => t.in._zod.optin),
      z(e._zod, `optout`, () => t.out._zod.optout),
      z(e._zod, `propValues`, () => t.in._zod.propValues),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) {
          let r = t.out._zod.run(e, n);
          return r instanceof Promise
            ? r.then((e) => js(e, t.in, n))
            : js(r, t.in, n);
        }
        let runResult = t.in._zod.run(e, n);
        return runResult instanceof Promise
          ? runResult.then((e) => js(e, t.out, n))
          : js(runResult, t.out, n);
      }));
  });
function js(e, t, n) {
  return e.issues.length
    ? ((e.aborted = !0), e)
    : t._zod.run(
        {
          value: e.value,
          issues: e.issues,
        },
        n,
      );
}
var Ms = createLazyInit(`$ZodReadonly`, (e, t) => {
  (lazyInitB.init(e, t),
    z(e._zod, `propValues`, () => t.innerType._zod.propValues),
    z(e._zod, `values`, () => t.innerType._zod.values),
    z(e._zod, `optin`, () => t.innerType?._zod?.optin),
    z(e._zod, `optout`, () => t.innerType?._zod?.optout),
    (e._zod.parse = (e, n) => {
      if (n.direction === `backward`) return t.innerType._zod.run(e, n);
      let runResult = t.innerType._zod.run(e, n);
      return runResult instanceof Promise ? runResult.then(Ns) : Ns(runResult);
    }));
});
function Ns(e) {
  return ((e.value = Object.freeze(e.value)), e);
}
var Ps = createLazyInit(`$ZodLazy`, (schema, t) => {
    (lazyInitB.init(schema, t),
      z(schema._zod, `innerType`, () => t.getter()),
      z(schema._zod, `pattern`, () => schema._zod.innerType?._zod?.pattern),
      z(
        schema._zod,
        `propValues`,
        () => schema._zod.innerType?._zod?.propValues,
      ),
      z(
        schema._zod,
        `optin`,
        () => schema._zod.innerType?._zod?.optin ?? void 0,
      ),
      z(
        schema._zod,
        `optout`,
        () => schema._zod.innerType?._zod?.optout ?? void 0,
      ),
      (schema._zod.parse = (t, n) => schema._zod.innerType._zod.run(t, n)));
  }),
  Fs = createLazyInit(`$ZodCustom`, (e, t) => {
    (lazyInitA.init(e, t),
      lazyInitB.init(e, t),
      (e._zod.parse = (e, t) => e),
      (e._zod.check = (n) => {
        let r = n.value,
          fnResult = t.fn(r);
        if (fnResult instanceof Promise)
          return fnResult.then((t) => Is(t, n, r, e));
        Is(fnResult, n, r, e);
      }));
  });
function Is(e, t, n, r) {
  if (!e) {
    let e = {
      code: `custom`,
      input: n,
      inst: r,
      path: [...(r._zod.def.path ?? [])],
      continue: !r._zod.def.abort,
    };
    (r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(aa(e)));
  }
}
var Ls,
  Rs = class {
    constructor() {
      ((this._map = new WeakMap()), (this._idmap = new Map()));
    }
    add(e, ...t) {
      let n = t[0];
      if ((this._map.set(e, n), n && typeof n == `object` && `id` in n)) {
        if (this._idmap.has(n.id))
          throw Error(`ID ${n.id} already exists in the registry`);
        this._idmap.set(n.id, e);
      }
      return this;
    }
    clear() {
      return ((this._map = new WeakMap()), (this._idmap = new Map()), this);
    }
    remove(e) {
      let t = this._map.get(e);
      return (
        t && typeof t == `object` && `id` in t && this._idmap.delete(t.id),
        this._map.delete(e),
        this
      );
    }
    get(e) {
      let t = e._zod.parent;
      if (t) {
        let n = {
          ...(this.get(t) ?? {}),
        };
        delete n.id;
        let r = {
          ...n,
          ...this._map.get(e),
        };
        return Object.keys(r).length ? r : void 0;
      }
      return this._map.get(e);
    }
    has(e) {
      return this._map.has(e);
    }
  };
function zs() {
  return new Rs();
}
(Ls = globalThis).__zod_globalRegistry ?? (Ls.__zod_globalRegistry = zs());
var Bs = globalThis.__zod_globalRegistry;
function Vs(e, t) {
  return new e({
    type: `string`,
    ...B(t),
  });
}
function Hs(e, t) {
  return new e({
    type: `string`,
    format: `email`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function Us(e, t) {
  return new e({
    type: `string`,
    format: `guid`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function Ws(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function Gs(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v4`,
    ...B(t),
  });
}
function Ks(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v6`,
    ...B(t),
  });
}
function qs(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v7`,
    ...B(t),
  });
}
function Js(e, t) {
  return new e({
    type: `string`,
    format: `url`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function Ys(e, t) {
  return new e({
    type: `string`,
    format: `emoji`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function Xs(e, t) {
  return new e({
    type: `string`,
    format: `nanoid`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function Zs(e, t) {
  return new e({
    type: `string`,
    format: `cuid`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function Qs(e, t) {
  return new e({
    type: `string`,
    format: `cuid2`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function $s(e, t) {
  return new e({
    type: `string`,
    format: `ulid`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function ec(e, t) {
  return new e({
    type: `string`,
    format: `xid`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function tc(e, t) {
  return new e({
    type: `string`,
    format: `ksuid`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function nc(e, t) {
  return new e({
    type: `string`,
    format: `ipv4`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function rc(e, t) {
  return new e({
    type: `string`,
    format: `ipv6`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function ic(e, t) {
  return new e({
    type: `string`,
    format: `cidrv4`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function ac(e, t) {
  return new e({
    type: `string`,
    format: `cidrv6`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function oc(e, t) {
  return new e({
    type: `string`,
    format: `base64`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function sc(e, t) {
  return new e({
    type: `string`,
    format: `base64url`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function cc(e, t) {
  return new e({
    type: `string`,
    format: `e164`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function lc(e, t) {
  return new e({
    type: `string`,
    format: `jwt`,
    check: `string_format`,
    abort: !1,
    ...B(t),
  });
}
function uc(e, t) {
  return new e({
    type: `string`,
    format: `datetime`,
    check: `string_format`,
    offset: !1,
    local: !1,
    precision: null,
    ...B(t),
  });
}
function dc(e, t) {
  return new e({
    type: `string`,
    format: `date`,
    check: `string_format`,
    ...B(t),
  });
}
function fc(e, t) {
  return new e({
    type: `string`,
    format: `time`,
    check: `string_format`,
    precision: null,
    ...B(t),
  });
}
function pc(e, t) {
  return new e({
    type: `string`,
    format: `duration`,
    check: `string_format`,
    ...B(t),
  });
}
function mc(e, t) {
  return new e({
    type: `number`,
    checks: [],
    ...B(t),
  });
}
function hc(e, t) {
  return new e({
    type: `number`,
    coerce: !0,
    checks: [],
    ...B(t),
  });
}
function gc(e, t) {
  return new e({
    type: `number`,
    check: `number_format`,
    abort: !1,
    format: `safeint`,
    ...B(t),
  });
}
function _c(e, t) {
  return new e({
    type: `boolean`,
    ...B(t),
  });
}
function vc(e, t) {
  return new e({
    type: `bigint`,
    ...B(t),
  });
}
function yc(e, t) {
  return new e({
    type: `null`,
    ...B(t),
  });
}
function bc(e) {
  return new e({
    type: `unknown`,
  });
}
function xc(e, t) {
  return new e({
    type: `never`,
    ...B(t),
  });
}
function Sc(e, t) {
  return new io({
    check: `less_than`,
    ...B(t),
    value: e,
    inclusive: !1,
  });
}
function Cc(e, t) {
  return new io({
    check: `less_than`,
    ...B(t),
    value: e,
    inclusive: !0,
  });
}
function wc(e, t) {
  return new ao({
    check: `greater_than`,
    ...B(t),
    value: e,
    inclusive: !1,
  });
}
function Tc(e, t) {
  return new ao({
    check: `greater_than`,
    ...B(t),
    value: e,
    inclusive: !0,
  });
}
function Ec(e, t) {
  return new oo({
    check: `multiple_of`,
    ...B(t),
    value: e,
  });
}
function Dc(e, t) {
  return new co({
    check: `max_length`,
    ...B(t),
    maximum: e,
  });
}
function Oc(e, t) {
  return new lo({
    check: `min_length`,
    ...B(t),
    minimum: e,
  });
}
function kc(e, t) {
  return new uo({
    check: `length_equals`,
    ...B(t),
    length: e,
  });
}
function Ac(e, t) {
  return new po({
    check: `string_format`,
    format: `regex`,
    ...B(t),
    pattern: e,
  });
}
function jc(e) {
  return new mo({
    check: `string_format`,
    format: `lowercase`,
    ...B(e),
  });
}
function Mc(e) {
  return new ho({
    check: `string_format`,
    format: `uppercase`,
    ...B(e),
  });
}
function Nc(e, t) {
  return new go({
    check: `string_format`,
    format: `includes`,
    ...B(t),
    includes: e,
  });
}
function Pc(e, t) {
  return new _o({
    check: `string_format`,
    format: `starts_with`,
    ...B(t),
    prefix: e,
  });
}
function Fc(e, t) {
  return new vo({
    check: `string_format`,
    format: `ends_with`,
    ...B(t),
    suffix: e,
  });
}
function Ic(e) {
  return new yo({
    check: `overwrite`,
    tx: e,
  });
}
function Lc(e) {
  return Ic((t) => t.normalize(e));
}
function Rc() {
  return Ic((e) => e.trim());
}
function zc() {
  return Ic((e) => e.toLowerCase());
}
function Bc() {
  return Ic((e) => e.toUpperCase());
}
function Vc() {
  return Ic((e) => Ii(e));
}
function Hc(e, t, n) {
  return new e({
    type: `array`,
    element: t,
    ...B(n),
  });
}
function Uc(e, t, n) {
  let r = B(n);
  return (
    (r.abort ??= !0),
    new e({
      type: `custom`,
      check: `custom`,
      fn: t,
      ...r,
    })
  );
}
function Wc(e, t, n) {
  return new e({
    type: `custom`,
    check: `custom`,
    fn: t,
    ...B(n),
  });
}
function Gc(e) {
  let t = Kc(
    (n) => (
      (n.addIssue = (e) => {
        if (typeof e == `string`) n.issues.push(aa(e, n.value, t._zod.def));
        else {
          let r = e;
          (r.fatal && (r.continue = !1),
            (r.code ??= `custom`),
            (r.input ??= n.value),
            (r.inst ??= t),
            (r.continue ??= !t._zod.def.abort),
            n.issues.push(aa(r)));
        }
      }),
      e(n.value, n)
    ),
  );
  return t;
}
function Kc(e, t) {
  let n = new lazyInitA({
    check: `custom`,
    ...B(t),
  });
  return ((n._zod.check = e), n);
}
var qc = createLazyInit(`ZodISODateTime`, (e, t) => {
  (Po.init(e, t), lazyInitE.init(e, t));
});
function Jc(e) {
  return uc(qc, e);
}
var Yc = createLazyInit(`ZodISODate`, (e, t) => {
  (Fo.init(e, t), lazyInitE.init(e, t));
});
function Xc(e) {
  return dc(Yc, e);
}
var Zc = createLazyInit(`ZodISOTime`, (e, t) => {
  (Io.init(e, t), lazyInitE.init(e, t));
});
function Qc(e) {
  return fc(Zc, e);
}
var $c = createLazyInit(`ZodISODuration`, (e, t) => {
  (Lo.init(e, t), lazyInitE.init(e, t));
});
function el(e) {
  return pc($c, e);
}
var tl = (e, t) => {
  (sa.init(e, t),
    (e.name = `ZodError`),
    Object.defineProperties(e, {
      format: {
        value: (t) => ua(e, t),
      },
      flatten: {
        value: (t) => la(e, t),
      },
      addIssue: {
        value: (t) => {
          (e.issues.push(t), (e.message = JSON.stringify(e.issues, Di, 2)));
        },
      },
      addIssues: {
        value: (t) => {
          (e.issues.push(...t), (e.message = JSON.stringify(e.issues, Di, 2)));
        },
      },
      isEmpty: {
        get() {
          return e.issues.length === 0;
        },
      },
    }));
};
createLazyInit(`ZodError`, tl);
var W = createLazyInit(`ZodError`, tl, {
    Parent: Error,
  }),
  nl = da(W),
  rl = fa(W),
  il = pa(W),
  al = ha(W),
  ol = _a(W),
  sl = va(W),
  cl = ya(W),
  ll = ba(W),
  ul = xa(W),
  dl = Sa(W),
  fl = Ca(W),
  pl = wa(W),
  lazyInitD = createLazyInit(
    `ZodType`,
    (exports, t) => (
      lazyInitB.init(exports, t),
      (exports.def = t),
      (exports.type = t.type),
      Object.defineProperty(exports, `_def`, {
        value: t,
      }),
      (exports.check = (...n) =>
        exports.clone(
          Pi(t, {
            checks: [
              ...(t.checks ?? []),
              ...n.map((e) =>
                typeof e == `function`
                  ? {
                      _zod: {
                        check: e,
                        def: {
                          check: `custom`,
                        },
                        onattach: [],
                      },
                    }
                  : e,
              ),
            ],
          }),
        )),
      (exports.clone = (t, n) => Wi(exports, t, n)),
      (exports.brand = () => exports),
      (exports.register = (t, n) => (t.add(exports, n), exports)),
      (exports.parse = (t, n) =>
        nl(exports, t, n, {
          callee: exports.parse,
        })),
      (exports.safeParse = (t, n) => il(exports, t, n)),
      (exports.parseAsync = async (t, n) =>
        rl(exports, t, n, {
          callee: exports.parseAsync,
        })),
      (exports.safeParseAsync = async (t, n) => al(exports, t, n)),
      (exports.spa = exports.safeParseAsync),
      (exports.encode = (t, n) => ol(exports, t, n)),
      (exports.decode = (t, n) => sl(exports, t, n)),
      (exports.encodeAsync = async (t, n) => cl(exports, t, n)),
      (exports.decodeAsync = async (t, n) => ll(exports, t, n)),
      (exports.safeEncode = (t, n) => ul(exports, t, n)),
      (exports.safeDecode = (t, n) => dl(exports, t, n)),
      (exports.safeEncodeAsync = async (t, n) => fl(exports, t, n)),
      (exports.safeDecodeAsync = async (t, n) => pl(exports, t, n)),
      (exports.refine = (t, n) => exports.check(Mu(t, n))),
      (exports.superRefine = (t) => exports.check(Nu(t))),
      (exports.overwrite = (t) => exports.check(Ic(t))),
      (exports.optional = () => pu(exports)),
      (exports.nullable = () => hu(exports)),
      (exports.nullish = () => pu(hu(exports))),
      (exports.nonoptional = (t) => xu(exports, t)),
      (exports.array = () => Y(exports)),
      (exports.or = (t) => Ql([exports, t])),
      (exports.and = (t) => nu(exports, t)),
      (exports.transform = (t) => Tu(exports, du(t))),
      (exports.default = (t) => _u(exports, t)),
      (exports.prefault = (t) => yu(exports, t)),
      (exports.catch = (t) => Cu(exports, t)),
      (exports.pipe = (t) => Tu(exports, t)),
      (exports.readonly = () => Du(exports)),
      (exports.describe = (t) => {
        let n = exports.clone();
        return (
          Bs.add(n, {
            description: t,
          }),
          n
        );
      }),
      Object.defineProperty(exports, `description`, {
        get() {
          return Bs.get(exports)?.description;
        },
        configurable: !0,
      }),
      (exports.meta = (...t) => {
        if (t.length === 0) return Bs.get(exports);
        let n = exports.clone();
        return (Bs.add(n, t[0]), n);
      }),
      (exports.isOptional = () => exports.safeParse(void 0).success),
      (exports.isNullable = () => exports.safeParse(null).success),
      exports
    ),
  ),
  ml = createLazyInit(`_ZodString`, (stringSchema, t) => {
    (So.init(stringSchema, t), lazyInitD.init(stringSchema, t));
    let n = stringSchema._zod.bag;
    ((stringSchema.format = n.format ?? null),
      (stringSchema.minLength = n.minimum ?? null),
      (stringSchema.maxLength = n.maximum ?? null),
      (stringSchema.regex = (...t) => stringSchema.check(Ac(...t))),
      (stringSchema.includes = (...t) => stringSchema.check(Nc(...t))),
      (stringSchema.startsWith = (...t) => stringSchema.check(Pc(...t))),
      (stringSchema.endsWith = (...t) => stringSchema.check(Fc(...t))),
      (stringSchema.min = (...t) => stringSchema.check(Oc(...t))),
      (stringSchema.max = (...t) => stringSchema.check(Dc(...t))),
      (stringSchema.length = (...t) => stringSchema.check(kc(...t))),
      (stringSchema.nonempty = (...t) => stringSchema.check(Oc(1, ...t))),
      (stringSchema.lowercase = (t) => stringSchema.check(jc(t))),
      (stringSchema.uppercase = (t) => stringSchema.check(Mc(t))),
      (stringSchema.trim = () => stringSchema.check(Rc())),
      (stringSchema.normalize = (...t) => stringSchema.check(Lc(...t))),
      (stringSchema.toLowerCase = () => stringSchema.check(zc())),
      (stringSchema.toUpperCase = () => stringSchema.check(Bc())),
      (stringSchema.slugify = () => stringSchema.check(Vc())));
  }),
  hl = createLazyInit(`ZodString`, (stringFormatSchema, t) => {
    (So.init(stringFormatSchema, t),
      ml.init(stringFormatSchema, t),
      (stringFormatSchema.email = (t) => stringFormatSchema.check(Hs(gl, t))),
      (stringFormatSchema.url = (t) => stringFormatSchema.check(Js(yl, t))),
      (stringFormatSchema.jwt = (t) => stringFormatSchema.check(lc(Pl, t))),
      (stringFormatSchema.emoji = (t) => stringFormatSchema.check(Ys(bl, t))),
      (stringFormatSchema.guid = (t) => stringFormatSchema.check(Us(_l, t))),
      (stringFormatSchema.uuid = (t) => stringFormatSchema.check(Ws(vl, t))),
      (stringFormatSchema.uuidv4 = (t) => stringFormatSchema.check(Gs(vl, t))),
      (stringFormatSchema.uuidv6 = (t) => stringFormatSchema.check(Ks(vl, t))),
      (stringFormatSchema.uuidv7 = (t) => stringFormatSchema.check(qs(vl, t))),
      (stringFormatSchema.nanoid = (t) => stringFormatSchema.check(Xs(xl, t))),
      (stringFormatSchema.guid = (t) => stringFormatSchema.check(Us(_l, t))),
      (stringFormatSchema.cuid = (t) => stringFormatSchema.check(Zs(Sl, t))),
      (stringFormatSchema.cuid2 = (t) => stringFormatSchema.check(Qs(Cl, t))),
      (stringFormatSchema.ulid = (t) => stringFormatSchema.check($s(wl, t))),
      (stringFormatSchema.base64 = (t) => stringFormatSchema.check(oc(jl, t))),
      (stringFormatSchema.base64url = (t) =>
        stringFormatSchema.check(sc(Ml, t))),
      (stringFormatSchema.xid = (t) => stringFormatSchema.check(ec(Tl, t))),
      (stringFormatSchema.ksuid = (t) => stringFormatSchema.check(tc(El, t))),
      (stringFormatSchema.ipv4 = (t) => stringFormatSchema.check(nc(Dl, t))),
      (stringFormatSchema.ipv6 = (t) => stringFormatSchema.check(rc(Ol, t))),
      (stringFormatSchema.cidrv4 = (t) => stringFormatSchema.check(ic(kl, t))),
      (stringFormatSchema.cidrv6 = (t) => stringFormatSchema.check(ac(Al, t))),
      (stringFormatSchema.e164 = (t) => stringFormatSchema.check(cc(Nl, t))),
      (stringFormatSchema.datetime = (t) => stringFormatSchema.check(Jc(t))),
      (stringFormatSchema.date = (t) => stringFormatSchema.check(Xc(t))),
      (stringFormatSchema.time = (t) => stringFormatSchema.check(Qc(t))),
      (stringFormatSchema.duration = (t) => stringFormatSchema.check(el(t))));
  });
function K(e) {
  return Vs(hl, e);
}
var lazyInitE = createLazyInit(`ZodStringFormat`, (e, t) => {
    (lazyInitC.init(e, t), ml.init(e, t));
  }),
  gl = createLazyInit(`ZodEmail`, (e, t) => {
    (To.init(e, t), lazyInitE.init(e, t));
  }),
  _l = createLazyInit(`ZodGUID`, (e, t) => {
    (Co.init(e, t), lazyInitE.init(e, t));
  }),
  vl = createLazyInit(`ZodUUID`, (e, t) => {
    (wo.init(e, t), lazyInitE.init(e, t));
  }),
  yl = createLazyInit(`ZodURL`, (e, t) => {
    (Eo.init(e, t), lazyInitE.init(e, t));
  }),
  bl = createLazyInit(`ZodEmoji`, (e, t) => {
    (Do.init(e, t), lazyInitE.init(e, t));
  }),
  xl = createLazyInit(`ZodNanoID`, (e, t) => {
    (Oo.init(e, t), lazyInitE.init(e, t));
  }),
  Sl = createLazyInit(`ZodCUID`, (e, t) => {
    (ko.init(e, t), lazyInitE.init(e, t));
  }),
  Cl = createLazyInit(`ZodCUID2`, (e, t) => {
    (Ao.init(e, t), lazyInitE.init(e, t));
  }),
  wl = createLazyInit(`ZodULID`, (e, t) => {
    (jo.init(e, t), lazyInitE.init(e, t));
  }),
  Tl = createLazyInit(`ZodXID`, (e, t) => {
    (Mo.init(e, t), lazyInitE.init(e, t));
  }),
  El = createLazyInit(`ZodKSUID`, (e, t) => {
    (No.init(e, t), lazyInitE.init(e, t));
  }),
  Dl = createLazyInit(`ZodIPv4`, (e, t) => {
    (Ro.init(e, t), lazyInitE.init(e, t));
  }),
  Ol = createLazyInit(`ZodIPv6`, (e, t) => {
    (zo.init(e, t), lazyInitE.init(e, t));
  }),
  kl = createLazyInit(`ZodCIDRv4`, (e, t) => {
    (Bo.init(e, t), lazyInitE.init(e, t));
  }),
  Al = createLazyInit(`ZodCIDRv6`, (e, t) => {
    (Vo.init(e, t), lazyInitE.init(e, t));
  }),
  jl = createLazyInit(`ZodBase64`, (e, t) => {
    (Uo.init(e, t), lazyInitE.init(e, t));
  }),
  Ml = createLazyInit(`ZodBase64URL`, (e, t) => {
    (Go.init(e, t), lazyInitE.init(e, t));
  }),
  Nl = createLazyInit(`ZodE164`, (e, t) => {
    (Ko.init(e, t), lazyInitE.init(e, t));
  }),
  Pl = createLazyInit(`ZodJWT`, (e, t) => {
    (Jo.init(e, t), lazyInitE.init(e, t));
  }),
  Fl = createLazyInit(`ZodNumber`, (numberSchema, t) => {
    (Yo.init(numberSchema, t),
      lazyInitD.init(numberSchema, t),
      (numberSchema.gt = (t, n) => numberSchema.check(wc(t, n))),
      (numberSchema.gte = (t, n) => numberSchema.check(Tc(t, n))),
      (numberSchema.min = (t, n) => numberSchema.check(Tc(t, n))),
      (numberSchema.lt = (t, n) => numberSchema.check(Sc(t, n))),
      (numberSchema.lte = (t, n) => numberSchema.check(Cc(t, n))),
      (numberSchema.max = (t, n) => numberSchema.check(Cc(t, n))),
      (numberSchema.int = (t) => numberSchema.check(Ll(t))),
      (numberSchema.safe = (t) => numberSchema.check(Ll(t))),
      (numberSchema.positive = (t) => numberSchema.check(wc(0, t))),
      (numberSchema.nonnegative = (t) => numberSchema.check(Tc(0, t))),
      (numberSchema.negative = (t) => numberSchema.check(Sc(0, t))),
      (numberSchema.nonpositive = (t) => numberSchema.check(Cc(0, t))),
      (numberSchema.multipleOf = (t, n) => numberSchema.check(Ec(t, n))),
      (numberSchema.step = (t, n) => numberSchema.check(Ec(t, n))),
      (numberSchema.finite = () => numberSchema));
    let jsonSchemaNumberConstraints = numberSchema._zod.bag;
    ((numberSchema.minValue =
      Math.max(
        jsonSchemaNumberConstraints.minimum ?? -1 / 0,
        jsonSchemaNumberConstraints.exclusiveMinimum ?? -1 / 0,
      ) ?? null),
      (numberSchema.maxValue =
        Math.min(
          jsonSchemaNumberConstraints.maximum ?? 1 / 0,
          jsonSchemaNumberConstraints.exclusiveMaximum ?? 1 / 0,
        ) ?? null),
      (numberSchema.isInt =
        (jsonSchemaNumberConstraints.format ?? ``).includes(`int`) ||
        Number.isSafeInteger(jsonSchemaNumberConstraints.multipleOf ?? 0.5)),
      (numberSchema.isFinite = !0),
      (numberSchema.format = jsonSchemaNumberConstraints.format ?? null));
  });
function J(e) {
  return mc(Fl, e);
}
var Il = createLazyInit(`ZodNumberFormat`, (e, t) => {
  (Xo.init(e, t), Fl.init(e, t));
});
function Ll(e) {
  return gc(Il, e);
}
var Rl = createLazyInit(`ZodBoolean`, (e, t) => {
  (Zo.init(e, t), lazyInitD.init(e, t));
});
function zl(e) {
  return _c(Rl, e);
}
var Bl = createLazyInit(`ZodBigInt`, (bigintSchema, t) => {
  (Qo.init(bigintSchema, t),
    lazyInitD.init(bigintSchema, t),
    (bigintSchema.gte = (t, n) => bigintSchema.check(Tc(t, n))),
    (bigintSchema.min = (t, n) => bigintSchema.check(Tc(t, n))),
    (bigintSchema.gt = (t, n) => bigintSchema.check(wc(t, n))),
    (bigintSchema.gte = (t, n) => bigintSchema.check(Tc(t, n))),
    (bigintSchema.min = (t, n) => bigintSchema.check(Tc(t, n))),
    (bigintSchema.lt = (t, n) => bigintSchema.check(Sc(t, n))),
    (bigintSchema.lte = (t, n) => bigintSchema.check(Cc(t, n))),
    (bigintSchema.max = (t, n) => bigintSchema.check(Cc(t, n))),
    (bigintSchema.positive = (t) => bigintSchema.check(wc(BigInt(0), t))),
    (bigintSchema.negative = (t) => bigintSchema.check(Sc(BigInt(0), t))),
    (bigintSchema.nonpositive = (t) => bigintSchema.check(Cc(BigInt(0), t))),
    (bigintSchema.nonnegative = (t) => bigintSchema.check(Tc(BigInt(0), t))),
    (bigintSchema.multipleOf = (t, n) => bigintSchema.check(Ec(t, n))));
  let n = bigintSchema._zod.bag;
  ((bigintSchema.minValue = n.minimum ?? null),
    (bigintSchema.maxValue = n.maximum ?? null),
    (bigintSchema.format = n.format ?? null));
});
function Vl(e) {
  return vc(Bl, e);
}
var Hl = createLazyInit(`ZodNull`, (e, t) => {
  ($o.init(e, t), lazyInitD.init(e, t));
});
function Ul(e) {
  return yc(Hl, e);
}
var Wl = createLazyInit(`ZodUnknown`, (e, t) => {
  (es.init(e, t), lazyInitD.init(e, t));
});
function Gl() {
  return bc(Wl);
}
var Kl = createLazyInit(`ZodNever`, (e, t) => {
  (ts.init(e, t), lazyInitD.init(e, t));
});
function ql(e) {
  return xc(Kl, e);
}
var Jl = createLazyInit(`ZodArray`, (arraySchema, t) => {
  (rs.init(arraySchema, t),
    lazyInitD.init(arraySchema, t),
    (arraySchema.element = t.element),
    (arraySchema.min = (t, n) => arraySchema.check(Oc(t, n))),
    (arraySchema.nonempty = (t) => arraySchema.check(Oc(1, t))),
    (arraySchema.max = (t, n) => arraySchema.check(Dc(t, n))),
    (arraySchema.length = (t, n) => arraySchema.check(kc(t, n))),
    (arraySchema.unwrap = () => arraySchema.element));
});
function Y(e, t) {
  return Hc(Jl, e, t);
}
var Yl = createLazyInit(`ZodObject`, (objectSchema, t) => {
  (cs.init(objectSchema, t),
    lazyInitD.init(objectSchema, t),
    z(objectSchema, `shape`, () => t.shape),
    (objectSchema.keyof = () => Z(Object.keys(objectSchema._zod.def.shape))),
    (objectSchema.catchall = (t) =>
      objectSchema.clone({
        ...objectSchema._zod.def,
        catchall: t,
      })),
    (objectSchema.passthrough = () =>
      objectSchema.clone({
        ...objectSchema._zod.def,
        catchall: Gl(),
      })),
    (objectSchema.loose = () =>
      objectSchema.clone({
        ...objectSchema._zod.def,
        catchall: Gl(),
      })),
    (objectSchema.strict = () =>
      objectSchema.clone({
        ...objectSchema._zod.def,
        catchall: ql(),
      })),
    (objectSchema.strip = () =>
      objectSchema.clone({
        ...objectSchema._zod.def,
        catchall: void 0,
      })),
    (objectSchema.extend = (t) => Yi(objectSchema, t)),
    (objectSchema.safeExtend = (t) => Xi(objectSchema, t)),
    (objectSchema.merge = (t) => Zi(objectSchema, t)),
    (objectSchema.pick = (t) => qi(objectSchema, t)),
    (objectSchema.omit = (t) => Ji(objectSchema, t)),
    (objectSchema.partial = (...t) => Qi(fu, objectSchema, t[0])),
    (objectSchema.required = (...t) => $i(bu, objectSchema, t[0])));
});
function X(e, t) {
  return new Yl({
    type: `object`,
    shape: e ?? {},
    ...B(t),
  });
}
function Xl(e, t) {
  return new Yl({
    type: `object`,
    shape: e,
    catchall: ql(),
    ...B(t),
  });
}
var Zl = createLazyInit(`ZodUnion`, (e, t) => {
  (us.init(e, t), lazyInitD.init(e, t), (e.options = t.options));
});
function Ql(e, t) {
  return new Zl({
    type: `union`,
    options: e,
    ...B(t),
  });
}
var $l = createLazyInit(`ZodDiscriminatedUnion`, (e, t) => {
  (Zl.init(e, t), ds.init(e, t));
});
function eu(e, t, n) {
  return new $l({
    type: `union`,
    options: t,
    discriminator: e,
    ...B(n),
  });
}
var tu = createLazyInit(`ZodIntersection`, (e, t) => {
  (fs.init(e, t), lazyInitD.init(e, t));
});
function nu(e, t) {
  return new tu({
    type: `intersection`,
    left: e,
    right: t,
  });
}
var ru = createLazyInit(`ZodTuple`, (e, t) => {
  (hs.init(e, t),
    lazyInitD.init(e, t),
    (e.rest = (t) =>
      e.clone({
        ...e._zod.def,
        rest: t,
      })));
});
function iu(e, t, n) {
  let r = t instanceof lazyInitB;
  return new ru({
    type: `tuple`,
    items: e,
    rest: r ? t : null,
    ...B(r ? n : t),
  });
}
var au = createLazyInit(`ZodRecord`, (e, t) => {
  (_s.init(e, t),
    lazyInitD.init(e, t),
    (e.keyType = t.keyType),
    (e.valueType = t.valueType));
});
function ou(e, t, n) {
  return new au({
    type: `record`,
    keyType: e,
    valueType: t,
    ...B(n),
  });
}
var su = createLazyInit(`ZodEnum`, (enumSchema, t) => {
  (vs.init(enumSchema, t),
    lazyInitD.init(enumSchema, t),
    (enumSchema.enum = t.entries),
    (enumSchema.options = Object.values(t.entries)));
  let n = new Set(Object.keys(t.entries));
  ((enumSchema.extract = (e, r) => {
    let i = {};
    for (let r of e)
      if (n.has(r)) i[r] = t.entries[r];
      else throw Error(`Key ${r} not found in enum`);
    return new su({
      ...t,
      checks: [],
      ...B(r),
      entries: i,
    });
  }),
    (enumSchema.exclude = (e, r) => {
      let i = {
        ...t.entries,
      };
      for (let t of e)
        if (n.has(t)) delete i[t];
        else throw Error(`Key ${t} not found in enum`);
      return new su({
        ...t,
        checks: [],
        ...B(r),
        entries: i,
      });
    }));
});
function Z(e, t) {
  return new su({
    type: `enum`,
    entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
    ...B(t),
  });
}
var cu = createLazyInit(`ZodLiteral`, (e, t) => {
  (ys.init(e, t),
    lazyInitD.init(e, t),
    (e.values = new Set(t.values)),
    Object.defineProperty(e, `value`, {
      get() {
        if (t.values.length > 1)
          throw Error(
            "This schema contains multiple valid literal values. Use `.values` instead.",
          );
        return t.values[0];
      },
    }));
});
function lu(e, t) {
  return new cu({
    type: `literal`,
    values: Array.isArray(e) ? e : [e],
    ...B(t),
  });
}
var uu = createLazyInit(`ZodTransform`, (e, t) => {
  (bs.init(e, t),
    lazyInitD.init(e, t),
    (e._zod.parse = (n, r) => {
      if (r.direction === `backward`) throw new Ci(e.constructor.name);
      n.addIssue = (r) => {
        if (typeof r == `string`) n.issues.push(aa(r, n.value, t));
        else {
          let t = r;
          (t.fatal && (t.continue = !1),
            (t.code ??= `custom`),
            (t.input ??= n.value),
            (t.inst ??= e),
            n.issues.push(aa(t)));
        }
      };
      let transformResult = t.transform(n.value, n);
      return transformResult instanceof Promise
        ? transformResult.then((e) => ((n.value = e), n))
        : ((n.value = transformResult), n);
    }));
});
function du(e) {
  return new uu({
    type: `transform`,
    transform: e,
  });
}
var fu = createLazyInit(`ZodOptional`, (e, t) => {
  (Ss.init(e, t),
    lazyInitD.init(e, t),
    (e.unwrap = () => e._zod.def.innerType));
});
function pu(e) {
  return new fu({
    type: `optional`,
    innerType: e,
  });
}
var mu = createLazyInit(`ZodNullable`, (e, t) => {
  (Cs.init(e, t),
    lazyInitD.init(e, t),
    (e.unwrap = () => e._zod.def.innerType));
});
function hu(e) {
  return new mu({
    type: `nullable`,
    innerType: e,
  });
}
var gu = createLazyInit(`ZodDefault`, (defaultSchemaWrapper, t) => {
  (ws.init(defaultSchemaWrapper, t),
    lazyInitD.init(defaultSchemaWrapper, t),
    (defaultSchemaWrapper.unwrap = () =>
      defaultSchemaWrapper._zod.def.innerType),
    (defaultSchemaWrapper.removeDefault = defaultSchemaWrapper.unwrap));
});
function _u(e, require) {
  return new gu({
    type: `default`,
    innerType: e,
    get defaultValue() {
      return typeof require == `function` ? require() : Vi(require);
    },
  });
}
var vu = createLazyInit(`ZodPrefault`, (e, t) => {
  (Es.init(e, t),
    lazyInitD.init(e, t),
    (e.unwrap = () => e._zod.def.innerType));
});
function yu(e, require) {
  return new vu({
    type: `prefault`,
    innerType: e,
    get defaultValue() {
      return typeof require == `function` ? require() : Vi(require);
    },
  });
}
var bu = createLazyInit(`ZodNonOptional`, (e, t) => {
  (Ds.init(e, t),
    lazyInitD.init(e, t),
    (e.unwrap = () => e._zod.def.innerType));
});
function xu(e, t) {
  return new bu({
    type: `nonoptional`,
    innerType: e,
    ...B(t),
  });
}
var Su = createLazyInit(`ZodCatch`, (catchSchemaWrapper, t) => {
  (ks.init(catchSchemaWrapper, t),
    lazyInitD.init(catchSchemaWrapper, t),
    (catchSchemaWrapper.unwrap = () => catchSchemaWrapper._zod.def.innerType),
    (catchSchemaWrapper.removeCatch = catchSchemaWrapper.unwrap));
});
function Cu(e, t) {
  return new Su({
    type: `catch`,
    innerType: e,
    catchValue: typeof t == `function` ? t : () => t,
  });
}
var wu = createLazyInit(`ZodPipe`, (e, t) => {
  (As.init(e, t), lazyInitD.init(e, t), (e.in = t.in), (e.out = t.out));
});
function Tu(e, t) {
  return new wu({
    type: `pipe`,
    in: e,
    out: t,
  });
}
var Eu = createLazyInit(`ZodReadonly`, (e, t) => {
  (Ms.init(e, t),
    lazyInitD.init(e, t),
    (e.unwrap = () => e._zod.def.innerType));
});
function Du(e) {
  return new Eu({
    type: `readonly`,
    innerType: e,
  });
}
var Ou = createLazyInit(`ZodLazy`, (e, t) => {
  (Ps.init(e, t), lazyInitD.init(e, t), (e.unwrap = () => e._zod.def.getter()));
});
function ku(e) {
  return new Ou({
    type: `lazy`,
    getter: e,
  });
}
var Au = createLazyInit(`ZodCustom`, (e, t) => {
  (Fs.init(e, t), lazyInitD.init(e, t));
});
function ju(e, t) {
  return Uc(Au, e ?? (() => !0), t);
}
function Mu(e, t = {}) {
  return Wc(Au, e, t);
}
function Nu(e) {
  return Gc(e);
}
function Pu(
  e,
  t = {
    error: `Input not instance of ${e.name}`,
  },
) {
  let n = new Au({
    type: `custom`,
    check: `custom`,
    fn: (t) => t instanceof e,
    abort: !0,
    ...B(t),
  });
  return ((n._zod.bag.Class = e), n);
}
function Fu(e) {
  let t = ku(() => Ql([K(e), J(), zl(), Ul(), Y(t), ou(K(), t)]));
  return t;
}
function Iu(e, t) {
  return Tu(du(e), t);
}
var Lu = Z([`pending`, `accepted`, `dismissed`]),
  Ru = eu(`type`, [
    X({
      type: lu(`new-thread`),
    }),
    X({
      type: lu(`continue-thread`),
      threadId: K().min(1),
    }),
  ]),
  zu = X({
    id: K().min(1),
    title: K(),
    description: K(),
    prompt: K(),
    threadAction: Ru.optional().default({
      type: `new-thread`,
    }),
    appIds: Y(K()),
    status: Lu,
    createdAtMs: J(),
    updatedAtMs: J(),
  });
X({
  projectRoot: K().default(``),
  generatedAtMs: J().nullable(),
  currentSuggestionIds: Y(K()),
  suggestions: Y(zu),
});
var Bu = 300 * 6e4,
  Vu = 1440 * 6e4;
function Hu(e) {
  return e === `plus` ? Vu : Bu;
}
var Uu = [`plus`, `pro`, `business`, `team`, `self_serve_business_usage_based`];
function Wu({ authMethod: e, email: t, plan: n }) {
  return e === `apikey`
    ? !0
    : e === `chatgpt`
      ? Gu({
          email: t,
          plan: n,
        })
      : !1;
}
function Gu({ email: e, plan: t }) {
  return Ku(e) || Uu.some((e) => e === t);
}
function Ku(e) {
  return e?.toLowerCase().endsWith(`@openai.com`) === !0;
}
var qu = `That thread already has an active heartbeat.`,
  Ju = `Automation does not exist in the app and could not be updated. It may have been deleted manually by the user.`,
  Yu = Z([`ACTIVE`, `PAUSED`, `DELETED`]),
  Xu = Z([`cron`, `heartbeat`]),
  Zu = Z([`worktree`, `local`]),
  Qu = Z([`none`, `minimal`, `low`, `medium`, `high`, `xhigh`]);
X({
  version: J().optional(),
  id: K(),
  kind: Xu.optional(),
  name: K(),
  prompt: K(),
  status: Yu,
  rrule: K().optional(),
  execution_environment: Zu.optional(),
  local_environment_config_path: K().optional(),
  model: K().optional(),
  reasoning_effort: Qu.optional(),
  cwds: Y(K()).optional(),
  target_thread_id: K().optional(),
  created_at: J(),
  updated_at: J(),
});
var $u = `worktree`,
  ed = `gpt-5.4`,
  td = `gpt-5.3-codex`;
function nd(e) {
  return e.kind === `heartbeat`;
}
function rd(e) {
  return e === `worktree` || e === `local` ? e : $u;
}
function id(e, t) {
  return t == null ? null : (e.find((e) => e.model === t) ?? null);
}
function ad(e, t) {
  return id(e, t)?.supportedReasoningEfforts ?? [];
}
function od({ model: e, reasoningEffort: t }) {
  let n = e?.supportedReasoningEfforts ?? [];
  return t != null && n.some((e) => e.reasoningEffort === t)
    ? t
    : (e?.defaultReasoningEffort ?? n[0]?.reasoningEffort ?? null);
}
function sd(e) {
  return (
    e.find((e) => e.model === `gpt-5.4`) ??
    e.find((e) => e.isDefault) ??
    e[0] ??
    null
  );
}
function cd({ automation: e, models: t }) {
  let n = id(t, e.model);
  if (n != null)
    return {
      model: n.model,
      reasoningEffort: od({
        model: n,
        reasoningEffort: e.reasoningEffort,
      }),
    };
  if (e.model == null) {
    let n = id(t, td);
    if (n != null)
      return {
        model: n.model,
        reasoningEffort: od({
          model: n,
          reasoningEffort: e.reasoningEffort ?? `medium`,
        }),
      };
  }
  let r = sd(t);
  return r == null
    ? {
        model: e.model ?? `gpt-5.3-codex`,
        reasoningEffort: e.reasoningEffort ?? `medium`,
      }
    : {
        model: r.model,
        reasoningEffort: od({
          model: r,
          reasoningEffort: null,
        }),
      };
}
var ld = `0.121.0`,
  ud = `codex-app-server-version-unsupported:`,
  dd = `0.0.0`,
  fd =
    /^(?<major>0|[1-9]\d*)\.(?<minor>0|[1-9]\d*)\.(?<patch>0|[1-9]\d*)(?:-(?<prerelease>[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;
function pd(e) {
  if (!e?.startsWith(`codex-app-server-version-restart-available:`))
    return null;
  let [t, n] = e.slice(43).split(`:`, 2);
  return !t || !n
    ? null
    : {
        currentVersion: t,
        installedVersion: n,
      };
}
function md(e) {
  return e === dd ? !0 : hd(e, ld) >= 0;
}
function hd(e, t) {
  let leftVersion = gd(e),
    rightVersion = gd(t);
  if (leftVersion == null || rightVersion == null) return 0;
  if (leftVersion.major !== rightVersion.major)
    return leftVersion.major - rightVersion.major;
  if (leftVersion.minor !== rightVersion.minor)
    return leftVersion.minor - rightVersion.minor;
  if (leftVersion.patch !== rightVersion.patch)
    return leftVersion.patch - rightVersion.patch;
  let i = leftVersion.prerelease,
    a = rightVersion.prerelease;
  if (i.length === 0 && a.length === 0) return 0;
  if (i.length === 0) return 1;
  if (a.length === 0) return -1;
  let o = Math.max(i.length, a.length);
  for (let e = 0; e < o; e += 1) {
    let t = i[e],
      n = a[e];
    if (t == null) return -1;
    if (n == null) return 1;
    if (t !== n)
      return typeof t == `number` && typeof n == `number`
        ? t - n
        : typeof t == `number`
          ? -1
          : typeof n == `number`
            ? 1
            : t.localeCompare(n);
  }
  return 0;
}
function gd(e) {
  let versionMatch = fd.exec(e);
  return versionMatch?.groups == null
    ? null
    : {
        major: Number(versionMatch.groups.major),
        minor: Number(versionMatch.groups.minor),
        patch: Number(versionMatch.groups.patch),
        prerelease:
          versionMatch.groups.prerelease
            ?.split(`.`)
            .map((e) => (/^(0|[1-9]\d*)$/.test(e) ? Number(e) : e)) ?? [],
      };
}
var _d = `5`,
  vd = 1e4,
  yd = 8,
  bd =
    /^(?<major>0|[1-9]\d*)\.(?<minor>0|[1-9]\d*)\.(?<patch>0|[1-9]\d*)(?<suffix>(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)$/;
function xd(e) {
  return `${e.major}.${e.minor}.${e.patch}`;
}
function Sd(e) {
  let versionMeta = wd(e),
    n = Td(versionMeta.version);
  return {
    isPreRelease: n !== versionMeta.version.minor,
    version: `${xd({
      major: versionMeta.version.major,
      minor: n,
      patch: versionMeta.version.patch,
    })}${versionMeta.suffix}`,
  };
}
function Cd(e) {
  let t;
  try {
    t = wd(e).version;
  } catch {
    return null;
  }
  if (!Ed(t)) return null;
  let monthDayParts = Od(String(t.minor));
  if (monthDayParts == null) return null;
  let r = String(t.patch),
    i = Number(r.slice(0, -4)),
    a = r.slice(-4),
    o = Number(a.slice(0, 2)),
    s = Number(a.slice(2));
  return !Number.isInteger(i) ||
    !Number.isInteger(o) ||
    !Number.isInteger(s) ||
    i < 1 ||
    o > 23 ||
    s > 59
    ? null
    : new Date(
        Date.UTC(
          2e3 + t.major,
          monthDayParts.month - 1,
          monthDayParts.day + i - 1,
          o + yd,
          s,
        ),
      );
}
function wd(e) {
  let regexMatch = bd.exec(e);
  if (regexMatch?.groups == null) throw Error(`Invalid semantic version: ${e}`);
  return {
    suffix: regexMatch.groups.suffix,
    version: {
      major: Number(regexMatch.groups.major),
      minor: Number(regexMatch.groups.minor),
      patch: Number(regexMatch.groups.patch),
    },
  };
}
function Td(versionParts) {
  let versionText = String(versionParts.minor);
  if (
    Dd(versionParts.major, versionText) ||
    versionParts.patch < vd ||
    !versionText.startsWith(_d)
  )
    return versionParts.minor;
  let n = versionText.slice(1);
  return Dd(versionParts.major, n) ? Number(n) : versionParts.minor;
}
function Ed(e) {
  return e.patch >= vd && Dd(e.major, String(e.minor));
}
function Dd(e, t) {
  let monthDayParts = Od(t);
  if (monthDayParts == null) return !1;
  let r = 2e3 + e,
    i = new Date(Date.UTC(r, monthDayParts.month, 0)).getUTCDate();
  return monthDayParts.day <= i;
}
function Od(e) {
  if (!/^[0-9]{3,4}$/.test(e)) return null;
  let t = e.length === 3 ? e.slice(0, 1) : e.slice(0, 2),
    n = e.length === 3 ? e.slice(1) : e.slice(2),
    r = Number(t),
    i = Number(n);
  return r < 1 || r > 12 || i < 1 || i > 31
    ? null
    : {
        day: i,
        month: r,
      };
}
var releaseChannelLabels = {
    Dev: `dev`,
    Agent: `agent`,
    Nightly: `nightly`,
    InternalAlpha: `internal-alpha`,
    PublicBeta: `public-beta`,
    Prod: `prod`,
  },
  releaseChannelsCsv = Object.values(releaseChannelLabels),
  jd = [
    releaseChannelLabels.Dev,
    releaseChannelLabels.Agent,
    releaseChannelLabels.Nightly,
    releaseChannelLabels.InternalAlpha,
  ],
  Md = {
    ...releaseChannelLabels,
    values: releaseChannelsCsv,
    help: releaseChannelsCsv.join(`, `),
    isValid(e) {
      return releaseChannelsCsv.includes(e);
    },
    parse(e) {
      let t = e?.trim();
      return t && Md.isValid(t) ? t : null;
    },
    isInternal(e) {
      return jd.includes(e);
    },
  },
  Nd = /^[A-Za-z]:[\\/]/,
  Pd = /^\/[A-Za-z]:[\\/]/,
  Fd = /^\\\\[^\\]+\\[^\\]+/,
  Id = /^\/\/[^/]+\/[^/]+/;
function Ld(e) {
  return e.replace(/\\/g, `/`);
}
function Rd(e) {
  let t = e.match(/^\\\\\?\\UNC\\(.*)$/i),
    n = t == null ? e : `\\\\${t[1]}`,
    r = Ld(n.match(/^\\\\\?\\([a-zA-Z]:[\\/].*)$/)?.[1] ?? n).toLowerCase(),
    i = r.match(/^\/\/(?:wsl\$|wsl\.localhost)\/[^/]+(?:\/(.*))?$/);
  if (i) {
    let e = i[1] ?? ``;
    return e.length > 0 ? `/${e}` : `/`;
  }
  let a = r.match(/^\/?([a-z]):(?:\/(.*))?$/);
  if (a) {
    let [, e, t] = a;
    return t != null && t.length > 0 ? `/mnt/${e}/${t}` : `/mnt/${e}`;
  }
  return r;
}
function zd(e) {
  return Nd.test(e);
}
function Bd(e) {
  return Fd.test(e) || Id.test(e);
}
function Vd(e) {
  return (e.startsWith(`/`) && !e.startsWith(`//`)) || zd(e) || Bd(e);
}
function Hd(e) {
  return zd(e) && !e.startsWith(`/`) ? `/${e}` : e;
}
function Ud(e) {
  return Pd.test(e) ? e.slice(1) : e;
}
var Wd = /\.html?$/i,
  Gd = new Set([`localhost`, `127.0.0.1`, `[::1]`, `::1`]);
function Kd(e) {
  return Wd.test(e);
}
function qd(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return !1;
  }
  return t.protocol === `file:`
    ? Jd(t)
    : t.protocol !== `http:` && t.protocol !== `https:`
      ? !1
      : Gd.has(t.hostname.toLowerCase());
}
function Jd(e) {
  let t = e.hostname.toLowerCase();
  if (t.length > 0 && t !== `localhost`) return !1;
  let n = Yd(e.pathname);
  return zd(n) ? !0 : !Bd(n);
}
function Yd(e) {
  return Ud(Ld(e).replace(/^\/{3,}/, `//`));
}
function Xd(e) {
  return e.trim().length < 6;
}
var Zd = `codex-renderer-window:`,
  Qd = {
    BROWSER_COMMENT_POPUP: `browserCommentPopup`,
  };
function $d(e) {
  switch (e.windowId) {
    case Qd.BROWSER_COMMENT_POPUP:
      return `${Zd}${e.windowId}:${encodeURIComponent(e.conversationId)}`;
  }
}
var ef = {
    CHANGED: `inbox-items-changed`,
  },
  tf = {
    DIFF: `diff`,
    BROWSER: `browser`,
  };
function nf(e, t) {
  return {
    ...e,
    origin: t,
  };
}
function rf(e) {
  let t = e.origin;
  return t === tf.DIFF || t === tf.BROWSER ? t : null;
}
function af(e) {
  let {
    localBrowserContext: t,
    localBrowserAttachedImages: n,
    localBrowserCommentMetadata: r,
    localBrowserScreenshot: i,
    localDiffHunk: a,
    origin: o,
    position: locationInfo,
    ...c
  } = e;
  return {
    ...c,
    position: {
      line: locationInfo.start_line ?? locationInfo.line,
      path: locationInfo.path,
      side: locationInfo.start_side ?? locationInfo.side,
    },
  };
}
var of = {
    NEW_TAB_PAGE: `new-tab-page`,
    WEB: `web`,
  },
  sf = {
    "thread-stream-state-changed": 6,
    "thread-read-state-changed": 1,
    "thread-archived": 2,
    "thread-unarchived": 1,
    "thread-follower-start-turn": 1,
    "thread-follower-compact-thread": 1,
    "thread-follower-steer-turn": 1,
    "thread-follower-interrupt-turn": 1,
    "thread-follower-set-model-and-reasoning": 1,
    "thread-follower-set-collaboration-mode": 1,
    "thread-follower-edit-last-user-turn": 1,
    "thread-follower-command-approval-decision": 1,
    "thread-follower-file-approval-decision": 1,
    "thread-follower-permissions-request-approval-response": 1,
    "thread-follower-submit-user-input": 1,
    "thread-follower-submit-mcp-server-elicitation-response": 1,
    "thread-follower-set-queued-follow-ups-state": 1,
    "thread-queued-followups-changed": 1,
  };
function cf(e) {
  let t = sf[e];
  return t === void 0 ? 0 : t;
}
function lf(e) {
  return e;
}
function uf(e) {
  return e;
}
function df(e) {
  let t = e.anchor.title.trim();
  if (t.length > 0) return `browser:${t}`;
  try {
    let t = new URL(e.anchor.pageUrl);
    return `browser:${`${t.hostname}${t.pathname === `/` ? `` : t.pathname}`}`;
  } catch {
    return `browser:${e.anchor.pageUrl}`;
  }
}
function ff(e, t) {
  return pf({
    anchor: e.anchor,
    attachedImages: e.attachedImages,
    body: e.body,
    line: t,
    markerViewportPoint: e.markerViewportPoint,
    screenshot: e.screenshot,
    screenshotCommentId: e.id,
    viewportSize: e.viewportSize,
  });
}
function pf({
  anchor: elementContext,
  attachedImages: t,
  body: n,
  line: r,
  markerViewportPoint: i,
  screenshot: a,
  screenshotCommentId: o,
  viewportSize: s,
}) {
  return nf(
    {
      type: `comment`,
      content: [
        {
          content_type: `text`,
          text: n,
        },
      ],
      position: {
        side: `right`,
        path: df({
          anchor: elementContext,
        }),
        line: r,
      },
      localBrowserContext: {
        pageUrl: elementContext.pageUrl,
        framePath: elementContext.framePath,
        frameUrl: elementContext.frameUrl,
        targetDescription: elementContext.title,
        targetRole: elementContext.role,
        targetName: elementContext.name,
        targetSelector: elementContext.selector,
        targetPath: elementContext.elementPath,
        nearbyText: elementContext.nearbyText,
      },
      localBrowserCommentMetadata: {
        kind: elementContext.kind,
        ...(i == null
          ? {}
          : {
              markerViewportPoint: i,
            }),
        ...(s == null
          ? {}
          : {
              viewportSize: s,
            }),
      },
      ...(t == null
        ? {}
        : {
            localBrowserAttachedImages: t,
          }),
      ...(a == null || o == null
        ? {}
        : {
            localBrowserScreenshot: {
              ...a,
              commentId: o,
            },
          }),
    },
    tf.BROWSER,
  );
}
function mf() {
  let e = () => {},
    t = () => {};
  return {
    promise: new Promise((n, r) => {
      ((e = n), (t = r));
    }),
    resolve: e,
    reject: t,
  };
}
var hf = {
  openCommandMenu: `CmdOrCtrl+Shift+P`,
  openCommandMenuAlt: `CmdOrCtrl+K`,
  searchChats: `CmdOrCtrl+G`,
  searchFiles: `CmdOrCtrl+P`,
  newWindow: `CmdOrCtrl+Shift+N`,
  findInThread: `CmdOrCtrl+F`,
  settings: `CmdOrCtrl+,`,
  newThread: `CmdOrCtrl+N`,
  quickChat: `CmdOrCtrl+Alt+N`,
  newThreadAlt: `CmdOrCtrl+Shift+O`,
  openFolder: `CmdOrCtrl+O`,
  copyConversationPath: `CmdOrCtrl+Alt+Shift+C`,
  toggleThreadPin: `CmdOrCtrl+Alt+P`,
  renameThread: `Command+Control+R`,
  archiveThread: `CmdOrCtrl+Shift+A`,
  copyWorkingDirectory: `CmdOrCtrl+Shift+C`,
  copySessionId: `CmdOrCtrl+Alt+C`,
  copyDeeplink: `CmdOrCtrl+Alt+L`,
  toggleSidebar: `CmdOrCtrl+B`,
  toggleTerminal: `CmdOrCtrl+J`,
  toggleFileTreePanel: `Command+Shift+E`,
  toggleBrowserPanel: `CmdOrCtrl+Shift+B`,
  toggleDiffPanel: `CmdOrCtrl+Alt+B`,
  toggleTraceRecording: `CmdOrCtrl+Shift+S`,
  dictation: `Ctrl+M`,
  navigateBack: `CmdOrCtrl+[`,
  navigateForward: `CmdOrCtrl+]`,
  previousThread: `CmdOrCtrl+Shift+[`,
  nextThread: `CmdOrCtrl+Shift+]`,
  thread1: `CmdOrCtrl+1`,
  thread2: `CmdOrCtrl+2`,
  thread3: `CmdOrCtrl+3`,
  thread4: `CmdOrCtrl+4`,
  thread5: `CmdOrCtrl+5`,
  thread6: `CmdOrCtrl+6`,
  thread7: `CmdOrCtrl+7`,
  thread8: `CmdOrCtrl+8`,
  thread9: `CmdOrCtrl+9`,
};
function gf(e) {
  return e ? `Command+F` : `Ctrl+F`;
}
var _f = {
    file: `file-menu`,
    edit: `edit-menu`,
    view: `view-menu`,
    window: `window-menu`,
    help: `help-menu`,
  },
  vf = `features.`;
function yf(e) {
  return e.startsWith(vf) ? e : `${vf}${e}`;
}
function bf(e) {
  return e.startsWith(vf) ? e.slice(9) : e;
}
function xf(e, t) {
  return !t || Object.keys(t).length === 0
    ? e
    : {
        ...e,
        config: {
          ...Cf(t),
          ...e.config,
        },
      };
}
function Sf(e, t) {
  if (!e || typeof e != `object`) return;
  if (t !== `win32`) return e;
  let n = Object.entries(e).filter(
    ([e, t]) =>
      typeof t == `boolean` &&
      e !== `unified_exec` &&
      e !== `features.unified_exec`,
  );
  return Object.fromEntries(n);
}
function Cf(e) {
  let t = {};
  for (let [n, r] of Object.entries(e)) {
    let e = yf(n);
    t[e] = r;
  }
  return t;
}
function wf(e) {
  return e;
}
function Tf(e) {
  return e;
}
var extensionSettingKeys = {
    NUX_2025_09_15: `viewed2025-09-15-nux`,
    NUX_2025_09_15_FULL_CHATGPT_AUTH_VIEWED: `viewed2025-09-15-full-chatgpt-auth-nux`,
    NUX_2025_09_15_APIKEY_AUTH_VIEWED: `viewed2025-09-15-apikey-auth-nux`,
    WINDOWS_WSL_REMINDER_DISMISSED_AT: `windows-wsl-reminder-dismissed-date`,
    SHOW_COPILOT_LOGIN_FIRST: `show-copilot-login-first`,
    USE_COPILOT_AUTH_IF_AVAILABLE: `use-copilot-auth-if-available`,
    COPILOT_DEFAULT_MODEL: `copilot-default-model`,
    NOTIFICATIONS_TURN_MODE: `notifications-turn-mode`,
    NOTIFICATIONS_PERMISSIONS_ENABLED: `notifications-permissions-enabled`,
    NOTIFICATIONS_QUESTIONS_ENABLED: `notifications-questions-enabled`,
    AMBIENT_SUGGESTIONS_ENABLED: `ambient-suggestions-enabled`,
    MAC_MENU_BAR_ENABLED: `mac-menu-bar-enabled`,
    CHRONICLE_CONSENT_ACCEPTED: `chronicle-consent-accepted`,
    CHRONICLE_SETUP_COMPLETION_PENDING: `chronicle-setup-completion-pending`,
    GIT_BRANCH_PREFIX: `git-branch-prefix`,
    GIT_ALWAYS_FORCE_PUSH: `git-always-force-push`,
    GIT_CREATE_PULL_REQUEST_AS_DRAFT: `git-create-pull-request-as-draft`,
    GIT_PULL_REQUEST_MERGE_METHOD: `git-pull-request-merge-method`,
    GIT_SHOW_SIDEBAR_PR_ICONS: `git-show-sidebar-pr-icons`,
    GIT_COMMIT_INSTRUCTIONS: `git-commit-instructions`,
    GIT_PR_INSTRUCTIONS: `git-pr-instructions`,
    WORKTREE_AUTO_CLEANUP_ENABLED: `worktree-auto-cleanup-enabled`,
    WORKTREE_AUTO_CLEANUP_UNPACKAGED_OVERRIDE_ENABLED: `worktree-auto-cleanup-unpackaged-override-enabled`,
    WORKTREE_KEEP_COUNT: `worktree-keep-count`,
    ACTIVE_WORKSPACE_ROOTS: `active-workspace-roots`,
    WORKSPACE_ROOT_OPTIONS: `electron-saved-workspace-roots`,
    WORKSPACE_ROOT_LABELS: `electron-workspace-root-labels`,
    OPEN_IN_TARGET_PREFERENCES: `open-in-target-preferences`,
    PINNED_THREAD_IDS: `pinned-thread-ids`,
    THREAD_WORKSPACE_ROOT_HINTS: `thread-workspace-root-hints`,
    PROJECTLESS_THREAD_IDS: `projectless-thread-ids`,
    SELECTED_REMOTE_HOST_ID: `selected-remote-host-id`,
    REMOTE_PROJECTS: `remote-projects`,
    ACTIVE_REMOTE_PROJECT_ID: `active-remote-project-id`,
    PROJECT_ORDER: `project-order`,
    CONNECTION_GROUP_ORDER: `connection-group-order`,
    REMOTE_CWDS_BY_HOST_AND_WORKSPACE: `remote-cwds-by-host-and-workspace`,
    CODEX_MANAGED_REMOTE_CONNECTIONS: `codex-managed-remote-connections`,
    REMOTE_CONNECTION_AUTO_CONNECT_BY_HOST_ID: `remote-connection-auto-connect-by-host-id`,
    PERSISTED_ATOM_STATE: `persisted-atom-state`,
    QUEUED_FOLLOW_UPS: `queued-follow-ups`,
    PRIMARY_RUNTIME_UPDATE_JITTER_MS: `primary-runtime-update-jitter-ms`,
  },
  Ef = {
    [extensionSettingKeys.GIT_ALWAYS_FORCE_PUSH]: !1,
    [extensionSettingKeys.GIT_CREATE_PULL_REQUEST_AS_DRAFT]: !0,
    [extensionSettingKeys.GIT_PULL_REQUEST_MERGE_METHOD]: `merge`,
    [extensionSettingKeys.GIT_SHOW_SIDEBAR_PR_ICONS]: !1,
    [extensionSettingKeys.GIT_BRANCH_PREFIX]: `codex/`,
    [extensionSettingKeys.GIT_COMMIT_INSTRUCTIONS]: ``,
    [extensionSettingKeys.GIT_PR_INSTRUCTIONS]: ``,
    [extensionSettingKeys.AMBIENT_SUGGESTIONS_ENABLED]: !0,
    [extensionSettingKeys.WORKTREE_AUTO_CLEANUP_ENABLED]: !0,
    [extensionSettingKeys.WORKTREE_KEEP_COUNT]: 15,
  };
function Df(e) {
  return Ef[e];
}
var Of = `remote-control`;
function kf(e) {
  return `remote-ssh-codex-managed:${encodeURIComponent(e)}`;
}
function Af({ sshAlias: e, sshHost: t, sshPort: n, identity: r }) {
  let i = e?.trim();
  if (i) return [i];
  let a = [];
  return (
    r && a.push(`-i`, r),
    n != null && a.push(`-p`, String(n)),
    a.push(t),
    a
  );
}
function jf(e, t) {
  return (e ?? []).filter((e) => Mf(e) && e.source === t);
}
function Mf(e) {
  return e.source === `codex-managed` || e.source === `discovered`;
}
function Nf(e) {
  return e.source === `remote-control`;
}
function Pf(e) {
  return e?.kind === Of;
}
function Ff(e) {
  return e == null ? !1 : e.kind === `ssh` || e.kind === `brix`;
}
function If(e) {
  return Ff(e) || Pf(e);
}
function Lf(sshHostConfig) {
  let t = [
    `ssh`,
    ...Af({
      sshAlias: sshHostConfig.sshAlias,
      sshHost: sshHostConfig.sshHost,
      sshPort: sshHostConfig.sshPort,
      identity: sshHostConfig.identity,
    }),
  ];
  return {
    id: sshHostConfig.hostId,
    display_name: sshHostConfig.displayName,
    kind: `ssh`,
    codex_cli_command: [],
    terminal_command: t,
  };
}
function Rf(hostEnvironmentStatus) {
  return {
    id: hostEnvironmentStatus.hostId,
    display_name: hostEnvironmentStatus.displayName,
    kind: Of,
    codex_cli_command: [],
    terminal_command: [],
    env_id: hostEnvironmentStatus.envId,
    environment_kind: hostEnvironmentStatus.environmentKind,
    online: hostEnvironmentStatus.online,
    busy: hostEnvironmentStatus.busy,
    os: hostEnvironmentStatus.os,
    arch: hostEnvironmentStatus.arch,
    app_server_version: hostEnvironmentStatus.appServerVersion,
    last_seen_at: hostEnvironmentStatus.lastSeenAt,
  };
}
function zf(e) {
  return Nf(e) ? Rf(e) : Lf(e);
}
var Bf = `environment.toml`,
  Vf = `codex.localEnvironmentConfigPath`,
  Hf = `__none__`,
  Uf = `CODEX_SOURCE_TREE_PATH`,
  Wf = `CODEX_WORKTREE_PATH`,
  Gf = X({
    name: K(),
    icon: Z([`tool`, `run`, `debug`, `test`]).nullable().catch(null),
    command: K(),
    platform: Z([`darwin`, `linux`, `win32`]).optional(),
  }),
  Kf = X({
    script: K(),
  }),
  qf = X({
    script: K(),
    darwin: Kf.optional(),
    linux: Kf.optional(),
    win32: Kf.optional(),
  });
X({
  version: J().int().min(1).default(1),
  name: K(),
  setup: qf,
  cleanup: qf.optional(),
  actions: Y(Gf).optional(),
});
var Jf = {
    error: !0,
    "thread/started": !0,
    "thread/name/updated": !0,
    "thread/tokenUsage/updated": !0,
    "turn/started": !0,
    "hook/started": !0,
    "turn/completed": !0,
    "hook/completed": !0,
    "turn/diff/updated": !0,
    "turn/plan/updated": !0,
    "item/started": !0,
    "item/autoApprovalReview/started": !0,
    "item/autoApprovalReview/completed": !0,
    "item/completed": !0,
    "rawResponseItem/completed": !1,
    "item/agentMessage/delta": !0,
    "item/plan/delta": !0,
    "command/exec/outputDelta": !1,
    "item/commandExecution/outputDelta": !0,
    "item/commandExecution/terminalInteraction": !1,
    "item/fileChange/outputDelta": !0,
    "serverRequest/resolved": !0,
    "item/mcpToolCall/progress": !0,
    "mcpServer/oauthLogin/completed": !0,
    "mcpServer/startupStatus/updated": !1,
    "account/updated": !0,
    "account/rateLimits/updated": !0,
    "app/list/updated": !0,
    "fs/changed": !0,
    "item/reasoning/summaryTextDelta": !0,
    "item/reasoning/summaryPartAdded": !0,
    "item/reasoning/textDelta": !0,
    "thread/compacted": !1,
    deprecationNotice: !0,
    configWarning: !0,
    "windows/worldWritableWarning": !1,
    "windowsSandbox/setupCompleted": !0,
    "account/login/completed": !0,
    "model/rerouted": !0,
    authStatusChange: !1,
    loginChatGptComplete: !1,
    sessionConfigured: !0,
    "codex/event/session_configured": !0,
    "codex/event/task_started": !1,
    "codex/event/agent_reasoning": !1,
    "codex/event/agent_message": !1,
    "codex/event/task_complete": !1,
    "codex/event/mcp_tool_call_begin": !1,
    "codex/event/mcp_tool_call_end": !1,
    "codex/event/exec_command_begin": !1,
    "codex/event/exec_command_end": !1,
    "codex/event/exec_command_output_delta": !1,
    "codex/event/exec_approval_request": !1,
    "codex/event/apply_patch_approval_request": !1,
    "codex/event/background_event": !1,
    "codex/event/turn_diff": !1,
    "codex/event/get_history_entry_response": !1,
    "codex/event/agent_reasoning_delta": !1,
    "codex/event/agent_reasoning_section_break": !1,
    "codex/event/agent_message_delta": !1,
    "codex/event/stream_error": !1,
    "codex/event/error": !1,
    "codex/event/turn_aborted": !1,
    "codex/event/plan_delta": !1,
    "codex/event/plan_update": !1,
    "codex/event/patch_apply_begin": !1,
    "codex/event/patch_apply_end": !1,
    "codex/event/item_started": !1,
    "codex/event/item_completed": !1,
    "codex/event/user_message": !1,
    "codex/event/agent_reasoning_raw_content": !1,
    "codex/event/agent_reasoning_raw_content_delta": !1,
    "codex/event/web_search_begin": !1,
    "codex/event/web_search_end": !1,
    "codex/event/mcp_list_tools_response": !1,
    "codex/event/list_skills_response": !1,
    "codex/event/list_remote_skills_response": !1,
    "codex/event/remote_skill_downloaded": !1,
    "codex/event/list_custom_prompts_response": !1,
    "codex/event/raw_response_item": !1,
    "codex/event/agent_message_content_delta": !1,
    "codex/event/reasoning_content_delta": !1,
    "codex/event/reasoning_raw_content_delta": !1,
    "codex/event/warning": !1,
    "codex/event/undo_started": !1,
    "codex/event/undo_completed": !1,
    "codex/event/shutdown_complete": !1,
    "codex/event/entered_review_mode": !1,
    "codex/event/exited_review_mode": !1,
    "codex/event/view_image_tool_call": !1,
    "codex/event/mcp_startup_update": !1,
    "codex/event/mcp_startup_complete": !1,
    "codex/event/remote_task_created": !1,
    "codex/event/thread_rolled_back": !1,
    "codex/event/thread_name_updated": !1,
    "codex/event/collab_agent_spawn_begin": !0,
    "codex/event/collab_agent_spawn_end": !0,
    "codex/event/collab_agent_interaction_begin": !0,
    "codex/event/collab_agent_interaction_end": !0,
    "codex/event/collab_resume_begin": !0,
    "codex/event/collab_resume_end": !0,
    "codex/event/collab_waiting_begin": !0,
    "codex/event/collab_waiting_end": !0,
    "codex/event/collab_close_begin": !0,
    "codex/event/collab_close_end": !0,
    "codex/event/elicitation_request": !1,
    "codex/event/dynamic_tool_call_request": !1,
    "codex/event/request_user_input": !1,
    "codex/event/terminal_interaction": !1,
    "codex/event/token_count": !1,
    "codex/event/deprecation_notice": !1,
    "externalAgentConfig/import/completed": !1,
    "fuzzyFileSearch/sessionUpdated": !0,
    "fuzzyFileSearch/sessionCompleted": !0,
    "thread/archived": !0,
    "thread/closed": !1,
    "thread/unarchived": !0,
    "skills/changed": !0,
    "thread/realtime/started": !0,
    "thread/realtime/itemAdded": !0,
    "thread/realtime/transcript/delta": !0,
    "thread/realtime/transcript/done": !0,
    "thread/realtime/outputAudio/delta": !0,
    "thread/realtime/sdp": !0,
    "thread/realtime/error": !0,
    "thread/realtime/closed": !0,
    "thread/status/changed": !0,
    warning: !1,
  },
  Yf = new Set([`command/exec/outputDelta`, `fs/changed`]);
Object.entries(Jf)
  .filter(([e, t]) => !t && !Yf.has(e))
  .map(([e]) => e);
function Xf(e) {
  return e in Jf;
}
function Zf(e) {
  return Xf(e) ? Jf[e] : !1;
}
function Qf(e) {
  if (e instanceof Error) return e.message;
  if (typeof e == `string`) return e;
  if (typeof e == `object` && e && `message` in e) {
    let t = e.message;
    if (typeof t == `string` && t.length > 0) return t;
  }
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
}
var $f = class {
    minIntervalMs;
    lastMarkedAtMs = -1 / 0;
    constructor(e) {
      this.minIntervalMs = e.minIntervalMs;
    }
    canPass(e = Date.now()) {
      return e - this.lastMarkedAtMs >= this.minIntervalMs;
    }
    mark(e = Date.now()) {
      this.lastMarkedAtMs = e;
    }
    tryPass(e = Date.now()) {
      return this.canPass(e) ? (this.mark(e), !0) : !1;
    }
  },
  ep = `guardian_approval`,
  tp = `approvals_reviewer`,
  $ = `user`,
  np = `guardian_subagent`,
  rp = `read-only`,
  ip = [`read-only`, `auto`, `guardian-approvals`, `full-access`],
  ap = [`custom`, `auto`, `guardian-approvals`, `read-only`],
  op = {
    type: `fullAccess`,
  },
  sp = {
    type: `readOnly`,
    access: op,
    networkAccess: !1,
  };
function cp({ approvalPolicy: e, approvalsReviewer: t, sandboxPolicy: n }) {
  return e == null || n == null
    ? null
    : n.type === `readOnly` && e === `on-request` && fp(n)
      ? `read-only`
      : n.type === `workspaceWrite` && e === `on-request` && pp(n)
        ? t === `guardian_subagent`
          ? `guardian-approvals`
          : `auto`
        : n.type === `dangerFullAccess` && e === `never`
          ? `full-access`
          : `custom`;
}
function lp(e, t) {
  let n = e?.[`features.${t}`];
  if (typeof n == `boolean`) return n;
  let r = e?.features;
  if (typeof r != `object` || !r || Array.isArray(r)) return;
  let i = Object.getOwnPropertyDescriptor(r, t)?.value;
  return typeof i == `boolean` ? i : void 0;
}
var up = {
  "read-only": {
    sandboxMode: `read-only`,
    approvalPolicy: `on-request`,
    approvalsReviewer: $,
  },
  auto: {
    sandboxMode: `workspace-write`,
    approvalPolicy: `on-request`,
    approvalsReviewer: $,
  },
  "guardian-approvals": {
    sandboxMode: `workspace-write`,
    approvalPolicy: `on-request`,
    approvalsReviewer: np,
  },
  "full-access": {
    sandboxMode: `danger-full-access`,
    approvalPolicy: `never`,
    approvalsReviewer: $,
  },
};
function dp(e) {
  switch (e.type) {
    case `dangerFullAccess`:
      return `danger-full-access`;
    case `readOnly`:
      return `read-only`;
    case `workspaceWrite`:
      return `workspace-write`;
    case `externalSandbox`:
      return null;
  }
}
function fp(e) {
  return (
    e.type === `readOnly` &&
    e.access.type === `fullAccess` &&
    e.networkAccess === !1
  );
}
function pp(accessPolicy) {
  return (
    accessPolicy.type === `workspaceWrite` &&
    accessPolicy.readOnlyAccess.type === `fullAccess` &&
    accessPolicy.excludeSlashTmp === !1 &&
    accessPolicy.excludeTmpdirEnvVar === !1 &&
    accessPolicy.networkAccess === !1
  );
}
function mp(e, t) {
  let n = !!t?.approval_policy || !!t?.sandbox_mode,
    r = _p(e),
    i = n ? Sp([], t) : null;
  return i && gp(e, dp(i.sandboxPolicy), i.approvalPolicy, i.approvalsReviewer)
    ? [...r, `custom`]
    : r;
}
function hp(e) {
  for (let t of ap) if (e.includes(t)) return t;
  return rp;
}
function gp(e, t, n, r) {
  if (e == null) return !0;
  let i = e.allowedSandboxModes;
  if (i != null && t != null && !i.includes(t)) return !1;
  let a = e.allowedApprovalPolicies;
  if (a != null && n != null && !a.includes(n)) return !1;
  let o = e.allowedApprovalsReviewers;
  return !(o != null && r != null && !o.includes(r));
}
function _p(e) {
  return ip.filter((t) => vp(t, e));
}
function vp(e, t) {
  if (t == null) return !0;
  let { sandboxMode: n, approvalPolicy: r, approvalsReviewer: i } = up[e];
  return gp(t, n, r, i);
}
function yp(e, t, n, r = $) {
  return {
    sandboxPolicy: {
      type: `workspaceWrite`,
      writableRoots: [...e, ...(t?.writable_roots || [])],
      readOnlyAccess: op,
      excludeSlashTmp: t?.exclude_slash_tmp ?? !1,
      excludeTmpdirEnvVar: t?.exclude_tmpdir_env_var ?? !1,
      networkAccess: t?.network_access ?? !1,
    },
    approvalPolicy: n ?? `on-request`,
    approvalsReviewer: r,
  };
}
function bp(e, t = $) {
  return {
    sandboxPolicy: sp,
    approvalPolicy: e ?? `on-request`,
    approvalsReviewer: t,
  };
}
function xp(e, t = $) {
  return {
    sandboxPolicy: {
      type: `dangerFullAccess`,
    },
    approvalPolicy: e ?? `never`,
    approvalsReviewer: t,
  };
}
function Sp(e, sandboxPolicy) {
  let n = wp(sandboxPolicy);
  switch (sandboxPolicy.sandbox_mode) {
    case `danger-full-access`:
      return xp(sandboxPolicy.approval_policy, n);
    case `read-only`:
      return bp(sandboxPolicy.approval_policy, n);
    case `workspace-write`:
      return yp(
        e,
        sandboxPolicy.sandbox_workspace_write,
        sandboxPolicy.approval_policy,
        n,
      );
    case null:
    case void 0:
      return bp(sandboxPolicy.approval_policy, n);
  }
}
function Cp(e, t, sandboxPolicyInput) {
  switch (e) {
    case `read-only`:
      return bp();
    case `full-access`:
      return xp();
    case `auto`:
      return yp(t);
    case `guardian-approvals`:
      return sandboxPolicyInput.sandbox_mode === `read-only` &&
        (sandboxPolicyInput.approval_policy === `on-request` ||
          sandboxPolicyInput.approval_policy == null)
        ? bp(void 0, np)
        : sandboxPolicyInput.sandbox_mode === `workspace-write` &&
            (sandboxPolicyInput.approval_policy === `on-request` ||
              sandboxPolicyInput.approval_policy == null)
          ? yp(t, sandboxPolicyInput.sandbox_workspace_write, void 0, np)
          : yp(t, void 0, void 0, np);
    case `custom`:
      return Sp(t, sandboxPolicyInput);
  }
}
function wp(e) {
  let t = e?.[tp];
  return (t !== `user` && t !== `guardian_subagent`) ||
    (t === `guardian_subagent` && Dp(e) === !1)
    ? $
    : t;
}
function Tp(wireSandboxConfig) {
  return wireSandboxConfig == null
    ? !0
    : (wireSandboxConfig.writable_roots?.length ?? 0) === 0 &&
        (wireSandboxConfig.network_access ?? !1) === !1 &&
        (wireSandboxConfig.exclude_slash_tmp ?? !1) === !1 &&
        (wireSandboxConfig.exclude_tmpdir_env_var ?? !1) === !1;
}
function Ep(e, t = `auto`) {
  let n = e?.sandbox_mode ?? null,
    r = e?.approval_policy ?? null,
    i = e?.sandbox_workspace_write,
    a = n == null && r == null && i == null,
    o = r === `on-request` || r == null,
    s = r === `never` || r == null,
    c = Tp(i);
  return a
    ? t
    : (n === `read-only` || n == null) && o
      ? `read-only`
      : n === `workspace-write` && o && c
        ? t
        : n === `danger-full-access` && s
          ? `full-access`
          : null;
}
function Dp(e) {
  return lp(e, ep);
}
var Op = `codex_vscode_copilot`,
  kp = `Copilot`;
async function Ap(e, t, require, r, i, a, o, s = $, c) {
  let l = {},
    u = await require(),
    d;
  if (u != null) {
    d = Op;
    let { baseUrl: e, secret: t } = u;
    ((l.model_provider = Op),
      (l[`model_providers.${Op}`] = {
        name: kp,
        base_url: e,
        experimental_bearer_token: t,
        wire_api: `responses`,
      }));
  } else d = null;
  if (a) {
    let e = await a();
    if (e) for (let [t, n] of Object.entries(e)) l[t] = n;
  }
  return {
    cwd: r,
    model: e,
    modelProvider: d,
    ...(t === void 0
      ? {}
      : {
          serviceTier: t,
        }),
    approvalsReviewer: s,
    config: l,
    approvalPolicy: i.approvalPolicy,
    sandbox: dp(i.sandboxPolicy),
    personality: o ?? null,
    ephemeral: null,
    mockExperimentalField: null,
    experimentalRawEvents: !1,
    dynamicTools: null,
    persistExtendedHistory: c?.persistExtendedHistory === !0,
  };
}
function jp(e) {
  let trimmedValue = e.trim();
  if (!trimmedValue || /^[a-zA-Z]:[\\/]/.test(trimmedValue)) return null;
  if (trimmedValue.includes(`://`)) {
    let e = Mp(trimmedValue);
    return e.success ? e.value : null;
  }
  let n = Np(trimmedValue);
  return n.success ? n.value : null;
}
function Mp(e) {
  try {
    let t = new URL(e),
      n = t.hostname;
    if (!n)
      return {
        success: !1,
      };
    let r = Pp(t.pathname.replace(/^\/+/, ``).replace(/\.git$/i, ``));
    return r.success
      ? {
          success: !0,
          value: {
            host: n,
            ...r.value,
          },
        }
      : {
          success: !1,
        };
  } catch {
    return {
      success: !1,
    };
  }
}
function Np(e) {
  if (e.includes(`://`))
    return {
      success: !1,
    };
  let t = /^(?:[^@]+@)?([^:]+):(.+)$/.exec(e);
  if (!t)
    return {
      success: !1,
    };
  let n = t[1]?.trim(),
    r = t[2]
      ?.trim()
      .replace(/^\/+/, ``)
      .replace(/\.git$/i, ``);
  if (!n || !r)
    return {
      success: !1,
    };
  let i = Pp(r);
  return i.success
    ? {
        success: !0,
        value: {
          host: n,
          ...i.value,
        },
      }
    : {
        success: !1,
      };
}
function Pp(e) {
  let filteredParts = e.split(`/`).filter((e) => e.length > 0);
  if (filteredParts.length < 2)
    return {
      success: !1,
    };
  let n = filteredParts[filteredParts.length - 1];
  if (!n)
    return {
      success: !1,
    };
  let r = filteredParts.slice(0, -1).join(`/`);
  return r
    ? {
        success: !0,
        value: {
          owner: r,
          repo: n,
        },
      }
    : {
        success: !1,
      };
}
var Fp = `composer-personality`;
function Ip(e) {
  return e === `friendly` || e === `pragmatic`;
}
function Lp(e) {
  return Ip(e) ? e : null;
}
var Rp = `codex-internal-plugins`,
  zp = K()
    .trim()
    .min(1)
    .refine(
      (e) => e !== `.` && e !== `..` && !e.includes(`/`) && !e.includes(`\\`),
      `Expected a single path segment.`,
    ),
  Bp = X({
    sha256: K()
      .trim()
      .regex(/^[a-fA-F0-9]{64}$/),
    url: K().trim().min(1),
    version: zp,
  }),
  Vp = Z([`approved`, `changes_requested`, `merged`, `opened`]),
  Hp = X({
    actorLogin: K().nullable(),
    createdAt: K(),
    event: Vp,
    id: K(),
    type: lu(`event`),
    url: K().nullable(),
  }),
  Up = Z([`comment`, `review`, `review_comment`]),
  Wp = X({
    authorAvatarUrl: K().nullable().optional(),
    authorLogin: K().nullable(),
    body: K(),
    createdAt: K(),
    id: K(),
    url: K().nullable(),
  }),
  Gp = X({
    authorAvatarUrl: K().nullable().optional(),
    authorLogin: K().nullable(),
    body: K(),
    createdAt: K(),
    diffHunk: K().nullable().optional(),
    id: K(),
    inReplyToId: K().nullable().optional(),
    line: J().nullable().optional(),
    path: K().nullable().optional(),
    replies: Y(Wp).optional(),
    reviewThreadId: K().nullable().optional(),
    startLine: J().nullable().optional(),
    type: Up,
    url: K().nullable(),
  }),
  Kp = X({
    authorLogin: K().nullable(),
    authorName: K().nullable(),
    committedDate: K(),
    messageHeadline: K(),
    oid: K(),
    url: K().nullable(),
  });
(X({
  comments: Y(Gp),
  commits: Y(Kp),
}),
  Ql([Hp, Gp]));
var qp = `/hotkey-window`,
  Jp = qp,
  Yp = `${qp}/new-thread`,
  Xp = `${qp}/thread`,
  Zp = `${Xp}/:conversationId`,
  Qp = `${qp}/remote`,
  $p = `${Qp}/:taskId`,
  em = `${qp}/worktree-init-v2`;
`${em}`;
var tm = `/local`,
  nm = `${tm}/:conversationId`,
  rm = `/remote`,
  im = `${rm}/:taskId`,
  am = `/worktree-init-v2`;
(`${am}`, RegExp(`^${Xp}/([^/?#]+)$`));
function om(e) {
  return `${Xp}/${e}`;
}
function sm(e) {
  return e ? Jp : Yp;
}
function cm(e) {
  return `${Qp}/${e}`;
}
function lm(e) {
  return `${em}/${e}`;
}
function um(e) {
  return `${tm}/${e}`;
}
function dm(e) {
  return `${rm}/${e}`;
}
function fm(e) {
  return `${am}/${e}`;
}
function pm(e) {
  return mm(e, qp);
}
function mm(e, t) {
  return e ? e === t || e.startsWith(`${t}/`) : !1;
}
var hm = t((e, module) => {
    function require(e) {
      if (typeof e != `string`)
        throw TypeError(`Path must be a string. Received ` + JSON.stringify(e));
    }
    function r(e, t) {
      for (
        var pathText = ``, r = 0, i = -1, a = 0, o, s = 0;
        s <= e.length;
        ++s
      ) {
        if (s < e.length) o = e.charCodeAt(s);
        else if (o === 47) break;
        else o = 47;
        if (o === 47) {
          if (!(i === s - 1 || a === 1))
            if (i !== s - 1 && a === 2) {
              if (
                pathText.length < 2 ||
                r !== 2 ||
                pathText.charCodeAt(pathText.length - 1) !== 46 ||
                pathText.charCodeAt(pathText.length - 2) !== 46
              ) {
                if (pathText.length > 2) {
                  var c = pathText.lastIndexOf(`/`);
                  if (c !== pathText.length - 1) {
                    (c === -1
                      ? ((pathText = ``), (r = 0))
                      : ((pathText = pathText.slice(0, c)),
                        (r = pathText.length - 1 - pathText.lastIndexOf(`/`))),
                      (i = s),
                      (a = 0));
                    continue;
                  }
                } else if (pathText.length === 2 || pathText.length === 1) {
                  ((pathText = ``), (r = 0), (i = s), (a = 0));
                  continue;
                }
              }
              t &&
                (pathText.length > 0 ? (pathText += `/..`) : (pathText = `..`),
                (r = 2));
            } else
              (pathText.length > 0
                ? (pathText += `/` + e.slice(i + 1, s))
                : (pathText = e.slice(i + 1, s)),
                (r = s - i - 1));
          ((i = s), (a = 0));
        } else o === 46 && a !== -1 ? ++a : (a = -1);
      }
      return pathText;
    }
    function i(e, parsedPath) {
      var n = parsedPath.dir || parsedPath.root,
        r = parsedPath.base || (parsedPath.name || ``) + (parsedPath.ext || ``);
      return n ? (n === parsedPath.root ? n + r : n + e + r) : r;
    }
    var posixPathApi = {
      resolve: function () {
        for (
          var e = ``, t = !1, i, a = arguments.length - 1;
          a >= -1 && !t;
          a--
        ) {
          var o;
          (a >= 0
            ? (o = arguments[a])
            : (i === void 0 && (i = process.cwd()), (o = i)),
            require(o),
            o.length !== 0 &&
              ((e = o + `/` + e), (t = o.charCodeAt(0) === 47)));
        }
        return (
          (e = r(e, !t)),
          t ? (e.length > 0 ? `/` + e : `/`) : e.length > 0 ? e : `.`
        );
      },
      normalize: function (inputPath) {
        if ((require(inputPath), inputPath.length === 0)) return `.`;
        var t = inputPath.charCodeAt(0) === 47,
          i = inputPath.charCodeAt(inputPath.length - 1) === 47;
        return (
          (inputPath = r(inputPath, !t)),
          inputPath.length === 0 && !t && (inputPath = `.`),
          inputPath.length > 0 && i && (inputPath += `/`),
          t ? `/` + inputPath : inputPath
        );
      },
      isAbsolute: function (e) {
        return (require(e), e.length > 0 && e.charCodeAt(0) === 47);
      },
      join: function () {
        if (arguments.length === 0) return `.`;
        for (var e, t = 0; t < arguments.length; ++t) {
          var r = arguments[t];
          (require(r),
            r.length > 0 && (e === void 0 ? (e = r) : (e += `/` + r)));
        }
        return e === void 0 ? `.` : posixPathApi.normalize(e);
      },
      relative: function (leftStr, rightStr) {
        if (
          (require(leftStr),
          require(rightStr),
          leftStr === rightStr ||
            ((leftStr = posixPathApi.resolve(leftStr)),
            (rightStr = posixPathApi.resolve(rightStr)),
            leftStr === rightStr))
        )
          return ``;
        for (
          var r = 1;
          r < leftStr.length && leftStr.charCodeAt(r) === 47;
          ++r
        );
        for (
          var i = leftStr.length, o = i - r, s = 1;
          s < rightStr.length && rightStr.charCodeAt(s) === 47;
          ++s
        );
        for (
          var c = rightStr.length - s, l = o < c ? o : c, u = -1, d = 0;
          d <= l;
          ++d
        ) {
          if (d === l) {
            if (c > l) {
              if (rightStr.charCodeAt(s + d) === 47)
                return rightStr.slice(s + d + 1);
              if (d === 0) return rightStr.slice(s + d);
            } else
              o > l &&
                (leftStr.charCodeAt(r + d) === 47
                  ? (u = d)
                  : d === 0 && (u = 0));
            break;
          }
          var f = leftStr.charCodeAt(r + d);
          if (f !== rightStr.charCodeAt(s + d)) break;
          f === 47 && (u = d);
        }
        var p = ``;
        for (d = r + u + 1; d <= i; ++d)
          (d === i || leftStr.charCodeAt(d) === 47) &&
            (p.length === 0 ? (p += `..`) : (p += `/..`));
        return p.length > 0
          ? p + rightStr.slice(s + u)
          : ((s += u), rightStr.charCodeAt(s) === 47 && ++s, rightStr.slice(s));
      },
      _makeLong: function (e) {
        return e;
      },
      dirname: function (e) {
        if ((require(e), e.length === 0)) return `.`;
        for (
          var t = e.charCodeAt(0),
            r = t === 47,
            i = -1,
            a = !0,
            o = e.length - 1;
          o >= 1;
          --o
        )
          if (((t = e.charCodeAt(o)), t === 47)) {
            if (!a) {
              i = o;
              break;
            }
          } else a = !1;
        return i === -1 ? (r ? `/` : `.`) : r && i === 1 ? `//` : e.slice(0, i);
      },
      basename: function (e, t) {
        if (t !== void 0 && typeof t != `string`)
          throw TypeError(`"ext" argument must be a string`);
        require(e);
        var r = 0,
          i = -1,
          a = !0,
          o;
        if (t !== void 0 && t.length > 0 && t.length <= e.length) {
          if (t.length === e.length && t === e) return ``;
          var s = t.length - 1,
            c = -1;
          for (o = e.length - 1; o >= 0; --o) {
            var l = e.charCodeAt(o);
            if (l === 47) {
              if (!a) {
                r = o + 1;
                break;
              }
            } else
              (c === -1 && ((a = !1), (c = o + 1)),
                s >= 0 &&
                  (l === t.charCodeAt(s)
                    ? --s === -1 && (i = o)
                    : ((s = -1), (i = c))));
          }
          return (
            r === i ? (i = c) : i === -1 && (i = e.length),
            e.slice(r, i)
          );
        } else {
          for (o = e.length - 1; o >= 0; --o)
            if (e.charCodeAt(o) === 47) {
              if (!a) {
                r = o + 1;
                break;
              }
            } else i === -1 && ((a = !1), (i = o + 1));
          return i === -1 ? `` : e.slice(r, i);
        }
      },
      extname: function (e) {
        require(e);
        for (
          var t = -1, r = 0, i = -1, a = !0, o = 0, s = e.length - 1;
          s >= 0;
          --s
        ) {
          var c = e.charCodeAt(s);
          if (c === 47) {
            if (!a) {
              r = s + 1;
              break;
            }
            continue;
          }
          (i === -1 && ((a = !1), (i = s + 1)),
            c === 46
              ? t === -1
                ? (t = s)
                : o !== 1 && (o = 1)
              : t !== -1 && (o = -1));
        }
        return t === -1 ||
          i === -1 ||
          o === 0 ||
          (o === 1 && t === i - 1 && t === r + 1)
          ? ``
          : e.slice(t, i);
      },
      format: function (e) {
        if (typeof e != `object` || !e)
          throw TypeError(
            `The "pathObject" argument must be of type Object. Received type ` +
              typeof e,
          );
        return i(`/`, e);
      },
      parse: function (pathStr) {
        require(pathStr);
        var parsedPath = {
          root: ``,
          dir: ``,
          base: ``,
          ext: ``,
          name: ``,
        };
        if (pathStr.length === 0) return parsedPath;
        var r = pathStr.charCodeAt(0),
          i = r === 47,
          a;
        i ? ((parsedPath.root = `/`), (a = 1)) : (a = 0);
        for (
          var o = -1, s = 0, c = -1, l = !0, u = pathStr.length - 1, d = 0;
          u >= a;
          --u
        ) {
          if (((r = pathStr.charCodeAt(u)), r === 47)) {
            if (!l) {
              s = u + 1;
              break;
            }
            continue;
          }
          (c === -1 && ((l = !1), (c = u + 1)),
            r === 46
              ? o === -1
                ? (o = u)
                : d !== 1 && (d = 1)
              : o !== -1 && (d = -1));
        }
        return (
          o === -1 ||
          c === -1 ||
          d === 0 ||
          (d === 1 && o === c - 1 && o === s + 1)
            ? c !== -1 &&
              (s === 0 && i
                ? (parsedPath.base = parsedPath.name = pathStr.slice(1, c))
                : (parsedPath.base = parsedPath.name = pathStr.slice(s, c)))
            : (s === 0 && i
                ? ((parsedPath.name = pathStr.slice(1, o)),
                  (parsedPath.base = pathStr.slice(1, c)))
                : ((parsedPath.name = pathStr.slice(s, o)),
                  (parsedPath.base = pathStr.slice(s, c))),
              (parsedPath.ext = pathStr.slice(o, c))),
          s > 0
            ? (parsedPath.dir = pathStr.slice(0, s - 1))
            : i && (parsedPath.dir = `/`),
          parsedPath
        );
      },
      sep: `/`,
      delimiter: `:`,
      win32: null,
      posix: null,
    };
    ((posixPathApi.posix = posixPathApi), (module.exports = posixPathApi));
  }),
  normalizedJoinedPath = e(hm()),
  _m = `/.codex`;
function vm(e) {
  let t = e ?? (typeof process < `u` ? {} : void 0);
  return t?.CODEX_HOME && t.CODEX_HOME.length > 0
    ? (0, normalizedJoinedPath.normalize)(t.CODEX_HOME)
    : t?.HOME && t.HOME.length > 0
      ? (0, normalizedJoinedPath.normalize)(
          (0, normalizedJoinedPath.join)(t.HOME, `.codex`),
        )
      : _m;
}
function ym(e) {
  return (0, normalizedJoinedPath.normalize)(
    (0, normalizedJoinedPath.join)(e ?? vm(), `worktrees`),
  );
}
function bm(e, t) {
  if (!e) return !1;
  let n = xm(ym(t));
  return xm(e).includes(n);
}
function xm(e) {
  let normalizedName = (0, normalizedJoinedPath.normalize)(e).replaceAll(
    `\\`,
    `/`,
  );
  return Sm(normalizedName) ? normalizedName.toLowerCase() : normalizedName;
}
function Sm(e) {
  return /^[a-zA-Z]:\//.test(e) || e.startsWith(`//`);
}
var Cm = class {
    windowMs;
    entries = [];
    headIndex = 0;
    rollingSum = 0;
    constructor(e) {
      this.windowMs = e.windowMs;
    }
    record(e, t = Date.now()) {
      (this.entries.push({
        atMs: t,
        value: e,
      }),
        (this.rollingSum += e),
        this.prune(t));
    }
    getSnapshot(e = Date.now()) {
      return (
        this.prune(e),
        {
          count: this.entries.length - this.headIndex,
          sum: this.rollingSum,
        }
      );
    }
    prune(e) {
      let t = e - this.windowMs;
      for (
        ;
        this.headIndex < this.entries.length &&
        this.entries[this.headIndex].atMs < t;
      )
        ((this.rollingSum -= this.entries[this.headIndex].value),
          (this.headIndex += 1));
      this.headIndex !== 0 &&
        (this.headIndex * 2 < this.entries.length ||
          (this.entries.splice(0, this.headIndex), (this.headIndex = 0)));
    }
  },
  wm = `codex-primary-runtime`,
  Tm = 22621,
  optionalRefinedSchema = K()
    .trim()
    .min(1)
    .refine(
      (e) => e !== `.` && e !== `..` && !e.includes(`/`) && !e.includes(`\\`),
      `Expected a single path segment.`,
    ),
  Dm = K()
    .trim()
    .regex(/^[a-fA-F0-9]{64}$/),
  Om = X({
    url: K().trim().min(1),
  }),
  km = X({
    digest: Dm,
    format: K().trim().min(1).optional(),
    hash: lu(`sha256`),
    path: K().trim().min(1).optional(),
    providers: iu([Om]).rest(Om),
    size: J().int().positive().optional(),
  }),
  Am = X({
    bundleFormatVersion: J().int().optional(),
    bundleVersion: K().trim().optional(),
    platforms: ou(K(), km),
    runtimeRootDirectoryName: optionalRefinedSchema.optional(),
  }),
  jm = X({
    baseUrl: K().trim().min(1).optional(),
    latest: Am.optional(),
    "latest-alpha": Am.optional(),
    versions: ou(K(), Am).optional(),
  });
(X({
  runtimes: ou(K(), jm),
}),
  X({
    archiveName: optionalRefinedSchema.optional(),
    archiveSha256: Dm,
    archiveSizeBytes: J().int().positive().optional(),
    archiveUrl: K().trim().min(1),
    bundleFormatVersion: J().int().optional(),
    bundleVersion: K().trim().optional(),
    generatedDependencies: Y(K()).optional(),
    latestManifestFileName: optionalRefinedSchema.optional(),
    latestManifestUrl: K().trim().min(1).optional(),
    nodeVersion: K().trim().min(1).optional(),
    pythonVersion: K().trim().min(1).optional(),
    runtimeRootDirectoryName: optionalRefinedSchema.optional(),
    targetArch: K().trim().min(1).optional(),
    targetPlatform: K().trim().min(1).optional(),
  }));
var Mm = {};
function Nm({ osRelease: e, platform: t }) {
  if (t !== `win32`) return !0;
  let n = Pm(e);
  return n == null || n >= Tm;
}
function Pm(e) {
  let t = e?.match(/^10\.0\.(\d+)/)?.[1];
  return t == null ? null : Number(t);
}
var Fm = `https://6719eaa18601933a26ac21499dcaba2f@o33249.ingest.us.sentry.io/4510999349821440`;
function Im(e) {
  return !1;
}
function Lm(e) {
  return `codex@${e}`;
}
var Rm = `default-service-tier`;
function zm(e) {
  switch (e) {
    case `fast`:
    case `flex`:
      return e;
    default:
      return null;
  }
}
var Bm = {
    bash: `bash`,
    "bash.exe": `bash`,
    cmd: `cmd`,
    "cmd.exe": `cmd`,
    "git-bash.exe": `bash`,
    powershell: `powershell`,
    "powershell.exe": `powershell`,
    pwsh: `powershell`,
    "pwsh.exe": `powershell`,
    sh: `sh`,
    "sh.exe": `sh`,
    zsh: `zsh`,
    "zsh.exe": `zsh`,
  },
  Vm = {
    bash: `bash`,
    cmd: `cmd`,
    powershell: `PowerShell`,
    sh: `sh`,
    zsh: `zsh`,
  },
  Hm = {
    powershell: `PowerShell`,
    commandPrompt: `Command Prompt`,
    gitBash: `Git Bash`,
    wsl: `WSL`,
  },
  Um = [`png`, `jpg`, `jpeg`, `gif`, `webp`],
  Wm = new Set([
    `image/svg+xml`,
    `image/heic`,
    `image/heic-sequence`,
    `image/heif`,
    `image/heif-sequence`,
    `image/bmp`,
    `image/tiff`,
    `image/avif`,
    `image/vnd.microsoft.icon`,
    `image/x-icon`,
    `image/jp2`,
    `image/x-jp2`,
  ]),
  Gm = new Set(Um);
function Km(e) {
  let t = e.lastIndexOf(`.`);
  return t < 0 || t === e.length - 1
    ? !1
    : Gm.has(e.slice(t + 1).toLowerCase());
}
function qm(e) {
  let t = e.type?.toLowerCase() ?? ``;
  return Wm.has(t) ? !1 : t.startsWith(`image/`) ? !0 : Km(e.name ?? ``);
}
var Jm = [],
  Ym = {
    AYU: `ayu`,
    CATPPUCCIN: `catppuccin`,
    CODEX: `codex`,
    DRACULA: `dracula`,
    EVERFOREST: `everforest`,
    GITHUB: `github`,
    GRUVBOX: `gruvbox`,
    LINEAR: `linear`,
    LOBSTER: `lobster`,
    MATERIAL: `material`,
    MATRIX: `matrix`,
    MONOKAI: `monokai`,
    ABSOLUTELY: `absolutely`,
    NIGHT_OWL: `night-owl`,
    NORD: `nord`,
    NOTION: `notion`,
    OSCURANGE: `oscurange`,
    ONE: `one`,
    PROOF: `proof`,
    RAYCAST: `raycast`,
    ROSE_PINE: `rose-pine`,
    SENTRY: `sentry`,
    SOLARIZED: `solarized`,
    TEMPLE: `temple`,
    TOKYO_NIGHT: `tokyo-night`,
    VERCEL: `vercel`,
    VSCODE_PLUS: `vscode-plus`,
  };
function Xm({ root: e, labels: t }) {
  let n = t[e]?.trim();
  if (n) return n;
  let r = e.split(/[/\\]+/).filter(Boolean);
  return r[r.length - 1] ?? e;
}
var Zm = dn(`AppScope`),
  Qm = pn(Zm, (e, { signal: require }) =>
    require(() => window.electronBridge?.getSharedObjectSnapshotValue?.(e), {
      onMount: (t) => {
        a.dispatchMessage(`shared-object-subscribe`, {
          key: e,
        });
        let unsubscribe = a.subscribe(`shared-object-updated`, (n) => {
          if (n.key !== e) return;
          let r = n.value;
          t((e) => ((0, $r.default)(e, r) ? e : r));
        });
        return () => {
          (unsubscribe(),
            a.dispatchMessage(`shared-object-unsubscribe`, {
              key: e,
            }));
        };
      },
    }),
  );
function $m(e, t, n) {
  (a.dispatchMessage(`shared-object-set`, {
    key: t,
    value: n,
  }),
    nh(e, t).set((e) => ((0, $r.default)(e, n) ? e : n)));
}
function eh(e, t, require) {
  let r = nh(e, t).get();
  $m(e, t, typeof require == `function` ? require(r) : require);
}
function th(require, t) {
  return require(require(Qm, t));
}
function nh(e, t) {
  return e.get(Qm, t);
}
function rh(e) {
  let t = (0, Qr.c)(6),
    n = gi(Zm),
    r = hi(Qm, e),
    i;
  t[0] !== e || t[1] !== n
    ? ((i = (t) => {
        eh(n, e, t);
      }),
      (t[0] = e),
      (t[1] = n),
      (t[2] = i))
    : (i = t[2]);
  let a = i,
    o;
  return (
    t[3] !== a || t[4] !== r
      ? ((o = [r, a]), (t[3] = a), (t[4] = r), (t[5] = o))
      : (o = t[5]),
    o
  );
}
function ih(e) {
  let t = (0, Qr.c)(4),
    [n] = rh(`remote_connections`),
    [r] = rh(`remote_control_connections`),
    [i] = rh(`host_config`);
  if (e === i?.id) return i ?? ch;
  let a;
  return (
    t[0] !== e || t[1] !== r || t[2] !== n
      ? ((a = lh(e, [...(n ?? []), ...(r ?? [])])),
        (t[0] = e),
        (t[1] = r),
        (t[2] = n),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
var ah = `local`;
function oh() {
  if (typeof window > `u`) return null;
  let e = new URL(window.location.href).searchParams.get(`hostId`)?.trim();
  return e && e.length > 0 ? e : null;
}
var sh = oh() ?? ah,
  ch = {
    id: sh,
    display_name: `Local`,
    kind: `local`,
  };
function lh(e, t) {
  let n = t?.find((t) => t.hostId === e);
  return n ? zf(n) : ch;
}
var uh = class extends Error {
    constructor(e, t) {
      (super(e), (this.status = t));
    }
  },
  dh = class e {
    static instance = null;
    static getInstance() {
      return ((this.instance ??= new e()), this.instance);
    }
    messageCounter = 0;
    pendingRequests = new Map();
    streamHandlers = new Map();
    constructor() {
      ((this.onFetchResponse = this.onFetchResponse.bind(this)),
        r.getInstance().subscribe(`fetch-response`, (e) => {
          this.onFetchResponse(e);
        }),
        (this.onFetchStreamEvent = this.onFetchStreamEvent.bind(this)),
        (this.onFetchStreamError = this.onFetchStreamError.bind(this)),
        (this.onFetchStreamComplete = this.onFetchStreamComplete.bind(this)),
        r.getInstance().subscribe(`fetch-stream-event`, (e) => {
          this.onFetchStreamEvent(e);
        }),
        r.getInstance().subscribe(`fetch-stream-error`, (e) => {
          this.onFetchStreamError(e);
        }),
        r.getInstance().subscribe(`fetch-stream-complete`, (e) => {
          this.onFetchStreamComplete(e);
        }));
    }
    onFetchResponse(responseMessage) {
      let pendingRequest = this.pendingRequests.get(responseMessage.requestId);
      if (pendingRequest)
        switch (
          (this.pendingRequests.delete(responseMessage.requestId),
          responseMessage.responseType)
        ) {
          case `success`:
            try {
              responseMessage.status >= 200 && responseMessage.status < 300
                ? pendingRequest.resolve({
                    status: responseMessage.status,
                    headers: responseMessage.headers,
                    body: JSON.parse(responseMessage.bodyJsonString),
                  })
                : pendingRequest.reject(
                    new uh(
                      responseMessage.bodyJsonString,
                      responseMessage.status,
                    ),
                  );
            } catch (e) {
              pendingRequest.reject(
                e instanceof Error
                  ? e
                  : Error(
                      typeof e == `string`
                        ? e
                        : (JSON.stringify(e) ?? `Unknown error`),
                    ),
              );
            }
            break;
          case `error`:
            pendingRequest.reject(
              new uh(responseMessage.error, responseMessage.status),
            );
            break;
        }
    }
    onFetchStreamEvent(e) {
      let t = this.streamHandlers.get(e.requestId);
      t && t.onEvent?.(e);
    }
    onFetchStreamError(e) {
      let t = this.streamHandlers.get(e.requestId);
      t && (t.onError?.(e), this.streamHandlers.delete(e.requestId));
    }
    onFetchStreamComplete(e) {
      let t = this.streamHandlers.get(e.requestId);
      t && (t.onComplete?.(e), this.streamHandlers.delete(e.requestId));
    }
    async get(e, t, n) {
      return this.sendRequest(`GET`, e, {
        headers: t,
        signal: n,
      });
    }
    async post(e, t, n, r) {
      return this.sendRequest(`POST`, e, {
        body: t,
        headers: n,
        signal: r,
      });
    }
    async put(e, t, n, r) {
      return this.sendRequest(`PUT`, e, {
        body: t,
        headers: n,
        signal: r,
      });
    }
    stream(e, t, streamHandlers = {}) {
      let i = (++this.messageCounter).toString();
      return (
        this.streamHandlers.set(i, {
          onEvent: streamHandlers.onEvent,
          onError: streamHandlers.onError,
          onComplete: streamHandlers.onComplete,
        }),
        r.getInstance().dispatchMessage(`fetch-stream`, {
          hostId: sh,
          requestId: i,
          url: t,
          method: e,
          headers: streamHandlers.headers,
          body: streamHandlers.body,
        }),
        i
      );
    }
    cancelStream(e) {
      r.getInstance().dispatchMessage(`cancel-fetch-stream`, {
        requestId: e,
      });
    }
    async sendRequest(e, t, n) {
      let i = (++this.messageCounter).toString();
      n?.signal?.addEventListener(`abort`, () => {
        r.getInstance().dispatchMessage(`cancel-fetch`, {
          requestId: i,
        });
      });
      let a = {
        hostId: sh,
        requestId: i,
        method: e,
        url: t,
        headers: n?.headers,
        body: n?.body,
      };
      return new Promise((e, t) => {
        (this.pendingRequests.set(i, {
          resolve: e,
          reject: t,
        }),
          r.getInstance().dispatchMessage(`fetch`, a));
      });
    }
  },
  fh = React.createContext(void 0),
  ph = (e) => {
    let t = React.useContext(fh);
    if (e) return e;
    if (!t)
      throw Error(`No QueryClient set, use QueryClientProvider to set one`);
    return t;
  },
  mh = ({ client: e, children: t }) => (
    React.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e],
    ),
    (0, ei.jsx)(fh.Provider, {
      value: e,
      children: t,
    })
  ),
  hh = React.createContext(!1),
  gh = () => React.useContext(hh);
hh.Provider;
function _h() {
  let e = !1;
  return {
    clearReset: () => {
      e = !1;
    },
    reset: () => {
      e = !0;
    },
    isReset: () => e,
  };
}
var vh = React.createContext(_h()),
  yh = () => React.useContext(vh),
  bh = (queryOptions, t) => {
    (queryOptions.suspense ||
      queryOptions.throwOnError ||
      queryOptions.experimental_prefetchInRender) &&
      (t.isReset() || (queryOptions.retryOnMount = !1));
  },
  xh = (e) => {
    React.useEffect(() => {
      e.clearReset();
    }, [e]);
  },
  Sh = ({
    result: queryResult,
    errorResetBoundary: t,
    throwOnError: n,
    query: r,
    suspense: i,
  }) =>
    queryResult.isError &&
    !t.isReset() &&
    !queryResult.isFetching &&
    r &&
    ((i && queryResult.data === void 0) || Xe(n, [queryResult.error, r])),
  Ch = (defaultedOptions) => {
    if (defaultedOptions.suspense) {
      let t = 1e3,
        n = (e) => (e === `static` ? e : Math.max(e ?? t, t)),
        r = defaultedOptions.staleTime;
      ((defaultedOptions.staleTime =
        typeof r == `function` ? (...e) => n(r(...e)) : n(r)),
        typeof defaultedOptions.gcTime == `number` &&
          (defaultedOptions.gcTime = Math.max(defaultedOptions.gcTime, t)));
    }
  },
  wh = (e, t) => e.isLoading && e.isFetching && !t,
  Th = (e, t) => e?.suspense && t.isPending,
  Eh = (e, t, n) =>
    t.fetchOptimistic(e).catch(() => {
      n.clearReset();
    });
function Dh(e, t, n) {
  let r = gh(),
    i = yh(),
    queryClient = ph(n),
    resolvedOptions = queryClient.defaultQueryOptions(e);
  (queryClient
    .getDefaultOptions()
    .queries?._experimental_beforeQuery?.(resolvedOptions),
    (resolvedOptions._optimisticResults = r ? `isRestoring` : `optimistic`),
    Ch(resolvedOptions),
    bh(resolvedOptions, i),
    xh(i));
  let s = !queryClient.getQueryCache().get(resolvedOptions.queryHash),
    [queryObserver] = React.useState(() => new t(queryClient, resolvedOptions)),
    optimisticResult = queryObserver.getOptimisticResult(resolvedOptions),
    u = !r && e.subscribed !== !1;
  if (
    (React.useSyncExternalStore(
      React.useCallback(
        (e) => {
          let t = u ? queryObserver.subscribe(notifyManager.batchCalls(e)) : j;
          return (queryObserver.updateResult(), t);
        },
        [queryObserver, u],
      ),
      () => queryObserver.getCurrentResult(),
      () => queryObserver.getCurrentResult(),
    ),
    React.useEffect(() => {
      queryObserver.setOptions(resolvedOptions);
    }, [resolvedOptions, queryObserver]),
    Th(resolvedOptions, optimisticResult))
  )
    throw Eh(resolvedOptions, queryObserver, i);
  if (
    Sh({
      result: optimisticResult,
      errorResetBoundary: i,
      throwOnError: resolvedOptions.throwOnError,
      query: queryClient.getQueryCache().get(resolvedOptions.queryHash),
      suspense: resolvedOptions.suspense,
    })
  )
    throw optimisticResult.error;
  return (
    queryClient
      .getDefaultOptions()
      .queries?._experimental_afterQuery?.(resolvedOptions, optimisticResult),
    resolvedOptions.experimental_prefetchInRender &&
      !De &&
      wh(optimisticResult, r) &&
      (s
        ? Eh(resolvedOptions, queryObserver, i)
        : queryClient.getQueryCache().get(resolvedOptions.queryHash)?.promise
      )
        ?.catch(j)
        .finally(() => {
          queryObserver.updateResult();
        }),
    resolvedOptions.notifyOnChangeProps
      ? optimisticResult
      : queryObserver.trackResult(optimisticResult)
  );
}
function Oh(e, t) {
  return Dh(e, ut, t);
}
function kh(e, t) {
  let n = ph(t),
    [mutationObserver] = React.useState(() => new Et(n, e));
  React.useEffect(() => {
    mutationObserver.setOptions(e);
  }, [mutationObserver, e]);
  let mutationResult = React.useSyncExternalStore(
      React.useCallback(
        (e) => mutationObserver.subscribe(notifyManager.batchCalls(e)),
        [mutationObserver],
      ),
      () => mutationObserver.getCurrentResult(),
      () => mutationObserver.getCurrentResult(),
    ),
    a = React.useCallback(
      (e, t) => {
        mutationObserver.mutate(e, t).catch(j);
      },
      [mutationObserver],
    );
  if (
    mutationResult.error &&
    Xe(mutationObserver.options.throwOnError, [mutationResult.error])
  )
    throw mutationResult.error;
  return {
    ...mutationResult,
    mutate: a,
    mutateAsync: mutationResult.mutate,
  };
}
var Ah = {
    FIVE_SECONDS: 5e3,
    THIRTY_SECONDS: 3e4,
    ONE_MINUTE: 6e4,
    FIVE_MINUTES: 5 * 6e4,
    TEN_MINUTES: 10 * 6e4,
    INFINITE: 1 / 0,
  },
  jh = `vscode`;
function Mh(e, t, n) {
  return [
    jh,
    e,
    ...(n == null ? [] : Array.isArray(n) ? n : [n]),
    t ? JSON.stringify(t) : void 0,
  ].filter((e) => e !== void 0);
}
function Nh(e, t, ...[n]) {
  let { cacheKey: r, params: i, select: a, ...o } = n ?? {};
  return hn(e, () => ({
    ...o,
    queryFn: () =>
      Ih(t, {
        params: i,
        select: a,
      }),
    queryKey: Mh(t, i, r),
  }));
}
function Ph(e, t, n) {
  return pn(e, (r) => {
    let i = n?.(r),
      { params: a, ...o } = i ?? {},
      s = i != null && `params` in i ? a : r;
    return Nh(e, t, {
      ...o,
      params: s,
    });
  });
}
function Fh(...e) {
  let t = (0, Qr.c)(28),
    [n, r] = e,
    i;
  t[0] === r ? (i = t[1]) : ((i = r ?? {}), (t[0] = r), (t[1] = i));
  let { params: a, queryConfig: o, placeholderData: s } = i,
    c;
  t[2] === o ? (c = t[3]) : ((c = o ?? {}), (t[2] = o), (t[3] = c));
  let {
      cacheKey: l,
      intervalMs: u,
      refetchIntervalInBackground: d,
      enabled: f,
      gcTime: p,
      refetchOnMount: m,
      refetchOnWindowFocus: h,
      staleTime: g,
      initialData: _,
    } = c,
    v = g ?? Ah.FIVE_SECONDS,
    y;
  t[4] !== l || t[5] !== a || t[6] !== n
    ? ((y = Mh(n, a, l)), (t[4] = l), (t[5] = a), (t[6] = n), (t[7] = y))
    : (y = t[7]);
  let b;
  t[8] !== a || t[9] !== n
    ? ((b = async () =>
        (await dh.getInstance().post(`vscode://codex/${n}`, JSON.stringify(a)))
          .body),
      (t[8] = a),
      (t[9] = n),
      (t[10] = b))
    : (b = t[10]);
  let x = r?.select,
    S;
  t[11] === _
    ? (S = t[12])
    : ((S =
        _ === void 0
          ? {}
          : {
              initialData: _,
            }),
      (t[11] = _),
      (t[12] = S));
  let C;
  t[13] === s
    ? (C = t[14])
    : ((C =
        s === void 0
          ? {}
          : {
              placeholderData: s,
            }),
      (t[13] = s),
      (t[14] = C));
  let w;
  return (
    t[15] !== f ||
    t[16] !== p ||
    t[17] !== u ||
    t[18] !== d ||
    t[19] !== m ||
    t[20] !== h ||
    t[21] !== v ||
    t[22] !== y ||
    t[23] !== b ||
    t[24] !== x ||
    t[25] !== S ||
    t[26] !== C
      ? ((w = {
          queryKey: y,
          queryFn: b,
          select: x,
          refetchInterval: u,
          refetchIntervalInBackground: d,
          refetchOnMount: m,
          refetchOnWindowFocus: h,
          enabled: f,
          gcTime: p,
          staleTime: v,
          ...S,
          ...C,
        }),
        (t[15] = f),
        (t[16] = p),
        (t[17] = u),
        (t[18] = d),
        (t[19] = m),
        (t[20] = h),
        (t[21] = v),
        (t[22] = y),
        (t[23] = b),
        (t[24] = x),
        (t[25] = S),
        (t[26] = C),
        (t[27] = w))
      : (w = t[27]),
    Oh(w)
  );
}
async function Ih(...e) {
  let [t, n] = e,
    { params: r, select: i, signal: a } = n ?? {},
    o = (
      await dh
        .getInstance()
        .post(`vscode://codex/${t}`, JSON.stringify(r), void 0, a)
    ).body;
  return i ? i(o) : o;
}
function Lh(e, t) {
  let n = (0, Qr.c)(5),
    r;
  n[0] === e
    ? (r = n[1])
    : ((r = async (t) =>
        (await dh.getInstance().post(`vscode://codex/${e}`, JSON.stringify(t)))
          .body),
      (n[0] = e),
      (n[1] = r));
  let i;
  return (
    n[2] !== t || n[3] !== r
      ? ((i = {
          mutationFn: r,
          ...t,
        }),
        (n[2] = t),
        (n[3] = r),
        (n[4] = i))
      : (i = n[4]),
    kh(i)
  );
}
export {
  Yp as $,
  lu as $n,
  xt as $r,
  _f as $t,
  Zm as A,
  qu as An,
  Er as Ar,
  hp as At,
  zm as B,
  nd as Bn,
  Fn as Br,
  kf as Bt,
  uh as C,
  Ud as Cn,
  Xr as Cr,
  cp as Ct,
  ih as D,
  ld as Dn,
  Mr as Dr,
  lp as Dt,
  lh as E,
  ud as En,
  Br as Er,
  vp as Et,
  Km as F,
  sd as Fn,
  dr as Fr,
  Vf as Ft,
  Mm as G,
  Z as Gn,
  mn as Gr,
  extensionSettingKeys as Gt,
  Im as H,
  Wu as Hn,
  jn as Hr,
  If as Ht,
  Bm as I,
  id as In,
  lr as Ir,
  Hf as It,
  Cm as J,
  Vl as Jn,
  dn as Jr,
  wf as Jt,
  Nm as K,
  Pu as Kn,
  pn as Kr,
  Df as Kt,
  Vm as L,
  cd as Ln,
  or as Lr,
  Uf as Lt,
  Ym as M,
  ed as Mn,
  vr as Mr,
  Qf as Mt,
  Jm as N,
  Xu as Nn,
  _r as Nr,
  Zf as Nt,
  rh as O,
  pd as On,
  Ar as Or,
  Dp as Ot,
  qm as P,
  Qu as Pn,
  hr as Pr,
  Bf as Pt,
  Jp as Q,
  Fu as Qn,
  bt as Qr,
  bf as Qt,
  Hm as R,
  od as Rn,
  ir as Rr,
  Wf as Rt,
  ph as S,
  Ld as Sn,
  Zr as Sr,
  yp as St,
  sh as T,
  Sd as Tn,
  Vr as Tr,
  Ep as Tt,
  Lm as U,
  Hu as Un,
  P as Ur,
  Mf as Ut,
  Fm as V,
  rd as Vn,
  Pn as Vr,
  jf as Vt,
  wm as W,
  Fl as Wn,
  yn as Wr,
  zf as Wt,
  bm as X,
  ju as Xn,
  zt as Xr,
  Sf as Xt,
  ym as Y,
  zl as Yn,
  fn as Yr,
  xf as Yt,
  hm as Z,
  eu as Zn,
  Ot as Zr,
  yf as Zt,
  Sh as _,
  Rd as _n,
  oi as _r,
  Ap as _t,
  Nh as a,
  j as ai,
  tf as an,
  K as ar,
  om as at,
  gh as b,
  Bd as bn,
  gi as br,
  Cp as bt,
  Ah as c,
  Ce as ci,
  lf as cn,
  hc as cr,
  dm as ct,
  Dh as d,
  ge as di,
  af as dn,
  Ei as dr,
  pm as dt,
  _t as ei,
  hf as en,
  J as er,
  $p as et,
  Ch as f,
  ce as fi,
  Qd as fn,
  xi as fr,
  Rp as ft,
  bh as g,
  qd as gn,
  ai as gr,
  jp as gt,
  wh as h,
  Kd as hn,
  vi as hr,
  Lp as ht,
  Ph as i,
  Ge as ii,
  of as in,
  Xl as ir,
  cm as it,
  Xm as j,
  Ju as jn,
  wr as jr,
  $f as jt,
  th as k,
  md as kn,
  kr,
  mp as kt,
  kh as l,
  A as li,
  rf as ln,
  Rs as lr,
  fm as lt,
  Th as m,
  Xd as mn,
  yi as mr,
  Fp as mt,
  Ih as n,
  notifyManager as ni,
  mf as nn,
  Iu as nr,
  nm as nt,
  Fh as o,
  Re as oi,
  ef as on,
  Ql as or,
  lm as ot,
  Eh as p,
  $d as pn,
  bi as pr,
  Bp as pt,
  jm as q,
  Y as qn,
  hn as qr,
  Tf as qt,
  Mh as r,
  Ze as ri,
  ff as rn,
  ou as rr,
  im as rt,
  Lh as s,
  ze as si,
  uf as sn,
  Gl as sr,
  um as st,
  jh as t,
  ut as ti,
  gf as tn,
  X as tr,
  Zp as tt,
  Oh as u,
  me as ui,
  cf as un,
  Bs as ur,
  sm as ut,
  xh as v,
  Vd as vn,
  mi as vr,
  np as vt,
  dh as w,
  Cd as wn,
  Kr as wr,
  wp as wt,
  mh as x,
  Hd as xn,
  pi as xr,
  bp as xt,
  yh as y,
  zd as yn,
  hi as yr,
  $ as yt,
  Rm as z,
  ad as zn,
  Hn as zr,
  Of as zt,
};
