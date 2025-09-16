import x from "react";
var N = { exports: {} }, w = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var B;
function ne() {
  if (B) return w;
  B = 1;
  var t = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function c(o, s, n) {
    var u = null;
    if (n !== void 0 && (u = "" + n), s.key !== void 0 && (u = "" + s.key), "key" in s) {
      n = {};
      for (var d in s)
        d !== "key" && (n[d] = s[d]);
    } else n = s;
    return s = n.ref, {
      $$typeof: t,
      type: o,
      key: u,
      ref: s !== void 0 ? s : null,
      props: n
    };
  }
  return w.Fragment = i, w.jsx = c, w.jsxs = c, w;
}
var _ = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var z;
function ae() {
  return z || (z = 1, process.env.NODE_ENV !== "production" && (function() {
    function t(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === ee ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case j:
          return "Fragment";
        case J:
          return "Profiler";
        case q:
          return "StrictMode";
        case H:
          return "Suspense";
        case Z:
          return "SuspenseList";
        case Q:
          return "Activity";
      }
      if (typeof e == "object")
        switch (typeof e.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), e.$$typeof) {
          case k:
            return "Portal";
          case G:
            return (e.displayName || "Context") + ".Provider";
          case V:
            return (e._context.displayName || "Context") + ".Consumer";
          case X:
            var r = e.render;
            return e = e.displayName, e || (e = r.displayName || r.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case K:
            return r = e.displayName || null, r !== null ? r : t(e.type) || "Memo";
          case $:
            r = e._payload, e = e._init;
            try {
              return t(e(r));
            } catch {
            }
        }
      return null;
    }
    function i(e) {
      return "" + e;
    }
    function c(e) {
      try {
        i(e);
        var r = !1;
      } catch {
        r = !0;
      }
      if (r) {
        r = console;
        var l = r.error, b = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return l.call(
          r,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          b
        ), i(e);
      }
    }
    function o(e) {
      if (e === j) return "<>";
      if (typeof e == "object" && e !== null && e.$$typeof === $)
        return "<...>";
      try {
        var r = t(e);
        return r ? "<" + r + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function s() {
      var e = S.A;
      return e === null ? null : e.getOwner();
    }
    function n() {
      return Error("react-stack-top-frame");
    }
    function u(e) {
      if (Y.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning) return !1;
      }
      return e.key !== void 0;
    }
    function d(e, r) {
      function l() {
        D || (D = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          r
        ));
      }
      l.isReactWarning = !0, Object.defineProperty(e, "key", {
        get: l,
        configurable: !0
      });
    }
    function p() {
      var e = t(this.type);
      return F[e] || (F[e] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), e = this.props.ref, e !== void 0 ? e : null;
    }
    function v(e, r, l, b, T, h, A, O) {
      return l = h.ref, e = {
        $$typeof: y,
        type: e,
        key: r,
        props: h,
        _owner: T
      }, (l !== void 0 ? l : null) !== null ? Object.defineProperty(e, "ref", {
        enumerable: !1,
        get: p
      }) : Object.defineProperty(e, "ref", { enumerable: !1, value: null }), e._store = {}, Object.defineProperty(e._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(e, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(e, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: A
      }), Object.defineProperty(e, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: O
      }), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
    }
    function E(e, r, l, b, T, h, A, O) {
      var m = r.children;
      if (m !== void 0)
        if (b)
          if (re(m)) {
            for (b = 0; b < m.length; b++)
              g(m[b]);
            Object.freeze && Object.freeze(m);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else g(m);
      if (Y.call(r, "key")) {
        m = t(e);
        var R = Object.keys(r).filter(function(te) {
          return te !== "key";
        });
        b = 0 < R.length ? "{key: someKey, " + R.join(": ..., ") + ": ...}" : "{key: someKey}", W[m + b] || (R = 0 < R.length ? "{" + R.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          b,
          m,
          R,
          m
        ), W[m + b] = !0);
      }
      if (m = null, l !== void 0 && (c(l), m = "" + l), u(r) && (c(r.key), m = "" + r.key), "key" in r) {
        l = {};
        for (var C in r)
          C !== "key" && (l[C] = r[C]);
      } else l = r;
      return m && d(
        l,
        typeof e == "function" ? e.displayName || e.name || "Unknown" : e
      ), v(
        e,
        m,
        h,
        T,
        s(),
        l,
        A,
        O
      );
    }
    function g(e) {
      typeof e == "object" && e !== null && e.$$typeof === y && e._store && (e._store.validated = 1);
    }
    var f = x, y = Symbol.for("react.transitional.element"), k = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), q = Symbol.for("react.strict_mode"), J = Symbol.for("react.profiler"), V = Symbol.for("react.consumer"), G = Symbol.for("react.context"), X = Symbol.for("react.forward_ref"), H = Symbol.for("react.suspense"), Z = Symbol.for("react.suspense_list"), K = Symbol.for("react.memo"), $ = Symbol.for("react.lazy"), Q = Symbol.for("react.activity"), ee = Symbol.for("react.client.reference"), S = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Y = Object.prototype.hasOwnProperty, re = Array.isArray, P = console.createTask ? console.createTask : function() {
      return null;
    };
    f = {
      react_stack_bottom_frame: function(e) {
        return e();
      }
    };
    var D, F = {}, M = f.react_stack_bottom_frame.bind(
      f,
      n
    )(), L = P(o(n)), W = {};
    _.Fragment = j, _.jsx = function(e, r, l, b, T) {
      var h = 1e4 > S.recentlyCreatedOwnerStacks++;
      return E(
        e,
        r,
        l,
        !1,
        b,
        T,
        h ? Error("react-stack-top-frame") : M,
        h ? P(o(e)) : L
      );
    }, _.jsxs = function(e, r, l, b, T) {
      var h = 1e4 > S.recentlyCreatedOwnerStacks++;
      return E(
        e,
        r,
        l,
        !0,
        b,
        T,
        h ? Error("react-stack-top-frame") : M,
        h ? P(o(e)) : L
      );
    };
  })()), _;
}
var U;
function oe() {
  return U || (U = 1, process.env.NODE_ENV === "production" ? N.exports = ne() : N.exports = ae()), N.exports;
}
var a = oe();
const ie = ({
  children: t,
  variant: i = "primary",
  size: c = "md",
  isLoading: o = !1,
  disabled: s,
  icon: n,
  className: u,
  ...d
}) => {
  const p = s || o, v = "inline-flex items-center justify-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transition-colors", E = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-600",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:ring-gray-400",
    ghost: "bg-transparent text-blue-700 hover:bg-blue-50 focus-visible:ring-blue-300"
  }, g = {
    sm: "text-sm px-3 py-1.5",
    md: "text-sm px-4 py-2",
    lg: "text-base px-5 py-2.5"
  }, f = /* @__PURE__ */ a.jsxs(
    "svg",
    {
      className: "animate-spin -ml-1 mr-2 h-4 w-4 text-current",
      xmlns: "http://www.w3.org/2000/svg",
      fill: "none",
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ a.jsx("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }),
        /* @__PURE__ */ a.jsx("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" })
      ]
    }
  );
  return /* @__PURE__ */ a.jsxs(
    "button",
    {
      ...d,
      className: [v, E[i], g[c], u].filter(Boolean).join(" "),
      disabled: p,
      "aria-disabled": p || void 0,
      "aria-busy": o || void 0,
      children: [
        o ? f : n ? /* @__PURE__ */ a.jsx("span", { className: "mr-2", "aria-hidden": !0, children: n }) : null,
        /* @__PURE__ */ a.jsx("span", { children: t })
      ]
    }
  );
}, se = x.forwardRef(
  ({ id: t, label: i, description: c, error: o, startIcon: s, endIcon: n, className: u, ...d }, p) => {
    const v = t || x.useId(), E = c ? `${v}-description` : void 0, g = o ? `${v}-error` : void 0, f = [E, g].filter(Boolean).join(" ") || void 0;
    return /* @__PURE__ */ a.jsxs("div", { className: ["inline-flex", "flex-col", "gap-1", u].filter(Boolean).join(" "), children: [
      /* @__PURE__ */ a.jsx("label", { htmlFor: v, className: "text-sm font-medium text-gray-800", children: i }),
      /* @__PURE__ */ a.jsxs("div", { className: "relative", children: [
        s ? /* @__PURE__ */ a.jsx("span", { className: "absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400", "aria-hidden": !0, children: s }) : null,
        /* @__PURE__ */ a.jsx(
          "input",
          {
            id: v,
            ref: p,
            className: [
              "block w-full rounded-md border border-gray-300 bg-white text-gray-900 placeholder-gray-400",
              "focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-1",
              s ? "pl-10" : "pl-3",
              n ? "pr-10" : "pr-3",
              o ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""
            ].join(" "),
            "aria-invalid": !!o || void 0,
            "aria-describedby": f,
            ...d
          }
        ),
        n ? /* @__PURE__ */ a.jsx("span", { className: "absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400", "aria-hidden": !0, children: n }) : null
      ] }),
      c ? /* @__PURE__ */ a.jsx("p", { id: E, className: "text-xs text-gray-600", children: c }) : null,
      o ? /* @__PURE__ */ a.jsx("p", { id: g, role: "alert", className: "text-xs text-red-600", children: o }) : null
    ] });
  }
);
se.displayName = "TextField";
const ce = ({ isOpen: t, onClose: i, title: c, children: o, initialFocusRef: s }) => {
  const n = x.useRef(null), u = x.useRef(null), d = x.useId();
  if (x.useEffect(() => {
    if (!t) return;
    const v = document.activeElement;
    (s?.current || u.current)?.focus();
    const g = (f) => {
      if (f.key === "Escape" && (f.stopPropagation(), i()), f.key === "Tab") {
        const y = u.current?.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (!y || y.length === 0) return;
        const k = y[0], j = y[y.length - 1];
        f.shiftKey && document.activeElement === k ? (f.preventDefault(), j.focus()) : !f.shiftKey && document.activeElement === j && (f.preventDefault(), k.focus());
      }
    };
    return document.addEventListener("keydown", g), document.body.style.overflow = "hidden", () => {
      document.removeEventListener("keydown", g), document.body.style.overflow = "", v?.focus();
    };
  }, [t, i, s]), !t) return null;
  const p = (v) => {
    v.target === n.current && i();
  };
  return /* @__PURE__ */ a.jsx(
    "div",
    {
      ref: n,
      onClick: p,
      className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50",
      "aria-hidden": "true",
      children: /* @__PURE__ */ a.jsxs(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": d,
          ref: u,
          tabIndex: -1,
          className: "bg-white rounded-lg shadow-lg max-w-lg w-full p-4 outline-none",
          children: [
            /* @__PURE__ */ a.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
              /* @__PURE__ */ a.jsx("h2", { id: d, className: "text-lg font-semibold text-gray-900", children: c }),
              /* @__PURE__ */ a.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Close dialog",
                  onClick: i,
                  className: "rounded-md p-2 text-gray-500 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                  children: /* @__PURE__ */ a.jsx(
                    "svg",
                    {
                      xmlns: "http://www.w3.org/2000/svg",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      className: "h-5 w-5",
                      "aria-hidden": "true",
                      children: /* @__PURE__ */ a.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M6 18L18 6M6 6l12 12" })
                    }
                  )
                }
              )
            ] }),
            /* @__PURE__ */ a.jsx("div", { className: "mt-3 text-gray-700", children: o })
          ]
        }
      )
    }
  );
}, I = x.createContext(null), ue = ({ defaultIndex: t = 0, onChange: i, children: c }) => {
  const [o, s] = x.useState(t), n = x.useId(), u = x.useMemo(
    () => ({ selectedIndex: o, setSelectedIndex: (d) => {
      s(d), i?.(d);
    }, labelIdPrefix: n }),
    [o, i, n]
  );
  return /* @__PURE__ */ a.jsx(I.Provider, { value: u, children: c });
}, de = ({ children: t, ...i }) => /* @__PURE__ */ a.jsx("div", { role: "tablist", ...i, children: t }), fe = ({ index: t, className: i, ...c }) => {
  const o = x.useContext(I);
  if (!o) throw new Error("Tab must be used within Tabs");
  const { selectedIndex: s, setSelectedIndex: n, labelIdPrefix: u } = o, d = s === t;
  return /* @__PURE__ */ a.jsx(
    "button",
    {
      role: "tab",
      id: `${u}-tab-${t}`,
      "aria-selected": d,
      "aria-controls": `${u}-panel-${t}`,
      tabIndex: d ? 0 : -1,
      className: [
        "px-3 py-2 text-sm rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        d ? "bg-blue-600 text-white" : "bg-transparent text-blue-700 hover:bg-blue-50",
        i
      ].filter(Boolean).join(" "),
      onClick: (p) => {
        c.onClick?.(p), n(t);
      },
      ...c
    }
  );
}, be = ({ children: t }) => /* @__PURE__ */ a.jsx("div", { children: t }), me = ({ index: t, className: i, ...c }) => {
  const o = x.useContext(I);
  if (!o) throw new Error("TabPanel must be used within Tabs");
  const { selectedIndex: s, labelIdPrefix: n } = o, u = s === t;
  return /* @__PURE__ */ a.jsx(
    "div",
    {
      role: "tabpanel",
      id: `${n}-panel-${t}`,
      "aria-labelledby": `${n}-tab-${t}`,
      hidden: !u,
      className: ["mt-3", i].filter(Boolean).join(" "),
      ...c
    }
  );
};
export {
  ie as Button,
  ce as Modal,
  fe as Tab,
  de as TabList,
  me as TabPanel,
  be as TabPanels,
  ue as Tabs,
  se as TextField
};
